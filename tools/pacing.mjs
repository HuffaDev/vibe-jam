// npm run pacing: plays the economy many times without the game and prints when things happen.
// Use another table with: npm run pacing -- path/to/table.mjs
// The pretend player never stops, never misses and buys the cheapest thing first. Real people are slower,
// so 1.5 to 4 hours here means roughly 2 to 5 hours for a person.
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const RUNS = 200;
const GIVE_UP_HOURS = 20;
const GOAL = { firstBuySeconds: 20, minHours: 1.5, maxHours: 4, longestWaitMinutes: 5, maxMoney: 1e18 };

const path = process.argv[2] ?? 'tools/pacing-table.mjs';
const table = (await import(pathToFileURL(resolve(path)).href)).default;

const names = new Set(table.upgrades.map((u) => u.name));
if (!names.has(table.finish)) throw new Error(`finish "${table.finish}" is not an upgrade`);
if (table.size && !names.has(table.size)) throw new Error(`size "${table.size}" is not an upgrade`);
for (const u of table.upgrades) {
  if (u.sizes && (!table.size || u.sizes.length !== u.costs?.length)) throw new Error(`${u.name}: sizes needs table.size, and one entry per cost`);
  if (!(u.stat in table.start)) throw new Error(`${u.name}: unknown stat "${u.stat}"`);
  if (u.after && !names.has(u.after)) throw new Error(`${u.name}: "after" names a missing upgrade "${u.after}"`);
  if (!u.max && !u.costs && !(u.growth > 1)) throw new Error(`${u.name}: needs a max, a costs list, or a growth above 1`);
}

function playOnce() {
  const stats = { ...table.start };
  const levels = Object.fromEntries(table.upgrades.map((u) => [u.name, 0]));
  const firsts = {};
  let time = 0, money = 0, most = 0, eaten = 0, buys = 0, lastBuy = 0, wait = 0, waitAt = 0, perks = 0;
  let nextPerk = table.perks?.items ?? Infinity;

  const price = (u) => (u.costs ? u.costs[levels[u.name]] : u.cost * (u.growth ?? 1) ** levels[u.name]);
  const maxLevel = (u) => u.max ?? u.costs?.length ?? Infinity;
  const forSale = () => table.upgrades.filter((u) => levels[u.name] < maxLevel(u) && (!u.after || levels[u.after] >= (u.afterLevel ?? 1)) && (!u.sizes || levels[table.size] >= u.sizes[levels[u.name]]));

  while (time < GIVE_UP_HOURS * 3600) {
    const trip = stats.tank / stats.rate + stats.travel;
    time += trip;
    // share: helpers earn this fraction of what the player is earning right now.
    money += stats.tank * stats.value * (1 + (stats.share ?? 0)) + (stats.passive ?? 0) * trip;
    eaten += stats.tank;
    most = Math.max(most, money);

    while (eaten >= nextPerk && perks < (table.perks.max ?? Infinity)) {
      const pool = table.perks.pool;
      let pick = Math.random() * pool.reduce((sum, perk) => sum + perk.chance, 0);
      const perk = pool.find((p) => (pick -= p.chance) < 0) ?? pool[0];
      stats[perk.stat] *= perk.times;
      perks++;
      nextPerk += table.perks.items * table.perks.growth ** perks;
      firsts['First perk'] ??= time;
    }

    for (;;) {
      const best = forSale().sort((a, b) => price(a) - price(b))[0];
      if (!best || price(best) > money) break;
      money -= price(best);
      const level = ++levels[best.name];
      if (best.plus) stats[best.stat] += best.plus;
      else stats[best.stat] *= best.times;
      if (best.bonusEvery && level % best.bonusEvery === 0) stats[best.stat] *= 2;
      firsts['First purchase'] ??= time;
      firsts[best.name] ??= time;
      if (time - lastBuy > wait) [wait, waitAt] = [time - lastBuy, lastBuy];
      lastBuy = time;
      buys++;
      if (best.name === table.finish) return { done: true, time, firsts, levels, wait, waitAt, most, buys, perks };
    }
  }
  return { done: false, time, firsts, levels, wait: Math.max(wait, time - lastBuy), waitAt: lastBuy, most, buys, perks };
}

const at = (list, part) => [...list].sort((a, b) => a - b)[Math.floor((list.length - 1) * part)];
const clock = (s) => (s < 120 ? `${Math.round(s)}s` : s < 7200 ? `${(s / 60).toFixed(1)}m` : `${(s / 3600).toFixed(1)}h`);

const runs = Array.from({ length: RUNS }, playOnce);
const rows = ['First purchase', 'First perk', ...table.upgrades.map((u) => u.name)];
console.log(`${RUNS} pretend players, table: ${path}\n`);
console.log('What'.padEnd(18) + 'Lucky'.padStart(8) + 'Typical'.padStart(9) + 'Unlucky'.padStart(9) + '   Levels by the end');
for (const row of rows) {
  const times = runs.map((run) => run.firsts[row]).filter((t) => t !== undefined);
  if (!times.length) {
    if (row !== 'First perk' || table.perks) console.log(row.padEnd(18) + 'never reached');
    continue;
  }
  const level = names.has(row) ? at(runs.map((run) => run.levels[row]), 0.5) : '';
  const missed = times.length < RUNS ? `  (${RUNS - times.length} of ${RUNS} never got here)` : '';
  console.log(row.padEnd(18) + clock(at(times, 0.1)).padStart(8) + clock(at(times, 0.5)).padStart(9) + clock(at(times, 0.9)).padStart(9) + `   ${level}${missed}`);
}

const typical = (pick) => at(runs.map(pick), 0.5);
const worst = [...runs].sort((a, b) => b.wait - a.wait)[Math.floor(RUNS * 0.1)];
const hours = typical((run) => run.time) / 3600;
console.log(`\nPurchases: ${typical((run) => run.buys)}   Perks: ${typical((run) => run.perks)}   Most money held: ${typical((run) => run.most).toExponential(1)}`);
console.log(`Longest wait between purchases: ${clock(worst.wait)}, starting at ${clock(worst.waitAt)}`);

const warnings = [];
const stuck = runs.filter((run) => !run.done).length;
const first = typical((run) => run.firsts['First purchase'] ?? Infinity);
if (stuck) warnings.push(`${stuck} of ${RUNS} players never finished in ${GIVE_UP_HOURS} hours`);
if (first > GOAL.firstBuySeconds) warnings.push(`First purchase takes ${clock(first)} (want ${GOAL.firstBuySeconds}s or less)`);
if (hours < GOAL.minHours) warnings.push(`Too short: ${hours.toFixed(1)} hours (want ${GOAL.minHours} to ${GOAL.maxHours})`);
if (hours > GOAL.maxHours) warnings.push(`Too long: ${hours.toFixed(1)} hours (want ${GOAL.minHours} to ${GOAL.maxHours})`);
if (worst.wait > GOAL.longestWaitMinutes * 60) warnings.push(`Dull stretch of ${clock(worst.wait)} with nothing to buy (want under ${GOAL.longestWaitMinutes}m)`);
if (typical((run) => run.most) > GOAL.maxMoney) warnings.push('Money is exploding: raise cost growth or weaken multipliers');
console.log(warnings.length ? '\nWARNINGS\n- ' + warnings.join('\n- ') : '\nOK: the pacing meets every goal');
