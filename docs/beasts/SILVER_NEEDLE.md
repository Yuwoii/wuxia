# Silver Needle Snake 銀針蛇: brief for Unreal

*2026-12-28. A design, brainstormed with phish, built after the water snake. Every number and second is a start value for `Data/tune`, and no bot has tried them. If you find a better picture, take it and tell phish what changed.*

Research: `snakes/silver-needle.md`

**In one sentence:** a queen in dark old silver who never hurries, and whose two long needles do the killing for her.

1x is 10 in the tables.

## What phish said

- 28 December, 03:57 UTC: "dont make silver too thin tho, should be rather elegant than too thin, like a elegant queen that has some bite."
- 04:33, on the first pitch: "2, instead of her dashing, make two pins swirl around eachother forming a deadly spinning duo that shoots forward. for T, make the 2 needles become qi enhanced and guided weapons swirling around stabbing everyone, like the whistle needle control guy from marvels but its 2 needles and they leave a trail and ripple navigating and accelearting smoothly and deadly trhough the people and make the needle go into the loyal subjects forehead instead"
- 04:45: "no steering, autoseek and destroy for the needles"
- 04:47, asked whether anything is off about her normal attack, her look or key 1: "nop sounds good"

**Approved in words:** the needles that turn black, the look, Strike, 1, 2, 3 and T. **Claude's, not judged:** every number, the names of the skills, hold, parry, deed and sounds. The end of T was shown to phish, who said nothing against it.

## The five questions

1. **What does the player do?** One press each. No aiming: every needle finds its man.
2. **What do they see and hear in the first half second?** Her head hardly moves, a silver scale is gone from her crown, and a man falls to his knees.
3. **Why play her and not another?** She works from a distance without moving, she makes a man fight for her, and what she has begun goes on by itself.
4. **How does somebody who has read nothing understand it?** A bright needle sticks in a man. It turns black. He falls.
5. **What does it replace or touch?** Men who strike other men (key 3) are new in the rules. Her rule in the book, piercing a row with her own body, is dropped: her needles do that now.

## One theme through everything

**She stays still, and the needles work.** All her needles are the long scales of her crown. They leave it, and they come back to it. Few needles, never a rain.

**The black needle.** Silver that touches poison turns black. A needle that sticks in a man turns black from the tip upwards, over 6 s. When it is black to the end, he falls.

| | |
|---|---|
| Damage of a black needle | 2x, Knockdown |
| Most in one man | 5 |
| Bosses | 2x, no Knockdown |
| Where it shows | on the needle itself, 25 cm of it stand out of him. No bar, no number, no ring |

- Each needle has its own clock. If several turn black together, that is one fall and one sum.
- Black silver is dull and dark, like an old spoon. Not oil, not liquid, no dripping: phish on black poison, 26 December: "like crude oil".

## Her place

- **Tier 9**, as in the book, from the King Cobra, the Midnight Snake or the Red Thread Snake. On the test stage 9 m, all four keys.
- **The deed stays:** open 25 fights with a strike from hiding or from the coiled guard.
- The table (`src/beasts/snake.ts`) still has her old look and rule. It changes when her version begins, by the beast thread.

## Body

- **9 m long, 0.20 m thick.** The book had 0.09. That makes her Slim and no longer a Cord. A slender neck, the fullest part a little before the middle, and a long tail that ends as fine as a needle.
- **She carries her neck high and curved,** also when she crawls. That line says queen more than any ornament.
- **Dark old silver:** nearly black between the scales, bright only on their edges, where it is worn. Dull on the flanks. She must never look like chrome, and never pale: the White Jade Python is the pale noble one.
- **The crown:** nine long narrow scales behind her head, laid back like hairpins. The two longest are the twin needles. The player sees her from behind, so this is what they look at. A scale that is away leaves a gap one can see.
- Eyes: pale grey, half shut. She looks at nobody whom she has finished with.
- Told apart: the King Cobra has a hood and a crown of short gold scales that stand up. This one has no hood, and hers lie back.

**The twin needles** are as long as a forearm, 45 cm, and as thick as a finger. A true needle would not be seen at the distance of the game. The small ones are 30 cm.

## Strike

| | Seconds | Damage | |
|---|---|---|---|
| 1 | 0.45 | 0.8x | A short, exact bite from her high neck, like a fencer. It leaves a needle |
| 2 | 0.45 | 0.8x | The same from the other side. It leaves a needle |
| 3 | 1.10 | 2x | Her head goes back, ***hold*** 0.15 s, then both fangs. **All needles in him turn black at once and burst out**, 2x each |

- Together 7.6x in 2.0 s on one man. The yardstick in `docs/TEAM.md` is 8.9x in 2.2 s.
- Here she has her bite. The first two are cold, the third is not: his body arches, black splinters of silver fly out of him, and her neck is high again at once.
- These seconds are slow on purpose. phish, 26 December, on the small snake: "loses overview, loses impact".
- **Hold:** as every slim snake. A needle goes into his neck and he stops struggling.
- **Parry:** the blade meets the crown and slides off with one clear tone. A needle stays in the hand that held it.

## The keys

### 1, All Bow Before Her 俯首稱臣

Martial. 14 qi. Multi-target, up to 6 enemies within 9 m. Damage 0.5x and one needle each. Kneel for 2 s.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.25 | She lifts her head and looks over them | |
| 0.25 to 0.35 | ***hold*** | |
| 0.35 | One short turn of the head, as if she had seen enough. The small scales leave the crown | |
| 0.35 to 0.60 | One needle to each man, low, from the nearest to the farthest | 0.5x, one needle |
| on each hit | **The knee gives way.** He goes down in front of her, his weapon point in the ground, his face towards her | Kneel, 2 s |
| 0.60 | The last knee meets the ground. For a breath nobody moves | free |

- The men make this skill, not the needles. **They must kneel towards her,** not where they happened to look.
- A boss doesn't kneel. He takes 2x balance damage and the needle.
- It is an opening and not a killer: 2 s in which she can choose.

### 2, Wing to Wing 比翼雙飛

Spell. 16 qi. AoE, 12 m line, 2 m wide. Damage 4x, Knockdown.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.25 | The two longest hairpins slide out of the crown and stand in the air on both sides of her head | |
| 0.25 to 0.70 | **They begin to circle each other,** wide and slow, then closer and faster, until they are one spinning drill, half a metre wide | |
| 0.70 to 0.80 | ***hold.*** It hangs before her and only turns. The sound goes away | nothing stops it now |
| 0.80 to 1.15 | **It shoots through the whole row.** The air twists behind it, and dust is pulled off the ground in a spiral | 4x, each man once |
| on each hit | He is turned round himself once and falls. The drill doesn't slow down | Knockdown |
| 1.15 to 1.60 | At the end the two part, turn outwards in two wide curves and slide back into the crown | free at 1.15 |

- **Two needles must be seen,** not one drill: at the start, and again at the end.
- The twist is bent air and dust. No blue spiral, no line of light.
- Needles already in a man turn black at once when the drill goes through him. So 1 and then 2 belong together.

### 3, Loyal Subject 忠臣

Spell. 18 qi. Single target, 10 m range. A common enemy fights for you for 8 s.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.30 | She looks at one man. A single needle rises from the crown | the player's target |
| 0.30 to 0.40 | ***hold*** | |
| 0.40 to 0.55 | **It goes into his forehead** and stays there | |
| 0.55 to 1.10 | He freezes. His arms sink, his head drops | he cannot be struck by anybody |
| 1.10 to 1.40 | **He lifts his head and turns round to his friends** | she is free at 0.55 |
| until 8 s | He fights them with his own weapon and his own blows, at 2x damage. Those near him turn on him | |
| 8 s | The needle is black to the end. He stops in the middle of a step and falls | he dies |

- The needle in his forehead is his clock. It has to be seen from the front and from the side, so it stands out by 25 cm.
- He makes no sound any more. His friends do.
- If nobody else is left, he turns to her, bows his head and falls. The fight does not wait for the 8 s.
- **Bosses and elites cannot be turned:** Stun 1.5 s, 3x damage and one needle.
- One subject at a time. A second needle lets the first one fall.
- Strikes and skills of hers go past him.

### T, Threading the Needle 穿針引線

Finisher, full bar. AoE, 12 m radius. Damage 10x, balance damage 14x. Boss 14x, balance damage 18x.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.60 | The twin needles rise out of the crown, slowly. Qi runs into them: the dark silver becomes bright from the inside, the air round them trembles | Invincible until the end. The others move at 0.35x |
| 0.60 to 0.80 | ***hold.*** Side by side, points towards the men | |
| 0.80 | They are gone, and dust jumps where they stood | |
| 0.80 to 3.60 | **They hunt.** One goes high while the other goes low. They curve through the crowd in long smooth lines, slower in the turn, faster out of it, and each pass is faster than the last | each finds the nearest man it hasn't pierced yet, then begins again. About 14 passes |
| on each pass | A dull stab, a ring of bent air from the place, he jerks in the direction of flight and stays on his feet | nobody dies before the end |
| from 0.80 | **Their trails stay hanging in the air** between the men | |
| 3.60 to 4.00 | They come back in one wide curve and slide into the crown, left, then right | |
| 4.00 to 4.35 | ***Silence.*** Everybody stands. The trails hang between them | |
| 4.35 | **All trails snap shut at once** | 10x to all |
| 4.40 to 4.90 | They all fall together. She lowers her eyes | free at 4.70 |

- **The flight carries this skill.** One curve without corners from the first man to the last. The speed changes smoothly and never jumps. Draw both ways from above, on one sheet, before anything is made in Unreal.
- **They choose for themselves, the player doesn't steer.** No aim, no mark on the ground.
- **She doesn't move, and she stays in the picture.** Her eyes and a hand's breadth of her neck follow the needles. The camera goes back until all men are in it. No cuts, no circling.
- **One man alone, or a boss:** both circle him, always on opposite sides, and pierce him by turns. 14 passes, then the end.
- **The trail** is as thick as an arm: torn air with dark silver splinters in it, uneven, open at the edges. phish liked how the cuts of the Spirit Snake stay and then snap shut. Do it in that way, in her matter: no star blue, no black rift.
- Men walk at 4 m/s. The needles steer until they hit.

## Told apart from what we have

| | |
|---|---|
| Spirit Snake | Her swords slash, stand on guard and are driven down from above. The needles only fly and pierce, and nothing comes from the sky |
| White Jade Python, Silk Thread Strike | She goes through them herself, and a thread pulls them off their feet. Here she stays, and the trails pull nobody |
| Green Bamboo Viper, Flying Leaves | Many leaves, one blow. Here two needles, many passes |
| Crimson Eye Serpent | Men who stand still are stone there. Here they kneel, breathe and look at her |
| King Cobra | The cobra rules by force, stands up and hisses. The queen makes no sound |
| The arrow in the film phish named | No whistle, no arrow, no red line. Only that it flies by itself and doesn't stop |

## Watch out

- **Key 3 is the most work.** A foe who is struck by foes, who strikes them, and whom she doesn't count as an enemy. Nothing in the rules does that so far. Build it so that a foe has a side, not as a special case of hers.
- When the fight is counted as won, he must not stand in the way: the last enemy falls, so does he.
- A thin bright thing on bright sand is not seen. The needles need their dark side.
- Strike, 1 and 3 all put needles into men. Too much of it, and key 1 alone wins the fight: see the targets.

## Targets

| | she should reach |
|---|---|
| 6 bandits, all keys | wins 100%, health within 10% of the Midnight Snake |
| 6 bandits, only key 1 again and again | must not win |
| 6 bandits, only key 3 again and again | must not win |
| 1 then 2 against 6 | clearly better than 2 alone |
| Pale Abbot, all keys | not faster than the King Cobra |

## Sounds

`needle_leaves` (a thin scrape, silver on silver), `needle_knee` 3, `kneel` 4 (cloth, knee, weapon on stone), `needle_blackens` (hardly there, a slow creak), `needle_falls`, `twin_circle` (two tones that come closer until they are one), `twin_hold` (nothing), `twin_flies`, `twin_home`, `subject_needle`, `subject_wakes` (a breath in), `subject_falls`, `thread_rise`, `thread_pass` 6 (dull, never the same twice in a row), `thread_silence`, `thread_shut` (one dry snap), `queen_bite` 2, `queen_bursts`. She never hisses.

Every hit goes through the shared base impact (`docs/EFFECTS.md` in yuwoii/wuxia-unreal, "Every hit").

## Story

- One way a snake can turn out, a choice like the others.
- From the book: "Its bite is as fine as a needle prick. Physicians have mistaken it for the work of a hidden weapon."
- 俯首稱臣, 比翼雙飛 and 穿針引線 are common sayings: to bow one's head as a subject, to fly wing to wing, to thread a needle. No native reader has checked them. 比翼雙飛 is said of lovers, which suits two needles that are never apart.
- Keep away from the needles of single novels: no red robe, no embroidery, no poison of bees.

## What to build first

1. **The black needle in a man,** with Strike. Everything hangs on it being readable from the player's distance.
2. Key 2, then 1.
3. T, with the flight of key 2.
4. Key 3, because foes with a side touch the most.
