// Example numbers for npm run pacing. Not the game's real economy: on jam day, replace these
// with an import from src/content.ts (Node can read .ts files directly).
//
// Money per trip = tank x value. Trip time = tank / rate + travel.
// Upgrades: cost, growth (cost multiplier per level), stat, times (stat multiplier per level),
//   and optionally max levels, bonusEvery (that level counts double-strength: x2 on top),
//   after (only for sale once that upgrade is owned), plus (adds instead of multiplying).
export default {
  start: { tank: 8, value: 1, rate: 1.5, travel: 6, passive: 0 },
  upgrades: [
    { name: 'Rate', cost: 8, growth: 2, stat: 'rate', times: 1.4, bonusEvery: 10 },
    { name: 'Tank', cost: 12, growth: 2, stat: 'tank', times: 1.5, bonusEvery: 10 },
    { name: 'Value', cost: 20, growth: 2.1, stat: 'value', times: 1.5, bonusEvery: 10 },
    { name: 'Helper', cost: 500, growth: 3, stat: 'passive', plus: 5, max: 8 },
    { name: 'Stage 2', cost: 2_000, stat: 'value', times: 4, max: 1 },
    { name: 'Stage 3', cost: 200_000, stat: 'value', times: 4, max: 1, after: 'Stage 2' },
    { name: 'Stage 4', cost: 20_000_000, stat: 'value', times: 4, max: 1, after: 'Stage 3' },
    { name: 'Ending', cost: 2_000_000_000, stat: 'value', times: 1, max: 1, after: 'Stage 4' },
  ],
  finish: 'Ending',
  // A perk every `items` eaten, each one needing `growth` times more than the last.
  perks: {
    items: 60,
    growth: 1.35,
    pool: [
      { stat: 'rate', times: 1.3, chance: 6 },
      { stat: 'value', times: 1.3, chance: 6 },
      { stat: 'tank', times: 1.5, chance: 3 },
      { stat: 'value', times: 3, chance: 1 },
    ],
  },
};
