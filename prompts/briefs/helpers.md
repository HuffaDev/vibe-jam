# Brief: helpers, requests and odd parts

Goal: it feels good to have employees. They're bad at it, but there are many of them.
Files: src/helpers.ts, src/machine.ts, src/content/upgrades.ts, src/content/helpers.ts (names and lines),
src/requests.ts, src/content/requests.ts. SPEC sections 5, 6, 8, 9 and 11 apply.

**Minimum version:** steps 1 to 5, with 6 requests.

## Build in this order
1. **Helper row** in the shop: 8 levels, sizes and prices from SPEC section 6. It appears when area 2 opens.
2. **The trucks.** Each level adds one, up to 8, in the theme's look. They pick something edible, drive there,
   eat it, and after a few bites drive to the base. About half your size, and they grow with you. Simple
   steering: turn toward the goal, avoid the giant, keep away from each other and from the player.
3. **The money.** They earn exactly 8% of your income each, as SPEC section 6 describes. What they eat is only
   for show and must not change that number. It arrives in small amounts when they reach the base, with a
   small text.
4. **Cleared areas:** each pays 5% of your income. One calm line in the shop says how much comes in from
   helpers and areas.
5. **Requests** from SPEC section 5. At least 12 to choose from, written for the theme, never the same one
   twice in a row. Send requestGiven and requestDone; the line on screen is drawn in src/ui.ts. Trophies are
   tiny things from finished requests, tied to the back of the machine.
6. **Odd parts:** one new row each in areas 2, 3 and 4, with 4 levels. 1.3 times all money per level, and
   something strange and visible on the machine that grows with each level. Make it fit the theme. Small
   effects only: it wobbles, points at the giant, waves at helpers.
7. **Personality:** each helper has a name and, rarely, says a deadpan line. At most one line every 20 seconds
   in total.

## Watch out for
- Helpers never take the last food near the player, never block them, and never fill the player's tank or perk
  meter.
- They stop with everything else when the game pauses.
- When changing areas they come along at once. Nobody is left behind.
- With no income yet, they earn 0, not NaN.
- A stuck helper: after 5 seconds without getting closer, it picks a new goal. After 15, it quietly moves to
  the base.

## Done when
- [ ] Buying a helper: within 2 seconds a truck visibly drives out of the base
- [ ] 8 helpers for 5 minutes: none stuck, no slowdown, at most 10 more draw calls
- [ ] Their income is 64% of yours with 8 helpers, give or take a little, also after an upgrade
- [ ] Levels, areas, income, the current request and trophies are right after a reload
- [ ] Every request can be finished in the area where it's given, and swapping always gives a different one
- [ ] Each odd part is clearly visible from behind at level 1
