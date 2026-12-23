# Roadmap

> **This is a guide, not the law.** phish on 2026-12-23: "make sure that its just a guide and not the ultimate source of truth in case
> any future thread or agent has a heavenly idea". If you have a better idea, follow [A heavenly idea](#a-heavenly-idea) and change this page.
> Where this page and the code disagree, the code is right. Where it and phish disagree, phish is right.

**Snapshot:** 2026-12-23, 19:30 UTC, `main` at `8a26a6b`, with pull request 29 (the climb) counted in. **Edition 1, with the finished calendar of the climb.** The design for birth,
karma, sects and pills and the one for co-op are still moving. [Anchors](#anchors) says what is settled and what is not.

**Two minutes to get going**

1. Read [Where we are going](#where-we-are-going) and [The order of work](#the-order-of-work).
2. Find your subject in [Tracks](#tracks). It names the files, the owner and the next step.
3. Read [What must not break](#what-must-not-break) before you touch rules, saves or enemies.
4. Check `git log origin/main` and the open pull requests, since this page is always a little behind.

| Page | Answers |
|---|---|
| This one | Where we are headed, in what order, and why |
| [STATUS](STATUS.md) | How the code works today and how to check it |
| [PLAN](PLAN.md) | The first design of each region and of the combat moves. Its milestones are history; this page took over |
| [CULTIVATION](CULTIVATION.md) | How the 600 ranks, gates, vessels and repainting work |
| [CLIMB](CLIMB.md) | What each of the 20 tiers brings, and when each system opens |
| [LORE](LORE.md) | The world, every name, how to write Chinese |
| `FATE.md` | Birth, karma, sects, pills. Only on branch `claude/project-thread-67hzxz` so far |
| [Lessons from other cultivation games](https://claude.ai/artifact/7APAfqffqaQkV5TW1crUd1) | What players love and hate in this genre |

## Where we are going

**In one sentence:** a third-person sword fighting game inside a Chinese ink painting, where a nameless porter climbs 600 ranks, and who
they become depends on how they fight, whom they spare and whose door they knock on.

What phish asked for, in their words, and what it means for the work:

| phish said | So |
|---|---|
| "insanely good and cool animations and mechanics" | The fight comes first. A new system that makes no fight better has to earn its place |
| "very chinese. VERY chinese." | Chinese ideas belong in the rules, not only on the surface: strokes, seals, debts, ledgers, seasons |
| "20 tiers and each sub tier has 10 levels and each level has low mid high" | The climb is long and always has a next step |
| "playing with friends is a must" | Co-op is part of the game. See [Together](#together). It comes early, because it gets dearer with every system built for one player |
| "tier 10 it is then" | **The story ends around tier 10 of 20.** Tiers 11 to 20 are a further climb for those who want it |
| "fighting monsters works too, essence is just an exp boost" | One way forward: fighting is enough for every breakthrough, and essence makes it faster. Done, on `main` |
| "addictive progress cycle but not quite actually" | Hard to put down because it is good. No paid chances, timers or daily chores, and no rank or item is ever lost |
| "tons of customization options", "tons of content and map" | Builds, looks and places, each of them different and not recoloured |
| Pill refining, tiers of the body, bloodlines like cold yin, talents with a price, a jealous heaven, cultivation demons, three ways, sects with an exam or a bribe (from a chat with a friend) | Stages 2 to 4. They are seeds, to be refined |
| "i bring ideas, you make them reality by effort and many agents and heavy thinking and designing" | Treat an idea as a seed: analyse it, design around it, attack the design, then build |

**Three things this game could be first at**, by our research: a solo 3D cultivation game with really good fights, a heart demon made of
your own deeds and habits, and a jealous heaven you can see coming and provoke.

**The biggest danger**, and the most common complaint in the reviews we read: every realm is the same fight with bigger numbers. So this is
the test for each piece of work: **what does the player do differently afterwards?**

## Where we are

Built in under a day. Everything below is on `main` unless it says otherwise. phish played a bit on
2026-12-23: "its very good, would be nice if theres sprinting though or other movement". **Difficulty and the speed on a phone are not judged yet**, and balance is measured by bots.

| Area | State |
|---|---|
| Regions | 3, playable from start to boss: the valley, Lantern Gorge, the Inkstone. Bots need 5 to 8 minutes each |
| Combat and movement | A sprint since phish asked for it, five-cut combo, deflect, slow-motion dodge, launcher and air cuts, finisher, great art, wall running, water running, flight. Done as planned |
| Foes | 13 common kinds, 3 bosses, 5 hidden masters whose manuals change a move |
| Ladder | 600 ranks, 19 different gate trials, 8 vessels, repainting beaten regions, 8 twists, and with pull request 29 a choice of three for four moves |
| Story and lore | 11 townspeople, 26 inscriptions, signs, journal. Talk has no choices, and nothing remembers a decision |
| Birth, karma, sects, pills | Designed in a second draft on a branch. The rules there follow an older draft and are not connected to the game |
| Gear, wardrobe, items | Nothing yet. The outfit code is a strong base for a wardrobe |
| Sound | All synthesised. phish: "music good so far". Effects not judged |
| Picture | Strong on a graphics card: 3 to 5 ms a frame on an RTX 4060. A phone has never been measured |
| Safety | 141 tests pass. No automatic check on pull requests, and saves cannot be migrated |

**How far the content reaches.** A steady bot leaves the last region in tier 3 of 20. The story is meant to end at tier 10, about 4 hours in for a person, and the whole climb to take 16 or 17
hours. All of these are guesses until phish has played for longer.

**What the tier 10 ending means.** The road from tier 3 to tier 10 is the next big gap. It is written and not built: three rematches that each give a treasure, and an ending on the
first peak (`LORE.md`, How it ends). It works with today's three regions. More regions make it richer, and the climb after tier 14 stays thin until there is a fourth.

## The order of work

There are no dates. Each stage ends with something playable, and brings at least one new move or pose worth filming. A bot can check rules, but only a person can say whether it is good.

```mermaid
flowchart TD
  S0["0 Firm ground"] --> S1["1 The fight answers"]
  S0 --> T1["Together 1: two heroes in one valley"]
  S1 --> S2["2 Someone kneels: deeds, sects"]
  T1 --> S2
  S1 --> R["6 The road to the ending"]
  S2 --> S3["3 Born different: blood, body, heaven"]
  S3 --> S4["4 Yourself: heart demon, furnace"]
  S0 --> S5["5 Things to own: swords, robes, looks"]
  S4 --> E{{"The story ends, at tier 10"}}
  R --> E
  S5 --> E
  T1 --> T2["Together 2: friends in every region"]
  T2 --> E
  S1 --> S7["7 New regions"]
  S7 --> S8["8 The further climb, tiers 11 to 20"]
  E --> S8
```

Building order and opening order are two things. `CLIMB.md` says at which tier the player meets a system. This page says what to build first.

**Told only "do the next useful thing"?** Take the first of these that has no open branch or pull request, and open a draft pull request at once
to claim it: 0.2 checks, 0.1 saves, Together 1, 0.3 effects, 0.4 memory of choices, the small ending (stage 6), the wardrobe.

**No verdict from phish yet on something?** Carry on, but do not tune balance.

### Now

**Stage 0. Firm ground.** Mostly small jobs that get dearer with every system added. They can run side by side.

| # | Job | Size | Why now |
|---|---|---|---|
| 0.1 | **Safe saves.** Step-by-step migrations, lotus and beacon ids that belong to a region, a backup, export and import as text | S to M | `save.ts` drops any save whose version is not 1. Ids are shared by all regions, so a new region with lotuses would find some already taken. Safari can also delete a page's storage after a week without a visit |
| 0.2 | **Checks on every pull request.** Types, tests, build, and bots over several seeds | S | For about eight minutes on 2026-12-23 `main` held a valley its bot could not finish. Threads merge fast and nothing watches |
| 0.3 | **One place for effects.** `World.gifts` for numbers, and one list of move changes that manuals, vessels, gear, blood and sects all use | S to M | Otherwise every system scatters its own checks through `player.ts` and `arts.ts` |
| 0.4 | **Memory of choices.** Saved story flags, answers in a dialogue, rewards | M | Sect trials, bribes, pleas and side stories all need it |
| 0.5 | **Texture leak.** `Stage.dispose` in `main.ts` leaves about 10 textures behind on each journey | S | Long sessions on phones |
| 0.7 | **A first phone reading.** Frame time, heat and load on phish's phone | S | On the phone setting and without foes, the valley reaches 282 draw calls and the gorge 469,000 triangles. We would aim for 200 and 400,000 |
| 0.8 | **Hold back the last tier.** The gate into tier 20, 落款, waits for a saved flag that the story is over | S | The climb thread adds it together with the ending, so that nobody is stuck before that. The ending is written in `LORE.md`, How it ends |

*Done when* old saves load, a pull request that breaks a bot turns red, and ten journeys leave no more textures than one.

**Stage 1. The fight answers.** Cheap changes that every fight feels.

- Done, on `main`: sprinting, on keyboard, gamepad and phone. More ways to move (輕功) follow. The build thread is making bamboo that you can bend and fling yourself from.
- A wider deflect window on touch, on from the start.
- Done, on `main`: deflecting in the middle of a cut, and the five masters' own bodies and attacks.
- Growth you can see. Outgrown foes kneel or run, and villagers bow after a breakthrough: done, on `main`. An aura in five inks is still to do.
- Small ranks pass quietly and only a tier is a ceremony. It ends in a calm place, saved, with one line on what comes next.
- A great art for each boss line. `PLAN.md` promised it, and only one exists.
- Then balance, from what phish says after playing.

*A bot can check:* all three skills finish every region, and no loop pays far more than normal play. *A person:* does phish start a second session
unasked, and does a new tier feel stronger?

### Together

phish on 2026-12-23: "playing with friends is a must". The thread "Add playing with friends" owns this and is comparing browser, Roblox and Unity once more. It runs beside the numbered stages, in two steps.

**Together 1. Two heroes in one valley** (M to L). Do this before the systems of stages 2 to 5 are merged, since each of them needs to know whose it is.

- **What helps.** The rules in `src/sim` run at a fixed 60 steps a second, take an `Input`, and know nothing of drawing.
- **What is in the way.** `World` holds one `player`. Slow motion and hit pauses belong to the world, so a friend's perfect dodge would slow your sword too. Travel moves everybody. Foes
  look at one hero only.
- **How we would do it.** One copy of the rules is the truth, on the host's machine or on a small server. Guests send what they press and see everybody else a moment late. The same
  rules running on each machine in step is not safe, since a phone and a PC can round numbers differently.
- **The connection is open.** Three ways to try: the friends connect directly (WebRTC), a small game server such as Colyseus, or the live `room` that a Claude artifact page offers. The last
  needs no server of ours but loses messages now and then. Nobody has tried it at game speed.

*Bot:* two bots finish the valley together, and one alone plays exactly as before. *Person:* phish and a friend beat the abbot together and want to go on.

**Together 2. Friends in every region** (L). Joining and leaving in the middle, a foe strength that fits two, ranks far apart, gate trials side by side, who gets what, what a guest keeps.

**Until step 1 is done, for all threads:** what belongs to a hero (rank, vessels, karma, pills, gear, looks) stays apart from what belongs to the world (bosses, beacons, land). New code takes the
player as an argument and does not reach for `world.player`. Menus and choices must not need the world to stop.

### Next

**Stage 2. Someone kneels** (L). The last foe standing may beg. Spare him, kill him or let him pay. Deeds are remembered and decide the way:
orthodox, unorthodox or demonic. Three sects to find in the world: House of Yong, White Sleeves and the Beggars, each with a door, a trial and an art
that changes a move. **One honest bribe belongs in this first version**, because it was phish's own idea.
*Bot:* the Beggar Sect gains nothing, a way can turn, and a button pressed too early never kills a kneeling man. *Person:* did you hesitate?

**Stage 3. Born different** (L). Birth, with blood, body and root, each a rule and a price and never a plain bonus. The body
changes in visible steps over the first five tiers. Heaven's envy as a cloud you can call down
or hide from. It builds on the 19 trials in `src/sim/trials.ts` and does not replace them.
*Bot:* each blood beats each boss in similar time, and without a birth nothing changes. *Person:* can you describe your blood in one sentence?

**Stage 4. Yourself** (M). The first heart demon, which fights with your habits. The furnace, with two pills and a fire tended by hand.
*Bot:* a player with one habit is read, and one who varies wins sooner. *Person:* is the fire fun the fifth time?

**Stage 5. Things to own** (L). Swords and robes with ranks, found and never bought, looks apart from effects. A choice of three at each tier that
changes a move. The first four are built and wait in pull request 29. The swords, robes and the deeds that win them are listed in `CLIMB.md`.
*Bot:* no pick sits in more than half of the best builds. *Person:* would you show your hero to a friend?

**Beside these, at any time:**

- **The wardrobe** (M), the cheapest customization there is: robes, hair, colours and swords. First let `dress()` in `src/view/outfit.ts` tell two looks of one
  figure apart, since it caches by name only. Then let `actors.ts` rebuild the hero, save the look, and add the screen in a file of its own. Looks change no number.
  *Done when* 4 robes, 4 hairstyles, 6 palettes and 3 swords survive a reload and can be told apart on a phone. A few are free from the start and the rest are found.
- **The land of a new region** (stage 7), hidden from players until its pitch has phish's yes.

**Stage 6. The road to the ending** (M). The climb thread takes this next, so it runs beside stages 2 to 5. **A small ending comes first:** tier 10 reached and three bosses beaten, then the last card and
the dinner at Aunt Qiu's. After that the rematches at tiers 5, 7 and 9 with their treasures, and the word 永 written stroke by stroke. The words are in `src/lore/ending.ts`.
*Bot:* reaches the ending from a new game. *Person:* somebody who stops there feels that they finished the game.

### Later

**Stage 7. New regions** (L each). phish wants a lot of map, so the land can start any time, hidden. The lore has room for two:

- **A place about glue** (膠), before the ending, near tier 8: what holds people together. `LORE.md` leaves this slot open. With playing with friends in mind, it may be the better first choice.
- **The painter's empty studio** (筆), in the further climb, where `CLIMB.md` puts it at tier 16.

Each needs its own movement, 3 or 4 foes with habits of their own, a boss, a sect door and two duellists. *Bot:* finishes it, and passes no gate early. *Person:* names one thing that only this
region does.

**Stage 8. The further climb** (XL). Tiers 11 to 20, for those who want more: two twists at once, three bosses in a row, flooded regions, the last fight painted by the player, the signature. It
combines rules that exist rather than adding systems. *Test:* something new at least once an hour. Ask "what do you want to do next?" Any answer but "the next level" passes.

**Why this order**

- **Fight before systems.** Everything else multiplies the fight. If it is not fun, no sect saves it.
- **Deeds before birth.** Deeds touch the story at once. Birth multiplies the balance work of all that follows. `FATE.md` puts both into one first stage; this
  is a suggestion to split it, so that phish can judge each part alone.
- **The ending early, in a small version,** because a game with an end can be shown to a friend.
- **Regions whenever there are hands,** because no system makes three known places new.

**If time is short:** stages 0 and 1, Together 1, the small ending and stage 2, then one new region.

## The climb at a glance

[CLIMB.md](CLIMB.md) holds the calendar, and it has been through two critics. In short, with hours for a person at half the speed of a bot:

| Tiers | From | What opens | Built |
|---|---|---|---|
| 1 to 5 | 0 h | The three regions. Birth, kneeling and karma, pills, the first sword, the paper rematch | Regions, ladder, two of the choices of three |
| 6 to 10 | 1.3 h | First sect, heaven's envy, first heart demon, robes, two rematches, **the ending** | Twists, two of the choices of three |
| 11 to 15 | 3.8 h | Later choices, two twists at once, returning masters, three bosses in a row, high water | Gates only |
| 16 to 20 | 8.2 h | The fourth region, one-blow duels, the player's own painting, the signature. **Thin until a fourth region exists** | Gates only |

At most one new system opens in 15 minutes.

**How much content 16 hours need.** Estimates, at 3 to 4 honest hours of play per region. The first long playtest should correct them.

| | Have | Aim for | Cost per hour of play |
|---|---|---|---|
| Repaint twists | 8 | 12 | lowest |
| Duellists | 5 | 8 to 10 | low: one body and an arena |
| Manuals and move choices | 5, and 12 with pull request 29 | about 30 | low |
| Scenes of a few lines | about 30 | 70 to 100 | low |
| Swords and robes | 0 | 16, plus dyes, hair and cuts | medium |
| Common foes | 13 | 20 to 25 | medium |
| Regions, each with a boss | 3 | 5 or 6 | highest, and nothing replaces them |

**The other lever** is `LADDER.last` in `src/sim/cultivation.ts`. It stretches or shortens the climb with all 600 ranks kept. phish asked for a very long climb, so let it grow with every
new region.

## Tracks

An owner is the thread that knows a subject best. Ask it or read its notes first. Threads end, so if one is gone, its subject is free.
Side threads work on their own branch and open a pull request. The build thread merges and republishes the playable link.

| Track | Files | Owner | Next step | Do not forget |
|---|---|---|---|---|
| **Build** | `src/sim/world.ts`, `player.ts`, `types.ts`, `tuning.ts`, `src/ui.ts`, `main.ts` | Build wuxia cultivation game | Flinging from bamboo, easier deflecting on phones, then stage 0 | Balance waits for a person. Side paths in the valley |
| **Climb** | `cultivation.ts`, `meridians.ts`, `trials.ts`, `twists.ts`, `ways.ts`, `docs/CLIMB.md` | Build a huge cultivation levelling system | The rematches and the ending, then swords, robes and looks | The aura in five inks |
| **Who you are** | `src/sim/fate.ts`, `sects.ts`, `pills.ts` on its branch | Add sects, bloodlines and karma | Critics, then one joint design | The draft code reached 3.1 times plain damage, against a rule of 25% more |
| **Figures** | `src/view/figure.ts`, `poses.ts`, `outfit.ts`, `actors.ts`, `tools/studio` | Make the hero run and fight beautifully | The run, after phish has seen it | Next heavy job: kneeling in poses you can read |
| **Wardrobe** | `src/view/outfit.ts`, `actors.ts`, `types.ts` (`Save`), a new screen | Nobody yet | See "Beside these" above | Agree with Figures first, who own the first two files |
| **Lore** | `src/lore/`, `src/scroll.ts`, `docs/LORE.md` | Make the world deeply Chinese | Check the sect texts | **No native reader has checked the Chinese.** The abbot should be spared like the others, but `SPARED` leaves him out |
| **Sound** | `src/audio.ts`, `src/audio/`, `tools/listen.ts` | Improve game sound and music | Sound for whatever stage 2 brings | Real instrument or voice recordings were offered |
| **Picture** | `src/view/scenery.ts`, `ink.ts`, `meadow.ts`, `stages.ts` and others | Use gaming PC for better graphics | Phone budget (0.7) | Blender is on phish's PC and unused. Boss arenas were seen only in stills |
| **Platform** | `src/save.ts`, checks, packaging | Nobody yet | 0.1 and 0.2 | Safari's storage rule |
| **Together** | `World` in `src/sim/`, a new folder for the connection | Add playing with friends | Together 1 | Agree with Build, who own `world.ts` |
| **New regions** | a new file beside `src/sim/inkstone.ts` | Nobody yet | Pitch and rough land, hidden | See the recipe below |

**What can run at the same time without stepping on toes:** saves, checks, wardrobe, kneeling poses, region land, sect texts.
**Where threads collide:** `world.ts`, `ui.ts`, `actors.ts`, `STATUS.md` and `src/lore/brush.ts`. Keep hooks there small, put new screens and rules
in new files, and say in advance what you will touch.

**Recipe for a region.** The `Region` data in `src/sim/level.ts` is clean. The rest is not: a fourth id gives 21 compile errors in 10 files, which is good, but other places
silently treat an unknown region as the valley or the Inkstone. Look at `scenery.ts`, `stages.ts`, `story.ts`, `audio.ts`, `ui.ts` and the ferry
in `world.ts`. While building region four, gather these into one record per region.

**Recipe for a foe.** It needs `FOES` (`src/lore/names.ts`), `ENEMIES` (`src/sim/tuning.ts`), an outfit or a body, a windup sound and an answer in the bots. Only the first two are caught by the compiler, and a foe
without a body has crashed the page before.

## What must not break

**Safety.** Break one of these and you break somebody else's work. Talk to the owner first.

1. **Old saves load**, in every published version. The link is public and goes live at once.
2. **Every region can be finished by bots**, over several seeds.
3. **`src/sim` draws nothing** and imports no Three.js. Bots, tests and any later move to another engine depend on it.
4. **Equal rank changes nothing.** Fights are tuned at equal rank, and a story boss always meets the player as an equal.
5. **Whoever has not chosen a birth plays as before**, so bots and tests hold.
6. **`?test`, `?low` and `game.load`** keep working, since the photo and check tools use them.
7. **Run `tools/font.py` after adding a Chinese character**, and never merge `brush.ts` by hand.

**Taste.** Good reasons stand behind these, and a better idea may bend them. Show a small version on a branch and say which one it bends.

8. **Might opens no gate.** Rank, gear, blood and pills never touch speed, jump or flight. (The tests prove the gates, so a new way to move needs new tests.)
9. **All bonuses together** keep the best build within about 25% of the plainest. `World.gifts` stops at 1.6 for most factors, which is looser than this.
10. **No tricks that punish leaving:** no paid chances, waiting timers, daily chores or streaks. phish wants "addictive but not quite actually".
11. **The Beggar Sect only has disadvantages.** phish asked for that. An honest joke, no hidden prize.
12. **No new permanent button on a phone**, and every danger can be read before it strikes.
13. **Chinese is real Chinese**, by the rules in `LORE.md`.

## Open branches

Questions that could bend the road. Only phish can close the first five. Until then we build on the working assumption.

| Question | Working assumption | Would change it | Cost of waiting |
|---|---|---|---|
| **Is it the right difficulty, and does it run well on a phone?** | Good enough to build on. phish: "its very good" | phish's first long play | **High.** All balance rests on it |
| **How do friends connect, and how many?** | Two to start, by invitation, fighting side by side and not against each other | The first prototype, and phish's taste | Medium. The rules come first and fit any answer |
| **Steam or an app store?** | A link is enough | phish wants a release | Low. Web games have reached Steam in a wrapper, and phone stores are harder |
| **Unity, Roblox or stay?** | Stay with Three.js, as recommended to phish | Unity: realistic swappable characters, one huge seamless map, consoles. Roblox: it would make friends easy, but means starting over without the ink look. The co-op thread is comparing the three again, now that friends are a must | Grows with each scene. Rules and data would carry over |
| **Random or provoked lightning?** phish and a friend spoke of random strikes | Provoked by playing well, always with a warning | phish's answer | Low until stage 3 |
| Which region comes next? | A place about glue, before the ending. The painter's studio follows | A better pitch, with phish's yes | Medium. Land takes longest |
| Is the title "The Unpainted Peak" right? | Yes, chosen by Claude | phish's taste | Low |

**Told to phish, but changed since.** The drafts choose birth about ten minutes in rather than at the start, and drop the Beggar Sect's secret. Tell phish when those systems
are shown.

## Risks

| Risk | Sign | Answer |
|---|---|---|
| Co-op is bolted on last | A new system reaches for `world.player` | Together 1 before stages 2 to 5 merge |
| We build for days without a longer play by a person | Another stage done, still no word on difficulty | Ask for 20 minutes of play, make it easy, and watch before asking questions |
| Bigger numbers, same fight | A tier whose entry in the calendar is only might | Every tier gets a move, a habit, a rule or a place |
| Five systems at once bury the player | More than one new thing in 15 minutes | Move openings to later tiers |
| Bonuses multiply | One build in every bot's top ten | Simulate all parts together. Suspect first whatever rewards throwing blows back |
| Threads break each other | `main` red, or the same file in three pull requests | Automatic checks, small merges, one owner for each shared file |
| Phones fall behind the PC picture | `tools/tour.ts` with `low` climbs past the budget | Check each picture change on both settings |
| Chinese that a reader laughs at | First native reader | Find one before any release |

## Anchors

What this edition stands on, and what the next one waits for.

| Anchor | State | Then |
|---|---|---|
| Three regions, combat, lore | Solid | |
| Ladder, trials, twists | Solid, on `main` since pull request 24 | |
| Research on other games | Solid, built into this page | |
| Calendar over 20 tiers | Solid after two critics: `CLIMB.md`, pull request 29 | |
| Birth, karma, sects, pills | Second draft, critics to come | Fix stages 2 to 5, their sizes and their order |
| Where the story ends | Decided by phish: around tier 10. How it ends is Claude's draft in `LORE.md`, with the words in `src/lore/ending.ts` | Phish's reading of it. Nothing is built yet |
| Playing with friends | Decided by phish: a must | The first prototype settles the connection |
| phish's first long play | A first short one: "its very good" | Balance, phone budget, and whether stage 1 is done |

## A heavenly idea

Good. This page is here to be beaten.

1. **Ask what the player does differently** because of it, and what it replaces. An idea that makes something else unnecessary is worth double.
2. **If it can be undone,** try it small, on a branch, and show a picture, a clip or a link. No permission needed.
3. **If it changes where the game is going** (engine, look, length, story, something phish chose), bring phish one short choice with a recommendation.
   A throwaway version on a branch is always fine. Merging it is what needs phish.
4. **Then change this page** in the same pull request and add a line to the log. Do not leave a second plan beside it.

**Parked ideas,** free to take: boss fights heard as opera scenes · festivals by season · a photo mode that signs a scroll with your seal · notes left by other players on the scroll,
the cheapest way to play "with friends" · shared runs against a friend's ghost · failing one sect's exam opens another's door · storms lured onto enemies ·
a real folk singer or storyteller recorded for one scene.

## Keeping this alive

- **Whoever finishes a stage or changes the order** updates this page in the same pull request: the snapshot line, the area in [Where we are](#where-we-are), the anchor, the log.
- **Do not copy details here.** Numbers live in the code, designs in their own page. This page links.
- **Compare the snapshot with `git log`** before you trust it. On the first day 25 pull requests were merged.
- Longer evidence behind this edition (code audit, systems, platforms, thread history) is in the project's shared folder under `roadmap/evidence/`.

| Date | Change | Why |
|---|---|---|
| 2026-12-23 | Edition 1, the base | phish asked for a roadmap that future threads can find their way by |
| 2026-12-23 | The story ends around tier 10 | phish: "tier 10 it is then" |
| 2026-12-23 | Co-op becomes part of the plan and comes early. Sprinting joins stage 1 | phish: "playing with friends is a must" |
| 2026-12-23 | The climb now follows `CLIMB.md`. The ending becomes a stage of its own and starts small. Regions may start at any time | The calendar passed its critics, and the ending is written |
