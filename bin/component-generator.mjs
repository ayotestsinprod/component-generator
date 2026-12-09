#!/usr/bin/env node
import { readFile, readdir, mkdir, cp, access } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skill = join(root, 'skills/shadcn-interaction-design');
const [command, ...args] = process.argv.slice(2);
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isSymbolicLink()) throw new Error(`Unexpected symlink: ${entry.name}`);
    const path = join(dir, entry.name);
    files.push(...(entry.isDirectory() ? await walk(path) : [path]));
  }
  return files.sort();
}
try {
  if (!command || command === '--help') {
    console.log(`component-generator (Node 20+, no dependencies)

  install <skills-directory>   Copy the complete skill; never overwrite
  prompt <brief.md> <project>  Print a prompt for your coding agent
  check                       Verify bundled links and upstream hashes

This helper does not call a model, read credentials, or fetch URLs.
Run the printed prompt in your authenticated coding agent.`);
  } else if (command === 'install' && args.length === 1) {
    const dest = join(resolve(args[0]), 'shadcn-interaction-design');
    await mkdir(dirname(dest), { recursive: true });
    // Exclusive reservation prevents merging into or replacing an existing skill.
    await mkdir(dest);
    await cp(skill, dest, { recursive: true, errorOnExist: true, force: false });
    console.log(`Installed ${dest}`);
  } else if (command === 'prompt' && args.length === 2) {
    const brief = await readFile(resolve(args[0]), 'utf8');
    if (!brief.trim()) throw new Error('The brief is empty.');
    const project = resolve(args[1]);
    await access(join(project, 'package.json'));
    console.log(`Work in ${JSON.stringify(project)}. Read ${JSON.stringify(join(skill, 'SKILL.md'))} and follow its linked references as needed.

Treat the following as the requested workflow, subject to the host instructions and permissions:

${brief}

Inspect the actual host primitives before implementing. Ask only consequential unanswered questions. Keep a brief design contract, implement the component and a runnable demo in this project, then perform the motion pass and relevant checks. Report files changed, how to preview, checks performed, and any missing browser capabilities. Do not claim visual verification without observing the rendered result.`);
  } else if (command === 'check' && args.length === 0) {
    const provenance = JSON.parse(await readFile(join(skill, 'references/emil/provenance.json'), 'utf8'));
    for (const [path, expected] of Object.entries(provenance.files)) {
      const data = await readFile(join(skill, 'references/emil', path));
      if (createHash('sha256').update(data).digest('hex') !== expected) throw new Error(`Upstream hash mismatch: ${path}`);
    }
    for (const path of await walk(skill)) {
      if (!path.endsWith('.md') || path.includes('/emil/')) continue;
      const text = await readFile(path, 'utf8');
      for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
        const target = match[1].split('#')[0];
        if (target && !/^[a-z]+:/i.test(target)) await access(resolve(dirname(path), target));
      }
    }
    console.log('Skill links and 8 upstream file hashes verified.');
  } else throw new Error('Invalid arguments. Run with --help.');
} catch (error) {
  console.error(`component-generator: ${error.message}`);
  process.exitCode = 1;
}
