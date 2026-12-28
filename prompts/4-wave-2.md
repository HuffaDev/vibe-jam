Wave 2: perks, areas, helpers, and drift boost. Reports by 2:35, connected by 2:55.

First, yourself:
1. Read AGENTS.md (all of Subagents) and docs/SPEC.md. Check the time.
2. Run npm run check. If it fails, fix that before starting anyone.
3. Snapshot if this version isn't saved yet, so a bad wave can be undone. Don't ask.
4. Fix anything I complained about since the last wave, if it takes under 5 minutes. List the rest.
5. Make sure src/world.ts can show any area from data in src/content/areas.ts, and that has(perk), pull, eatAround,
   spawn, push and addBonus really work. Subagents A and B depend on them.

Then start 3 subagents at the same time, in one message. Give each the text in prompts/briefs/message.md with
the blanks filled in:

| | Brief | Owns |
|---|---|---|
| A | prompts/briefs/perks.md | src/perks.ts, src/perk-visuals.ts, src/content/perks.ts, src/content/jokes.ts, src/ui.ts |
| B | prompts/briefs/areas.md | src/world.ts, src/models.ts, src/models/, src/content/areas.ts, src/content/foods.ts |
| C | prompts/briefs/helpers.md | src/helpers.ts, src/machine.ts, src/content/upgrades.ts, src/content/helpers.ts |

You own everything else, including src/game.ts, src/player.ts, src/save.ts and src/fx.ts.

While they work, build drift boost in src/player.ts: hold Space in a turn to slide and charge, let go to shoot
forward. Three charge levels, shown by sparks changing color behind the wheels, and a sound for each. The boost
lasts 0.8 seconds at up to 1.8 times top speed. Steering still works during a slide. Holding Space while going
straight does nothing bad. Put the numbers in src/tuning.json.
Don't run build, check or shots until all 3 are back.

If someone isn't back by 2:38, ask them to stop and report what they have.

When all 3 are back:
1. Run npx tsc and fix every error. Then connect what they asked for: bonuses, saving of new fields, sounds.
2. Run npm run check and fix what it reports, worst first.
3. Load a save made before this wave. It must work, with nothing lost.
4. Go through every "Done when" line in the 3 briefs. Test with window.__debug: visit all areas, give every perk.
5. Run npm run pacing. It must say OK.
6. Set the 4 SCENES in tools/shots.mjs to: perk cards open, a wild perk working, eating the first giant, area 2
   or later. Run npm run shots and look at two pictures.
7. Update "Built so far" in AGENTS.md in 5 lines at most.
8. Snapshot once check says OK.

It's 2:50 and not finished? Hide what doesn't work: an area that isn't ready stays locked, a broken perk
leaves the list. Run npm run shots so I can post at 3:00.

Finish with 5 lines: what's new, what to try, what felt weak, what's unfinished, and the snapshot's version.
