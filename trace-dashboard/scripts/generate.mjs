import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { fromPlaywright, normalizeSteps, parseJSON, stripAnsi, validateReport } from '../src/data.mjs';
import { embedAttachments, writeReport } from '../src/build.mjs';

export async function fromAllure(directory, { title = 'Councilbox' } = {}) {
  const summary = JSON.parse(await readFile(path.join(directory, 'widgets/summary.json'), 'utf8'));
  const cases = path.join(directory, 'data/test-cases');
  const files = (await readdir(cases)).filter(f => f.endsWith('.json'));
  const results = await Promise.all(files.map(async file => JSON.parse(await readFile(path.join(cases, file), 'utf8'))));
  const tests = results.filter(r => !r.hidden && !r.retry).map(r => {
    const label = name => (r.labels || []).find(l => l.name === name)?.value;
    const attachmentList = [];
    function collect(stage) {
      if (!stage) return;
      attachmentList.push(...(stage.attachments || []));
      for (const s of stage.steps || []) collect(s);
    }
    const stages = [...(r.beforeStages || []), r.testStage, ...(r.afterStages || [])].filter(Boolean);
    stages.forEach(collect);
    const location = (r.fullName || '').match(/^(.*):(\d+):(\d+)$/);
    const status = r.status === 'passed' ? (r.flaky ? 'flaky' : 'passed') : r.status === 'skipped' || r.status === 'unknown' ? 'skipped' : 'failed';
    const errors = [r.statusMessage, r.statusTrace].filter(Boolean).map(stripAnsi);
    return {
      id: r.uid, title: r.name, suite: label('subSuite') || label('suite') || '',
      file: location?.[1] || label('suite') || r.fullName || '', line: Number(location?.[2] || 0),
      project: r.parameters?.find(p => p.name === 'Project')?.value || label('parentSuite') || 'default',
      tags: (r.labels || []).filter(l => l.name === 'tag').map(l => `@${l.value}`),
      annotations: [], status, expectedStatus: 'passed', duration: r.time?.duration || 0,
      retryCount: r.retriesCount || 0,
      attempts: [{
        retry: r.retriesCount || 0, status: r.status, duration: r.time?.duration || 0,
        startTime: new Date(r.time?.start || summary.time.start).toISOString(), worker: label('thread') || 0,
        errors, steps: normalizeSteps(stages), stdout: '', stderr: '',
        attachments: attachmentList.map(a => ({ name: a.name || 'Attachment', contentType: a.type || 'application/octet-stream', path: path.join(directory, 'data/attachments', a.source || '') })),
      }],
    };
  });
  return {
    schemaVersion: 1, title, source: 'Allure report', startTime: new Date(summary.time.start).toISOString(),
    duration: summary.time.duration || 0, workers: 0, tests, errors: [], history: [],
  };
}

export async function generate(input, output, options = {}) {
  const source = path.resolve(input);
  const info = await stat(source);
  const report = info.isDirectory() ? await fromAllure(source, options) : null;
  let data = report;
  if (!data) {
    const raw = parseJSON(await readFile(source, 'utf8'));
    data = raw.schemaVersion === 1 ? validateReport(raw) : fromPlaywright(raw, options);
  }
  if (options.title) data.title = options.title;
  if (options.meta) data.meta = { ...(data.meta || {}), ...options.meta };
  if (options.triageFile) {
    try {
      const triageRaw = JSON.parse(await readFile(path.resolve(options.triageFile), 'utf8'));
      if (triageRaw && typeof triageRaw === 'object') data.triage = triageRaw;
    } catch { /* Triage file optional */ }
  }
  await embedAttachments(data, {
    baseDir: options.baseDir || path.dirname(source),
    maxAttachmentBytes: options.maxAttachmentBytes,
    maxTotalAttachmentBytes: options.maxTotalAttachmentBytes,
    skipContentTypes: options.skipContentTypes || [],
  });
  return writeReport(data, output, { historyFile: options.historyFile, historyLimit: options.historyLimit || 30 });
}

function parseCliArgs(argv) {
  const positional = [];
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--triage' && argv[i + 1]) opts.triageFile = argv[++i];
    else if (arg === '--history' && argv[i + 1]) opts.historyFile = argv[++i];
    else if (arg === '--build' && argv[i + 1]) { opts.meta = { ...(opts.meta || {}), buildNumber: argv[++i] }; }
    else if (arg === '--branch' && argv[i + 1]) { opts.meta = { ...(opts.meta || {}), branch: argv[++i] }; }
    else if (arg === '--env' && argv[i + 1]) { opts.meta = { ...(opts.meta || {}), environment: argv[++i] }; }
    else if (arg === '--run-url' && argv[i + 1]) { opts.meta = { ...(opts.meta || {}), githubRunUrl: argv[++i] }; }
    else if (arg === '--skip-videos') opts.skipContentTypes = ['video/', 'application/zip'];
    else positional.push(arg);
  }
  return { positional, opts };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const { positional, opts } = parseCliArgs(process.argv.slice(2));
  const [input, output = 'dashboard-report.html', title = 'Councilbox'] = positional;
  if (!input) {
    console.log('Usage: node scripts/generate.mjs <playwright-merged.json | allure-report> [output.html] [title] [--triage ai-triage/triage.json] [--history history.json] [--skip-videos]');
    process.exitCode = 1;
  } else {
    try { console.log(`Trace dashboard: ${await generate(input, output, { title, ...opts })}`); }
    catch (error) { console.error(`Could not generate dashboard: ${error.message}`); process.exitCode = 1; }
  }
}
