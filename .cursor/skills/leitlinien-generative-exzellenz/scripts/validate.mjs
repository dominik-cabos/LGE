#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LEVELS = ['framework', 'subframework', 'activity', 'area'];
const WILDCARDS = {
  framework: '_any_frameworks',
  subframework: '_any_subframeworks',
  activity: '_any_activity',
  area: '_any_area',
};
const SKIPPED_DIRS = new Set(['_intake', 'scripts', 'node_modules', '.git']);

const readTaxonomy = () => {
  const taxonomy = {};
  let level;
  for (const line of readFileSync(join(root, 'TAXONOMY.md'), 'utf8').split('\n')) {
    const heading = line.match(/^## (\w+)/);
    if (heading) {
      level = heading[1];
      taxonomy[level] = new Set();
      continue;
    }
    const value = line.match(/^- `([^`]+)`/);
    if (value && level) taxonomy[level].add(value[1]);
  }
  return taxonomy;
};

const findSkillFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      return SKIPPED_DIRS.has(entry.name) ? [] : findSkillFiles(path);
    }
    return entry.name === 'SKILL.md' ? [path] : [];
  });

const readFrontmatter = (file) => {
  const block = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  if (!block) return undefined;
  const lines = block[1].split('\n');
  const name = lines.find((l) => l.startsWith('name:'))?.slice(5).trim();
  const metadata = Object.fromEntries(
    lines
      .map((l) => l.match(/^ {2}(\w+):\s*(\S+)/))
      .filter(Boolean)
      .map(([, key, value]) => [key, value]),
  );
  return { name, metadata };
};

const nameForPath = (segments) => {
  const parts = segments.map((s, i) => (s === WILDCARDS[LEVELS[i]] ? 'any' : s));
  while (parts.length > 1 && parts.at(-1) === 'any') parts.pop();
  return `lge-${parts.join('-')}`;
};

const taxonomy = readTaxonomy();
const problems = [];
const files = findSkillFiles(root);

for (const file of files) {
  const rel = relative(root, file);
  const segments = relative(root, dirname(file)).split(sep);
  const report = (message) => problems.push(`${rel}: ${message}`);

  if (segments.length !== LEVELS.length) {
    report(`must be exactly ${LEVELS.length} folders deep (framework/subframework/activity/area)`);
    continue;
  }

  segments.forEach((segment, i) => {
    if (!taxonomy[LEVELS[i]]?.has(segment)) {
      report(`"${segment}" is not an allowed ${LEVELS[i]} in TAXONOMY.md`);
    }
  });

  const [framework, subframework] = segments;
  if (framework === WILDCARDS.framework && subframework !== WILDCARDS.subframework) {
    report(`subframework must be ${WILDCARDS.subframework} when framework is ${WILDCARDS.framework}`);
  }

  const frontmatter = readFrontmatter(file);
  if (!frontmatter) {
    report('missing frontmatter');
    continue;
  }

  const expectedName = nameForPath(segments);
  if (frontmatter.name !== expectedName) {
    report(`name is "${frontmatter.name}", expected "${expectedName}"`);
  }

  LEVELS.forEach((level, i) => {
    if (frontmatter.metadata[level] !== segments[i]) {
      report(`metadata.${level} is "${frontmatter.metadata[level]}", expected "${segments[i]}"`);
    }
  });
}

if (problems.length) {
  console.error(`LGE validation failed (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

console.log(`LGE validation passed (${files.length} guidelines).`);
