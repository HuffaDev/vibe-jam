# Tools

Tested on a spinning cube, which was then removed: nothing that ships may exist before 1:00 PM.
Until the game exists, every command except pacing and back will report a failed build.

| Command | What it does |
|---|---|
| `npm run dev` | Opens the game while you work. Press ` for sliders; they save to src/tuning.json when you let go. Double-click a row to undo |
| `npm run check` | About 10 seconds. Builds, opens the real file in Edge, mashes keys, resizes, reloads, damages the save. Prints problems as text |
| `npm run shots` | 4 screenshots into submit/shots-TIME/. Edit SCENES in tools/shots.mjs to show off new things |
| `npm run pacing` | 200 pretend players run the economy. Prints when each upgrade happens and warns if it's too fast, slow or dull |
| `npm run snapshot -- "what works"` | Saves a version. Refuses if the build is broken. Claude runs it by itself on jam day |
| `npm run back` | Returns to the last snapshot. Add `-- v003` for an older one, `-- list` to see all. Your current files are kept as undone-001 and so on. Both this and snapshot make a commit |
| `npm run pack` | Builds, checks, copies the game to submit/. Refuses if there are problems; `-- --force` overrides |

## Jam-day jobs for these tools
- pacing: tools/pacing-table.mjs holds the planned economy from docs/SPEC.md, and passes. Once the game has
  its own numbers in src/content/, use those instead.
- check: add the bot that plays the game and times each milestone.
- pack: rename the output file once the game has a title.

## Good to know
- pacing assumes a perfect player. Real people will be slower.
- check can't tell whether the game is fun or looks right. Play it.
- Discord's free upload limit is reported as 20 MB. The test cube was 0.54 MB.

## Plugins
Off in this folder (.claude/settings.json): Superpowers, Unity, Unreal, Meshy, Design.
On: frontend-design for the shop and HUD, Mint for free models.
