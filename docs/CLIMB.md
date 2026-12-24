# The climb: twenty tiers, stage by stage

*Second draft, 2026-12-23, after two critics: one as a player, one on rules and balance. `CULTIVATION.md` says how the ladder works today. This page says what
fills it. `FATE.md` owns birth, body, karma, sects and pills, `LORE.md` owns the story. In Unreal the world is real and no longer painted: a repainting is called **Reclaim**, and its depth a **layer** of the White. Only their opening tiers appear here. ■ is built.*

**What carries tiers 3 to 9**, chapter by chapter, is in [JOURNEY.md](JOURNEY.md).

**The story ends at tier 10** (phish, 2026-12-23: "tier 10 it is then"). By then a player has met every main system and gets a real ending. Tiers 11 to 20 are a
further climb for those who want it.

**Every tier changes what the player does**, not only the size of the numbers. If a tier has nothing new, it gets something or is cut.

**Three clocks.** A grade is a pulse and asks for nothing. A level gives a point. A tier changes play: a trial, and one new thing.

**One new system in 15 minutes at most**, over this page and FATE together. The first draft opened eight in the first quarter of an hour.

**A place to stop.** Every tier ends at a shrine, saved, with one line on what comes next.

## Calendar

Times are for a person at 170 insight a minute, half of what a steady bot earns. A guess until phish has played.

**The clock below belongs to the browser game.** phish on 2026-12-23: "8-10 hours is to little". For Unreal the ending comes after about 20 hours, see [JOURNEY.md](JOURNEY.md#length). What opens at which tier stays.

| Tier | From | The new thing | Also opens | Story |
|---|---|---|---|---|
| 1 Mortal 凡人 | 0:00 | ■ Ladder and first vessel | | The valley |
| 2 Iron Body 鐵身 | 0:11 | ■ Way of the Five Strokes, ■ first trial | ■ Birth: blood, body and root (FATE) | The valley |
| 3 Golden Body 金身 | 0:25 | ■ The first heart demon (FATE), after three deeds | ■ first place on the circuit. ■ Splitting Mist, once a boss is beaten | Gorge |
| 4 Spirit Vein 靈脈 | 0:41 | ■ Way of the Ink Shadow | ■ Uninvited Guests | The lake |
| 5 Spirit Core 結丹 | 1:00 | Pills (FATE) | First sword. ■ Heaven envies everyone from here (FATE). ■ Burning Ground | Rematch in the valley: the White Scale |
| 6 Grandmaster 宗師 | 1:20 | The door of the Tang Clan, a martial style ([ARTS.md](ARTS.md)). ■ Way of the Crescent, in the browser game only: in Unreal it is part of the first style | ■ Second place on the circuit. ■ Night Raid | |
| 7 Great Grandmaster 大宗師 | 1:43 | The Trial Tower 試劍塔 | ■ Single Breath | Rematch in the gorge: the Ever-Burning Lamp |
| 8 Martial Lord 武尊 | 2:08 | ■ Way of the Guard | ■ Phantom Bodies | |
| 9 Martial King 武王 | 2:38 | Robes | ■ Heavenly Thunder | Rematch at the lake: the True Page |
| 10 Martial Saint 武聖 | 3:12 | **The ending**: under the mountain, Han Yong | Choose the great art. ■ Blunt Blades | The mended pole and the new stone |
| 11 Half Immortal 半仙 | 3:50 | Way of the Ripple | Second body, thunder marks (FATE) | The climb |
| 12 Earth Immortal 地仙 | 4:30 | Two twists at once, a pair that the player names | Collectors (FATE) | |
| 13 Heaven Immortal 天仙 | 5:15 | Way of the Last Stroke | Masters return stronger | |
| 14 Immortal King 仙王 | 6:07 | Three bosses in a row 三絕, health carried over | ■ Third place on the circuit | |
| 15 Immortal Emperor 仙帝 | 7:06 | High water: old regions flooded, fights on the run | Way of Sword Rain | |
| 16 Ascended God 登神 | 8:13 | The fourth region | Inner pill, third body (FATE) | |
| 17 War God 戰神 | 9:28 | Way of the Rising Dragon | One-blow duels. Head of the sect (FATE) | |
| 18 God King 神王 | 10:55 | Marks on the ground fade halfway. Stance and sound still tell | | |
| 19 God Emperor 神帝 | 12:34 | The player sets up the last fight: three twists, one boss, one place | Way of the great art | |
| 20 Eternal Sovereign 永恆至尊 | 14:25 | The player's name on the stone. Its gate waits for the ending of the story | | End after 16:20 |

**Blood in Unreal** ([BLOODLINES.md](BLOODLINES.md)). It has its own nine levels, which open at tiers 2, 3, 4, 6, 7, 8, 10, 13 and 16.
- **Awakenings**, about 4 minutes each, come at tiers 4, 7, 10 and 16. Tier 2 gives the bloodline's basic rule. The other four levels are a choice of two.
- **Finds** lie at tiers 3, 4, 5, 6, 7, 9, 11, 12, 14 and 16. From tier 11 on they need new land.
- **Where a tier is full, blood waits.** At tier 3 the level comes in the last third, after the heart demon. At tier 7 the awakening comes after the rematch in the gorge. Tier 8 has only a quiet choice.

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

## Swords and robes 行裝

Earned once, by a deed that stands in the list from the start. No drops, no doubles, no chance. Each has one trait that changes play. All follow the player's rank, so an early
favourite never dies. Deeds count from the first minute; the choice of a sword opens with tier 5 and of a robe with tier 9.

■ Built as rules (`src/sim/gear.ts`), with a plain screen to choose and no models: phish is weighing a rebuild in Unity (2026-12-23), so nothing is drawn for the browser until that is settled.

| Sword | Trait | Deed |
|---|---|---|
| ■ 挑刀 Porter's Blade | Foes kneel a fifth longer | the start |
| ■ 闊山 Broad Mountain Sword | Slower, heavier, shakes foes more | five strong foes to their knees without a rest |
| ■ 白鷺 White Heron Sword | A third harder from the air, softer from the ground | eight walls, heads or stems without landing |
| ■ 無鋒 Edgeless Sword | Balance instead of blood | one boss to its knees four times in a fight |
| ■ 斷劍 Broken Sword | Short, more time to deflect (never over 0.28 s), and that wounds | seven blows thrown back in a row unhurt |
| Twin Leaf Swords | Every second cut is a pair | beat the first master |
| Willow Sword | Long reach, weak close by | cross the valley on roofs, walls and heads, without flying |
| Lamp Iron Sword | Carries fire from any lamp to the next foe | light every beacon of the gorge |
| Ink Brush Sword | Cuts leave a line that cuts again | throw back three of the Copyist's own strokes in one fight |
| Nameless Sword | Borrows the trait of any other | the top of the Trial Tower |

| Robe | Trait | Deed |
|---|---|---|
| ■ 短褐 Porter's Jacket | A blow does not stop a herb | the start |
| ■ 長袖 Flowing Sleeve Robe | A dodge cuts short what follows a technique | all three techniques in one fight |
| ■ 素衣 Plain White Robe | Blocking is paid in sword intent before qi | beat a boss without herbs |
| Grey Monk's Robe | A dodge through burning ground puts it out | beat Abbess Kuzhu with three thrown-back blows |
| Rope Runner's Robe | After a wall or a head, the next plunge is twice as wide | in the gorge, cross it by rope and wall alone |
| Paper Robe | Hold Jump to glide | reach a marked stone from the terrace of the lake |

`npx tsx tools/builds.ts` with steady bots, 10 fights each: against the Copyist the five swords take 31 to 37 s, against six foes 15 to 17 s. Bots hardly fight from the air, so the White Heron Sword looks weaker than it is.

### Looks 衣冠

Looks never give strength, and wearing a robe for its trait never forces its look. All of it is free from the first minute, except for three things that show a deed. Written so that any engine can draw it:

- **Cloth**: robe, trim and sash each take one of twelve dyes: indigo 靛, madder 茜, gardenia 梔, walnut 胡桃, ink 墨, undyed 素, tea 茶, moss 苔, plum 梅, sky-after-rain 天青, cinnabar 朱, frost 霜.
- **Cut**: short jacket, travelling robe, wide court robe, layered winter robe. **Pattern**: none, waves, clouds, bamboo, cranes, mountains, each in the thread's own dye.
- **Hair**: knot, half up, long, short, braid, and white or grey besides the natural colours. **On the head**: nothing, straw hat, crown pin, ribbon, veil.
- **Sword**: shape comes from the sword, but the tassel, the scabbard and the tint of the blade are free.
- **Trail and aura**: one of the five inks (clear, pale, heavy, thick, scorched). Higher tiers make it denser, never larger, so friends can still see the foe.
- **Shown deeds**: a cord on the hilt for each master beaten, a mark on the brow after the ending, a red seal on the sleeve for whoever has signed.
- Face, build and voice belong to the start of a new game and can be changed at any mirror for nothing.
- **For beasts** (a path of its own): the same twelve dyes for scale, fur and horn, and the same five inks, so that one wardrobe serves both.

## The Trial Tower 試劍塔

Sixty floors, one short fight on each, each with a twist, and a mark every five. Leave at any time, go on from the last mark. After sixty it goes on without end, for those who like it.

## With friends

phish, 2026-12-23: "playing with friends is a must". A proposal for the co-op thread, nothing of it is built:

- Everyone meets a foe at their own height. A foe in a shared world has a distance ("equals", or some levels deeper) instead of a rank, and counts as each player's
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
   back in outline in between. Bots need 2:30 to 3:00 (`tools/ending.ts`). The treasures give 5 to 10% each. That is the browser game. The ending for Unreal is in `LORE.md`, and nothing of it is built.
3. ■ First five swords and three robes, as rules. Looks and models wait for the choice of engine.
4. The Trial Tower.
5. Two twists at once, three bosses in a row, the later ways.
6. The fourth region, high water, the last fight and the name on the stone.
