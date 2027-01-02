# Asset budget and release check

The lead owns the budget. Each specialist reports accepted files, origin, rights, size and fallback.
Keep the list in the jam-day handoff. Record authors, licenses and any required notices for later release.
Keep working scenes, rejected takes, local credentials and source maps outside the submission.

## Targets for the packed HTML

| Contribution | Target in decimal MB |
|---|---:|
| Code and engine | 2 |
| Models including embedded textures | 7 |
| Audio | 4 |
| Separate textures | 2 |
| Fonts and interface | 1 |
| Headroom | 4 |

Treat 20 MB as provisional until Brian confirms the channel limit. Adjust targets down if needed.
Count embedded data once. Base64 adds about a third to raw binary size. Measure actual HTML bytes after
each batch and compare against the previous build. The final file size decides whether it fits.

## If space gets tight

Remove duplicate exports and unused clips, then trim ambience and secondary voices. Reduce distant
textures, simplify scenery and substitute procedural food. Protect the vehicle silhouette and first
giant. Use the sound fallbacks if rights, decoding or size remain uncertain.

## Minimum and checks

Open the exact candidate offline from disk in a fresh browser profile. Verify the GLB, first sound after
input, mute, save and reload. Reject external requests, missing sidecars, exposed secrets and broken
assets. Report the measured bytes and remaining headroom. Keep the last passing single file available.
A forced copy cannot cure an oversized or broken submission.
