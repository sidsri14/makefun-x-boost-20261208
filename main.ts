// make.fun X-boost entry (Node 22, standard library only).
// The scored artifact is POSTS.json, which lists this account's posts on X.
// This staging program simply copies POSTS.json from the bot directory to the
// output directory and exits 0. Both directories come from the environment:
//   MAKEFUN_BOT_DIR    defaults to /bot
//   MAKEFUN_OUTPUT_DIR defaults to /output
// Local check (Windows PowerShell):
//   $env:MAKEFUN_BOT_DIR = '.'; $env:MAKEFUN_OUTPUT_DIR = 'out'; node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  // This copy is the whole scored staging step: the house reads POSTS.json from /output.
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  console.error(`POSTS.json staging failed: could not copy POSTS.json from ${botDir}: ${detail}`);
  process.exit(1);
}
