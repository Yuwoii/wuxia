# The snake picks her skills: hand-over to the skill book

*2026-12-25. Material, not the design. The skill book's author designs the choice and makes the page. Forms, deeds and evolutions stay with the beast path. Everything marked "idea" is free to be thrown away.*

**phish, 01:15 UTC:** "like how we planned for humans to have multiple 1,2,3 and T skills to pick from, will it be the same for snakes? couldnt there be some standard skills and special skill and finishers aswell etc."
**phish, 01:18 UTC:** "players that like spell like skills more can go more into casting and martial arts cqb players can put more emphasis on that when setting up their snake skills, also, maybe give each snake a standard casting skill like, earth type gets earth projectgile, iron get iron projectile, and so on."

## The bodies and their nature

Built, or next to be built, until the story's end at tier 10. "Bolt" is an idea for the casting skill of that nature. All could share one rule (one line, about 12 m, 12 qi, as Venom Arrow) and differ in what is left behind.

| Body | Tier | Nature | How she fights | Bolt, idea |
|---|---|---|---|---|
| Hatchling Snake | 1 | **venom** | bites, holds, poisons | **Venom Arrow**, built: 2 Venom |
| Shadow Snake | 1, level 6 | **shadow** | each kill hides her | a needle of shadow that nobody sees coming: works best on men who look away |
| Assassin Viper | 2 | **shadow and venom** | jumps on when she kills | the same, with Venom |
| Midnight Snake | 7 | **shadow, night** | puts the field into the dark | a piece of night: he sees nothing for 2 s |
| Lamp-Devouring Serpent | 9 | **night and the light she ate** | each death puts out a light | spits out one swallowed lamp, the only bright thing she has |
| Black Iron Python | 1, level 6 | **iron** | goes through them, nothing stops her | one heavy scale of iron: slow, breaks guard |
| Blade-Devouring Python | 2 | **iron, blades** | eats their weapons, wears them | the same scale. Her blades belong to Hundred Blades Return, which is physical |
| Molten Iron Python | 7 | **fire and metal** | pours iron over them | a drop of molten iron: **Burn** |
| Mountain-Devouring Serpent | 9 | **earth, stone** | breathes them in, spits out bones | a rock that rolls on |
| White Jade Python | 1, level 6 | **jade, light** | lets them strike and gives it back | a splinter of light that jumps from man to man |
| Two-Headed Snake | 2 | **jade, two of everything** | the second head bites by itself | one bolt from each head |
| House Guardian Snake | 7 | **jade, wood or earth: open** | her ring moves with her and stops arrows | open |
| Nine-Headed Serpent | 9 | **marsh: water and venom** | bites three at once | nine small ones |

The other 31 stay on paper. Their nature follows the ways in [forms.csv](../data/beasts/forms.csv): water (Azure Water Snake, River Serpent, the flood dragons, True Dragon), cloud and thunder (Soaring Serpent, Black Rain Serpent), venom (vipers, cobra), earth (Thousand-Pound, Mountain-Coiling and Earth-Coiling Python), light in the dark (Torch Dragon).

## What exists

| Skill | From | Type | Built? |
|---|---|---|---|
| Venom Arrow 12, Shadow Fang 16, Miasma 24 | every snake, levels 2 to 4 | spell | yes |
| T Ten Thousand Snakes | every snake, level 5 | spell | yes |
| Iron Tail Drop 12, Closing Ring 16, Mountain Plough 12, T Mount Tai Falls | Black Iron | Plough physical. The others are spells while she is young, a giant strikes for her | yes |
| Silk Thread Strike 12, Jade Mirror Scales 20, Golden Cicada Skin 20, T White Rainbow | White Jade | first physical, others spells | yes |
| Twin Body Art 24, T Two Dragons Seize the Pearl | Two-Headed | spell | yes, needs two heads |
| Feast of Blades 16, Hundred Blades Return 14, T Mountain of Blades | Blade-Devouring | 3 physical, others spells | next, [brief](BLADE_DEVOURING.md) |
| Molten Breath, Iron Statue, Bronze Pillar, Giant Elephant, mountain skills | [IRON_LINE](IRON_LINE.md) | mixed | no |
| Rolling Snake Throw 16: throws a man 9 m into the others | every snake from 1.8 m on | physical | rules yes, taken out of the run |
| Iron Tail Sweep, Serpent Ring Trap, Wild Cursive Serpent | old designs | physical, trap, physical | no |

**The gap:** nobody can fill 1, 2 and 3 with physical skills. The hatchling has none at all. A close fighter needs at least three standard physical skills and one physical finisher, and at least one of them before level 6.

**Ideas for the gap,** each a known move of the genre and unlike anything we have:

| Idea | Type | What |
|---|---|---|
| Rolling Snake Throw | physical | exists, see above. For a small snake a throw is a trip: he falls into the next man |
| Autumn Wind Sweeps the Leaves 秋風掃落葉 | physical | the whole body turns once, everyone round her loses his feet |
| Flight over Grass 草上飛 | physical | a dash through all ankles in 10 m |
| Earth Escape 遁地 | spell | into the ground, out again under somebody. The only skill that saves her and strikes |
| Soul-Snatching Gaze 攝魂 | spell | one man fights for her for 5 s. Bosses only Delay |
| a squeeze as a finisher | physical | the strongest enemy alone, no area. All finishers so far are for groups |

## Words and rules that are there already

- Swordsman ([ARTS](../ARTS.md)): 1, 2 and 3 hold any three skills he has learned, T one finisher, changed for nothing outside a fight. Each skill has one line that works only in its own stance.
- Beasts ([BEASTS](../BEASTS.md), "Trails"): any three skills, one finisher and one habit, changed at a shrine. **Make it one rule: outside a fight, anywhere, for nothing.**
- **The body is to a beast what the stance is to a swordsman.** So: every skill works in every body, and a special skill has one more line in its own body and in those that come from it. Example: Feast of Blades disarms anywhere, but only a snake with a Blade Ridge keeps the blades. This is an idea, but it makes both systems the same.
- An evolution takes nothing away. The new body brings its first skill at once and the others with the next levels. Her keys do not change by themselves: a card offers the new skill and asks for a key.
- Each skill has two variants, one worn at a time.

## How the Trails fit in

The eight Trails ([trails.ts](../../src/beasts/trails.ts)) are the third source, beside standard and special: **skills found in the world, open to every beast,** as the styles are for the swordsman. Mantis and Golden Toad from tier 2, Carp 4, White Crane 5, Quill Boar 6, Moth 7, Cicada 8, Ant 9. Each has three skills, a finisher and a habit. They were written before the spells and the pythons, so check them for doubles: Golden Toad swallows arrows, Moth has a cloud as Miasma has, Cicada has a husk as Golden Cicada Skin has. Nothing of them is built, and nothing should be before phish has played what is above.

## Balance

- 12 qi is worth about 2.6x to 6x damage, and what a skill does besides damage is paid from that. She has 40 qi, 1.6 come back each second, a bite brings 3.
- The six reasons to press a key are in [SNAKE_PATH](SNAKE_PATH.md#why-each-skill-is-worth-its-key). Each skill should be the best at one of them.
- Idea for the rule against one best set: play all sets of three against 3 and 6 bandits, archers, and the Pale Abbot. The best set may be at most 10% faster or healthier than the middle one, and no skill may sit in more than half of the ten best sets. An all-spell hand and an all-physical hand must both be among the good ones.
- Danger: Shadow Fang, Silk Thread, Miasma, Mirror Scales and Golden Cicada Skin each save her. Three of them together may make her untouchable. Test that hand first.

## Trying it in the game's own rules

In yuwoii/wuxia-unreal, branch `claude/project-thread-pyzy87` (read on 2026-12-25):

- `SkillOf` in `Source/Wuxia/Rules/Pythons.cpp` says which skill lies on which key. That is the one place for a chosen set. But `BeginSkill` and the test for Golden Cicada Skin in `StepSnake` ask it by the body's kind and pass by the snake's own set, so both need the longer call with `Rules` and the snake.
- What asks for the body and not for the skill: Twin Body Art and Two Dragons need the second head, Shadow Fang has its own version for the Shadow Snake, catching belongs to Jade and dragging to Iron.
- Bots: `tools/offline/film.sh pythons 6 <body>` plays 100 fights for each key alone and for all together. It knows when to press by the key number, so for sets it must know it by the skill.
- For the bare stage, the simplest swap is one key that steps through the skills on 1, one for 2, one for 3, one for T, with the name shown. The roadmap thread owns `tools/stage.ps1`.
