# The ladder

phish on 2026-12-23: "tons of levelling and ridiculous high level ceiling like those manhuas where theres like 20 tiers and each sub
tier has 10 levels and each level has low mid high levels again so the player is caught in a addictive progress cycle but not quite actually".

**Aim.** Something is always about to happen, and every breakthrough is felt in the next fight. It should be hard to put down because it is
good, and easy to put down because nothing is lost: no paid chances, no waiting timers, no daily chores, no loss on death.

## Two axes

| | Realms 境 | Ladder 修為 |
|---|---|---|
| How many | 8, the strokes of 永 | 20 tiers × 10 levels × low, mid, high = 600 ranks |
| Gives | movement and techniques | might |
| Gained | at set places in the story | from everything the player does |
| Limits | where one can go | who one can beat |

They are kept apart so that no grinding opens a gate early, and no gate ever blocks the ladder.

## Might

Every tier is **ten times** as strong as the one before. Of that, a factor of 3 comes at once at the breakthrough. The rest is
spread over 29 steps: a grade gives 3.6%, a level 5.8%. Might starts at 100 and ends at 33 垓, a 33 with twenty zeros.

Both the player and every foe have a rank. Damage dealt is multiplied by might over the foe's might, and damage taken by the reverse.
So equals always fight the same fight, a foe one tier below falls to a cut, and a foe one tier above is a wall. All rules work with
that ratio, which keeps numbers small and exact. The huge numbers are made only for display: damage times might.

## Insight, the way up

Foes, bosses, inscriptions, lotuses, beacons and realms give insight, measured in worth of a foe of that rank. Worth grows with the root of might:
foes one tier down teach a third, foes one tier up three times as much. Steps grow dearer within a tier and are cheap again after
a breakthrough, so each new tier starts with a rush.

At the tenth level a gate closes. Insight keeps coming in, and is spent the moment the gate falls. Sitting at any shrine calls a
short storm (破關), and the tier is won.

`tools/pacing.ts` gives this, if a person earns 100 insight a minute. Bots earn 175 to 250. 100 is a guess, to be corrected by phish's play:

| Tier | A step takes | Reached after |
|---|---|---|
| 1 | 7 to 17 seconds | the start |
| 5 | 15 to 40 seconds | about half an hour |
| 10 | 45 seconds to 2 minutes | 2.5 hours |
| 15 | 2.5 to 6 minutes | 8.5 hours |
| 20 | 7 to 19 minutes | 26 hours, and the end after 32 |

Vessels and deeper paintings make it faster. Change `LADDER.last` to stretch or shorten the whole.

## Vessels

Each level gives one point, 200 in all, for eight vessels of 25. Each realm opens one more vessel. A point adds a few percent, and at
10 and 25 a vessel changes how the hero fights, such as three Crescents at once. Points can be moved freely at any time, so trying a build costs nothing.

## Depth, so that there is always a worthy foe

On the way through the story foes have ranks of their own, but never above the player's, and a boss always meets the player as an equal. So
the story stays as hard as it was, and getting ahead makes the road easier.

Once a region's boss has fallen, the region can be repainted at any level up to ten above the player's. Its foes are of that level, and
its boss returns once for every rest. The first win at a new depth counts double. This gives all 20 tiers something to fight with the
three regions there are. It is not a substitute for new places, which is what the next steps are for.

Measured with a steady bot in the Inkstone, player at Ink Core 5: three levels below, the boss lasts 18 seconds. Equal, 31. Four above, 54. Six above
is over the edge of the next tier, and the bot dies every time.

## Next steps

1. **An aura that shows the tier**: five inks, from clear to scorched, round the hero and on the sword.
2. **Swords and robes** (法寶) with ranks of their own, found and never bought, with looks that can be chosen apart from what they do.
3. **A way (道) at every tier**: one choice out of three that changes a move, twenty in a whole climb.
4. **Pills and herbs** (丹藥): recipes from what grows in each region.
5. **Changed paintings**: each repainting draws one or two rules, such as a night of moths or foes that split.
6. **More regions**, which take over stretches of the ladder.

## Moving to another engine

`src/sim/cultivation.ts` and `src/sim/meridians.ts` import nothing from the game. `src/lore/ranks.ts` is plain data.
