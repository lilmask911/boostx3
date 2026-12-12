// Boost X round 3 entry for @LIlMASKNEEDLUV.
// The entry itself is the four quote posts listed in POSTS.json, each quoting a
// different @makefunai pool post and carrying its own play code. This program
// only hands that list to the grader: it reads POSTS.json from the repository
// root and writes it to the output directory unchanged.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(repoDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw);

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  console.error('POSTS.json must hold a non-empty "posts" list');
  process.exit(1);
}

// Every address must look like an X post permalink from the one entrant
// account; a typo here would silently waste a quote, so fail loudly instead.
const permalink = /^https:\/\/x\.com\/LIlMASKNEEDLUV\/status\/\d+$/;
for (const address of parsed.posts) {
  if (typeof address !== 'string' || !permalink.test(address)) {
    console.error(`not an entrant post address: ${address}`);
    process.exit(1);
  }
}
if (new Set(parsed.posts).size !== parsed.posts.length) {
  console.error('POSTS.json lists the same post twice');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`handed in ${parsed.posts.length} post addresses`);
