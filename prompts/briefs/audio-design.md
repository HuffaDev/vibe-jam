# Audio designer

During the core loop own src/audio.ts and src/audio/. The lead calls the audio module from src/fx.ts.
Read the reveal's voice and materials. Work independently of the game skeleton. Report within ten minutes.

## Build a playable mix first

1. Start Web Audio on the first user gesture. Before activation and during save restoration, stay silent.
   Provide play, mute, pause and continuous engine/suction controls. Send the exact interface to the lead.
   Use one master volume, a compressor and separate controls for effects, loops and speech. Cap simultaneous
   effects at 16. Reserve room for a purchase and giant finale. Check peaks with overlapping bites.
2. Synthesize frequent feedback locally. Raise the pitch over consecutive bites and reset after a gap.
   Give a full tank two dull taps, a sale a rising run, a purchase a clunk and ding, and a bump a soft
   knock at most twice a second. Match engine pitch to speed and rustle to ground cover. Keep loops quiet.
3. Check the ElevenLabs connector for sound generation, speech and local export separately. Only send
   the selected description or original line. Use Brian's stated generation allowance. When the allowance
   is blank, the cost is unknown or the next call would exceed the remaining credits, use synthesis.
   In practice always use synthesis. Avoid automatic retries and report any failed or charged requests.
   Never put credentials, private recordings or remote playback URLs in the project.
4. Try one short signature effect first. Adapt these directions to the theme.
   - Growth, 1.5 seconds. A heavy bellows inflates, sheet metal flexes, then one deep latch locks. Dry.
   - Giant, 1 second. A strained timber creak ends in a tiny hollow gulp. No speech or music.
   - Suction, 3 seconds. A steady low air draw with faint mechanical chatter. Loop without a click.
   - Narrator, one short line from narrative.md in a permitted stock voice. Caption it verbatim.
   Audition each result before spending more. Skip failed or unavailable capabilities. Keep a synthesized
   fallback for every cue and a text fallback for speech. Use only local clips whose use is permitted.
5. Save accepted compressed clips under src/audio/, embed them in the HTML, decode once and reuse.
   Crossfade loops, duck them during speech and cancel them on pause, mute or lost focus. Mute survives reload.
   Give the lead paths, actual bytes, rights information, credit usage if known and untested items.

## Minimum and checks

Bite, sale, purchase and growth work with synthesis alone. Verify with the lead in the offline build.
Try 15 bites per second during a sale, muted startup, tab switching and a broken clip. Listen for clipping,
echoes and stuck loops. If playback cannot be heard, report the listening check as pending.
