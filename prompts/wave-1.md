Wave 1. Read the Subagents section of AGENTS.md. Snapshot and take shots first.
Then start 3 subagents at the same time, in one message:

1. Shop and parts. Brief: prompts/03-shop-and-parts.md
   Owns: src/ui.ts, src/machine.ts, src/content/upgrades.ts
2. Growth and saving. Brief: prompts/04-growth-and-saving.md
   Owns: src/game.ts, src/save.ts, src/player.ts, src/world.ts, src/content/foods.ts, src/models.ts, src/models/
3. Sound and particles for eating, selling, buying, growing and a full tank. Loud, silly, never annoying.
   Sound is made from code with Web Audio, no audio files: one play() function with wave or noise, start
   and end pitch, length, volume, and a small random pitch change so repeats don't sound robotic.
   At most 16 sounds at once, through a compressor and then a gain of about 0.65. Without that
   last step, piles of sounds crackle. Audio can only start after a key press or click.
   Owns: src/fx.ts

While they work, don't edit their files. When all 3 report, connect everything, check that every
"Done when" is true, run check and pacing, fix what they find, and snapshot.
Then tell me in 5 lines what to try.
