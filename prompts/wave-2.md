Wave 2. The areas are: [AREA NAMES]
Read the Subagents section of AGENTS.md. Snapshot and take shots first.
Then start 3 subagents at the same time, in one message:

1. Perks. Brief: prompts/05-perks.md
   Owns: src/perks.ts, src/content/perks.ts, src/ui.ts
2. Areas. Brief: prompts/06-areas.md
   Owns: src/world.ts, src/content/areas.ts, src/content/foods.ts, src/models.ts, src/models/
3. Helpers. Brief: prompts/07-helpers.md
   Owns: src/helpers.ts, src/content/upgrades.ts

You keep src/game.ts, src/save.ts and src/player.ts, and make the changes they ask for there.
When all 3 report, connect everything, check that every "Done when" is true, run check and pacing,
fix what they find, and snapshot. Then tell me in 5 lines what to try.
