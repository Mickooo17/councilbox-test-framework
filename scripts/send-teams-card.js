/** Sends a short run summary (see run-summary.js) to MS Teams. The details are in the email and on the dashboard. */
const http = require('http');
const https = require('https');
const { loadRunSummary, pickCauses, plural, JIRA_URL } = require('./run-summary');

const HEADER_STYLE = { PASSED: 'good', FAILED: 'attention', INCOMPLETE: 'warning', NOT_COMPLETED: 'warning' };

const text = (value, options = {}) => ({ type: 'TextBlock', text: value, wrap: true, ...options });

function comparisonBlock(c) {
  if (!c || c.newFailures + c.stillFailing + c.fixed === 0) return [];
  const column = (n, label, color) => ({
    type: 'Column',
    width: 'stretch',
    items: [
      text(String(n), { size: 'ExtraLarge', weight: 'Bolder', color, spacing: 'None' }),
      text(label, { size: 'Small', isSubtle: true, spacing: 'None' }),
    ],
  });
  return [
    text(`Since run #${c.build}`, { weight: 'Bolder', spacing: 'Medium', separator: true }),
    {
      type: 'ColumnSet',
      spacing: 'Small',
      columns: [
        column(c.newFailures, 'New failures', c.newFailures ? 'Attention' : 'Default'),
        column(c.stillFailing, 'Still failing', 'Default'),
        column(c.fixed, 'Fixed', c.fixed ? 'Good' : 'Default'),
      ],
    },
  ];
}

function bugsBlock(summary) {
  const { bugCount, bugs } = pickCauses(summary);
  if (!bugs.length) return [];
  const lines = bugs.map(c => {
    const issue = c.issues.length ? `[${c.issues[0]}](${JIRA_URL}${c.issues[0]})` : plural(c.tests, 'test');
    return text(`${issue} ${c.title}${c.history ? ` (${c.history.label.toLowerCase()})` : ''}`, { size: 'Small', spacing: 'Small' });
  });
  if (bugCount > bugs.length) lines.push(text(`${bugCount - bugs.length} more on the dashboard`, { size: 'Small', isSubtle: true, spacing: 'Small' }));
  return [text(`Possible product bugs (${bugCount})`, { weight: 'Bolder', spacing: 'Medium', separator: true }), ...lines];
}

function buildCard(s) {
  const { count } = s;
  const counts = [`${count.passed} passed`, `${count.failed} failed`, count.flaky && `${count.flaky} flaky`, count.skipped && `${count.skipped} skipped`]
    .filter(Boolean).join(', ');
  const before = s.comparison ? ` (${s.comparison.passRate}% in #${s.comparison.build})` : '';
  const results = s.status === 'NOT_COMPLETED'
    ? [text('This says nothing about the app: the tests did not run or their results were lost.')]
    : [text(`**${s.passRate}% passed**${before}: ${counts}`), ...comparisonBlock(s.comparison), ...bugsBlock(s)];

  return {
    $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
    type: 'AdaptiveCard',
    version: '1.5',
    body: [
      {
        type: 'Container',
        style: HEADER_STYLE[s.status],
        bleed: true,
        items: [
          text(`Councilbox QA · Build #${s.buildNumber}`, { size: 'Small', spacing: 'None' }),
          text(s.headline, { size: 'Large', weight: 'Bolder', spacing: 'None' }),
          ...(s.detail ? [text(s.detail, { spacing: 'Small' })] : []),
        ],
      },
      text([s.branch, s.testEnv, s.duration, s.date].filter(Boolean).join(' · '), { size: 'Small', isSubtle: true }),
      ...results,
    ],
    actions: [
      ...(s.total ? [{ type: 'Action.OpenUrl', title: 'Open QA dashboard', url: s.reportUrl }] : []),
      { type: 'Action.OpenUrl', title: 'Open GitHub run', url: s.runUrl },
    ],
  };
}

function sendTeamsCard(webhookUrl, card) {
  const payload = JSON.stringify({
    type: 'message',
    attachments: [{ contentType: 'application/vnd.microsoft.card.adaptive', contentUrl: null, content: card }],
  });
  return new Promise(resolve => {
    const client = webhookUrl.startsWith('https:') ? https : http;
    const req = client.request(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
    }, res => {
      res.resume();
      res.on('end', () => {
        const level = res.statusCode >= 400 ? '::warning::' : '';
        console.log(`${level}[send-teams-card] Webhook response status: ${res.statusCode}`);
        resolve();
      });
    });
    req.on('error', err => {
      console.log(`::warning::[send-teams-card] Webhook request error: ${err.message}`);
      resolve();
    });
    req.end(payload);
  });
}

module.exports = { buildCard };

if (require.main === module) {
  if (process.env.TEAMS_WEBHOOK_URL) {
    sendTeamsCard(process.env.TEAMS_WEBHOOK_URL, buildCard(loadRunSummary()));
  } else {
    console.log('[send-teams-card] TEAMS_WEBHOOK_URL is missing, skipping Teams notification.');
  }
}
