// Usage: node scripts/start-step.mjs <step number>
// 1. Copies steps/NN/tests/* into tests/ (overwriting older versions of the same files).
// 2. Builds a complete prompt (rules + task + current files + tests) into CURRENT-STEP.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const n = parseInt(process.argv[2], 10);
if (!n) {
  console.error('Usage: node scripts/start-step.mjs <step number>');
  process.exit(1);
}
const id = String(n).padStart(2, '0');
const stepDir = path.join(root, 'steps', id);
if (!fs.existsSync(stepDir)) {
  console.error(`No such step: ${stepDir}`);
  process.exit(1);
}

const copied = [];
function copyDir(src, dest) {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d);
    } else {
      fs.mkdirSync(dest, { recursive: true });
      fs.copyFileSync(s, d);
      copied.push(path.relative(root, d).split(path.sep).join('/'));
    }
  }
}
const testSrc = path.join(stepDir, 'tests');
if (fs.existsSync(testSrc)) copyDir(testSrc, path.join(root, 'tests'));

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const task = read(`steps/${id}/TASK.md`);
const listed = (label) => {
  const line = task.split('\n').find((l) => l.startsWith(`**${label}:**`));
  return line ? [...line.matchAll(/`([^`]+)`/g)].map((m) => m[1]) : [];
};
const lang = (rel) => (rel.endsWith('.js') || rel.endsWith('.mjs') ? 'js' : rel.endsWith('.html') ? 'html' : rel.endsWith('.css') ? 'css' : rel.endsWith('.json') ? 'json' : '');

let prompt = read('CONVENTIONS.md') + '\n\n---\n\n' + task + '\n';
const show = (rel, title) => {
  const full = path.join(root, rel);
  if (fs.existsSync(full) && fs.statSync(full).isFile()) {
    prompt += `\n---\n### ${title}: ${rel}\n\`\`\`${lang(rel)}\n${fs.readFileSync(full, 'utf8').trimEnd()}\n\`\`\`\n`;
  } else if (title === 'Current content') {
    prompt += `\n---\n### ${rel} does not exist yet: create it.\n`;
  }
};
for (const rel of listed('Edit')) show(rel, 'Current content');
for (const rel of listed('Read')) show(rel, 'For reference (do not edit)');
for (const rel of copied) show(rel, 'Test file (must pass, do not edit)');
prompt += '\n---\nReply with the complete content of every file you create or change.\n';

fs.writeFileSync(path.join(root, 'CURRENT-STEP.md'), prompt);
console.log(prompt);
console.error(`\n== Step ${id} ready. Copied tests: ${copied.join(', ') || '(none)'}`);
console.error('== Prompt saved to CURRENT-STEP.md. When done, run: npm test');
