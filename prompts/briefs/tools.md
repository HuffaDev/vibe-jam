# Brief: test and shipping tools

Goal: from the first wave on, one command says whether the game works, and one command makes the final file.
Files: tools/, package.json, vite.config.js. The lead has already set up the project before you start.

None of this ends up in the game. Keep it small: plain JavaScript files for Node, one per tool, with no
packages beyond the ones already installed.

**Minimum version:** steps 1 to 3. The lead needs those after about 10 minutes. Report as soon as they work,
and say you're going on with the rest.

## Build in this order

1. **check** (npm run check). Builds the game, opens dist/index.html straight from disk in the installed Edge
   with playwright-core, plays with it for about 10 seconds, and prints problems as short text. Exit code 1 if
   there are any. A failed build prints the build errors and stops.
   - Reports: crashes, console errors, files that fail to load, and anything loaded from the internet
   - The screen isn't blank, at the start and after a reload. Test the picture, not only whether a canvas
     exists
   - Holds the driving keys alone and together, presses Space, 1 to 9, E, Enter and Esc, and clicks around
   - Under 50 frames per second, or over 100 draw calls (from window.__renderer), is a problem
   - The canvas fills the window at 600x900 and at 1920x1080
   - The save survives a reload. A damaged save doesn't crash or blank the game. Put the damage in just before
     the page loads: the game saves while closing and would overwrite it
   - One last line: OK, or the number of problems
2. **snapshot** and **back**.
   - npm run snapshot -- "what works" requires a passing check on the current version. Stage only
     reviewed project files and tag the resulting commit v001, v002 and so on.
   - npm run back: returns all files to the latest version, or to a named one with -- v003. With -- list,
     shows all versions with their time and text
   - Going back never loses anything. The current state is committed and tagged undone-001 first, then the old
     files are put on top as a new commit. History is never rewritten
   - If the files already match, it says so and does nothing
3. **pack** (npm run pack). Builds, runs check, and copies the file to submit/ under the game's name. Refuses
   if check fails or the file exceeds the channel limit (provisionally 20 MB), with the reason.
   With -- --force, copy only to a separate diagnostic folder and explain the failure.
   Print the full path and size.
4. **shots** (npm run shots). 4 pictures at 1920x1080 into a new folder in submit/, named after the time. A
   short list at the top of the file says for each picture: its name, which keys to hold, for how long, and
   optional code to run first, for example to jump to an area. The picture is taken while the keys are still
   held, so things are moving.
5. **sliders.** In npm run dev only, the ` key opens a panel with one slider for every number in
   src/tuning.json. Moving one changes the game at once. Letting go saves it to that file, without reloading
   the page. Double-click undoes it. Letting go also gives the arrow keys back to the game. The panel must not
   be in the finished file: a small plugin in vite.config.js adds it to the page in dev. It only accepts
   sliders that exist and values that are numbers.
6. **pacing** (npm run pacing). Simulates 200 players on the prices in SPEC section 6, without the game, in
   under 2 seconds. Prints when a lucky, typical and unlucky player reaches the first purchase, the first
   perk, each growth and each giant, and the longest wait between purchases.
   - A trip takes tank / rate seconds plus 6 seconds of driving, less with engine levels. It earns tank x
     value
   - The player buys the cheapest thing that's for sale after each trip. Growing doubles the value of food
   - Perks: about 1.2 times rate, tank or money each, once in a while 1.6 times. Random, so runs differ
   - Warns if: the first purchase takes over 20 seconds, the first giant over 6 minutes, the longest wait is
     over 5 minutes, or the whole game is outside 1.5 to 4 hours. Real people are slower than this player
   - Reads the prices from src/content/upgrades.ts once it has them. Node can read .ts files with plain data

## Watch out for
- Follow prompts/briefs/asset-budget.md. Preserve the last passing artifact. Exclude credentials,
  unrelated user files and working Blender scenes from automated snapshots. Never overwrite unrelated
  files during restore. Exercise Git tests only in a disposable repository with permission in practice.
- Include starter sales and final giant payouts in pacing. Flag any nonfinite price or balance.
- Other builders work in this folder. Until you report, never build, commit or tag in it. Try your tools on a
  tiny throwaway page and a throwaway git repository in the temp folder. Paths relative to the current folder
  make that easy.
- check, shots, pack and snapshot all write to dist/. Only the lead runs them later.
- This is Windows. No bash-only commands inside package.json.
- Mute the sound in the test browser, and always close it, also after an error.

## Done when
- [ ] check finds each of these on a throwaway page: a crash on a key press, a blank screen, something loaded
      from the internet, a canvas that doesn't resize, a save that's lost, and a crash from a damaged save
- [ ] check says OK for a healthy page, twice in a row
- [ ] snapshot, a bad change, then back: the old files are there again, and the bad change can still be
      reached
- [ ] pack refuses a broken page, and --force overrides it
- [ ] The finished file contains nothing from tools/
- [ ] pacing with the prices from the SPEC: first giant at about 5 minutes, the end at about 1.9 hours
