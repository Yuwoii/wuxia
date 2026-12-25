# Spirit Snake 靈蛇: brief for Unreal

*2026-12-25. A design. It is built after version eleven, when the roadmap thread says so. Every number is a start value for `Data/tune`, no bot has tried them. If you find a better picture, take it and tell the beast thread.*

**phish, 22:59 UTC:** "did i mention a normal snake but its skill is swordsmansship through telekinesis?"
**phish, 23:01 UTC:** "i want that snake to be white and cute btw normal looks but size will grow like all others, it can use its body a bit too, but for now its basically a swordsman".

**In one sentence:** a small, plain, cute white snake, and round her swords that fence like masters although nobody holds them.

It rests on `skills/flying-swords.md` in the project's research folder.

## The five questions

1. **What does the player do?** The same keys as every snake. Strike cuts with a sword instead of biting. One press each.
2. **What do they see and hear in the first half second?** A little snake looks at a man, and a sword beside her goes for him. Steel on steel.
3. **Why play her and not another?** She is the only snake who fences with Strike from 3 to 5 m, and the only one whose parry is a real clash of blades. Her swords fight one man while her body holds another.
4. **How does somebody who has read nothing understand it?** The swords hang in the air beside her. Those that are away are missing there.
5. **What does it replace or touch?** Nothing. Strike, parry and hold need a case of their own for this body.

## Her place

**She is a fourth first body,** beside Black Iron Python, White Jade Python and Shadow Snake: tier 1, level 6.

- **The deed that brings her earlier: deflect 5 attacks.** Level 6 brings her anyway.
- The moment: she sheds, small and white. A sword somebody dropped lies there. She looks at it, and it trembles. She jumps back. Then it rises.
- **She has no later bodies. She grows, and she gets more swords.** That is her line, and it costs one model instead of four.

| | Tier 1, level 6 | Tier 2 | Tier 7 | Tier 10 |
|---|---|---|---|---|
| Length, thickness, m | 2.2, 0.08 | 3.6, 0.13 | 8, 0.29 | 11, 0.4 |
| Swords | **3** | **5** | **7** | 7 |
| New | Strike, 1, 2, 3. T at level 8. Masterless Swords holds 1 | Masterless Swords holds 3 | It holds 5 | |

More swords mean more enemies at once, not more damage to each. **On the test stage: 3.6 m, 5 swords, all four keys.**

## Body

- **Colour:** warm white like new porcelain, a breath of pink at belly and snout. No pattern, no gold, no crest, no horns, no glow. Never cold or grey: that belongs to the White, the mist of sleep.
- **Cute:** a short round snout, large round black eyes with one light in them, the head 1.5x as wide as the neck at 2.2 m. From 5 m on it is 1.2x: a giant with a baby's head looks comical, and phish has said so of another one.
- **Shape:** neck 0.6 of the thickest place, reached at 0.32, the tail thins from 0.5. 27 times as long as thick.

- Picture of the idea: `/mnt/project-files/beasts/spirit-snake/spirit-snake.jpg`. The body and head are right. The guards of its swords look western, take ours, and she should be a little slimmer.

**Told apart from the White Jade Python** at a glance, from the player's camera:

| | White Jade Python | Spirit Snake |
|---|---|---|
| Colour | cool white, pale green bands, a gold net | one warm white without a mark |
| Head | long and narrow | short and round, big black eyes |
| Body | a python, heavy | a third thinner |
| Beside her | nothing | swords with **red tassels** |

## The swords

Swords people have dropped. No two alike, long and short ones, all worn plain steel. **Each has a short red tassel,** so that they are found at once and belong together.

| Sword | What it is | Comes with |
|---|---|---|
| 1 | a long straight sword, the one that fences for her | level 6 |
| 2 | a short straight sword | level 6 |
| 3 | a bandit's sabre, our `Sabre` | level 6 |
| 4, 5 | a broad old sword, a slim one with a chipped edge | tier 2 |
| 6, 7 | a broken one, half as long, and a child's wooden sword | tier 7 |

- **Never on her and never in her.** At least 0.4 m of air between steel and scales. phish on blades in a snake's back: "i was confused at first whats sticking out of the snake".
- They hang left and right of her neck, points down, their flat side to the player's eye, never between the eye and her head. Sword 1 is in front, half to the right, on guard.
- Each breathes in its own rhythm, 3 cm up and down. They turn towards whoever comes near before she does.
- Their length grows with her: 1.1 m at 2.2 m, 1.25 m at 3.6 m, 1.6 m at 8 m.
- **They move as if somebody held them.** A cut turns about the place where the hand would be, has a wind-up of 0.1 s, weight, and comes back into guard. Not one of them ever flies like an arrow, except in the end of key 3.
- **For the first stage three models are enough:** the long one, the short one and our `Sabre`, at two lengths each. The others come once phish likes how she fences.
- No light, no trail that glows. A thin white smear of moved steel for 0.08 s is all.

## Always

| | Rule |
|---|---|
| **Strike** | Sword 1 fences, 3 strokes in a row, 1.35 s: **0.7x**, **0.7x**, then a thrust for **1.3x** (balance damage 0.7x, 0.7x, 1.4x). The cuts reach 3.5 m, the thrust **5 m**. Each stroke carries her about 1 m along. Bites do a quarter more |
| **Parry** | Her swords catch the blow, not her body. A deflect rings, and sword 1 stabs back by itself for **0.5x**, if he is within 5 m. The time for it is as for all snakes |
| **Keep Strike pressed** | She wraps around him herself, up to 2 times (1.2x damage per second). **Sword 1 deflects the first attack of anybody else meanwhile,** from tier 2 on the first 2. It does not stab back |
| **Heavy attack** | by her size, as every snake. This is where she uses her body |
| **Price** | the weakest Strike of all, and she wraps only 2 times |

**Her steps are part of the fencing.** The direction key picks the stroke, without any timing:

| She moves | The stroke |
|---|---|
| towards him | she darts in, and the cut comes from above |
| sideways | she slides round him, and the cut comes flat from the other side |
| away | she draws back, and the cut goes upwards between them |
| always the third | the lunge: neck and sword stretch into one line |

phish asked after the first stage whether snakes cannot parry. With her one sees it.

### Which sword does what

| | Uses |
|---|---|
| Strike, parry, guard during a hold | sword 1. It never leaves her for a duel |
| 1 | swords 1 and 2. Sword 2 stays with her too |
| 2 | all the others: 1 at three swords, 3 at five, 5 at seven |
| 3 | sword 1. While she rides, the duels go on |
| T | all. The duels end, the swords come home first |

**During a hold** the swords leave her neck and stand 1.2 m from the man, points outwards. Otherwise steel would go through him or through her.

### When nobody is near

- **Strike with nobody within 5 m:** sword 1 fences the same three strokes in the air before her, where the player looks, and her head follows the point. So the key is never dead, and one can practise.
- **Somebody at 5 to 8 m:** she slides 3 m towards him with the first stroke.
- **After 6 s of rest** a sword nudges her, and she nudges back. Later, if phish likes her: two short ones fence with each other, one lies down in the grass, one shows a slow form and she copies it with her neck.
- **Crawling:** they swim beside her like fish, points ahead. She turns, and they lean into the bend.

## Keys

1x is one basic cut, 10 damage and 10 balance damage.

| Key | Name | Rule | Labels |
|---|---|---|---|
| 1, 12 qi, martial | **White Snake Flicks Its Tongue** 白蛇吐信 | 2 swords thrust side by side through all enemies in a line, 3 times. The third causes **Launch** | AoE, 7 m line. Damage 1.3x, balance damage 1x per thrust |
| 2, 22 qi, spell | **Masterless Swords** 無主之劍 | Send a sword at each of up to **3** enemies within **10 m**. For **2 s** they have to fence with it and cannot attack you | Multi-target, 3 enemies. Damage 0.7x, balance damage 0.8x, 2 times each |
| 3, 16 qi, martial | **Ride the Sword** 御劍飛行 | Ride a sword for up to **12 m** and steer it. You are **Invincible** and cut all enemies in your way. At the end the sword flies on for 8 m | AoE, 12 m line. Damage 2.4x, balance damage 2x. The sword at the end: 1.4x |
| T, full bar, spell | **One Dance Moves the World** 一舞動四方 | Your swords dance around all enemies within **7 m**. After **2.4 s**, all cuts open at once | AoE, 7 m radius. Damage 9x, balance damage 12x. The strongest enemy: 13x |

**Together:** 2 keeps three men busy, and she has the fourth for herself: Strike, or hold him.

In another body the swords come for the skill and go again. 4 qi more, as for all special skills.

## Pictures: no two alike

| Skill | What strikes | Shape | Rhythm | Colour | The moment one remembers |
|---|---|---|---|---|---|
| White Snake Flicks Its Tongue | two swords, side by side: the fork of a tongue | a straight line, out and back | flick, flick, flick | steel, two red dots | her own small tongue does the same at the same time |
| Masterless Swords | one sword for each man | pairs, all over the place | three fights at once, each in its own time | sparks on steel | a man fences for his life, and nobody is there |
| Ride the Sword | a sword with a snake on it | a curve the player draws | one long rush | white body, red tassel, dust | a little white snake lies on a sword and flies |
| One Dance Moves the World | all swords, too fast to follow | rings within rings, she sits still in the middle | a storm, then nothing, then a beard falls | clear cold steel in the light of day | the men look at each other and think that nothing happened |

Not to be used here, because others have it: swords in fans, rows or by the hundred (Hundred Blades Return, Mountain of Blades), swords torn from the men (Feast of Blades, Closing Ring), a zigzag from man to man (Silk Thread Strike), night and stars (Two-Headed Snake), swords standing in the ground and a bell after silence (Mountain of Blades), a click after silence (Closing Ring), shadows round a man (Ten Steps), hats cut in halves (Silk Thread Strike).

## Beats

Seconds count from the key.

**White Snake Flicks Its Tongue**

| Second | What happens | Rules |
|---|---|---|
| 0 | Two swords lie down side by side at her cheeks, points ahead. Her neck draws back into an S. The eye goes 0.6 m aside, so that the line is not seen from its end | turns to where the line meets most |
| 0.16 to 0.50 | First thrust: 0.14 s out, **0.06 s still in the target**, 0.14 s back. Her tongue flicks | 1.3x on a line 7 m long and 1.2 m wide |
| 0.50 to 0.84 | Second, a little higher | 1.3x |
| 0.84 to 1.2 | Third: her whole front goes with it, and at the end the two **spring apart like the fork of a tongue** | 1.3x and Launch |
| 1.3 | They swing back into guard | free |

The blades are broad in this one, 7 cm, or two threads are all one sees.

**Masterless Swords**

| Second | What happens | Rules |
|---|---|---|
| 0 | She lifts her head and looks from one man to the next. Each look sends a sword | nearest first. Sword 1 stays with her |
| 0.25 to 0.45 | The swords arrive, stand before each man on guard for a tenth of a second, then begin | his attack breaks off (Interrupt) |
| 0.5 to 2.4 | Each man parries, gives way, is hit 2 times | he cannot attack her. She does what she likes |
| 2.4 | They come home, handles first | |

- She is free from 0.3 s on: the fight goes on without her.
- For the men `guard` and the flinches exist. New is one clip: going backwards with the sabre raised. Two men never fence in the same second of it.
- An archer strikes at it with his bow, a wolf snaps at it. An enemy who dies frees his sword for the next one.
- **One enemy alone:** a second sword joins, 2.8x in all. At three swords there is only one, 1.4x.
- **A boss** is not held. The swords strike him the same way, and one of them deflects his next attack within the 2 s.
- The same man again after 6 s at the earliest.
- **Start small:** Shadow-Shooting Sand nails 3 men for 1.8 s and is the strongest single key of all. If bots find this one weak, first 4 enemies, then 3 s.

**Ride the Sword**

| Second | What happens | Rules |
|---|---|---|
| 0 | Sword 1 lies down flat under her. She winds two loose loops round it, head at the point | Invincible |
| 0.2 | Off, 0.5 m above the ground, up to 11 m/s. Her tail streams behind like a ribbon | the direction keys steer, 150 degrees a second. Everybody within 1 m is cut once |
| 1.3 | She lets go and lands in a coil. The sword flies on 8 m, sticks, and comes back | 1.4x for whom it meets |
| 1.5 | | free |

- **One sword at every size.** It carries the front third of her, the rest streams behind.
- Without a direction key she goes for whom the player looks at. A wall ends it.

**One Dance Moves the World**

| Second | What happens | Rules |
|---|---|---|
| 0 | She coils up and lays her head down, as if to sleep. All swords stand upright round her | Invincible until 3.1. Others move at 0.3x |
| 0.4 | The first sword goes, then the next, then all. Wide rings between and around the men, a hand's breadth from their faces. Clothes and dust are drawn along | nobody is hurt, **nobody may fall yet** |
| 1.9 | They slow down, turn once more in the air and come home **one by one**, unhurried. The men still stand | |
| 1.9 to 2.4 | Silence. The men look at each other. One feels his chin | |
| 2.4 | The last sword comes to rest beside her. She yawns | |
| 2.45 | Beards, topknots, sleeves and hat strings fall. Then the blow, on all of them at once | 9x and 12x balance, the strongest 13x |
| 3.1 | She looks up | free |

The beard comes from a tale of the Tang dynasty: an old man dances with seven swords, and his guest only finds out at the mirror. The name comes from Du Fu's poem on a sword dancer.

If the half second of nothing feels long in play, shorten the dance and not the silence.

## Targets

| | she should reach |
|---|---|
| 6 bandits, all keys | wins 100%, health within 10% of the Black Iron Python |
| 3 bandits, Strike and parry only | more than bites alone, less than with the keys |
| Pale Abbot, all keys | not faster than the White Jade Python |
| 3 bandits, standing 5 m away and never parrying | she must lose. If not, Strike gets shorter first, then weaker |

## Sounds

`sword_hum` (one for each sword, very quiet, gone when it is away), `sword_guard`, `sword_cut`, `sword_thrust`, `sword_parry` (the clearest ring in the game), `tongue_flick` 3 times, `duel_out`, `duel_clash` (three fights, never in step), `ride_on`, `ride_wind`, `dance_wind`, `dance_home` (one soft note for each sword that comes home), `swords_home`. She herself: a small breath, no hiss. Without a man near, the swords ring softly when they touch.

## Story

- **She is one way the hatchling can turn out, a choice like the others.** No text says that she is more of an heir than they are.
- Before tier 4 no text says "sword snake", "saint" or "teacher" about her, and none of the strokes of the House of Yong stands in her moves.
- **Never an eighth sword.** The eighth stroke belongs to the ending.
- Du Fu's name never stands beside the name of T on a screen: it shortens his line 一舞劍器動四方, so it is no quotation.
- She has nothing to do with the White Snake of West Lake: no lake, no umbrella, no scholar, no "Lady". 白蛇吐信 is an old name of a move and older than any game.
- What people say, from the lore thread: a bandit: "That is my sword!" Young Tao: "Nobody is going to believe me." Another bandit: "It is white! Do not breathe in!"
- When Abbot Suchen first sees her swords rise, the Abbot stops for one second. Elder Wen looks too long and pours tea. Neither says a word.

## What to build first

1. Her body with 3 swords that hang, breathe and follow. Strike with its steps, and parry. **phish can judge the idea from this alone.**
2. Masterless Swords, the picture nobody else has.
3. Key 1 and 3.
4. T, and the small games of the swords at rest.
