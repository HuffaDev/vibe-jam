# Machine and visual feedback

The Wave 1 lead owns src/machine.ts and src/fx.ts. Route sound events to the existing audio module.
Use the Blender artist's GLB when available. Map named parts to upgrade levels and retain the same
attachment points in the primitive version. The minimum is a working vehicle with obvious changes at
levels 1, 2, 4 and 8. Keep the silhouette legible from the driving camera.

## The machine
1. A base machine with a clear outline: nozzle in front, tank on its back, engine at the rear, wheels, and
   something tall that moves. The key element is part of it if the theme plan says so.
2. Each part looks different at every level from 0 to 8:
   - Nozzle: wider, longer, then extra mouths
   - Tank: bigger, bulging, then patched together with more tanks. It fills up visibly with what you eat
   - Engine: more pipes, more smoke, then flames
   - Buyer: more and more absurd signs of wealth
   - Every second level is a big change in shape, not only in size
3. It's alive: leans into turns, wheels turn and steer, squashes when bumping, shakes when the tank is full,
   the nozzle twitches at each bite, and it idles gently when standing still.
4. A new part pops in with a small overshoot. The whole machine stays under 25 draw calls: merge what never
   moves.

## Effects
burst, shake and popText from SPEC section 8. Eating: a few crumbs in the food's color. Selling: coins fly to
the money counter. Growing: a ring of dust and one second of shaking. Money texts merge when there are many,
so the screen never fills up.

## Done when
- [ ] From the driving camera, you can tell levels 0, 2, 4, 6 and 8 of each part apart
- [ ] The first Nozzle purchase is obvious without looking at the shop
- [ ] At most 300 particles, and no slowdown when everything happens at once
- [ ] Swapping the visual model preserves collision, suction direction and all earned upgrades.
- [ ] The giant finale pauses for a beat before its final gulp. Loading a save stays silent.
