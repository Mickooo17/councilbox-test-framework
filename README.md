# Councilbox Test Framework

End-to-end (E2E) test automation suite for Councilbox built with **Playwright** and **TypeScript**.

## Prerequisites

- **Node.js 24** (matches GitHub Actions CI)
- **npm**
- Access to the target Councilbox environment (`staging` by default)

## Setup

```bash
npm ci
npx playwright install --with-deps chromium
cp .env.example .env
```

Fill in the credentials in `.env` (at minimum `STAGING_ADMIN_PROFESSIONAL_PASSWORD` for staging runs).

## Configuration

- **Environments & defaults:** `Application.json` defines `baseUrl`, test users, and `defaults` (`companyId`, `procedureId`, `procedureTitle`, default `participant`) per environment (`dev`, `staging`, `prod`).
- **Environment selection:** set `TEST_ENV=dev|staging|prod` (defaults to `staging`).
- **GraphQL client version:** override with `CBX_CLIENT_VERSION` if needed.

## Running Tests

```bash
# Run full suite
npm test

# Run by tag
npm run smoke
npm run regression

# Run the participant tests on phone profiles (needs: npx playwright install chromium webkit)
npm run mobile

# Run a single project or file
npx playwright test --project=Chromium tests/loginTests.spec.ts

# Interactive UI mode
npm run test-ui
```

### Projects

Defined in `playwright.config.ts`:
- `setup` — authenticates via GraphQL API (`utils/ApiAuthHelper.ts`) and saves session state to `playwright/.auth/`.
- `Chromium`, `Firefox`, `WebKit`, `Edge` — cross-browser projects (account-mutating specs like `passwordExpiration.spec.ts` run only in `Chromium`).
- `Mobile Android` (Pixel 7, Chromium), `Mobile iOS` (iPhone 15, WebKit) — only tests tagged `@mobile`: what participants use on their phones. Specs in `tests/mobile/` run only here. These emulate a phone; camera, microphone and Samsung Internet still need a real device.

## Quality Checks

```bash
npm run typecheck   # TypeScript check (tsc --noEmit)
npm run lint        # ESLint check
```

## Reports & AI Failure Triage

```bash
npm run report            # Generate and open Allure report locally
npm run report:dashboard  # Build single-file Trace dashboard (dashboard-report.html)
```

After CI runs, `scripts/ai-triage.js` analyzes failures from `allure-results/`:
- Groups failures by error signature and classifies root causes in English.
- Uses **Gemini (`gemini-helium`, `MEDIUM` thinking)** when `GEMINI_API_KEY` is set, or falls back to local heuristic grouping when unset. If Gemini is overloaded or not reachable, it is asked up to 6 times within about 15 minutes before the fallback.
- Sends the whole page snapshot, the failing code, and up to 3 tests per group. Snapshots over the size limit are shortened around the relevant lines, with every gap marked.
- Accepts a category only if the model's quotes are really in the data (`LOCATOR_CHANGE` needs a quote from the page); otherwise the group becomes `UNKNOWN` with the suspected category in the evidence.
- Reads the page language from the main menu. A label that differs only because the page is not in English or Spanish is `TEST_DATA` (shared account), not `LOCATOR_CHANGE`.
- Redacts PII and secrets (emails, phone numbers, Spanish DNI/NIE, JWT/Bearer tokens, passwords, sensitive ARIA fields, and person names from forms and tables) before sending payloads to Gemini. Names become `[PERSON_n]`.
- `npm run test:triage` checks this logic offline.

The email (`scripts/generate-email-html.js`) and the MS Teams card (`scripts/send-teams-card.js`) both use `scripts/run-summary.js`, which:
- Compares the run with the previous dashboards on `gh-pages`: new, still failing and fixed tests.
- Lists possible product bugs first, then causes that break several tests (email only).
- Reports `run not completed` or `run incomplete` when results are missing, never `passed`.

Override defaults with `GEMINI_MODEL` and `GEMINI_THINKING_LEVEL`.

## CI/CD (GitHub Actions)

- **`.github/workflows/playwright.yml`** — runs `npm run typecheck` and `npm run lint` on pushes and pull requests to `main`.
- **`.github/workflows/e2e-tests.yml`** — scheduled weekday run (`06:00 UTC`) in 4 jobs: 3 PC shards (`Chromium`) and one `Mobile` job (both phone projects), 2 workers each. Manual dispatch takes `platform` (PC, Mobile or both), `test_file`, `test_title` and `send_email`. The dashboard, email and Teams card show PC and mobile results separately. Merges shard results, generates Allure reports, runs AI Failure Triage, deploys to GitHub Pages (keeps last 5 builds), and sends email & MS Teams notifications.
- **`.github/workflows/cleanup-staging.yml`** — weekly Sunday run (`04:00 UTC`) and manual dispatch (`dry_run` defaults to `true`) that removes strictly prefixed orphaned automation users (`AUTO_NAME_*` / `auto_user_*@test*.com`) and procedures (`Automation Procedure *`) from staging (hard-blocked on `prod`).

Local preview:
```bash
npm run cleanup:staging
```

### Automatic Per-Test Cleanup Fixture

Tests can use the `cleanup` fixture from `tests/fixtures.ts` to automatically cancel/delete created resources even when a test fails or times out:

```ts
const user = await UserApiHelper.createUser(request);
cleanup.trackUser(user.id);
```

Required GitHub Actions secrets:
- `STAGING_ADMIN_PROFESSIONAL_PASSWORD`
- `STAGING_SUPERADMIN_PASSWORD`
- `EMAIL_PASSWORD`
- `TEAMS_WEBHOOK_URL`
- `GEMINI_API_KEY` *(optional — enables Gemini AI triage)*

## Project Structure

```text
pages/             Page Object Models
tests/             Playwright specs, auth setup, and fixtures
utils/             Shared helpers (ApiAuthHelper, DataGenerator, Constants, XrayHelper, API helpers)
scripts/           CI reporting, deployment, notifications, and AI failure triage
scripts/tools/     Standalone Jira/Xray helper scripts (not used by CI)
trace-dashboard/   Local single-file HTML report generator/reporter
test-data/         Tracked static test assets (e.g. test-logo.png)
test-files/        Tracked sample upload documents
Application.json   Per-environment URLs, usernames, and default test IDs
global-env.ts      Typed environment loader reading .env + Application.json
```
