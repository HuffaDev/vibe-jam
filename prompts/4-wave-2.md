Wave 2: perks, areas with twists, helpers and requests, and drift boost. It should take 12 to 20 minutes, 35
at the very most.

What I noticed while playing: [YOUR NOTES, OR "NOTHING"]

First do the start routine in AGENTS.md. Then turn my notes into work: fix what takes under 5 minutes now, and
give the rest to whoever owns those files. Tell me in one line where each note went.

Give A prompts/briefs/narrative.md for manual notes and captions. Give B prompts/briefs/environment.md
as visual guidance only. The lead connects area data to the ground, audio and quality settings.
Before anyone starts, make sure these really work, because A and B depend on them: showing any area from the
data in src/content/areas.ts, and the actions has, pull, eatAround, spawn, push and addBonus.

Then start 3 subagents at the same time, in one message. Each gets the text in prompts/briefs/message.md with
the blanks filled in, plus my notes for its files:

| | Brief | Owns |
|---|---|---|
| A | prompts/briefs/perks.md | src/perks.ts, src/perk-visuals.ts, src/content/perks.ts, src/content/jokes.ts, src/ui.ts |
| B | prompts/briefs/areas.md | src/world.ts, src/models.ts, src/models/, src/content/areas.ts, src/content/foods.ts |
| C | prompts/briefs/helpers.md | src/helpers.ts, src/requests.ts, src/machine.ts, src/content/upgrades.ts, src/content/helpers.ts, src/content/requests.ts |

You own everything else, including src/game.ts, src/player.ts, src/save.ts and src/fx.ts.

While they work, build **drift boost** in src/player.ts:
- Hold Space in a turn to slide and charge. Let go to shoot forward
- Three charge levels. The sparks behind the wheels change color at each one, with a rising sound
- The boost lasts 0.8 seconds, at 1.3, 1.5 or 1.8 times top speed. The view widens and settles back
- Steering works during the slide, and a slide never turns you around completely
- Holding Space while driving straight or standing still does nothing bad
- A beginner who never touches Space misses nothing. Someone who uses it always feels faster
- It works the same at sizes 0, 8 and 16. The numbers go in src/tuning.json

If someone isn't back after 14 minutes, tell them to stop and report what they have.

When all 3 are back, connect everything. These moments cross several files:
- **Eating a giant:** the hole opens, the area is announced, any perk cards wait their turn, and the camera
  shows the way
- **Entering an area:** new colors, ground cover, distance, food, helpers and shop rows all arrive together,
  behind one fade
- **Picking a perk:** it works the moment the cards close, with a sound and something to see
- **Finishing a request:** the line, the money, the sound and the trophy come together, also in the middle of
  a boost
- **Saves from wave 1** load without losing anything, and get the new fields

Then do the finish routine. Visit every area and give yourself every perk. Pictures: perk cards open, a wild
perk at work, eating the first giant, area 2 or later.

30 minutes and not finished? Hide what doesn't work: an unfinished area stays closed, a broken perk leaves the
list. If a check-in comes up meanwhile, give me 4 pictures of the last working version.

Finish with 5 lines: what's new, what to try, what felt weak, what's unfinished, and the version.
