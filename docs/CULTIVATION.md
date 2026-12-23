# The ladder

phish on 2026-12-23: "tons of levelling and ridiculous high level ceiling like those manhuas where theres like 20 tiers and each sub
tier has 10 levels and each level has low mid high levels again so the player is caught in a addictive progress cycle but not quite actually".

**Aim.** Something is always about to happen, and every breakthrough is felt in the next fight. It should be hard to put down because it is
good, and easy to put down because nothing is lost: no paid chances, no waiting timers, no daily chores, no loss on death.

## Two axes

| | Realms 境 | Ladder 修為 |
|---|---|---|
| How many | 8, the strokes of 永 | 20 tiers × 10 levels × early, middle, late = 600 ranks |
| Gives | movement and techniques | might |
| Gained | at set places in the story | from everything the player does |
| Limits | where one can go | who one can beat |

They are kept apart so that no grinding opens a gate early, and no gate ever blocks the ladder.

## Might

Every tier is **ten times** as strong as the one before. Of that, a factor of 3 comes at once at the breakthrough. The rest is
spread over 29 steps: a grade gives 2.2%, a level 9%. Might starts at 100 and ends at 33 垓, a 33 with twenty zeros.

Both the player and every foe have a rank. Damage dealt is multiplied by might over the foe's might, and damage taken by the reverse.
So equals always fight the same fight, a foe one tier below falls to a cut, and a foe one tier above is a wall. All rules work with
that ratio, which keeps numbers small and exact. The huge numbers are made only for display: damage times might.

## Insight, the way up

Foes, bosses, inscriptions, lotuses, beacons and realms give insight, measured in worth of a foe of that rank. Worth grows with the root of might:
foes one tier up teach three times as much. Below the player's own rank it falls with the whole of might, so foes one tier down teach a tenth. Steps grow
dearer within a tier and are cheap again after a breakthrough, so each new tier starts with a rush.

A boss that has been beaten at its depth pays about two common foes. The first win at a new depth adds an eighth of a level, once in each region.
The first version paid bosses so well that repeating one of them reached the top in one to two hours. `tests/cultivation.test.ts` now holds the prices.

`tools/pacing.ts steady 170` gives this. A steady bot that clears a region of equals earns about 340 insight a minute (200 to 530, by region), and 80 to 180 by
repeating one boss. A person walks more and dies more, so half of the bot's 340 is assumed here, to be corrected by phish's play:

| Tier | A step takes | Reached after |
|---|---|---|
| 1 | 14 to 35 seconds | the start |
| 5 | 25 seconds to 1 minute | 1 hour |
| 10, where the story ends | 40 seconds to 1.8 minutes | 3.2 hours |
| 15 | 1.2 to 3.3 minutes | 7.1 hours |
| 20 | 2.3 to 6 minutes | 14.4 hours, and the end after 16.4 |

Change `LADDER.last` to stretch or shorten the whole.

## Gates, each with a trial of its own

At the tenth level a gate closes. Insight keeps coming in, and is spent the moment the gate falls. Sitting at any shrine calls its storm (破關)
of 13 seconds. All 19 are different: a wall with one gap, a chessboard, an echo of where you were, rings that close on the middle. They are put together in
`src/sim/trials.ts` from nine shapes, with ground that stays hot and a circle that shrinks. A bolt takes 22% of health at the first gate and 45% at the last.
A bolt that is thrown back shortens the storm by 1.2 seconds. Failing costs nothing but the attempt.

Of 16 storms each, a steady bot wins 13 to 16 at every gate, and a novice between 9 and 16. Twin Dragons is the hardest.

## Vessels

Each level gives one point, 200 in all, for eight vessels of 25. Each realm opens one more vessel. A point adds a few percent, and at
10 and 25 a vessel changes how the hero fights, such as lesser Crescents beside the first. Points can be moved freely at any time, so trying a build costs nothing, only not in the middle of a fight. No vessel gives insight, because everybody would have to take it.

The great knot at 25 works only for vessels on the circuit (周天): one place from the third tier, two from the sixth, three from the 14th.

Gifts from elsewhere (`World.gifts`) add up among themselves and stop at ×1.6 for each factor, so that many small ones never multiply into a big one.

## Depth, so that there is always a worthy foe

On the way through the story foes have ranks of their own, but never above the player's, and a boss always meets the player as an equal. So
the story stays as hard as it was, and getting ahead makes the road easier.

Once a region's boss has fallen, the region can be repainted at any level up to ten above the player's. Its foes are of that level, and
its boss returns once for every rest. This gives all 20 tiers something to fight with the
three regions there are. It is not a substitute for new places, which is what the next steps are for.

Foes that belong to an early realm are brought up to the player's in health and blows, and teach more for it, so the valley stays worth a visit.

Measured with a steady bot in the Inkstone, player at Martial Saint 5: three levels below, the boss lasts 17 seconds. Equal, 30. Four above, 50. Six above
is over the edge of the next tier, and the bot dies every time.

## Twists

*This page describes the browser game as built. In Unreal a repainting is called Reclaim, its depth a layer of the White, and Splitting Ink is Splitting Mist (`tools/world.ts`).*

A repainting can also change one rule. Eight are built, in `src/sim/twists.ts`, and learned one by one from the third tier to the tenth:

| Twist | Rule |
|---|---|
| 潑墨 Splitting Ink | Every enemy you kill splits into two small ink droplets |
| 客串 Uninvited Guests | Foes from other regions |
| 落印 Burning Ground | The ground burns twice where a foe falls |
| 夜行 Night Raid | It is dark, and a foe that has not seen the hero falls to one Last Stroke |
| 一氣呵成 Single Breath | No herbs, qi does not return, kills give back both |
| 白描 Phantom Bodies | Foes can be cut only while they strike or reel |
| 天雷 Heavenly Thunder | Lightning follows every fight and strikes foes too |
| 無鋒 Blunt Blades | Blades hardly cut, but break balance |

A painting that is not among the last three teaches 25% more. Repeating one is never punished below the plain price.

## What fills the climb

`CLIMB.md`: what each tier brings, ways, swords and robes, later regions, and the order of building.

## Moving to another engine

phish decided on 2026-12-23 to rebuild the game in Unreal. Every table of this system is in [`data/`](data/README.md), written by `npm run export`, with the rules between them and numbers
to check a rebuild against. This game stays the place where balance is tried out, because its bots can play a thousand fights in a minute or two.
