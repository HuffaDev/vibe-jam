# Shader polish

Use during graphics rounds when a specific screenshot shows a problem. Own only the files assigned in
that round. Coordinate changes to ground materials with the environment owner.

1. Choose one effect and state the visible improvement. For stiff cover, bend tips with a slow wind and
   local displacement near the mouth. For flat suction, draw tapered translucent wisps along the cone.
   For growth, send a short expanding ring across the ground.
2. Keep roots fixed and base motion on elapsed simulation time. Freeze during pause. Match mesh scale
   and camera distance after growth. Keep the center of the road clear and avoid high-frequency flashing.
3. Prefer a material on local geometry. Share materials and update parameters without recompiling each
   frame. Bound transparency and overdraw. Keep a plain material ready for low quality or shader failure.
4. Compare the same view before and after on both quality settings. Count all passes and check the console
   for shader compilation errors. Remove the effect if silhouettes or steering become harder to read.

## Minimum and checks

One measurable improvement within SPEC section 11 or retain the original material. Report the visual
difference, measured frame rate, draw calls and fallback result. Never change collision or suction rules.
