# Jiansheng: Path to Eternity. Roadmap

> **This is a guide, not the law.** phish on 2026-12-23: "make sure that its just a guide and not the ultimate source of truth in case
> any future thread or agent has a heavenly idea". If you have a better idea, follow [A heavenly idea](#a-heavenly-idea) and change this page.
> Where this page and the code disagree, the code is right. Where it and phish disagree, phish is right.

**Now, before anything else:** **the snake path.** Her fight against bandits, as good as we can make it, then each skill and each larger snake, all on a bare stage with plain blocks. The valley waits meanwhile (phish, 24 December). The swordsman waits until there is funding (phish, 2026-12-24, 16:34 UTC). See [One fight, finished](#one-fight-finished). **No new places, foes, chapters, bloodlines, sects or styles until phish likes that fight.**

**Snapshot:** 2026-12-24, 16:40 UTC, with the short order of work added on 2026-12-25. **Edition 3.** Steps 3a to 3c are built: the first run, from the first bandit to the Pale Abbot, as a swordsman or a snake, with levels, skills, archers, wolves and saves. **phish has not played it yet.** What phish says about it decides what comes next, and edition 4 follows then.
phish on the skills before that: "weird and empty and cheap". So **quality comes before new things**, and every feature passes one check before phish sees it: `docs/TEAM.md` in the private repository. **Every thread reads that page first.**
Unreal is the only game being worked on. **The browser game is on hold.** Edition 2 is in git at `3e84a52`, edition 1 at `9032b87`.

**The working title** is *Jiansheng: Path to Eternity* (phish, 2026-12-23, 23:18 UTC: "working title for now"). *The Unpainted Peak* is the browser game, which keeps its name.

**Two minutes to get going**

1. Read [Where we are going](#where-we-are-going) and [The order of work](#the-order-of-work).
2. Find your subject in [Who does what](#who-does-what). Cloud threads cannot open Unreal, so see what they can do instead.
3. Read [What must not break](#what-must-not-break) before you touch rules, saves or models.
4. Check `git log origin/main` and the open pull requests, since this page is always a little behind.

| Page | Answers |
|---|---|
| This one | Where we are headed, in what order, and why |
| `docs/TEAM.md` in the private repository [wuxia-unreal](https://github.com/yuwoii/wuxia-unreal) | **How we work:** who owns which files, the way of a feature, the check before phish. It wins over this page on both |
| `docs/BUILDING.md` in the private repository [wuxia-unreal](https://github.com/yuwoii/wuxia-unreal) | How to build in Unreal: where rules, tests and models belong, films, speed. **It wins over this page on how to build** |
| `docs/README.md` in the private repository [wuxia-unreal](https://github.com/yuwoii/wuxia-unreal) | What is in the game, and what phish said about it. **It wins over this page on both** |
| [HANDOVER](HANDOVER.md), [data](data/README.md) | How hero and foes behave, all numbers as tables, and recorded runs to check a rebuild against |
| [CLIMB](CLIMB.md), [CULTIVATION](CULTIVATION.md) | What each of the 20 tiers brings, and how ranks, gates and vessels work |
| [JOURNEY](JOURNEY.md) | The way to the ending: length, chapters, things to do, an order of making |
| [ARTS](ARTS.md), [tables](data/arts/README.md) | Styles, their skills and finishers |
| [LORE](LORE.md) | The world, every name, how to write Chinese |
| `FATE.md`, `data/fate/` | Birth, karma, storms, sects, the heart demon |
| `BLOODLINES.md`, `data/blood/` | Bloodlines, their nine levels, and the legacies that change them |
| `COOP.md`, in [pull request 32](https://github.com/yuwoii/wuxia/pull/32) | How friends play together, with eight rules for every new system |
| [BEASTS](BEASTS.md), [tables](data/beasts/README.md) | The beast path: five starters, a snake with 44 forms in nine small steps, marks, trails, what each costs, and the order of making |
| [WRITING](WRITING.md) | How every name and text for the player is written. **Read it before you write one** |
| [STATUS](STATUS.md), [PLAN](PLAN.md) | The browser game, on hold: how its code works, and the first design of its regions |
| [Lessons from other cultivation games](https://claude.ai/artifact/7APAfqffqaQkV5TW1crUd1) | What players love and hate in this genre |

## Where we are going

**In one sentence:** a third-person wuxia action game for the PC, very Chinese and good to look at, where you climb 600 ranks as a swordsman or as a beast, later beside your friends,
and what you become depends on how you fight, whom you spare and whose door you knock on.

| phish said | So |
|---|---|
| "now in unreal for pc first" | Unreal Engine 5.9 on Windows. Phones come later, if at all, and would look plainer |
| "ink isnt a must i just want it to look good, like where winds meet" | Realistic light, plants, cloth and people. A studio worked on that game for about six years, so **we aim for its look in a few places, not for its size** |
| "there will be human and the human factions and then beasts and different beast option starters that could all evolve in different directions depending on the conditions met" | Two paths up one ladder. One world, built once, that both can cross |
| "playing with friends is a must", then "multiplayer towards the end of roadmap after solo is great" | **Solo first, friends last,** but they do come. [A few cheap habits](#friends-later-and-cheaply) keep the door open |
| "insanely good and cool animations and mechanics" | The fight comes first. A system that makes no fight better has to earn its place |
| "very chinese. VERY chinese." | Chinese ideas belong in the rules, the moves, the houses and the land, not only on the surface |
| Too many Chinese characters on screen are "a bit pestering" | **English on every screen.** Characters stay in the landscape and in a few big moments, and nobody ever needs them to understand something |
| "20 tiers and each sub tier has 10 levels and each level has low mid high" | The climb is long and always has a next step. **The story ends around tier 10** ("tier 10 it is then"), and the rest is a further climb |
| "fighting monsters works too, essence is just an exp boost" | Fighting is enough for every breakthrough |
| "8-10 hours is to little, the first few levels you can rush through but level up slows down a bit over time so learning new skills can be a fun thing" | **About 20 hours to the ending and about 65 for all 600 ranks,** our proposal. Learning fills them, not repetition |
| Wudang, Tang poison, a fire clan, demons, the drunken fighter, "different finisher moves, different 1,2,3 button skills", "yeah actually different skills sounds better" | Martial arts by style, each really different in the hand and not one skill in five colours |
| "addictive progress cycle but not quite actually" | Hard to put down because it is good. No paid chances, timers or daily chores, and no rank or item is ever lost |
| "tons of customization options", "tons of content and map" | Builds, looks and places, each different and not recoloured |
| "what about player customization for their snake or skins etc, will that ever come to the game?" (25 December). Then, on when: "skins not now, much later" | Looks for the snake, earned by playing. Stage 9, after the ending and after friends |
| Bloodlines and bodies: a default when the hero is made, changed only by a legacy you find and choose, one at a time, with traits that grow | `BLOODLINES.md`, first draft. Not yet judged by phish |
| "cool names" for the tiers in the manner of manhua realms, "dont copy one to one" | The levelling thread has shown a second list, and phish picks. Inside a level the three steps are called early, middle and late |
| Names and texts "look very ai", they should be in "more wuxia style" | Names like those in wuxia novels, and texts that say plainly what happens: `WRITING.md`. Sects, beasts and the story are rewritten, skills are being redone |
| "i dont mind the cost" | Good bought models and animations are allowed. Free downloads need no question any more ("dont ask again in future, u got freedon"). **Paid ones still need phish's yes** |
| "i bring ideas, you make them reality by effort and many agents and heavy thinking and designing" | Treat an idea as a seed: analyse it, design around it, attack the design, then build |

**The biggest danger in the design**, and the most common complaint in the reviews we read: every realm is the same fight with bigger numbers. The test for each piece of work is:
**what does the player do differently afterwards?**

**The biggest danger in the rebuild:** too much at once. Everything we designed exists as text and rules, and it is tempting to pour it all in. One valley that feels great comes before three that do not.

## What we bring with us

The browser game was built in under a day. phish played it: "its very good". It stays online as **the playable description of the rules**.
Unreal will be slower, since models, animations and feel set the pace there, and not rules.

| | Comes along | Has to be made new |
|---|---|---|
| Fight | Timings, numbers, windows, foes' habits, 5 masters' duels, tests of what must hold | Every animation. The feel has to be tuned again by a person |
| Climb | 600 ranks, 19 gate trials, vessels, ways, twists, the calendar | The screens and ceremonies |
| Who you are | Birth, karma, storms, sects and demon, as rules on a branch | Everything you see of it |
| Story and lore | Names, texts, 26 inscriptions, the ending | Voices and faces, if we want them |
| Regions | What each place is about, its route, its powers, its boss | All land, houses, plants and light |
| Friends | Who owns what, and the eight rules. For later | The connection. Unreal brings much of it |
| Sound | Tunes and motifs, as notes and as recordings | Real instruments would now be worth it |
| Figures and pictures | Sketches for modellers and shoppers | All of it |

**The browser game is on hold.** phish, 2026-12-23, 23:13 UTC: "put the browser game competely on hold and out of focus for now". So no fixes, no new features, no testing and no new version of it until phish says otherwise.
Its recorded runs, tables and rules stay in the repository as a reference for Unreal. Designs and tables made for Unreal may still change.
A rule may still be tried there, when that is quicker than in Unreal.

## The order of work

There are no dates. Each step ends with something phish can play. A bot can check rules, but only a person can say whether it is good.

**In short, from today (25 December 2026) to the end.** The next step starts when phish likes the one before. phish on 25 December: "i like scope of stage one [...] just continue working crazy good stage 1 so we have the store front foundation".

| | Step | What phish gets to play |
|---|---|---|
| **1** | **Stage one: the first chapter as the snake, good enough for a store page.** We are here. Ten snakes stand on the bare stage, three more follow, then players have a say in the next ones. Beside them: healing, a longer first chapter with slower levels (a main quest, places beside it to explore and fight in, and a boss who asks for a level), and her fights back in the valley, with grass and light that fit her (3c and 3d) | From the first bandit to the Pale Abbot in one sitting, starting at half a metre and growing. On the stage, every snake and every skill |
| **2** | **The store page:** a trailer and pictures from the game | The page, before anybody else sees it. phish decides when it goes public |
| **3** | **What players and phish say about stage one** is made better, before anything new | The first chapter again |
| **4** | **The next chapter,** *Two Names on a Door*, and the rest of the first valley (3e) | A story with people in it, and a return to a place one knows |
| **5** | **More snakes and more regions:** her further evolutions, Lantern Gorge, the Inkstone and a small ending, with cultivation, sects and karma growing beside them (stages 4 to 6) | A whole small game from start to end |
| **6** | **The middle chapters and the full ending,** around tier 10 (stage 7) | The whole story |
| **7** | **Friends,** once phish says that solo is great (stage 8) | The same world with a friend |
| **8** | **The further climb to tier 20, and skins for the snake** (stage 9) | More to reach after the ending, and looks to earn |

**The swordsman comes in when there is funding,** at whichever step we are then. He needs captured movement and a better model, and nothing above waits for him.

```mermaid
flowchart TD
  P["1 The proof: valley, swordsman, bandits, snake, sound (played)"] --> A["3a A boss: the Pale Abbot in his court"]
  A --> B["3b Polish: effects, thunder and Wudang pass the check"]
  B --> C["3c One run that remembers: start, levels, saves"]
  C --> V{"phish plays it in one sitting and wants to go on?"}
  V -->|"not yet"| N2["Change what bored them"] --> C
  C --> K["3d NOW: the small snake, one finished fight, then her skills one by one"]
  C -.-> D["Swordsman: model, captured movement, effects. Waits for funding"]
  V -->|yes| F
  K --> F["3e The next chapter, then the rest of the valley, with the return test"]
  F --> C4["4 The climb and who you are"]
  F --> B5["5 Beasts: more forms, more starters"]
  F --> R["6 Gorge, Inkstone, and a small ending: a whole game"]
  R --> M["7 The middle chapters"]
  C4 --> M
  B5 --> M
  M --> E{{"The full ending, at tier 10, for people and for beasts"}}
  E --> S{"Is solo great? phish decides"}
  S -->|yes| T["8 Friends"]
  S -->|"not yet"| C4
  T --> L["9 The further climb"]
```

### The first three steps: built, waiting for phish's play

Played already: the coil on one long press ("snake good"), the new dash (nothing said against its speed or distance), a first Divine Thunder and a first small Wudang. In this order from there:

| | Step | What phish gets to play | Size | Done when |
|---|---|---|---|---|
| **3a** | **A boss.** The Pale Abbot in the round court behind the hall. Built | A fight with a beginning and an end, as swordsman and as snake | M | His warnings are easy to read on film. phish loses at first, sees why, and wins later |
| **3b** | **Polish. No new features until this is done** | The same skills again, now worth pressing | L | Effects, thunder and Wudang **each pass the check in `docs/TEAM.md`**, and then phish |
| **3c** | **One run that remembers.** Choose human or snake at the start, gain levels from each fight, get the skills one by one, rest at a shrine, save, go on tomorrow | About half an hour from the first bandit to the abbot, with archers and wolves on the way. Tiers 1 and 2 | L | phish plays it through in one sitting and starts again as the other hero |

**What 3b holds**

| Part | From phish's words | Owner |
|---|---|---|
| One style and kit for all effects | "no effects at all", "empty and cheap" | Effects thread, `docs/EFFECTS.md` |
| Grey frames: shorter and livelier | "keep the grey frames but make them feel more lively like in wuwa and make it a bit shorter" | Effects, with the dash thread for the time |
| Divine Thunder strikes the blade by itself, and pays | "make the tunder strike the weapon", "i dont see the advantage" | Bloodlines thread |
| Skill 2 can be understood, 3 reaches far, Sword Intent has a body that moves | "i dont get what skill 2 does", "why not make the needles a ranged attack", "him just standing still looks weird" | Styles thread |
| Every skill beats plain strikes at something | "base atk so much damage" | Styles thread, checked for all |
| Speed: 13 ms a picture | Good effects need room on the card | PC thread |

**Why this order**

- **The boss is nearly in,** so he is finished as he is. His effects follow the kit later.
- **Polish before levels,** because levels hand out skills. Skills that feel empty make an empty reward.
- **More of the same would fail the same way.** Two features in a row reached phish without effects and without a reason to press them. The check exists for that.

*From before the run was built:* preparation for 3c may begin in files of its own (ranks, saves, archer and wolf) **only once its thread is not needed for 3b.** Nothing of it is built into the game before.
The two pythons came in with the first run. **Not next:** more land, a second beast, more bloodlines, more styles, pills, sects.

### One fight, finished

phish, 2026-12-24, 16:25 UTC: "i kinda want to stop working on the map and stuff for a while and just get all the animations, and skill effects pristine. same with models, make the base we have look like tripple a where winds meet like before anything else, io think that is a good first step instead of working all over the place. just a thought"

And at 16:34 UTC, after our answer that a swordsman of that kind needs captured movement and money: "would the snake stuff require allat aswell? if not then just go all in on snake path all skills and effects for now until we have proper funding."

She does not need it: she has no clips, our own rules bend her body in every picture. So this is **3d, the snake goes first, and it does not wait for phish's play of the first run.** What phish says about the run is still taken in as it comes.

| | |
|---|---|
| **What** | The small snake, half a metre long at the start, against bandits at the village gate and in the grass beside it |
| **How good** | `docs/QUALITY.md` in the private repository: what is worst now, one page per piece, the rounds with one owner each. Until it is merged there, it lies in the project's files under `plan/QUALITY.md` |
| **When a piece is done** | phish has seen it in a film from the game and likes it. Nothing else counts |
| **The first run** | Stays playable as it is, until the small snake is good enough to go into it |

**The three biggest gaps:** she cannot be seen, an olive snake on olive grass; the bite does not land, because the man hardly answers it; she slides like a rope instead of pushing herself along.

**In this order:** a sharp film of the fight as it is; her small body, crawling and camera; a bite that lands; the long press; skin, head and eyes; Venom Arrow; Shadow Fang; Miasma; Ten Thousand Snakes; then her first shedding, and the larger bodies one at a time.

**Parked, not thrown away**

| What | State, and where |
|---|---|
| **The swordsman:** his model, moves and skills | His new robe stops at a safe point on the hero thread's branch. The comparison with *Where Winds Meet*, his rounds and two free tests: `plan/QUALITY-SWORDSMAN.md` in the project's files. Ways to captured movement, with prices: [research](https://claude.ai/artifact/S5ZSH8VJUehR2vCTnwdA6R). **He comes back when phish says that there is money for it** |
| **3e, the next chapter,** *Two Names on a Door* | Plays through in Unreal. Parked at `e351ecbf` on the branch `claude/upper-ferry` of the private repository. An older state of it, `e65958f`, joined with wave 8, is commit `667b443` in the project's files under `ferry/join/ferry.bundle`, as a help for the next join: all 143 tests pass, not built in Unreal. The chapter also changed the marker in `RunWay.cpp`, so expect a clash there. How to start it: `docs/FERRY_WORK.md` there. **Before going on, join the newest `main` first** |
| Bloodlines, more snake forms, more styles, sects, pills | Designed, some built and tested without Unreal. Their pages say what is missing |
| More regions, up to tier 10 and the ending; friends | Stages 6 to 8, unchanged |

*Done when* phish has said yes to her fight and her skills on film, has played the run with her, or says that it is good enough to go on.

**How a model is refined**

- **One at a time.** Now the small snake. The bandits, the Abbot, Pei, the wolves and the swordsman come later, with the materials found here.
- **phish sees before and after from the real game first,** same place, same light, same distance: once from the player's camera and once close up. The new model replaces the old one only after phish's yes.
- **It stays within the time per picture we have** (goal 13 ms, `docs/BUILDING.md` in the private repository). Measured in the game, before and after, in the same fight. Six bandits at once count six times.
- **It keeps its skeleton, its size and its reach** (except the small snake, whose new size comes first), so that no animation, blow or test has to be made again. A model that needs a new skeleton is a new feature and not a refinement.
- **Judge it moving.** Cloth, hair and hands go wrong in motion, so a film of a fight belongs to the pictures.
- Made by script or free ones are fine. A bought model needs phish's yes first.

### The small snake

phish, 2026-12-24, 16:22 UTC: "the snake is kinda ridiculously huge already, i was thinking about the snake starting offf as much tinier than rn. like half a meter long, and a few more spell like skills aswell, cuz the black one i saw onscreen ... was so enormous its smth i imagined for mid-late game".

**Today** she begins at 6 m and is a python of 10 to 11 m within the first run. So this changes the whole snake half of the run, and not one number.

| What | Who |
|---|---|
| Lengths for the whole climb, the first skills, and what she becomes in the first run instead of a giant | Beasts |
| Her body, moves and skills on a branch, then a film | Snake |
| Balance of the run with her | Climb, with the bots |
| Effects and sounds of the new skills | Effects, sound, by the show list in `docs/TEAM.md` |

**What breaks at half a metre,** and needs an answer in the design before anything is built:

- **The coil.** Half a metre does not go round a man. Can she wind round a wrist, an ankle or a neck, or does holding come later? It was the part phish liked ("snake good"), so she must keep something as good from the first minute.
- **How she wins at all.** Her reach is a hand's width, a sabre's is over a metre. Venom, speed, hiding and spells have to carry the early fights. That is where the spell-like skills belong, and each keeps to one press or one hold.
- **Being seen.** In the grass and behind six bandits she vanishes. The camera goes low and near, and grass and bodies must open for it.
- **Foes' blows.** Theirs are aimed at a chest. They need to strike low, or she is safe by accident.
- **Steps, walls and the bridge** are ten times as large for her. The way of the run has to stay walkable, or she gets her own way past.
- **Growth has to be seen.** Each step of size is a reward: the same bandit, the same gate, and she is larger beside them.

**The bots** (climb thread): first the run as it is, with only the new body and reach, to see where she fails. Then with the new skills, average and first-time hands, and `TOLL=0` as the marker leads. She should fall about as often as the swordsman, and no single key may win alone. Old numbers of the snake no longer count.

**Until then:** no more polish on the two pythons, neither models nor moves nor numbers. Nothing of them is thrown away, they are the bodies of the middle and late game. Saves with a python in them need an answer too.

*Order:* design, a film for phish, phish's yes, and only then a wave of its own into the game. The first run stays as it is meanwhile.

### Sizes, now measured

The times of the first night, from the start of the work until it ran in the game (from the history of the private repository and the chat):

| What | Took about |
|---|---|
| The valley's look | 1 hour |
| The swordsman with all moves | 1½ hours |
| Bandits: rules, body, clips, fight of one and then three | 1 hour, with a thread of their own |
| The snake with one evolution, until phish could play it | 2 hours, with a thread of its own |

| Size | Means | Examples |
|---|---|---|
| **S** | Rules or numbers on a body that exists. Under an hour | The coil, the dash, one bloodline level |
| **M** | One new body with its habits. 1 to 2 hours | A foe, a boss, one snake form with a new move |
| **L** | Several bodies or a new system. 2 to 4 hours | A small style, levels with saves, a chapter in a place that exists |
| **XL** | New land with foes, boss and powers. Unknown, the rest of the valley will show it | A region |

- **Count everything twice.** The first version runs quickly. Then phish plays, and a second round makes it good: coil, dash, thunder and Wudang all needed one.
- **The narrow gate is the PC**, not the design. Two threads can prepare, one builds in, and films take its time as well.
- These are hours of work, not promises. L and XL are estimates, nobody has made one yet.
- **Regions:** still three and Round Hills. The number is settled after 3e, when one whole region has been paid for.

### Stage 1. The proof: played

| Step | Result |
|---|---|
| Build, test and picture from the command line | Works. Twelve tests pass |
| The look | **Passed.** phish: "i like the valley, looks great" |
| The swordsman | "movement looks alr for the beginning so far". The dash was too weak, has been remade, and nothing was said against the new one |
| The fight | One bandit, then three. "game not bad so far". Known weakness: striking without a pause wins |
| The snake | "snake animations look great so far". The coil works with **one long click while the health bar drains** since phish asked for it. "snake good" |
| Sound | "sound good so far too" |
| Speed | 14 to 15 ms a picture on the graphics card, the goal is 13. **Open** |

What we learned, and keep:

- **A feature without its effects is not finished,** and tests do not say whether it is fun. phish missed the lightning completely at first.
- **A skill has to beat the plain strike** at something the player can see.
- **One button, one long press, a bar that shows what happens.** phish turned down a move that asked for a second click at the right moment. Look at every planned skill with this in mind, *Recast* and *Hold and release* above all.
- **Movement is judged against the best games.** A dash is not done when it works.
- **Three things carry the feel** (`HANDOVER.md`): remembered button presses, the short freeze when steel meets, and cuts that turn to the foe and drive forward.
- **The rules say when a blow lands,** and the animation is fitted to that moment. Unreal's movement carries the body, and our rules give it the velocity.
- **The camera is part of the fight.** Let bamboo fade instead of hiding the hero. An optional lock on one foe is worth trying with the first boss.
- **Bodies made by script work.** Bandit and snake came from Blender scripts, so foes need no shop. The hero is still a stand-in from a free pack: his looks and real Chinese sword moves are the first things worth paying for, if phish agrees.
- **Rules can be tested in the cloud** with `tools/offline/test.sh` in the private repository, so threads can work while the PC is busy.

**If something fails**

| What | Then |
|---|---|
| The fight feels stiff | Animations made for sword fighting, bought or captured, before any more code |
| Slow all the time | Upscaling, simpler shadows, fewer plants, in this order. Baked light only as the last way out. Measure in the packaged game |
| Single jerks | Usually shaders or files being prepared, and fewer plants will not help. Look at Unreal's shader precaching and its profiler first |
| Divine Thunder still means nothing after its rework | Bloodlines lose their levels and become a look with one gift (`BLOODLINES.md`) |
| The two pythons feel the same | Fewer and larger forms (`BEASTS.md`) |
| The snake is no fun after the new coil | Ask the beast thread for another body, for example a fox or a tiger |

### Stage 2. Ground

Small jobs that get dearer with every week. They run beside the three steps and never hold them up.

| # | Job | State, and why |
|---|---|---|
| 2.1 | **A home for the project** | Done: the private repository [wuxia-unreal](https://github.com/yuwoii/wuxia-unreal), with a second copy on the PC's other disk. Store packs stay out of it, since they can be fetched again, and are listed in its `docs/ASSETS.md`. Maps and assets of Unreal cannot be merged, so one person at a time changes a file |
| 2.2 | **The rules as data** | Done for the climb, foes and gear: `docs/data`, written by `npm run export`. Unreal loads foes and attacks so far. **For numbers tuned in Unreal, its own `Data` is the master from now on,** as the browser game rests. Everything not built yet stays here (our proposal) |
| 2.3 | **The rules as plain C++,** apart from the engine | **Done in the main:** hero, bandits, blows, snake and hearing are in `Source/Wuxia/Rules`, use only Unreal's basic types, and are tested in the cloud. Every new system follows |
| 2.4 | **Runs to check against** | 16 are recorded in `docs/runs`: single moves, and a few exchanges with one bandit. **Keep them short and on flat ground.** Chance and position feed every fight, so a long one drifts apart after the smallest difference (we tried it). Compare whole fights by numbers over many bot games: won, time, wounds |
| 2.5 | **Saves with migrations,** several slots, the hero apart from the world. **Needed for step 3c** | The browser game has a version number but no migrations, so raising it would erase every save |
| 2.6 | **A list of every outside file** (`docs/ASSETS.md` in the private repository)**:** link, licence, price, date, and whether it is marked NoAI | Prefer files without that mark, and never feed a marked one to a generator. Finding out late means remaking |
| 2.7 | **A test that plays.** A bot in the engine walks the scene and wins the fight, before each merge | The browser game's bots caught what nobody saw |
| 2.8 | **Budgets** for frame time, graphics memory and disk | The plan of the proof has the first: 60 pictures a second on average at 1080p, the slowest one in a hundred under 25 ms |

**What the rules own and what Unreal owns** (a suggestion, for 2.3): the rules own states and timings, deflect, dodge, damage, balance, qi, rank and what a foe decides to do. Unreal owns movement, collision, ground, camera and the way a foe finds its path.
Unreal tells the rules who stands where, and the rules answer with events. Do not port `move`, `terrain.ts` or `wall.ts`, only their numbers.

**Three small tests, after step 3c,** on the same scene. Until there is a run to come back to, a return cannot be judged. They decide what stage 7 may count on.

| Test | Question | If not |
|---|---|---|
| **The return:** the same place at another hour, one path closed, one open, one new foe | Does it feel like a new place? **The whole middle of the game rests on this** | Drop whole chapters together with their price, and put the work into a second new region |
| **One load,** carried through the same scene | Is carrying fun? | Loads go. The beam of the first chapter stays |
| **Grey boxes:** a moving floor, a cord between two bodies, a beam that sweeps | Can we make the three hard things? | The chapter that needs one is redesigned |

*Done when* another thread can change a number or a rule in the cloud, and it turns up in the game on phish's PC with nothing broken.

### Stage 3. The first valley, whole

It begins with 3a to 3c and the finished fight, 3d. What follows here is 3e, and it is parked until then.

The valley from the gate to the Pale Abbot, as a swordsman or a snake. Tiers 1 and 2, as in `CLIMB.md`.

- **First draw every later visit on one map:** closed gates, second paths, the high-water line. The ground does not change afterwards, and a route that was forgotten is dear.
- All moves of the hero, each with animations worth filming. Sprint, wall running, water running, bamboo sling, flight.
- The snake's own way past each of the same obstacles, and its forms up to the second step.
- A strong first ten minutes that teach by playing, not by text.
- Six or so foes that differ in habit, one hidden master, the abbot, and the last of a band who kneels.
- The village with a few people who react to a sword and to a snake.
- Then the first chapter of the middle, *Two Names on a Door* (`JOURNEY.md`). Whoever carries the beam knows whether chapters work.

*Bot:* finishes it as either. *Person:* phish plays it to the abbot in one sitting and wants to go on. **Then stop and listen** before anything grows wider.

### Stages 4, 5 and 6, side by side

They meet in the same valley, so each can be played as soon as it works. If hands are short, take the first piece of each in this order.

**Stage 4. The climb and who you are.** In the order of `CLIMB.md`: gates and trials, vessels and ways, kneeling and karma, birth, the first sects with an honest bribe, storms, the heart demon, swords and robes, the furnace.
**Martial arts are the largest part.** By the proposal in `JOURNEY.md` the first style opens in tier 2, a player knows about four by the ending, and every level gives one step in an art. [ARTS.md](ARTS.md) has twelve, of which six are promised.
**The first style, a small Wudang, is in the game and is being reworked in step 3b.** Count what it cost, and only then decide how many there will be. Every style needs its own animations, and that decides the number.
Bring over **one system at a time, and only once it changes a fight.** The Beggar Sect still only has disadvantages.
*Person:* can you say in one sentence who your hero is?

**Stage 5. Beasts.** The small snake first (step 3d), and the lengths of `BEASTS.md` with her. The two pythons come later in the climb. Then eight snakes, up to the Assassin Viper, then the snake to tier 10, with real choices on the way. A second starter only after that, and one with a very different body. Then how the world treats beasts: hunters, sects, taking human form.

- **Foes are the price, more than bodies.** `BEASTS.md` designs 44 forms for the snake and 15 for each of four others. Most share their starter's skeleton, 9 of 104 need a body of their own. But holding, fooling or carrying foes needs every foe to answer the same fourteen calls, so **the first bandit is built with them.**
- **Promised first: eight snakes,** up to the Assassin Viper, then the snake to tier 5 with 18 forms, then on to the ending along the ways that are fun, and the second bodies of fox and tiger. The rest is a store of ideas until those are fun.
- A form must be recognisable as a black shape and must play differently.

*Bot:* a beast and a swordsman of equal rank beat the same foe in similar time. *Person:* two snakes raised in different ways look and fight differently at tier 5.

**Stage 6. A whole game, small.** In this order: *The Sweepers* and the first duel by appointment in the valley, then Lantern Gorge, then the Inkstone, then a small ending. Four steps, and each is as big as it sounds.
The regions are built new and not copied: idea, powers, boss and names stay, and the land may grow. Tiers without a chapter get a low price for now. After this there is a game from start to end, and a game with an end can be shown to somebody.
*Person:* names one thing that only this region does.

### Stage 7. The middle, and the full ending

In the browser game all three regions together cover fewer than 60 of the 600 ranks. [JOURNEY.md](JOURNEY.md) fills the way from there to tier 10, after three critics: **eight chapters, each with a new verb, a choice that stays and a move the hero keeps**,
and things to do in between that a person picks freely. phish on it: "return for now, rest sounds good". So returning to the old regions is accepted for now, and new land stays wanted.

- **Order:** *His Own Line*, *A Dark Night*, *High Water*, then the new region Round Hills with *The House That Holds*, then *Ten Thousand Blows*, *Nine Seals* and the contested road.
- **Size, as guesses:** one new region and three single scenes, no new bodies that are not human, about 120 animations besides the hero's own 120, and those of the styles on top.
- **Length:** about 20 hours to the ending, quick at first (tier 1 in 15 minutes) and then slower (tier 9 in a bit over three hours). The first walks carry tiers 1 to 4. The minutes for each tier are in `docs/data/pace.csv`.
- **Content sets the price.** If a chapter falls away, its tier gets cheaper. Nobody is asked to fill a gap by repeating.
- **If hands run short,** `JOURNEY.md` says what to cut first and what to hold on to. The ending only needs *The Sweepers*, *A Dark Night* and *His Own Line*.
- **The full ending:** treasures, the word 永, dinner at Aunt Qiu's, as in the browser game. It assumes a swordsman, so **beasts need an ending of their own**.

*Bot:* crosses every chapter as a swordsman and as a snake. *Person:* can tell a friend what happened in a chapter without naming a rank.

### Stage 8. Friends

Starts when phish says that solo is great, and not by the calendar. Up to four, side by side, by invitation: first two in the valley, then every region, then ranks far apart, trials, storms and saves for guests.
The design is in `COOP.md`, and a test with bots worked in the browser game.
*Bot:* a pair finishes every region over a slow line, and playing alone is unchanged. *Person:* phish and a friend beat the abbot together and want to go on.

### Stage 9. The further climb

About 45 more hours, if we can fill them. By `JOURNEY.md` first times would cover only about a quarter of these tiers today. So they **open in steps, about two tiers with each new region**, and nobody is asked to grind through an empty rest.

Tiers 11 to 20: new regions, arts that open only here, twists on old ones, the last forms, the signature. `CLIMB.md` holds the calendar, and `LORE.md` says who waits up there.
Ask players "what do you want to do next?" Any answer but "the next level" passes.

**Skins for the snake belong here too, not earlier** (phish, 2026-12-25: "skins not now, much later"). Nothing is built or prepared for them before. The body still comes from her evolution. On top of it a player earns colours, scale patterns, eyes, horns and scars by what they do. Our idea so far, no design yet. Two rules for whoever designs it: no look changes a fight, and none hides which form she is.

**Why this order**

- **Depth before land.** A boss, skills and levels make the valley we have worth playing for longer. New land without them is a longer walk.
- **Friends late,** because phish wants solo to be great first. It costs more than building them in from the start, and the habits below keep that price down.
- **One whole valley before three half ones.** It shows what a region costs, and only then can we say how many there will be.
- **A small ending before the middle.** Rushed last stretches are what this genre is blamed for, and every chapter can then be added to a game that already works.
- **The snake from the start, the other beasts late.** One beast shapes the rules. Five would shape the bill.

**If time is short:** the three steps, the rest of the valley, birth and the first sect, the snake to tier 5, and a small ending in the valley.

## Friends, later and cheaply

phish: first "playing with friends is a must", then "multiplayer towards the end of roadmap after solo is great". So **nobody builds or tests networking before stage 8.** What costs nearly nothing now and saves a rewrite later:

1. **Say whose it is.** Rank, vessels, marks, karma, gear and looks belong to the hero. Bosses, shrines and land belong to the world. Keep them in separate places, also in the save.
2. **Hand every rule the hero it is about.** Never fetch "the player" (in Unreal: `GetPlayerCharacter(0)` and its relatives) inside a rule, a foe or a storm.
3. **Foes choose a target** from a list, even while that list holds one hero.
4. **Orders in, events out.** A hero acts on inputs such as "cut" or "guard", and pictures and sound follow events such as "deflected". Damage is never decided inside an animation or a screen.
5. **One switch for slow time and pausing.** Solo may slow and stop the world as it likes, as long as it all goes through one place that can later say no.
6. **A blow carries its power as plain numbers,** and rank enters only as a ratio.
7. **What was found is remembered for each hero,** under an id that names its region.

If one of these ever stands in the way of a better solo game, solo wins. Write down where, so that stage 8 knows.

For then: the host owns the foes, everybody owns their own hero, and the one who is hit decides whether they deflected. That trusts the guests, which is right among friends and wrong for ranked duels.

## Who does what

**The table of areas, threads and files is `docs/TEAM.md` in the private repository, and there is no second one.** What each of them does now stands in `docs/QUALITY.md` there.

**Only one machine has Unreal: phish's PC.** Cloud threads prepare, and the thread on the PC puts it together. It should never wait for a design, and never have three threads in its editor. How work gets there: `docs/BUILDING.md` there.

**Free to take:** a budget sheet (2.8).

## What must not break

**Safety.** Break one of these and you break somebody else's work.

1. **No store model, animation or texture in the public repo.** Fab's summary of its licence allows sharing with collaborators in a private repository, and forbids passing files on by themselves.
2. **Nothing that costs money, and nothing on phish's accounts, without phish's yes.**
3. **Nothing lives on one disk only.** Commit at the end of each session, and copy or push it.
4. **One hand in the editor.** Epic's link for Claude runs one call after another and asks for no password, so keep it on this PC only.
5. **Do not change the engine version in the middle of a stage.** 5.9 came out on 10 December 2026, and a project saved in it does not open in older versions.
6. **Rules stay free of the engine.** `src/sim` imports no drawing code, and the C++ rules use no Unreal types.
7. **Equal rank changes nothing.** Fights are tuned at equal rank. This is also what lets beasts and people share one world, and friends later.
8. **The browser game is left alone while it is on hold.** A change to shared tables or rules must still pass the repository's tests, because Unreal is compared with them.

**Taste.** Good reasons stand behind these, and a better idea may bend them. Show a small version and say which one it bends.

9. **Might opens no gate.** Rank, gear, blood and pills never touch speed, jump or flight.
10. **The best build stays within about 25% of the plainest,** people and beasts alike.
11. **No tricks that punish leaving:** no paid chances, waiting timers, daily chores or streaks.
12. **Every danger can be read before it strikes,** also in a rich picture full of leaves and sparks. Realistic scenes hide warnings more easily than ink did.
13. **Everything works on a gamepad.** Few buttons, more depth.
14. **Chinese is real Chinese**, by the rules in `LORE.md`, and never needed to read a screen. No native reader has checked it yet.

## Open branches

| Question | Working assumption | Would change it | Cost of waiting |
|---|---|---|---|
| **Is Unreal right for us?** | Yes. The proof ran on phish's PC in one night | | None |
| **What may be spent on models and animations?** | Free ones without asking, then one short shopping list for phish | phish's answer | High after the proof. It decides the look more than anything we write |
| **Does the painted scroll stay as the story?** | Settled: no. phish chose "Real world, sword snake legend" on 2026-12-23. The new story is in [LORE.md](LORE.md#the-story), a draft that phish has yet to judge | phish | Medium. Names stay, reasons change |
| **Unreal's ability system or our own rules?** | Our own. The proof showed that it works and can be tested in the cloud | A wall in step 3b | Low now. Unreal's system brings help for playing online, so weigh stage 8 too |
| **Steam?** | Likely, since it is a PC game now, but not asked for | phish wants a release | Low |
| **Do friends fight each other?** | No, side by side only | phish asks for duels | Low until stage 8 |
| **Random or provoked lightning?** | Provoked by playing well, always with a warning | phish's answer | Low |
| **A phone or browser version?** | Not planned. Unreal's web export is experimental and lacks the parts that make it look good | It matures, or phish misses the phone | Low |

## Risks

| Risk | Sign | Answer |
|---|---|---|
| The rebuild eats weeks and is never fun | A stage without something phish can play | Smaller stages. The proof is one scene for this reason |
| Bodies and animations cost more than all code | Forms, foes and regions planned without a model in sight | Ask for each design: which model, which animations, from where |
| One PC is the narrow gate | Threads wait for the editor, or change the same file | Rules and data in the cloud, one owner in the editor |
| The PC fails, or a file is overwritten | A session ends without a push | Push at the end of each session |
| Claude cannot see what is wrong in the editor | Long reports, no pictures | A screenshot or clip with every step. Epic's link for Claude is marked experimental, so keep a way to work without it |
| A new engine version has teething troubles | Crashes that others report too | Save often, and take the first small fix release between stages |
| The look turns generic, Japanese or mixed | Curved swords, torii, armour from three countries | The lore thread checks each model before it is bought |
| It looks good and plays worse than the browser game | phish goes back to the link | The dash was the first case. Play both side by side at the end of 3c |
| 20 hours are filled with walking and waiting | A tier with fewer first times than its minutes promise (`tools/journey.ts` counts them) | Make the tier cheaper. Length follows content |
| Striking without a pause wins everything | A bot that only strikes beats three bandits (it does today) | The boss is built against it. Then the bandits learn from him |
| Features reach phish half finished | phish asks "what does this do?" | The check in `docs/TEAM.md`. One no sends it back |
| Styles multiply the animations | A style planned without a list of its clips | One style complete and counted, before the others |
| The middle feels like repeating | The return test bores phish | Fewer chapters at a lower price, and a second new region |
| Designs run far ahead of the game | Twelve styles, 104 beast forms, fourteen bloodlines and eight chapters on paper, one valley in Unreal | No new large design until 3c has been played. Design threads turn into builders of rules |
| Two paths, one half as good | Beasts get what is left over | Every region and foe is tested as both |
| Friends turn out dear in stage 8 | A rule that looks up "the player", a pause outside the one switch | The seven habits, checked at the end of each stage |
| Bigger numbers, same fight | A tier that brings only might | Every tier gets a move, a habit, a form, a rule or a place |

## Anchors

What this edition stands on, and what the next one waits for.

| Anchor | State | Then |
|---|---|---|
| Engine and platform | Decided by phish: Unreal 5.9, PC first | |
| The proof | Played by phish on 2026-12-24: "game not bad so far", go on | **Edition 4** after step 3c: the number of regions, styles and forms |
| Friends | Decided by phish: a must, towards the end, after solo is great. Works between bots in the browser | phish's word that solo is great |
| Rules handover | Used: the rules in Unreal match the recorded runs | |
| Beasts | Wanted by phish. Fourth draft: a snake in small steps, stronger forms harder to get. Tables exported, nobody has played it | Whether the new coil is fun. Then whether two pythons play differently (after 3c), then sizes and order of stage 5 |
| Birth, karma, sects | Third draft after three critics, rules and tables on `main`. Bloodlines: first draft in `BLOODLINES.md`, on paper only | Stage 4 |
| The way from tier 3 to 10 | Approved by phish, with more length: "return for now, rest sounds good" | The return test, and one chapter played |
| Martial arts | Twelve designed, six promised, Wudang built first | How many styles, and their share in the pace |
| Calendar, ladder, ending, swords and robes | Solid, for people. Hours were guesses for the browser game | The same for beasts |
| phish's taste | "its very good" on the browser game, "music good so far", "i like the valley, looks great" "game not bad so far" and "sound good so far too" on Unreal. "snake good". Against a second click, against catching the lightning, against skills without effects or advantage | The boss, the reworked skills, and a whole run |

## A heavenly idea

Good. This page is here to be beaten.

1. **Ask what the player does differently** because of it, and what it replaces. An idea that makes something else unnecessary is worth double.
2. **If it can be undone,** try it small, on a branch, and show a picture, a clip or a link. No permission needed.
3. **If it changes where the game is going** (engine, look, length, story, something phish chose), bring phish one short choice with a recommendation.
   A throwaway version on a branch is always fine. Merging it is what needs phish.
4. **Then change this page** in the same pull request and add a line to the log. Do not leave a second plan beside it.

**Parked ideas,** free to take: boss fights heard as opera scenes · festivals by season · a photo mode that signs a scroll with your seal · notes left by other players on the scroll,
shared runs against a friend's ghost · failing one sect's exam opens another's door · storms lured onto enemies ·
a real folk singer or storyteller recorded for one scene.

## Keeping this alive

- **Whoever finishes a stage or changes the order** updates this page in the same pull request: the snapshot line, the anchor, the log.
- **Do not copy details here.** Numbers live in the data, designs in their own page. This page links.
- Evidence: the comparison of engines and the co-op research are in the project's shared folder under `coop/`, the audit of the browser game under `roadmap/evidence/`.
- Facts about Unreal here come from Epic's [5.9 release notes](https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-5-9-release-notes), a [summary of 5.9 and its licence](https://www.3dart.it/en/unreal-engine-5-9-ai-agents-canvas-web-new-eula/)
  and [Fab's licence summary](https://www.fab.com/eula). Nobody here has read the full licences yet, and none of it has been tried in 5.9.

| Date | Change | Why |
|---|---|---|
| 2026-12-23 | Edition 1, the base | phish asked for a roadmap that future threads can find their way by |
| 2026-12-23 | The story ends around tier 10 | phish: "tier 10 it is then" |
| 2026-12-23 | Co-op becomes part of the plan and comes early. Sprinting joins stage 1 | phish: "playing with friends is a must" |
| 2026-12-23 | The climb now follows `CLIMB.md`. The ending becomes a stage of its own and starts small. Regions may start at any time | The calendar passed its critics, and the ending is written |
| 2026-12-23 | Together 1 shrinks from M to L down to M. Engine and hosting stay open | A rough test between bots works, pull request 32 |
| 2026-12-23 | **Edition 2.** The game is rebuilt in Unreal for the PC, a proof first. Beasts become a second path. The browser game becomes the description of the rules. Friends move behind the ending | phish: "now in unreal for pc first", "multiplayer towards the end of roadmap after solo is great" |
| 2026-12-23 | The way from tier 3 to 10 is filled by eight chapters. A small ending comes before them. Three tests follow the proof | `JOURNEY.md` passed its critics |
| 2026-12-23 | The beast path is designed. The snake to stage IV comes first, and every foe answers a small set of common calls from the start | `BEASTS.md`, after a player's, a balance, a cost and a story critic |
| 2026-12-23 | Beasts learn too: eight trails left by vanished animals, a step every second level. A twelfth foe call, `Missile` | The longer climb left 14 hours between two evolutions |
| 2026-12-23 | The snake evolves eight times in small steps instead of four, and stronger forms ask for more. Eight snakes come first, Assassin Viper last of them | phish: "steady evolution, not immediately python to dragon" |
| 2026-12-23 | The climb grows to about 20 hours to the ending and 65 in all, filled by learning martial arts. One style is built completely before the others. Tiers 11 to 20 open with new regions | phish: "8-10 hours is to little", and the wish for many styles |
| 2026-12-23 | The look has passed. Twelve martial arts are designed, and Wudang is built first. Large new designs wait for the fight | phish: "i like the valley, looks great". `ARTS.md` passed its critics |
| 2026-12-23 | Snake and bandits for the proof are made by two cloud threads and put together on the PC. All names and texts follow `WRITING.md` | phish: "cant you handoff the snake etc to other threads or agents?", and that texts "look very ai" |
| 2026-12-23 | The browser game is on hold: no fixes, no tests, no new versions. Unreal is the only game being worked on | phish: "put the browser game competely on hold and out of focus for now" |
| 2026-12-23 | The working title is *Jiansheng: Path to Eternity* | phish: "jiansheng: path to eternity working title for now" |
| 2026-12-24 | **Edition 3.** The proof has been played. Next come a boss, skills, and a run that remembers, before any new land. Sizes are measured in hours and count twice. The return test moves behind the first whole run | phish: "game not bad so far ... we are getting there, no rush ... continue!" |
| 2026-12-24 | **Polish before new features.** After the Pale Abbot, effects, thunder and Wudang must pass one check. Levels and saves come after that. `docs/TEAM.md` says how all threads work | phish: "weird and empty and cheap", "i want there to be some standardization" |
