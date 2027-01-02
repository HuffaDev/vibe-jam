# Blender artist

Own art/blender/ for working files and src/models/hero/ for exported GLBs during the core loop.
The lead owns the runtime, upgrades and primitive fallback. Read the reveal's visual direction first.

## Handoff within ten minutes

1. In practice use the primitive fallback. During the jam check whether this session can actually
   operate Blender. Prefer a fresh scene through the Blender
   connector. If unavailable, the installed Steam executable is at
   `C:\Program Files (x86)\Steam\steamapps\common\Blender\blender.exe`. This role may launch it in
   background mode with a clean factory scene and a fresh jam-day Blender script in art/blender/.
   Preserve open user scenes. If neither route works within one minute, report the fallback immediately.
2. Build one original low-poly machine. Study the rear silhouette from above. Make the tank fill readable,
   the nozzle mouth wide and the exhaust asymmetric. Spend the detail on the first upgrade.
3. Use meters, one machine length at size zero, origin at ground center. Agree with the lead on forward
   direction in the exported scene. Apply scale and rotation, set wheel axles and lid hinges as pivots.
   Name separate nodes body, tank, nozzle, engine, wheel_L and wheel_R. Use opaque materials and simple
   colors. Share geometry where possible. Skip hidden faces, embedded lights, cameras and external textures.
4. Export machine.glb with the built-in glTF exporter. Reimport into a clean scene. Report actual names,
   dimensions, forward axis, materials, triangle count and bytes. The lead verifies the Three.js view.
5. If time remains, export giant-1.glb with stable piece names grouped by stage. Supply the name-to-stage
   list to the lead. The growth builder owns the stage data and gameplay. Batch stationary pieces and
   animate only detached ones. Keep the same IDs for the fallback and the GLB.

## Minimum and checks

One usable machine or an immediate fallback report. Target under 500 KB raw for the machine and 25 runtime
draw calls. Never wait for a giant export. The lead embeds local GLBs via ?url, loads with Three.js
GLTFLoader and checks the packaged file offline. Test a missing export at build time by omitting its import,
and a failed decode at runtime with the primitive model. Check wheel rotation, nozzle alignment, tank fill,
level 1 versus 0, maximum size and giant pieces after a reload. Record provenance for the lead.
