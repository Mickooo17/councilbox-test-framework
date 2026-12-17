import { defineConfig, devices } from '@playwright/test';

// Specs that change settings of the shared test account (profile, password expiration, password form).
// They run only in the Chromium project: running them in several browsers at once makes them race on
// the same account and multiplies every password-related request against it.
const accountMutatingSpecs = [/passwordExpiration\.spec\.ts/];

const baseHeaders = { 'Accept-Language': 'en-US,en;q=0.9' };

// WAF: Chromium-based projects send client hints that match the browser version Playwright really
// runs (taken from the device user agent), instead of a hardcoded Chrome 120. Firefox and WebKit
// send none, like the real browsers, rather than Chrome hints that contradict their user agent.
const majorVersion = (userAgent: string, pattern: RegExp) => userAgent.match(pattern)?.[1] ?? '';
const clientHints = (brand: string, major: string) => ({
  ...baseHeaders,
  'Sec-Ch-Ua': `"${brand}";v="${major}", "Chromium";v="${major}", "Not_A Brand";v="24"`,
  'Sec-Ch-Ua-Mobile': '?0',
  'Sec-Ch-Ua-Platform': '"Windows"',
});
const chromeMajor = majorVersion(devices['Desktop Chrome'].userAgent, /Chrome\/(\d+)/);
const edgeMajor = majorVersion(devices['Desktop Edge'].userAgent, /Edg\/(\d+)/);

// Chromium-only flags (Firefox and WebKit don't understand them)
const chromiumLaunchOptions = {
  args: [
    '--disable-blink-features=AutomationControlled',
    '--disable-extensions',
    '--no-sandbox',
    '--disable-setuid-sandbox',
  ],
};

export default defineConfig({
  timeout: 60000,
  workers: 6,
  // One retry in CI separates flaky failures from real ones; locally a failure shows up right away
  retries: process.env.CI ? 1 : 0,
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      // Same browser profile as the Chromium project: the API login in setup goes through the WAF too
      use: {
        ...devices['Desktop Chrome'],
        extraHTTPHeaders: clientHints('Google Chrome', chromeMajor),
        launchOptions: chromiumLaunchOptions,
      },
    },
    {
      name: 'Chromium',
      testIgnore: accountMutatingSpecs,
      use: {
        ...devices['Desktop Chrome'],
        extraHTTPHeaders: clientHints('Google Chrome', chromeMajor),
        launchOptions: chromiumLaunchOptions,
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'Chromium-account-mutating',
      testMatch: accountMutatingSpecs,
      use: {
        ...devices['Desktop Chrome'],
        extraHTTPHeaders: clientHints('Google Chrome', chromeMajor),
        launchOptions: chromiumLaunchOptions,
        storageState: 'playwright/.auth/user.json',
      },
      // Run after Chromium finishes so language/profile edits on the shared account never race with parallel tests
      dependencies: ['setup', ...(process.env.TEST_FILE ? [] : ['Chromium'])],
    },
    {
      name: 'Firefox',
      testIgnore: accountMutatingSpecs,
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'WebKit',
      testIgnore: accountMutatingSpecs,
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'Edge',
      testIgnore: accountMutatingSpecs,
      use: {
        ...devices['Desktop Edge'],
        // 'msedge' runs real Microsoft Edge. 'chromium' only re-ran the Chromium project a second time.
        channel: 'msedge',
        extraHTTPHeaders: clientHints('Microsoft Edge', edgeMajor),
        launchOptions: chromiumLaunchOptions,
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
  reporter: [
    ['line'],
    ['junit', { outputFile: 'junit-results/results.xml' }],
    ['allure-playwright'],
    ['./trace-dashboard/reporter.mjs', { outputFile: 'dashboard-report.html', title: 'Councilbox' }]
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    extraHTTPHeaders: baseHeaders,
  },
});
