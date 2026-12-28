// Slider panel. vite.config.js adds it to the page in dev only, so it never ships.
// Letting go of a slider saves src/tuning.json. Needs src/tuning.ts to export sliders and tuning.
import { sliders, tuning } from '../src/tuning';

const live = tuning as Record<string, Record<string, number>>;
const panel = document.createElement('div');
panel.hidden = true;
panel.style.cssText =
  'position:fixed;top:8px;right:8px;z-index:9999;max-height:95vh;overflow:auto;padding:10px;' +
  'background:#000c;color:#fff;font:12px system-ui;border-radius:6px;width:260px';

for (const [group, items] of Object.entries(sliders)) {
  const title = document.createElement('b');
  title.textContent = group;
  panel.append(title);
  for (const [name, [start, min, max]] of Object.entries(items)) {
    const row = document.createElement('label');
    row.style.cssText = 'display:grid;grid-template-columns:80px 1fr 44px;gap:6px;align-items:center;margin:4px 0';
    row.title = 'Double-click to undo';
    const input = document.createElement('input');
    input.type = 'range';
    input.min = String(min);
    input.max = String(max);
    input.step = String((max - min) / 200);
    input.style.width = '100%';
    const shown = document.createElement('span');
    const set = (value: number) => {
      live[group][name] = value;
      input.value = String(value);
      shown.textContent = String(+value.toFixed(3));
    };
    const save = async () => {
      const body = JSON.stringify({ group, name, value: +live[group][name].toFixed(4) });
      const reply = await fetch('/__tune', { method: 'POST', body }).catch(() => null);
      shown.style.color = reply?.ok ? '#8f8' : '#f66';
    };
    input.oninput = () => set(+input.value);
    input.onchange = () => {
      void save();
      input.blur(); // give the arrow keys back to the game
    };
    row.ondblclick = () => {
      set(start);
      void save();
    };
    set(start);
    row.append(name, input, shown);
    panel.append(row);
  }
}

document.body.append(panel);
addEventListener('keydown', (event) => {
  if (event.code === 'Backquote') panel.hidden = !panel.hidden;
});
