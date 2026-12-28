/** Writes email-body.html from the run summary (see run-summary.js). */
const fs = require('fs');
const { TRIAGE_CATEGORIES } = require('./triage-summary');
const { loadRunSummary, pickCauses, platformText, plural, JIRA_URL } = require('./run-summary');

const HEADER_COLOR = { PASSED: '#15803d', FAILED: '#b91c1c', INCOMPLETE: '#92400e', NOT_COMPLETED: '#92400e' };

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Tables and inline styles only: Outlook ignores most other layout CSS
const table = (rows, style = '') =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="${style}">${rows}</table>`;
const section = (html, padding = '22px 32px 0 32px') => `
          <tr><td style="padding:${padding};">${html}</td></tr>`;
const heading = text => `<div style="font-size:14px; color:#111827; font-weight:700; margin-bottom:8px;">${text}</div>`;
const note = text => `<div style="font-size:12px; color:#6b7280; line-height:1.45; margin-top:6px;">${text}</div>`;
const gap = '<td width="8" style="width:8px; font-size:0;">&nbsp;</td>';

function historyPill(history) {
  if (!history) return '';
  const [bg, color] = history.isNew ? ['#fee2e2', '#991b1b'] : ['#e5e7eb', '#374151'];
  return `<span style="display:inline-block; background-color:${bg}; color:${color}; font-size:11px; font-weight:700; padding:2px 8px; border-radius:10px; white-space:nowrap;">${escapeHtml(history.label)}</span>`;
}

function resultsHtml(s) {
  const cells = [
    [s.count.passed, 'Passed', '#22c55e', '#15803d'],
    [s.count.flaky, 'Flaky', '#f59e0b', '#b45309'],
    [s.count.skipped, 'Skipped', '#9ca3af', '#4b5563'],
    [s.count.failed, 'Failed', '#ef4444', '#b91c1c'],
  ];
  const tiles = cells.map(([n, label, , color]) => `
    <td width="25%" align="center"><div style="font-size:26px; font-weight:800; color:${color}; line-height:1.25;">${n}</div><div style="font-size:12px; color:#6b7280;">${label}</div></td>`).join('');
  const bar = cells.filter(([n]) => n > 0).map(([n, , color]) =>
    `<td width="${((n / s.total) * 100).toFixed(1)}%" bgcolor="${color}" style="height:8px; font-size:0; line-height:0;">&nbsp;</td>`).join('');
  const before = s.comparison ? ` (${s.comparison.passRate}% in #${s.comparison.build})` : '';
  return section(table(`<tr>${tiles}</tr>`) + table(`<tr>${bar}</tr>`, 'margin-top:14px;')
    + note(`${plural(s.total, 'test')}, ${s.passRate}% passed${before}`));
}

function platformsHtml(s) {
  if (!s.platforms.length) return '';
  return section(heading('PC and mobile') + causeRows(s.platforms.map(p =>
    [p.name, `${platformText(p)} <span style="color:#6b7280;">(${p.passRate}%)</span>`, null])));
}

function comparisonHtml(s) {
  const c = s.comparison;
  if (!c || c.newFailures + c.stillFailing + c.fixed === 0) return '';
  const box = (n, label, text, bg, color) => `
    <td width="33%" valign="top" bgcolor="${bg}" style="background-color:${bg}; border-radius:8px; padding:12px 14px;"><div style="font-size:20px; font-weight:800; color:${color};">${n}</div><div style="font-size:13px; font-weight:700; color:${color};">${label}</div><div style="font-size:12px; color:#4b5563; line-height:1.4; margin-top:2px;">${text}</div></td>`;
  return section(heading(`Since run #${c.build}`) + table(`<tr>${[
    box(c.newFailures, c.newFailures === 1 ? 'New failure' : 'New failures', c.newFailures ? `${c.newlyBroken} passed in #${c.build}` : 'Nothing new broke', '#fef2f2', '#991b1b'),
    box(c.stillFailing, 'Still failing', `Also failed in #${c.build}`, '#f3f4f6', '#374151'),
    box(c.fixed, 'Fixed', `Failed in #${c.build}, pass now`, '#f0fdf4', '#166534'),
  ].join(gap)}</tr>`));
}

function causeRows(rows) {
  return table(rows.map(([left, text, history], i) => {
    const line = i < rows.length - 1 ? 'border-bottom:1px solid #e5e7eb;' : '';
    return `<tr>
      <td valign="top" width="84" style="padding:9px 10px 9px 0; font-size:13px; font-weight:700; color:#111827; ${line}">${left}</td>
      <td valign="top" style="padding:9px 8px 9px 0; font-size:13px; color:#111827; line-height:1.4; ${line}">${text}</td>
      <td valign="top" align="right" style="padding:9px 0; ${line}">${historyPill(history)}</td>
    </tr>`;
  }).join(''));
}

function causesHtml(s) {
  const { bugCount, bugs, other, hidden } = pickCauses(s);
  const issue = c => {
    if (!c.issues.length) return plural(c.tests, 'test');
    const more = c.tests > 1 ? `<div style="font-size:11px; font-weight:400; color:#6b7280;">${plural(c.tests, 'test')}</div>` : '';
    return `<a href="${JIRA_URL}${c.issues[0]}" style="color:#4338ca; text-decoration:none; white-space:nowrap;">${c.issues[0]}</a>${more}`;
  };
  // "Unknown" tells the reader nothing, so only a known category is shown
  const category = c => (c.category === 'UNKNOWN' ? '' : `<div style="font-size:12px; color:#6b7280;">${escapeHtml(TRIAGE_CATEGORIES[c.category].replace(/^\S+\s/, ''))}</div>`);
  let html = '';
  if (bugs.length) {
    html += section(heading(`Possible product bugs (${bugCount})`) + causeRows(bugs.map(c => [issue(c), escapeHtml(c.title), c.history])));
  }
  if (other.length) {
    html += section(heading('Other causes') + causeRows(other.map(c => [plural(c.tests, 'test'), escapeHtml(c.title) + category(c), c.history])));
  }
  const notes = [];
  if (hidden > 0) notes.push(`${plural(hidden, 'more cause')} on the dashboard.`);
  if (s.usedAI && (bugs.length || other.length)) notes.push('Grouped by AI, so check before filing a bug.');
  return notes.length ? html + section(note(notes.join(' ')), '0 32px') : html;
}

function warningHtml(s) {
  if (s.status !== 'NOT_COMPLETED' && s.status !== 'INCOMPLETE') return '';
  const text = s.status === 'NOT_COMPLETED'
    ? '<strong>This says nothing about the app.</strong> The tests did not run or their results were lost, so there is no pass rate for this build. Check the GitHub run and start it again.'
    : '<strong>The numbers below are not complete.</strong> Check the GitHub run to see what happened to the missing tests.';
  return section(`<div style="background-color:#fffbeb; border-radius:8px; padding:14px 16px; font-size:14px; color:#78350f; line-height:1.5;">${text}</div>`);
}

function buttonsHtml(s) {
  const base = 'display:block; font-size:13px; font-weight:700; text-decoration:none; border-radius:8px; text-align:center;';
  const main = `${base} background-color:#4338ca; color:#ffffff; padding:12px 0;`;
  const second = `${base} background-color:#ffffff; color:#374151; border:1px solid #d1d5db; padding:11px 0;`;
  if (!s.total) return section(`<a href="${escapeHtml(s.runUrl)}" style="${main}">Open GitHub run</a>`, '26px 32px 0 32px');
  return section(table(`<tr>
    <td width="50%" style="padding-right:8px;"><a href="${escapeHtml(s.reportUrl)}" style="${main}">Open QA dashboard</a></td>
    <td width="50%" style="padding-left:8px;"><a href="${escapeHtml(s.runUrl)}" style="${second}">Open GitHub run</a></td>
  </tr>`), '26px 32px 0 32px');
}

function buildEmailHtml(s) {
  const color = HEADER_COLOR[s.status];
  const meta = [s.branch, s.testEnv, s.duration, s.date].filter(Boolean).map(escapeHtml).join(' &nbsp;&middot;&nbsp; ');
  const detail = s.detail ? `<div style="color:#ffffff; font-size:14px; line-height:1.45; margin-top:4px;">${escapeHtml(s.detail)}</div>` : '';
  const results = s.status === 'NOT_COMPLETED' ? '' : resultsHtml(s) + platformsHtml(s) + comparisonHtml(s) + causesHtml(s);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(s.subject)}</title>
</head>
<body style="margin:0; padding:0; background-color:#eef1f5; font-family:'Segoe UI', -apple-system, Roboto, Helvetica, Arial, sans-serif;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">${escapeHtml(s.detail || s.headline)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eef1f5; padding:24px 0;">
    <tr><td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; background-color:#ffffff; border-radius:12px; overflow:hidden;">
          <tr><td bgcolor="${color}" style="background-color:${color}; padding:24px 32px;">
            <div style="color:#ffffff; font-size:13px;">Councilbox QA &middot; Build #${escapeHtml(s.buildNumber)}</div>
            <div style="color:#ffffff; font-size:22px; font-weight:700; line-height:1.35; margin-top:4px;">${escapeHtml(s.headline)}</div>
            ${detail}
          </td></tr>${section(`<div style="font-size:12px; color:#6b7280;">${meta}</div>`, '14px 32px 0 32px')}${warningHtml(s)}${results}${buttonsHtml(s)}${section('<div style="font-size:11px; color:#6b7280; text-align:center;">Sent automatically by Councilbox QA. Questions? Contact your QA team lead.</div>', '20px 32px 24px 32px')}
        </table>
    </td></tr>
  </table>
</body>
</html>`;
}

module.exports = { buildEmailHtml };

if (require.main === module) {
  fs.writeFileSync('email-body.html', buildEmailHtml(loadRunSummary()));
  console.log('[generate-email-html] Generated email-body.html successfully!');
}
