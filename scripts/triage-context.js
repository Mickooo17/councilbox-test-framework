/**
 * Prepares the evidence for the AI triage: the page snapshot, the failing code, what the failed
 * locator was looking for, and the redaction of personal data before anything leaves the machine.
 */
const fs = require('fs');
const path = require('path');
const { redactSensitiveData } = require('./triage-summary');

const PRIVATE_USE_ICONS = /[\ue000-\uf8ff]/g; // icon-font glyphs
const KEY_LINE = /\b(alert|dialog|alertdialog|status)\b|error|invalid|required|no (results|content|appointments|data)|not (found|available)|sin resultados|no hay/i;

/** Splits a Playwright error-context.md into the page snapshot and the lines around the failing code. */
function parseErrorContext(markdown = '') {
  const text = markdown.replace(/\r\n/g, '\n');
  const yaml = text.match(/```yaml\n([\s\S]*?)\n```/);
  const lines = text.split('\n');
  const at = lines.findIndex(l => /^>\s*\d+ \|/.test(l));
  return {
    snapshot: yaml ? compactSnapshot(yaml[1]) : '',
    source: at >= 0 ? lines.slice(Math.max(0, at - 8), at + 6).join('\n') : '',
  };
}

/** Removes what carries no meaning for triage (refs, icons, urls, empty wrappers) but keeps all visible text. */
function compactSnapshot(yaml) {
  return yaml
    .split('\n')
    .map(l => l.replace(/ \[(?:ref|cursor)=[^\]]*\]/g, '').replace(PRIVATE_USE_ICONS, ''))
    .filter(l => !/^\s*- \/(?:url|placeholder)\b/.test(l)) // e.g. "- /url: /company/1"
    .filter(l => !/^\s*- (?:generic|img)(?: \[[^\]]*\])*:?\s*$/.test(l)) // wrappers without text
    .map(l => l.replace(/^ +/, s => ' '.repeat(s.length / 2)).trimEnd())
    .filter(l => l.trim() && l.trim() !== '-')
    .join('\n');
}

/**
 * Fits text into `max` characters. Never keeps just the beginning: it keeps the start, the end, and the lines
 * that matter (dialogs, messages, `keywords`), and marks every gap so the model knows something is missing.
 */
function fitText(text, max, keywords = []) {
  if (text.length <= max) return text;
  const lines = text.split('\n').map(l => (l.length > 400 ? l.slice(0, 400) + '…' : l));
  const words = keywords.map(k => k.toLowerCase()).filter(k => k.length > 1);
  const keep = new Set();
  let size = 0;
  const add = i => {
    if (i < 0 || i >= lines.length || keep.has(i) || size + lines[i].length + 1 > max * 0.95) return;
    keep.add(i);
    size += lines[i].length + 1;
  };
  const isHit = l => words.some(w => l.toLowerCase().includes(w));
  lines.forEach((l, i) => { if (isHit(l)) for (let j = i - 3; j <= i + 3; j++) if (size < max * 0.4) add(j); });
  lines.forEach((l, i) => { if (KEY_LINE.test(l)) for (let j = i; j <= i + 2; j++) if (size < max * 0.6) add(j); });
  for (let i = 0; i < lines.length && size < max * 0.94; i++) { add(i); add(lines.length - 1 - i); }

  const out = [];
  let gap = 0;
  lines.forEach((l, i) => {
    if (!keep.has(i)) { gap++; return; }
    if (gap) out.push(`[… ${gap} lines omitted …]`);
    gap = 0;
    out.push(l);
  });
  if (gap) out.push(`[… ${gap} lines omitted …]`);
  return out.join('\n');
}

/** Error text: keeps the message and the end (call log and stack), which a plain cut would lose. */
function fitError(error, max) {
  if (error.length <= max) return error;
  const head = Math.floor(max * 0.65);
  return `${error.slice(0, head)}\n[… ${error.length - max} characters omitted …]\n${error.slice(-(max - head))}`;
}

/** Removes the browser process log that Playwright appends when a test times out and the browser is closed. */
function cleanError(error = '') {
  return error
    .split('\n')
    .filter(l => !/^\s*(?:- )?(?:\[pid=\d+\]|<(?:launching|launched|gracefully)|Browser logs:)/.test(l))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Console/network log without duplicates and browser noise. */
function cleanDiagnostics(text = '') {
  return [...new Set(text.split('\n'))].filter(l => l.trim() && !/Permissions policy violation/.test(l)).join('\n');
}

/** Visible names and texts of a snapshot, one per entry, without the ARIA syntax. */
function visibleTexts(snapshot) {
  const out = [];
  for (const line of snapshot.split('\n')) {
    const m = line.match(/^\s*- ([\w-]+|\/\w+)(?: "((?:[^"\\]|\\.)*)")?[^:]*(?::\s*(.*))?$/);
    if (!m) continue;
    for (const v of [m[2], m[3]]) {
      const text = (v || '').replace(/^"|"$/g, '').trim();
      if (text) out.push({ text, line: line.trim() });
    }
  }
  return out;
}

/** Main menu of the app in each language: always on admin pages, and never typed by a user. */
const MENU = {
  English: ['Activity', 'Appointments', 'Processes', 'Procedures', 'Templates', 'Documents', 'Entities', 'Users'],
  Spanish: ['Actividad', 'Citas', 'Gestiones', 'Trámites', 'Plantillas', 'Documentación', 'Entidades', 'Usuarios'],
  Catalan: ['Activitat', 'Cites', 'Gestions', 'Tràmits', 'Plantilles', 'Documentació', 'Entitats', 'Usuaris'],
  Basque: ['Ekintzak', 'Hitzorduak', 'Kudeaketak', 'Izapideak', 'Txantiloiak', 'Dokumentazioa', 'Entitateak', 'Erabiltzaileak'],
  Galician: ['Actividade', 'Citas', 'Xestións', 'Trámites', 'Modelos', 'Documentación', 'Entidades', 'Usuarios'],
  Italian: ['Attività', 'Appuntamenti', 'Gestioni', 'Procedure', 'Modelli', 'Documentazione', 'Entità', 'Utenti'],
};
const TESTED_LANGUAGES = ['English', 'Spanish']; // the locators are written for these two

/** Language of the page, read from its main menu; null when there is no menu (e.g. the participant's pages). */
function pageLanguage(snapshot) {
  const texts = new Set(visibleTexts(snapshot).map(t => t.text));
  const [best, second] = Object.entries(MENU)
    .map(([language, items]) => ({ language, found: items.filter(i => texts.has(i)).length }))
    .sort((a, b) => b.found - a.found);
  return best.found >= 4 && best.found > second.found ? best.language : null;
}

/** Texts the failed locator was looking for, read from the locator printed in the error. */
function locatorTargets(error) {
  const locator = (error.match(/^\s*Locator:\s*(.+)$/m) || error.match(/waiting for (.+?)(?: to be \w+)?$/m) || [])[1] || '';
  const targets = [];
  const re = /(?:hasText|hasNotText|name):\s*(\/(?:[^/\\]|\\.)+\/[a-z]*|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|getBy(?:Text|Label|Placeholder)\((\/(?:[^/\\]|\\.)+\/[a-z]*|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g;
  for (const m of locator.matchAll(re)) {
    if (!m[0].startsWith('hasNotText')) targets.push(m[1] || m[2]);
  }
  return { locator, targets: [...new Set(targets)] };
}

/** Checks in code, not by the model, whether the text the locator wanted is on the page. */
function locatorFacts(error, snapshot) {
  const { locator, targets } = locatorTargets(error);
  if (!locator || !snapshot) return [];
  // What the test typed into a field (e.g. a search box) does not count as found on the page
  const lines = snapshot.split('\n');
  const typed = new Set(formFields(lines).map(f => f.at));
  const texts = visibleTexts(lines.filter((_, i) => !typed.has(i)).join('\n'));
  return targets.map(target => {
    let test;
    const rx = target.match(/^\/(.+)\/([a-z]*)$/);
    try {
      const re = rx && new RegExp(rx[1], rx[2].replace(/[gy]/g, ''));
      const plain = target.slice(1, -1).toLowerCase();
      test = re ? t => re.test(t) : t => t.toLowerCase().includes(plain);
    } catch { return null; }
    const hits = [...new Set(texts.filter(t => test(t.text)).map(t => t.line))];
    return { lookedFor: target, onPage: hits.length > 0, matches: hits.slice(0, 3) };
  }).filter(Boolean);
}

/** Plain words worth keeping around when a snapshot has to be shortened. */
function keywordsFrom(error) {
  return locatorTargets(error).targets
    .flatMap(t => t.replace(/^\/|\/[a-z]*$|^['"]|['"]$/g, '').split('|'))
    .map(t => t.replace(/[\\^$()[\]?*+.]/g, '').trim())
    .filter(t => t.length > 2);
}

// ---------- redaction ----------
const SURNAME_LABEL = /^(surnames?|last name|apellidos?|apelidos|cognoms?|abizenak?)\b/i;
const NAME_LABEL = /^(name|first name|nombre|nome|nom|izena)\s*\*?$/i;
const SECRET_LABEL = /e-?mail|correo|phone|m[oòó]v?bil|m[oó]vil|tel[eéè]f|password|contrase|\bdni\b|\bni[ef]\b|passport|pasaporte|identification n/i;
const PERSON_COLUMN = /^(attendees?|participants?|assigned agent|agent|professionals?|asistentes?|participantes?|agente|profesional(es)?)\b/i;
const PEOPLE_TABLE = /^(role|identification|rol|identificaci[oó]n)\b/i;
const NOT_A_NAME = /^(all|none|user|users|test|name|not|assigned|more|and|admin|automation|professional|global|administrator|todos|todas|sin|asignar|grupo)$/i;

/** Label, value and position of every form field; the value is on the same line or in a nested `- text:` line. */
function formFields(lines) {
  const fields = [];
  lines.forEach((line, i) => {
    const m = line.match(/^(\s*)- (?:textbox|combobox|spinbutton|searchbox) "([^"]*)"[^:]*(?::\s*(.*))?$/);
    if (!m) return;
    if (m[3]) { fields.push({ label: m[2], value: m[3], at: i }); return; }
    for (let j = i + 1; j < lines.length && lines[j].match(/^\s*/)[0].length > m[1].length; j++) {
      const text = lines[j].match(/^\s*- text:\s*(.+)$/);
      if (text) fields.push({ label: m[2], value: text[1], at: j });
    }
  });
  return fields;
}

function personNames(snapshot) {
  const lines = snapshot.split('\n');
  const names = [];
  const fields = formFields(lines);
  // "Name" is also used for procedures and templates: it is a person only next to a "Surname" field
  if (fields.some(f => SURNAME_LABEL.test(f.label))) {
    names.push(...fields.filter(f => SURNAME_LABEL.test(f.label) || NAME_LABEL.test(f.label)).map(f => f.value));
  }

  let headers = [];
  let cells = -1;
  let inHeader = false;
  for (const line of lines) {
    const header = line.match(/^\s*- columnheader(?: "([^"]*)")?/);
    if (header) {
      if (!inHeader) headers = [];
      inHeader = true;
      headers.push((header[1] || '').trim());
      continue;
    }
    if (/^\s*- row\b/.test(line)) { inHeader = false; cells = -1; continue; }
    const cell = line.match(/^\s*- cell(?: "([^"]*)")?/);
    if (!cell) continue;
    cells++;
    const column = headers[cells] || '';
    const people = headers.some(h => PEOPLE_TABLE.test(h));
    if (cell[1] && (PERSON_COLUMN.test(column) || (people && /^(name|nombre)\b/i.test(column)))) names.push(cell[1]);
  }
  return names.map(n => n.replace(/^["\s]+|["\s]+$/g, '')).filter(n => /\p{L}{2}/u.test(n));
}

/** Test users from Application.json: their names show up in titles, errors and code without any label. */
function knownPeople() {
  try {
    const envs = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'Application.json'), 'utf8'));
    return Object.values(envs).flatMap(e => {
      const p = e?.defaults?.participant || {};
      return [p.name, p.surname, p.dni].filter(Boolean);
    });
  } catch { return []; }
}

const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Returns a redactor shared by one whole request. Names become [PERSON_n], the same n everywhere, so the model
 * can still see that two values are equal, different, or that one only has an extra ending.
 */
function createRedactor(snapshots = [], people = knownPeople()) {
  const words = new Map();
  const learn = name => {
    for (const w of name.split(/[\s,]+/)) {
      if (w.length < 3 || !/^\p{Lu}|^[\p{L}\d]{6,}$/u.test(w) || /^\d+$/.test(w) || NOT_A_NAME.test(w)) continue;
      if (![...words.keys()].some(k => k.length > 4 && w.startsWith(k))) words.set(w, 0);
    }
  };
  people.forEach(learn);
  snapshots.flatMap(personNames).sort((a, b) => a.length - b.length).forEach(learn);
  [...words.keys()].forEach((w, i) => words.set(w, `[PERSON_${i + 1}]`));
  const list = [...words.keys()].sort((a, b) => b.length - a.length);
  // Longer names also match with an ending ("Garcia" in "GarciaTest"); short ones only as a whole word
  const pattern = list.length
    ? new RegExp(`(?<![\\p{L}\\p{N}_])(?:${list.map(w => escapeRegex(w) + (w.length > 4 ? '' : '(?![\\p{L}\\p{N}_])')).join('|')})`, 'gu')
    : null;

  return text => {
    if (!text) return '';
    const lines = String(text).split('\n');
    for (const f of formFields(lines)) {
      if (SECRET_LABEL.test(f.label)) lines[f.at] = lines[f.at].replace(/^(\s*- (?:text|\w+ "[^"]*"[^:]*):\s*).+$/, '$1[REDACTED]');
    }
    const out = redactSensitiveData(lines.join('\n'));
    return pattern ? out.replace(pattern, w => words.get(w)) : out;
  };
}

module.exports = {
  parseErrorContext, compactSnapshot, fitText, fitError, cleanError, cleanDiagnostics,
  locatorFacts, keywordsFrom, createRedactor, pageLanguage, TESTED_LANGUAGES,
};
