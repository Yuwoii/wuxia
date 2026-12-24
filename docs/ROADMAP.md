# Jiansheng: Path to Eternity. Roadmap

> **This is a guide, not the law.** phish on 2026-12-23: "make sure that its just a guide and not the ultimate source of truth in case
> any future thread or agent has a heavenly idea". If you have a better idea, follow [A heavenly idea](#a-heavenly-idea) and change this page.
> Where this page and the code disagree, the code is right. Where it and phish disagree, phish is right.

**Snapshot:** 2026-12-23, 23:15 UTC, `main` at `f038a98`. **Working title: Jiansheng: Path to Eternity** (see [LORE.md](LORE.md#the-title)). **The browser game is on hold,** and Unreal is the only game being worked on. **Edition 2: the game moves to Unreal.** phish, 19:56 UTC: "now in unreal for pc first unreal engine 5.9 downloading rn",
and 19:57 UTC: "multiplayer towards the end of roadmap after solo is great".
In Unreal the first valley stands (phish: "i like the valley, looks great"), and the swordsman moves and fights a wooden training post in it (phish: "movement looks alr for the beginning so far"). Next come the bandits and the snake, each made by a thread of its own. A [proof](#stage-1-the-proof) comes first, and **its result can change everything below it**. Edition 1, the plan for the browser game, is in git at `9032b87`.

**The working title** is *Jiansheng: Path to Eternity* (phish, 2026-12-23, 23:18 UTC: "working title for now"). *The Unpainted Peak* is the browser game, which keeps its name.

**Two minutes to get going**

1. Read [Where we are going](#where-we-are-going) and [The order of work](#the-order-of-work).
2. Find your subject in [Who does what](#who-does-what). Cloud threads cannot open Unreal, so see what they can do instead.
3. Read [What must not break](#what-must-not-break) before you touch rules, saves or models.
4. Check `git log origin/main` and the open pull requests, since this page is always a little behind.

| Page | Answers |
|---|---|
| This one | Where we are headed, in what order, and why |
| `docs/PLAN.md` in the private repository [wuxia-unreal](https://github.com/yuwoii/wuxia-unreal) | The plan of the proof: steps, budgets, models. **It wins over stage 1 here** |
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
A rule may still be tried there, when that is quicker than in Unreal. If the proof fails, it is also what we fall back on.

## The order of work

There are no dates. Each stage ends with something phish can play. A bot can check rules, but only a person can say whether it is good.

```mermaid
flowchart TD
  P1["1a The proof: the look of one scene"] --> V1{"phish likes the look?"}
  V1 -->|yes| P2["1b The proof: a swordsman and one fight"]
  V1 -->|no| X
  P2 --> V{"phish likes the fight?"}
  P2 --> N["1c The proof: the snake"]
  N --> G
  V -->|yes| G["2 Ground, and three small tests"]
  V -->|no| X["Change what failed, or choose again"]
  G --> F["3 The first valley, whole"]
  F --> C["4 The climb and who you are"]
  F --> B["5 Beasts: more forms, more starters"]
  F --> R["6 Gorge, Inkstone, and a small ending: a whole game"]
  R --> M["7 The middle chapters"]
  C --> M
  B --> M
  M --> E{{"The full ending, at tier 10, for people and for beasts"}}
  E --> S{"Is solo great? phish decides"}
  S -->|yes| T["8 Friends"]
  S -->|"not yet"| C
  T --> L["9 The further climb"]
```

### Stage 1. The proof

The thread on phish's PC builds it, by the plan in the private repository. In short: build, test and picture work from the command line; then **the look**; then the swordsman; then **the fight**; then a snake that evolves once.
**phish judges twice, after the look and after the fight, and nothing goes on before the first yes.** Everything in the proof may be thrown away.

| Step | State on 2026-12-23, 22:56 UTC |
|---|---|
| Build, test and picture from the command line | Works |
| The look | **Passed.** phish: "i like the valley, looks great" |
| The swordsman | **Good enough to go on.** phish: "movement looks alr for the beginning so far". All five sword forms, guard, dodge and jump are in, and his feet no longer slide |
| The fight | A wooden training post strikes back: deflecting, sparks, the short freeze and being hurt work. A practice bout is being filmed for phish. **The verdict on the fight is still open** |
| The bandits | Their fighting matches the browser game's recorded fights. The bandit thread makes the rest |
| The snake | The snake thread makes its rules and two bodies, 6 m and 10 m long |
| Speed | The packaged game has not been measured yet |

What this page adds:

- **Three things carry the feel** (`HANDOVER.md`): remembered button presses, the short freeze when steel meets, and cuts that turn to the foe and drive forward. Animations alone will not save a fight without them.
- **The camera is part of the fight.** Follow, keep the foe in view, let bamboo fade instead of hiding the hero. An optional lock on one foe is worth trying, on gamepad and mouse.
- **Start from the handover's numbers, then trust the eye.** Timing, reach, speed and freeze may change when the feel asks for it. Write each change down. Leave damage, health and ranks alone.
- **The rules say when a blow lands,** and the animation is fitted to that moment. In Unreal most tutorials do the opposite and let the animation decide.
- **Unreal's movement carries the body, and our rules give it the velocity** (`HANDOVER.md`, "Who moves the body").
- **How the hero moves matters more to phish than anything around him.** An earlier run "looked really bad" to them. Show a short clip early and often.
- **The hero of the proof is a stand-in** from a free pack. His looks, and a set of real Chinese sword moves, are the first things worth paying for, if phish agrees.

**What the proof must tell us besides,** written down by whoever builds it:

- How long one change takes from idea to picture, and what Claude could not do in the editor.
- What each animation and model came from, its licence, and what a good set would cost.
- How much memory and disk the one scene uses. The card has 8 GB.
- Which parts of the fight rules proved worth keeping, and which Unreal does better.

**If something fails**

| What | Then |
|---|---|
| The look | Better light and bought models first. After two tries, ask phish whether a painted look would please more |
| The fight feels stiff | Animations made for sword fighting, bought or captured, before any more code |
| Slow all the time | Upscaling, simpler shadows, fewer plants, in this order. Baked light only as the last way out: every later visit to a place at another hour would have to pay for its own light. Measure in a packaged game and not in the editor |
| Single jerks | Usually shaders or files being prepared, and fewer plants will not help. Look at Unreal's shader precaching and its profiler first |
| Claude cannot work well in the editor | More in code and data, less in the editor. If that is not enough, bring phish the choice of Unity again |
| The snake is no fun | Ask the beast thread for another body, for example a fox or a tiger, which are nearer to ready-made animations |

### Stage 2. Ground

Small jobs that get dearer with every week.

| # | Job | State, and why |
|---|---|---|
| 2.1 | **A home for the project** | Done: the private repository [wuxia-unreal](https://github.com/yuwoii/wuxia-unreal), with a second copy on the PC's other disk. Store packs stay out of it, since they can be fetched again, and are listed in its `docs/ASSETS.md`. Maps and assets of Unreal cannot be merged, so one person at a time changes a file |
| 2.2 | **The rules as data** | Done for the climb, foes and gear: `docs/data`, written by `npm run export`. Not yet loaded by Unreal. Birth, sects and beasts to follow. After the proof, decide which copy is the master, since two that both change drift apart |
| 2.3 | **The rules as plain C++,** with no Unreal types | **Starts after phish's yes to the fight,** as the proof may still change the engine. Then it compiles and is tested in the cloud, so several threads can work without phish's PC |
| 2.4 | **Runs to check against** | 16 are recorded in `docs/runs`: single moves, and a few exchanges with one bandit. **Keep them short and on flat ground.** Chance and position feed every fight, so a long one drifts apart after the smallest difference (we tried it). Compare whole fights by numbers over many bot games: won, time, wounds |
| 2.5 | **Saves with migrations,** several slots, the hero apart from the world | The browser game has a version number but no migrations, so raising it would erase every save |
| 2.6 | **A list of every outside file** (`docs/ASSETS.md` in the private repository)**:** link, licence, price, date, and whether it is marked NoAI | Prefer files without that mark, and never feed a marked one to a generator. Finding out late means remaking |
| 2.7 | **A test that plays.** A bot in the engine walks the scene and wins the fight, before each merge | The browser game's bots caught what nobody saw |
| 2.8 | **Budgets** for frame time, graphics memory and disk | The plan of the proof has the first: 60 pictures a second on average at 1080p, the slowest one in a hundred under 25 ms |

**What the rules own and what Unreal owns** (a suggestion, for 2.3): the rules own states and timings, deflect, dodge, damage, balance, qi, rank and what a foe decides to do. Unreal owns movement, collision, ground, camera and the way a foe finds its path.
Unreal tells the rules who stands where, and the rules answer with events. Do not port `move`, `terrain.ts` or `wall.ts`, only their numbers.

**Three small tests, right after phish's yes to the fight,** on the proof's own scene. They run beside the jobs above and decide what stages 3 and 7 may count on.

| Test | Question | If not |
|---|---|---|
| **The return:** the same place at another hour, one path closed, one open, one new foe | Does it feel like a new place? **The whole middle of the game rests on this** | Drop whole chapters together with their price, and put the work into a second new region |
| **One load,** carried through the same scene | Is carrying fun? | Loads go. The beam of the first chapter stays |
| **Grey boxes:** a moving floor, a cord between two bodies, a beam that sweeps | Can we make the three hard things? | The chapter that needs one is redesigned |

*Done when* another thread can change a number or a rule in the cloud, and it turns up in the game on phish's PC with nothing broken.

### Stage 3. The first valley, whole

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
**Build one style first, Wudang,** its rule, three skills and Sword Intent, on phish's own hands, and count what it cost. Only then decide how many there will be. Every style needs its own animations, and that decides the number.
Bring over **one system at a time, and only once it changes a fight.** The Beggar Sect still only has disadvantages.
*Person:* can you say in one sentence who your hero is?

**Stage 5. Beasts.** Eight snakes first, up to the Assassin Viper, then the snake to tier 10, with real choices on the way. A second starter only after that, and one with a very different body. Then how the world treats beasts: hunters, sects, taking human form.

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

Tiers 11 to 20: new regions, arts that open only here, twists on old ones, the last forms, the signature. `CLIMB.md` holds the calendar, and `LORE.md` leaves room for the painter's empty studio (筆).
Ask players "what do you want to do next?" Any answer but "the next level" passes.

**Why this order**

- **Proof before ground,** because ground for the wrong engine is lost work.
- **Friends late,** because phish wants solo to be great first. It costs more than building them in from the start, and the habits below keep that price down.
- **One whole valley before three half ones.** It shows what a region costs, and only then can we say how many there will be.
- **A small ending before the middle.** Rushed last stretches are what this genre is blamed for, and every chapter can then be added to a game that already works.
- **The snake from the start, the other beasts late.** One beast shapes the rules. Five would shape the bill.

**If time is short:** stages 1 to 3, *The Sweepers*, the climb up to birth and the first sect, the snake to tier 5, and a small ending in the valley.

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

**Only one machine has Unreal: phish's PC.** That changes how we work. Cloud threads prepare, and the thread on the PC puts it together. It should never wait for a design, and never have three threads in its editor.

| Track | Owner (thread) | Now | Needs Unreal? |
|---|---|---|---|
| **The Unreal project** | Build the first Unreal version | The swordsman's side of the fight, better ground, speed. Puts the work of the next two rows into the game | Yes. Nobody else opens the project there |
| **Snake for the proof** | Build the snake for Unreal | Rules in C++ with tests, and models, on its own branch of the private repository | No, the PC thread builds them in |
| **Bandits for the proof** | Build the bandits for Unreal | The same for the bandits, one of them with a slow, heavy blow | No, the PC thread builds them in |
| **Plan of the proof** | Rebuild the game in Unreal | Plan written, in the private repository. Friends rest until stage 8 | No |
| **Rules handover** | Build wuxia cultivation game | Part 1 of the handover is done, enough for the proof. Then part 2, and 2.3 after the fight has phish's yes | No |
| **Beasts** | Create a playable beast path | Design, tables and balance model are done: `BEASTS.md`. Next, answers for the proof, and tuning once somebody has played it | No |
| **Climb** | Build a huge cultivation levelling system | Numbers are exported, the way to the ending is designed (`JOURNEY.md`). Next, its pace together with the martial arts | No |
| **Martial arts** | Design martial arts skills and styles | Twelve styles are designed: `ARTS.md`. Next, answers for the first build, and bots for crowds | No |
| **Who you are** | Add sects, bloodlines and karma | Rules, tests and tables are on `main`. Fourteen bloodlines with their finds are designed: `BLOODLINES.md`. Next, phish's word on them, then what of it opens in the first valley | No |
| **Figures** | Make the hero run and fight beautifully | A list of every animation the hero needs, with real sword forms as reference, and which ones can be bought | No, until models arrive |
| **Lore** | Make the world deeply Chinese | What a painted world means when it no longer looks painted. A check that bought models are Chinese and not Japanese. Owns `WRITING.md` | No |
| **Sound** | Improve game sound and music | Tunes as files that Unreal can play in layers, and a list of sounds for the proof | No |

**Free to take:** the asset list (2.6), saves (2.5), a budget sheet (2.8).

**How work reaches the PC:** other threads cannot write to the thread on the PC, so questions and notes for it go through the project's coordinator. Designs and data through the public repo, models and the Unreal project only through the private place (2.1). Say what you hand over, where it lies and how to see that it works.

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
| **Is Unreal right for us?** | Yes, phish chose it | The proof | None. The proof is running |
| **What may be spent on models and animations?** | Free ones without asking, then one short shopping list for phish | phish's answer | High after the proof. It decides the look more than anything we write |
| **Does the painted scroll stay as the story?** | Yes. It may even gain: inside the picture the world looks real, and only at its unpainted edges do you see paper | The lore thread, and phish's taste | Medium. Names, ending and title rest on it |
| **Unreal's ability system or our own rules?** | Our own, and none of it in the proof. That keeps bots and cloud work | What the proof finds about effort | Medium. Settle it before stage 3. Unreal's system brings help for playing online, so weigh stage 8 too |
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
| It looks good and plays worse than the browser game | phish goes back to the link | Play both side by side after the fight of the proof and at the end of stage 3 |
| 20 hours are filled with walking and waiting | A tier with fewer first times than its minutes promise (`tools/journey.ts` counts them) | Make the tier cheaper. Length follows content |
| Styles multiply the animations | A style planned without a list of its clips | One style complete and counted, before the others |
| The middle feels like repeating | The return test bores phish | Fewer chapters at a lower price, and a second new region |
| Designs run far ahead of the game | Twelve styles, 104 beast forms and eight chapters on paper, one valley in Unreal | No new large design until the fight has phish's yes. Cloud threads sharpen what the first valley needs |
| Two paths, one half as good | Beasts get what is left over | Every region and foe is tested as both |
| Friends turn out dear in stage 8 | A rule that looks up "the player", a pause outside the one switch | The seven habits, checked at the end of each stage |
| Bigger numbers, same fight | A tier that brings only might | Every tier gets a move, a habit, a form, a rule or a place |

## Anchors

What this edition stands on, and what the next one waits for.

| Anchor | State | Then |
|---|---|---|
| Engine and platform | Decided by phish: Unreal 5.9, PC first | |
| The proof | The look has passed, the swordsman moves well enough to go on, the fight is being made | **Edition 3.** Sizes, order and the number of regions are guesses until then |
| Friends | Decided by phish: a must, towards the end, after solo is great. Works between bots in the browser | phish's word that solo is great |
| Rules handover | Part 1, tables and 16 runs on `main`. Not tried in Unreal | Stage 2 |
| Beasts | Wanted by phish. Fourth draft: a snake in small steps, stronger forms harder to get. Tables exported, nobody has played it | Whether winding is fun, in the proof. Then whether two pythons play differently, then sizes and order of stage 5 |
| Birth, karma, sects | Third draft after three critics, rules and tables on `main`. Bloodlines: first draft in `BLOODLINES.md`, on paper only | Stage 4 |
| The way from tier 3 to 10 | Approved by phish, with more length: "return for now, rest sounds good" | The return test, and one chapter played |
| Martial arts | Twelve designed, six promised, Wudang built first | How many styles, and their share in the pace |
| Calendar, ladder, ending, swords and robes | Solid, for people. Hours were guesses for the browser game | The same for beasts |
| phish's taste | "its very good" on the browser game, "music good so far", "i like the valley, looks great" and "movement looks alr for the beginning so far" on Unreal | The verdict on the fight |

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
