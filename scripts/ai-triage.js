/**
 * AI Failure Triage
 * -----------------
 * Reads allure-results after a Playwright run, collects ALL failures (error, failed step,
 * error-context / ARIA snapshot), groups them by signature, and sends them to Gemini for classification.
 *
 * Output:
 *   ai-triage/triage.json   - structured JSON (for email/Teams/downstream automation)
 *   ai-triage/triage.md     - human-readable report
 *   $GITHUB_STEP_SUMMARY    - same report in the GitHub Actions summary (when present)
 *
 * Env:
 *   GEMINI_API_KEY         - if unset, only local heuristic grouping runs (no AI call)
 *   GEMINI_MODEL           - default: gemini-helium
 *   GEMINI_THINKING_LEVEL  - optional: MINIMAL | LOW | MEDIUM | HIGH | XHIGH (default: MEDIUM for gemini-helium)
 *   TRIAGE_LATEST_RUN=true - locally: keep only the latest run from allure-results (CI has only one)
 *
 * This script NEVER fails the build (always exits 0).
 */
const fs = require('fs');
const path = require('path');
const { TRIAGE_CATEGORIES, redactSensitiveData } = require('./triage-summary');

const MERGED_JSON = process.env.PLAYWRIGHT_MERGED_JSON || 'playwright-merged.json';
const RESULTS_DIR = process.env.ALLURE_RESULTS_DIR || 'allure-results';
const OUT_DIR = 'ai-triage';
const MODEL = process.env.GEMINI_MODEL || 'gemini-helium';
const THINKING_LEVEL = (process.env.GEMINI_THINKING_LEVEL || (MODEL === 'gemini-helium' ? 'MEDIUM' : '')).trim().toUpperCase();
const API_KEY = process.env.GEMINI_API_KEY;
const MAX_CONTEXT_CHARS = 2500; // per failure, for error-context (ARIA snapshot)
const MAX_ERROR_CHARS = 1200;

const CATEGORIES = TRIAGE_CATEGORIES;

// ---------- helpers ----------
const stripAnsi = (s = '') => s.replace(/\u001b\[[0-9;]*m/g, '');
const clip = (s = '', n) => (s.length > n ? s.slice(0, n) + '\n…[truncated]' : s);

function label(result, name) {
  return (result.labels || []).filter(l => l.name === name).map(l => l.value);
}

function findFailedStep(steps, trail = []) {
  for (const s of steps || []) {
    if (s.status === 'failed' || s.status === 'broken') {
      const labelName = s.title || s.name || 'Step';
      const deeper = findFailedStep(s.steps, [...trail, labelName]);
      return deeper || [...trail, labelName].join(' › ');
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

function findAttachment(steps, attachments, name) {
  const all = [...(attachments || [])];
  const walk = list => (list || []).forEach(s => { all.push(...(s.attachments || [])); walk(s.steps); });
  walk(steps);
  return all.find(a => a.name === name);
}

/** Normalizes an error into a signature so identical root causes land in the same group. */
function signature(error, failedStep) {
  const firstLine = stripAnsi(error).split('\n').find(l => l.trim()) || '';
  const norm = firstLine
    .replace(/'[^']*'|"[^"]*"/g, '"…"')
    .replace(/\d+/g, 'N')
    .slice(0, 160);
  const step = (failedStep || '').split(' › ')[0].replace(/\d+/g, 'N');
  return `${step} || ${norm}`;
}

function heuristicCategory(error) {
  const e = error.toLowerCase();
  if (/net::err|econnrefused|502|503|504|bad gateway|service unavailable/.test(e)) return 'ENVIRONMENT';
  if (/typeerror|referenceerror|is not a function|cannot read properties/.test(e)) return 'TEST_CODE_BUG';
  if (/strict mode violation/.test(e)) return 'LOCATOR_CHANGE';
  if (/timeout.*(waitfor|waiting for locator|tobevisible)/s.test(e)) return 'LOCATOR_CHANGE';
  if (/expect\(.*\)\.(tohavetext|tocontaintext|tohavevalue|tobe|toequal)/s.test(e)) return 'PRODUCT_BUG';
  return 'UNKNOWN';
}

// ---------- 1) load failures ----------
function loadFailuresFromMergedJson() {
  if (!fs.existsSync(MERGED_JSON)) return null;
  let report;
  try {
    report = JSON.parse(fs.readFileSync(MERGED_JSON, 'utf8'));
  } catch {
    return null;
  }
  if (!report || !Array.isArray(report.tests)) return null;

  const failures = [];
  for (const t of report.tests) {
    if (t.status !== 'failed') continue;
    const lastAttempt = (t.attempts || []).at(-1) || {};
    const error = stripAnsi((lastAttempt.errors || []).join('\n\n'));
    const failedStep = findFailedStep(lastAttempt.steps || []);
    const atts = lastAttempt.attachments || [];
    const ctxAtt = atts.find(a => a.name === 'error-context');
    const netAtt = atts.find(a => a.name === 'console-and-network-errors.txt' || a.name === 'console-and-network-errors');
    const ctxParts = [decodeAttachmentText(ctxAtt), decodeAttachmentText(netAtt)].filter(Boolean);
    const errorContext = ctxParts.join('\n\n');
    const location = [t.file, t.suite, t.title].filter(Boolean).join(' › ');

    failures.push({
      id: `F${failures.length + 1}`,
      testId: t.id,
      name: t.title,
      location,
      suite: t.suite || '',
      tags: t.tags || [],
      status: t.status,
      failedStep,
      error: clip(error, MAX_ERROR_CHARS),
      errorContext: clip(errorContext, MAX_CONTEXT_CHARS),
      durationMs: lastAttempt.duration || t.duration || 0,
    });
  }
  return failures;
}

function loadFailures() {
  const fromMerged = loadFailuresFromMergedJson();
  if (fromMerged !== null) {
    console.log(`[ai-triage] Loaded ${fromMerged.length} failure(s) from ${MERGED_JSON}.`);
    return fromMerged;
  }
  if (!fs.existsSync(RESULTS_DIR)) return [];
  let results = fs.readdirSync(RESULTS_DIR)
    .filter(f => f.endsWith('-result.json'))
    .map(f => { try { return JSON.parse(fs.readFileSync(path.join(RESULTS_DIR, f), 'utf8')); } catch { return null; } })
    .filter(Boolean);

  if (process.env.TRIAGE_LATEST_RUN === 'true' && results.length) {
    // locally allure-results accumulates multiple runs: keep only the latest run (gap > 30 min = new run)
    const sorted = [...results].sort((a, b) => b.start - a.start);
    const kept = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      if (kept[kept.length - 1].start - sorted[i].stop > 30 * 60 * 1000) break;
      kept.push(sorted[i]);
    }
    results = kept;
  }

  // if the same test appears multiple times (retries), keep the latest result
  const latestByHistory = new Map();
  for (const r of results) {
    const key = r.historyId || r.fullName + r.name;
    const prev = latestByHistory.get(key);
    if (!prev || r.stop > prev.stop) latestByHistory.set(key, r);
  }

  const failures = [];
  for (const r of latestByHistory.values()) {
    if (r.status !== 'failed' && r.status !== 'broken') continue;
    const error = stripAnsi(r.statusDetails?.message || '');
    const failedStep = findFailedStep(r.steps);
    const ctxAtt = findAttachment(r.steps, r.attachments, 'error-context');
    let errorContext = '';
    if (ctxAtt?.source) {
      const p = path.join(RESULTS_DIR, ctxAtt.source);
      if (fs.existsSync(p)) errorContext = fs.readFileSync(p, 'utf8');
    }
    failures.push({
      id: `F${failures.length + 1}`,
      name: r.name,
      location: r.fullName,
      suite: label(r, 'subSuite')[0] || '',
      tags: label(r, 'tag'),
      status: r.status,
      failedStep,
      error: clip(error, MAX_ERROR_CHARS),
      errorContext: clip(errorContext, MAX_CONTEXT_CHARS),
      durationMs: (r.stop || 0) - (r.start || 0),
    });
  }
  return failures;
}

// ---------- 2) local grouping ----------
function preGroup(failures) {
  const groups = new Map();
  for (const f of failures) {
    const sig = signature(f.error, f.failedStep);
    if (!groups.has(sig)) groups.set(sig, []);
    groups.get(sig).push(f);
  }
  return [...groups.entries()].map(([sig, items], i) => ({ groupId: `G${i + 1}`, signature: sig, items }));
}

// ---------- 3) Gemini ----------
async function askGemini(groups) {
  const payload = groups.map(g => ({
    groupId: g.groupId,
    count: g.items.length,
    tests: g.items.map(f => ({
      id: f.id,
      name: redactSensitiveData(f.name),
      location: redactSensitiveData(f.location),
      failedStep: redactSensitiveData(f.failedStep),
    })),
    // send details only for the first test in the group — the rest share the same error signature
    sample: {
      error: redactSensitiveData(g.items[0].error),
      errorContext: redactSensitiveData(g.items[0].errorContext),
    },
  }));

  const prompt = `You are a senior QA engineer triaging Playwright E2E test failures (TypeScript, staging environment).
You receive failure groups (already pre-grouped by similar error signature). Determine the root cause for each group.
You may merge groups if they share the same underlying root cause.

Categories (use exactly one key):
- PRODUCT_BUG: the application behaves incorrectly (wrong data, UI error, backend 500, etc.)
- LOCATOR_CHANGE: the UI changed so the locator no longer matches (the element exists under a different label/role in the snapshot)
- FLAKY_TIMING: the element appears too late, race condition, animations, networkidle
- TEST_DATA: missing data, duplicates, deleted/modified by another test
- ENVIRONMENT: staging unavailable, network error, expired auth/session, WAF
- TEST_CODE_BUG: bug in the test code itself
- UNKNOWN: not enough evidence

Rules:
- "errorContext" is the ARIA snapshot of the page at the moment of failure — use it as primary evidence (e.g., if a locator looks for "CIF" while the snapshot shows "Tax ID", that is LOCATOR_CHANGE).
- Do not fabricate details. Lower confidence when uncertain.
- Write concisely in English.

Return ONLY valid JSON in this format:
{
  "summary": "1-2 sentences: how many failures, how many root causes, and what is most urgent",
  "rootCauses": [
    {
      "title": "short root cause title",
      "category": "PRODUCT_BUG|LOCATOR_CHANGE|FLAKY_TIMING|TEST_DATA|ENVIRONMENT|TEST_CODE_BUG|UNKNOWN",
      "confidence": 0.0,
      "groupIds": ["G1"],
      "evidence": "what in the error/snapshot proves this",
      "suggestedAction": "concrete next step (e.g., update locator, file a bug, increase timeout...)"
    }
  ]
}

Failures:
${JSON.stringify(payload, null, 1)}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
  const generationConfig = {
    temperature: 0.2,
    responseMimeType: 'application/json',
    ...(THINKING_LEVEL ? { thinkingConfig: { thinkingLevel: THINKING_LEVEL } } : {}),
  };
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig,
  };

  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';
      return JSON.parse(text.replace(/^```json\s*|\s*```$/g, ''));
    }
    const errText = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 3) {
      console.log(`Gemini ${res.status}, attempt ${attempt}/3, retrying…`);
      await new Promise(r => setTimeout(r, attempt * 15000));
      continue;
    }
    throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 300)}`);
  }
}

// ---------- 4) fallback without AI ----------
function heuristicTriage(groups) {
  return {
    summary: `${groups.reduce((n, g) => n + g.items.length, 0)} failure(s) in ${groups.length} group(s) (heuristic grouping, no AI analysis).`,
    rootCauses: groups.map(g => ({
      title: g.signature.split(' || ')[1] || g.signature,
      category: heuristicCategory(g.items[0].error),
      confidence: null,
      groupIds: [g.groupId],
      evidence: g.items[0].error.split('\n')[0],
      suggestedAction: '',
    })),
  };
}

// ---------- 5) markdown report ----------
function toMarkdown(triage, groups, failures, usedAI) {
  const byGroup = Object.fromEntries(groups.map(g => [g.groupId, g.items]));
  const lines = [];
  lines.push(`## 🤖 AI Failure Triage`);
  lines.push('');
  lines.push(`**${failures.length} failure(s) → ${triage.rootCauses.length} root cause(s)** · ${usedAI ? `model: \`${MODEL}\`` : 'heuristic (no AI)'}`);
  lines.push('');
  if (triage.summary) lines.push(`> ${triage.summary}`, '');

  const counts = {};
  for (const rc of triage.rootCauses) {
    const n = (rc.groupIds || []).reduce((s, id) => s + (byGroup[id]?.length || 0), 0);
    counts[rc.category] = (counts[rc.category] || 0) + n;
  }
  lines.push('| Category | Failures |', '|---|---|');
  for (const [cat, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) {
    lines.push(`| ${CATEGORIES[cat] || cat} | ${n} |`);
  }
  lines.push('');

  triage.rootCauses
    .map(rc => ({ ...rc, tests: (rc.groupIds || []).flatMap(id => byGroup[id] || []) }))
    .sort((a, b) => b.tests.length - a.tests.length)
    .forEach((rc, i) => {
      const conf = rc.confidence != null ? ` · confidence ${Math.round(rc.confidence * 100)}%` : '';
      lines.push(`### ${i + 1}. ${rc.title}`);
      lines.push(`${CATEGORIES[rc.category] || rc.category} · **${rc.tests.length} test(s)**${conf}`);
      lines.push('');
      if (rc.evidence) lines.push(`**Evidence:** ${rc.evidence}`, '');
      if (rc.suggestedAction) lines.push(`**Next step:** ${rc.suggestedAction}`, '');
      lines.push('<details><summary>Tests</summary>', '');
      rc.tests.forEach(t => lines.push(`- \`${t.location}\` — ${t.name}${t.failedStep ? `  \n  ↳ failed at: _${t.failedStep}_` : ''}`));
      lines.push('', '</details>', '');
    });
  return lines.join('\n');
}

// ---------- main ----------
(async () => {
  try {
    const failures = loadFailures();
    fs.mkdirSync(OUT_DIR, { recursive: true });

    if (!failures.length) {
      const md = '## 🤖 AI Failure Triage\n\n✅ No failures — nothing to analyze.\n';
      fs.writeFileSync(path.join(OUT_DIR, 'triage.md'), md);
      fs.writeFileSync(path.join(OUT_DIR, 'triage.json'), JSON.stringify({ failures: 0, rootCauses: [] }, null, 2));
      if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
      console.log('No failures.');
      return;
    }

    const groups = preGroup(failures);
    console.log(`Found ${failures.length} failure(s) in ${groups.length} local group(s).`);

    let triage;
    let usedAI = false;
    if (API_KEY) {
      try {
        triage = await askGemini(groups);
        usedAI = true;
        // safety net: groups omitted by AI must not disappear
        const covered = new Set(triage.rootCauses.flatMap(rc => rc.groupIds || []));
        const missed = groups.filter(g => !covered.has(g.groupId));
        if (missed.length) triage.rootCauses.push(...heuristicTriage(missed).rootCauses);
      } catch (e) {
        console.log(`⚠️ AI analysis failed (${e.message}). Falling back to heuristics.`);
      }
    } else {
      console.log('GEMINI_API_KEY is not set — using heuristics.');
    }
    if (!triage) triage = heuristicTriage(groups);

    const md = toMarkdown(triage, groups, failures, usedAI);
    fs.writeFileSync(path.join(OUT_DIR, 'triage.md'), md);
    fs.writeFileSync(
      path.join(OUT_DIR, 'triage.json'),
      JSON.stringify({
        model: usedAI ? MODEL : null,
        failures: failures.length,
        ...triage,
        groups: groups.map(g => ({
          groupId: g.groupId,
          signature: g.signature,
          tests: g.items.map(f => ({
            testId: f.testId || null,
            name: f.name,
            location: f.location,
            failedStep: f.failedStep || null,
          })),
        })),
      }, null, 2)
    );
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
    console.log(md);
  } catch (e) {
    console.log(`⚠️ AI triage error: ${e.stack || e.message}`);
  }
  process.exit(0);
})();
