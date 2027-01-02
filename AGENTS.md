# Vibe Jam: agent guide

3D browser game for a four-hour jam. Drive a ridiculous machine, suck up everything loose,
sell it, buy stupid upgrades, grow until you eat things you shouldn't.

Status: PREP. Do not write game code until Brian says the jam has started.
Before then this repo holds only prompts and docs, and that's all you work on. No code at all: no game, no
project setup, no packages, no tools. Brian wants everything built during the jam, tools included.
Generate assets only during the jam after Brian confirms the timestamp screenshot. On jam day, write all of it fresh. Don't copy tools or code from git history.

- docs/SPEC.md      decisions, numbers, event names, traps. Read this before building anything
- docs/AFTER-JAM.md the plan for a version that lasts for days. Not for jam day
- docs/POLISH-LOG.md  written on jam day: what each polish round tried, and what worked
- docs/IDEAS.md     every idea, how it works, cost, and whether it's in
- docs/RESEARCH.md  where the numbers and advice come from
- prompts/          what Brian pastes, numbered in order
- prompts/briefs/   one per subagent job, plus message.md, the text every subagent gets
- prompts/after-jam/  for turning the jam game into a real one. Not for jam day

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
- Practice runs never inherit jam-day snapshot permission. Ask before each commit, tag or rollback in practice.
- Every other commit needs a yes from Brian first. That includes npm run back, and anything before jam day.

## Jam day (fill in at reveal)
Saturday 2 January 2027. Voting is one hour, 5:15 to 6:15, so the first minutes matter most.
- Key element (1:00 PM): TBD. Without it the submission doesn't count
- Curveball (3:15 PM): TBD. Must be worked into the game
- Check-ins need 4 screenshots or 1 video: 2:00, 3:00, 4:00.
- Submit by 5:00: the game, plus a screenshot proving when game coding started.
- After 4:00: bug fixes only.
- Art direction, Blender access, ElevenLabs capabilities and approved credit allowance are recorded at reveal.
- Game title, chosen idea, machine look, narrator voice: TBD
- Theme plan (per area: name, ground and sky color, 5 foods, giant): TBD
- Built so far: nothing
- Rule from lidl: prepare as much as you want, but no game code for the submission before 1:00.

## Stack
Three.js, TypeScript, Vite. No physics library, no UI framework.
Brian has approved these packages: three, @types/three, vite, typescript, vite-plugin-singlefile, playwright-core.
Ask before adding any other. These versions worked together on 28 December: three 0.188.0, vite 8.4.6,
typescript 7.1.2, vite-plugin-singlefile 2.3.4, playwright-core 1.66.1. Playwright uses the installed Edge.

## Where things go
One subject per file, so subagents can work side by side.
- src/content/*.ts   foods, areas, upgrades, perks, helpers, requests, jokes: one file each,
                     plain data. Try here first.
- src/events.ts      typed events (ate, sold, bought, grew...). Parts talk through these.
- src/game.ts        rules and money
- src/save.ts        saving and loading
- src/player.ts      driving, suction, camera
- src/machine.ts     what the machine looks like at each upgrade level
- src/world.ts       areas, spawning, collision
- src/perks.ts       perk rules, combos, collection
- src/perk-visuals.ts  what perks look like
- src/helpers.ts     helper trucks, passive income
- src/requests.ts    odd requests from the base, trophies
- src/ui.ts          menus, shop, HUD
- src/fx.ts          event routing, particles and shake
- src/audio.ts       Web Audio mixer, synthesis and embedded ElevenLabs clips from src/audio/
- art/blender/       working scenes only. Export runtime GLBs to src/models/hero/
- src/ground.ts      ground, cover and trail, sky, clouds, distance, light
- src/quality.ts     the three quality levels, and picking one
- src/models.ts      loads the 3D model files in src/models/
- src/tuning.json    feel numbers: { "group": { "name": [value, min, max] } }
- src/tuning.ts      exports sliders (that raw data) and tuning (tuning.group.name = the live number)
- src/main.ts        starts everything and connects the parts
- tools/             test and shipping tools, never part of the game

## Commands
These exist once the tools subagent has built them, during the core loop (prompts/briefs/tools.md).
Until then, test in the built-in browser.
- npm run dev      play locally; press ` for live sliders, which save themselves
- npx tsc          type-check only. The one command subagents may run, unless their job names another
- npm run build    type-check and build the single file
- npm run check    opens the build in Edge, mashes keys, prints problems
- npm run shots    4 check-in screenshots into submit/
- npm run pacing   simulates the economy, prints when each upgrade happens
- npm run snapshot -- "what works"   save a working version (commits; automatic on jam day once check is OK)
- npm run back     return to the last snapshot; nothing is lost (commits: ask first)
- npm run pack     build, check and copy the final file to submit/

## Subagents (jam day)
Brian wants work done in parallel. The prompts say when. The main session is the lead.
- The lead builds the core loop and src/events.ts first. Everything plugs into those. The tools, Blender artist and audio designer work alongside it.
- At most 3 builders at once, all in this folder. No worktrees: merging costs more than it saves.
- Every file has one owner per wave. Never edit a file you don't own, not even one line.
  If you need a change there, put it in your report and the lead makes it.
- Only the lead edits src/main.ts, src/events.ts, AGENTS.md and package.json. During the core loop, package.json
  and vite.config.js belong to the tools subagent.
- Only the lead runs build, check, shots, snapshot, pack and back. They share dist/ and git.
- Only the lead edits src/tuning.json. Builders report proposed slider groups.
- Builders editing TypeScript run npx tsc before reporting. Ignore errors in files you don't own.
- Every builder gets the text in prompts/briefs/message.md with the blanks filled in, nothing less.
- After a wave or polish round the lead connects everything, tests every "Done when" line, runs check, and fixes.
- Reports are claims, not proof. The lead checks before telling Brian that something works.
- Run shots as soon as a version works, so a check-in never waits.

## Routines for the lead
The prompts say "start routine" and "finish routine". They mean these. Don't explain them to Brian, just do them.

**Start routine**, before any wave or bug pass
1. Read this file and docs/SPEC.md. Check the time.
2. Run check. If it fails, fix that first.
3. Snapshot if this version isn't saved yet.
4. Make sure src/events.ts and every action in SPEC section 8 exist.

**Finish routine**, after any wave or build step
1. Run npx tsc and fix every error, then connect what the reports ask for.
2. Run check and fix what it finds, worst first.
3. Test every "Done when" line in the briefs with the test controls in SPEC section 8. Never assume.
4. Run pacing, with the game's own prices where they exist and the planned ones from SPEC section 6 for the rest.
5. Set the 4 pictures in the shots tool to what the prompt asks for, run it, and look at the pictures.
   Fix what's ugly or unreadable. Give Brian the folder, ready to post.
6. Update "Built so far" above, 5 lines at most. Snapshot once check says OK.

A tool is missing or broken? Do that step by hand in the built-in browser, and tell Brian in one line. Never spend
more than 5 minutes repairing a tool. If check is missing or fails, skip snapshots. If only snapshot is missing, the jam-day lead may manually
commit and tag a checked working version. Practice still requires express permission.

Follow prompts/briefs/asset-budget.md at integration and shipping. Keep a separate last passing HTML file.
**File name:** the final file is called after the game title, in lowercase with dashes.
**Pacing job with the curveball:** that subagent also owns the pacing tool and may run it.
**Shipping:** run check, then pack. If pack refuses, make the smallest fix. After 4:43 use the last verified build if the candidate fails.

## Finishing without Claude
For Brian, if the usage runs out. In a terminal in this folder:
1. `npm run pack` makes the final file in submit/. If it refuses, use the last verified HTML.
2. The game is broken? `npm run back` returns to the last version that worked. Then pack again
3. `npm run shots` makes 4 pictures for a check-in

## Working style (saves tokens)
- Read only the files the task needs. Keep files under about 300 lines.
- Prefer an entry in src/content/ over new code.
- Make small edits; don't rewrite whole files.
- Run check after gameplay changes, once it exists. Take screenshots for check-ins, polish comparisons and visual problems.
- Use Blender for original modular models and Three.js shapes as an immediate fallback.
- Use ElevenLabs for selected effects and optional narration within Brian's approved allowance.
  Keep synthesis and captions available offline. No runtime services or credentials in the build.
- Food and scenery may use free low-poly models from the Mint plugin. Put GLB files in src/models/ and
  import them with ?url so they end up inside the single file. Never use public/. Limits are in the briefs.
- Mint's skill suggests timers, a way to lose, and its own starter kit. Our rules win: none of those.
- No design documents, written plans or test-first steps on jam day, even if a skill asks for them.
- If a fix fails twice, revert and try a simpler idea.
- Don't add features that weren't asked for. Suggest them in one line.

## Features
The prompts and briefs decide what gets built. Skip anything docs/IDEAS.md marks "later" or "out".
