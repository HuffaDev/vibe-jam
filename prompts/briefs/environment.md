# Environment artist

In Wave 1 own src/ground.ts and src/quality.ts. Follow graphics.md sections 1 and 2 and SPEC sections 5,
10 and 11. Read the area palette from AGENTS.md. Send the lead the inputs required for each frame.

1. Frame the first route with clustered edible objects, a clear pad and a giant above the horizon.
   Leave the route placement to the world owner. Use warm directional light, cool fill and pale distance fog.
2. Use two or three progressively lighter skyline layers and drifting shaded clouds. Keep the sun direction
   consistent with contact shadows. Leave the giant visible when viewed from the base.
3. Draw low cover as nearby reusable instances. Stamp the swept path between successive mouth positions
   into a small area mask so boosts leave continuous tracks. Reset it on area changes. Keep the track
   visible at low quality. Cover affects neither money nor collision.
4. Implement automatic quality after initial warm-up. Ignore hidden tabs and loading stalls when measuring.
   Respect manual overrides. Reduce pixel density, shadows and decoration first. Preserve food, giant pieces
   and the player's steering. Give the UI owner the quality choices and the lead the area data requirements.

## Minimum and checks

Keep the light, readable horizon and a simple trail. At sizes 0, 8 and 16, inspect the first route, a tight
turn, boost, growth and the base in low and high quality. Check trail gaps, hidden food, flicker and object
counts after repeated area changes. Keep cover within four draw calls and the SPEC triangle budget.
