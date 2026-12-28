Build the core loop, plus the skeleton everything else plugs into. Deadline 1:35, so check the time as you
go. Read AGENTS.md and docs/SPEC.md first. Follow SPEC sections 2 to 6, 8, 11 and 12 exactly.
Do this yourself, without subagents. Write everything fresh: nothing from before 1:00 may be reused.

If the Jam day section of AGENTS.md isn't filled in, stop and tell me to finish the reveal first.

Build in this order, so there is always something playable:
1. index.html, src/main.ts, src/tuning.json, src/tuning.ts. An area with ground, light, camera and the machine
   driving. The slider panel in tools/ adds itself. Put every feel number in tuning.json: top speed, pickup,
   brake, turning at a crawl and at top speed, suction length and width, pull strength, camera distance,
   height and smoothing. Get driving right before anything else.
2. The start food in SPEC section 5, suction, the tank, the base, automatic selling, money.
3. HUD: money, tank, arrow to the base, the one line of help, the title that fades.
4. One working purchase: Nozzle at 8. A plain button and the 1 key. The machine changes visibly.
5. The skeleton: every file AGENTS.md lists, all events and all actions from SPEC section 8, with
   do-nothing versions of what comes later. All stats go through game.stat(). Add window.__debug and
   window.__renderer.
6. The theme: the machine already looks like the chosen idea, and the key element is on screen.

Not in this step, even if it's easy: more upgrades, growing, saving, perks, more areas, sound,
downloaded models, menus. Three subagents build those next.

Done when all of these are true. Check each one, don't assume:
- [ ] Holding W from a fresh start fills the tank within 12 seconds
- [ ] First sale and first purchase are possible within 20 seconds
- [ ] The machine can turn a full circle at a crawl and at top speed, and drive onto the base from any side
- [ ] Letting go of all keys stops it. Clicking another window while driving also stops it
- [ ] Space and the arrow keys don't scroll the page
- [ ] The tank never goes over its limit, and selling an empty tank does nothing
- [ ] Every file in AGENTS.md exists, and npx tsc has no errors
- [ ] npm run check says OK, with under 40 draw calls

If it's 1:30 and something isn't done, finish steps 1, 2, 4 and 5 and leave the rest. The skeleton can't be
skipped: the next step depends on it.

Then set the 4 SCENES in tools/shots.mjs to show the machine driving, eating, a full tank and selling, using
window.__debug. Run npm run shots and look at one picture yourself. When check says OK,
snapshot. Finish with 5 lines: what works, what to try, which sliders matter most, what you skipped, and the
snapshot's version.
