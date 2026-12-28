/** Sends the run summary (see run-summary.js) and the AI triage to MS Teams. */
const http = require('http');
const https = require('https');
const { loadRunSummary, platformText, plural } = require('./run-summary');
const { loadTriageSummary } = require('./triage-summary');

const STATUS = {
  PASSED: { label: '✔  PASSED', style: 'good', color: 'Good', icon: '✅' },
  FAILED: { label: '✖  FAILED', style: 'attention', color: 'Attention', icon: '❌' },
  INCOMPLETE: { label: '⚠  INCOMPLETE', style: 'warning', color: 'Warning', icon: '⚠️' },
  NOT_COMPLETED: { label: '⚠  NO RESULTS', style: 'warning', color: 'Warning', icon: '⚠️' },
};

const text = (value, options = {}) => ({ type: 'TextBlock', text: value, size: 'Small', spacing: 'None', ...options });
const column = (width, items, options = {}) => ({ type: 'Column', width, ...options, items });
const colorBlock = style => ({ type: 'Container', style, height: 'stretch', spacing: 'None', items: [text(' ')] });

function headerBlock(status) {
  const centered = { verticalContentAlignment: 'Center' };
  return {
    type: 'ColumnSet',
    columns: [
      column('auto', [{ type: 'Container', style: 'accent', items: [text('🚀', { size: 'Large', horizontalAlignment: 'Center' })] }], centered),
      column('stretch', [
        text('Councilbox QA Automation', { weight: 'Bolder', size: 'Large' }),
        text('Automated Test Execution Summary', { isSubtle: true }),
      ], centered),
      column('auto', [{
        type: 'Container',
        style: status.style,
        items: [text(status.label, { weight: 'Bolder', color: status.color, horizontalAlignment: 'Center' })],
      }], centered),
    ],
  };
}

function runInfoBlock(s) {
  const info = [`🌿 ${s.branch}`, `🧪 ${s.testEnv}`, `⏱ ${s.duration || 'N/A'}`];
  return {
    type: 'Container',
    style: 'default',
    spacing: 'Medium',
    items: [{
      type: 'ColumnSet',
      columns: [
        column('auto', [text(`🔧 Build #${s.buildNumber}`, { weight: 'Bolder' })]),
        ...info.map(value => column('auto', [text(value, { isSubtle: true })])),
        column('stretch', [text(s.date, { isSubtle: true, horizontalAlignment: 'Right' })]),
      ],
    }],
  };
}

/** The five count tiles and the pass rate bar. Flaky tests passed on a retry, so the pass rate includes them. */
function resultBlocks(s, status) {
  const { passed, failed, flaky, skipped } = s.count;
  const tile = (label, n, style, look) => column(1, [
    colorBlock(style),
    text(label, { ...look, horizontalAlignment: 'Center', spacing: 'Small' }),
    text(String(n), { size: 'ExtraLarge', weight: 'Bolder', ...(label === 'TOTAL' ? {} : look), horizontalAlignment: 'Center' }),
  ]);
  return [
    {
      type: 'ColumnSet',
      spacing: 'Medium',
      columns: [
        tile('TOTAL', s.total, 'accent', { isSubtle: true }),
        tile('PASSED', passed, 'good', { color: 'Good' }),
        tile('FAILED', failed, 'attention', { color: 'Attention' }),
        tile('FLAKY', flaky, 'warning', { color: 'Warning' }),
        tile('SKIPPED', skipped, 'default', { isSubtle: true }),
      ],
    },
    text('Pass rate', { isSubtle: true, spacing: 'Medium' }),
    {
      type: 'ColumnSet',
      spacing: 'Small',
      columns: [[passed, 'good'], [flaky, 'warning'], [skipped, 'default'], [failed, 'attention']]
        .filter(([width]) => width > 0) // Teams draws a column of width 0 as a visible block
        .map(([width, style]) => column(width, [colorBlock(style)])),
    },
    {
      type: 'ColumnSet',
      spacing: 'Small',
      columns: [
        ...['🟢 Passed', '🟡 Flaky', '⚪ Skipped', '🔴 Failed'].map(label => column('auto', [text(label, { isSubtle: true })])),
        column('stretch', [text(`${s.passRate}% passed`, { weight: 'Bolder', color: status.color, horizontalAlignment: 'Right' })]),
      ],
    },
    ...s.platforms.map((p, i) => text(`${p.name === 'Mobile' ? '📱' : '🖥️'} **${p.name}:** ${platformText(p)} (${p.passRate}%)`, {
      wrap: true, spacing: i ? 'Small' : 'Medium',
    })),
  ];
}

function bannerText(s) {
  const c = s.comparison;
  if (s.status === 'NOT_COMPLETED') return `${s.detail} This says nothing about the app: the tests did not run or their results were lost.`;
  if (s.status === 'INCOMPLETE') return s.detail;
  if (s.status === 'FAILED') {
    return c
      ? `Since run #${c.build}: ${plural(c.newFailures, 'new failure')}, ${c.stillFailing} still failing, ${c.fixed} fixed. Pass rate ${c.passRate}% → ${s.passRate}%.`
      : `${s.count.failed} failed test(s) out of ${s.total}. Check QA Dashboard for full failure trace and AI triage.`;
  }
  const passed = s.count.skipped
    ? `No failures detected. ${s.count.skipped} skipped tests may need a quick look before release.`
    : '🎉 All automated tests completed successfully. No failures detected.';
  return c?.fixed ? `${passed} ${plural(c.fixed, 'test')} fixed since run #${c.build}.` : passed;
}

function bannerBlock(s, status) {
  const centered = { verticalContentAlignment: 'Center' };
  return {
    type: 'Container',
    style: 'emphasis',
    spacing: 'Medium',
    items: [{
      type: 'ColumnSet',
      columns: [
        column('auto', [text(status.icon, { size: 'Medium' })], centered),
        column('stretch', [text(bannerText(s), { wrap: true, weight: 'Bolder' })], centered),
      ],
    }],
  };
}

function triageBlock(triage) {
  const totals = `${plural(triage.failures, 'failure')} → ${plural(triage.totalRootCauses, 'root cause')}`;
  const items = [{
    type: 'ColumnSet',
    columns: [
      column('stretch', [text('🤖 AI Failure Triage', { weight: 'Bolder' })]),
      column('auto', [text(`${totals} · ${triage.usedAI ? 'AI (Gemini)' : 'Heuristic'}`, { color: 'Accent', weight: 'Bolder' })]),
    ],
  }];
  if (triage.summary) items.push(text(triage.summary, { wrap: true, isSubtle: true, spacing: 'Small' }));
  triage.topCauses.forEach((rc, i) => {
    const confidence = rc.confidence !== null ? ` · ${rc.confidence}% confidence` : '';
    items.push(text(`**${i + 1}. ${rc.categoryLabel}** · ${plural(rc.testCount, 'test')}${confidence}`, {
      wrap: true, spacing: i ? 'Small' : 'Medium', separator: i > 0,
    }));
    items.push(text(rc.title, { wrap: true }));
    if (rc.suggestedAction) items.push(text(`**Next step:** ${rc.suggestedAction}`, { wrap: true, isSubtle: true }));
  });
  if (triage.remainingCount > 0) {
    items.push(text(`+ ${plural(triage.remainingCount, 'more root cause group')} — see the QA Dashboard for full details.`, {
      wrap: true, isSubtle: true, spacing: 'Small',
    }));
  }
  return { type: 'Container', style: 'default', bleed: false, spacing: 'Medium', separator: true, items };
}

function buildCard(s, triage = null) {
  const status = STATUS[s.status];
  const hasResults = s.status !== 'NOT_COMPLETED';
  return {
    $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
    type: 'AdaptiveCard',
    version: '1.5',
    body: [
      headerBlock(status),
      runInfoBlock(s),
      ...(hasResults ? resultBlocks(s, status) : []),
      bannerBlock(s, status),
      ...(hasResults && s.count.failed && triage ? [triageBlock(triage)] : []),
      {
        type: 'ActionSet',
        spacing: 'Medium',
        actions: [
          ...(s.total ? [{ type: 'Action.OpenUrl', title: '📊 View QA Dashboard', url: s.reportUrl, style: 'positive' }] : []),
          { type: 'Action.OpenUrl', title: '🐙 GitHub Actions', url: s.runUrl },
        ],
      },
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
    sendTeamsCard(process.env.TEAMS_WEBHOOK_URL, buildCard(loadRunSummary(), loadTriageSummary()));
  } else {
    console.log('[send-teams-card] TEAMS_WEBHOOK_URL is missing, skipping Teams notification.');
  }
}
