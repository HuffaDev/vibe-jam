# Jam-day prompts

Paste the files numbered 1 to 7, in order. Fill in anything in [BRACKETS] first, then paste the whole file.
Files in briefs/ are for the subagents. Never paste those. The ones in after-jam/ are for after Saturday.

| Time | Do this |
|---|---|
| 12:30 | Restart the computer. Close other apps. Open Claude in this folder |
| 1:00 | Key element revealed. Paste **1-reveal**. Pick an idea by 1:08 |
| 1:10 | **Screenshot Claude with the Windows clock showing**, just before the first code. Paste **2-core-loop**. A subagent builds the tools at the same time |
| 1:35 | Play for a minute. Paste **3-wave-1** with your notes |
| 2:00 | Check-in 1: post the 4 pictures Claude made |
| 2:10 | Play for a minute. Paste **4-wave-2** with your notes |
| 3:00 | Check-in 2: post 4 pictures. Paste **playtest**, and play yourself at the same time. Write notes |
| 3:15 | Curveball revealed. Paste **5-wave-3** with your notes. Pick ideas within 3 minutes |
| 4:00 | Final check-in: post 4 pictures. Paste **6-bug-pass** with your notes |
| 4:35 | Paste **7-ship** |
| 4:50 | Upload the game **and** the 1:10 screenshot. Don't wait for 5:00 |
| 5:15 | Voting, one hour |

## Writing good notes
Your notes are the most valuable thing in the prompts. Claude can test whether it works, not whether it's fun.
Say what you did, what happened, and what you wanted. Put the worst first. Three notes are plenty.

- Weak: "driving feels bad"
- Strong: "At size 3 it slides like ice after a turn. I want it to grip as soon as I let go"
- Weak: "make the shop better"
- Strong: "I bought the tank and couldn't tell that anything changed"

## While a wave runs
- Don't ask for other changes. Play the last version and collect notes.
- Watch someone else play for two minutes if you can, and say nothing. Note where they hesitate.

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
- **resume**: a session was cut off, or you start a new one. New sessions at 2:05, 3:05 and 4:05 keep Claude
  sharp
- A version feels worse than the last one? Say "go back to v003", with the number Claude gave you

## Running late
Cut in this order: fun and pacing in wave 3, requests, helper trucks, area 4, area 3, odd parts, combos. Never
cut: the key element, the curveball, growing, the first giant, saving. Two finished areas beat four broken
ones. Most voters won't get past area 2.

Out of Claude usage? "Finishing without Claude" in AGENTS.md has the three commands you need.
