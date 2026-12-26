# King Cobra 過山峰: brief for Unreal

*2026-12-26. A design, the first of three that follow the Spirit Snake. The roadmap thread says when she is built. Every number is a start value for `Data/tune`, no bot has tried them. If you find a better picture, take it and tell the beast thread.*

**phish, 03:57 UTC,** on the card "Pick which snake from the beast book gets built next": "All three, in this order": King Cobra, Green Bamboo Viper, Crimson Eye Serpent. phish saw her keys as they stand in [NEXT_SNAKES.md](NEXT_SNAKES.md#king-cobra-過山峰). The seconds below are new and not judged.

**Built differently, 26 December, 12:46 UTC,** by the thread that builds her. Where this page says something else, this wins. The reasons stand in `docs/KING_COBRA.md` of wuxia-unreal, on `claude/project-thread-v4e2r8`:

- Bites and keys 1, 3 and T are a little slower than below. phish that morning: "some things are still a bit too fast especially base atk ... loses overview, loses impact".
- While she stands, a common blow counts 0.45x. Bots lost with her against six men.
- Key 1: 12 qi, and everybody within 2.5 m takes 2.2x. Key 2: 16 qi, 120 degrees. Key 3: 14 qi, leaps up to 8 m.
- So measured by bots, she is about as strong as the Midnight Snake against three and six men.

**In one sentence:** the black and gold king of snakes, who doesn't hide, but stands up until everybody is on his knees.

1x is 10 in the tables. What fans of the genre expect of her: `snakes/snakes-in-pop-culture.md` in the research folder.

## The five questions

1. **What does the player do?** The same keys as every snake, one press each. In a fight she stands up by herself.
2. **What do they see and hear in the first half second?** A black snake rises higher than the men and spreads her hood. Her skills begin with silence, not with a roar.
3. **Why play her and not another?** Venom is never lost: it goes from the dead to the living, and key 3 sets off all of it in a chain. The more men stand together, the stronger she is. Key 2 takes a whole group out of the fight for 2 s, and she is free after 0.9 s.
4. **How does somebody who has read nothing understand it?** They kneel. And poison jumps visibly from one man to the next.
5. **What does it replace or touch?** The pose in a fight is new for the body: until now every snake lies. Venom gets a second way to be used up.

## Her place

- **Tier 7,** from the Assassin Viper, beside the Midnight Snake. Deed: **kill 25 enemies with Venom.**
- 8 m long, 0.3 m thick, neck 0.7, as in [SIZES.md](SIZES.md). Her heavy attack is the one for slim bodies.
- **Royal Hood from the book is dropped as a separate trait.** Fear is her skill 2 now. The price from the book, 25% more damage to her neck, is dropped too: foes don't aim at parts of her.
- On the test stage: 8 m, all four keys, Venom Arrow to pick as her Breath.

## Body

- **Colour:** glossy black. Thin bands of old gold, worn, never shining like new. Belly dark bronze. Golden eyes with a slit.
- **The crown:** five to seven raised scales behind the brow that **grew there**. They lie back flat while she crawls and rise with the hood. Never a thing put on, never jewels.
- **The back of the hood is what the player sees.** It carries a large pattern in old gold, like the back of an emperor's robe. No real symbol and no writing.
- **The hood is flat and wide:** 3x the width of her neck, a third as deep. `FSnakeLook::Broad` widens a bone already. It opens in 0.12 s and closes in 0.5 s.
- **The head stays small.** The hood makes her large. phish disliked another serpent whose head was "so comically big".

### She stands

| When | Pose |
|---|---|
| No foe near, or sprinting | lies and crawls like every snake, hood shut |
| A foe within 10 m has seen her | in 0.4 s the front third rises: head at 2.2 m, higher than any bandit. The back two thirds lie in an open S and push |
| She walks in a fight | the standing part stays upright and leans into the way, the coils below do the walking |
| Dodge, heavy attack, hold | she goes down for it and stands again after |
| Struck | the standing part swings back and returns, later at the head than below |

- **Her reach and speed don't change with it.** Common blows count 0.45x while she stands, see the top.
- Below 5 m of length a third is too little: then her head is at a man's chest. She never comes that small in the game.
- **The eye:** it must see the men past her hood. It stands 0.6 m to the side of her neck. It does not climb when she rises. phish: "the camera randomly going up".
- The danger is a pole. She breathes, sways by a hand's breadth, and the head stays still in the air while the neck moves under it.

## Always: her poison goes on

When a man with Venom dies, his Venom leaps to the nearest one within 6 m. **It is seen:** a black, heavy splash with phosphor green in it goes over in a low bow in 0.25 s. No line, no beam. At most 9 in one man, 3 in a boss, as for all.

## Strike

Three bites, one press each, from above.

| | Seconds | What happens | |
|---|---|---|---|
| 1 | 0.34 | from the left, short, hood half open | 0.8x, 1 Venom |
| 2 | 0.34 | from the right | 0.8x, 1 Venom |
| 3 | 0.62 | she leans back, the hood opens wide, **stands for 0.10 s**, and comes down with the whole neck | 1.8x, 1 Venom |

**Hold** as every snake. **Parry:** the hood snaps open in front of her, the blade slides off its scales to the side. One low, dull sound.

## The keys

### 1, Down from the Heights 居高臨下

Martial. 14 qi. Single target, 6 m range. Damage 6x, balance 5x, Knockdown.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.35 | She rises to 3 m, slower and slower. The hood opens last | turns to whom the player looks at. A parry or dodge still breaks it off |
| 0.35 to 0.62 | ***hold.*** Nothing moves. He looks up. Her shadow lies on him | nothing stops her any more |
| 0.62 to 0.70 | She falls on him, all of her upper body behind the head | |
| 0.70 to 0.84 | ***hold in the blow.*** He is flat on the ground under her | 6x, Knockdown. Still for 0.14 s |
| 0.84 | The ground answers, those within 1.5 m stumble | `GroundAnswers`, `Wide` 0.4, `bFromMiddle` |
| 0.84 to 1.15 | She draws herself up out of the dust | free at 1.0 |

- This is her Autumn Wind: her own body, one stillness, one blow, no effect besides dust.
- If a snake of another body wears it, she rises from lying. So take the height from her length: 0.38 of it, 3 m at most.

### 2, Souls Scatter 魂飛魄散

Spell. 20 qi. AoE, 8 m cone, 70 degrees. Damage 3x, Knockdown.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.25 | The hood opens. **All sound goes away,** wind and voices too | |
| 0.25 to 0.35 | ***hold*** | |
| 0.35 to 0.50 | **The souls jump out of their backs,** each a pale, thin copy of that very man, mouth and eyes wide open | everybody in the cone, 6 at most |
| 0.45 to 0.90 | The bodies fold up like empty coats. They fall downwards, not away | Knockdown. They lie until 2.45 |
| 0.90 | | **free** |
| 0.90 to 2.30 | The souls hang 2 m up over their bodies, slanted back from her, and shake. They look at her wherever she goes | the bodies can be struck. Whoever is struck dead: his soul tears into smoke |
| 2.30 to 2.45 | They are pulled back in, feet first, each into his own body | |
| 2.45 | The bodies arch up from the ground once. The sound comes back in one blow | 3x |

- **The soul is his own model** in the pose he stood in, one pale see-through material, cold grey-white. Feet and hands run out into threads of mist. No light on it, no colour, no skull.
- Not funny: they don't wave and don't flutter. They are held by something and want away.
- **A boss** keeps his body. His soul comes out as far as the belt and he pushes it back in with both hands: Delay 1.0 s, 3x.
- Nobody else has this silence. It must be made by the sound thread and not by leaving sounds out.

### 3, Poison Against Poison 以毒攻毒

Spell. 16 qi. Single target, 6 m range, then up to 4 more within 6 m of each other. Bite 1x, then 1x for each Venom.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.20 | She draws back, a black drop on each fang | |
| 0.25 | The bite | 1x, applies 2 Venom |
| 0.25 to 0.42 | ***hold.*** She lets go. Under his skin it runs dark up to his neck | |
| 0.42 | **It breaks out of him as a fountain, 2 m high:** thick as oil, black, with phosphor green where it is thin | 1x for each Venom in him. All of it is used up |
| 0.42 to 0.67 | The crown of the fountain topples over towards the next man and falls on him | he gets 2 Venom |
| 0.67, 0.89, 1.08, 1.24 | He breaks out too. **Each one half a metre higher, each a little sooner, the last 4 m** | the same for each |
| 1.24 to 2.0 | It rains down in heavy drops. Dark puddles, 4 s | no damage any more |

- Free at 0.60. The rest goes on without her.
- So she always does something, also without Venom. With 9 in the first man it is her hardest blow on one: 1x and 9x.
- **Venom that has broken out does not leap** by her trait as well.
- Told apart from Venom Arrow, one wet strand, and Miasma, a mist: this one goes **up**, out of them.
- On screens the rule reads: *Bite an enemy and apply **2 Venom**. All his Venom bursts, applies 2 Venom to the next enemy within **6 m**, and bursts there too.*

### T, The King's Presence 王者威壓

Finisher, full bar. AoE, 12 m radius. Damage 10x, balance 16x. Boss 14x, balance 20x.

| Second | What happens | Rules |
|---|---|---|
| 0 to 0.60 | She rises as high as she can, 4 m. Hood and crown open. The light goes a step down | Invincible until 3.0. The others move at 0.3x |
| 0.60 to 0.80 | ***hold*** | |
| 0.80 | **The weight comes, first jolt.** Dust that hung in the air drops straight down. Weapons are dragged to the ground | everybody within 12 m goes down on one knee |
| 1.10 | **Second jolt.** The slabs crack and the courtyard sinks round her | both knees, hands on the ground |
| 1.40 | **Third jolt.** It is a bowl now, 1 m deep, its rim broken all round | foreheads down. One tries to look up and can't |
| 1.40 to 2.10 | **Silence. She looks round once,** slowly, from left to right | |
| 2.10 to 2.25 | ***hold.*** Her head goes back | |
| 2.25 to 2.33 | She strikes the middle of the bowl | |
| 2.33 to 2.50 | ***hold in the blow*** | **10x.** Everybody is pressed flat, and all loose stones jump to the height of a man at once |
| 2.50 to 2.80 | The stones fall. The dust runs up the walls of the bowl and over the rim | |
| 3.0 | She stands. The light comes back | free |

- **Only one large thing in the picture: she.** No giant snake, no ghost over her, no beam, no ring of light.
- **The bowl.** The real ground can't sink under everybody's feet without much trouble. Look first at how Swallow Mountains and Rivers makes land. The cheap way: the middle stays, and a **rim of broken slabs rises by 1 m at 9 to 12 m,** tilted inwards. From her eye it is the same picture, and nobody's feet change their height. It stays 6 s and sinks back.
- **A boss** goes down on one knee only, slowly, his weapon in the ground, and the slab under that knee breaks. That is the picture for the film. He has to **Kneel** by the rules if it empties his balance.
- An archer on a wall or a roof: his bow is torn down, he kneels up there.
- With all sound and effects off one must still see weight: heads, hands and weapons go down at the same moment in three steps.

## Told apart from what is built

| Built | Hers |
|---|---|
| Iron Tail Drop: a giant tail out of the sky, a line, men fly | Down from the Heights: she herself, one man, he is flattened |
| Heng and Ha: a roar and a wave of earth pushes them away | Souls Scatter: not a sound, and they drop where they stand |
| Shadow Fang uses up the Venom of one man | Poison Against Poison passes it on to five |
| Mount Tai Falls: a mountain comes down on them | The King's Presence: nothing comes down, they go down |
| Ten Thousand Snakes ends with a giant cobra out of the ground | Here one plays her. She is black and gold, that one is ink |

## Targets

| | she should reach |
|---|---|
| 6 bandits, all keys | wins 100%, health within 10% of the Midnight Snake |
| 1 bandit, then 6 | with six she needs less time for each man than with one. If not, her poison doesn't travel enough |
| 3, with 6 men and 1 Venom each | the first loses nearly all of his health, the next four about two thirds. Never all 6 with one press |
| Pale Abbot, all keys | not faster than the White Jade Python |
| Only one key pressed again and again | must not win against 6 |

## Sounds

`cobra_rises` (scales, no hiss), `cobra_hood` (one dull clap of leather), `cobra_bite` 3 different ones, `heights_still`, `heights_falls`, `souls_silence`, `souls_out` (one breath of many mouths, inwards), `souls_hang`, `souls_back`, `poison_bite`, `poison_burst` 5, each lower than the last, `poison_rain`, `poison_leaps`, `king_weight` 3 jolts, each deeper, `king_looks` (nothing but dust that trickles), `king_strikes`. **Her hiss is rare:** a real king cobra growls, deep in the chest. The takes `el_cobra_0` to `_3` are there already.

## Story

- She is one way the hatchling can turn out. No text calls her more of an heir than the others.
- People on the mountain roads say: when she crosses the pass, tigers leave the path. Her Chinese name means just that road.
- The men don't bow because they respect her. They can't help it, and it frightens them.
- 居高臨下, 魂飛魄散 and 以毒攻毒 are common sayings. 王者威壓 is a word of web novels. No native reader has checked them.

## What to build first

1. **How she stands, walks and is struck, with Strike.** If that looks like a pole, nothing after it helps.
2. Key 1, then T without the bowl: only the men who kneel. If that is already frightening, the bowl makes it great.
3. Key 3 with the leaping poison.
4. Key 2, because the souls need a material of their own.
