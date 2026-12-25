# The snake picks her skills

*2026-12-25. The design of the choice. Every skill with its numbers stands in [`snake_skills.csv`](../data/beasts/snake_skills.csv), written from `src/beasts/hand.ts`. The same as a page to look at and try: [Snake skill book](https://claude.ai/artifact/NTSSoGQ9aiG1EqJAAiyN5k), source in `/mnt/project-files/beasts/skill-page`.*

**phish, 01:15 UTC:** "like how we planned for humans to have multiple 1,2,3 and T skills to pick from, will it be the same for snakes? couldnt there be some standard skills and special skill and finishers aswell etc."
**phish, 01:18 UTC:** "players that like spell like skills more can go more into casting and martial arts cqb players can put more emphasis on that when setting up their snake skills, also, maybe give each snake a standard casting skill like, earth type gets earth projectgile, iron get iron projectile, and so on."

phish has not judged the page yet. 19:16 UTC, on healing: "with heal i didnt mean lifesteal ... maybe a few skills with lifesteal or snakes that have it idk, maybe small skillbool rework again". So a few have it: [Lifesteal](#lifesteal).

## One system with the swordsman

| | Swordsman | Snake |
|---|---|---|
| 1, 2, 3 | any three skills | any three skills, one Breath among them at most |
| T | one finisher, a full bar | the same |
| What you hold or are | a stance, with one rule | a body, with one rule |
| Always on | one inner art | one inner art |
| Changing | outside a fight, anywhere, for nothing | the same |
| At home | each skill has a line that works in its own stance | a special skill costs 4 qi less in its own line of bodies. That is its price in the tables, elsewhere it costs 4 more |

- **She keeps what she has learned.** An evolution takes no skill away and never changes her keys by itself. A card shows the new skill and asks for a key.
- Each skill has two variants, and one is worn.
- "Habit" of the Trails is now "inner art", the same word as for people.

## Where skills come from

1. **Breath**, one for each nature. A body teaches the Breath of its nature.
2. **Standard:** seven skills and two finishers that every snake learns by level. With the Breath that makes four spells and four martial skills.
3. **Special:** what a body teaches. Every first body has both kinds.
4. **Trails:** skills found in the world, open to every beast, from tier 3 on. Tier 2 is full of lessons already. They were written before these skills: Golden Cicada Skin, Miasma and Arrow Swallowing Breath have doubles there, to be sorted out before a Trail is built.

`snake_lessons.csv` says what each level of the first two tiers teaches. Spells and martial skills take turns. It differs from the run as built, where Miasma comes at level 4 and nothing martial before level 6. **On the test stage everything is open from the start.** Change the run only after phish has played the skills.

## The Breath of each nature

The same key and the same 12 qi. What differs is how it flies, whom it meets and what it leaves behind.

| Nature | Breath | How it flies | Good for | Weak at |
|---|---|---|---|---|
| Venom | Venom Arrow | straight through everybody | a row of men, preparing Shadow Fang | one man alone |
| Iron | Iron Gall | one heavy ball that bounds on from man to man and grows | guards, a loose group | saving qi |
| Jade | Jade Returns Whole | a stream of crystal scales, there and back to her | small groups, saving qi | bosses |
| Shadow | Shadow-Shooting Sand | low over the ground, at the shadow | keeping three men away | damage |
| Fire | Molten Iron Flowers | up in an arc, then down as rain | men who stand together | men who move |
| Earth | Siege Stone | rolls, grows, takes all off their feet | far away | close by |
| Water | Water Wears Through Stone | a jet for as long as the key is held | pushing a front back | attacks from the side |
| Thunder | Spring Thunder Wakes the Snake | does not fly. From the sky, at whoever attacks | saving her | bosses |

Where the names come from: 完璧歸趙, the jade that came home whole to Zhao. 含沙射影, a water spirit that spits sand at a man's shadow, and he falls ill. 打鐵花, molten iron thrown into the night sky at festivals. 水滴石穿, dripping water goes through stone. 驚蟄, the day in March on which thunder wakes the sleeping snakes. 鐵膽 is both the iron ball and "iron gall", courage. No native reader has checked the names.

**No two alike, so keep these apart:** Iron Gall is one round ball with rings of air. Blades belong to Hundred Blades Return, black sand to Closing Ring. The sand at the shadow is pale. A giant belongs to Iron Tail Drop, serpents of ink to Ten Thousand Snakes, a shadow that stands up to the Shadow Snake.

## The inner art makes the caster

With the same bite for everybody, a snake with three spells was the weakest of all: her qi was gone and she had to bite among nine men. So the inner art changes what stands between two skills.

| | Inner Pill Art 內丹功 | Small Heavenly Circuit 小周天 | Dragon Sinew Art 龍筋功 |
|---|---|---|---|
| For | caster | between | close fighter |
| Rule | Strike sends out her pill, 9 m, 0.8x every 0.55 s, 3 qi per hit | after a spell the next martial skill costs 70%, and the other way round. Each change heals 5% | after each martial skill a bite follows by itself, 0.8x, and gives 5 qi |
| Where she stands | 6 m away | comes and goes | among them |

The snake that raises a pill of light in her belly and lets it out under the moon is one of the oldest snake tales. Holding is the same with all three: hold Strike at a man in reach.

## Which skill needs which body

| | |
|---|---|
| Only with a second head | Twin Body Art, Two Dragons Seize the Pearl |
| Only with a belly | Bones After Three Years |
| Works anywhere, less without its body | Hundred Blades Return: always 4 scales. Feast of Blades: disarms, keeps no Blades. Molten Breath: no bonus for Blades |
| Has its own version | Shadow Fang of the Shadow Snake |
| All others | work the same in every body |

0.35x damage during skills belongs to the Iron bodies and not to their skills.

## Lifesteal

Flowers she carries heal every snake (healing thread, `docs/FEED.md` in wuxia-unreal). Lifesteal is for a few, and **a boss gives none**: when strong bites healed on the Pale Abbot, a bot that never defends beat him.

| Who | Share | Of what | Price |
|---|---|---|---|
| Shadow Snake, Assassin Viper, Midnight Snake, Lamp-Devouring Serpent | 50% | what an enemy loses while she is wrapped around him | she stays on one man while the others strike |
| Startled Snake Enters the Grass (martial, any body) | 30% | the damage of its bites | 14 qi, it was 12 |
| Chain Stratagem (spell, any body) | 50% | only what the chain passes on, not the first pull | 20 qi, 24 outside the Shadow line |
| Mountain-Devouring Serpent, as built | 3% of her health | each enemy she swallows | each makes her 6% slower |

**Why these.** The Shadow line had the weakest hands and gained nothing by wrapping around anybody. A snake that lives in the dark and drinks from one man at a time fits her, and it is one rule for the whole line. The two skills were among the weakest, one is martial and one a spell, so both ways to play have one.

**Not chosen:** Shadow Fang (at 50% the Shadow Snake kept 85% of her health against six men with it alone, 21% without, and every hatchling has it, so everybody would steal life). Great Silk Reeling (a finisher comes too seldom, it healed 5 to 8%). The Nine-Headed Serpent (she holds four at once and would heal four times). Iron and Jade: Iron takes less damage, Jade gives it back, both are strong already.

**Tried by bots** (`tools/offline/skill_bot.sh` at round-s10 with lifesteal added, 100 fights for each number, 25 December). How strong the men may be until she wins half of the fights, 3 men / 6 men. A difference under 10% is chance:

| | Her own hand | the same with lifesteal | Startled Snake on 3, before and with | Chain on 3, before and with | Both and the Circuit, before and with |
|---|---|---|---|---|---|
| Shadow Snake | 1.4 / 0.9 | 1.5 / 0.9 | 1.3 / 0.8, 1.6 / 0.9 | 1.4 / 0.9, 1.5 / 1.0 | 1.5 / 0.9, 2.0 / 1.1 |
| Assassin Viper | 1.4 / 0.9 | 1.5 / 1.0 | 1.3 / 0.8, 1.5 / 0.9 | 1.2 / 0.8, 1.4 / 1.0 | 1.6 / 0.9, 1.9 / 1.1 |
| Black Iron | 2.2 / 1.3 | none | 1.9 / 1.3, 2.4 / 1.5 | 2.3 / 1.4, 2.1 / 1.4 | 2.4 / 1.4, 3.0 / 1.9 |
| White Jade | 3.5 / 1.7 | none | 2.0 / 1.2, 2.2 / 1.5 | 2.9 / 1.7, 3.6 / 1.6 | 1.9 / 1.0, 2.7 / 1.3 |
| Two-Headed Snake | 3.6 / 1.8 | none | 2.3 / 1.2, 2.6 / 1.3 | 4.0 / 1.5, 3.6 / 1.8 | 1.9 / 1.0, 2.1 / 1.4 |

These were measured with Startled Snake at 12 qi. At 14 qi Black Iron comes to 2.1 / 1.5 with it on 3 and to 2.9 / 1.8 with both and the Circuit, while the Circuit with her own hand gives about 2.8 / 1.7. White Jade and the Two-Headed Snake stay better off with their own skills. **Not tried:** men tougher than bandits, wolves and archers, and the valley, where flowers heal as well.

## Measured

Tried in the game's own rules (`wuxia-unreal`, branch `claude/project-thread-pyzy87`, 2026-12-25), 2.2 m long, by a bot that parries or dodges two of five attacks, three of four of the Abbot's. **The new skills were simple versions:** hits at the right moment and distance, with no flight time and no variants. The trial code is not fit for the game. It lies in `/mnt/project-files/beasts/skill-page/trial.patch`, for that branch at b94b11b4. The numbers are start values, nothing more.

| Body | Path | 1, 2, 3, T | Nine bandits, 60 fights | Pale Abbot, 20 fights |
|---|---|---|---|---|
| Shadow Snake | caster | Sand, Wine Cup, Miasma, Ten Thousand Snakes | 100%, health 55 | 95%, 89 s |
| | between | Miasma, Ten Steps, Autumn Wind, Ten Thousand Snakes | 100%, 69 | 100%, 77 s |
| | close | Ten Steps, Python Turns Over, Startled Snake, Great Silk Reeling | 97%, 71 | 100%, 58 s |
| Black Iron | caster | Iron Gall, Tail Drop, Closing Ring, Ten Thousand Snakes | 100%, 61 | 100%, 67 s |
| | between | Iron Gall, Closing Ring, Plough, Mount Tai | 82%, 54 | 100%, 62 s |
| | close | Startled Snake, Plough, Python Turns Over, Mount Tai | 100%, 79 | 100%, 57 s |
| White Jade | caster | Jade, Mirror Scales, Cicada Skin, Ten Thousand Snakes | 100%, 72 | 100%, 77 s |
| | between | Jade, Silk Thread, Cicada Skin, White Rainbow | 92%, 64 | 100%, 72 s |
| | close | Silk Thread, Autumn Wind, Startled Snake, White Rainbow | 92%, 64 | 100%, 68 s |

What about 400 random sets showed before that:

- **Silk Thread Strike was in all of the ten best sets against nine bandits,** with 12 qi in every body. This is why a special skill costs 4 qi more away from home.
- Random casters won 73%, random close fighters 87%, random sets between about 50%. Between needs a hand that fits together, more than the others do. If it stays weak in play, raise the 5% of its inner art first.
- Against the Abbot close fighters need about 63 s, casters about 80 s. That is the price for standing 6 m away. The Abbot's far attacks decide whether it is fair: play it.
- Weak in a hand on their own: Venom Arrow against nine, and Iron Gall and Chain Stratagem without a second skill for many.

**The rule for later:** the best set may beat the middle one by a tenth, no skill may stand in more than half of the ten best, and a hand of spells and a hand of martial skills must both be among the good ones. The nine sets do not meet the first part yet.

## Building it

Played on the test stage today: the choice itself, the inner arts, 24 of the 28 skills in the table. What is missing: Snake in the Wine Cup, and the Breaths of fire, earth, water and thunder. No variant is built. Later bodies bring skills of their own, whose words and numbers live in the game (`LineOf` in `Rules/Pythons.cpp`, `Data/tune/pythons.csv`); the page shows them.

Each new skill gets a brief of its own before it is built, with the five questions of `docs/QUALITY.md` in wuxia-unreal.
