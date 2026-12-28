# Research

Checked 28 December 2026.

## Pacing
- Standard shape: costs grow exponentially while income grows more slowly, and multipliers
  arrive in bumps so players catch up. AdVenture Capitalist's lemonade stand raises its cost
  by 7% per level. (gamedeveloper.com, The Math of Idle Games, Part I)
- A worked example uses +10% output against +15% cost per level. (ericguan.substack.com, Idle Game Design Principles)
- Nodebuster is the closest model for this game: active, no waiting, about 3 to 5 hours.
  Reviews like the pacing; the common complaint is repetition. (vaporlens.app summary)
- What this means here: hours must come from new things to eat and do, not from higher prices.

## Perk choices
- Good choices are different, balanced, clear and few. If one is strictly better there is no
  choice. (gamedeveloper.com, Upgrades, Equipment and Skill Trees)
- Combinations feel best when ordinary picks turn into something unexpectedly strong.

## Three.js
- Draw calls are the usual bottleneck. InstancedMesh draws every copy of an object in one call.
  A forum rule of thumb is under 100 draw calls and 100,000 vertices.
- Browser drift games do well with a small custom car model and no physics engine (DRIFTIT, three.js forum).

## Building with Claude
- Hugging Face built a simple incremental game three ways with Claude Code: Roblox, Unity and
  web. The AI was far better at the web version. (huggingface.co/blog/vibegame)
- Simon Willison got a big improvement from simply asking for "a LOT more fun" after a working
  version existed. (simonwillison.net, 28 Oct 2026)
- Keep game rules separate from drawing so the agent can work on one without reading the other.

## From a throwaway test (Claude's workspace, not in this folder)
A bot played a rough version of the idea. Useful warnings, not final numbers:
- Stacking multipliers explode. With shop costs growing 50 to 75% per level, money reached 1e124.
  Costs growing 90 to 110% per level (helpers 200%) were much steadier.
- A fixed perk price meant a perk every 30 seconds. The price must rise faster than linearly.
- A tank of 14 took about 40 seconds to fill at the start. A tank of 8 and cheaper first
  upgrades brought the first purchase to about 15 to 25 seconds.
- If speed scales up with size, the machine can no longer turn tightly enough to reach the base.
- Lucky perks change total playtime a lot, so test pacing over several runs.
- Not solved: the bot sometimes got stuck. Cause unknown; could be the bot or a real trap.
- The whole game fit in a 0.6 MB HTML file.

## Not researched yet
- Whether the submissions channel has its own size limit (Discord's free limit is reported as 20 MB)
- What past winners of this particular jam looked like
