import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const cli = fileURLToPath(new URL('../bin/component-generator.mjs', import.meta.url));
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
test('installation carries supporting files and never overwrites local edits', async () => {
 const temp = await mkdtemp(join(tmpdir(), 'component-skill-'));
 try {
  assert.equal(run('install', temp).status, 0);
  const dest = join(temp, 'shadcn-interaction-design');
  assert.match(await readFile(join(dest, 'references/emil/LICENSE'), 'utf8'), /MIT/);
  const entry = join(dest, 'SKILL.md');
  await writeFile(entry, 'user customization');
  assert.notEqual(run('install', temp).status, 0);
  assert.equal(await readFile(entry, 'utf8'), 'user customization');
 } finally { await rm(temp, { recursive: true, force: true }); }
});
test('prompt handles spaces and literal shell syntax without executing the brief', async () => {
 const temp = await mkdtemp(join(tmpdir(), 'component prompt '));
 try {
  const project = join(temp, 'app with spaces');
  await mkdir(project); await writeFile(join(project, 'package.json'), '{}');
  const brief = join(temp, 'brief.md');
  await writeFile(brief, 'Review $(not-a-command) and `literal` values.');
  const result = run('prompt', brief, project);
  assert.equal(result.status, 0);
  assert.ok(result.stdout.includes(project));
  assert.ok(result.stdout.includes('$(not-a-command) and `literal`'));
  await writeFile(brief, '  ');
  assert.notEqual(run('prompt', brief, project).status, 0);
  assert.notEqual(run('prompt', brief, join(temp, 'missing')).status, 0);
 } finally { await rm(temp, { recursive: true, force: true }); }
});
test('package links and vendored provenance are intact', () => {
 const result = run('check'); assert.equal(result.status, 0, result.stderr);
});
test('unknown commands and incomplete arguments fail', () => {
 assert.notEqual(run('generate').status, 0);
 assert.notEqual(run('install').status, 0);
 assert.notEqual(run('prompt', 'missing').status, 0);
 assert.equal(run('--help').status, 0);
});
