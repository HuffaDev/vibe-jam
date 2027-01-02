# Brief: growth and food

Goal: growing is the best moment in the game. What blocked you a second ago is now lunch.
Files: src/game.ts, src/player.ts, src/world.ts, src/models.ts, src/models/, src/content/foods.ts,
src/content/areas.ts. SPEC sections 4, 5, 6, 8, 11 and 12 apply.

**Minimum version:** steps 1 to 6, with basic shapes and a giant of 20 pieces in 3 stages.

## Build in this order
1. **All stats** through game.stat(), with the effects from SPEC section 6. Upgrades change play at once,
   without a reload.
2. **Area 1's food** from the theme plan in AGENTS.md: 5 kinds. Two of tier 0, then one each of tiers 1, 2 and
   3. Each has a real size in machine lengths, a value from the SPEC, and a one-line joke for the collection.
   Basic shapes first.
3. **Too big:** solid, bump and slide, "Too big." Things one tier too big wobble a little when bumped, as a
   promise.
4. **Growing.** When it's bought:
   - The game slows to a third for half a second, while the machine swells with a small overshoot
   - The camera pulls back over one second
   - Everything that just became edible hops once and changes from still to leaning toward you
   - Send the grew event. Sound, shaking and particles come from src/fx.ts
   - Push the player out of anything solid. Drive on without losing speed
5. **Restocking** from SPEC section 5, with the new tier appearing right away around the player.
6. **The giant of area 1.** One huge thing near the edge, visible from the base from the first second. At size
   4 it can be eaten, piece by piece, as SPEC section 5 describes. This is the best moment of the first ten
   minutes, so build it well:
   - Its pieces and stages are data in src/content/areas.ts: shape, place, turn, color, stage. A new giant is
     only a new list
   - The pieces of one stage come off faster and faster, then there's a short pause before the next stage
   - Send giantPiece for every piece, and giantEaten for the last one. Use SPEC section 6 for the total payout.
     Give each piece a stable ID shared with the Blender export. A full tank never blocks a giant.
   - Until it's gone, Grow stays locked at size 4. Wave 2 opens the next area
7. **Free models**, only after 1 to 6 work, and for at most 6 minutes. See below.

## Free models
Keep Mint files outside src/models/hero/. Count all exports under prompts/briefs/asset-budget.md.
- Find them with the Mint tool search_free_3d_models: style "low-poly", max_triangles 1500, one or two plain
  words. If the tool isn't there, keep basic shapes and say so.
- Only a "named" match that clearly shows the right thing. A wrong model is worse than a good box.
- You may download those GLB files into src/models/, and only those: from the glbUrl it returns, at most 300
  KB each, at most 6 for this area.
- Import them with ?url so they end up inside the single HTML file. Never public/, never a web address at
  runtime.
- Most files are scaled to 1.9 meters. Set the real size yourself, put the lowest point on the ground, and
  turn the front the right way.
- Merge each model into as few materials as possible, then draw copies with InstancedMesh.
- A model that fails to load falls back to its basic shape. The game never waits for models.

## What good looks like
- Before growing, the player already wants to: big things are in the way, wobbling, clearly worth more
- Food lies in small groups and lines that make you plan a route, not evenly spread like a carpet
- There's always something slightly better just a bit further away
- The biggest thing you can eat right now feels like a real bite: the machine strains for a moment

## Watch out for
- Every distance uses machine lengths. Any fixed number of meters will be wrong at size 8.
- Turning at top speed at sizes 0, 4, 8 and 16: the machine must always reach the base.
- Shadows, fog and how far the camera can see all have to grow too.
- Buying Grow twice quickly must give two clean growths, not a broken half.

## Done when
- [ ] From a fresh start, the first growth comes within about 3 minutes of normal play
- [ ] After growing, food that was solid can be eaten right away
- [ ] At every size from 0 to 16: driving, camera, suction and the base all still work
- [ ] Growing against a wall, a giant or the edge never traps the player
- [ ] The giant can't be eaten at size 3, but rattles. At size 4 it comes apart in 10 to 15 seconds
- [ ] Leaving a half-eaten giant, or reloading, keeps exactly what's left
- [ ] From far away, the whole giant looks like one thing, and takes under 10 draw calls
- [ ] There's always edible food within 10 lengths, even after 5 minutes in one spot
- [ ] The first tank still fills within 12 seconds
- [ ] Under 80 draw calls
