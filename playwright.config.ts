import path from 'path';
import { defineConfig, devices } from '@playwright/test';

// Specs that change settings of the shared test account (profile, password expiration, password form).
// They run only in the Chromium project: running them in several browsers at once makes them race on
// the same account and multiplies every password-related request against it.
const accountMutatingSpecs = [/passwordExpiration\.spec\.ts/];

// Layout checks that only make sense on a phone screen; the desktop projects skip them.
const mobileOnlySpecs = /[\\/]tests[\\/]mobile[\\/]/;

// Git worktrees inside this checkout hold copies of the same tests. Without this they are collected too,
// and their (possibly outdated) .env is loaded first, so logins use an old password and count towards
// the account lockout. The path is absolute, so running the tests from inside a worktree still works.
const worktreesDir = path.join(__dirname, '.claude', 'worktrees') + path.sep;
const nestedWorktrees = new RegExp(`^${worktreesDir.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')}`);

const baseHeaders = { 'Accept-Language': 'en-US,en;q=0.9' };

// WAF: Chromium-based projects send client hints that match the browser version Playwright really
// runs (taken from the device user agent), instead of a hardcoded Chrome 120. Firefox and WebKit
// send none, like the real browsers, rather than Chrome hints that contradict their user agent.
const majorVersion = (userAgent: string, pattern: RegExp) => userAgent.match(pattern)?.[1] ?? '';
const clientHints = (brand: string, major: string, platform: 'Windows' | 'Android' = 'Windows') => ({
  ...baseHeaders,
  'Sec-Ch-Ua': `"${brand}";v="${major}", "Chromium";v="${major}", "Not_A Brand";v="24"`,
  'Sec-Ch-Ua-Mobile': platform === 'Android' ? '?1' : '?0',
  'Sec-Ch-Ua-Platform': `"${platform}"`,
});
const chromeMajor = majorVersion(devices['Desktop Chrome'].userAgent, /Chrome\/(\d+)/);
const androidChromeMajor = majorVersion(devices['Pixel 7'].userAgent, /Chrome\/(\d+)/);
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
  // A project with its own testIgnore replaces this list, so it has to repeat what still applies
  testIgnore: [nestedWorktrees, mobileOnlySpecs],
  timeout: 60000,
  // 2 workers per CI runner avoids starving 2-vCPU ubuntu-latest runners (sharded 3x2 = 6 total workers)
  workers: process.env.CI ? 2 : 6,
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
      use: {
        ...devices['Desktop Chrome'],
        extraHTTPHeaders: clientHints('Google Chrome', chromeMajor),
        launchOptions: chromiumLaunchOptions,
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'Firefox',
      testIgnore: [nestedWorktrees, mobileOnlySpecs, ...accountMutatingSpecs],
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'WebKit',
      testIgnore: [nestedWorktrees, mobileOnlySpecs, ...accountMutatingSpecs],
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'Edge',
      testIgnore: [nestedWorktrees, mobileOnlySpecs, ...accountMutatingSpecs],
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
    // Phone browsers, for what participants (citizens) use: only tests tagged @mobile run here.
    // These emulate the phone (screen, touch, user agent); they are not real devices.
    {
      name: 'Mobile Android',
      grep: /@mobile/,
      testIgnore: nestedWorktrees,
      use: {
        ...devices['Pixel 7'],
        extraHTTPHeaders: clientHints('Google Chrome', androidChromeMajor, 'Android'),
        launchOptions: chromiumLaunchOptions,
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'Mobile iOS',
      grep: /@mobile/,
      testIgnore: nestedWorktrees,
      use: {
        ...devices['iPhone 15'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
  reporter: [
    ['line'],
    ['junit', { outputFile: 'junit-results/results.xml' }],
    ['./trace-dashboard/reporter.mjs', { outputFile: 'dashboard-report.html', title: 'Councilbox' }]
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    extraHTTPHeaders: baseHeaders,
  },
});
