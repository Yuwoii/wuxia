# The small snake: levels 1 to 5, and the Shadow Snake

*Brief after docs/TEAM.md of yuwoii/wuxia-unreal. phish, 2026-12-24: "the snake is kinda ridiculously huge already, i was thinking about the snake starting offf as much tinier than rn. like half a meter long, and a few more spell like skills aswell, cuz the black one i saw onscreen […] was so enormous its smth i imagined for mid-late game yk". The whole way from here to the giants: [SNAKE_PATH](SNAKE_PATH.md).*

**In one sentence:** a snake half a metre long who bites from the grass, spits venom, strikes out of shadows, and grows at every level.

## The five questions

1. **What does the player do?** Taps Strike to bite, keeps it pressed to seize an enemy, and presses 1, 2, 3 or T for a spell. Each is one press or one hold.
2. **What do they see and hear in the first half second?** Venom flies, a shadow runs over the ground, a cloud rises, snakes of light shoot up. The body is tiny, so the effect is as large as the area it strikes.
3. **Why press a key instead of biting and holding?** One key alone makes the fight at the terrace 1 to 5 s shorter than holding does (28 s, weak hands). All together save 7 s. Venom Arrow reaches 12 m, Shadow Fang reaches archers, Miasma hides her, Ten Thousand Snakes strikes a whole band.
4. **How does somebody understand it who has read nothing?** One new key at each level, one line on the screen, and a fight in which that key is the obvious answer.
5. **What does it replace?** Rolling Snake Throw and Long Reach are gone from the run. The tail sweep, third in the row of bites, becomes a leap.

## How she grows

| Level | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Length, m | **0.5** | 0.7 | 0.9 | 1.2 | 1.5 | **2.2** | 2.5 | 2.8 | 3.1 | 3.4 |
| New | bite, hold | **1** | **2** | **3** | **T** | new body | card | T of the new body | card | |

- She grows on the spot when a level comes, in about 1 s, and the screen says her new length. Level 6 is a shedding and a clear jump. Maneater does it the same way: a little at each level, a leap at each stage of life. One tester found the baby shark there "maddening", so our small phase is short and she is strong from the start.
- Thickness goes with length, the head of the hatchling is a bit larger.
- Reach is a number and not her length. She leaps 3 m to bite at every size.
- The camera begins close behind her and moves back as she grows. Men are giants at first, and at level 10 she looks them in the eye.

## Bite and hold

| Press | What happens |
|---|---|
| **Tap Strike** | She leaps up to 3 m and bites: lower leg, forearm, and the third time past his shoulder. 0.8x, 0.8x and 1.8x damage. Each bite gives 3 qi |
| **Hold Strike** | She winds round the arm that holds the sabre (up to 0.85 m of length), later round his neck (up to 1.8 m), then round his chest, and his health runs out until you let go. A bandit dies after about 3.5 s. He tries to tear her off every 1.4 s |
| **Hold on a boss** | Strong bite, as now |
| **First bite on an enemy who has not noticed her** | 3x damage. Enemies notice her at 5 m, and not at 15 m. Built after the four keys |

The same press does the same thing at every size. Only the place changes, and that shows how she has grown.

## The four spells

**Venom** ties them together. Fixed term: stacks up to 9. Each stack deals **0.5x damage** and **0.4x balance damage** every time the enemy attacks. A boss carries at most 3 stacks. It stays until the fight ends.

| Key | Level | Name | Labels | Text on screen | Price |
|---|---|---|---|---|---|
| **1** | 2 | **Venom Arrow** 毒箭 | Multi-target, 12 m line. Damage 1.4x. Balance damage 1.2x | Spit venom at all enemies in a **12 m** line. Apply **2 Venom** to each | 12 qi |
| **2** | 3 | **Shadow Fang** 影牙 | Single target, 10 m range. Damage 2.6x. Balance damage 2x | **Blink** behind the enemy with the most **Venom** within **10 m** and bite. Each **Venom** on him adds **0.8x damage** and is used up | 16 qi |
| **3** | 4 | **Miasma** 瘴氣 | AoE, 3.5 m radius. AoE damage 0.9x per second. Balance damage 0.6x per second | Breathe a cloud for **6 s**. It applies **1 Venom** per second. For the first **3 s**, enemies inside lose sight of you | 24 qi |
| **T** | 5 | **Ten Thousand Snakes** 萬蛇朝宗 | AoE, 6 m radius. AoE damage 6x (3 waves of 2x). Balance damage 7.2x | Call snakes of qi from the ground in **3 waves**. Each wave applies **1 Venom** | full bar |

**How they belong together:** 1 and 3 put Venom on enemies. Their own attacks set it off. 2 cashes it in on one of them. T does both to all. No order is required and no moment has to be met.

**Where each one shines first:** 1 against the pairs in the grove. 2 against the wolves on the meadow, who run in a ring. 3 against the archers at the bridge. T against the mixed band on the terrace.

### Numbers

| | Begins to strike | Free again | Safe | More |
|---|---|---|---|---|
| Venom Arrow | 0.22 s | 0.45 s | no | 1 m wide. Turns by itself to where it meets the most |
| Shadow Fang | 0.34 s | 0.6 s | until free | gone from 0.2 s. Without Venom on anybody: the nearest |
| Miasma | 0.3 s | 0.45 s | no | the cloud stays where it was breathed |
| Ten Thousand Snakes | 0.35, 0.65, 0.95 s | 1.25 s | until free | the world moves at 0.4x speed. The bar starts at 40 of 100 |

A key that would meet nobody does nothing and costs nothing.

## Level 6: three bodies

Two pythons were the choice so far. They fight with their bodies, so whoever liked the spells would have lost them. **The third card is the Shadow Snake**, which phish named among the first wishes ("shadow snake assasin viper"). The card says in one line what happens to the keys.

| Card | Keeps | Line on the card |
|---|---|---|
| **Black Iron Python** 玄鐵蟒 | nothing | New skills: Iron Tail Drop, Closing Ring, Mountain Plough. Heavy, breaks through crowds |
| **White Jade Python** 白玉蟒 | nothing | New skills: Silk Thread Strike, Jade Mirror Scales, Golden Cicada Skin. Catches attacks and returns them |
| **Shadow Snake** 影蛇 | all four | Your four skills grow stronger. Thin and quick, but every hit hurts |

**The Shadow Snake**, 2.2 m long and as thick as two fingers, black without any shine, a thin line of ink behind her:

- **After each kill** the other enemies lose sight of her for 2.5 s and strike where he fell.
- **Hold:** every pulse of the squeeze applies 1 Venom. He can still throw her off, and she never has more than 2 Coil.
- **Venom Arrow** applies 3 Venom and deals 1.8x damage. **Shadow Fang** deals 3.2x and 1x for each Venom, and costs nothing if it kills. **Miasma** moves with her.
- **Level 8:** Ten Thousand Snakes reaches 8 m.

**The two pythons are young now**, 2.2 to 3.4 m. Their skills keep their reach, so most of what strikes is qi. Their finishers, Mount Tai Falls and White Rainbow Pierces the Sun, show the serpent she will be: for that one blow the full-size body, 11 m, rises behind her as a giant of ink. The model is there already, and the player sees what the climb is for.

## Tried by bots

Rough trial in the rules of wuxia-unreal at 8914bf3, lengths as above, young pythons 2.6 m. "Weak" sees a third of the blows, "average" more, "hammering" only strikes. 100 fights or runs for each number.

**The whole run, black python from level 6.** Falls for each run:

| Hands | Big snake of today | Small snake |
|---|---|---|
| weak | 1.0 | 0.6 |
| average | 0.6 | 0.3 |
| hammering | 4.9 | 4.1 |

All 300 runs reached the end in the same time as before. The rule that everybody hurts her less up to level 4 (`SmallTo` in `run.csv`) was off and can go: she is a smaller target.

**One key alone, weak hands, terrace:**

| Only holding | 1 | 2 | 3 | T | All |
|---|---|---|---|---|---|
| 88%, 28 s | 92%, 24 s | 95%, 25 s | 96%, 26 s | 96%, 23 s | 98%, 21 s |

**The three bodies, won by weak hands:**

| | Hall steps | Lake | Toll camp | Abbot | Abbot, hammering |
|---|---|---|---|---|---|
| Black Iron | 100% | 99% | 100% | 68% | 0% |
| White Jade | 100% | 100% | 100% | 94% | 0% |
| Shadow Snake | 100% | 93% | 80% | 78% | 0% |

The Shadow Snake is the hard one in groups. That is what she is for, and her card says so. White Jade is still the easiest, as before.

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
| **She is noticed** | any | flattens | who has seen her | one string | light |

## How she can be seen at all

1. Her skin is that of the Mandarin rat snake: pearl grey, black lozenges with yellow hearts. Olive vanishes in grass. (Found and built by the snake thread.)
2. Grass and ferns part round her, 2 m wide, as they do now.
3. The camera is close and low, and never under the grass.
4. She leaves a thin trail of moving blades, so that the eye finds her after a leap.
5. The marks of enemies on the ground are as large as before. She is small, and the danger is not.

## Order of building

1. Lengths, camera, arm and neck hold. **2.** Venom and Venom Arrow, finished with effect and sound. **3.** Shadow Fang. **4.** Ten Thousand Snakes. **5.** Miasma. **6.** The giant of ink behind the two finishers. **7.** The Shadow Snake. **8.** Not noticed before 5 m.

A film from the game goes to phish after 2. If she is not fun with bite, hold and one spell, the rest will not save her.

## Not in it

Rolling Snake Throw may come back when she is large enough to throw a man. No new enemies, no second row of keys, no stealth system: the wake-up distance is one number.
