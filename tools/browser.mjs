// Shared by check and shots: builds the game and opens the real file in Edge, like a voter would.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

export const GAME = 'dist/index.html';

export function build() {
  try {
    execSync('npm run build', { stdio: 'pipe', encoding: 'utf8' });
  } catch (error) {
    console.log('BUILD FAILED\n' + (error.stdout + error.stderr).trim());
    process.exit(1);
  }
}

export async function openGame() {
  if (!existsSync(GAME)) throw new Error('No built game. Run npm run build first.');
  const browser = await chromium.launch({ channel: 'msedge', args: ['--mute-audio'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const problems = [];
  const add = (text) => problems.includes(text) || problems.push(text);
  page.on('pageerror', (error) => add('Crash: ' + (error.stack || error.message).split('\n').slice(0, 3).join(' | ')));
  page.on('console', (message) => message.type() === 'error' && add('Console error: ' + message.text()));
  page.on('request', (request) => {
    if (/^(https?|wss?):/.test(request.url())) add('Loads something from the internet: ' + request.url());
  });
  page.on('requestfailed', (request) => add('Failed to load: ' + request.url()));
  const url = pathToFileURL(GAME).href;
  await page.goto(url);
  await page.waitForSelector('canvas', { timeout: 10_000 }).catch(() => add('No game canvas appeared within 10 seconds'));
  await page.waitForTimeout(500);
  return { browser, page, problems, add, url };
}

// Hold keys together for some seconds, e.g. hold(page, ['KeyW', 'KeyA'], 2)
export async function hold(page, keys, seconds) {
  for (const key of keys) await page.keyboard.down(key);
  await page.waitForTimeout(seconds * 1000);
  for (const key of keys) await page.keyboard.up(key);
}
