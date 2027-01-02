# Game spec

Everyone who builds reads this. It settles the decisions, names and numbers, so parallel work fits
together. It contains no code on purpose. If a brief and this file disagree, this file wins, and you
say so in your report. If the key element forces a change, the lead edits this file first.

## 1. Decisions (settled by Brian, don't reopen)
- Parts only level up. Nothing is swapped, equipped or taken away.
- 15 huge perks, not dozens of small ones. Each changes how you play.
- Tone: deadpan silly (section 9).
- Keyboard only. The mouse works on buttons, but nothing needs it.
- No timers, no losing, no resets.

## 2. The first ten minutes
Voting lasts one hour for all games, so many voters play 5 to 10 minutes. This is the game they see.

| Time | What the player gets |
|---|---|
| 0s | Already driving. No menu, no story, no loading screen. The title sits on top and fades on the first key |
| 1s | One line of help: "WASD to drive. Eat things." It disappears after the first thing eaten |
| 3s | First thing eaten: pop, sound, number |
| 10s | Tank full. A big arrow points to the base |
| 15 to 20s | First sale and first purchase. The machine visibly changes |
| 75s | First perk card |
| About 3 min | First growth, the loudest moment so far. Things that blocked you are now food |
| 6 to 8 min | Eats the first giant. Area 2 opens |

The key element is visible in the first 10 seconds. The curveball appears within the first minute.

## 3. Controls
| Key | Does |
|---|---|
| W or Up | Forward |
| S or Down | Brake, then reverse |
| A, D or Left, Right | Steer. Works at any speed, even at a crawl |
| Space (hold in a turn, let go) | Drift, then boost. Optional, never required |
| 1 to 9 | Buy the shop item with that number, while on the base |
| 1, 2, 3 | Pick a perk card while cards are open |
| R | Swap the request, while on the base |
| Esc | Pause menu: continue, sound on or off, erase save |
| M | Sound on or off |

- While a text box is open, keys belong to it. The machine doesn't move and nothing gets bought.

- Read event.code, not event.key, so other keyboard layouts and Caps Lock work.
- Stop the browser's own action for Space and the arrow keys.
- Release every held key when the window loses focus. Otherwise the machine drives off alone.
- After any click on a button, take focus off it. Otherwise Space presses that button again.
- Ignore key repeat for buying, picking and pausing.

## 4. Size, speed and camera
Everything is measured in machine lengths, so it feels the same at every size.
- There are 17 sizes: 0 at the start, 16 at the end. 4 growths per area. Each growth is 1.25 times bigger.
- Top speed: 6 machine lengths per second. Full speed after about 0.6 seconds.
- Tightest turn: circle radius 1 length at a crawl, at most 2.5 at top speed. Test this at every size.
  In testing, speed that grew faster than turning made the base impossible to reach.
- An area is a square 40 lengths wide, measured at the size you arrive with. The base is in the middle.
- The base pad is 5 lengths wide at the player's current size, so it grows with them.
- The edge of an area stops you softly and turns you back. You can never fall off or leave the map.
- Chase camera: behind and above, looking slightly ahead. The machine fills about a fifth of the screen
  height at every size. Smooth it by time, not by frame.
- Growing pulls the camera back over one second.
- Nothing may hide the machine. Things between camera and machine become see-through or are skipped.

## 5. Eating and selling
- Suction is a cone in front: 2.5 lengths long, 70 degrees wide. Things in it slide toward the mouth,
  shrink, and are eaten on contact.
- "Rate" is the most things swallowed per second. "Tank" is how many things fit, whatever their size.
- A thing has a tier from 0 to 15. You can eat it if its tier is at or below your size.
  Area 1 holds tiers 0 to 3, area 2 holds 4 to 7, and so on. The giants are tiers 4, 8, 12 and 16.
- Too big: it is solid, you bump and slide along it, and it says "Too big." at most once every 2 seconds.
- A full tank stops ordinary pickups and perk eating. Keep suction active for eligible giant pieces.
  Show the base arrow unless aiming at an eligible giant. Giant pieces bypass tank capacity.
- Selling is automatic on the pad. Everything streams out in under one second, whatever the amount.
- About 60% of the things on the map are your current tier, 30% lower tiers, and 10% one tier too big.
  Restock out of sight, at least as fast as the player can eat, at most 600 things at once.
- Put 12 small things straight ahead of the start, so the first tank fills by driving forward.
- Never spawn things on the player, on the base, or inside each other.

**Giants come apart.** A giant is never swallowed whole. It's built from 30 to 60 separate pieces, and you take it down.
- The pieces belong to 4 to 6 stages, from the outside in: first what's loose, then the roof or the skin, then the walls,
  then what was hidden inside. The last piece is the best joke.
- Suction pulls off the nearest piece of the current stage. It rattles, tears loose, tumbles toward you and shrinks on the
  way in. What has lost its support drops and bounces.
- The whole giant takes 10 to 15 seconds at the size where it first becomes edible. Driving away and coming back is fine:
  what's gone stays gone, also after a reload.
- Each piece pays its share. Pieces need no room in the tank.
- One size too early, nothing comes off, but the loosest piece rattles when you get close. That's the promise.

**The ground cover gets eaten too.** Every area has one: grass, leaves, snow, sand, loose paper. The machine clears a
visible trail through it, as wide as its mouth, which stays as long as you're in the area.
- It pays nothing and never fills the tank. It's there because it feels good, and shows where you've been.
- It's lower than a quarter of the smallest food, and thinner around food. It must never hide anything.
- It moves in the wind, and bends away from the machine.

**Every area changes how you play.** Bigger numbers alone get boring; repetition is the main complaint about games
like this one. Each area has one twist, dressed up in the theme:

| Area | Twist | Rules |
|---|---|---|
| 1 | None. Learn to drive and eat | - |
| 2 | Food runs away | Notices you at 4 lengths, flees at 40% of your top speed, tires after 3 seconds. Cornering it or coming from behind works better than chasing |
| 3 | Food fights back | Some of it charges, bumps you aside, or sticks to the machine until you make a sharp turn. Nothing is ever lost |
| 4 | Nothing stays on the ground | Things float up and drift. Bumps send you flying in slow arcs, and you can eat in the air |

- About a third of the food has the twist. The rest behaves normally, so there's always an easy meal.
- A twist may slow earning by at most a fifth. Twisted food pays double to make up for it.
- The player understands it within 10 seconds, without a text explaining it.

**Requests from the base.** Now and then the base asks for something odd: "Bring nine gnomes. Don't ask."
- The first comes after the first growth, the next about 60 to 90 seconds after the last one was finished.
- One at a time, shown as one small line below the money, with progress. No time limit, no penalty, no nagging.
- It's always possible in the current area. R on the base swaps it for another one.
- Kinds: a number of one food, one of each kind, a full tank of one kind only, something golden, bump something
  5 times, eat 10 things during a single boost, bring something from an older area.
- Finishing one pays 10% of the reward reference price in section 6 and earns a small trophy that stays on the machine, up to 12.

## 6. Money
The earlier simulation estimated about 1.9 hours for a perfect player. Recheck the revised payouts
on jam day. The 2.5 to 3 hour human playtime estimate still needs playtesting.

- One thing of tier N is worth 2 to the power N dollars, before bonuses.
- Prices don't follow one formula. **Growing unlocks the next few upgrade levels.** Without that rule,
  bonuses outran prices in testing and the whole game took six minutes.
- An upgrade level that needs a bigger size shows "Grow first" instead of a price.
- You can't grow past size 4, 8 or 12 until that area's giant is eaten. Grow then shows "Eat the giant first".
- Use the next growth price as the reward reference. At maximum size or the final available giant,
  use the price paid for the last growth. Lock this reference on the first piece or when a request is issued.
- A giant pays 35% of that reference in total, independent of sale multipliers. Pay by unique piece ID.
  The last piece gets the rounding remainder. Save remaining IDs, reference and paid amount together
  after each piece. Neither a reload nor the ending grants a second payout.

**Growth prices**, for each growth in order: 50, 220, 1,000, 5,000, then 350,000 and 9 times more
each time after that (3.15 million, 28 million, and so on up to about 11 quadrillion).

Every other price is a share of the growth price at the size where that level unlocks:

| Upgrade | Effect per level | Levels unlock at sizes | Price |
|---|---|---|---|
| Nozzle | 1.3 times the rate (starts at 1.6 per second) | 0, 2, 4, 6, 8, 10, 12, 14 | 70% |
| Tank | 1.4 times the tank (starts at 8) | 0, 1, 3, 5, 7, 9, 11, 13 | 70% |
| Engine | 11% faster top speed and pickup, never past what turning allows | 0, 2, 3, 5, 7, 9, 11, 13 | 60% |
| Buyer | 1.5 times all money | two at every size, 0 to 15 | 30%, then 50% |
| Helper | One more helper truck, earning 8% of what you earn | 4, 5, 6, 8, 9, 10, 12, 14 | 50% |
| Odd part (new one in areas 2, 3 and 4) | 1.3 times all money, plus something strange | the 4 sizes of its area | 80% |
| Grow | Next size, new food | until a giant gate or maximum size | the list above |

At size 0 the prices are fixed: Nozzle 8, Tank 14, Engine 22, Buyer 30 then 45.
The first eight ordinary items sold pay $1 each, even across partial sales or reloads. Start with
untwisted tier-zero food and delay golden spawns until those eight have sold. Record discoveries immediately.
Apply collection and combo bonuses only to subsequent items. Save the starter count with each sale.
For older saves with evidence of progression, treat the introductory sales as complete. A full first trip
earns exactly $8 and buys Nozzle on key 2. Reserve key 1 for Grow.

**Other income**
- Each cleared area pays 5% of what you earn. Helpers and areas together add up to about 80% of your income at most.
  "What you earn" is your own sales over the last 60 seconds, so standing still slowly fades to zero.
- Perk meter: the first perk needs 60 things eaten, each next one 1.55 times as many. 15 perks in all.
- Collection: the first time you eat each kind of thing, +5% money forever. Add these up, don't multiply.
- Combo: from 1 up to 2 times pay. Golden things: worth 25 normal ones, then 10 seconds of double pay.
- All bonuses multiply inside one place (section 8, stat). Nothing else changes the price of a sale.

**Showing numbers**: $950, $1.2K, $3.4M, $5.6B, $7.8T, $9.1Qa. Never decimals below 1,000, never
scientific notation, never NaN. If money is ever not a real number, keep the last good value.

## 7. Saving
- One localStorage entry named vibejam-save, holding a version number and the fields below.
- Save after every purchase, perk, growth and new area, every 5 seconds, and when the page is hidden.
- Fields: version, money, size, level of each upgrade, perks owned, perk progress, kinds eaten, areas
  opened and cleared, current area, tank contents, current request and trophies, pieces eaten of each giant, sound on or off, quality setting, totals for the
  ending, time of the last save.
- Loading: check every field. Missing or wrong means the default for that field, never a crash.
- A save that can't be read is copied to vibejam-save-broken, then a new game starts.
- If localStorage is blocked, the game plays normally and says once that it can't save.
- A loaded game starts on the base in the current area. Wait for it to leave and re-enter before
  automatically selling restored cargo.
- Erase asks twice, with the second button in a different place. It is the only way to lose progress.
- New fields later: add them with a default. Never rename or reuse a field.
- **Save code.** Browsers can delete saved games. Safari may do it after a week without a visit. The pause menu shows
  the whole save as text in a box, already selected, with a copy button. If copying by button isn't allowed, Ctrl+C
  still works. Pasting a code checks it exactly like loading does, shows its size and money, asks once, and keeps the
  replaced game as vibejam-save-before-import.

## 8. How the parts talk
The lead builds this skeleton in the core loop, with do-nothing versions of whatever comes later, so
every builder's file type-checks from the first minute. Only the lead changes names on these lists.

**Events** (something happened; anyone may listen)

| Event | Sent by | Carries |
|---|---|---|
| ate | game | kind, tier, position, golden or not, who ate it (player or helper) |
| tankFull | game | nothing |
| sold | game | amount, number of things, position |
| bought | game | upgrade, new level |
| grew | game | new size |
| bumped | player | kind, position, how hard |
| boosted | player | strength |
| perkReady | perks | the three choices |
| perkPicked | perks | perk |
| combo | perks | current multiplier |
| firstTime | perks | kind, its joke |
| goldenEaten | world | position |
| giantPiece | game | area, piece, how many are left, position |
| giantEaten | game | area |
| areaOpened, areaEntered | world | area |
| requestGiven, requestDone | requests | the request, its reward |
| loaded | save | nothing |

**Actions** (ask another part to do something)

| Part | Actions |
|---|---|
| game | stat(name): the final value of rate, tank, engine, value, range, share and so on; addBonus(name, times); earn(amount, position); buy(upgrade); canBuy(upgrade) with the reason if not; sellNow() |
| player | position, heading, speed, size, length; push(direction, strength); boost(strength) |
| world | eatAround(position, radius); pull(position, radius, strength); spawn(kind, position); nearest(position, highest tier); goTo(area) |
| perks | has(perk); open the cards when ready |
| requests | current(), with its text and progress; swap() |
| fx | play(sound); burst(position, color, amount); shake(amount); popText(position, text) |
| ui | toast(text); showCards(choices, what to do when picked); isPaused() |

- Rules files (game, save, perks, requests) never touch Three.js, the page or the keyboard. What perks look like goes in
  src/perk-visuals.ts. The one exception: save uses localStorage and page events.
- Files in src/content/ hold plain data only: no imports except import type, no functions, no enums.
- Every upgrade row uses these field names: name, stat, times or plus, costs (one per level), sizes (one per level).
- Every part has one update(dt) called by src/main.ts in a fixed order: input, player, world, game, perks,
  requests, helpers, camera, ground, fx, ui, draw. dt is in seconds and never more than 0.05.
- While cards or the pause menu are open, everything except ui, fx and drawing stops. The shop never pauses.

**Test controls.** window.__debug works in every build, because all testing uses it:
money(amount), size(number), area(number), perk(name), fillPerk(), golden(), giant(), request(kind), buyAll(), and
state(), which returns money, size, area, tank, tank size, position, heading, base position, position of the
nearest food, levels, perks and whether cards are open. window.__renderer is the Three.js renderer.

## 9. Tone: deadpan silly
Absurd things, described like a calm instruction manual. The game never knows it's funny.
- At most 8 words in a toast, 12 on a card, 15 in a collection entry.
- Be specific. "Garden gnome. He had seen everything." works. "Wacky gnome!" doesn't.
- No exclamation marks, puns, memes, pop culture or winking at the player. Never explain the joke.
- The funniest word goes last.
- No real people, brands, slurs, or jokes about groups of people. Voters will read this out loud.
- Every line uses the theme and the key element. If it would fit any game, rewrite it.
- Sounds and visuals may be loud. The words stay calm.

## 10. Look
Use original Blender GLBs with independently movable parts and procedural equivalents. Use the same
event cues for embedded ElevenLabs clips and Web Audio fallbacks. Every spoken line has a caption.
The game remains playable offline and muted. Follow prompts/briefs/asset-budget.md.
prompts/briefs/graphics.md says how to get there.
- Three layers in every picture: something close (cover, food), the place itself, and the distance: soft clouds and two or
  three rows of hills or skyline, each paler and bluer than the one in front.
- The shop, the cards and the collection are pages of the same thing: a worn owner's manual for the machine, with notes
  somebody scribbled in the margins. If the theme suggests a better object, use that one everywhere.
- Margin notes are jokes, at most 6 words. Everything the player needs is in the plain, printed part.
- Bright, flat colors, low-poly, one style everywhere. Each area has its own ground, sky and two accents.
- Food must stand out from the ground at a glance. Squint test: can you still see what's edible?
- Food you can eat leans toward the machine when it's in range. Too-big things stay perfectly still.
- One sky light, one sun with shadows. The shadow area follows the player and grows with them.
- Text at least 16 pixels, with a dark edge, readable on any background.
- HUD: money top left, tank bottom middle, perk meter above the tank, area name top right. The middle of the
  screen stays empty, except for growth and new areas, and those for at most 2 seconds.
- Everything fits from 600x900 to 1920x1080. No shop or card text is cut off.
- Shaking and flashing stay gentle: no full-screen flash more than twice a second.

## 11. Speed limits
Voters may have weak laptops. Keep 60 frames per second.
- Under 100 draw calls, under 150,000 triangles, at most 300 particles.
- Every repeated thing uses InstancedMesh. One mesh per kind and material.
- Find nearby things with a simple grid, not by checking everything against everything.
- Create nothing new inside update loops. Reuse vectors.
- Pixel ratio at most 2. Shadow map at most 2048.
- Ground cover: at most 60,000 triangles of the 150,000, in at most 4 draw calls, and only near the player.
- **Automatic quality.** There are three levels: high, medium, low. While the first frames are drawn, the game times about 20
  of them and picks a level in under a second. If it later stays under 45 frames per second for 5 seconds, it goes down
  one level, and never up again by itself.
  Levels change only the pixel ratio, how dense the cover is, the shadows, the particles and the effects over the whole
  picture. Never what you can eat, and never the rules. The pause menu has the choice: automatic, high, medium, low.

## 12. Traps we already know
1. InstancedMesh hides everything when its first position leaves the screen. Turn off frustumCulled on it.
2. Removing one instance: move the last one into its place and lower the count. Update both records.
3. Switching tabs and coming back gives one giant time step. That's what the 0.05 limit is for.
4. Growing while touching something solid traps the player. After growing, push them out to a free spot.
5. Sound can't start before a key press or click.
6. Two flat surfaces at the same height flicker. Raise the pad slightly above the ground.
7. Eating, selling and buying can all happen in one frame. Never spend money twice.
8. A perk can be earned while on the base or during a growth. Queue the cards, show one set at a time.
9. File paths break when the game is opened by double-clicking. Everything must be inside the HTML file.
10. Ground cover drawn as thousands of separate objects kills every laptop. Use instances around the player that are reused
    as they move, and one small picture of the area that remembers where the trail is.
11. A giant's falling pieces must never bury or trap the player, or land where suction can't reach.
12. The giant must be reachable and edible at exactly the fourth growth of its area, never one later.

## 13. Room to grow
The jam version lasts a few hours. If people like it, it becomes a game that lasts for days (docs/AFTER-JAM.md). Don't
build any of that during the jam. Just don't block it:
- Areas, foods, upgrades, perks and requests are lists of any length. Never write "4 areas" or "16 sizes" into the rules.
- Everything has a fixed text id. Saves store ids, never positions in a list, so new entries can go anywhere.
- An unknown id in a save is kept and ignored, never deleted. It may come from a newer version.
- What belongs to the machine (money, size, levels, perks, tank, areas opened) sits in its own part of the save, apart
  from what belongs to the player (collection, trophies, settings). One day there may be more than one machine.
- Money can go far past a quadrillion. After Qa come Qi, Sx, Sp, Oc, No, Dc. Then e33 and so on is fine.
