const fs = require('fs');
const os = require('os');
const path = require('path');

const allureResultsDir = path.join(__dirname, 'allure-results');

if (!fs.existsSync(allureResultsDir)) {
  fs.mkdirSync(allureResultsDir);
}

const appConfigPath = path.join(__dirname, 'Application.json');
const testEnv = (process.env.TEST_ENV || 'staging').trim();
let configuredBaseUrl = '';
try {
  const appConfig = JSON.parse(fs.readFileSync(appConfigPath, 'utf8'));
  configuredBaseUrl = appConfig[testEnv]?.baseUrl || '';
} catch {
  // fallback to env var / empty if Application.json cannot be read
}

const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const isJenkins = Boolean(process.env.JENKINS_URL);
const buildNumber = process.env.BUILD_NUMBER || process.env.GITHUB_RUN_NUMBER || 'local';
const branch = process.env.GIT_BRANCH || process.env.GITHUB_REF_NAME || 'main';
const baseUrl = process.env.BASE_URL || configuredBaseUrl || 'N/A';
const browser = process.env.PLAYWRIGHT_PROJECT || process.env.BROWSER || 'Chromium';
const ciRunUrl = isGitHubActions && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
  ? `https://github.com/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
  : (process.env.BUILD_URL || '');

// --- Executor ---
// Detects GitHub Actions, Jenkins, or local execution dynamically
const executor = {
  name: isGitHubActions ? 'GitHub Actions' : (process.env.NODE_NAME || (isJenkins ? 'Jenkins' : 'Local')),
  type: isGitHubActions ? 'github' : (isJenkins ? 'jenkins' : 'local'),
  url: isGitHubActions
    ? (process.env.GITHUB_SERVER_URL || 'https://github.com')
    : (process.env.JENKINS_URL || ''),
  buildOrder: buildNumber === 'local' ? '' : buildNumber,
  buildName: `Build #${buildNumber}`,
  buildUrl: ciRunUrl,
  reportName: 'Councilbox Playwright Report',
  reportUrl: process.env.FINAL_REPORT_URL || process.env.REPORT_URL || '',
};
fs.writeFileSync(path.join(allureResultsDir, 'executor.json'), JSON.stringify(executor, null, 2));

// --- Environment ---
const envProps = [
  `Browser=${browser}`,
  `Framework=Playwright`,
  `Node.js=${process.version}`,
  `OS=${os.type()} ${os.release()}`,
  `Env=${testEnv}`,
  `Build=${buildNumber}`,
  `CI.URL=${ciRunUrl || 'N/A'}`,
  `Executor=${executor.name}`,
  `Branch=${branch}`,
  `Base.URL=${baseUrl}`,
];
fs.writeFileSync(path.join(allureResultsDir, 'environment.properties'), envProps.join('\n'));

console.log('Allure executor.json and environment.properties generated.');
