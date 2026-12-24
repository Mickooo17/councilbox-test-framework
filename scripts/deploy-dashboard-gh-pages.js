const fs = require('fs');
const path = require('path');
const { execSync, execFileSync } = require('child_process');

function run(cmd, opts = {}) {
  console.log(`[deploy] > ${cmd}`);
  return execSync(cmd, { stdio: 'inherit', ...opts });
}

function deployDashboard() {
  const buildNumber = String(process.env.BUILD_NUMBER || process.env.GITHUB_RUN_NUMBER || '1');
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const repo = process.env.GITHUB_REPOSITORY || 'Mickooo17/councilbox-test-framework';
  const branch = process.env.GITHUB_REF_NAME || 'main';
  const testEnv = process.env.TEST_ENV || 'staging';
  const githubRunUrl = process.env.GITHUB_RUN_URL || (process.env.GITHUB_RUN_ID ? `https://github.com/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : '');
  const mergedJson = process.env.PLAYWRIGHT_MERGED_JSON || 'playwright-merged.json';
  const triageJson = path.join('ai-triage', 'triage.json');
  const maxBuilds = 10;

  if (!fs.existsSync(mergedJson)) {
    throw new Error(`[deploy] ${mergedJson} not found — cannot generate dashboard report.`);
  }

  const tempDir = path.join(process.cwd(), 'gh-pages-temp');
  if (fs.existsSync(tempDir)) {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }

  // 1. Clone gh-pages branch (shallow single branch)
  console.log('[deploy] Cloning gh-pages branch...');
  const cloneUrl = token
    ? `https://x-access-token:${token}@github.com/${repo}.git`
    : `https://github.com/${repo}.git`;

  try {
    run(`git clone --depth 1 --branch gh-pages --single-branch "${cloneUrl}" "${tempDir}"`);
  } catch {
    console.log('[deploy] gh-pages branch not found; initializing a new orphan gh-pages branch...');
    fs.mkdirSync(tempDir, { recursive: true });
    run('git init', { cwd: tempDir });
    run('git checkout -b gh-pages', { cwd: tempDir });
  }

  const buildsDir = path.join(tempDir, 'builds');
  fs.mkdirSync(buildsDir, { recursive: true });

  const historyFile = path.join(buildsDir, 'history.json');
  const newBuildDir = path.join(buildsDir, buildNumber);
  if (fs.existsSync(newBuildDir)) {
    fs.rmSync(newBuildDir, { recursive: true, force: true });
  }
  fs.mkdirSync(newBuildDir, { recursive: true });

  const outputHtml = path.join(newBuildDir, 'index.html');

  // 2. Generate single-file Trace Dashboard HTML with embedded AI Triage & trend history
  console.log(`[deploy] Generating custom HTML QA Dashboard for build #${buildNumber}...`);
  const genArgs = [
    path.join('trace-dashboard', 'scripts', 'generate.mjs'),
    mergedJson,
    outputHtml,
    'Councilbox',
    '--history', historyFile,
    '--build', buildNumber,
    '--branch', branch,
    '--env', testEnv,
    '--skip-videos',
  ];
  if (fs.existsSync(triageJson)) {
    genArgs.push('--triage', triageJson);
  }
  if (githubRunUrl) {
    genArgs.push('--run-url', githubRunUrl);
  }
  execFileSync(process.execPath, genArgs, { stdio: 'inherit' });

  // Also copy to workspace dashboard-report/index.html for GitHub Actions artifact upload
  const artifactDir = path.join(process.cwd(), 'dashboard-report');
  fs.mkdirSync(artifactDir, { recursive: true });
  fs.copyFileSync(outputHtml, path.join(artifactDir, 'index.html'));
  const sizeMb = (fs.statSync(outputHtml).size / (1024 * 1024)).toFixed(2);
  console.log(`[deploy] Generated single-file dashboard: ${sizeMb} MB`);

  // 3. Remove legacy heavy multi-file Allure build folders so gh-pages stays tiny & fast
  const getSortedBuilds = () =>
    fs.readdirSync(buildsDir)
      .filter(f => /^\d+$/.test(f) && fs.statSync(path.join(buildsDir, f)).isDirectory())
      .sort((a, b) => Number(b) - Number(a));

  for (const b of getSortedBuilds()) {
    const dir = path.join(buildsDir, b);
    const isLegacyAllure = fs.existsSync(path.join(dir, 'widgets')) || fs.existsSync(path.join(dir, 'data'));
    if (isLegacyAllure) {
      console.log(`[deploy] Removing legacy heavy Allure build #${b}...`);
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }

  // 4. Keep only the last `maxBuilds` dashboard builds
  const allBuilds = getSortedBuilds();
  if (allBuilds.length > maxBuilds) {
    const buildsToRemove = allBuilds.slice(maxBuilds);
    console.log(`[deploy] Keeping last ${maxBuilds} builds. Removing: ${buildsToRemove.join(', ')}`);
    for (const b of buildsToRemove) {
      fs.rmSync(path.join(buildsDir, b), { recursive: true, force: true });
    }
  }

  // 5. Write root index.html redirecting to the latest build
  const remainingBuilds = getSortedBuilds();
  const latestBuildNum = remainingBuilds.length > 0 ? remainingBuilds[0] : buildNumber;
  fs.writeFileSync(
    path.join(tempDir, 'index.html'),
    `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta http-equiv="refresh" content="0; url=builds/${latestBuildNum}/">
  <script>window.location.replace("builds/${latestBuildNum}/");</script>
  <title>Councilbox QA Dashboard</title>
</head>
<body>
  Redirecting to <a href="builds/${latestBuildNum}/">build #${latestBuildNum}</a>...
</body>
</html>`
  );
  fs.writeFileSync(path.join(tempDir, '.nojekyll'), '');

  // 6. Commit & push to gh-pages
  console.log('[deploy] Committing and pushing lightweight dashboard to gh-pages...');
  run('git config user.name "GitHub Actions Automation"', { cwd: tempDir });
  run('git config user.email "actions@github.com"', { cwd: tempDir });
  run('git add -A --force', { cwd: tempDir });

  try {
    run(`git commit -m "Deploy QA Dashboard for build #${buildNumber} (keep last ${maxBuilds} builds)"`, { cwd: tempDir });
    run(`git push "${cloneUrl}" gh-pages`, { cwd: tempDir });
    console.log('[deploy] ✅ QA Dashboard successfully deployed to gh-pages!');
  } catch (err) {
    console.log(`[deploy] No changes to commit or push failed: ${err.message}`);
  }
}

deployDashboard();
