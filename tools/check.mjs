// npm run check: builds, opens the game in Edge, mashes everything, and reports problems as text.
// Exits with 1 if anything is wrong. Jam day: add the bot that plays the game here.
import { build, hold, openGame } from './browser.mjs';

const MIN_FPS = 50;
const MAX_DRAW_CALLS = 100;

if (!process.argv.includes('--no-build')) build();
const { browser, page, problems, add } = await openGame();
const notes = [];

// More than one color on screen means something is drawn.
const looksBlank = async () => {
  const png = (await page.screenshot()).toString('base64');
  return page.evaluate(async (data) => {
    const image = new Image();
    image.src = 'data:image/png;base64,' + data;
    await image.decode();
    const canvas = new OffscreenCanvas(64, 36);
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, 64, 36);
    const pixels = context.getImageData(0, 0, 64, 36).data;
    const colors = new Set();
    for (let i = 0; i < pixels.length; i += 4) colors.add((pixels[i] >> 4) * 256 + (pixels[i + 1] >> 4) * 16 + (pixels[i + 2] >> 4));
    return colors.size < 2;
  }, png);
};
const measureFps = () =>
  page.evaluate(
    () =>
      new Promise((done) => {
        let frames = 0;
        const start = performance.now();
        const tick = (now) => {
          frames++;
          if (now - start < 2000) requestAnimationFrame(tick);
          else done(Math.round((frames * 1000) / (now - start)));
        };
        requestAnimationFrame(tick);
        setTimeout(() => done(Math.round(frames / 4)), 4000);
      }),
  );
const readSave = () => page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));

try {
  if (await looksBlank()) add('The screen is blank at the start');

  // Every key the game is likely to use, alone and together, plus clicks around the screen.
  for (const keys of [['KeyW'], ['KeyW', 'KeyA'], ['KeyW', 'KeyD', 'Space'], ['KeyS'], ['ArrowUp', 'ArrowLeft'], ['ArrowDown', 'ArrowRight']]) {
    await hold(page, keys, 0.6);
  }
  for (const key of ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'KeyE', 'Enter', 'Escape', 'Escape']) await page.keyboard.press(key);
  for (const [x, y] of [[640, 360], [60, 60], [1220, 660]]) await page.mouse.click(x, y);

  const fps = await measureFps();
  notes.push(`${fps} frames per second`);
  if (fps < MIN_FPS) add(`Slow: ${fps} frames per second (want ${MIN_FPS}+)`);
  const calls = await page.evaluate(() => window.__renderer?.info.render.calls);
  if (calls === undefined) notes.push('draw calls unknown (window.__renderer is missing)');
  else {
    notes.push(`${calls} draw calls`);
    if (calls > MAX_DRAW_CALLS) add(`Too many draw calls: ${calls} (want under ${MAX_DRAW_CALLS}, use InstancedMesh)`);
  }

  for (const size of [{ width: 600, height: 900 }, { width: 1920, height: 1080 }]) {
    await page.setViewportSize(size);
    await page.waitForTimeout(300);
    const fits = await page.evaluate(() => {
      const box = document.querySelector('canvas')?.getBoundingClientRect();
      return !!box && Math.abs(box.width - innerWidth) < 2 && Math.abs(box.height - innerHeight) < 2;
    });
    if (!fits) add(`The game doesn't fill the window at ${size.width}x${size.height}`);
  }

  // Reload: the save must still be there, and the game must start from it.
  const before = await readSave();
  await page.reload();
  await page.waitForTimeout(1000);
  const after = await readSave();
  if (before === '[]') notes.push('no save data yet, so saving was not tested');
  else if (after === '[]') add('The save was lost after a reload');
  else notes.push('save survived a reload');
  if (await looksBlank()) add('The screen is blank after a reload');

  // A damaged save must not lock the player out.
  if (before !== '[]') {
    // The game may save as it closes, so put the damage in just before it loads.
    await page.addInitScript(() => Object.keys(localStorage).forEach((key) => localStorage.setItem(key, '{broken')));
    await page.reload();
    await page.waitForTimeout(1000);
    if (await looksBlank()) add('The screen is blank when the save is damaged');
  }
} catch (error) {
  add('The check itself stopped: ' + error.message.split('\n')[0]);
} finally {
  await browser.close();
}

console.log(notes.join(', '));
if (problems.length) {
  console.log(`\n${problems.length} PROBLEM${problems.length > 1 ? 'S' : ''}`);
  problems.forEach((problem, i) => console.log(`${i + 1}. ${problem}`));
  process.exit(1);
}
console.log('OK: no problems found');
