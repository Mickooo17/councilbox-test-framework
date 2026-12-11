import { defineConfig, devices } from '@playwright/test';

// Specs that change settings of the shared test account (profile, password expiration, password form).
// They run only in the Chromium project: running them in several browsers at once makes them race on
// the same account and multiplies every password-related request against it.
const accountMutatingSpecs = [/passwordExpiration\.spec\.ts/];

export default defineConfig({
  timeout: 60000,
  workers: 6,
  retries: 0,
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'Chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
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
    
    // WAF stealth options
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    extraHTTPHeaders: {
      'Accept-Language': 'en-US,en;q=0.9',
      'Sec-Ch-Ua': '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
      'Sec-Ch-Ua-Mobile': '?0',
      'Sec-Ch-Ua-Platform': '"Windows"',
    },
    launchOptions: {
      args: [
        '--disable-blink-features=AutomationControlled',
        '--disable-extensions',
        '--no-sandbox',
        '--disable-setuid-sandbox'
      ]
    }
  },
});
