// npm run pack: builds, checks, and copies the game to submit/. Refuses if the check fails.
// Out of time? npm run pack -- --force copies it anyway.
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { build, GAME } from './browser.mjs';

const NAME = 'vibe-jam.html'; // rename when the game has a title
const LIMIT_MB = 20; // Discord's free upload limit, as reported in August 2026
const force = process.argv.includes('--force');

build();
const check = spawnSync(process.execPath, ['tools/check.mjs', '--no-build'], { stdio: 'inherit' });
const size = statSync(GAME).size / 1e6;
const tooBig = size > LIMIT_MB;
if (tooBig) console.log(`TOO BIG: ${size.toFixed(1)} MB, the limit is ${LIMIT_MB} MB`);
if ((check.status !== 0 || tooBig) && !force) {
  console.log('\nNOT PACKED. Fix the problems above, or run: npm run pack -- --force');
  process.exit(1);
}
mkdirSync('submit', { recursive: true });
copyFileSync(GAME, `submit/${NAME}`);
console.log(`\nPACKED${check.status || tooBig ? ' WITH PROBLEMS' : ''}: ${resolve('submit', NAME)} (${size.toFixed(2)} MB)`);
