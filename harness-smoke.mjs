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

function assert(condition, message) {
  if (!condition) errors.push(message);
}

function assertContains(file, needle, label = needle) {
  if (!read(file).includes(needle)) {
    errors.push(`missing ${label} in ${file}`);
  }
}

let manifest;
try {
  manifest = JSON.parse(read('harness-manifest.json'));
} catch (err) {
  errors.push(`invalid harness-manifest.json: ${err.message}`);
}

const requiredFiles = [
  'harness-index.html',
  'harness-status.html',
  'harness-history.html',
  'harness-release-compare.html',
  'harness-validate.mjs',
  'harness-smoke.mjs',
];
for (const file of requiredFiles) {
  if (!exists(file)) errors.push(`missing file: ${file}`);
}

if (manifest) {
  assert(manifest.version === '7', `expected manifest version 7, got ${manifest.version}`);
  const releases = manifest.changelog || [];
  assert(releases.length >= 3, `expected at least 3 releases, got ${releases.length}`);
  const latest = releases[0];
  const previous = releases[1];
  assert(latest?.version === '7', `expected latest release version 7, got ${latest?.version ?? 'n/a'}`);
  assert(previous?.version === '6', `expected previous release version 6, got ${previous?.version ?? 'n/a'}`);
  assert((latest?.items || []).length > 0, 'latest release should contain items');
  assert((previous?.items || []).length > 0, 'previous release should contain items');
}

assertContains('harness-index.html', 'harness-release-compare.html', 'release compare link');
assertContains('harness-index.html', 'release-gate.html', 'release gate link');
assertContains('harness-index.html', 'harness-smoke.html', 'smoke test link');
assertContains('harness-index.html', 'Smoke', 'smoke label');
assertContains('harness-index.html', 'release-checklist.html', 'release checklist link');
assertContains('harness-status.html', 'harness-release-compare.html', 'status release compare link');
assertContains('harness-status.html', 'harness-smoke.html', 'status smoke link');
assertContains('harness-status.html', 'Smoke', 'status smoke label');
assertContains('harness-history.html', 'Latest release', 'history latest release section');
assertContains('harness-history.html', 'Top deltas', 'history top deltas section');
assertContains('harness-release-compare.html', 'Latest version', 'release compare latest version');
assertContains('harness-release-compare.html', 'Previous version', 'release compare previous version');
assertContains('harness-release-compare.html', 'Delta count', 'release compare delta count');
assertContains('harness-release-compare.html', 'Shared', 'release compare shared count');
assertContains('harness-smoke.html', 'Surface map', 'smoke surface map section');
assertContains('harness-smoke.html', '확인 대상 페이지', 'smoke surface heading');
assertContains('harness-smoke.html', '하네스 홈', 'smoke surface home');
assertContains('harness-smoke.html', '상태판', 'smoke surface status');
assertContains('harness-smoke.html', '릴리스 비교', 'smoke surface release compare');
assertContains('harness-smoke.html', '이력', 'smoke surface history');
assertContains('harness-smoke.html', '배포 체크', 'smoke surface release checklist');
assertContains('harness-smoke.html', '구조 확인용', 'smoke role note');
assertContains('release-checklist.html', 'harness-smoke.html', 'release checklist smoke link');
assertContains('release-checklist.html', '배포 승인을', 'release checklist approval note');
assertContains('harness-release-compare.html', 'New in latest', 'release compare new label');
assertContains('harness-release-compare.html', 'Shared across releases', 'release compare shared label');

if (errors.length) {
  console.error('HARNESS SMOKE FAILED');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  const latest = manifest.changelog[0];
  const previous = manifest.changelog[1];
  console.log('HARNESS SMOKE OK');
  console.log(`- latest release: v${latest.version} (${latest.items.length} items)`);
  console.log(`- previous release: v${previous.version} (${previous.items.length} items)`);
  console.log(`- compared files: harness-index.html, harness-status.html, harness-history.html, harness-release-compare.html`);
}
