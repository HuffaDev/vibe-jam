Bug pass. From here on: no new features, no new art, no rewrites, and no balance changes unless something is
broken. Stop at 4:35, whatever is left, but don't stop earlier.

What I noticed while playing: [YOUR NOTES, OR "NOTHING"]

1. Do the start routine in AGENTS.md.
2. Start 3 subagents at the same time, in one message. They only read code and change nothing. Each reports at
   most 5 real bugs, worst first: file, line, how to trigger it, what the player sees, and the smallest fix.
   No remarks about style, and no "could be a problem": only what they can follow through the code.
   - A: saving, loading, erasing, old saves, broken saves, blocked storage, and every field in SPEC section 7
   - B: money, upgrades, perks, combos and helpers, at level 0, at the top level, and with 1 quadrillion
     dollars. Anything that does nothing, goes negative, stops being a number, or pays twice
   - C: driving, growing, areas, giants, cards and pause. Anywhere the player can get stuck, wait forever, or
     lose control
3. While they read, fix what I noticed.
4. Sort all bugs: first what stops someone playing, then what shows in the first 10 minutes, then the rest.
   Fix from the top, one small edit each, and test after every one. Save a version after every few fixes that
   hold. If a fix fails twice, undo it and turn that feature off instead.
5. Then try to break the finished game:
   - Click another window while driving, wait 10 seconds, come back
   - Resize from tiny to full screen with the shop, the cards and the pause menu open
   - Press every key at once. Hold Space through a sale. Buy with a full tank
   - Reload during a growth, with cards open, and right after a purchase
   - Grow while touching something big. Grow at the edge of the map
   - Touch nothing for 2 minutes. Nothing bad may happen
   - Leave each giant half eaten, reload, and finish it. Do it with a full tank, too
   - Sell 3 starter items, reload, then sell 5. Verify $8 total, including with discoveries and combos.
   - Check the final giant and a final request with no next price. Reload and confirm no duplicate reward.
   - Test a failed model or clip decode, focus loss during suction, muted reload and offline playback.
   - Switch between all quality levels while driving
   - Eat each giant, reach the ending, and keep playing after it
6. Look at the first 60 seconds with fresh eyes. Can someone who has read nothing tell what to do? Is every
   text spelled right? Does anything look like a placeholder?

7. Still time before 4:35? Start again at step 2 with new subagents that look at other parts: the shop and
   cards, areas 3 and 4, small and large windows, a late-game save, a game loaded from every version saved
   today. Go on until a whole hunt finds nothing that a player would notice. Then use what's left on wrong
   spelling, unclear texts, and uneven volume.

Finish with: what you fixed, one line each. What you know is still broken. The version.
