Build the core loop, and the skeleton everything else plugs into. It should take 10 to 15 minutes, 25 at the
very most. Check the time as you go. Read AGENTS.md and docs/SPEC.md first. Follow SPEC sections 2 to 6, 8, 11
and 12 exactly. Write everything fresh: no code from before 1:00 may be reused, also not from git history.

Confirm Brian has taken the timestamp screenshot and chosen the reveal before creating anything.
If either is missing, stop and request it. Set BUILDING for the real jam only. Preserve PRACTICE.
Read prompts/briefs/asset-budget.md. Check Blender and ElevenLabs access in this session.

**First, in under 3 minutes: the project.** Install the approved packages from AGENTS.md. Set up strict
TypeScript, a dev server, and a build that puts everything into the single file dist/index.html, models
included. Add a .gitignore for node_modules, dist and submit if there isn't one. Show one colored cube, and
open the built file from disk to prove that it works.

**Start three subagents in parallel.** Use prompts/briefs/message.md. Give each a ten-minute handoff.
- Tools follows prompts/briefs/tools.md and owns tools/, package.json and vite.config.js.
- The artist follows prompts/briefs/blender-art.md and owns art/blender/ and src/models/hero/.
- Audio follows prompts/briefs/audio-design.md and owns src/audio.ts and src/audio/.
  Share prompts/briefs/narrative.md and the approved credit limit. Only this role spends credits.

The lead builds gameplay with primitive shapes and silent hooks immediately. If only the lead has connector
access, perform the selected export or generation centrally after the core works. Avoid duplicate calls.
Before integration, collect reports and stop unfinished work. Transfer ownership explicitly. If audio
is unfinished, the lead completes the minimum synthesized cues in Wave 1. Embed only
available files. Verify the GLB and sound after a key press or report which fallbacks are active.

Build in this order, so there is always something playable:

1. **Driving.** A ground with two or three soft shades, light, camera, and the machine as a simple shape. Get
   this right before anything else, because the player does it for hours. What good feels like:
   - It moves the moment a key goes down, and reaches full speed in about half a second
   - It turns where you point it, without sliding. Sliding comes later, and only when you ask for it
   - It leans a little into turns, and the camera follows a moment later, like it's on a rubber band
   - Letting go rolls to a stop in about one second. Braking is twice as fast
   - Driving in circles for a minute is already a bit fun

   All feel numbers go in src/tuning.json: speed, pickup, braking, turning at a crawl and at top speed,
   suction length and width, pull strength, camera distance, height and delay.
2. **Eating.** The start food from SPEC section 5, suction, and the tank. Things wobble, slide, shrink and
   vanish into the mouth. Eating five in a row should feel like popcorn, even without sound.
3. **Selling.** The base, automatic selling, money that counts up.
4. **What to do next is always clear.** Money, tank, the arrow to the base when the tank is full, one line of
   help, and the title that fades.
5. **One purchase.** Nozzle at 8, with a plain button and the 2 key. Key 1 is kept for Grow. The machine
   changes so you can see it.
6. **The skeleton.** Every required gameplay module outside delegated paths, all events and all actions from SPEC section 8, with
   do-nothing versions of what comes later. All stats go through game.stat(). Add the test controls.
7. **The theme.** The machine looks like the chosen idea, the key element is on screen, and it does something.

Leave further upgrades, growing, saving, perks, additional areas, downloaded scenery, menus, ground
cover and clouds for the next waves.

Done when all of these are true. Check each one, don't assume:
- [ ] Holding W from a fresh start fills the tank within 12 seconds
- [ ] The first sale and first purchase are possible within 20 seconds
- [ ] It can turn a full circle at a crawl and at top speed, and drive onto the base from any side
- [ ] Letting go of all keys stops it. Clicking another window while driving also stops it
- [ ] Space and the arrow keys don't scroll the page
- [ ] The tank never goes over its limit, and selling an empty tank does nothing
- [ ] Someone who has read nothing knows what to do after 5 seconds
- [ ] Every required gameplay module works with or without optional assets, without type errors, and with under 40 draw calls in total

If 20 minutes have passed and something isn't done, finish 1, 2, 3, 5 and 6 and leave the rest. Never skip the
skeleton: the next step depends on it.

Tools not ready when you are? Test by hand in the browser, and take the 4 pictures yourself.

Then do the finish routine. Pictures: driving, eating, a full tank, selling. Finish with 5 lines: what works,
what to try, which feel numbers matter most, what you skipped, and the version.
