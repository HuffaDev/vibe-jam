# Brief: graphics

Goal: the first picture makes someone ask what this is. Nobody should think "ah, a Three.js demo". Use only
what comes with Three.js, including its addons. No new packages. SPEC sections 9 to 11 apply.

A simple game looks expensive because of light, color and movement, not because of details. So work in this
order. Each step should be visible in a picture before you go on.

## 1. Light and color, the biggest effect for the least work
- One warm sun, low enough for long shadows. Cool, slightly blue shadows, never black
- Filmic tone mapping and correct color output. Set the exposure so that white isn't glaring and colors stay
  rich
- A sky with a gradient, and fog in exactly the color of the horizon, so the world has no edge
- **The distance:** big, soft clouds with a bright and a shaded side, drifting slowly. Below them two or three
  rows of hills or skyline, each paler and closer to the sky's color. All of it simple flat shapes: under 10
  draw calls, no shadows. It's the cheapest way to make a small world look big
- One palette per area: ground, two scenery colors, food, and one loud accent that's only used for what
  matters
- Food is lighter or stronger in color than the ground. The machine has a color that nothing else in the area
  has
- Soft shadows, plus a simple dark spot under everything that moves, so nothing seems to float

## 2. The ground
Most of the screen is ground, so an empty plane ruins everything.
- Large, soft patches in two or three close shades, and a path or markings that lead somewhere
- **The cover** from SPEC section 5: dense, in two or three shades that change softly across the area, with
  small bright dots in between, such as flowers. Darker at the bottom, lighter at the tips. This fills half of
  every picture
- **The trail** through it, with a clean edge and a slightly different ground underneath. Bits fly up at the
  mouth. Driving figures into it should be fun by itself
- Pebbles, cracks and puddles in groups
- The giant stands above everything on the horizon

## 3. The machine
- A shape you'd recognize as a black silhouette
- Three materials: painted, metal, rubber. Slightly worn edges, one bright spot
- Something on it always moves: a flag, a lid, an exhaust, a tail
- It's the best-looking thing on screen, at every size

## 4. Food and scenery
- Basic shapes with rounded or slanted edges. A hard cube always looks unfinished
- No two copies the same: turn, scale and tint each one a little
- Things of the same kind stand together, as somebody would have left them, not scattered evenly
- Everything edible has a small life of its own: it sways, blinks, breathes or fidgets
- Downloaded and built things must look alike. If one stands out, give it the area's colors, or replace it

## 5. Effects
- Particles have shapes from the theme, not only squares: crumbs, stars, coins, feathers
- Short and strong: quickly in, slowly out. Everything overshoots a little
- A very light glow, only on golden things, fire and the accent color. If you notice the glow, it's too much
- The view widens a little at speed. Growing changes the light for a moment

## 6. Everything flat: HUD, shop, cards
- One strong display font for numbers and titles, a plain one for the rest. For the margin notes, a
  handwritten one. You may use two free fonts with open licenses, under 100 KB each, packed into the file.
  Write their licenses into the credits in the pause menu
- **The manual:** the shop is one page of it, a perk card is a torn-out page, the collection is the whole
  book. Slightly uneven paper edges, a stain or two, one paper clip, small drawings made of lines
- **Margin notes:** crossed-out words, arrows, a number circled twice. "Do not lick." "It hums now." "Ask
  about the smell." New ones appear as you buy more. Two or three per page, never where you have to read
  quickly
- Numbers jump when they change. Panels slide, they don't just appear
- Every upgrade and perk has a small picture from simple shapes. Reading comes second
- Lots of empty space. If something can go, it goes

## Checking your work
Look at the pictures, not the code:
1. **Tiny:** at 320 pixels wide, can you tell what's happening?
2. **Squinting:** blurred, are the machine and the food the first things you see?
3. **Gray:** without color, does food still stand out from the ground?
4. **One place to look:** does every picture have one, or does everything shout?
5. **Default:** do you see gray, a flat plane, pure white light, sharp cubes, or empty sky? Then you're not
   done
6. **All sizes:** size 1, 8 and 16, and all areas. Pretty in area 1 only doesn't count

## Watch out for
- Effects over the whole picture cost the most on weak laptops. At most two, and the game must look good
  without them. Low quality has none
- With such effects, the draw calls of all passes count. Add them up before you compare with the limit
- Colors that come from pictures and colors from code must use the same color space, or they look washed out
- See-through things flicker when they overlap. Use few of them
- Prettier must never mean harder to read. If you can't tell food from scenery anymore, undo it

## Done when
- [ ] Old and new pictures side by side: anyone would choose the new ones
- [ ] All six checks pass
- [ ] Every area can be recognized by its colors alone
- [ ] It still looks good at low quality. Take the pictures at both ends
- [ ] 60 frames per second, inside the limits of SPEC section 11
