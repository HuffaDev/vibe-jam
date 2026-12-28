// npm run shots: takes the 4 check-in screenshots into submit/shots-HHMM/.
// Edit SCENES to show off whatever is new. "run" is optional code run in the page first,
// for example to load a later save or jump to an area.
import { mkdirSync } from 'node:fs';
import { build, hold, openGame } from './browser.mjs';

const SCENES = [
  { name: '1-start', keys: [], seconds: 0.5 },
  { name: '2-driving', keys: ['KeyW'], seconds: 2 },
  { name: '3-turning', keys: ['KeyW', 'KeyD'], seconds: 2 },
  { name: '4-later', keys: ['KeyW', 'KeyA'], seconds: 3, run: '' },
];

build();
const now = new Date();
const stamp = String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0');
const folder = `submit/shots-${stamp}`;
mkdirSync(folder, { recursive: true });

const { browser, page, problems } = await openGame();
try {
  await page.setViewportSize({ width: 1920, height: 1080 });
  for (const { name, keys, seconds, run } of SCENES) {
    if (run) await page.evaluate(run);
    // Take the picture while the keys are still down, so the machine is moving.
    const moving = hold(page, keys, seconds + 0.5);
    await page.waitForTimeout(seconds * 1000);
    await page.screenshot({ path: `${folder}/${name}.png` });
    await moving;
  }
} finally {
  await browser.close();
}
console.log(`${SCENES.length} screenshots in ${folder}`);
if (problems.length) console.log('Problems seen on the way:\n' + problems.join('\n'));
