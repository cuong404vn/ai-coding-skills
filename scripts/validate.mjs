#!/usr/bin/env node
// Validate the skills repository. No dependencies; Node 18+.
// Usage: node scripts/validate.mjs
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_DIR = join(ROOT, 'skills');
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const rel = (p) => relative(ROOT, p).replaceAll('\\', '/');
const read = (p) => readFileSync(p, 'utf8');

// ---------- helpers ----------
function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === '.git' || entry === 'node_modules' || entry === '.tmp') continue;
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

/** Minimal front matter parser: top-level `key: value`, block scalars (> |), and nested maps one level deep. */
function parseFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return null;
  const lines = m[1].split(/\r?\n/);
  const data = {};
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, raw] = kv;
    if (raw === '>' || raw === '|' || raw === '>-' || raw === '|-' || raw === '') {
      const block = [];
      while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) block.push(lines[++i]);
      if (raw === '') {
        const nested = {};
        for (const b of block) {
          const n = b.trim().match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
          if (n) nested[n[1]] = unquote(n[2]);
        }
        data[key] = nested;
      } else {
        data[key] = block.map((b) => b.trim()).join(raw.startsWith('>') ? ' ' : '\n');
      }
    } else {
      data[key] = unquote(raw);
    }
  }
  return data;
}
const unquote = (s) => s.trim().replace(/^(['"])(.*)\1$/, '$2');

// ---------- 1. skills ----------
const skillDirs = existsSync(SKILLS_DIR)
  ? readdirSync(SKILLS_DIR).filter((d) => statSync(join(SKILLS_DIR, d)).isDirectory())
  : [];
if (skillDirs.length === 0) err('No skills found in skills/');

const skillVersions = {};
for (const dir of skillDirs) {
  const skillMd = join(SKILLS_DIR, dir, 'SKILL.md');
  if (!existsSync(skillMd)) { err(`skills/${dir}: missing SKILL.md`); continue; }
  const text = read(skillMd);
  const fm = parseFrontMatter(text);
  if (!fm) { err(`skills/${dir}/SKILL.md: missing YAML front matter`); continue; }

  if (!fm.name) err(`skills/${dir}/SKILL.md: missing 'name'`);
  else {
    if (fm.name !== dir) err(`skills/${dir}/SKILL.md: name '${fm.name}' must equal folder name '${dir}'`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name)) err(`skills/${dir}: name must be lowercase letters, digits and single hyphens`);
    if (fm.name.length > 64) err(`skills/${dir}: name longer than 64 characters`);
  }
  if (!fm.description) err(`skills/${dir}/SKILL.md: missing 'description'`);
  else {
    if (fm.description.length > 1024) err(`skills/${dir}: description is ${fm.description.length} chars (max 1024)`);
    if (/[<>]/.test(fm.description)) err(`skills/${dir}: description must not contain < or >`);
  }
  skillVersions[dir] = fm.metadata?.version;
  if (!skillVersions[dir]) warn(`skills/${dir}: no metadata.version`);

  const lineCount = text.split('\n').length;
  if (lineCount > 500) warn(`skills/${dir}/SKILL.md has ${lineCount} lines; keep it under ~500 and move detail to references/`);
}

// ---------- 2. marketplace ----------
const mpPath = join(ROOT, '.claude-plugin', 'marketplace.json');
const referencedSkills = new Set();
if (!existsSync(mpPath)) err('.claude-plugin/marketplace.json missing');
else {
  let mp;
  try { mp = JSON.parse(read(mpPath)); } catch (e) { err(`marketplace.json: invalid JSON (${e.message})`); }
  if (mp) {
    if (!mp.name || !/^[a-z0-9-]+$/.test(mp.name)) err('marketplace.json: name must be kebab-case');
    if (!mp.owner?.name) err('marketplace.json: owner.name required');
    if (!Array.isArray(mp.plugins) || mp.plugins.length === 0) err('marketplace.json: plugins[] required');
    const names = new Set();
    for (const p of mp.plugins ?? []) {
      if (!p.name) { err('marketplace.json: plugin without name'); continue; }
      if (names.has(p.name)) err(`marketplace.json: duplicate plugin '${p.name}'`);
      names.add(p.name);
      if (!p.description) err(`marketplace.json: plugin '${p.name}' needs a description`);
      if (!p.version) warn(`marketplace.json: plugin '${p.name}' has no version (users may not get updates predictably)`);
      for (const s of p.skills ?? []) {
        const abs = resolve(ROOT, p.source ?? './', s);
        if (!existsSync(join(abs, 'SKILL.md'))) err(`marketplace.json: plugin '${p.name}' skill path '${s}' has no SKILL.md`);
        const skillName = rel(abs).replace(/^skills\//, '');
        referencedSkills.add(skillName);
        if (p.skills.length === 1 && p.version && skillVersions[skillName] && p.version !== skillVersions[skillName]) {
          err(`Version mismatch: plugin '${p.name}' ${p.version} vs skills/${skillName} metadata.version ${skillVersions[skillName]}`);
        }
      }
    }
  }
}
for (const dir of skillDirs) {
  if (!referencedSkills.has(dir)) err(`skills/${dir} is not listed in any plugin in marketplace.json`);
}

// ---------- 3. READMEs list every skill ----------
for (const readme of ['README.md', 'README.vi.md']) {
  const p = join(ROOT, readme);
  if (!existsSync(p)) { err(`${readme} missing`); continue; }
  const text = read(p);
  for (const dir of skillDirs) if (!text.includes(`\`${dir}\``)) err(`${readme} does not mention skill \`${dir}\``);
}

// ---------- 4. installer paths in sync ----------
const pathFiles = ['scripts/install.ps1', 'scripts/install.sh', 'docs/TOOLS.md'];
const expectedPaths = ['.claude/skills', '.agents/skills', '.gemini/config/skills', '.gemini/skills', '.cursor/skills'];
for (const f of pathFiles) {
  const p = join(ROOT, f);
  if (!existsSync(p)) { err(`${f} missing`); continue; }
  const text = read(p).replaceAll('\\', '/');
  for (const ep of expectedPaths) if (!text.includes(ep)) err(`${f} does not contain tool path '${ep}' (keep installers and docs in sync)`);
}

// ---------- 5. relative markdown links ----------
const textFiles = walk(ROOT).filter((p) => ['.md', '.json', '.yml', '.yaml', '.ps1', '.sh', '.mjs', ''].includes(extname(p)));
// Templates link to files that exist only in the user's project, so they are skipped.
const isTemplate = (p) => /\/templates\//.test(rel(p));
for (const file of textFiles.filter((p) => extname(p) === '.md' && !isTemplate(p))) {
  const text = read(file).replace(/```[\s\S]*?```/g, '');
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target) || target.includes('<')) continue;
    if (target.startsWith('../../')) continue; // GitHub-relative links like ../../issues
    const clean = target.split('#')[0];
    if (!clean) continue;
    if (!existsSync(resolve(dirname(file), clean))) err(`${rel(file)}: broken link -> ${target}`);
  }
}

// ---------- 6. secrets and private paths ----------
const secretPatterns = [
  [/sk-[A-Za-z0-9_-]{20,}/, 'API key (sk-...)'],
  [/ghp_[A-Za-z0-9]{30,}/, 'GitHub token'],
  [/AKIA[0-9A-Z]{16}/, 'AWS access key'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
  [/[A-Z]:\\(Users|2026)\\/i, 'private Windows path'],
  [/\/Users\/[a-z]+\//, 'private macOS path'],
];
for (const file of textFiles) {
  if (rel(file) === 'scripts/validate.mjs') continue;
  const text = read(file);
  for (const [re, label] of secretPatterns) if (re.test(text)) err(`${rel(file)}: looks like it contains a ${label}`);
}

// ---------- report ----------
for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(`\n${skillDirs.length} skill(s) checked: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
