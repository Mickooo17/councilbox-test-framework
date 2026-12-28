/**
 * One summary of the run for the email, the Teams card and the email subject, so all three always agree.
 *
 * Reads:
 *   playwright-merged.json      results of this run
 *   ai-triage/triage.json       root causes
 *   all-blob-reports/*.zip      one per shard that delivered results
 *   gh-pages-temp/builds/<n>/   previous dashboards (left there by deploy-dashboard-gh-pages.js), for the comparison
 * Writes run-summary.json and, in GitHub Actions, the `subject` and `status` outputs.
 *
 * A run counts as passed only when results arrived from every shard: no results is never reported as success.
 */
const fs = require('fs');
const path = require('path');
const { TRIAGE_CATEGORIES } = require('./triage-summary');

const SUMMARY_FILE = 'run-summary.json';
const MAX_PREVIOUS_BUILDS = 5;
const REPO = process.env.GITHUB_REPOSITORY || 'Mickooo17/councilbox-test-framework';
const PAGES_URL = `https://${REPO.split('/')[0].toLowerCase()}.github.io/${REPO.split('/')[1]}/`;

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const isMobile = t => /^mobile/i.test(t.project || '');
// Some tests run on PC and on phones, and each is its own result
const testKey = t => `${t.project || ''}|${t.suite || ''}|${t.title}`;
const passRateOf = (tests, count) => (tests.length ? Math.round(((count.passed + count.flaky) / tests.length) * 100) : null);

function readJson(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return null; }
}

function countStatuses(tests) {
  const count = { passed: 0, failed: 0, flaky: 0, skipped: 0 };
  for (const t of tests) count[t.status in count ? t.status : 'failed']++;
  return count;
}

/** Results on PC and on phones apart; empty when the run had only one of them. */
function splitByPlatform(tests) {
  const split = [['PC', tests.filter(t => !isMobile(t))], ['Mobile', tests.filter(isMobile)]];
  if (split.some(([, list]) => !list.length)) return [];
  return split.map(([name, list]) => {
    const count = countStatuses(list);
    return { name, total: list.length, count, passRate: passRateOf(list, count) };
  });
}

/** The report data embedded in a published single-file dashboard. */
function readDashboard(file) {
  try {
    const html = fs.readFileSync(file, 'utf8');
    const start = html.indexOf('{"schemaVersion"');
    const end = html.indexOf('</script>', start);
    return start < 0 ? null : JSON.parse(html.slice(start, end).trim().replace(/;$/, ''));
  } catch { return null; }
}

/** Previous comparable builds, newest first. Runs of a single test or file are no baseline for a full run. */
function loadPreviousBuilds(buildsDir, buildNumber, total) {
  if (!fs.existsSync(buildsDir)) return [];
  const numbers = fs.readdirSync(buildsDir)
    .filter(d => /^\d+$/.test(d) && Number(d) < Number(buildNumber))
    .sort((a, b) => b - a);
  const builds = [];
  for (const number of numbers) {
    if (builds.length === MAX_PREVIOUS_BUILDS) break;
    const tests = readDashboard(path.join(buildsDir, number, 'index.html'))?.tests;
    if (!Array.isArray(tests) || tests.length < total / 2) continue;
    builds.push({ number, passRate: passRateOf(tests, countStatuses(tests)), status: new Map(tests.map(t => [testKey(t), t.status])) });
  }
  return builds;
}

function compare(tests, previous) {
  const last = previous[0];
  if (!last) return null;
  const failed = tests.filter(t => t.status === 'failed');
  const before = t => last.status.get(testKey(t));
  const isNew = failed.filter(t => before(t) !== 'failed');
  return {
    build: last.number,
    passRate: last.passRate,
    newFailures: isNew.length,
    newlyBroken: isNew.filter(t => ['passed', 'flaky'].includes(before(t))).length,
    stillFailing: failed.length - isNew.length,
    fixed: tests.filter(t => ['passed', 'flaky'].includes(t.status) && before(t) === 'failed').length,
  };
}

/** How many runs in a row a test has failed, this one included; `more` when older runs are not known. */
function failureStreak(key, previous) {
  let runs = 1;
  for (const build of previous) {
    if (build.status.get(key) !== 'failed') return { runs, more: false };
    runs++;
  }
  return { runs, more: true };
}

function causeHistory(tests, previous) {
  if (!previous.length || !tests.length) return null;
  const streaks = tests.map(t => failureStreak(testKey(t), previous));
  const fresh = streaks.filter(s => s.runs === 1).length;
  if (fresh === tests.length) return { isNew: true, label: 'New' };
  if (fresh) return { isNew: true, label: `${fresh} new` };
  const shortest = streaks.reduce((a, b) => (b.runs < a.runs ? b : a));
  return { isNew: false, label: `${shortest.runs}${shortest.more ? '+' : ''} runs in a row` };
}

function loadCauses(triage, tests, previous) {
  const byId = new Map(tests.map(t => [t.id, t]));
  const groups = new Map((triage?.groups || []).map(g => [g.groupId, g.tests || []]));
  return (triage?.rootCauses || [])
    .map(rc => {
      const entries = (rc.groupIds || []).flatMap(id => groups.get(id) || []);
      const found = entries.map(e => byId.get(e.testId) || tests.find(t => t.title === e.name)).filter(Boolean);
      return {
        title: String(rc.title || 'Unknown failure').trim() + (found.length && found.every(isMobile) ? ' (mobile only)' : ''),
        category: TRIAGE_CATEGORIES[rc.category] ? rc.category : 'UNKNOWN',
        tests: entries.length,
        issues: [...new Set(entries.flatMap(e => e.name.match(/\b(?:OVAC|XR)-\d+/g)?.slice(0, 1) || []))],
        history: causeHistory(found, previous),
      };
    })
    .filter(c => c.tests > 0)
    .sort((a, b) => b.tests - a.tests);
}

/** Shards that should have delivered results; a run of one file or title uses only the first shard of each platform. */
function shardInfo(env) {
  const targeted = Boolean(env.TEST_FILE || env.TEST_TITLE);
  const expected = [['PC', env.EXPECTED_PC_SHARDS], ['Mobile', env.EXPECTED_MOBILE_SHARDS]]
    .filter(([platform]) => ['', 'PC and mobile', platform].includes(env.RUN_PLATFORM || ''))
    .reduce((sum, [, shards]) => sum + (targeted ? Math.min(1, Number(shards) || 0) : Number(shards) || 0), 0);
  let received = 0;
  try { received = fs.readdirSync('all-blob-reports').filter(f => f.endsWith('.zip')).length; } catch { /* no reports */ }
  return { expected, received, targeted };
}

function describe(s) {
  const { count, total, shards, comparison } = s;
  const missing = shards.expected - shards.received;
  const news = comparison?.newFailures ? ` (${comparison.newFailures} new)` : '';
  if (s.status === 'NOT_COMPLETED') {
    return {
      headline: 'Run not completed',
      detail: 'No test results were received.',
      subject: `⚠️ #${s.buildNumber}: run not completed, no test results`,
    };
  }
  const main = s.causes[0];
  const shared = main && main.tests > 1 && main.tests >= count.failed / 4 ? `${main.tests} failures share one cause: ${main.title}` : '';
  if (s.status === 'INCOMPLETE') {
    return {
      headline: `Run incomplete${count.failed ? `, ${plural(count.failed, 'test')} failed so far` : ''}`,
      detail: missing > 0
        ? `Results arrived from ${shards.received} of ${shards.expected} shards, so some tests are missing.`
        : 'A test job failed although no test did, so some tests may not have run.',
      subject: `⚠️ #${s.buildNumber}: run incomplete, ${count.failed} failed${news}`,
    };
  }
  if (s.status === 'FAILED') {
    const { newFailures } = comparison || {};
    let headline = `${plural(count.failed, 'test')} failed`;
    if (comparison) {
      if (!newFailures) headline += ', none of them new';
      else if (newFailures < count.failed) headline += `, ${newFailures} of them new`;
      else headline += count.failed === 1 ? ', and it is new' : ', all of them new';
    }
    return { headline, detail: shared, subject: `❌ #${s.buildNumber}: ${count.failed} failed${news}, ${s.passRate}% passed` };
  }
  return {
    headline: count.skipped ? `No failures in ${plural(total, 'test')}` : `All ${plural(total, 'test')} passed`,
    detail: count.flaky ? `${plural(count.flaky, 'test')} passed only after a retry.` : '',
    subject: `✅ #${s.buildNumber}: ${total - count.skipped} passed`,
  };
}

function formatDuration(ms) {
  const minutes = Math.round((Number(ms) || 0) / 60000);
  return minutes ? `${minutes} min` : `${Math.round((Number(ms) || 0) / 1000)} s`;
}

function buildRunSummary(env = process.env) {
  const report = readJson(env.PLAYWRIGHT_MERGED_JSON || 'playwright-merged.json');
  const tests = Array.isArray(report?.tests) ? report.tests : [];
  const count = countStatuses(tests);
  const buildNumber = String(env.BUILD_NUMBER || env.GITHUB_RUN_NUMBER || '1');
  const shards = shardInfo(env);
  const previous = loadPreviousBuilds(env.PREVIOUS_BUILDS_DIR || path.join('gh-pages-temp', 'builds'), buildNumber, tests.length);

  const shardMissing = shards.expected > 0 && shards.received < shards.expected;
  const failedWithoutTest = env.TEST_JOB_RESULT === 'failure' && count.failed === 0;
  let status = count.failed ? 'FAILED' : 'PASSED';
  if (shardMissing || failedWithoutTest) status = 'INCOMPLETE';
  if (count.passed + count.failed + count.flaky === 0) status = 'NOT_COMPLETED';

  const startTime = new Date(report?.startTime || Date.now());
  const testEnv = env.TEST_ENV || 'staging';
  const summary = {
    status,
    buildNumber,
    branch: env.GITHUB_REF_NAME || 'main',
    testEnv: testEnv.charAt(0).toUpperCase() + testEnv.slice(1),
    date: `${startTime.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} UTC`,
    duration: tests.length ? formatDuration(report.duration) : '',
    reportUrl: env.REPORT_URL || PAGES_URL,
    runUrl: env.GITHUB_RUN_URL || `https://github.com/${REPO}/actions/runs/${env.GITHUB_RUN_ID || ''}`,
    total: tests.length,
    count,
    passRate: passRateOf(tests, count),
    platforms: splitByPlatform(tests),
    shards,
    comparison: compare(tests, previous),
    usedAI: false,
    causes: [],
  };
  if (count.failed) {
    const triage = readJson(path.join('ai-triage', 'triage.json'));
    summary.usedAI = Boolean(triage?.model);
    summary.causes = loadCauses(triage, tests, previous);
  }
  return { ...summary, ...describe(summary) };
}

/** What the notifications show: possible product bugs first, then the causes that break several tests. */
function pickCauses(summary, maxBugs = 5, maxOther = 3) {
  const bugs = summary.causes.filter(c => c.category === 'PRODUCT_BUG');
  const newFirst = [...bugs].sort((a, b) => Number(b.history?.isNew || 0) - Number(a.history?.isNew || 0));
  const other = summary.causes.filter(c => c.category !== 'PRODUCT_BUG' && c.tests > 1).slice(0, maxOther);
  const shownBugs = newFirst.slice(0, maxBugs);
  return { bugCount: bugs.length, bugs: shownBugs, other, hidden: summary.causes.length - shownBugs.length - other.length };
}

function loadRunSummary() {
  return readJson(SUMMARY_FILE) || buildRunSummary();
}

/** "318 of 320 passed, 2 failed"; tests that passed on a retry count as passed. */
function platformText({ total, count }) {
  const parts = [`${count.passed + count.flaky} of ${total} passed`];
  for (const status of ['failed', 'flaky', 'skipped']) if (count[status]) parts.push(`${count[status]} ${status}`);
  return parts.join(', ');
}

module.exports = { buildRunSummary, loadRunSummary, pickCauses, platformText, plural, JIRA_URL: 'https://councilbox.atlassian.net/browse/' };

if (require.main === module) {
  const summary = buildRunSummary();
  fs.writeFileSync(SUMMARY_FILE, JSON.stringify(summary, null, 2));
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `subject=${summary.subject.replace(/[\r\n]+/g, ' ')}\nstatus=${summary.status}\n`);
  }
  console.log(`[run-summary] ${summary.status}: ${summary.subject}`);
  if (summary.comparison) console.log('[run-summary] Compared with:', JSON.stringify(summary.comparison));
}
