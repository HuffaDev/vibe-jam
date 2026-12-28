# Vibe Jam: agent guide

3D browser game for a four-hour jam. Drive a ridiculous machine, suck up everything loose,
sell it, buy stupid upgrades, grow until you eat things you shouldn't.

Status: PREP. Do not write game code until Brian says the jam has started.
Before then, only work on docs/, prompts/ and the helper tools in docs/TOOLS.md.
There is deliberately no src/ and no index.html. Jam rule: no code for the submission may be generated
before 1:00 PM on jam day. Don't create any, not even a starter. On jam day, write all of it fresh.

- docs/SPEC.md      decisions, numbers, event names, traps. Read this before building anything
- docs/IDEAS.md     every idea, how it works, cost, and whether it's in
- docs/RESEARCH.md  where the numbers and advice come from
- docs/TOOLS.md     the helper tools and how to use them
- prompts/          what Brian pastes, numbered in order
- prompts/briefs/   one per subagent job, plus message.md, the text every subagent gets

## Rules that never bend
- No timers, countdowns or lose state. The player goes at their own pace.
- No resets or prestige. Nothing the player earns is ever taken away.
- Upgrades must feel overpowered: big visible jumps, not +5%.
- First upgrade within 20 seconds, first big laugh within 2 minutes. Voters may only play 5 to 10.
- Full game lasts a few hours. Length comes from new areas, objects and upgrades, not waiting.
- Progress autosaves. Never break old saves: add fields with defaults.
- Ships as one file, dist/index.html. No servers, no runtime downloads.
- The game is playable after every change.
- On jam day, snapshot without asking, but only when npm run check says OK: before each wave, after each
  wave, and after each group of bug fixes. Say in one line which version it is. Check fails: no snapshot, say so.
- Every other commit needs a yes from Brian first. That includes npm run back, and anything before jam day.

## Jam day (fill in at reveal)
Saturday 2 January 2027. Voting is one hour, 5:15 to 6:15, so the first minutes matter most.
- Key element (1:00 PM): TBD. Without it the submission doesn't count
- Curveball (3:15 PM): TBD. Must be worked into the game
- Check-ins need 4 screenshots or 1 video: 2:00, 3:00, 4:00.
- Submit by 5:00: the game, plus a screenshot proving when game coding started.
- After 4:00: bug fixes only.
- Game title, chosen idea, machine look, narrator voice: TBD
- Theme plan (per area: name, ground and sky color, 5 foods, giant): TBD
- Built so far: nothing
- Rule from lidl: prepare as much as you want, but no game code for the submission before 1:00.
  Nothing in tools/ or vite.config.js ends up in the submission.

## Stack
Three.js, TypeScript, Vite. No physics library, no UI framework, no new packages without asking.

## Where things go
One subject per file, so subagents can work side by side.
- src/content/*.ts   foods, areas, upgrades, perks, helpers, jokes: one file each, plain data. Try here first.
- src/events.ts      typed events (ate, sold, bought, grew...). Parts talk through these.
- src/game.ts        rules and money
- src/save.ts        saving and loading
- src/player.ts      driving, suction, camera
- src/machine.ts     what the machine looks like at each upgrade level
- src/world.ts       areas, spawning, collision
- src/perks.ts       perk rules, combos, collection
- src/perk-visuals.ts  what perks look like
- src/helpers.ts     helper trucks, passive income
- src/ui.ts          menus, shop, HUD
- src/fx.ts          sound made from code (no audio files), particles, shake
- src/models.ts      loads the 3D model files in src/models/
- src/tuning.json    feel numbers: { "group": { "name": [value, min, max] } }
- src/tuning.ts      exports sliders (that raw data) and tuning (tuning.group.name = the live number)
- src/main.ts        starts everything and connects the parts

## Commands
- npm run dev      play locally; press ` for live sliders, which save themselves
- npx tsc          type-check only. The one command subagents may run, unless their job names another
- npm run build    type-check and build the single file
- npm run check    opens the build in Edge, mashes keys, prints problems. No bot yet
- npm run shots    4 check-in screenshots into submit/
- npm run pacing   simulates the economy, prints when each upgrade happens
- npm run snapshot -- "what works"   save a working version (commits; automatic on jam day once check is OK)
- npm run back     return to the last snapshot; nothing is lost (commits: ask first)
- npm run pack     build, check and copy the final file to submit/

## Subagents (jam day)
Brian wants work done in parallel. The wave prompts say when. The main session is the lead.
- The lead builds the core loop and src/events.ts alone first. Everything plugs into those.
- At most 3 builders at once, all in this folder. No worktrees: merging costs more than it saves.
- Every file has one owner per wave. Never edit a file you don't own, not even one line.
  If you need a change there, put it in your report and the lead makes it.
- Only the lead edits src/main.ts, src/events.ts, AGENTS.md and package.json.
- Only the lead runs build, check, shots, snapshot, pack and back. They share dist/ and git.
- Each builder may add its own group to src/tuning.json with a small edit.
- Builders run npx tsc before reporting. Ignore errors in files you don't own.
- Every builder gets the text in prompts/briefs/message.md with the blanks filled in, nothing less.
- After a wave the lead connects everything, tests every "Done when" line, runs check, and fixes.
- Reports are claims, not proof. The lead checks before telling Brian that something works.
- Run shots as soon as a version works, so a check-in never waits.

## Working style (saves tokens)
- Read only the files the task needs. Keep files under about 300 lines.
- Prefer an entry in src/content/ over new code.
- Make small edits; don't rewrite whole files.
- Run check after gameplay changes. Take screenshots only for visual problems.
- The machine is built from basic shapes, so upgrades can change it. No generated 3D models.
- Food and scenery may use free low-poly models from the Mint plugin. Put GLB files in src/models/ and
  import them with ?url so they end up inside the single file. Never use public/. Limits are in the briefs.
- Mint's skill suggests timers, a way to lose, and its own starter kit. Our rules win: none of those.
- No design documents, written plans or test-first steps on jam day, even if a skill asks for them.
- If a fix fails twice, revert and try a simpler idea.
- Don't add features that weren't asked for. Suggest them in one line.

## Features
The prompts and briefs decide what gets built. Skip anything docs/IDEAS.md marks "later" or "out".
