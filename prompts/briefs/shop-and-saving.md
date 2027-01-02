# Brief: shop, HUD and saving

Goal: buying feels great and takes one key press. Nothing is ever lost.
Files: src/ui.ts, src/save.ts, src/content/upgrades.ts. SPEC sections 3, 6, 7 and 10 apply.

**Minimum version:** steps 1, 2, 5 and 6, with a plain-looking shop.

## Build in this order
1. **Upgrade data** in src/content/upgrades.ts: every row of the table in SPEC section 6, with the finished
   price of each level and the size it unlocks at. Names and descriptions fit the theme. Leave out Helper and
   Odd part until wave 2, but make adding a row enough to add an upgrade. Use the field names from SPEC
   section 8.
2. **Shop panel.** Slides in on the right while the machine is on the base, slides out when it leaves. The
   game keeps running. One row per upgrade: number key, name, level, what the next level does in plain words
   ("Eats 30% faster"), and the price.
   - Can buy: bright. Too expensive: dim, with a thin bar showing how close you are. Needs a bigger size:
     "Grow first". Grow itself at size 4, 8 or 12: "Eat the giant first". Finished: "Done", and moved to the
     bottom without changing the number keys of the others.
   - It's a page of the machine's manual, as SPEC section 10 describes: one plain, printed line per upgrade
     that can be read at a glance while driving, and margin notes around it that change with the level.
   - Grow is always the top row, larger, in its own color, and always key 1.
   - Holding a key buys once, not over and over. Clicking works too.
3. **Reasons to come back.** The cheapest thing you can't afford yet shows how far away it is, also in the HUD
   while driving: one small line, like "Bigger tank: $40 to go". That line is what keeps people playing.
4. **Buying feedback:** the row pops, the money counts down quickly, and the price of the next level appears.
5. **HUD** from SPEC section 10. Money counts up smoothly but is never more than half a second behind. The
   tank bar turns a warning color when full. Leave room for the perk meter.
6. **Saving** in src/save.ts, everything in SPEC section 7.
7. **Pause menu** on Esc: continue, sound on or off, quality, erase save with two separate confirmations.
8. **Save code** from SPEC section 7, in the pause menu, below everything else.
9. **toast(text)**: small, bottom middle, 2 seconds, at most 3 on screen, no repeats of the same text in a
   row.

## Watch out for
- Reserve key 1 for Grow and key 2 for Nozzle. Show the giant lock only while its giant remains.
- Persist the starter count and giant reward state from SPEC section 6, including in exported saves.
- At maximum size show Grow as complete. Never access a missing price.
- The shop panel must not cover the machine or the arrow. On narrow windows it goes along the bottom.
- Saving happens while the page closes, so it must be instant. Don't wait for anything.
- After erasing, make sure closing the page doesn't save the old game again.
- A price and the money can be equal. That's enough to buy.

## Done when
- [ ] The first purchase takes one key press, within 20 seconds of a fresh start
- [ ] Every row shows the right state for: no money, enough money, too small, finished
- [ ] Prices match SPEC section 6 at sizes 0, 1, 4 and 15
- [ ] Reloading gives back exactly the same money, levels, size and tank
- [ ] A save code copied, the game erased, the code pasted: everything is back. A cut-off or edited code is
      refused with a calm line, and changes nothing
- [ ] Typing in the save code box never drives, buys or mutes
- [ ] Loading an empty save, a broken one, one with missing fields, and one with text instead of numbers never
      crashes
- [ ] Everything can be read at 600x900 and at 1920x1080
- [ ] Space never presses a button by accident
- [ ] Someone new understands every row without help: what it does, what it costs, why it's locked
