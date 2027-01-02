# Brief: areas, giants and the ending

Goal: "I'm eating a WHAT now?" every time a new area opens.
Files: src/world.ts, src/models.ts, src/models/, src/content/areas.ts, src/content/foods.ts. SPEC sections 4,
5, 9, 10 and 12 apply. The theme plan in AGENTS.md has names, colors, foods and giants for all four areas.

**Minimum version:** steps 1 to 3 with the twist of area 2, and the ending after area 2.

## Build in this order
1. **Area 2, complete,** before you start on area 3. It's the last area many voters see.
2. **Opening an area.** When the giant is eaten, the hole it leaves becomes the way on. A toast names the new
   area. Driving in switches areas in under a second, behind a quick fade. You arrive on the new area's base.
3. **Going back.** Every opened area can be visited again through the same way. Old food is tiny now, and
   still pays its old price.
4. **Golden things:** at most one on the map, about every 60 to 90 seconds, close enough to notice. It
   glitters, runs away slowly, and never disappears before it's eaten. Eating it: 25 times the money, then 10
   seconds of double pay.
5. **Area 3, then area 4,** each complete before the next. Not ready in time? It stays closed and the game
   ends gracefully one area earlier.
6. **The ending.** After the last giant: one quiet moment, a calm line, then totals: things eaten, biggest
   thing, money, time played, kinds found. Then "Keep driving". The game goes on with everything you own.

## Every area needs
- 5 foods: two of its first tier, then one for each next tier, with real sizes, values and jokes. They should
  be things you'd expect in that place, and then one you wouldn't
- Its own ground color, sky, light, and 3 kinds of scenery that make the place clear in one glance
- A giant that's visible from the base the whole time, so the goal is always in sight. It comes apart in its
  own way: one is unwrapped, one collapses, one is peeled. What's hidden inside is a surprise
- Its own ground cover and its own distance, as data for src/ground.ts. List in your report what the lead must
  add there
- Its twist from SPEC section 5, in under about 80 lines. The twist belongs to the area's data, so a new area
  can reuse one
- Under 90 draw calls. Clear away the previous area completely

## Free models
Follow the "Free models" part of prompts/briefs/growth-and-food.md: up to six per area within the remaining time.
Use prompts/briefs/asset-budget.md for the shared packed model limit including Blender exports.

## Watch out for
- Sizes: area 2 begins at size 4, area 3 at 8, area 4 at 12. Everything in it is measured from there.
- Going back while huge: the old area must not break. Keep the player at a size that fits, and give it back on
  return.
- Opening an area, a perk and a sale can happen in the same second. Show them one after the other.
- Someone who saved in area 3 loads into area 3.
- Fleeing food never leaves the map or hides where you can't reach it. Charging food never pins you against a
  wall.
- Area 4's flying uses push() from the player. Say in your report what else you need there.

## Done when
- [ ] Areas 1 to 4: no errors, right colors, right food, the giant in sight
- [ ] A new player notices each twist within 10 seconds, and twisted food can be caught with a level 0 engine
- [ ] Each giant comes apart at exactly its size, with at least 4 different stages, and opens the next area
      once
- [ ] 20 switches back and forth: draw calls and memory stay the same
- [ ] Going back and returning loses nothing
- [ ] The final giant pays once using the last growth price even if later areas were cut.
- [ ] The ending appears once, and playing on works, also after a reload
- [ ] A screenshot of each area is recognizable without its name
