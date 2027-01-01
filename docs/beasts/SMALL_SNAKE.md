# The small snake: levels 1 to 5, and the Shadow Snake

*Brief after docs/TEAM.md of yuwoii/wuxia-unreal. phish, 2026-12-24: "the snake is kinda ridiculously huge already, i was thinking about the snake starting offf as much tinier than rn. like half a meter long, and a few more spell like skills aswell, cuz the black one i saw onscreen […] was so enormous its smth i imagined for mid-late game yk". The whole way from here to the giants: [SNAKE_PATH](SNAKE_PATH.md).*

**In one sentence:** a snake half a metre long who bites from the grass, spits venom, strikes out of shadows, and grows at every level.

## The five questions

1. **What does the player do?** Taps Strike to bite, keeps it pressed to seize an enemy, and presses 1, 2, 3 or T for a spell. Each is one press or one hold.
2. **What do they see and hear in the first half second?** Venom flies, a shadow runs over the ground, a cloud rises, snakes of light shoot up. The body is tiny, so the effect is as large as the area it strikes.
3. **Why press a key instead of biting and holding?** Bites and holds alone need 28 s for the band on the terrace, all four spells and holds 21 s. Venom Arrow reaches 12 m, Shadow Fang reaches archers, Miasma hides her, Ten Thousand Snakes strikes a whole band.
4. **How does somebody understand it who has read nothing?** One new key at each level, one line on the screen, and a fight in which that key is the obvious answer.
5. **What does it replace?** Rolling Snake Throw and Long Reach are gone from the run. The tail sweep, third in the row of bites, becomes a leap.

## How she grows

| Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Length, m | **0.5** | 0.7 | 0.9 | 1.2 | 1.5 | **2.2** | 2.5 | 2.8 | 3.1 | 3.4 |
| New | bite, hold | **1** | **2** | **3** | **T** | new body | card | T of the new body | card | |

- She grows on the spot when a level comes, in about 1 s, and the screen says her new length. Level 6 is a shedding and a clear jump. Maneater does it the same way: a little at each level, a leap at each stage of life. One tester found the baby shark there "maddening", so she is strong from the start, and every fight makes her visibly longer.
- Thickness goes with length, the head of the hatchling is a bit larger.
- She leaps 3 m to bite at every size.
- The camera begins close behind her and moves back as she grows. Men are giants at first, and at level 10 she looks them in the eye.

## Bite and hold

These are her **physical attacks**. They cost nothing and are the same for every body, with one change for each.

| Press | What happens |
|---|---|
| **Tap Strike** | She leaps up to 3 m and bites: lower leg, forearm, and the third time past his shoulder. 0.8x, 0.8x and 1.8x damage. Each bite gives 3 qi |
| **Hold Strike** | She winds round the arm that holds the sabre (up to 0.85 m of length), later round his neck (up to 1.8 m), then round his chest, and his health runs out until you let go. A bandit dies after about 3.5 s. He tries to tear her off every 1.4 s |
| **Hold on a boss** | Strong bite, as now |
| **First bite on an enemy who has not noticed her** | 3x damage. Enemies notice the small snake only at 5 m. Built after the four keys |

The same press does the same thing at every size. Only the place changes, and that shows how she has grown.

## The four spells

They cost qi, and the card "more damage with skills" makes them stronger, while "more damage with bites and coils" does it for the physical attacks.

**Venom** ties them together. Fixed term: stacks up to 9. Each stack deals **0.5x damage** and **0.4x balance damage** every time the enemy attacks. Each attempt of a held enemy to tear her off counts as an attack. A boss carries at most 3 stacks. It stays until the fight ends.

| Key | Level | Name | Labels | Text on screen | Price |
|---|---|---|---|---|---|
| **1** | 2 | **Venom Arrow** 毒箭 | Multi-target, 12 m line. Damage 1.4x. Balance damage 1.2x | Spit venom at all enemies in a **12 m** line. Apply **2 Venom** to each | 12 qi |
| **2** | 3 | **Shadow Fang** 影牙 | Single target, 10 m range. Damage 2x. Balance damage 2x | **Blink** behind the enemy with the most **Venom** within **10 m** and bite. Each **Venom** on him adds **0.8x damage** and is used up | 16 qi |
| **3** | 4 | **Miasma** 瘴氣 | AoE, 3.5 m radius. AoE damage 0.9x per second. Balance damage 0.6x per second | Breathe a cloud for **6 s**. It applies **1 Venom** per second. For the first **3 s**, nobody sees you while you are inside | 24 qi |
| **T** | 5 | **Ten Thousand Snakes** 萬蛇朝宗 | AoE, 6 m radius. AoE damage 6x (3 waves of 2x). Balance damage 7.2x | Call snakes of qi from the ground in **3 waves**. Each wave applies **1 Venom** | full bar |

**How they belong together:** 1 and 3 put Venom on enemies. Their own attacks set it off. 2 cashes it in on one of them. T does both to all. No order is required and no moment has to be met.

**Where each one shines first:** 1 against the pairs in the grove. 2 against the wolves on the meadow, who run in a ring. 3 against the archers at the bridge: they shoot at the middle of the cloud while she lies in it, from any distance. T against the mixed band on the terrace.

### Numbers

| | Begins to strike | Free again | Safe | More |
|---|---|---|---|---|
| Venom Arrow | 0.22 s | 0.45 s | no | 1 m wide. Turns by itself to where it meets the most |
| Shadow Fang | 0.34 s | 0.6 s | until free | gone from 0.2 s. A pushed direction decides, then the most Venom, then the nearest. The camera glides along the shadow and does not cut |
| Miasma | 0.3 s | 0.45 s | no | the cloud stays where it was breathed, and is thin round her body, so that the player sees her |
| Ten Thousand Snakes | 0.35, 0.65, 0.95 s | 1.25 s | until free | the world moves at 0.4x speed. The bar starts at 40 of 100 |

A key that would meet nobody does nothing and costs nothing. Miasma asks for an enemy within 20 m who has noticed her.

| | Amount |
|---|---|
| Qi | 40 at most, full at a shrine and at the start of a fight after a rest. +1.6 each second, +3 for each enemy bitten |
| Bar of T | 100. +3 for a bite, +3 for each pulse of a hold (0.7 s), +3 for each enemy a spell meets, +8 for a kill in a hold |
| An enemy who has lost sight of her | strikes at the place where he last believed her, and may hit his friends there |

## Level 6: three bodies

Two pythons were the choice so far. They fight with their bodies, so whoever liked the spells would have lost them. **The third card is the Shadow Snake**, which phish named among the first wishes ("shadow snake assasin viper"). The card says in one line what happens to the keys.

| Card | Keeps | Line on the card |
|---|---|---|
| **Black Iron Python** 玄鐵蟒 | T, until her own at level 8 | New skills: Iron Tail Drop, Closing Ring, Mountain Plough. Heavy, breaks through crowds |
| **White Jade Python** 白玉蟒 | T, until her own at level 8 | New skills: Silk Thread Strike, Jade Mirror Scales, Golden Cicada Skin. Catches attacks and returns them |
| **Shadow Snake** 影蛇 | all four | Your four skills grow stronger. Best against one enemy, weak against a pack |

**The Shadow Snake**, 2.2 m long and as thick as two fingers, black without any shine, a thin line of ink behind her:

- **After each kill** the other enemies lose sight of her for 2.5 s and strike where he fell.
- **Hold:** every pulse of the squeeze applies 1 Venom. He can still throw her off, and she is never wrapped around him more than 2 times (1.2x damage per second).
- **Venom Arrow** applies 3 Venom and deals 1.8x damage. **Shadow Fang** deals 2.6x and 1x for each Venom, hides her for 1 s, and costs nothing if it kills. **Miasma** moves with her.
- **Level 8:** Ten Thousand Snakes reaches 8 m.

**The two pythons are young now**, 2.2 to 3.4 m. A body of that length cannot reach 7.5 m with its tail or lie round six men. So where a skill is larger than she is, **the serpent she will be does it**: the full-size body, 11 m, as a giant of ink and light, for that one blow. The model is there already, and the player sees what the climb is for. That makes them spells and gives both pythons what the Black Iron Python lacked: until now all her keys were physical.

| Body | Physical | Spell |
|---|---|---|
| **Small snake** | bite, leap, hold | 1 Venom Arrow, 2 Shadow Fang, 3 Miasma, T Ten Thousand Snakes |
| **Shadow Snake** | bite, leap, hold | the same four, stronger |
| **Black Iron Python** | bite, hold and drag, 3 Mountain Plough | 1 Iron Tail Drop (the giant's tail), 2 Closing Ring (the giant's coil), T Mount Tai Falls (the giant) |
| **White Jade Python** | bite, hold and catch, 1 Silk Thread Strike | 2 Jade Mirror Scales, 3 Golden Cicada Skin, T White Rainbow Pierces the Sun (the giant) |

Numbers, reach and price stay as in docs/PYTHONS.md of wuxia-unreal. From tier 7 on, 8 m long, her own body does Iron Tail Drop.

## Tried by bots

Rough trial in the rules of wuxia-unreal at 8914bf3, lengths as above, young pythons 2.6 m, 100 fights or runs for each number, hands that see 40% of the blows ("weak").

**Physical attacks against spells.** phish, 2026-12-24: "make sure theres both types in th e game". Target: neither makes the other pointless.

| Won, health left, seconds | Holds only | Spells with quick bites | Spells and holds |
|---|---|---|---|
| Small, grove | 99%, 53%, 22 s | 100%, 82%, 9 s | 100%, 70%, 14 s |
| Small, terrace | 88%, 40%, 28 s | 88%, 38%, 17 s | 99%, 56%, 21 s |
| Black Iron, toll camp | 53%, 13%, 28 s | 99%, 64%, 16 s | 100%, 53%, 20 s |
| White Jade, toll camp | 86%, 36%, 32 s | 100%, 88%, 13 s | 100%, 75%, 19 s |
| Shadow Snake, toll camp | 60%, 19%, 27 s | 81%, 33%, 17 s | 89%, 42%, 20 s |
| Black Iron, Abbot | 3% | 92%, 34%, 89 s | 68%, 22%, 85 s |

- **Spells are faster, holding needs no qi.** Quick bites without any spell win only 34% at the terrace, so bites are there to earn qi and to finish.
- **Whoever never casts still reaches the end:** 100 of 100 runs, in 12 minutes instead of 9, with 2.2 falls instead of 0.3. The Abbot stands in the way of that player most of all.
- The middle column casts whenever qi is there, more often than weak hands would. It shows what the keys can do, not what a beginner does.

**The whole run**, black python from level 6: 0.3 falls for each run with weak hands. The big snake of today: 1.0. The four spells do that, not the small body. Without them she falls more often than the big one did, who had her throw. Everybody hurts her less up to level 4 today (`SmallTo` in `run.csv`). That was off here and can go once the spells are in.

**The three bodies, spells and holds:**

| Won | Hall steps | Lake | Toll camp | Abbot | Abbot, only hammering |
|---|---|---|---|---|---|
| Black Iron | 100% | 99% | 100% | 68% | 0% |
| White Jade | 100% | 100% | 100% | 94% | 0% |
| Shadow Snake | 100% | 98% | 89% | 86% | 0% |

White Jade is still the easiest, as before.

**What bots cannot say:** if a snake of half a metre can be seen, if the spells feel strong, and if the way she grows is noticed.

## Show list

Weights as in docs/EFFECTS.md. A new colour for all venom is asked for: yellow green, warmer than Wudang's jade, white core, dark ink. Matter: droplets and low mist. The effects thread decides.

| Moment | Second | Body | What the effect must say | Sound | Weight |
|---|---|---|---|---|---|
| **Venom Arrow** gathers | 0 | head back, throat swells | from here, that way | short hiss | light |
| flies | 0.22 | head snaps forward | a jet, 12 m, through all of them | spit, wet hit | skill |
| **Venom** on an enemy | any | he shudders when he raises his weapon | how many stacks, and that his own attack set them off | soft sizzle | light |
| **Shadow Fang** sinks | 0 | melts into her own shadow | she is gone, and where to | breath drawn in | light |
| comes out | 0.2 | shoots up behind him | out of his shadow | cloth torn | light |
| bites | 0.34 | teeth in his neck | the more Venom, the larger the burst | crack, then the burst | skill |
| **Miasma** | 0.3 | front up, mouth wide | a cloud of 3.5 m, knee-high, thin at the top. Warnings of enemies stay visible | long breath | skill |
| ends | 6.3 | | thins from the edge | nothing | light |
| **Ten Thousand Snakes** begins | 0 | rears up in her own coil | the ground darkens to 6 m | deep drum, many hisses | finisher |
| each wave | 0.35, 0.65, 0.95 | strikes the ground with her head | snakes of light and ink leap at every enemy | blow, each deeper | finisher |
| **She grows** | after a fight | stretches, scales run once along her | the new length | scales, one bell | skill |
| **Bite** | 0.12, the leap 0.24 | leaps at leg, arm, shoulder | where the teeth went in | snap | light |
| **She seizes him** | 0.3 | winds round arm, neck or chest | he is caught, and his health runs | wind, then one pulse each 0.7 s | light |
| **The giant strikes** | as the skill of the python | she rears, the giant copies her behind her | the blow is the giant's, its area is on the ground | one deep breath before it | skill, finisher for T |
| **The Shadow Snake is gone** | after a kill, 2.5 s | thins to a line of ink | nobody sees her now, and when it ends | all sounds of the fight step back | light |
| **She is noticed** | any | flattens | who has seen her | one string | light |

## How she can be seen at all

1. Her skin is that of the Mandarin rat snake: pearl grey, black lozenges with yellow hearts. Olive vanishes in grass. (Found and built by the snake thread.)
2. Grass and ferns part round her, 2 m wide, as they do now.
3. The camera is close and low, and never under the grass.
4. She leaves a thin trail of moving blades, so that the eye finds her after a leap.
5. The marks of enemies on the ground stay as large as before.

## Order of building

1. Lengths, camera, arm and neck hold. **2.** Venom and Venom Arrow, finished with effect and sound. **3.** Shadow Fang. **4.** Ten Thousand Snakes. **5.** Miasma. **6.** The giant of ink for the pythons. **7.** The Shadow Snake. **8.** Not noticed before 5 m.

A film from the game goes to phish after 2. If she is not fun with bite, hold and one spell, the rest will not save her.

Events for the new moments are named by the snake thread as it builds them, in the rules and in this table.

## Not in it

Rolling Snake Throw may come back when she is large enough to throw a man. No new enemies, no second row of keys, no stealth system: the wake-up distance is one number.
