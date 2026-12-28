/**
 * Offline checks of the AI triage (no Gemini call): npm run test:triage
 * Not named *.test.js on purpose, so Playwright does not pick it up.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseErrorContext, cleanError, fitText, locatorFacts, createRedactor, pageLanguage } = require('./triage-context');
const { buildPayload, verifyTriage, heuristicCategory, askGemini } = require('./ai-triage');

const LICENSES_ERROR = `Error: expect(locator).toBeVisible() failed

Locator: locator('[role="tab"], button').filter({ hasText: /^LICENSES$|^LICENCIAS$/i }).first()
Expected: visible`;

const failure = (over = {}) => ({
  id: 'F1', name: 'test', location: 'a.spec.ts', failedStep: 'step', error: LICENSES_ERROR,
  snapshot: '- tablist "Tabs":\n - tab "Plan"\n - tab "Kiosks"', source: '', diagnostics: '', ...over,
});
const group = (items, groupId = 'G1') => ({ groupId, signature: 's', items });
const cause = (over = {}) => ({
  groupIds: ['G1'], quotes: [], evidence: 'e', category: 'PRODUCT_BUG', suspectedCategory: 'PRODUCT_BUG',
  confidence: 0.9, title: 't', suggestedAction: 'a', ...over,
});

test('the snapshot keeps all visible text and the failing code', () => {
  const md = ['# Page snapshot', '```yaml', '- generic [ref=f5e2]:', '  - link [ref=e1] [cursor=pointer]:', '    - /url: /company/1112',
    '  - generic [ref=e9]: No appointments available for the selected period', '  - img', '```', '# Test source', '```ts',
    '  182 | const row = 1;', '> 183 | await row.waitFor();', '  184 | return row;', '```'].join('\r\n');
  const { snapshot, source } = parseErrorContext(md);
  assert.match(snapshot, /No appointments available/);
  assert.doesNotMatch(snapshot, /ref=|\/url|- img/);
  assert.match(source, /> 183 \|/);
});

test('empty wrappers go, but a wrapper with text stays', () => {
  const { snapshot } = parseErrorContext('```yaml\n- generic [ref=e1]:\n  - generic [aria-hidden] [ref=e2]: CDD\n  - img [ref=e3]\n```');
  assert.equal(snapshot.trim(), '- generic [aria-hidden]: CDD');
});

test('the browser process log is removed from errors', () => {
  const error = 'Error: locator.click: Test timeout\nCall log:\n  - waiting for tab\n  - [pid=1][err] "TypeError: Failed to fetch"\n\n    at a.ts:1:1';
  assert.equal(cleanError(error), 'Error: locator.click: Test timeout\nCall log:\n  - waiting for tab\n\n    at a.ts:1:1');
});

test('a snapshot that is too long keeps its end, messages and searched text, and marks the gaps', () => {
  const lines = Array.from({ length: 4000 }, (_, i) => `- cell "value ${i}"`);
  lines[1500] = '- tab "Licences"';
  lines[2500] = '- text: No results for your search';
  const out = fitText(lines.join('\n'), 8000, ['licences']);
  assert.ok(out.length <= 8400, `length ${out.length}`);
  for (const part of ['value 0"', 'value 3999"', 'Licences', 'No results', 'lines omitted']) assert.ok(out.includes(part), part);
});

test('locatorCheck says whether the searched text is on the page', () => {
  const absent = locatorFacts(LICENSES_ERROR, '- tab "Plan"\n- tab "Kiosks"');
  assert.deepEqual(absent.map(f => f.onPage), [false]);
  const present = locatorFacts(LICENSES_ERROR, '- tab "Licenses":\n - paragraph: Licenses');
  assert.equal(present[0].onPage, true);
  assert.equal(present[0].matches[0], '- tab "Licenses":');
  const typed = locatorFacts("waiting for locator('tr').filter({ hasText: '70123' }).first() to be visible", '- textbox "Search":\n - text: "70123"');
  assert.equal(typed[0].onPage, false);
});

test('personal data is hidden, including values on their own line', () => {
  const snapshot = ['- textbox "Name":', ' - text: Lucía', '- textbox "Surname" [required]:', ' - text: Fernández', '- textbox "DNI":', ' - text: 12345678z',
    '- textbox "Password":', ' - text: S3cret!pw', '- combobox "Mobile phone": "387"', '- textbox "Mobile phone":', ' - text: "61123456"',
    '- textbox "E-mail":', ' - text: lucia@example.com', '- textbox "Zip Code":', ' - text: "28046"'].join('\n');
  const redact = createRedactor([snapshot], []);
  const out = redact(snapshot);
  for (const secret of ['Lucía', 'Fernández', '12345678z', 'S3cret', '61123456', 'lucia@']) assert.ok(!out.includes(secret), secret);
  assert.match(out, /28046/);
  assert.match(out, /textbox "Surname"/);
});

test('names in tables are hidden, and equal or changed names stay comparable', () => {
  const table = ['- row "x":', ' - columnheader "Ref."', ' - columnheader "Attendees"', ' - columnheader "Status Status"',
    '- row "67907 María Vázquez Confirmed":', ' - cell "67907"', ' - cell "María Vázquez"', ' - cell "Confirmed"'].join('\n');
  const redact = createRedactor([table], []);
  assert.doesNotMatch(redact(table), /María|Vázquez/);
  assert.match(redact(table), /67907.*Confirmed/);
  const [, person] = redact('Vázquez').match(/(\[PERSON_\d+\])/);
  assert.equal(redact("Expected: 'VázquezTest' Received: 'Vázquez'"), `Expected: '${person}Test' Received: '${person}'`);
});

test('a procedure "Name" is not treated as a person', () => {
  const snapshot = '- textbox "Name *":\n - text: Automation Procedure 672327';
  assert.equal(createRedactor([snapshot], [])(snapshot), snapshot);
});

test('a category is accepted only with a quote that is in the data', () => {
  const payload = buildPayload([group([failure()])]);
  const run = over => verifyTriage({ rootCauses: [cause(over)] }, payload).rootCauses[0];

  assert.equal(run({ quotes: ['tab \\"Plan\\"'] }).category, 'PRODUCT_BUG');
  const invented = run({ quotes: ['Internal server error'] });
  assert.equal(invented.category, 'UNKNOWN');
  assert.equal(invented.suspectedCategory, 'PRODUCT_BUG');
  assert.ok(invented.confidence <= 0.4);
  assert.match(invented.evidence, /Suspected, not proven/);
  // The renamed element has to be on the page: quoting the error is not enough
  assert.equal(run({ category: 'LOCATOR_CHANGE', quotes: ['expect(locator).toBeVisible() failed'] }).category, 'UNKNOWN');
  assert.equal(run({ category: 'LOCATOR_CHANGE', quotes: ['tab "Plan"'] }).category, 'LOCATOR_CHANGE');
});

const BASQUE_PAGE = ['Ekintzak', 'Hitzorduak', 'Kudeaketak', 'Izapideak', 'Txantiloiak'].map(t => `- link "${t}"`).join('\n') + '\n- button "Jarraitu"';
const ENGLISH_PAGE = ['Activity', 'Appointments', 'Processes', 'Procedures', 'Users'].map(t => `- link "${t}"`).join('\n') + '\n- button "Next"';

test('the page language is read from the main menu', () => {
  assert.equal(pageLanguage(BASQUE_PAGE), 'Basque');
  assert.equal(pageLanguage(ENGLISH_PAGE), 'English');
  const menu = items => items.map(t => `- paragraph: ${t}`).join('\n');
  assert.equal(pageLanguage(menu(['Actividade', 'Citas', 'Xestións', 'Trámites', 'Modelos', 'Usuarios'])), 'Galician');
  assert.equal(pageLanguage(menu(['Actividad', 'Citas', 'Gestiones', 'Trámites', 'Plantillas', 'Usuarios'])), 'Spanish');
  assert.equal(pageLanguage(menu(['Citas', 'Trámites', 'Entidades', 'Usuarios'])), null); // Spanish or Galician
  assert.equal(pageLanguage('- heading "Waiting room"'), null);
});

test('a page in the wrong language is not a locator change', () => {
  const verify = (items, quote) => {
    const payload = buildPayload([group(items)]);
    return verifyTriage({ rootCauses: [cause({ category: 'LOCATOR_CHANGE', quotes: [quote], suggestedAction: 'Add Jarraitu to the locator' })] }, payload).rootCauses[0];
  };
  const basque = verify([failure({ snapshot: BASQUE_PAGE })], 'button "Jarraitu"');
  assert.equal(basque.category, 'TEST_DATA');
  assert.match(basque.evidence, /page was in Basque/);
  assert.doesNotMatch(basque.suggestedAction, /Jarraitu/);
  // An invented quote still proves nothing, whatever the language
  assert.equal(verify([failure({ snapshot: BASQUE_PAGE })], 'button "Invented"').category, 'UNKNOWN');
  // Real locator changes stay: English page, one English page in the group, or a test that sets the language itself
  assert.equal(verify([failure({ snapshot: ENGLISH_PAGE })], 'button "Next"').category, 'LOCATOR_CHANGE');
  assert.equal(verify([failure({ snapshot: BASQUE_PAGE }), failure({ id: 'F2', snapshot: ENGLISH_PAGE })], 'button "Next"').category, 'LOCATOR_CHANGE');
  assert.equal(verify([failure({ name: 'change the Language to Euskera', snapshot: BASQUE_PAGE })], 'button "Jarraitu"').category, 'LOCATOR_CHANGE');
});

test('a group is counted once, and unknown groups or categories are ignored', () => {
  const payload = buildPayload([group([failure()], 'G1'), group([failure({ id: 'F2' })], 'G2')]);
  const { rootCauses } = verifyTriage({ rootCauses: [
    cause({ groupIds: ['G1', 'G9'], quotes: ['tab "Plan"'] }), cause({ groupIds: ['G1'] }), cause({ groupIds: ['G2'], category: 'MADE_UP', suspectedCategory: '' }),
  ] }, payload);
  assert.deepEqual(rootCauses.map(r => r.groupIds), [['G1'], ['G2']]);
  assert.equal(rootCauses[1].category, 'UNKNOWN');
});

test('without AI a missing element is not called a locator change', () => {
  assert.equal(heuristicCategory(LICENSES_ERROR), 'UNKNOWN');
  assert.equal(heuristicCategory('page.goto: net::ERR_CONNECTION_REFUSED'), 'ENVIRONMENT');
  assert.equal(heuristicCategory('TypeError: x is not a function'), 'TEST_CODE_BUG');
});

test('an overloaded Gemini is asked again, a rejected request is not', async t => {
  const answer = { ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: '{"summary":"done","rootCauses":[]}' }] } }] }) };
  const failure = status => ({ ok: false, status, text: async () => 'error' });
  const ask = async responses => {
    let calls = 0;
    let waited = 0;
    t.mock.method(global, 'fetch', async () => {
      const next = responses[Math.min(calls++, responses.length - 1)];
      if (next instanceof Error) throw next;
      return next;
    });
    const result = await askGemini([], async s => { waited += s; }).then(r => r.summary, e => e.message);
    return { result, calls, waited };
  };
  t.mock.method(console, 'log', () => {});
  assert.deepEqual(await ask([failure(503), new Error('fetch failed'), failure(503), failure(503), answer]), { result: 'done', calls: 5, waited: 225 });
  assert.deepEqual(await ask([failure(503)]), { result: 'Gemini API 503: error', calls: 6, waited: 465 });
  assert.deepEqual(await ask([failure(403)]), { result: 'Gemini API 403: error', calls: 1, waited: 0 });
  assert.deepEqual(await ask([failure(400), answer]), { result: 'done', calls: 2, waited: 0 });
});
