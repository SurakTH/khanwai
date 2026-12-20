// Zero-dependency release consistency check for Khanwai.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const passed = [];

const readText = (relPath) => readFileSync(path.join(root, relPath), 'utf8');
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function check(label, condition, detail = '') {
  if (condition) {
    passed.push(label);
  } else {
    errors.push(detail ? `${label}: ${detail}` : label);
  }
}

// 1. package.json metadata
const pkg = JSON.parse(readText('package.json'));
const version = pkg.version;
check('package.json version is SemVer', typeof version === 'string' && /^\d+\.\d+\.\d+$/.test(version), `got "${version}"`);
check('package.json license is MIT', pkg.license === 'MIT', `got "${pkg.license}"`);
check('package.json private is true', pkg.private === true, `got "${pkg.private}"`);

// 2. License files
check('LICENSE exists', existsSync(path.join(root, 'LICENSE')));
if (existsSync(path.join(root, 'LICENSE'))) {
  const licenseText = readText('LICENSE');
  check('LICENSE contains MIT License', licenseText.includes('MIT License'));
  check('LICENSE contains Copyright (c) 2026 SurakTH', licenseText.includes('Copyright (c) 2026 SurakTH'));
}
check('public/fonts/OFL.txt exists', existsSync(path.join(root, 'public/fonts/OFL.txt')));
check('public/vendor/ZXING-LICENSE.txt exists', existsSync(path.join(root, 'public/vendor/ZXING-LICENSE.txt')));

// 3. Version & Docker image consistency
const compose = readText('compose.yaml');
check(
  'compose.yaml defaults to ghcr.io/surakth/khanwai:latest',
  compose.includes('image: ${KHANWAI_IMAGE:-ghcr.io/surakth/khanwai:latest}'),
);

const envExample = readText('.env.example');
check(
  `.env.example has commented pin for ${version}`,
  envExample.includes(`# KHANWAI_IMAGE=ghcr.io/surakth/khanwai:${version}`),
);

const readme = readText('README.md');
check(`README.md mentions รุ่น **${version}**`, readme.includes(`รุ่น **${version}**`));
check('README.md mentions ghcr.io/surakth/khanwai:latest', readme.includes('ghcr.io/surakth/khanwai:latest'));
check('README.md references LICENSE', readme.includes('LICENSE'));
check('README.md references docs/development/workflow.md', readme.includes('docs/development/workflow.md'));
const readmeYamlBlocks = [...readme.matchAll(/```yaml\r?\n([\s\S]*?)```/g)].map((m) => m[1].trim());
check(
  'README.md compose.yaml snippet matches compose.yaml',
  readmeYamlBlocks.includes(compose.trim()),
);

const deployment = readText('docs/deployment.md');
check(`docs/deployment.md mentions ghcr.io/surakth/khanwai:${version}`, deployment.includes(`ghcr.io/surakth/khanwai:${version}`));
check('docs/deployment.md mentions ghcr.io/surakth/khanwai:latest', deployment.includes('ghcr.io/surakth/khanwai:latest'));
check(`docs/deployment.md mentions khanwai-${version}.tar`, deployment.includes(`khanwai-${version}.tar`));

const architecture = readText('docs/architecture.md');
check(`docs/architecture.md mentions รุ่น ${version}`, architecture.includes(`รุ่น ${version}`));

const agents = readText('AGENTS.md');
check(`AGENTS.md mentions ${version}`, agents.includes(version));
check('AGENTS.md references docs/development/workflow.md', agents.includes('docs/development/workflow.md'));

const releases = readText('docs/development/history/releases.md');
check(
  `docs/development/history/releases.md has heading for ${version}`,
  new RegExp(`^## ${escapeRegExp(version)}(:|\\s|$)`, 'm').test(releases),
);

// 4. PWA Service Worker cache constant
const sw = readText('public/sw.js');
check("public/sw.js defines CACHE = 'khanwai-shell-v<N>'", /^const CACHE = 'khanwai-shell-v\d+';/m.test(sw));

// 5. Markdown relative links check
function collectMarkdownFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      results.push(...collectMarkdownFiles(full));
    } else if (entry.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

const mdFiles = [
  path.join(root, 'README.md'),
  path.join(root, 'AGENTS.md'),
  ...collectMarkdownFiles(path.join(root, 'docs')),
];

const linkRegex = /!?\[[^\]]*\]\(([^)]+)\)/g;
const brokenLinks = [];
let checkedLinks = 0;

for (const file of mdFiles) {
  const relFile = path.relative(root, file);
  let text = readFileSync(file, 'utf8');
  // Strip fenced code blocks and inline code spans
  text = text.replace(/```[\s\S]*?```/g, '');
  text = text.replace(/`[^`\n]+`/g, '');

  for (const match of text.matchAll(linkRegex)) {
    const rawTarget = match[1].trim();
    const target = rawTarget.split(/\s+["']/)[0].replace(/^<|>$/g, '');
    if (
      !target ||
      target.startsWith('#') ||
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('mailto:')
    ) {
      continue;
    }

    const withoutQuery = target.split('#')[0].split('?')[0];
    if (!withoutQuery) continue;

    checkedLinks += 1;
    let decoded;
    try {
      decoded = decodeURIComponent(withoutQuery);
    } catch {
      brokenLinks.push(`${relFile} -> ${target} (invalid URI encoding)`);
      continue;
    }

    const resolved = path.resolve(path.dirname(file), decoded);
    if (!existsSync(resolved)) {
      brokenLinks.push(`${relFile} -> ${target}`);
    }
  }
}

check(
  `Markdown relative links valid (${checkedLinks} checked across ${mdFiles.length} files)`,
  brokenLinks.length === 0,
  brokenLinks.join('; '),
);

console.log(`Release check for v${version}: ${passed.length} passed, ${errors.length} failed.`);
for (const label of passed) {
  console.log(`  PASS  ${label}`);
}
for (const err of errors) {
  console.error(`  FAIL  ${err}`);
}

process.exit(errors.length === 0 ? 0 : 1);
