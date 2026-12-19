const fs = require('fs');
const path = require('path');

const resultsDir = 'allure-results';
const testResultsDir = 'test-results';
let total = 0, passed = 0, failed = 0, broken = 0, skipped = 0, flaky = 0;
let rawAttempts = 0;
let minStart = Infinity, maxStop = 0;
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

if (fs.existsSync(resultsDir)) {
  // Deduplicate retries by historyId (fallback: fullName + name), keeping the latest attempt —
  // matches how Allure Report and scripts/ai-triage.js count unique tests.
  const latestByTest = new Map();

  fs.readdirSync(resultsDir).forEach(file => {
    if (!file.endsWith('-result.json')) return;
    let content;
    try {
      content = JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf8'));
    } catch {
      return;
    }
    rawAttempts++;

    if (typeof content.start === 'number' && content.start > 0 && content.start < minStart) {
      minStart = content.start;
    }
    if (typeof content.stop === 'number' && content.stop > 0 && content.stop > maxStop) {
      maxStop = content.stop;
    }

    const key = content.historyId || `${content.fullName || ''}::${content.name || ''}`;
    const existing = latestByTest.get(key);
    const currentFailed = content.status === 'failed' || content.status === 'broken';
    const currentStop = typeof content.stop === 'number' ? content.stop : (typeof content.start === 'number' ? content.start : 0);

    if (!existing) {
      latestByTest.set(key, { content, stop: currentStop, hadFailure: currentFailed });
    } else {
      const hadFailure = existing.hadFailure || currentFailed;
      if (currentStop >= existing.stop) {
        latestByTest.set(key, { content, stop: currentStop, hadFailure });
      } else {
        existing.hadFailure = hadFailure;
      }
    }
  });

  latestByTest.forEach(({ content, hadFailure }) => {
    total++;
    if (content.status === 'passed') {
      passed++;
      if (hadFailure) flaky++;
    } else if (content.status === 'broken') broken++;
    else if (content.status === 'failed') {
      failed++;
      failedTests.push(content.name);

      // Capture first failed test details
      if (!firstFailedTestName) {
        firstFailedTestName = content.name || 'Unknown';
        firstFailedTestDuration = content.stop - content.start || 0;

        // Extract steps from steps array
        if (content.steps && content.steps.length > 0) {
          firstFailedTestSteps = content.steps
            .map(step => `${step.name}${step.status === 'failed' ? ' [FAILED]' : ''}`)
            .join(' -> ');

          // Find the failed step
          const failedStep = content.steps.find(s => s.status === 'failed');
          if (failedStep) {
            firstFailedTestFailedStep = failedStep.name;
            if (failedStep.statusDetails && failedStep.statusDetails.message) {
              firstFailedTestFailedStepError = failedStep.statusDetails.message;
            }
          }
        } else {
          firstFailedTestSteps = 'No steps recorded';
        }

        // Extract error message from statusDetails
        if (content.statusDetails && content.statusDetails.message) {
          firstFailedTestErrorMessage = content.statusDetails.message;
          firstFailedTestFullError = content.statusDetails.message;
        } else if (content.statusDetails && content.statusDetails.trace) {
          const trace = content.statusDetails.trace;
          firstFailedTestErrorMessage = trace.split('\n')[0];
          firstFailedTestFullError = trace;
        } else {
          firstFailedTestErrorMessage = 'Unknown error';
          firstFailedTestFullError = 'Unknown error';
        }
      }
    } else if (content.status === 'skipped') skipped++;
  });
}

const htmlList = failedTests.length
  ? `<ul style="margin:0; padding-left:20px;">${failedTests.map(t => `<li>${t}</li>`).join('')}</ul>`
  : '<p>No failed tests.</p>';

// --- Extract screenshot (base64) and error-context from test-results ---
if (failed > 0 && fs.existsSync(testResultsDir)) {
  const testDirs = fs.readdirSync(testResultsDir).filter(d =>
    fs.statSync(path.join(testResultsDir, d)).isDirectory()
  );

  for (const dir of testDirs) {
    const dirPath = path.join(testResultsDir, dir);
    const files = fs.readdirSync(dirPath);

    // Find screenshot
    if (!firstFailedTestScreenshotBase64) {
      const screenshotFile = files.find(f => f.endsWith('.png'));
      if (screenshotFile) {
        const screenshotPath = path.join(dirPath, screenshotFile);
        firstFailedTestScreenshotBase64 = fs.readFileSync(screenshotPath).toString('base64');
        console.log(`Screenshot found: ${screenshotPath} (${firstFailedTestScreenshotBase64.length} chars base64)`);
      }
    }

    // Find error-context.md
    if (!firstFailedTestErrorContext) {
      const contextFile = files.find(f => f === 'error-context.md');
      if (contextFile) {
        const contextPath = path.join(dirPath, contextFile);
        firstFailedTestErrorContext = fs.readFileSync(contextPath, 'utf8');
        console.log(`Error context found: ${contextPath}`);
      }
    }

    if (firstFailedTestScreenshotBase64 && firstFailedTestErrorContext) break;
  }
}

// Write summary metrics to files consumed by GitHub Actions notification steps
fs.writeFileSync('total-tests.txt', total.toString());
fs.writeFileSync('passed-tests.txt', passed.toString());
fs.writeFileSync('failed-tests-count.txt', failed.toString());
fs.writeFileSync('broken-tests.txt', broken.toString());
fs.writeFileSync('skipped-tests.txt', skipped.toString());
fs.writeFileSync('flaky-tests.txt', flaky.toString());
fs.writeFileSync('failed-tests.html', htmlList);

// Write failed test details
fs.writeFileSync('failed-test-name.txt', firstFailedTestName);
fs.writeFileSync('failed-test-steps.txt', firstFailedTestSteps);
fs.writeFileSync('failed-test-error.txt', firstFailedTestErrorMessage);
fs.writeFileSync('failed-test-full-error.txt', firstFailedTestFullError);
fs.writeFileSync('failed-test-failed-step.txt', firstFailedTestFailedStep);
fs.writeFileSync('failed-test-failed-step-error.txt', firstFailedTestFailedStepError);
fs.writeFileSync('failed-test-duration.txt', firstFailedTestDuration.toString());
fs.writeFileSync('failed-test-screenshot-base64.txt', firstFailedTestScreenshotBase64);
fs.writeFileSync('failed-test-error-context.txt', firstFailedTestErrorContext);

function formatDuration(ms) {
  if (!ms || ms <= 0 || !isFinite(ms)) return '0s';
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

const totalDurationMs = (maxStop > minStart && isFinite(minStart)) ? (maxStop - minStart) : 0;
const formattedDuration = formatDuration(totalDurationMs);
fs.writeFileSync('build-duration.txt', formattedDuration);

const retriedCount = Math.max(0, rawAttempts - total);
console.log(`\nSummary: ${total} unique tests (${rawAttempts} attempts, ${retriedCount} retries) — ${passed} passed, ${failed} failed, ${broken} broken, ${skipped} skipped, ${flaky} flaky`);
console.log(`Execution duration: ${formattedDuration}`);
console.log(`Screenshot base64: ${firstFailedTestScreenshotBase64 ? 'YES' : 'NO'}`);
console.log(`Error context: ${firstFailedTestErrorContext ? 'YES' : 'NO'}`);
