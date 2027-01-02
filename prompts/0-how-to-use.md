# Jam-day prompts

Paste the files numbered 1 to 8, in order. Fill in anything in [BRACKETS] first, then paste the whole file.
Files in briefs/ are for the subagents. Never paste those. The ones in after-jam/ are for after Saturday.

| Time | Do this |
|---|---|
| 12:30 | Restart the computer. Close other apps. Open Claude in this folder |
| 1:00 | Key element revealed. Paste **1-reveal**. Pick an idea by 1:08 |
| 1:10 | **Screenshot Claude with the Windows clock showing**, just before the first code. Paste **2-core-loop**. Tools, Blender and audio start alongside gameplay |
| about 1:25 | Core loop done. Play for a minute. Paste **3-wave-1** with your notes |
| about 1:45 | Wave 1 done. Play for a minute. Paste **4-wave-2** with your notes |
| 2:00 | Check-in 1: post the newest 4 pictures |
| about 2:05 | Wave 2 done. Start a new session and paste **5-polish**. Claude now works in rounds by itself until 3:10 |
| 2:05 to 3:10 | Play every new version and send notes anytime. This hour decides how good the game gets |
| 3:00 | Check-in 2: post the 4 pictures Claude gives you |
| 3:15 | Curveball revealed. Start a new session and paste **6-curveball**. Pick an idea within 3 minutes. Claude polishes until 3:57 |
| 4:00 | Final check-in: post 4 pictures. Start a new session and paste **7-bug-pass** with your notes |
| 4:35 | Paste **8-ship** |
| 4:50 | Upload the game **and** the 1:10 screenshot. Don't wait for 5:00 |
| 5:15 | Voting, one hour |

**These times are guesses until you've done a practice run.** Ahead of them? Go straight on, never wait for
the clock: all the time you gain goes into polish rounds. Only the curveball can't start before 3:15.

## Before the first build

At reveal, tell the lead how many ElevenLabs credits it may spend. A blank allowance means synthesis only.
Check which connectors the session exposes. Start the game with fallbacks if either is missing.
Take the timestamp screenshot before any setup, code or asset work. Save it separately for submission.

## Writing good notes
Your notes are the most valuable thing in the prompts. Claude can test whether it works, not whether it's fun.
Say what you did, what happened, and what you wanted. Put the worst first. Three notes are plenty.

- Weak: "driving feels bad"
- Strong: "At size 3 it slides like ice after a turn. I want it to grip as soon as I let go"
- Weak: "make the shop better"
- Strong: "I bought the tank and couldn't tell that anything changed"

## While a wave runs
- Don't ask for other changes. Play the last version and collect notes. In polish rounds, send them right
  away.
- Watch someone else play for two minutes if you can, and say nothing. Note where they hesitate.

## Watch your Claude usage
Polish rounds with subagents use a lot. Look at your usage at 2:30 and at 3:00. Less than 40% left before the
curveball? Tell Claude to stop the rounds. The curveball, the bug pass and shipping have to fit in what's
left.

## Before Saturday
Do a practice run. It's the only way to find out what's wrong with these prompts while there's still time to
fix it.
1. Copy this folder, without its git history, to vibe-jam-practice next to it. In a terminal here:
   `robocopy . ..\vibe-jam-practice /E /XD .git`
2. Open Claude in that new folder and paste **practice**
3. Afterwards, come back to this folder and paste **practice-review**

## Extra prompts
- **practice** and **practice-review**: see above
- **playtest**: Claude plays like a stranger and tells you where it gets dull or confusing
- **stuck**: something is broken
- **resume**: a session was cut off
- A version feels worse than the last one? Say "go back to v003", with the number Claude gave you

## Running late
Cut in this order: requests, helper trucks, area 4, area 3, odd parts, combos. Never cut: the key element, the
curveball, growing, the first giant, saving, and at least three polish rounds. A small game that feels great
beats a big one that feels rough. Two finished areas beat four broken ones. Most voters won't get past area 2.

Out of Claude usage? "Finishing without Claude" in AGENTS.md has the three commands you need.
