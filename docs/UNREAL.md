# The first proof in Unreal

phish, 2026-12-23: "now in unreal for pc first", with Unreal Engine 5.9. The look to aim for is Where Winds Meet, "ink isnt a must", and still "VERY chinese".
This is a **small proof, to be judged by phish before anything else moves**. The gaming PC thread builds it. The browser game stays playable and is the source of the rules.

In it: one valley scene, a human with a sword, a snake with one evolution, one kind of foe, and later a friend who joins over the internet.
Not in it: menus, saves, ranks, sects, other regions, a phone version.

## Order, and what counts as passed

| | Step | Passed when |
|---|---|---|
| 0 | **Ground.** An empty C++ project, Epic's editor link for Claude, one test and one screenshot, each started by a single command | Build, test and picture work from the command line without a click |
| 1 | **The look.** About 150 × 150 m: a paifang, a path, a bamboo grove, a stream, a small hall, karst peaks in mist, low sun. One figure stands in it | phish sees a picture and a 20 second film and likes the direction. **Stop here until then** |
| 2 | **The human.** Run, sprint, jump, dodge, guard and deflect, the five cuts, the Last Stroke | Deflect and dodge answer on the frame after the key. No sliding feet in a slow-motion film |
| 3 | **The fight.** Three bandits with slash and lunge | phish plays five minutes. A simple bot wins some and loses some, and every blow can be seen coming |
| 4 | **The snake.** Moves, fights and evolves once, by the beast thread's design | Its body follows the ground and its own path. phish would play it for longer than a minute |
| 5 | **A friend.** One hosts, one joins | Two windows at 100 ms delay and 3% loss finish a fight. Then two homes do |
| 6 | **Hand over.** A folder phish can start with a double click and send to a friend | It starts on a PC without Unreal |

**Speed, from step 1 on:** on phish's RTX 4060 (8 GB) at 1080p on high settings, 60 pictures a second on average, and the slowest one in a hundred under 25 ms. Measure in a packaged build, not in the editor.
If the budget breaks, give up moving shadows and fine reflections first. Phantom Blade Zero uses baked light for the same reason.

phish is asked twice: after step 1 (the look) and after step 3 (the fight).

## How to build it

- **Rules in C++, numbers in data.** Blueprints only for wiring up looks. They are not plain text, so nobody can check changes in them. Export numbers from `src/sim/tuning.ts` to one JSON or CSV file that the game loads. 1 m is 100 Unreal units.
- **Keep the rules apart from the engine** (hit, deflect, balance, might, insight), so that tests run without a window.
- **Two players from step 2 on.** After every step, run it in two windows. Adding a second player later is what costs the most.
- **No Gameplay Ability System in the proof.** Our rules exist and are small. Decide after step 5, when there is something to compare.
- **Experimental parts** (Epic's editor link, bamboo from Megaplants) only where the game still builds without them.
- Read Epic's page on Visual Studio for 5.9 before installing. Tables found so far end at 5.7.

Numbers to begin with, from the browser game:

| | |
|---|---|
| Hero | 100 health, walks 4.6 m/s, runs 8, sprint half again as fast |
| Dodge | 0.42 s at 14.5 m/s, safe for 0.3 s, then 0.28 s of waiting |
| Deflect | The first 0.2 s of a guard that had been down for 0.35 s |
| Five cuts | Damage 10, 11, 16, 18, 34. Seconds 0.42, 0.42, 0.66, 0.62, 0.86. Reach 2.9 to 5.4 m |
| Bandit | 42 health, 4.6 m/s. Slash: 0.55 s warning, 11 damage. Lunge: 0.75 s warning, 16 damage, 5.5 m |

These were tuned for another camera and other animations, so change them when a film shows they are wrong.

## The snake

The beast thread decides moves, attacks, evolution and its condition. Advice for the body: do not depend on bought movement. Let the head lead and each part of the body follow the path the head took, held to the ground.
It works for every length and thickness, so evolutions need new meshes and new attacks, but no new crawling. Only strikes, coiling and rearing need animation of their own.

## Playing with a friend

- **The one who opens the world hosts**, and Unreal sends the state to the others (a "listen server"). Unreal's own character movement already hides the delay of one's own steps.
- **Foes, damage and evolution belong to the host. Whether a blow hits you is decided on your own PC**, and the host accepts it. That is safe among friends, and it kept fights fair in our browser test at 100 to 300 ms.
- Your own cuts and hits are shown at once, and the host confirms the damage. `docs/COOP.md` has the eight rules for new systems.
- **Test in three steps:** two windows on one PC with delay and loss switched on in Unreal; two PCs in one home by address; two homes.
- **For two homes:** Epic Online Services, which finds the host and relays the line if a direct one fails. Expect friends to need a free Epic account, since joining without one is not supported in the usual plugin as of 5.7.
  phish has to register the game with Epic for this, so ask before step 5. That it is free comes from forums and vendors: check Epic's own page first.

## Models and animations

Open each page and check the price and licence before downloading. Getting them needs phish's Epic account, so collect all requests into one list for phish.

| For | First choice | Licence, as far as we read it |
|---|---|---|
| Running, climbing, vaulting | [Game Animation Sample](https://www.unrealengine.com/blog/game-animation-sample), over 500 free animations | Free, may be moved into own projects |
| The human | MetaHuman inside Unreal, with a robe made by us in Blender | Under Unreal's licence since 5.6 |
| Sword moves, stand-in | Kwang from Paragon, [on Fab](https://www.fab.com/listings/f4c67e92-b976-4b5b-ab9f-4c25b010f6f3), a swordsman with animations and effects | Free in Unreal projects. The name Paragon may not be used |
| Sword moves, second choice | [Mixamo](https://community.adobe.com/questions-696/mixamo-faq-licensing-royalties-ownership-eula-and-tos-589400) | Free in games. Raw files may not be passed on |
| Bamboo | [Giant Bamboo](https://forums.unrealengine.com/t/quixel-megaplants-megaplants-giant-bamboo/2696775) by Quixel | Price not confirmed. Experimental |
| Paifang, hall, lattice windows | Our own, in Blender, from the shapes in `src/view`. Style rules in `docs/LORE.md` | Ours |
| Snake | Our own body in Blender | Ours |

- No free set of Chinese sword (劍) moves turned up. The packs found are Japanese katana sets for about $14 to $100. **If step 2 looks stiff, a good paid pack is the first thing worth asking phish for.** Prefer a jian set. Katana stances look wrong here.
- Free packs on Fab are often free for a week or two only, so look again on the day.
- **Fab's standard licence** allows use in the game and sharing with people who work on it, also through a private repository. It forbids passing the files on by themselves, so they may never go into a public repository.
- Content marked **NoAI** may not be used to train or feed generative AI. Placing it in a scene appears to be fine, but skip it where there is another choice, and never put it into an image or model generator.
- Keep a list in the project of every outside file: name, link, licence, date, price.

## Where it is stored

`yuwoii/wuxia` is public, so the Unreal project needs a **private** repository of its own. phish decides that.

- In it: C++ code, settings, data, our own models, and the list of outside files. Large files go through Git LFS: 10 GiB of storage and 10 GiB of traffic a month are free, then about 7 cents per GiB and month.
- Not in it: bought or free packs. They stay in one folder on the PC and can be fetched from Fab again, so they need no storage of ours. Never change a file in that folder: copy it into our own first.
- Until phish has decided, the project lives only on the PC. Make a local git repository from the first day on.

## If it fails

| What | Then |
|---|---|
| phish does not like the look after two tries | Compare with a paid environment pack before building more ourselves |
| The fight feels stiff | Buy sword animations before touching the numbers |
| Claude cannot work in the editor reliably | Place the scene by Python scripts instead of the editor link. If that fails too, tell phish, because it speaks against Unreal |
| Under 60 pictures a second | Baked light, less grass, picture upscaling |

Checked by reading only. Nothing here has been tried in 5.9.
