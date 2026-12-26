# Jiansheng: Path of the Snake. Roadmap

> **This is a guide, not the law.** phish on 2026-12-23: "make sure that its just a guide and not the ultimate source of truth in case
> any future thread or agent has a heavenly idea". If you have a better idea, follow [A heavenly idea](#a-heavenly-idea).
> Where this page and the code disagree, the code is right. Where it and phish disagree, phish is right.

**Edition 4, 2026-12-26.** This page says where the game is headed, in what order, and why. It holds no states and no versions. They stand in one place each:

| Question | Page, all in the private repository [wuxia-unreal](https://github.com/yuwoii/wuxia-unreal), newest branch `claude/round-s<number>` |
|---|---|
| What is being made now, in which version, and what it waits for | `docs/PLAN.md` |
| How we work, who owns which files, how a new wish of phish comes in | `docs/TEAM.md`. **Read it first** |
| How good a piece must be | `docs/QUALITY.md` |
| What is in the game, and what phish said about it | `docs/README.md` |
| How to build in Unreal | `docs/BUILDING.md` |

**A new wish of phish goes into the plan** and to the thread that owns the subject, unless phish says explicitly to work outside it (phish, 26 December, 18:11 UTC: "prepate for future work to be within our framework. dont take future prompts of me as reason to work outside the bounds except i explicitly say so"). Only a wish that changes the order below changes this page.

## The order of work

There are no dates. Each step ends with something phish can play, and the next one starts when phish likes the one before. A bot can check rules, only a person can say whether it is good.

| | Step | What phish gets to play | Done when |
|---|---|---|---|
| **1** | **Stage one: the first chapter as the snake, good enough for a store page. We are here** | From the first bandit to the Pale Abbot in one sitting, beginning at half a metre. On the bare stage, every snake and every skill | see [Stage one](#stage-one-where-we-are) |
| **2** | **The store page:** trailer and pictures from the game | The page, before anybody else sees it | phish makes it public |
| **3** | **What players and phish say about stage one** is made better, before anything new. The community also has a say in the next snakes | The first chapter again | phish wants to go on |
| **4** | **The next chapter,** *Two Names on a Door*, then the rest of the first valley | A story with people in it, and a return to a place one knows | The return feels like a new place |
| **5** | **A whole small game:** the climb and who you are, more beasts, Lantern Gorge, the Inkstone, a small ending | A game from start to end | Somebody else finishes it and can say who their hero was |
| **6** | **The middle chapters and the full ending,** around tier 10 | The whole story | |
| **7** | **Friends** | The same world with a friend | Starts only when phish says that solo is great |
| **8** | **The further climb to tier 20, and looks for the snake to earn** | More to reach after the ending | |

**phish leans to the snake alone, and nothing is decided yet** (26 December, 19:43 UTC): "i think i will shift the direction of the game and get rid of human path too. snake only!???? idk but for now at least since i noticed how incredible tedious and hard human stuff is". The snake's human form is set aside with it. And at 19:46: "far more beast and spirits but also human adversairies [...] maybe we can make some of the unlock conditions for certain skill or evolutions connected to defeating certain enemies and beasts". What that means until phish decides:

- **Stage one stays as it is.** Its foes are the bandits, the archer, the wolves and the Pale Abbot.
- **From step 3 on, new foes are beasts and spirits first,** and people only where the story needs them.
- **Beating certain foes opens certain skills and evolutions.** It is worked out on paper now, beside [BEASTS.md](BEASTS.md).
- **The swordsman stays parked,** with everything made for him. Before this he was to come in once there is funding (24 December, 16:34 UTC). Nothing above waits for him.

```mermaid
flowchart TD
  A["1 Stage one: the first chapter as the snake"] --> Q{"phish plays it in one sitting and wants to go on?"}
  Q -->|"not yet"| A
  Q -->|yes| S["2 Store page"]
  S --> L["3 Listen: players and phish"]
  L --> F["4 Two Names on a Door, the rest of the valley"]
  F --> R["5 A whole small game: climb, beasts, Gorge, Inkstone, small ending"]
  R --> M["6 The middle chapters, the full ending at tier 10"]
  M --> G{"Is solo great? phish decides"}
  G -->|yes| T["7 Friends"]
  G -->|"not yet"| R
  T --> E["8 The further climb, looks to earn"]
  D["The swordsman: parked, phish leans to the snake alone"] -.-> F
```

### Stage one, where we are

phish on its size, 25 December, 16:22 UTC: "order doesnt matter but i like scope of stage one, i dont think we need to do all snakes since im open to community suggestions [...] just continue working crazy good stage 1 so we have the store front foundation. more snakes first".

In this order:

1. **phish plays the version that is ready.** One version is open at a time, and none is packed before the last one is played (26 December, 04:20: "centraliz8ed organized work ONLY").
2. **What is finished after it** comes in the next version: what phish said about the last one first, then the pieces of `docs/PLAN.md` in their order.
3. **The snakes in the valley.** Snakes and skills move from the bare stage into the run up to the Pale Abbot, with grass and light that fit them. Here belongs the question whether she may grow larger within the first chapter, large enough to swallow a man or to hold two.
4. **The proper clean-up** of files, versions and branches. Nothing is deleted before (26 December, 04:20: "we do proper cleanup after snakes are megerd into good valley or i run out of storage").
5. **A check before the store page:** somebody who has never seen the game plays the chapter to its end.

What phish asked of the first chapter:

- "i just want to feel like you have a main quest and you can explore and fight until you meet the level requirement for the bossfight, but not completely free aswell" (25 December, 17:19). The first try was "super duper short", and one enemy gave several levels (16:22).
- Healing "like in the browser game with the flowers or in elden ring with flasks", life drained only by a few skills or snakes (25 December, 19:16).
- She begins "like half a meter long", with spell-like skills. The enormous black one is for "mid-late game" (24 December, 16:22).

What phish asked of snakes and effects: **`docs/QUALITY.md`** has the bar. In short: animations, skill effects and models "pristine" before more places (24 December, 16:25), *Where Winds Meet* as the measure and never as a template (25 December, 23:58, and 26 December, 18:11: "a blatant wwm copy"), and many different skills, "how diverse a wuxia world is" (24 December, 23:05).

**Not in stage one:** new places, more chapters, bloodlines, sects, styles, pills, other beasts. Their designs rest where they are.

### Parked, not thrown away

| What | State, and where |
|---|---|
| **The next chapter,** *Two Names on a Door* | Playable once in Unreal. Branch `claude/upper-ferry` of the private repository, `docs/FERRY_WORK.md` there says how to begin. Join the newest round first |
| **The swordsman** | A new body in the look phish chose on 26 December (00:46), made with free tools, was begun. No new work on him while phish leans to the snake alone. Rounds and tests: `docs/QUALITY-SWORDSMAN.md` in the private repository. Captured movement, with prices: [research](https://claude.ai/artifact/S5ZSH8VJUehR2vCTnwdA6R). Buy nothing without phish |
| **Bloodlines, styles, sects, pills, karma** | Designed, some of it built as rules: [the pages below](#where-the-designs-are) |
| **The browser game** | On hold since 23 December, 23:13 ("competely on hold and out of focus for now"). No fixes, no tests, no versions. Its rules, tables and recorded runs stay as a reference |

## Where we are going

**In one sentence:** a third-person wuxia action game for the PC, very Chinese and good to look at, where you climb 600 ranks as a snake, later beside your friends and perhaps also as a swordsman, and what you become depends on how you fight, whom you spare and whose door you knock on.

What phish decided, all times UTC. Quotes in full: the project's notes.

| phish said | So |
|---|---|
| "now in unreal for pc first" (23 December, 19:56) | Unreal Engine 5.9 on Windows. Phones later, if at all |
| "just go all in on snake path all skills and effects for now until we have proper funding" (24 December, 16:34) | The snake first, in everything |
| Title: "Jiansheng: Path of the Snake" (26 December, 03:05, by card) | The store page is built around it, and the game follows |
| "ink isnt a must i just want it to look good, like where winds meet" (23 December) | Realistic light, plants, cloth and people. A studio worked on that game for about six years, so **we aim for its look in a few places, not for its size** |
| "insanely good and cool animations and mechanics", "very chinese. VERY chinese." (23 December, 17:47) | The fight comes first. Chinese ideas belong in rules, moves, houses and land, not only on the surface |
| Too many Chinese characters are "a bit pestering" (23 December, 20:00) | English on every screen. Characters in the landscape and in a few big moments |
| Human factions, and beasts that evolve in different directions "depending on the conditions met" (23 December, 19:49) | Two paths up one ladder, in one world. **In question since 26 December, 19:43:** perhaps the snake alone |
| Real world, sword snake legend (23 December, 23:35, by card) | No painted scroll. The story is in [LORE.md](LORE.md#the-story), a draft phish has yet to judge |
| "20 tiers and each sub tier has 10 levels and each level has low mid high" (23 December, 18:21); names Mortal to Eternal Sovereign approved (23:02) | A long climb that always has a next step. **The story ends around tier 10** ("tier 10 it is then", 19:14), the rest is a further climb |
| "fighting monsters works too, essence is just an exp boost" (23 December, 19:14) | Fighting is enough for every breakthrough |
| "8-10 hours is to little" (23 December, 20:45) | First levels fast, then slower. About 20 hours to the ending and 65 for all ranks is our proposal. Learning fills them, not repetition |
| "actually different skills sounds better" (23 December, 20:45), "players that like spell like skills more can go more into casting" (25 December, 01:18) | Skills differ in the hand, not only in colour. Snakes choose theirs for 1, 2, 3 and T, as people do |
| "addictive progress cycle but not quite actually" (23 December) | Hard to put down because it is good. No paid chances, timers or daily chores, and nothing is ever lost |
| Bloodlines: a default, changed only by a legacy you find, one at a time, with traits that grow (23 December, 21:10) | `BLOODLINES.md`, first draft |
| "playing with friends is a must", then "multiplayer towards the end of roadmap after solo is great" (23 December, 19:17 and 19:57) | Solo first, friends last, but they do come |
| "no, skins not now, much later" (25 December, 16:16) | Looks for the snake, earned by playing, in the very last step |
| "i bring ideas, you make them reality by effort and many agents and heavy thinking and designing" (23 December, 18:37) | An idea is a seed: analyse it, design around it, attack the design, then build |
| "i dont mind the cost"; downloads: "dont ask again in future, u got freedon" (23 December, 20:14) | Free things without asking. **Paid ones need phish's yes** |

**The biggest danger in the design:** every realm is the same fight with bigger numbers. The test for each piece of work is: **what does the player do differently afterwards?**

**The biggest danger in the making:** too much at once. Twelve styles, 104 beast forms, fourteen bloodlines and eight chapters exist on paper. No new large design until stage one is out.

## The steps after stage one

### 4. The next chapter and the rest of the valley

- **First draw every later visit on one map:** closed gates, second paths, the high-water line. The ground does not change afterwards.
- *Two Names on a Door* ([JOURNEY.md](JOURNEY.md)): whoever carries the beam knows whether chapters work.
- The village with a few people who react to a snake, one hidden master, the last of a band who kneels, six or so foes that differ in habit.
- Every way has one for the snake. When the swordsman is here, his flight, wall running and bamboo sling.

**Three small tests in the finished chapter.** Step 6 rests on them:

| Test | If it fails |
|---|---|
| **The return:** the same place at another hour, one path closed, one open, one new foe. Does it feel like a new place? | Drop whole chapters with their price, and build a second new region instead |
| **One load,** carried through the scene. Is carrying fun? | Loads go, the beam of the first chapter stays |
| **Grey boxes:** a moving floor, a cord between two bodies, a beam that sweeps. Can we make them? | The chapter that needs one is redesigned |

### 5. A whole small game

Three lines that meet in the same valley. If hands are short, take the first piece of each in this order.

- **The climb and who you are,** in the order of [CLIMB.md](CLIMB.md): gates and trials, vessels and ways, kneeling and karma, birth, the first sects with an honest bribe, storms, the heart demon, gear, the furnace. One system at a time, and only once it changes a fight. Styles come with the swordsman: one complete and counted before the others.
- **Beasts,** by [BEASTS.md](BEASTS.md) and by what players ask for: the snake to tier 5, then to tier 10, with real choices on the way. A second starter only after that, with a very different body. Then how the world treats beasts: hunters, sects, taking human form. A form must be recognisable as a black shape and play differently.
- **Land:** *The Sweepers* and the first duel by appointment, then Lantern Gorge, then the Inkstone, then a small ending. Ideas, powers, bosses and names stay, the land is new.

*Bot:* a beast and a swordsman of equal rank beat the same foe in similar time. *Person:* two snakes raised in different ways look and fight differently, and each region has one thing only it does.

### 6. The middle, and the full ending

[JOURNEY.md](JOURNEY.md) has eight chapters, each with a new verb, a choice that stays and a move the hero keeps. phish: "return for now, rest sounds good" (23 December, 20:45). So returning to old regions is accepted for now, and new land stays wanted.

- **Order:** *His Own Line*, *A Dark Night*, *High Water*, then the new region Round Hills with *The House That Holds*, then *Ten Thousand Blows*, *Nine Seals* and the contested road.
- **Content sets the price.** If a chapter falls away, its tier gets cheaper. Nobody fills a gap by repeating.
- **If hands run short,** the ending only needs *The Sweepers*, *A Dark Night* and *His Own Line*.
- The ending assumes a swordsman, so **the snake needs one of her own**.

### 7. Friends

Up to four, side by side, by invitation: first two in the valley, then every region, then ranks far apart, trials, storms and saves for guests. The design is in `COOP.md` in [pull request 32](https://github.com/yuwoii/wuxia/pull/32). Nobody builds or tests networking before. Habits that cost nearly nothing now and save a rewrite:

1. **Say whose it is.** Rank, marks, karma and looks belong to the hero, bosses, shrines and land to the world. Separate places, also in the save.
2. **Hand every rule the hero it is about.** Never fetch "the player" inside a rule, a foe or a storm.
3. **Foes choose a target from a list,** even while it holds one hero.
4. **Orders in, events out.** Damage is never decided inside an animation or a screen.
5. **One switch for slow time and pausing.**
6. **A blow carries its power as plain numbers,** and rank enters only as a ratio.
7. **What was found is remembered for each hero,** under an id that names its region.

If one of these stands in the way of a better solo game, solo wins. Write down where.

### 8. The further climb

Tiers 11 to 20 open in steps, about two with each new region, so that nobody grinds through an empty rest. New regions, arts that open only here, the last forms, the signature: [CLIMB.md](CLIMB.md), [LORE.md](LORE.md).

**Looks for the snake belong here and not earlier.** Nothing is built for them before. The body comes from her evolution, and on top of it a player earns colours, scale patterns, eyes, horns and scars by what they do. Our idea so far. Two rules: no look changes a fight, and none hides which form she is.

## Why this order

- **One chapter that feels great before three that do not.** It also shows what a chapter costs, and only then can we say how many there will be.
- **The snake first,** because our own rules bend her body in every picture. She needs no captured movement and no money. A swordsman of that quality needs both.
- **The store page early,** because players shall help to choose the next snakes.
- **A small ending before the middle.** Rushed last stretches are what this genre is blamed for, and every chapter can then be added to a game that already works.
- **Friends late,** because phish wants solo to be great first. The habits above keep the price down.

## What must not break

**Safety**

1. **Nothing bought or from a store in the public repository.** The private one may hold it for the people who work on the game.
2. **Nothing that costs money, and nothing on phish's accounts, without phish's yes.**
3. **Nothing lives on one disk only.** Push at the end of each session.
4. **The engine stays on 5.9 within a stage.**
5. **Rules stay free of the engine,** so that they can be tested in the cloud.
6. **Equal rank changes nothing.** Fights are tuned at equal rank, which lets beasts, people and friends share one world.

**Taste.** A better idea may bend these. Show a small version and say which one it bends.

7. **Might opens no gate.** Rank, gear, blood and pills never touch speed, jump or flight.
8. **The best build stays within about 25% of the plainest.**
9. **No tricks that punish leaving.**
10. **Every danger can be read before it strikes,** also in a picture full of leaves, dust and sparks.
11. **Everything works on a gamepad.** One press or one hold for each move, never a timed second click (phish, 24 December, 01:03).
12. **Chinese is real Chinese,** by the rules in `LORE.md`. No native reader has checked it yet.

## Risks

| Risk | Sign | Answer |
|---|---|---|
| Work spreads over many threads and nothing gets finished | Two versions open at once, pieces that stand in no plan | One plan, one open version, about eight threads at once (phish, 26 December, 04:20) |
| Pieces pile up unseen by phish | A list of "not judged" that grows | The next version waits until the last one is played |
| Our effects become a copy of a famous game | phish: "blatant wwm copy" | An own theme for each snake from Chinese sources first, then the effect |
| One PC is the narrow gate | Threads wait for the editor | Rules, tests, compiling and films in the cloud as far as they go |
| The look turns generic, Japanese or mixed | Curved swords, torii, armour from three countries | The lore thread looks at each new design |
| Bodies and animations cost more than all code | Forms and foes planned without a model in sight | Ask of each design: which model, which animations, from where |
| 20 hours are filled with walking and waiting | A tier with fewer first times than its minutes promise | Make the tier cheaper. Length follows content |
| Two paths, one half as good | The later one gets what is left over | Every region and foe is tested as both |

## Open questions

| Question | We assume | Decides |
|---|---|---|
| What may be spent on models and captured movement? | Nothing, until there is funding | phish |
| Is there a human path at all? | No work on it. Designs that need it wait, designs for the snake go on | phish |
| Is the story of `LORE.md` right? | Yes, as a draft | phish |
| How many regions, styles and forms will there be? | Three regions and Round Hills, six of twelve styles, the snake to tier 10 | What the first two chapters really cost |
| Do friends fight each other? | No, side by side only | phish |
| A phone or browser version? | Not planned | phish |

## Where the designs are

| Page | Answers |
|---|---|
| [BEASTS](BEASTS.md), [tables](data/beasts/README.md) | The beast path: five starters, a snake with 44 forms, marks, trails, costs |
| [CLIMB](CLIMB.md), [CULTIVATION](CULTIVATION.md) | What each of the 20 tiers brings, how ranks, gates and vessels work |
| [JOURNEY](JOURNEY.md) | The way to the ending, chapter by chapter |
| [ARTS](ARTS.md), [tables](data/arts/README.md) | Styles of people, their skills and finishers |
| [LORE](LORE.md), [WRITING](WRITING.md) | The world and every name. How each text for the player is written |
| [FATE](FATE.md), [BLOODLINES](BLOODLINES.md), `data/fate/`, `data/blood/` | Birth, karma, storms, sects, the heart demon, bloodlines |
| [HANDOVER](HANDOVER.md), [data](data/README.md) | How hero and foes behave, all numbers as tables, recorded runs |
| [Lessons from other cultivation games](https://claude.ai/artifact/7APAfqffqaQkV5TW1crUd1) | What players love and hate in this genre |
| [STATUS](STATUS.md), [PLAN](PLAN.md) | The browser game, on hold |

**For numbers tuned in Unreal, its own `Data` is the master.** Everything not built yet stays here.

## A heavenly idea

Good. This page is here to be beaten.

1. **Ask what the player does differently** because of it, and what it replaces. An idea that makes something else unnecessary is worth double.
2. **Give it its line in `docs/PLAN.md`,** under "Later", so that nobody builds beside the plan.
3. **If it changes where the game is going** (engine, look, length, story, something phish chose), bring phish one short choice with a recommendation.
4. **Then change this page** and add a line to the log. Do not leave a second plan beside it.

**Parked ideas:** boss fights heard as opera scenes · festivals by season · a photo mode that signs a picture with your seal · notes left by other players · shared runs against a friend's ghost · failing one sect's exam opens another's door · storms lured onto enemies · a real folk singer or storyteller recorded for one scene.

## Keeping this alive

- **The roadmap thread keeps this page.** It changes when a step is done, or when phish changes the order. Then this page, and a line in the log.
- **Copy no details here.** Numbers live in the data, designs in their page, states in `docs/PLAN.md` of the private repository.

| Date | Change | Why |
|---|---|---|
| 2026-12-23 | Edition 1 (`9032b87`), for the browser game. The story ends around tier 10 | phish: "tier 10 it is then" |
| 2026-12-23 | Edition 2 (`3e84a52`). The game is rebuilt in Unreal for the PC, beasts become a second path, friends move behind the ending | phish: "now in unreal for pc first", "multiplayer towards the end of roadmap after solo is great" |
| 2026-12-23 | The snake evolves in small steps. The climb grows, filled by learning | phish: "steady evolution, not immediately python to dragon", "8-10 hours is to little" |
| 2026-12-23 | The browser game is on hold | phish: "put the browser game competely on hold and out of focus for now" |
| 2026-12-24 | Edition 3. The proof has been played. Polish before new features, one way of working for all | phish: "weird and empty and cheap", "i want there to be some standardization" |
| 2026-12-24 | The snake goes first, the swordsman waits for funding, new places wait | phish: "just go all in on snake path all skills and effects for now until we have proper funding" |
| 2026-12-25 | Stage one gets its size, the first chapter a main quest, skins move to the very end | phish: "i like scope of stage one", "no, skins not now, much later" |
| 2026-12-26 | phish leans to the snake alone. New foes are beasts and spirits first, beating some of them opens skills and evolutions | phish: "snake only!???? idk but for now at least", "far more beast and spirits" |
| 2026-12-26 | **Edition 4,** half as long. States and versions leave this page, one plan rules. The title is *Path of the Snake*. Edition 3 with its lessons and sizes of the first nights is in git at `427f24e` | phish: "start organizing and prepate for future work to be within our framework" |
