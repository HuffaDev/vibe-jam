# Brief: machine and sound

Goal: every upgrade is visible from behind, and every action makes a satisfying noise.
Files: src/machine.ts, src/fx.ts. SPEC sections 8 to 11 apply.

**Minimum version:** machine steps 1 and 2 with clear changes at levels 1, 2, 4 and 8, and all sounds except
engine and boost.

## The machine
Built from basic shapes in the theme's look. No downloaded models, so parts can grow. The player sees it from
behind and above for hours, so put the detail there.
1. A base machine with a clear outline: nozzle in front, tank on its back, engine at the rear, wheels, and
   something tall that moves. The key element is part of it if the theme plan says so.
2. Each part looks different at every level from 0 to 8:
   - Nozzle: wider, longer, then extra mouths
   - Tank: bigger, bulging, then patched together with more tanks. It fills up visibly with what you eat
   - Engine: more pipes, more smoke, then flames
   - Buyer: more and more absurd signs of wealth
   - Every second level is a big change in shape, not only in size
3. It's alive: leans into turns, wheels turn and steer, squashes when bumping, shakes when the tank is full,
   the nozzle twitches at each bite, and it idles gently when standing still.
4. A new part pops in with a small overshoot. The whole machine stays under 25 draw calls: merge what never
   moves.

## Sound
Made from code with the browser's Web Audio. No audio files.
1. One play() function: wave or noise, start pitch, end pitch, length, volume, and a random pitch change of
   about 5%, so repeats don't sound robotic.
2. At most 16 sounds at once, through a compressor, then a volume of about 0.65. We measured this: without
   that last step, piles of sounds crackle.
3. Sound starts at the first key press or click. Before that, play() quietly does nothing.
4. The sounds:
   - Eat: a short pop. Pitch climbs with each bite in a row and falls back after a second. Deeper for big
     things
   - Tank full: two dull thuds. Sell: a quick rising run, longer for bigger sales. Buy: a solid clunk and a
     ding
   - Too big: a soft bonk, at most twice a second. Boost: a whoosh. Clearing ground cover: a very soft rustle
     that follows the speed
   - Grow: a deep rising swell and a boom, the loudest sound in the game. Giant: each piece creaks, snaps and
     pops, a bit higher every time, and the last one is a long, awful gulp
   - Perk: three calm notes. Golden: a sparkle. New area: a slow, serious chord
   - Engine: a quiet hum that follows the speed. It must not get annoying in an hour. If unsure, quieter
5. M turns everything on or off, and the setting is saved.

## Effects
burst, shake and popText from SPEC section 8. Eating: a few crumbs in the food's color. Selling: coins fly to
the money counter. Growing: a ring of dust and one second of shaking. Money texts merge when there are many,
so the screen never fills up.

## Done when
- [ ] From the driving camera, you can tell levels 0, 2, 4, 6 and 8 of each part apart
- [ ] The first Nozzle purchase is obvious without looking at the shop
- [ ] Eating 15 things per second sounds good and never crackles
- [ ] Every event in SPEC section 8 that a player causes has a sound
- [ ] At most 300 particles, and no slowdown when everything happens at once
- [ ] No errors when a sound is asked for before the first key press
