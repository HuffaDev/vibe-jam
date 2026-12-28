Expected: [WHAT SHOULD HAPPEN]
Actual: [WHAT HAPPENS INSTEAD]
Steps: [WHAT I DID, AND MY SIZE, AREA AND PERKS IF I KNOW THEM]
Since: [WHEN IT LAST WORKED, OR "ALWAYS"]

If a line still has brackets, work with what's there. Don't ask me unless you can't reproduce it.

1. Reproduce it first, with window.__debug, the browser, or npm run check. If you can't, tell me what you tried and
   ask one question.
2. Find the cause and tell me in one sentence, with file and line. Change nothing until you know it.
3. Make the smallest fix that solves the cause, not the symptom. Don't clean up nearby code.
4. Reproduce the steps again, then run npm run check. Tell me both results.

If the first fix doesn't work, undo it completely before trying a second. If the second fails too, stop. Give me two
choices: turn the feature off, or go back to the last snapshot, and what each one loses. Going back also makes a
commit, so wait for my yes.

Don't spend more than 8 minutes on this. After 4:00, turning a feature off is usually the right answer.
