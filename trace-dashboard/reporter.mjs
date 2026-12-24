import path from 'node:path';
import { writeFile, mkdir } from 'node:fs/promises';
import { stripAnsi, normalizeSteps, statusFor } from './src/data.mjs';
import { embedAttachments, writeReport } from './src/build.mjs';

export default class TraceReporter {
  constructor(options = {}) { this.options = options; this.errors = []; }
  printsToStdio() { return true; }
  onBegin(config, suite) { this.config = config; this.suite = suite; }
  onError(error) { this.errors.push(stripAnsi(error.stack || error.message || error.value || 'Run error')); }
  async onEnd(result) {
    const root = this.config?.rootDir || process.cwd();
    const tests = (this.suite?.allTests() || []).map(test => {
      const project = test.parent.project()?.name || 'default';
      return {
        id: test.id, title: test.title, suite: test.titlePath().slice(2, -1).join(' › '),
        file: path.relative(root, test.location.file).replaceAll('\\', '/'), line: test.location.line,
        project, tags: test.tags || [], annotations: test.annotations || [], expectedStatus: test.expectedStatus,
        status: statusFor(test.results, test.expectedStatus, test.outcome()),
        duration: test.results.reduce((n, r) => n + r.duration, 0),
        attempts: test.results.map(r => ({
          retry: r.retry, status: r.status, duration: r.duration, startTime: r.startTime.toISOString(), worker: r.workerIndex,
          errors: r.errors.map(e => stripAnsi(e.stack || e.message || e.value || 'Unknown error')),
          steps: normalizeSteps(r.steps),
          attachments: r.attachments.map(a => ({ name: a.name, contentType: a.contentType, path: a.path, body: a.body?.toString('base64') })),
          stdout: r.stdout.map(s => stripAnsi(Buffer.isBuffer(s) ? s.toString() : s)).join(''),
          stderr: r.stderr.map(s => stripAnsi(Buffer.isBuffer(s) ? s.toString() : s)).join(''),
        })),
      };
    });

    // Compute accurate wall-clock duration across sharded attempts when result.duration is minimal (e.g. merge-reports)
    let wallDuration = result.duration || 0;
    const starts = [];
    const ends = [];
    for (const t of tests) {
      for (const a of t.attempts) {
        const s = Date.parse(a.startTime);
        if (Number.isFinite(s) && s > 0) {
          starts.push(s);
          ends.push(s + (a.duration || 0));
        }
      }
    }
    if (starts.length > 0) {
      const span = Math.max(...ends) - Math.min(...starts);
      if (span > wallDuration) wallDuration = span;
    }

    const report = {
      schemaVersion: 1, title: this.options.title || 'Councilbox', source: 'Playwright',
      startTime: starts.length > 0 ? new Date(Math.min(...starts)).toISOString() : result.startTime.toISOString(),
      duration: wallDuration, workers: this.config?.workers || 0,
      runStatus: result.status, tests, errors: this.errors, history: [],
    };

    const skipContentTypes = this.options.skipContentTypes
      || (process.env.TRACE_SKIP_VIDEOS === 'true' ? ['video/', 'application/zip'] : []);

    await embedAttachments(report, {
      baseDir: root,
      maxAttachmentBytes: this.options.maxAttachmentBytes,
      maxTotalAttachmentBytes: this.options.maxTotalAttachmentBytes,
      skipContentTypes,
    });

    const jsonOutput = this.options.jsonOutputFile || process.env.TRACE_JSON_OUTPUT;
    if (jsonOutput) {
      const jsonPath = path.resolve(process.cwd(), jsonOutput);
      await mkdir(path.dirname(jsonPath), { recursive: true });
      await writeFile(jsonPath, JSON.stringify(report), 'utf8');
      console.log(`\n  Trace JSON: ${jsonPath}`);
    }

    if (this.options.writeHtml !== false) {
      const output = path.resolve(process.cwd(), this.options.outputFile || 'dashboard-report.html');
      await writeReport(report, output, { historyFile: this.options.history === false ? undefined : `${output}.history.json` });
      console.log(`\n  Trace dashboard: ${output}\n`);
    }
  }
}
