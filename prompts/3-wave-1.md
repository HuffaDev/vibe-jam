Wave 1: shop and saving, growth and food, machine and sound. Reports by 1:52, connected by 2:05.

First, yourself:
1. Read AGENTS.md (all of Subagents) and docs/SPEC.md. Check the time.
2. Run npm run check. If it fails, fix that before starting anyone.
3. Snapshot if this version isn't saved yet, so a bad wave can be undone. Don't ask.
4. Check that src/events.ts and every action in SPEC section 8 exist. Add what's missing now.

Then start 3 subagents at the same time, in one message. Give each the text in prompts/briefs/message.md with
the blanks filled in:

| | Brief | Owns |
|---|---|---|
| A | prompts/briefs/shop-and-saving.md | src/ui.ts, src/save.ts, src/content/upgrades.ts |
| B | prompts/briefs/growth-and-food.md | src/game.ts, src/player.ts, src/world.ts, src/models.ts, src/models/, src/content/foods.ts, src/content/areas.ts |
| C | prompts/briefs/machine-and-sound.md | src/machine.ts, src/fx.ts |

You own everything else. While they work, don't touch their files and don't run build, check or shots. You may
improve lighting, ground and sky in src/main.ts.

When a report comes in, read it, and note what you have to connect. If someone isn't back by 1:55, ask them to
stop and report what they have.

When all 3 are back:
1. Run npx tsc and fix every error. Then connect: events to sounds, growth to camera and machine, shop to game.
2. Run npm run check and fix what it reports, worst first.
3. Go through every "Done when" line in the 3 briefs. Test with window.__debug, don't assume.
4. Make tools/pacing-table.mjs use the rows from src/content/upgrades.ts. Keep its own rows for anything the game
   doesn't have yet (helpers, odd parts, giants). Run npm run pacing. It must say OK.
5. Set the 4 SCENES in tools/shots.mjs to: first purchase, mid-growth, size 3 among big food, the shop open.
   Run npm run shots and look at two of the pictures. Fix anything ugly or unreadable.
6. Update "Built so far" in AGENTS.md in 5 lines at most.
7. Snapshot once check says OK.

It's 2:00 and not finished? Run npm run shots on the last working build and tell me, so I can post them. Then go
on. At 2:10, drop what isn't working and list it.

Finish with 5 lines: what's new, what to try, what felt weak, what's unfinished, and the snapshot's version.
