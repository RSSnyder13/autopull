#!/usr/bin/env node
// Builds one uploadable skill zip per automation, for apps that take a skill
// as a zip instead of installing the whole plugin (ChatGPT Skills, Claude.ai
// Skills). Each zip holds <automation>/SKILL.md and its own files, plus the
// rest of the plugin (START.md, AI-ROB.md, TASKS.md, FEEDBACK.md, PAGE.md, EMAIL.md,
// brain/, automations/) in
// <automation>/sales-process/, which stands in for ${CLAUDE_PLUGIN_ROOT}.
//
// Usage: node scripts/build-skill-zips.js   ->  dist/sales-process-<automation>.zip

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const stage = path.join(dist, 'stage');

// Only files git tracks, so nothing local to a founder ever ships.
const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' })
  .split('\0')
  .filter(Boolean);

const pluginFiles = tracked.filter(
  (f) =>
    f === 'START.md' ||
    f === 'AI-ROB.md' ||
    f === 'TASKS.md' ||
    f === 'FEEDBACK.md' ||
    f === 'PAGE.md' ||
    f === 'EMAIL.md' ||
    f.startsWith('brain/') ||
    f.startsWith('automations/')
);

const automations = [...new Set(
  tracked
    .filter((f) => /^automations\/[^/]+\/SKILL\.md$/.test(f))
    .map((f) => f.split('/')[1])
)];

const NOTE_RE = /^> `\$\{CLAUDE_PLUGIN_ROOT\}` is the Sales Process folder.*$/m;
const ZIP_NOTE =
  '> `${CLAUDE_PLUGIN_ROOT}` is the `sales-process/` folder next to this `SKILL.md`.';

function copy(rel, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(path.join(root, rel), to);
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });

for (const name of automations) {
  const skillDir = path.join(stage, name);
  const prefix = `automations/${name}/`;

  for (const f of tracked.filter((f) => f.startsWith(prefix))) {
    copy(f, path.join(skillDir, f.slice(prefix.length)));
  }

  const skillMd = path.join(skillDir, 'SKILL.md');
  const text = fs.readFileSync(skillMd, 'utf8');
  if (!NOTE_RE.test(text)) {
    throw new Error(`${prefix}SKILL.md is missing the \${CLAUDE_PLUGIN_ROOT} note (see AGENTS.md)`);
  }
  fs.writeFileSync(skillMd, text.replace(NOTE_RE, ZIP_NOTE));

  for (const f of pluginFiles) copy(f, path.join(skillDir, 'sales-process', f));

  const zip = path.join(dist, `sales-process-${name}.zip`);
  execFileSync('zip', ['-qr', zip, name], { cwd: stage });
  console.log(path.relative(root, zip));
}

fs.rmSync(stage, { recursive: true, force: true });
