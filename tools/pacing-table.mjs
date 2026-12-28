// The planned economy for npm run pacing. docs/SPEC.md explains it. This is a design table for the
// tool, not game code: on jam day the game gets its own numbers in src/content/, and this file
// should then import those instead (Node can read .ts files that only contain plain data).
//
// Money per trip = tank x value x (1 + share). Trip time = tank / rate + travel.
// Fields: stat, times (multiplies per level) or plus (adds per level), costs (one per level),
//   sizes (how often you must have grown before each level is for sale), after + afterLevel.
//   Also possible: cost + growth instead of costs, max, bonusEvery.

// Price of each growth. Every other price is a fraction of the growth price at the same size.
const GROW = [50, 220, 1_000, 5_000, 350_000];
while (GROW.length < 16) GROW.push(GROW.at(-1) * 9);

const at = (sizes, fraction, firstPrices) => ({
  sizes,
  costs: sizes.map((size, i) => (size === 0 ? firstPrices[i] : GROW[size] * fraction[i % fraction.length])),
});
const everySize = [...Array(16).keys()];

export default {
  start: { tank: 8, value: 1, rate: 1.6, travel: 6, share: 0 },
  size: 'Grow',
  upgrades: [
    { name: 'Nozzle', stat: 'rate', times: 1.3, ...at([0, 2, 4, 6, 8, 10, 12, 14], [0.7], [8]) },
    { name: 'Tank', stat: 'tank', times: 1.4, ...at([0, 1, 3, 5, 7, 9, 11, 13], [0.7], [14]) },
    { name: 'Engine', stat: 'travel', times: 0.9, ...at([0, 2, 3, 5, 7, 9, 11, 13], [0.6], [22]) },
    { name: 'Buyer', stat: 'value', times: 1.5, ...at(everySize.flatMap((s) => [s, s]), [0.3, 0.5], [30, 45]) },
    { name: 'Helper', stat: 'share', plus: 0.08, ...at([4, 5, 6, 8, 9, 10, 12, 14], [0.5]) },
    { name: 'Odd part, area 2', stat: 'value', times: 1.3, ...at([4, 5, 6, 7], [0.8]) },
    { name: 'Odd part, area 3', stat: 'value', times: 1.3, ...at([8, 9, 10, 11], [0.8]) },
    { name: 'Odd part, area 4', stat: 'value', times: 1.3, ...at([12, 13, 14, 15], [0.8]) },
    { name: 'Grow', stat: 'value', times: 2, costs: GROW },
    // Giants are eaten, not bought. Each cleared area then pays a little.
    ...[1, 2, 3, 4].map((area) => ({
      name: `Giant ${area}`, cost: 0, max: 1, stat: 'share', plus: 0.05, after: 'Grow', afterLevel: area * 4,
    })),
  ],
  finish: 'Giant 4',
  // Perks change how you play, so their effect on money is kept small here.
  perks: {
    items: 60,
    growth: 1.55,
    max: 15,
    pool: [
      { stat: 'rate', times: 1.2, chance: 5 },
      { stat: 'value', times: 1.25, chance: 5 },
      { stat: 'tank', times: 1.2, chance: 3 },
      { stat: 'value', times: 1.6, chance: 1 },
    ],
  },
};
