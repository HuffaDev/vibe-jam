Wave 1: shop and saving, growth and food, machine and sound. Reports by 1:52, connected by 2:05.

What I noticed while playing: [YOUR NOTES, OR "NOTHING"]

First do the start routine in AGENTS.md. If the tools subagent is still working, let it finish its current
step and report. What's missing isn't urgent. Then turn my notes into work: fix what takes under 3 minutes
now, and give the rest to whoever owns those files. Tell me in one line where each note went.

Then start 3 subagents at the same time, in one message. Each gets the text in prompts/briefs/message.md with
the blanks filled in, plus my notes for its files:

| | Brief | Owns |
|---|---|---|
| A | prompts/briefs/shop-and-saving.md | src/ui.ts, src/save.ts, src/content/upgrades.ts |
| B | prompts/briefs/growth-and-food.md | src/game.ts, src/player.ts, src/world.ts, src/models.ts, src/models/, src/content/foods.ts, src/content/areas.ts |
| C | prompts/briefs/machine-and-sound.md | src/machine.ts, src/fx.ts |

You own everything else. While they work, don't touch their files. Improve the light, ground and sky in
src/main.ts, so the first screenshot already looks good.

If someone isn't back by 1:55, tell them to stop and report what they have.

When all 3 are back, connect everything. These moments cross several files, so nobody else will get them
right:
- **Growing:** the camera, machine, sound, dust and food all react together, not one after the other
- **Buying:** the key press, the sound, the change on the machine and the new price happen in the same instant
- **Selling:** things stream out while the money climbs and the sound rises, and all three end together
- **Loading a save:** no sounds, texts or animations fire for things that happened last time

Then do the finish routine. Pictures: the first purchase, the middle of a growth, size 3 among big food, the
shop open.

It's 2:00 and not finished? Give me pictures of the last working version so I can post them, then go on. At
2:10, drop what isn't working and list it.

Finish with 5 lines: what's new, what to try, what felt weak, what's unfinished, and the version.
