# Brief: perks, combos and the collection

Goal: each perk makes someone say "wait, what?" and changes how they drive.
Files: src/perks.ts (rules), src/perk-visuals.ts (what they look like), src/content/perks.ts,
src/content/jokes.ts, src/ui.ts. SPEC sections 6, 8 and 9 apply.

**Minimum version:** steps 1 to 3. Six perks that work beat fifteen that don't. Build them in this order:
Magnet, Rear mouth, Popcorn, Bouncy, Golden touch, Bottomless.

## Build in this order
1. **The meter.** Eating fills it, helpers don't. First perk after 60 things, each next one takes 1.55 times
   as many. It stops after 15. Extra progress carries over.
2. **The cards.** When it's full, the game pauses and 3 cards appear: name, one deadpan line, one plain line
   that says what it does, and its rarity by color. Pick with 1, 2, 3 or a click. No way to skip, and no
   hurry. For the first 0.4 seconds keys do nothing, so nobody picks by accident while driving.
3. **The first 6 perks**, in the order above. Then the rest of the table.
4. **Fire Tornado**, the combined one.
5. **Combo:** each bite raises pay a little, from 1 up to 2 times. It fades slowly after 3 seconds without
   eating. It's a small, friendly number, never a countdown bar.
6. **Collection:** the first time something is eaten: +5% money forever, a toast with its joke, and an entry
   in the manual, opened from the pause menu. One page per area: a small drawing, the name, the joke, and how
   many you've eaten. Things not eaten yet show only their outline and one unhelpful note. The cards are
   torn-out pages of it.

7. **The request line** in src/ui.ts: SPEC section 5 describes it, requestGiven and requestDone tell you when.
   A finished one ticks off, pays, and slides away. Until requests exist, it stays hidden.

## The 15 perks
Give them names and lines that fit the theme. The effects stay.

| Working name | Rarity | What it does |
|---|---|---|
| Magnet | common | Everything edible within 4 lengths drifts toward you, from all sides |
| Rear mouth | common | A second suction cone at the back |
| Long neck | common | Suction reaches twice as far |
| Popcorn | common | One in 5 things bursts into 3 bonus bits you can eat |
| Bouncy | common | Bumping into too-big things flings you off fast and pays money |
| Domino | common | Eating 5 of one kind in a row pulls in every other one nearby |
| Earthquake | common | Each sale makes food hop toward the base |
| Fire trail | rare | Boosting leaves fire. Cooked food pays 3 times as much |
| Ramming | rare | While boosting, you can eat things one tier too big |
| Golden touch | rare | Every 25th thing you eat turns golden |
| Big gulp | rare | Every 100 things: one huge gulp swallows everything around you |
| Twin | rare | A see-through copy drives mirrored beside you and eats too |
| Bottomless | legendary | A full tank sells itself, wherever you are |
| Snowball | legendary | The longer you don't bump into anything, the wider the suction, up to 3 times |
| Fire Tornado | legendary | Only offered if you own Magnet and Fire trail. A burning whirlwind circles you, cooks and pulls everything |

- Chances: common 60%, rare 30%, legendary 10%. From the third perk on, every set has at least one rare or
  better.
- Never offer one you own. Never two the same. With fewer than 3 left, show fewer cards.
- If you own Magnet or Fire trail, the other one's card hints: "Would go well with ____."
- Perks add up freely. Every pair has to work together without crashing or running forever.

## Watch out for
- Chains: Popcorn's bits don't make more bits. Domino, Big gulp and Tornado together must not eat 600 things
  in one frame. Spread big meals over several frames.
- Perks never change numbers directly. They use addBonus and the actions in SPEC section 8.
- Full tanks stop ordinary perk pickups. Giant pieces remain eligible. Perks cannot bypass giant size gates.
- During the starter eight, count discoveries and combos but defer all bonus pay per SPEC section 6.
- After loading, all owned perks work again right away.
- Money: if a perk more than doubles income on its own, weaken it. Strange is the goal, not richer.

## Done when
- [ ] The first cards come at 60 to 90 seconds of normal play
- [ ] Each of the 15 has a visible effect within 10 seconds of picking it
- [ ] All 15 at once: no crash, no freeze, at least 50 frames per second
- [ ] Two perks earned at the same moment show up one after the other
- [ ] Closing the page with cards open: a choice of perks comes back after loading, never lost
- [ ] No card text is longer than the SPEC allows, and none is cut off
