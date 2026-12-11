/**
 * AI Failure Triage
 * ------------------
 * Čita allure-results nakon Playwright runa, skuplja SVE padove (error, korak koji je pao,
 * error-context / ARIA snapshot), grupiše ih po uzroku i šalje Geminiju na klasifikaciju.
 *
 * Izlaz:
 *   ai-triage/triage.json   – strukturisan rezultat (za email/Teams/kasnije automatizacije)
 *   ai-triage/triage.md     – čitljiv izvještaj
 *   $GITHUB_STEP_SUMMARY    – isti izvještaj u GitHub Actions summary (ako postoji)
 *
 * Env:
 *   GEMINI_API_KEY   – ako nije postavljen, radi se samo lokalno grupisanje (bez AI-ja)
 *   GEMINI_MODEL     – default: gemini-2.5-flash
 *   TRIAGE_LATEST_RUN=true – lokalno: uzmi samo zadnji run iz allure-results (CI ima samo jedan)
 *
 * Skripta NIKAD ne obara build (uvijek exit 0).
 */
const fs = require('fs');
const path = require('path');

const RESULTS_DIR = process.env.ALLURE_RESULTS_DIR || 'allure-results';
const OUT_DIR = 'ai-triage';
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const API_KEY = process.env.GEMINI_API_KEY;
const MAX_CONTEXT_CHARS = 2500; // po padu, za error-context (ARIA snapshot)
const MAX_ERROR_CHARS = 1200;

const CATEGORIES = {
  PRODUCT_BUG: '🐞 Pravi bug u aplikaciji',
  LOCATOR_CHANGE: '🎯 Promijenjen UI / lokator',
  FLAKY_TIMING: '⏱️ Flaky / timing',
  TEST_DATA: '🧪 Test data',
  ENVIRONMENT: '🌐 Okruženje / mreža / staging',
  TEST_CODE_BUG: '🧩 Bug u test kodu',
  UNKNOWN: '❓ Nejasno',
};

// ---------- helpers ----------
const stripAnsi = (s = '') => s.replace(/\u001b\[[0-9;]*m/g, '');
const clip = (s = '', n) => (s.length > n ? s.slice(0, n) + '\n…[skraćeno]' : s);

function label(result, name) {
  return (result.labels || []).filter(l => l.name === name).map(l => l.value);
}

function findFailedStep(steps, trail = []) {
  for (const s of steps || []) {
    if (s.status === 'failed' || s.status === 'broken') {
      const deeper = findFailedStep(s.steps, [...trail, s.name]);
      return deeper || [...trail, s.name].join(' › ');
    }
  }
  return null;
}

function findAttachment(steps, attachments, name) {
  const all = [...(attachments || [])];
  const walk = list => (list || []).forEach(s => { all.push(...(s.attachments || [])); walk(s.steps); });
  walk(steps);
  return all.find(a => a.name === name);
}

/** Normalizuje error u "potpis" da bi isti uzrok završio u istoj grupi. */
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

// ---------- 1) učitaj padove ----------
function loadFailures() {
  if (!fs.existsSync(RESULTS_DIR)) return [];
  let results = fs.readdirSync(RESULTS_DIR)
    .filter(f => f.endsWith('-result.json'))
    .map(f => { try { return JSON.parse(fs.readFileSync(path.join(RESULTS_DIR, f), 'utf8')); } catch { return null; } })
    .filter(Boolean);

  if (process.env.TRIAGE_LATEST_RUN === 'true' && results.length) {
    // lokalno allure-results gomila više runova: uzmi rezultate zadnjeg runa (praznina > 30 min = novi run)
    const sorted = [...results].sort((a, b) => b.start - a.start);
    const kept = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      if (kept[kept.length - 1].start - sorted[i].stop > 30 * 60 * 1000) break;
      kept.push(sorted[i]);
    }
    results = kept;
  }

  // ako se isti test pojavi više puta (retries), zadrži zadnji rezultat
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

// ---------- 2) lokalno grupisanje ----------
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
    tests: g.items.map(f => ({ id: f.id, name: f.name, location: f.location, failedStep: f.failedStep })),
    // detalje šaljemo samo za prvi test u grupi – ostali imaju isti potpis greške
    sample: {
      error: g.items[0].error,
      errorContext: g.items[0].errorContext,
    },
  }));

  const prompt = `Ti si senior QA inženjer koji radi triage padova Playwright E2E testova (TypeScript, staging okruženje).
Dobijaš grupe padova (već grupisane po sličnoj grešci). Za svaku grupu odredi pravi uzrok.
Grupe slobodno spoji ako imaju isti stvarni uzrok.

Kategorije (koristi tačno jedan ključ):
- PRODUCT_BUG: aplikacija se ponaša pogrešno (pogrešni podaci, greška u UI-ju, 500 iz backenda...)
- LOCATOR_CHANGE: UI se promijenio pa lokator više ne pogađa element (element postoji pod drugim imenom/ulogom u snapshotu)
- FLAKY_TIMING: element se pojavi ali prekasno, race condition, animacije, networkidle
- TEST_DATA: podaci ne postoje, duplikati, prethodni test ih je obrisao/izmijenio
- ENVIRONMENT: staging nedostupan, mreža, auth/sesija istekla, WAF
- TEST_CODE_BUG: greška u samom test kodu
- UNKNOWN: nema dovoljno dokaza

Pravila:
- "errorContext" je ARIA snapshot stranice u trenutku pada – koristi ga kao glavni dokaz (npr. ako lokator traži "CIF" a snapshot pokazuje polje "Tax ID", to je LOCATOR_CHANGE).
- Ne izmišljaj. Ako nisi siguran, snizi confidence.
- Piši kratko, na bosanskom jeziku.

Vrati ISKLJUČIVO JSON u formatu:
{
  "summary": "1-2 rečenice: koliko padova, koliko stvarnih uzroka, šta je najhitnije",
  "rootCauses": [
    {
      "title": "kratak naziv uzroka",
      "category": "PRODUCT_BUG|LOCATOR_CHANGE|FLAKY_TIMING|TEST_DATA|ENVIRONMENT|TEST_CODE_BUG|UNKNOWN",
      "confidence": 0.0,
      "groupIds": ["G1"],
      "evidence": "šta u erroru/snapshotu to dokazuje",
      "suggestedAction": "konkretan sljedeći korak (npr. novi lokator, prijaviti bug, povećati timeout...)"
    }
  ]
}

Padovi:
${JSON.stringify(payload, null, 1)}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature: 0.2, responseMimeType: 'application/json' },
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
      console.log(`Gemini ${res.status}, pokušaj ${attempt}/3, čekam…`);
      await new Promise(r => setTimeout(r, attempt * 15000));
      continue;
    }
    throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 300)}`);
  }
}

// ---------- 4) fallback bez AI-ja ----------
function heuristicTriage(groups) {
  return {
    summary: `${groups.reduce((n, g) => n + g.items.length, 0)} padova u ${groups.length} grupa (bez AI analize – heuristika).`,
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

// ---------- 5) izvještaj ----------
function toMarkdown(triage, groups, failures, usedAI) {
  const byGroup = Object.fromEntries(groups.map(g => [g.groupId, g.items]));
  const lines = [];
  lines.push(`## 🤖 AI Failure Triage`);
  lines.push('');
  lines.push(`**${failures.length} padova → ${triage.rootCauses.length} uzroka** · ${usedAI ? `model: \`${MODEL}\`` : 'heuristika (bez AI)'}`);
  lines.push('');
  if (triage.summary) lines.push(`> ${triage.summary}`, '');

  const counts = {};
  for (const rc of triage.rootCauses) {
    const n = (rc.groupIds || []).reduce((s, id) => s + (byGroup[id]?.length || 0), 0);
    counts[rc.category] = (counts[rc.category] || 0) + n;
  }
  lines.push('| Kategorija | Padova |', '|---|---|');
  for (const [cat, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) {
    lines.push(`| ${CATEGORIES[cat] || cat} | ${n} |`);
  }
  lines.push('');

  triage.rootCauses
    .map(rc => ({ ...rc, tests: (rc.groupIds || []).flatMap(id => byGroup[id] || []) }))
    .sort((a, b) => b.tests.length - a.tests.length)
    .forEach((rc, i) => {
      const conf = rc.confidence != null ? ` · sigurnost ${Math.round(rc.confidence * 100)}%` : '';
      lines.push(`### ${i + 1}. ${rc.title}`);
      lines.push(`${CATEGORIES[rc.category] || rc.category} · **${rc.tests.length} test(ova)**${conf}`);
      lines.push('');
      if (rc.evidence) lines.push(`**Dokaz:** ${rc.evidence}`, '');
      if (rc.suggestedAction) lines.push(`**Sljedeći korak:** ${rc.suggestedAction}`, '');
      lines.push('<details><summary>Testovi</summary>', '');
      rc.tests.forEach(t => lines.push(`- \`${t.location}\` — ${t.name}${t.failedStep ? `  \n  ↳ pao na: _${t.failedStep}_` : ''}`));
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
      const md = '## 🤖 AI Failure Triage\n\n✅ Nema padova – nema šta analizirati.\n';
      fs.writeFileSync(path.join(OUT_DIR, 'triage.md'), md);
      fs.writeFileSync(path.join(OUT_DIR, 'triage.json'), JSON.stringify({ failures: 0, rootCauses: [] }, null, 2));
      if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
      console.log('Nema padova.');
      return;
    }

    const groups = preGroup(failures);
    console.log(`Pronađeno ${failures.length} padova u ${groups.length} lokalnih grupa.`);

    let triage;
    let usedAI = false;
    if (API_KEY) {
      try {
        triage = await askGemini(groups);
        usedAI = true;
        // sigurnosna mreža: grupe koje AI nije spomenuo ne smiju nestati
        const covered = new Set(triage.rootCauses.flatMap(rc => rc.groupIds || []));
        const missed = groups.filter(g => !covered.has(g.groupId));
        if (missed.length) triage.rootCauses.push(...heuristicTriage(missed).rootCauses);
      } catch (e) {
        console.log(`⚠️ AI analiza nije uspjela (${e.message}). Koristim heuristiku.`);
      }
    } else {
      console.log('GEMINI_API_KEY nije postavljen – koristim heuristiku.');
    }
    if (!triage) triage = heuristicTriage(groups);

    const md = toMarkdown(triage, groups, failures, usedAI);
    fs.writeFileSync(path.join(OUT_DIR, 'triage.md'), md);
    fs.writeFileSync(
      path.join(OUT_DIR, 'triage.json'),
      JSON.stringify({ model: usedAI ? MODEL : null, failures: failures.length, ...triage, groups: groups.map(g => ({ groupId: g.groupId, signature: g.signature, tests: g.items.map(f => f.location) })) }, null, 2)
    );
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
    console.log(md);
  } catch (e) {
    console.log(`⚠️ AI triage greška: ${e.stack || e.message}`);
  }
  process.exit(0);
})();
