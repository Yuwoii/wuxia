# The Unpainted Peak: plan

A third-person wuxia cultivation adventure that plays in a browser, on a phone or a computer.

**Premise.** The mountain is a painting, and its painter stopped before the summit. You are a porter
in the ferry village at its foot. Something at the blank peak is now rubbing out what was painted.
All names, characters and places are original.

## Vision for the first area

One region, about 500 m across, that takes 30 to 45 minutes to finish and ends in one boss.
Each breakthrough opens ground the player could already see but not reach.

| Realm | Gained at | New movement | New technique | Opens |
|---|---|---|---|---|
| 1. Dust | start | walk, sprint, dodge, jump | none | village, bamboo forest |
| 2. Cloud Step | Bamboo Shrine | leap and second leap | Crescent (ranged cut) | rooftops, the Stairs |
| 3. Still Water | Cliff Shrine | run on water | Ripple (area burst) | lake, island |
| 4. Sword Heart | Island Shrine | fly on the sword | Sword Rain | floating rocks, the peak |

**Core loop.** Fight and explore for essence, fill the realm, meditate at a shrine, survive the
lightning tribulation, use the new movement to reach the next place.

**Combat.** Three-hit combo, plunge attack, dodge with invulnerability, guard that deflects when
timed. Every enemy attack is announced by its pose and by an ink mark on the ground.

**Out of scope for now.** Multiplayer, inventory, crafting, accounts, a second region.

## Technology

| Choice | Why |
|---|---|
| Three.js, TypeScript, Vite | Runs in any modern browser with no install, and stays small |
| Own simulation, no physics engine | The world is a height grid plus columns and buildings, which is cheap and predictable |
| Simulation without any rendering code | Bots can play the game in Node far faster than real time |
| Everything procedural: meshes, animation, sound | No asset licences, small download, one consistent look |
| One HTML file as the build | Can be hosted anywhere |

## Code structure

```
src/sim/    rules only, fixed 60 Hz, no Three.js and no DOM
  math, terrain, level, world, bot
src/view/   draws the simulation and never changes it
  ink (materials and post pass), scenery, figure (characters), fx, camera
src/        main (loop), input (keyboard, mouse, touch), ui, audio, save
tools/      playtest (bots in Node), shots (screenshots in Chromium)
tests/      rules that must not break
```

The contract between the halves: the view sends an `Input` each tick, then reads `World` and the
list of `events` it produced. Sound, effects and interface react to events only.

## Milestones

Each one ends with something playable, a green build, and a push.

1. **Rough slice.** Movement, camera, sword combat against one enemy type, and the ink look together.
   *Check:* walk out of the village, beat a bandit, and screenshots read as an ink painting.
2. **Whole path.** All four realms, three shrines, tribulations, gated terrain, saves.
   *Check:* a bot finishes from a new game to the boss, and cannot reach a gated place early.
3. **Enemies and boss.** Wolf, archer, stone guardian, lake wraith, and a boss with three phases.
   *Check:* bots of different skill win and lose at sensible rates.
4. **Feel.** Animation blending, hit pauses, brush trails, music and sound, touch controls.
   *Check:* a full playthrough by phish on a phone.
5. **Polish and performance.** Quality levels, loading, tutorial prompts, balance from playtests.
   *Check:* smooth on a mid-range phone.
6. **Expand.** A second region, chosen after phish has played the first.

## Risks

| Risk | Answer |
|---|---|
| Browser performance | Instancing, one shadow map, one post pass, resolution that adapts to frame time. This cloud machine has no GPU, so real frame rates must come from phish's devices |
| Animation quality | Jointed figures with authored poses and spring blending, robes and sashes that follow through. Judged on pose sheets, not only in motion |
| Combat feel | Proved in milestone 1. Bots check fairness, but only a person can judge feel |
| Look becomes grey mush | One accent colour (vermilion) for what matters: the player, danger, shrines |
| Scope creep | Nothing from a later milestone starts until the current check passes |

## Surviving a restart

- Every working step is committed and pushed. Nothing important lives only on the cloud machine.
- `docs/STATUS.md` says what works, what is next and how to check it. It is updated with each milestone.
- Decisions by phish go into project memory.
- A new session reads PLAN, then STATUS, runs `npm ci && npm test`, and carries on.

## Work that can run in parallel

Only after milestone 2, when `World`, `Input` and the event list are stable:

| Thread | Owns | Reads only |
|---|---|---|
| Sound and music | `src/audio.ts` | `src/sim/world.ts` events |
| Characters and animation | `src/view/figure.ts`, `src/view/creatures.ts` | `src/sim/world.ts` |
| Balance and bots | `src/sim/bot.ts`, `src/sim/tuning.ts`, `tools/playtest.ts` | the rest of `src/sim` |

World, level, scenery, camera and interface stay in the main thread.
