import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function assertExists(file, label = file) {
  if (!exists(file)) errors.push(`missing ${label}: ${file}`);
}

function assertContains(file, needle, label = needle) {
  if (!read(file).includes(needle)) {
    errors.push(`missing ${label} in ${file}`);
  }
}

function normalizeTarget(target) {
  return target.split('#')[0].split('?')[0];
}

function isLocalTarget(target) {
  return (
    target &&
    !target.startsWith('http://') &&
    !target.startsWith('https://') &&
    !target.startsWith('mailto:') &&
    !target.startsWith('tel:') &&
    !target.startsWith('javascript:') &&
    !target.startsWith('data:') &&
    !target.startsWith('#')
  );
}

function collectHtmlLinks(file) {
  const text = read(file);
  const links = new Set();
  const patterns = [
    /href="([^"]+)"/g,
    /src="([^"]+)"/g,
  ];
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const target = match[1];
      if (target.includes('${')) continue;
      if (isLocalTarget(target)) links.add(normalizeTarget(target));
    }
  }
  return [...links];
}

let manifest;
try {
  manifest = JSON.parse(read('harness-manifest.json'));
} catch (err) {
  errors.push(`invalid harness-manifest.json: ${err.message}`);
}

if (manifest) {
  for (const [layer, files] of Object.entries(manifest.layers || {})) {
    for (const file of files) {
      assertExists(file, `${layer} layer file`);
    }
  }

  for (const [name, file] of Object.entries(manifest.entry_points || {})) {
    assertExists(file, `${name} entry point`);
  }
}

[
  'harness-index.html',
  'harness-design.html',
  'harness-checklist.html',
  'harness-compare.html',
  'harness-status.html',
  'harness-workflow.html',
  'harness-mini.html',
  'harness-history.html',
  'harness-release-compare.html',
  'harness-manifest.json',
  'harness-smoke.html',
  'release-gate.html',
  'harness-smoke.mjs',
  'README.md',
  'README.html',
  'library.html',
  'plan.md',
  'note.md',
].forEach((file) => assertExists(file));

assertContains('harness-index.html', 'harness-design.html', 'design link');
assertContains('harness-index.html', 'harness-manifest.json', 'manifest link');
assertContains('harness-index.html', 'harness-checklist.html', 'checklist link');
assertContains('harness-index.html', 'harness-compare.html', 'compare link');
assertContains('harness-index.html', 'harness-status.html', 'status link');
assertContains('harness-index.html', 'harness-workflow.html', 'workflow link');
assertContains('harness-index.html', 'harness-mini.html', 'mini link');
assertContains('harness-index.html', 'harness-history.html', 'history link');
assertContains('harness-index.html', 'harness-smoke.html', 'smoke link');
assertContains('harness-index.html', 'release-gate.html', 'release gate link');
assertContains('harness-index.html', '스모크 테스트', 'smoke section');
assertContains('harness-index.html', 'Scope', 'quick start scope');
assertContains('harness-index.html', 'Validate', 'quick start validate');
assertContains('harness-index.html', 'release-checklist.html', 'release checklist link');
assertContains('harness-checklist.html', 'harness-manifest.json', 'manifest reference');
assertContains('harness-checklist.html', 'release-checklist.html', 'release checklist reference');
assertContains('harness-design.html', 'harness-index.html', 'home link');
assertContains('harness-design.html', 'README.html', 'README link');
assertContains('harness-design.html', 'library.html', 'library link');
assertContains('harness-design.html', 'harness-workflow.html', 'workflow link');
assertContains('harness-compare.html', 'harness-index.html', 'home link');
assertContains('harness-compare.html', 'harness-design.html', 'design link');
assertContains('harness-compare.html', 'harness-manifest.json', 'manifest link');
assertContains('harness-compare.html', 'harness-mini.html', 'mini link');
assertContains('harness-compare.html', 'Decision', 'decision section');
assertContains('harness-compare.html', '한 줄 판정', 'one-line decision section');
assertContains('harness-status.html', 'harness-manifest.json', 'manifest link');
assertContains('harness-status.html', 'harness-index.html', 'home link');
assertContains('harness-status.html', 'harness-compare.html', 'compare link');
assertContains('harness-status.html', 'harness-workflow.html', 'workflow link');
assertContains('harness-status.html', 'harness-mini.html', 'mini link');
assertContains('harness-status.html', 'harness-history.html', 'history link');
assertContains('harness-status.html', 'harness-smoke.html', 'smoke link');
assertContains('harness-status.html', 'Principles', 'principles section');
assertContains('harness-status.html', 'Validation', 'validation section');
assertContains('harness-status.html', 'Recent changes', 'recent changes section');
assertContains('harness-status.html', 'Smoke test', 'status smoke section');
assertContains('harness-manifest.json', '"version": "7"', 'manifest version 7');
assertContains('harness-manifest.json', '"changelog"', 'manifest changelog');
assertContains('harness-manifest.json', '"reason"', 'manifest changelog reason');
assertContains('harness-manifest.json', '"impact"', 'manifest changelog impact');
assertContains('harness-manifest.json', '"release_compare": "harness-release-compare.html"', 'manifest release compare entry');
assertContains('harness-manifest.json', '"smoke": "harness-smoke.html"', 'manifest smoke entry');
assertContains('harness-history.html', 'harness-manifest.json', 'history manifest link');
assertContains('harness-history.html', 'Version', 'history version section');
assertContains('harness-history.html', 'toggle', 'history toggle');
assertContains('harness-history.html', 'Latest release', 'history latest release section');
assertContains('harness-history.html', 'Top deltas', 'history change summary section');
assertContains('harness-release-compare.html', 'Latest version', 'release compare latest version');
assertContains('harness-release-compare.html', 'Previous version', 'release compare previous version');
assertContains('harness-release-compare.html', 'Delta count', 'release compare delta count');
assertContains('harness-release-compare.html', 'Shared', 'release compare shared count');
assertContains('harness-smoke.html', 'Surface map', 'smoke surface map section');
assertContains('harness-smoke.html', '확인 대상 페이지', 'smoke surface heading');
assertContains('harness-smoke.html', 'HARNESS SMOKE', 'smoke page result label');
assertContains('harness-smoke.html', '한 번에 확인할 것', 'smoke page overview');
assertContains('harness-smoke.html', 'release-gate.html', 'smoke release gate link');
assertContains('harness-smoke.html', '배포 체크', 'smoke release checklist surface');
assertContains('harness-smoke.html', '구조 확인용', 'smoke role note');
assertContains('release-gate.html', 'harness-smoke.html', 'release gate smoke link');
assertContains('release-gate.html', 'release-checklist.html', 'release gate checklist link');
assertContains('release-checklist.html', 'harness-smoke.html', 'release checklist smoke link');
assertContains('release-checklist.html', '배포 승인을', 'release checklist approval note');
assertContains('harness-smoke.mjs', 'HARNESS SMOKE OK', 'smoke ok banner');
assertContains('harness-smoke.mjs', 'latest release', 'smoke report latest release');
assertContains('library.html', 'harness-workflow.html', 'library workflow entry');
assertContains('library.html', 'harness-mini.html', 'library mini entry');
assertContains('library.html', 'harness-history.html', 'library history entry');
assertContains('library.html', 'harness-release-compare.html', 'library release compare entry');
assertContains('library.html', 'harness-smoke.html', 'library smoke entry');
assertContains('harness-status.html', 'Latest version', 'status latest release snapshot');
assertContains('harness-status.html', 'Archive count', 'status archive snapshot');
assertContains('harness-status.html', 'Top change', 'status top change snapshot');

for (const file of fs.readdirSync(root)) {
  if (!file.endsWith('.html')) continue;
  for (const target of collectHtmlLinks(file)) {
    const resolved = path.join(root, target);
    if (!fs.existsSync(resolved)) {
      errors.push(`broken link in ${file}: ${target}`);
    }
  }
}

if (errors.length) {
  console.error('HARNESS VALIDATION FAILED');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('HARNESS VALIDATION OK');
}
