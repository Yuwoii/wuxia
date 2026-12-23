# The climb: twenty tiers, stage by stage

*Second draft, 2026-12-23, after two critics: one as a player, one on rules and balance. `CULTIVATION.md` says how the ladder works today. This page says what
fills it. `FATE.md` owns birth, body, karma, sects and pills, `LORE.md` owns the story. Only their opening tiers appear here. ■ is built.*

**The story ends at tier 10** (phish, 2026-12-23: "tier 10 it is then"). By then a player has met every main system and gets a real ending. Tiers 11 to 20 are a
further climb for those who want it.

**Every tier changes what the player does**, not only the size of the numbers. If a tier has nothing new, it gets something or is cut.

**Three clocks.** A grade is a pulse and asks for nothing. A level gives a point. A tier changes play: a trial, and one new thing.

**One new system in 15 minutes at most**, over this page and FATE together. The first draft opened eight in the first quarter of an hour.

**A place to stop.** Every tier ends at a shrine, saved, with one line on what comes next.

## Calendar

Times are for a person at 170 insight a minute, half of what a steady bot earns. A guess until phish has played.

| Tier | From | The new thing | Also opens | Story |
|---|---|---|---|---|
| 1 浸骨 | 0:00 | ■ Ladder and first vessel | | The valley |
| 2 舂筋 | 0:11 | ■ Way of the Five Strokes, ■ first trial | ■ Birth: blood, body and root (FATE) | The valley |
| 3 凝膚 | 0:25 | ■ The first heart demon (FATE), after three deeds | ■ first place on the circuit. ■ Splashed Ink, once a boss is beaten | Gorge |
| 4 焙血 | 0:41 | ■ Way of the Ink Shadow | ■ Guest Players | The lake |
| 5 礬身 | 1:00 | Pills (FATE) | First sword. ■ Heaven envies everyone from here (FATE). ■ Falling Seals | Rematch in the valley: the paper |
| 6 燃燈 | 1:20 | ■ Way of the Crescent | ■ Second place on the circuit. ■ Night Walk | |
| 7 聚煙 | 1:43 | The hanging scroll 立軸 | ■ In One Breath | Rematch in the gorge: the soot |
| 8 和膠 | 2:08 | ■ Way of the Guard | ■ Bare Outline | |
| 9 萬杵 | 2:38 | Robes | ■ Walking Thunder | Rematch at the lake: the inkstone |
| 10 墨丹 | 3:12 | **The ending**: 永 in eight strokes | Choose the great art. ■ No Edge | The brush |
| 11 採石 | 3:50 | Way of the Ripple | Second body, thunder marks (FATE) | The climb |
| 12 開池 | 4:30 | Two twists at once, a pair that the player names | Collectors (FATE) | |
| 13 發墨 | 5:15 | Way of the Last Stroke | Masters return stronger. Blood 3 (FATE) | |
| 14 磨心 | 6:07 | Three bosses in a row 三絕, health carried over | ■ Third place on the circuit | |
| 15 墨海 | 7:06 | High water: old regions flooded, fights on the run | Way of Sword Rain | |
| 16 擇毫 | 8:13 | The fourth region 筆 | Inner pill, third body (FATE) | |
| 17 立鋒 | 9:28 | Way of the Rising Dragon | One-blow duels. Head of the sect (FATE) | |
| 18 忘筆 | 10:55 | Marks on the ground fade halfway. Stance and sound still tell | Blood 4 (FATE) | |
| 19 畫外 | 12:34 | The player paints the last fight: three twists, one boss, one place | Way of the great art | |
| 20 落款 | 14:25 | Signing the scroll. Its gate waits for the ending of the story | | End after 16:20 |

The last of a band kneels from the first day, and the doors of the four houses in the valley stand open to whoever finds them (■, FATE).

Until the fourth region exists, tiers 14 to 20 are thin. That is known, and the ladder there is short for that reason: the last tier takes two hours, not six.

## Ways 道

One of three for one move, free to change outside a fight. None is a plain percentage. The first four are ■ built (`src/sim/ways.ts`):

| Move | One | Two | Three |
|---|---|---|---|
| Five Strokes | 蓄勢 Hold the fifth, harder the longer | 不斷 A dodge keeps the chain | 引潮 The third draws foes in |
| Ink Shadow | 墨爆 The place you left bursts | 奪勢 No slow time, but whoever missed nearly kneels | 留影 Common foes fight your shadow |
| Crescent | 回月 Comes back | 駐月 Stops at the first foe and stays | 滿月 Slow, wide, through walls and missiles |
| Guard | 還劍 Strike after a deflection starts at the third stroke | 行守 Guard at a walk and in the air | 如山 Heavy blows can be blocked, and floor their owner |

Later, reworked after the critics:

| Move | One | Two | Three |
|---|---|---|---|
| Ripple | Pulls in | Throws up | A second one sets off the first |
| Last Stroke | Leaps to the next kneeling foe, three times at most | You vanish, and come back at any foe within 8 m | The foe is thrown where you aim |
| Sword Rain | Hangs round you, each sword stops one missile | Stays in the ground, and flies back when called | Falls in a line that you draw |
| Rising Dragon | Hold to hang, and aim the plunge | Carries the foe down | Lifts all around |
| Great art | Shorter, and twice | Longer, and you may move, but without protection | Every strike on the field stands still for its time |

Three named sets of ways, circuit, sword and robe can be kept, so that changing a build is one tap.

## Circuit 周天 ■

With 200 points every hero would end the same. So the great knot at 25 works only for vessels on the circuit: one place from tier 3, two from 6, three from 14.
That leaves 56 ends. A vessel that fills up takes a free place by itself, so nobody has to know the rule to profit from it.

## Swords and robes

Found once, by a deed that stands in the book from the start. No drops, no doubles, no chance. Each has one trait that changes play. All follow the
player's tier, so an early favourite never dies. Looks are apart: twelve dyes, hair, cut of robe, tassel, five inks for the aura.

| Sword | Trait | Deed |
|---|---|---|
| Pole-knife | A broken balance stays broken longer | the start |
| Twin Leaves | Every second cut is a pair | beat the first master |
| Broad Mountain | Slow, breaks guard | break five guardians' balance without a rest |
| Willow | Long reach, weak close by | cross the valley on roofs, walls and heads, without flying |
| Lamp-iron | Carries fire from any lamp to the next foe | light every beacon of the gorge |
| Blunt | Balance instead of blood | beat a strong foe at No Edge |
| Brush-sword | Cuts leave a line that cuts again | throw back three of the Copyist's own strokes in one fight |
| Heron | Strong from the air | the sword race of the gorge |
| Broken Sword | Short, with more time to deflect, never over 0.28 s | beat a master with thrown-back blows alone |
| Unfinished Sword | Borrows the trait of any other | the end of the hanging scroll |

| Robe | Trait | Deed |
|---|---|---|
| Porter's Jacket | Drinking a herb is not interrupted | the start |
| Sweeper's Grey | A dodge through burning ground puts it out | beat Sister Kuzhu with three thrown-back blows |
| Rope-Runner | After a wall or a head, the next plunge is twice as wide | eight walls or heads without landing |
| Long Sleeves | A dodge cuts short what follows a technique | use all three techniques in one fight |
| Paper Robe | Hold Jump to glide | reach a marked stone from the terrace of the lake |
| Undyed Robe | Guard is paid in sword intent, not qi | beat a boss without herbs |

## The hanging scroll 立軸

Sixty short fights in one room, each with a twist, and a mark every five. Leave at any time, go on from the last mark. After sixty it goes on without end, for those who like it.

## With friends

phish, 2026-12-23: "playing with friends is a must". A proposal for the co-op thread, nothing of it is built:

- Everyone meets a foe at their own height. A foe in a shared painting has a distance ("equals", or some levels deeper) instead of a rank, and counts as each player's
  own rank plus that distance. Fights use only the ratio of two ranks, so friends many tiers apart fight the same boss as equals.
- Each player gets the insight that the foe teaches at their own rank. Nothing is shared out, so a friend costs nothing.
- The host picks region, depth and twist. Story progress stays each player's own.
- In a tier trial the one at the gate climbs. A friend may stand in the storm, is struck too, and shortens it with every bolt thrown back.
- Rank, points, circuit and ways belong to a player. Depth, twist, foes and beacons belong to the world.

## Guards against abuse

Two critics looked for builds that break the game. These rules answer them; ■ is built and tested.

- ■ A guard throws blows back only if it had been down for 0.35 s, and never for longer than 0.28 s. Tapping it blindly beat the last boss before.
- ■ A kneeling foe loses no more balance, and bosses keep theirs better for 4 s after. So nobody is held down for good.
- ■ Slow time never runs into the next slow time.
- ■ What goes on by itself (a resting Crescent, a burst) gives no sword intent and does not stop the world.
- ■ A foe that pulls others down takes three at most, and they are up again in half the time.
- ■ Gifts from elsewhere add up, and stop at ×1.6 for one factor.
- With two twists at once: droplets pay neither health nor qi, and healing by kills stops at 12% in 3 seconds.

**Strength:** ways, circuit, sword and robe together at most ×1.25 in the time a fight takes, and the best build within 25% of the plainest, with fate.
`npx tsx tools/builds.ts` measures it with bots. For the four built ways: every option is within 15% of its sisters against the Copyist. Against six foes at once
two of the three for the Ink Shadow end the fight a quarter faster than the third, which is stronger against single foes only for those who strike on. Bots cannot say how a way feels.

## Never

No paid chances, no waiting timers, no daily chores, no loss on death, no secret that a rumour must tell. No growing list of things to look after between two fights.

## Order of building

1. ■ Four ways, circuit, guards against abuse.
2. ~~Rematches with a treasure, and the ending at tier 10~~ Built: `src/sim/ending.ts`. The hero runs the eight strokes of 永 over the peak under lightning, and three old selves come
   back in outline in between. Bots need 2:30 to 3:00 (`tools/ending.ts`). The treasures give 5 to 10% each. Signing at tier 20 is still to come.
3. First five swords, three robes, looks.
4. The hanging scroll.
5. Two twists at once, three bosses in a row, the later ways.
6. The fourth region, high water, the last fight and the signature.
