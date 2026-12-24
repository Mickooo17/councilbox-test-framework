/**
 * Extracts run metrics from playwright-merged.json (Trace schema v1 generated during
 * `npx playwright merge-reports -c merge.config.ts ./all-blob-reports`) into the
 * summary files consumed by Email, MS Teams, and GitHub Actions outputs.
 */
const fs = require('fs');

const MERGED_JSON = process.env.PLAYWRIGHT_MERGED_JSON || 'playwright-merged.json';

let total = 0;
let passed = 0;
let failed = 0;
let broken = 0;
let skipped = 0;
let flaky = 0;
let rawAttempts = 0;
let totalDurationMs = 0;
const failedTests = [];

let firstFailedTestName = '';
let firstFailedTestSteps = '';
let firstFailedTestErrorMessage = '';
let firstFailedTestFullError = '';
let firstFailedTestFailedStep = '';
let firstFailedTestFailedStepError = '';
let firstFailedTestDuration = 0;
let firstFailedTestScreenshotBase64 = '';
let firstFailedTestErrorContext = '';

function findFailedStep(steps = []) {
  for (const s of steps) {
    if (s.status === 'failed') {
      const deeper = findFailedStep(s.steps || []);
      return deeper || s;
    }
  }
  return null;
}

function decodeAttachmentText(att) {
  if (!att) return '';
  if (typeof att.data === 'string' && att.data.includes(',')) {
    return Buffer.from(att.data.split(',')[1], 'base64').toString('utf8');
  }
  if (typeof att.body === 'string') {
    return Buffer.from(att.body, 'base64').toString('utf8');
  }
  if (att.path && fs.existsSync(att.path)) {
    return fs.readFileSync(att.path, 'utf8');
  }
  return '';
}

function formatDuration(ms) {
  if (!ms || ms <= 0 || !isFinite(ms)) return '0s';
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

if (fs.existsSync(MERGED_JSON)) {
  const report = JSON.parse(fs.readFileSync(MERGED_JSON, 'utf8'));
  const tests = Array.isArray(report.tests) ? report.tests : [];
  totalDurationMs = Number(report.duration) || 0;

  let minStart = Infinity;
  let maxEnd = 0;

  for (const t of tests) {
    total++;
    const attempts = Array.isArray(t.attempts) ? t.attempts : [];
    rawAttempts += Math.max(1, attempts.length);

    for (const a of attempts) {
      const s = Date.parse(a.startTime || '');
      if (Number.isFinite(s) && s > 0) {
        if (s < minStart) minStart = s;
        const e = s + (a.duration || 0);
        if (e > maxEnd) maxEnd = e;
      }
    }

    if (t.status === 'passed') {
      passed++;
    } else if (t.status === 'flaky') {
      passed++;
      flaky++;
    } else if (t.status === 'skipped') {
      skipped++;
    } else {
      failed++;
      failedTests.push(t.title || 'Unknown');

      if (!firstFailedTestName) {
        const lastAttempt = attempts.at(-1) || {};
        firstFailedTestName = t.title || 'Unknown';
        firstFailedTestDuration = lastAttempt.duration || t.duration || 0;

        const steps = lastAttempt.steps || [];
        firstFailedTestSteps = steps.length
          ? steps.map(s => `${s.title}${s.status === 'failed' ? ' [FAILED]' : ''}`).join(' -> ')
          : 'No steps recorded';

        const failedStep = findFailedStep(steps);
        if (failedStep) {
          firstFailedTestFailedStep = failedStep.title || '';
          firstFailedTestFailedStepError = failedStep.error || '';
        }

        const fullErr = (lastAttempt.errors || []).join('\n\n') || 'Unknown error';
        firstFailedTestFullError = fullErr;
        firstFailedTestErrorMessage = fullErr.split('\n').find(l => l.trim()) || 'Unknown error';

        const atts = lastAttempt.attachments || [];
        const imgAtt = atts.find(a => /^image\//i.test(a.contentType || ''));
        if (imgAtt?.data && imgAtt.data.includes(',')) {
          firstFailedTestScreenshotBase64 = imgAtt.data.split(',')[1];
        }
        const ctxAtt = atts.find(a => a.name === 'error-context');
        if (ctxAtt) {
          firstFailedTestErrorContext = decodeAttachmentText(ctxAtt);
        }
      }
    }
  }

  if (maxEnd > minStart && isFinite(minStart)) {
    totalDurationMs = Math.max(totalDurationMs, maxEnd - minStart);
  }
} else {
  console.warn(`[extract-summary] ${MERGED_JSON} not found.`);
}

const htmlList = failedTests.length
  ? `<ul style="margin:0; padding-left:20px;">${failedTests.map(t => `<li>${t}</li>`).join('')}</ul>`
  : '<p>No failed tests.</p>';

fs.writeFileSync('total-tests.txt', total.toString());
fs.writeFileSync('passed-tests.txt', passed.toString());
fs.writeFileSync('failed-tests-count.txt', failed.toString());
fs.writeFileSync('broken-tests.txt', broken.toString());
fs.writeFileSync('skipped-tests.txt', skipped.toString());
fs.writeFileSync('flaky-tests.txt', flaky.toString());
fs.writeFileSync('failed-tests.html', htmlList);

fs.writeFileSync('failed-test-name.txt', firstFailedTestName);
fs.writeFileSync('failed-test-steps.txt', firstFailedTestSteps);
fs.writeFileSync('failed-test-error.txt', firstFailedTestErrorMessage);
fs.writeFileSync('failed-test-full-error.txt', firstFailedTestFullError);
fs.writeFileSync('failed-test-failed-step.txt', firstFailedTestFailedStep);
fs.writeFileSync('failed-test-failed-step-error.txt', firstFailedTestFailedStepError);
fs.writeFileSync('failed-test-duration.txt', firstFailedTestDuration.toString());
fs.writeFileSync('failed-test-screenshot-base64.txt', firstFailedTestScreenshotBase64);
fs.writeFileSync('failed-test-error-context.txt', firstFailedTestErrorContext);

const formattedDuration = formatDuration(totalDurationMs);
fs.writeFileSync('build-duration.txt', formattedDuration);

const retriedCount = Math.max(0, rawAttempts - total);
console.log(`\nSummary: ${total} unique tests (${rawAttempts} attempts, ${retriedCount} retries) — ${passed} passed, ${failed} failed, ${broken} broken, ${skipped} skipped, ${flaky} flaky`);
console.log(`Execution duration: ${formattedDuration}`);
console.log(`Screenshot base64: ${firstFailedTestScreenshotBase64 ? 'YES' : 'NO'}`);
console.log(`Error context: ${firstFailedTestErrorContext ? 'YES' : 'NO'}`);
