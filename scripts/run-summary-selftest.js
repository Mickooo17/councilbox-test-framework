/**
 * Offline checks of the run summary, email and Teams card: npm run test:triage
 * Not named *.test.js on purpose, so Playwright does not pick it up.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { buildRunSummary } = require('./run-summary');
const { buildEmailHtml } = require('./generate-email-html');
const { buildCard } = require('./send-teams-card');

const result = (title, status, project = 'Chromium') => ({ id: `${title}:${project}`, title, suite: 'S', project, status, attempts: [] });
const report = tests => ({ schemaVersion: 1, startTime: '2026-12-26T02:28:00Z', duration: 3360000, tests });

/** Runs buildRunSummary in an empty folder that looks like the CI workspace. */
function summarize({ tests, previous = {}, zips = 3, causes = [], env = {} }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'run-summary-'));
  const cwd = process.cwd();
  const write = (file, content) => {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), content);
  };
  if (tests) write('playwright-merged.json', JSON.stringify(report(tests)));
  for (let i = 0; i < zips; i++) write(`all-blob-reports/report-${i}.zip`, '');
  for (const [n, t] of Object.entries(previous)) {
    write(`gh-pages-temp/builds/${n}/index.html`, `<script type="application/json">${JSON.stringify(report(t))}</script>`);
  }
  write('ai-triage/triage.json', JSON.stringify({
    model: 'm',
    rootCauses: causes.map((c, i) => ({ title: c.title, category: c.category, groupIds: [`G${i}`] })),
    groups: causes.map((c, i) => ({ groupId: `G${i}`, tests: c.tests.map(t => ({ testId: t.includes(':') ? t : `${t}:Chromium`, name: t.split(':')[0] })) })),
  }));
  try {
    process.chdir(dir);
    return buildRunSummary({ BUILD_NUMBER: '10', EXPECTED_PC_SHARDS: '3', TEST_JOB_RESULT: 'success', ...env });
  } finally {
    process.chdir(cwd);
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('no results is never reported as passed', () => {
  for (const tests of [undefined, [], [result('a', 'skipped')]]) {
    const s = summarize({ tests, zips: 0 });
    assert.equal(s.status, 'NOT_COMPLETED');
    assert.match(s.subject, /not completed/);
    assert.doesNotMatch(buildEmailHtml(s), /\d% passed/);
    const card = JSON.stringify(buildCard(s));
    assert.match(card, /NO RESULTS/);
    assert.doesNotMatch(card, /\d% passed|✔/);
  }
});

test('a missing shard, or a failed job without a failed test, is not a pass', () => {
  assert.equal(summarize({ tests: [result('a', 'passed')], zips: 2 }).status, 'INCOMPLETE');
  assert.equal(summarize({ tests: [result('a', 'passed')], env: { TEST_JOB_RESULT: 'failure' } }).status, 'INCOMPLETE');
});

test('the Teams card shows flaky tests apart and warns about missing shards', () => {
  const s = summarize({ tests: [result('a', 'flaky'), result('b', 'passed')], zips: 2 });
  const card = JSON.stringify(buildCard(s));
  assert.match(card, /"PASSED".{0,200}"text":"1".*"FLAKY".{0,200}"text":"1"/);
  assert.match(card, /100% passed/);
  assert.doesNotMatch(card, /"width":0/);
  assert.match(card, /INCOMPLETE.*2 of 3 shards/);
});

test('a run of one file needs only one shard', () => {
  assert.equal(summarize({ tests: [result('a', 'passed')], zips: 1, env: { TEST_FILE: 'a.spec.ts' } }).status, 'PASSED');
});

test('failures are compared with the last comparable run', () => {
  const s = summarize({
    tests: [result('a', 'failed'), result('b', 'failed'), result('c', 'failed'), result('d', 'passed')],
    previous: {
      9: [result('a', 'failed')], // a run of one test is not a baseline
      8: [result('a', 'failed'), result('b', 'passed'), result('d', 'failed')],
      7: [result('a', 'failed'), result('b', 'failed'), result('d', 'failed')],
      11: [result('a', 'passed'), result('b', 'passed'), result('d', 'passed')], // newer than this build
    },
    causes: [{ title: 'A', category: 'PRODUCT_BUG', tests: ['a'] }, { title: 'BC', category: 'UNKNOWN', tests: ['b', 'c'] }],
  });
  assert.deepEqual(s.comparison, { build: '8', passRate: 33, newFailures: 2, newlyBroken: 1, stillFailing: 1, fixed: 1 });
  assert.equal(s.headline, '3 tests failed, 2 of them new');
  assert.match(JSON.stringify(buildCard(s)), /Since run #8: 2 new failures, 1 still failing, 1 fixed\. Pass rate 33% → 25%\./);
  assert.deepEqual(s.causes.map(c => [c.title, c.history.label]), [['BC', 'New'], ['A', '3+ runs in a row']]);
});

test('the first run ever has no comparison and still renders', () => {
  const s = summarize({ tests: [result('a', 'failed')] });
  assert.equal(s.comparison, null);
  assert.match(buildEmailHtml(s), /1 test failed/);
  assert.match(JSON.stringify(buildCard(s)), /1 failed test\(s\) out of 1/);
});

test('product bugs come first, and single-test causes of other kinds stay on the dashboard', () => {
  const s = summarize({
    tests: ['OVAC-1 x', 'b', 'c', 'd'].map(t => result(t, 'failed')),
    causes: [
      { title: 'Big cause', category: 'TEST_DATA', tests: ['b', 'c'] },
      { title: 'Small cause', category: 'UNKNOWN', tests: ['d'] },
      { title: 'Bug <b>', category: 'PRODUCT_BUG', tests: ['OVAC-1 x'] },
    ],
  });
  const html = buildEmailHtml(s);
  assert.ok(html.indexOf('Bug &lt;b&gt;') < html.lastIndexOf('Big cause'));
  assert.match(html, /browse\/OVAC-1"/);
  assert.match(html, /1 more cause on the dashboard/);
  assert.doesNotMatch(html, /Small cause/);
});

test('the same test on PC and on a phone is two results, shown and compared apart', () => {
  const s = summarize({
    tests: [result('a', 'passed'), result('b', 'passed'), result('a', 'failed', 'Mobile iOS'), result('b', 'flaky', 'Mobile Android')],
    previous: { 9: [result('a', 'failed'), result('b', 'passed'), result('a', 'passed', 'Mobile iOS')] },
    causes: [{ title: 'Button is cut off', category: 'PRODUCT_BUG', tests: ['a:Mobile iOS'] }],
  });
  assert.deepEqual(s.platforms.map(p => [p.name, p.total, p.count.failed, p.passRate]), [['PC', 2, 0, 100], ['Mobile', 2, 1, 50]]);
  assert.deepEqual([s.comparison.newFailures, s.comparison.newlyBroken, s.comparison.fixed], [1, 1, 1]);
  assert.equal(s.causes[0].title, 'Button is cut off (mobile only)');
  assert.match(buildEmailHtml(s), /PC and mobile.*1 of 2 passed, 1 failed, 1 flaky/s);
  assert.match(JSON.stringify(buildCard(s)), /\*\*Mobile:\*\* 1 of 2 passed, 1 failed, 1 flaky \(50%\)/);
});

test('a run with one platform shows no split', () => {
  const s = summarize({ tests: [result('a', 'passed')] });
  assert.deepEqual(s.platforms, []);
  assert.doesNotMatch(buildEmailHtml(s) + JSON.stringify(buildCard(s)), /PC and mobile|\*\*PC/);
});

test('the expected number of shards follows the chosen platform', () => {
  const expected = env => summarize({ tests: [result('a', 'passed')], env: { EXPECTED_MOBILE_SHARDS: '1', ...env } }).shards.expected;
  assert.equal(expected({}), 4);
  assert.equal(expected({ RUN_PLATFORM: 'PC and mobile' }), 4);
  assert.equal(expected({ RUN_PLATFORM: 'PC' }), 3);
  assert.equal(expected({ RUN_PLATFORM: 'Mobile' }), 1);
  assert.equal(expected({ TEST_TITLE: 'x' }), 2);
  assert.equal(expected({ TEST_TITLE: 'x', RUN_PLATFORM: 'Mobile' }), 1);
});
