import { test as base, expect, Page, Response } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import envConfig from '../global-env';
import { BasePage } from '../pages/BasePage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { InstitutionsPage } from '../pages/institutions/InstitutionsPage';
import { TemplatesPage } from '../pages/templates/TemplatesPage';
import { TagsPage } from '../pages/templates/TagsPage';
import { DocumentationPage } from '../pages/documentation/DocumentationPage';
import { UsersPage } from '../pages/users/UsersPage';
import { UserProfilePage } from '../pages/users/UserProfilePage';
import { SupportPage } from '../pages/support/SupportPage';
import { AppointmentLoginPage } from '../pages/AppointmentLoginPage';
import { AppointmentsPage } from '../pages/AppointmentsPage';
import { ProceduresPage } from '../pages/procedures/ProceduresPage';
import { ActivityPage } from '../pages/activity/ActivityPage';
import { LegalTextsPage } from '../pages/institutions/LegalTextsPage';
import { resolveLoginUrl } from '../utils/UrlHelper';
import { CleanupTracker } from '../utils/CleanupTracker';

export const adminUser = envConfig.users.admin;
export const adminProfessionalUser = envConfig.users.adminProfessional;
export const superadminUser = envConfig.users.superadmin;

export const testUser = adminUser;

const loginUrl = resolveLoginUrl();
const tokensFile = path.join(process.cwd(), 'playwright/.auth/tokens.json');
const MAX_DIAGNOSTICS = 50;

const sanitizeUrl = (rawUrl: string): string => {
  try {
    const parsed = new URL(rawUrl);
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return rawUrl.split('?')[0] ?? rawUrl;
  }
};

const clipText = (text: string, max = 300): string =>
  text.length > max ? `${text.slice(0, max)}…` : text;

// Custom fixture always injects or clears auth tokens/cookies appropriately and opens page
export const test = base.extend<{
  loginPage: LoginPage;
  homePage: HomePage;
  institutionsPage: InstitutionsPage;
  templatesPage: TemplatesPage;
  tagsPage: TagsPage;
  documentationPage: DocumentationPage;
  proceduresPage: ProceduresPage;
  usersPage: UsersPage;
  userProfilePage: UserProfilePage;
  supportPage: SupportPage;
  appointmentLoginPage: AppointmentLoginPage;
  appointmentsPage: AppointmentsPage;
  activityPage: ActivityPage;
  legalTextsPage: LegalTextsPage;
  cleanup: CleanupTracker;
  page: Page;
}>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  institutionsPage: async ({ page }, use) => {
    await use(new InstitutionsPage(page));
  },
  templatesPage: async ({ page }, use) => {
    await use(new TemplatesPage(page));
  },
  tagsPage: async ({ page }, use) => {
    await use(new TagsPage(page));
  },
  documentationPage: async ({ page }, use) => {
    await use(new DocumentationPage(page));
  },
  proceduresPage: async ({ page }, use) => {
    await use(new ProceduresPage(page));
  },
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },
  userProfilePage: async ({ page }, use) => {
    await use(new UserProfilePage(page));
  },
  supportPage: async ({ page }, use) => {
    await use(new SupportPage(page));
  },
  appointmentLoginPage: async ({ page }, use) => {
    await use(new AppointmentLoginPage(page));
  },
  appointmentsPage: async ({ page }, use) => {
    await use(new AppointmentsPage(page));
  },
  activityPage: async ({ page }, use) => {
    await use(new ActivityPage(page));
  },
  legalTextsPage: async ({ page }, use) => {
    await use(new LegalTextsPage(page));
  },
  cleanup: async ({ request }, use) => {
    const tracker = new CleanupTracker();
    await use(tracker);
    await tracker.runAll(request);
  },
  page: async ({ page }, use, testInfo) => {
    const diagnostics: string[] = [];
    const pendingReads: Promise<void>[] = [];
    const record = (entry: string) => {
      if (diagnostics.length < MAX_DIAGNOSTICS) {
        diagnostics.push(entry);
      }
    };

    const onPageError = (err: Error) => {
      record(`[PAGE ERROR] ${clipText(err.message || String(err))}`);
    };
    const onConsole = (msg: { type: () => string; text: () => string }) => {
      if (msg.type() === 'error') {
        record(`[CONSOLE ERROR] ${clipText(msg.text())}`);
      }
    };
    const onResponse = (res: Response) => {
      const status = res.status();
      const url = res.url();
      const safeUrl = sanitizeUrl(url);
      if (status >= 400) {
        record(`[HTTP ${status}] ${res.request().method()} ${safeUrl}`);
        return;
      }
      if (!url.includes('/graphql')) return;
      const contentType = res.headers()['content-type'] || '';
      if (!contentType.includes('json')) return;

      const task = (async () => {
        try {
          const body = await res.json();
          if (Array.isArray(body?.errors) && body.errors.length > 0) {
            let operation = 'unknown';
            try {
              const postData = res.request().postDataJSON();
              if (postData?.operationName) operation = String(postData.operationName);
            } catch {
              // ignore non-JSON or missing request body
            }
            const messages = body.errors
              .map((e: { message?: string }) => e?.message || 'Unknown GraphQL error')
              .join(' | ');
            record(`[GRAPHQL] operation=${operation} status=${status} error="${clipText(messages)}"`);
          }
        } catch {
          // ignore aborted or unreadable responses (e.g. during navigation/teardown)
        }
      })();
      pendingReads.push(task);
    };

    page.on('pageerror', onPageError);
    page.on('console', onConsole);
    page.on('response', onResponse);

    const fileName = (testInfo.file || '').replace(/\\/g, '/');
    const isUnauthenticatedTest = fileName.includes('auth.setup.ts') || fileName.includes('loginTests.spec.ts') || fileName.includes('sendMessageToSupport.spec.ts') || fileName.includes('appointmentLogin');

    if (isUnauthenticatedTest) {
      // Clear cookies and storage for unauthenticated tests so they stay on login page
      await page.context().clearCookies().catch(() => {});
      const targetUrl = fileName.includes('appointmentLogin') 
        ? loginUrl.replace(/\/admin\/?$/i, '/login') 
        : loginUrl;
      await page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
      await page.evaluate(() => {
        try {
          window.sessionStorage.clear();
          window.localStorage.clear();
        } catch {}
      }).catch(() => {});
    } else {
      if (fs.existsSync(tokensFile)) {
        // Inject auth tokens into sessionStorage before navigation ONLY for authenticated dashboard tests
        try {
          const tokens = JSON.parse(fs.readFileSync(tokensFile, 'utf-8'));
          if (tokens.token && tokens.refreshToken) {
            await page.addInitScript(({ token, refreshToken }) => {
              window.sessionStorage.setItem('token', token);
              window.sessionStorage.setItem('refreshUserToken', refreshToken);
            }, { token: tokens.token, refreshToken: tokens.refreshToken });
          }
        } catch (err) {
          console.warn(`[fixture:page] Could not inject tokens:`, err);
        }
      }
      await page.goto(loginUrl);
    }

    // Auto-dismiss any bottom toast/banner or overlay modal for authenticated pages
    if (!isUnauthenticatedTest) {
      await page.addLocatorHandler(page.locator('.slide-in').first(), async () => {
        const closeBtn = page.locator('.slide-in button').last();
        if (await closeBtn.isVisible().catch(() => false)) {
          await closeBtn.click({ force: true }).catch(() => {});
        } else {
          await page.evaluate(() => document.querySelectorAll('.slide-in').forEach(el => el.remove())).catch(() => {});
        }
      });
      await new BasePage(page).dismissToastOrModal();
    }

    await use(page);

    page.off('pageerror', onPageError);
    page.off('console', onConsole);
    page.off('response', onResponse);
    await Promise.allSettled(pendingReads);

    if (testInfo.status !== testInfo.expectedStatus && diagnostics.length > 0) {
      await testInfo.attach('console-and-network-errors.txt', {
        body: Buffer.from(diagnostics.join('\n'), 'utf-8'),
        contentType: 'text/plain',
      }).catch(() => {});
    }
  },
});

export { expect };
