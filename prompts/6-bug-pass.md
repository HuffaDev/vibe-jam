Bug pass. From here on: no new features, no new art, no rewrites, no balance changes unless something is broken.
Stop at 4:35 whatever is left.

What I noticed while playing: [LIST, OR "NOTHING"]

1. Read AGENTS.md and docs/SPEC.md. Run npm run check. Snapshot if it says OK and this
   version isn't saved yet.
2. Start 3 subagents at the same time, in one message. They only read code and change nothing. Each reports at
   most 5 real bugs, worst first: file, line, how to trigger it, what the player sees, and the smallest fix.
   No style remarks, and no "could be a problem". Only what they can trace through the code.
   - A: saving, loading, erasing, old saves, broken saves, blocked storage, the fields from SPEC section 7
   - B: money, upgrades, perks, combos and helpers at level 0, at the top level and at 1 quadrillion dollars.
     Anything that does nothing, goes negative, becomes NaN, or pays twice
   - C: driving, growing, areas, giants, cards and pause. Anywhere the player can get stuck, wait forever, or
     lose control
3. While they read, fix what I noticed and what check reported.
4. Sort all bugs: first those that stop someone playing, then those seen in the first 10 minutes, then the rest.
   Fix from the top. One small edit each, then npm run check. Snapshot after every few fixes that pass. A fix that fails twice: undo it, and hide or turn
   off that feature instead.
5. Then try to break it in the real build:
   - Click another window while driving, wait 10 seconds, come back
   - Resize from tiny to full screen with the shop, cards and pause menu open
   - Press every key at once. Hold Space through a sale. Buy with the tank full
   - Reload during a growth, during cards, and right after a purchase
   - Grow while touching something big. Grow at the edge of the map
   - Play 2 minutes with no key pressed. Nothing bad may happen
   - Use giant() in each area, up to the ending, then keep playing after it
6. Look at the first 60 seconds with fresh eyes: can someone who has read nothing tell what to do?

Finish with: what you fixed, one line each. What you know is still broken. The snapshot's version.
