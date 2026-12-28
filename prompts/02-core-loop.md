Build only the core loop: drive, suck up small objects in a cone, fill the tank, drive onto the
base to sell. One flat area, one kind of food, simple shapes, chase camera, cash and tank on screen.
Turning must work at a crawl and at top speed. No physics library. Use InstancedMesh for objects.
Keep game rules out of the drawing code. Objects, names and numbers go in src/content/.
Start with index.html, src/main.ts, src/tuning.json and src/tuning.ts, in the shapes AGENTS.md gives;
the slider panel in tools/ adds itself. Put driving, turning, suction and camera numbers in tuning.json.
Cap the time step so switching tabs can't cause a giant jump, and set window.__renderer for the check tool.
Do this one yourself, without subagents. Also write src/events.ts and set up the files listed in
AGENTS.md, so three subagents can each add a feature next without touching each other's files.
Done when: I can fill the tank and sell within 20 seconds, and the build has no errors.
