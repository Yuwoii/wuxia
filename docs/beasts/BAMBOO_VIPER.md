# Green Bamboo Viper 竹葉青: brief for Unreal

*2026-12-26. A design, the second of the three after the Spirit Snake, built after the [King Cobra](KING_COBRA.md). Every number is a start value for `Data/tune`, no bot has tried them. If you find a better picture, take it and tell the beast thread.*

**phish, 03:57 UTC:** "All three, in this order". phish saw her keys as they stand in [NEXT_SNAKES.md](NEXT_SNAKES.md#green-bamboo-viper-竹葉青). The seconds below are new and not judged.

**Too fast is a fault, phish, 26 December, 06:04 UTC,** after version 11: "some things are still a bit too fast especially base atk and stuff for the small snake. loses overview, loses impact". This page is older than that. So take its seconds for Strike as the shortest allowed, and make them longer when in doubt.

**In one sentence:** a cold, polite killer in leaf green who brings her own bamboo, strikes from above and is gone again.

1x is 10 in the tables.

## The five questions

1. **What does the player do?** One press each. Key 1 brings bamboo. Beside a stem, Strike goes up and comes down by itself. No key for climbing.
2. **What do they see and hear in the first half second?** Stems shoot out of the ground, and leaves begin to rustle.
3. **Why play her and not another?** Between two bites she is out of reach. She is the only snake who fights from above, and the only one who builds the place she fights in.
4. **How does somebody who has read nothing understand it?** She throws men into the air with stems, and then runs up one.
5. **What does it replace or touch?** Strike needs a case of its own beside a stem. The bamboo of the valley should count as stems too.

## Her place

- **A first body, level 6,** beside Black Iron Python, White Jade Python, Shadow Snake and Spirit Snake. 2.2 m long, 0.055 m thick, 3 m at tier 3. On the test stage 3 m.
- **The deed that brings her earlier: kill 5 enemies with Venom.** Level 6 brings her anyway. The deed in the book needs bamboo and is dropped.
- Later bodies: Assassin Viper, then King Cobra or Midnight Snake.
- The table still has her at tier 3. It changes when her version begins, by the beast thread.
- T comes at level 8.

## Body

- Bright leaf green, a fine yellow-white line along the flank, the last sixth of the tail rust red. Yellow eyes with a slit.
- An arrow-shaped head on a very thin neck: the head 1.9x as wide as the neck, and no larger.
- **Scales one can count.** She is thin, so without them she is a tube. The keel on each scale catches the light.
- She is never in a hurry. After a kill she wipes nothing, looks at nobody and goes on.

## The stems

| | |
|---|---|
| Size | 5 m high, 9 cm thick, leaves only in the upper half |
| How long | 10 s, then they wither from the top and sink back within 1 s |
| How many | 8 at most. A ninth makes the oldest wither |
| What stops them | nothing, they do no harm after they came up. Men walk between them. A common sabre blow notches one and the second cuts it, a heavy blow cuts it at once |
| Models | the grove has bamboo already, kind `bamboo` in `Data/tune/plants.csv`, which also opens before the camera |

- **They must bend.** A stem gives when she lands on it, when she leaves, and when a man falls against it. One that stands stiff kills every skill of hers. Bend them along a curve in the material, with the tip farthest.

**She on a stem:** with Strike within 3 m of one she goes up, whips half round the stem and comes down on a man **in the same press**, so that no press is without a bite. Then she sits on it, wound round it three times, head down, 3 m up. Moving, dodging or 1.5 s without a key bring her down. Up there a sabre doesn't reach her, but an arrow does. A stem that is cut drops her: Stun 0.5 s for her.

**The eye stays on the ground behind her place** and looks up by 12 degrees at most. phish: "the camera randomly going up".

## Always

From a stem she strikes 2 m farther and applies 2 Venom instead of 1. On open ground her bites deal 25% less damage.

## Strike

| | On the ground | From a stem |
|---|---|---|
| 1 | 0.26 s, a short bite, 0.8x | she drops on him, bites his neck, is up again: 0.55 s, 1.4x |
| 2 | 0.26 s, from the other side, 0.8x | from the next stem if there is one |
| 3 | 0.45 s, a leap past him with a bite, 1.4x | she hangs by the tail and swings through two men, 1.8x each |

**Hold:** from a stem she pulls him up by the neck, his feet a hand's breadth above the ground. He weighs on the stem, and it bows. Heavy ones and bosses stay on their feet. **Parry:** the blade goes into the nearest stem and sticks for 0.4 s. Without a stem: as every snake.

## The keys

### 1, Bamboo Shoots After Rain 雨後春筍

Spell. 14 qi. AoE, 8 m line, 2.4 m wide. Damage 3x, balance 4x, Knockdown.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.20 | She presses her chin to the ground. The earth swells in five places, wet and dark | |
| 0.20 to 0.28 | ***hold*** | |
| 0.28, then every 0.07 | **A shoot breaks out, thick as a thigh and pointed,** and is a stem of 5 m within 0.12 s. Its brown sheaths burst off | whoever stands there flies up 2 m |
| 0.60 | The last. All five sway, leaves rain down | |
| 0.70 | | free |

- Shoot first, stem after: the brown point is what hurts, the green is what stays.
- They come up under men, if there are any beside the line within 1 m, and otherwise evenly.

### 2, Splitting Bamboo 勢如破竹

Martial. 14 qi. AoE, 6 m, half a circle. Damage 4x, Knockdown. Then a bite on the next man, 2x, 2 Venom.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.15 | She is on the nearest stem within 5 m. Without one a stem comes up under her | |
| 0.15 to 0.55 | **She pulls its tip down to the ground behind her.** It groans, fibres crack, it trembles | a parry still breaks it off |
| 0.55 to 0.70 | ***hold.*** Bent like a bow | nothing stops her now |
| 0.70 to 0.82 | **She lets go of the ground, not of the stem.** It lashes round through half a circle at the height of a chest | 4x, Knockdown, Knockback 3 m |
| 0.76 to 0.80 | *still* as it meets the first | 0.05 s |
| 0.82 to 1.05 | It throws her off its tip, flat over the ground, at the nearest one who still stands | 2x, 2 Venom |
| 1.15 | The stem swings out, split along its length | free. This stem is used up |

- The crack of the splitting stem is the sound of the skill: dry and loud as a whip.

### 3, Flying Leaves 飛花摘葉

Martial. 16 qi. AoE, 5 m radius round the player's target. Damage 3x, 1 Venom.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.25 | She shakes the stem, or brings one. **Every leaf comes off all stems within 10 m** | |
| 0.25 to 0.60 | They drift over the men, broad and slow, as in autumn | |
| 0.60 to 0.85 | ***hold.*** They stop in the air. **All turn their points at the men, at the same moment.** The rustling ends | |
| 0.85 to 0.97 | They strike, all at once | 3x, 1 Venom |
| 0.97 | They stick in the ground, in shields, in stems. Bare stems | free at 0.90 |

- **Leaves, and no lines.** Each is 25 cm long and 3 cm wide, one can see its rib. 60 to 120 of them, 8 to 12 for each man. No trails of light.
- They stay stuck for 5 s, that is half of the picture.

### T, Sea of Bamboo 竹海

Finisher, full bar. AoE, 12 m radius. Damage 10x, balance 14x. Boss 14x, balance 18x.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.50 | She sinks into the ground between the slabs. It trembles | Invincible until the end. The others move at 0.35x |
| 0.50 to 1.10 | **A whole forest rises,** from the middle outwards, 60 stems, 9 m high. The light turns green, bands of sun fall through | nobody can leave, the men bump into stems |
| 1.10 to 1.60 | ***Silence.*** Only leaves. The men stand back to back | |
| 1.60 | **One stem shakes. A man is pulled up out of the picture.** His sabre falls down alone | 10x |
| 2.10, 2.50, 2.82, 3.07, 3.26, 3.40, 3.50 | Another stem, another man, faster each time | the same. If men are left over, the last blow takes all of them |
| 3.50 to 3.75 | ***hold.*** Nobody is left standing. Leaves sink | |
| 3.75 to 4.1 | They fall down, all of them, one thud after the other | |
| 4.1 to 4.6 | The forest withers to straw and falls to dust. She lies there as if nothing had been | free at 4.1 |

- **The player hardly sees her:** a green band between two stems, a red tail. One sees what happens to the men.
- **A boss** isn't pulled up. All eight blows go through him, from eight sides, 1.75x each. He strikes at stems and cuts some down.
- With fewer than eight men the blows go round again, 1x each after the first. One man alone dies of the first: then it ends there.
- Told apart from A Thousand Miles Without a Trace of the Assassin Viper: there the eye is shut and it is dark, six bites at once in the black. Here it is bright, one waits, and they vanish upwards.
- 60 stems with one model, one draw. In the shade of real trees keep the light as it is there.

## Targets

| | she should reach |
|---|---|
| 6 bandits, all keys | wins 100%, health within 10% of the Shadow Snake |
| 6 bandits, only on open ground, no key 1 | clearly worse. If not, the stems are only decoration |
| 3 archers | she must come down for them. If not, arrows are too weak against a stem |
| Pale Abbot, all keys | not faster than the White Jade Python |
| Only one key pressed again and again | must not win against 6 |

## Sounds

`shoot_swells`, `shoot_breaks` 5 different ones (wet, then wood), `stem_climb` (scales on smooth wood), `stem_gives`, `stem_cut`, `viper_bite` 3, `split_pull` (a long groan), `split_crack`, `leaves_off`, `leaves_stop` (nothing), `leaves_strike` (many small dry thuds), `sea_rises`, `sea_silence`, `sea_shakes`, `sea_pulls`, `sea_falls`, `sea_dust`. `creak` and the loop `bamboo` exist. She herself makes hardly a sound, and never hisses.

## Story

- One way the hatchling can turn out, a choice like the others.
- Keep away from Xiaoqing, the green snake girl: no sister, no scholar, no lake, no human shape.
- Her Chinese name means bamboo leaf green. It is the name of the real snake, and also of a spirit that people drink. No joke about it in the texts.
- 雨後春筍, 勢如破竹 and 飛花摘葉 are common sayings. 竹海 is what people call a great bamboo forest. No native reader has checked them.

## What to build first

1. **The stems that bend, and Strike from them.** The whole snake hangs on this.
2. Key 1, then 2.
3. T, because it is made of the same stems.
4. Key 3.
