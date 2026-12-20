/**
 * Safe staging cleanup script for orphaned automation records.
 *
 * Safety guardrails:
 *  - Refuses to run when TEST_ENV is not 'staging' or 'dev' (never touches prod).
 *  - Defaults to DRY_RUN=true (prints what would be deleted without deleting anything).
 *  - Matches ONLY strict generated prefixes from DataGenerator.ts:
 *      - Users:      email /^auto_user_\d+@test\d+\.com$/i AND name /^AUTO_NAME_\d+$/
 *      - Procedures: title /^Automation Procedure \d+$/
 *  - Caps deletions per entity type via MAX_DELETE (default: 50).
 *
 * Usage:
 *   DRY_RUN=true npm run cleanup:staging     # preview only
 *   DRY_RUN=false npm run cleanup:staging    # actually delete matched records
 */
import { request, type APIRequestContext } from '@playwright/test';
import envConfig from '../global-env';
import { ApiAuthHelper } from '../utils/ApiAuthHelper';
import { UserApiHelper } from '../utils/users/UserApiHelper';
import { ProcedureApiHelper } from '../utils/procedures/ProcedureApiHelper';

const AUTO_USER_EMAIL_RE = /^auto_user_\d+@test\d+\.com$/i;
const AUTO_USER_NAME_RE = /^AUTO_NAME_\d+$/;
const AUTO_PROCEDURE_TITLE_RE = /^Automation Procedure \d+$/;

const envName = (process.env.TEST_ENV || 'staging').trim().toLowerCase();
const isDryRun = (process.env.DRY_RUN ?? 'true').trim().toLowerCase() !== 'false';
const maxDelete = Math.max(1, Number.parseInt(process.env.MAX_DELETE || '50', 10) || 50);
const companyId = envConfig.defaults.companyId;

if (envName !== 'staging' && envName !== 'dev') {
  console.error(`[cleanup-staging] Refusing to run for TEST_ENV='${envName}'. Only 'staging' and 'dev' are allowed.`);
  process.exit(1);
}

interface MatchedUser {
  id: number;
  email: string;
  name: string;
  surname: string;
}

interface MatchedProcedure {
  id: number;
  title: string;
}

async function findOrphanedUsers(api: APIRequestContext): Promise<MatchedUser[]> {
  const { graphqlUrl, headers } = await ApiAuthHelper.getAuthHeaders(api, { preferSessionFile: false });
  const matched: MatchedUser[] = [];
  const limit = 100;
  let offset = 0;

  while (true) {
    const response = await api.post(graphqlUrl, {
      headers,
      data: {
        operationName: 'corporationUsers',
        variables: {
          filters: [{ field: 'name', text: 'AUTO_NAME_' }],
          options: { offset, limit },
          corporationId: companyId,
          showDeletedUsers: false,
        },
        query: `query corporationUsers($filters: [FilterInput], $options: OptionsInput, $corporationId: Int, $showDeletedUsers: Boolean) {
          corporationUsers(filters: $filters, options: $options, corporationId: $corporationId, showDeletedUsers: $showDeletedUsers) {
            list {
              id
              email
              name
              surname
              __typename
            }
            total
            __typename
          }
        }`,
      },
    });

    if (!response.ok()) {
      throw new Error(`corporationUsers HTTP ${response.status()}: ${await response.text()}`);
    }

    const body = await response.json();
    if (body.errors?.length) {
      throw new Error(`corporationUsers GraphQL error: ${JSON.stringify(body.errors)}`);
    }

    const list: MatchedUser[] = body.data?.corporationUsers?.list || [];
    const total: number = body.data?.corporationUsers?.total ?? list.length;

    for (const user of list) {
      const email = (user.email || '').trim();
      const name = (user.name || '').trim();
      if (AUTO_USER_EMAIL_RE.test(email) && AUTO_USER_NAME_RE.test(name)) {
        matched.push({ id: user.id, email, name, surname: user.surname || '' });
      }
    }

    offset += list.length;
    if (list.length === 0 || offset >= total) break;
  }

  return matched;
}

async function findOrphanedProcedures(api: APIRequestContext): Promise<MatchedProcedure[]> {
  const { graphqlUrl, headers } = await ApiAuthHelper.getAuthHeaders(api, { preferSessionFile: false });

  const response = await api.post(graphqlUrl, {
    headers,
    data: {
      operationName: 'statutes',
      variables: {
        companyId,
        includeUnpublished: true,
        councilType: null,
      },
      query: `query statutes($companyId: Int!, $includeUnpublished: Boolean, $councilType: Int) {
        companyStatutes(companyId: $companyId, includeUnpublished: $includeUnpublished, councilType: $councilType) {
          id
          title
          __typename
        }
      }`,
    },
  });

  if (!response.ok()) {
    throw new Error(`companyStatutes HTTP ${response.status()}: ${await response.text()}`);
  }

  const body = await response.json();
  if (body.errors?.length) {
    throw new Error(`companyStatutes GraphQL error: ${JSON.stringify(body.errors)}`);
  }

  const statutes: MatchedProcedure[] = body.data?.companyStatutes || [];
  return statutes.filter(s => AUTO_PROCEDURE_TITLE_RE.test((s.title || '').trim()));
}

async function main(): Promise<void> {
  console.log(`[cleanup-staging] env=${envName} companyId=${companyId} dryRun=${isDryRun} maxDelete=${maxDelete}`);

  const api = await request.newContext();
  try {
    const users = await findOrphanedUsers(api);
    const procedures = await findOrphanedProcedures(api);

    const targetUsers = users.slice(0, maxDelete);
    const targetProcedures = procedures.slice(0, maxDelete);

    console.log(`[cleanup-staging] Matched ${users.length} user(s) (processing ${targetUsers.length}).`);
    for (const u of targetUsers) {
      console.log(`  - [user #${u.id}] ${u.name} ${u.surname} <${u.email}>`);
    }

    console.log(`[cleanup-staging] Matched ${procedures.length} procedure(s) (processing ${targetProcedures.length}).`);
    for (const p of targetProcedures) {
      console.log(`  - [procedure #${p.id}] ${p.title}`);
    }

    if (isDryRun) {
      console.log('[cleanup-staging] DRY_RUN=true — nothing was deleted.');
      return;
    }

    let deletedUsers = 0;
    for (const u of targetUsers) {
      try {
        const ok = await UserApiHelper.deleteUser(api, u.id);
        if (ok) deletedUsers++;
      } catch (err) {
        console.warn(`[cleanup-staging] Failed to delete user #${u.id}:`, err);
      }
    }

    let deletedProcedures = 0;
    if (targetProcedures.length > 0) {
      const ok = await ProcedureApiHelper.deleteProceduresByIds(
        api,
        targetProcedures.map(p => p.id),
        'Scheduled staging cleanup'
      );
      if (ok) deletedProcedures = targetProcedures.length;
    }

    console.log(`[cleanup-staging] Done: deleted ${deletedUsers}/${targetUsers.length} user(s), ${deletedProcedures}/${targetProcedures.length} procedure(s).`);
  } finally {
    await api.dispose();
  }
}

main().catch(err => {
  console.error('[cleanup-staging] Error:', err);
  process.exit(1);
});
