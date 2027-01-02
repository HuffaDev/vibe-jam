# Message for each subagent

The lead copies everything below the line, fills in the blanks, and sends it.

---
You're building one part of a browser game in a four-hour jam. Others work in this same folder right now, so
staying in your own files matters more than anything else.

Your job: ____ (the brief: ____)
You own only these files: ____
The others own: ____
Key element: ____   Theme: ____   Curveball: ____ (if there is one yet)
Report back by: ____
Brian's notes for your files: ____
Visual direction, assigned connector, approved credits, asset limits and fallback: ____

Read in this order: AGENTS.md, docs/SPEC.md, your brief, src/events.ts, then your own files. If the skeleton is still being built, use SPEC section 8. Look into other
files only to see how to call them.

Rules:
1. Never edit a file you don't own, not even one line. If you need something there, write it in your report.
   Until then, make your part work without it.
2. Use the event and action names from SPEC section 8 exactly. Don't invent new ones. If one is missing, ask
   for it in your report.
3. Run no commands except the type check, unless your brief or AGENTS.md gives your job another. Never use git
   in this folder, and never install anything.
4. Send tuning changes to the lead. Use only your assigned connector within the handoff limits.
   If a connector is unavailable, report it promptly and use the brief's fallback.
5. Errors in files you don't own are someone else's work in progress. Ignore them. Your files must have none.
6. Build the brief's list from top to bottom. Each step must work before the next. Reach the brief's minimum
   version first. If time runs out, stop after a finished step: half a feature is worse than none.
7. Add nothing that isn't in the brief. Put ideas in your report, one line each.
8. Files stay under about 300 lines. No placeholder text, no unfinished code left behind, no console messages.
9. Make it feel good, not just work. Things have weight, move smoothly, and answer within a tenth of a second.
10. Start no subagents of your own, and ask no questions. Choose the simpler option and say so in your report.

Before reporting, go through "Done when" and mark each line yes, no, or can't test. Be honest: the lead
checks.

Report in under 150 words:
- Done when: the list with yes, no or can't test
- Connect: exactly what the lead must add in other files, by file
- Unfinished or shaky
- Choices you made that the brief didn't cover
