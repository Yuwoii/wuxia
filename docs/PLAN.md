# The Unpainted Peak: plan

*The order of work has moved to [ROADMAP.md](ROADMAP.md). This page keeps the first plan and the design of each region and move.*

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

**Core loop.** Fight for insight (essence only quickens it), ripen the realm, meditate at a shrine, survive the
lightning tribulation, use the new movement to reach the next place.

**Combat.** Three-hit combo, plunge attack, dodge with invulnerability, guard that deflects when
timed. Every enemy attack is announced by its pose and by an ink mark on the ground.

**Out of scope for now.** Multiplayer, inventory, crafting, accounts.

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
6. **Expand.** A second region, the Far Bank, described below. The land comes first, because nothing about
   how combat feels can overturn it. Its enemies, techniques and boss wait until phish has played the first.
   *Check:* the first region plays exactly as before, and the second can be walked from end to end.

## The second region: the Far Bank

*Proposed by Claude, and kept by phish as the second area on 2026-12-23.*

**Premise.** When the abbot falls, the far bank of the river is back, and it belongs to another scroll.
It is evening there, and it is autumn. The people of Lantern Gorge light ten thousand lamps every night, because
whatever stands in lamplight cannot be rubbed out. Each night a few more lamps fail to catch.

**Why it feels different.** The valley is wide, pale and green, and is climbed towards one white peak. The gorge is
deep, narrow and dusky, red with maples and lit by lamps, and is crossed from side to side over bridges.

**Flight is not a shortcut.** A freezing wind blows until the boss falls: no sword flies in it, and ink freezes on the brush.

| Realm | Gained at | New movement | New technique | Opens |
|---|---|---|---|---|
| 5. Echo Step | Lantern Shrine, under three beacons | a step through to a lamp in sight | to be decided | the rocks up to the Bell Beacon |
| 6. Open Hand | Bell Shrine, under four | paint a bridge of ink that lasts a few seconds | to be decided | the gaps before the Unlit Tower |

**The way through.** Ferry landing, Lantern Town on the north quay, rice terraces, high bridges, the bell cliff
on the south side, and the Unlit Tower, where the last region's boss is the lamplighter who stopped.

**Order of work**

1. The game can hold more than one region. The first one must play tick for tick as before.
2. Land, river, town, terraces, bridges and light, with people but no enemies. 
3. Beacons and sky that is painted back. Then the two realms.
   Done: lamps in `LAMPS`, painted bridges in `World.painted`, and tests that nobody gets up without them.
4. Enemies and boss. Done with first-guess numbers: snuffer, moth, husk and the Last Lamplighter. phish left the choice of
   enemies to Claude on 2026-12-23. Balance still waits for a person's hands.

## The third region: the Inkstone

*phish chose it on 2026-12-23. It is playable from the boat to the end of its boss.*

**Premise.** The gorge's river comes down from a black lake in the mountains: the painter's inkstone, where every line in
the scroll was wet once. The last stick of ink stands in the middle of it. The painter left long ago, but a light still
burns in the studio, and somebody is grinding ink.

**How it follows.** The abbot rubbed out, the lamplighter stopped. The third one copies. He has traced every stroke the
painter made and has never drawn one of his own, and what fades below is what he copied until it wore through.

**Why it feels different.** A winter night with a full moon, blue and white with a black lake. The valley is climbed and the
gorge is crossed. This one is a bowl: climbed slowly on one side and then slid down, very fast.

**Flight is not a shortcut.** The wind above the snow throws a sword down, so it only skims a few metres over the ground.
It cannot cross a crack or climb a wall. When the boss falls the storm ends, and the whole region can be flown over.

| Realm | Gained at | New movement | New technique | Opens |
|---|---|---|---|---|
| 7. Wild Goose | Shoulder Shrine | ride the sword downhill, gather speed and leap from it | ramming at speed | the crack before the studio |
| 8. First Line | Studio Shrine | ink the lines the painter only sketched, with the Paint button | none | the sketched stairs up the ink stick |

**Enemies**

| Enemy | Idea |
|---|---|
| Draft | A swordsman of outlines. A blade passes through him, except while he strikes |
| Blot | Rises from the lake, and splits in two when cut. A burst washes both away |
| Seal bearer | Slow and huge, stamps square red marks that stay hot for a while |
| The Copyist (boss) | Fights with the player's own moves: first the valley's, then the gorge's. In the last phase he draws a stroke of his own for the first time |

**The way through.** Landing, wayhouse, lake shore, the long slope to the Shoulder Shrine, down it and over the crack to the
painter's terrace, and up to the flat top of the ink stick, where the Copyist waits.

**Order of work.** Done: land, both powers, enemies, boss, sound, the ice boat from the gorge landing. After a lost fight
the inked way up stays, so nobody climbs it twice.

## Combat and movement, second pass

phish on 2026-12-23: "i want this game to be insanely good and cool animations and mechanics and a lot of wuxia stuff and
lore and very chinese. VERY chinese."

**Aim.** A fight should look like a duel in a wuxia film and be decided by reading the other. Everything rewards
timing, and everything works with the buttons a phone already has. Names, seals and lore are in `MOVES` in `src/lore/names.ts`.

| # | Move | How | What it does |
|---|---|---|---|
| 1 | 連筆五式 Five Linked Strokes | Strike x5 | Longer combo: butterfly twist, then "the immortal points the way" |
| 2 | 墨影 Ink Shadow | Dodge at the last moment | The world slows to a crawl for a breath, an ink double is left behind, and the next Strike flashes behind the attacker |
| 3 | 魚躍龍門 Carp Leaps the Dragon Gate | Hold Strike | Throws a light enemy into the air and rises after it. Three cuts up there, then the plunge |
| 4 | 絕筆 Last Stroke | Strike a foe on its knees | A finisher: camera swings in, one cut through, a brush character over the picture |
| 5 | 劍意 Sword Intent | Filled by cuts, deflections and Ink Shadows | A full gauge lets loose one great art. Every realm of the boss line teaches its own |
| 6 | 千鋒一筆 A Thousand Tips, One Stroke | Intent full, both Guard and Strike, or its own button | The sky darkens, swords are painted in a ring overhead and come down as one stroke |
| 7 | 蜻蜓點水 Dragonfly Touches the Water | Jump onto an enemy's head | A springboard: no harm to it, a fresh leap for you, and it staggers |
| 8 | 飛簷走壁 Flying Eaves, Walking Walls | Jump at a wall while sprinting | A short run along or up it, and a kick away. Never higher than a second leap already reaches, so no gate breaks |

**Rules that stay.** Gates between places are proved by the tests, so 7 and 8 must pass them. The bots must still finish
every region. Enemies stay readable: slow motion belongs to the player and is never needed to win.

**Order.** 1, 2 and 4 first, because they change every fight. Then 3, 5 and 6. Then 7 and 8. After that, hidden masters
who duel for a manual (秘笈), each teaching one variation of a move. Five are written in `src/lore/masters.ts`.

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
