# Iron Hook Snake: brief for Unreal

> **Parked, 2026-12-25.** phish does not like this line. [IRON_LINE](IRON_LINE.md) takes its place. The rules for pulling and hooking are kept here in case a skill needs them.

*2026-12-24, for the snake thread, by the five questions of `docs/TEAM.md` in yuwoii/wuxia-unreal. The next body after the Black Iron Python. A design: nothing is built, and phish has not judged it. Every number is a start value for `Data/tune`.*

**In one sentence:** the Black Iron Python goes to its enemies, the Iron Hook Snake fetches them.

## The five questions

1. **What does the player do?** The same as before: keep Strike pressed to coil, 1, 2, 3 and T, one press each. The long press now reaches 10 m, because the tail does the reaching.
2. **What do they see and hear in the first half second?** A tail with two iron hooks shoots over her head. A chain rattles, and a man who stood 10 m away lies in her coils.
3. **Why press it instead of biting?** Reach. An archer at 10 m costs the Black Iron Python about 1.5 s of crawling under arrows. The hook has him in 0.6 s, and he is out of the fight at once. Key 3 hits everybody round her and not only those in front. Targets to measure stand below.
4. **How does somebody who has read nothing understand it?** The first fight after the shedding has an archer. The line on the screen says: "Keep Strike pressed: your tail hooks an enemy up to 10 m away and pulls him to you."
5. **What does it replace or touch?** The hold, key 3 and T are new, key 1 gets a second half, key 2 stays. The trait Long Reach does nothing for her, since the hook reaches farther.

## When it opens, and how it is earned

- **Tier 2, Fierce Beast.** At level 14 if the deed is done, at level 16 without it. The levelling thread moves both to where the chapter needs them.
- **The deed: run 15 enemies into each other.** It counts whoever Drag or Mountain Plough drives into somebody. A Black Iron Python does that anyway, and a counter on the shrine's page shows it.
- **Fighting alone is enough.** The deed brings the body earlier and is never a wall. That was the lesson of the first shedding.
- It comes as a card at the next shrine or after the next fight, beside a second card: "Stay as you are". That one can be taken back at every shrine.

## Keys

1x is one basic cut, 10 damage and 10 balance damage.

| Key | Name | Rule |
|---|---|---|
| Hold | **Tail Hook** | **Pull** 1 enemy within 10 m to you and **Coil** him. Heavy enemies and bosses: **Dash** to them and bite |
| 1, 12 qi | **Iron Tail Drop** | Slam your tail on a line 7.5 m long and 3 m wide, then **Pull** everyone you hit 3 m |
| 2, 16 qi | **Closing Ring** | as the Black Iron Python |
| 3, 14 qi | **Iron Hook Whirl** | Hook 1 enemy within 10 m, swing him round you in a 5 m circle and throw him 8 m |
| T, full bar | **Strength of Nine Oxen** | **Pull** every enemy within 10 m into one heap, then fall on it |

| | Labels |
|---|---|
| Tail Hook | Single target, 10 m range. Damage 0.6x, balance damage 1.6x. On a heavy enemy or boss: a strong bite, damage 3x, balance damage 3.4x |
| Iron Tail Drop | AoE, 7.5 m line. Damage 3.8x, balance damage 4.4x |
| Iron Hook Whirl | Single target + AoE, 5 m radius. The hooked enemy: damage 3x. AoE damage 2.4x, balance damage 3x. At a wall: 2x more for him. On a heavy enemy or boss: both hooks strike, damage 5x, balance damage 6x |
| Strength of Nine Oxen | AoE, 10 m radius, then 3 m. AoE damage 12x, balance damage 16x. A boss does not move: she pulls herself onto him, damage 14x |

**Together:** 1 pulls them near, 2 heaps them, T does both at once. 3 clears the space again.

**What stays from the Black Iron Python:** Drag while she holds, 0.35x damage taken during skills, nothing breaks them off, 20% slower sprint. **New weakness:** no dodge while the tail is out, 0.65 s for the hold.

**Rules in detail**

- The hook starts only if somebody stands within 10 m, like every skill. It turns to him by itself, so it cannot miss. That is why the old weakness "a missed hook" is gone.
- Below 3.5 m the long press coils as before, without the hook.
- **The nearest enemy is taken**, unless the player pushes a direction. Then the one closest to that direction.
- The pulled man is held from the moment the hooks close. His own attack breaks off, except in its last 0.15 s (`TooLate`). Walls stop him, through `AFight::Walk`. If he is stuck for 0.2 s, the hooks let go.
- He knocks over nobody on his way. That would make the hold a better skill than 3.
- Whirl: one full turn, against the clock. Whoever is hit gives way outwards and is hit once. The throw goes in the direction pushed, otherwise at the largest group within 12 m.
- During T the others move at 0.3x speed, as with Mount Tai Falls.

## Numbers

| Name | Value | What |
|---|---|---|
| `HookReach` | 10 m | hold and key 3 |
| `HookFly` | 0.22 s | until the hooks close |
| `HookPull` | 0.35 s | until he lies before her. The first coil closes with it |
| `HookBack` | 0.08 s | then she can dodge again |
| `DropPull` | 3 m in 0.25 s | after key 1, never closer than 1.2 m |
| `WhirlTurn` | 0.6 s | after `HookFly` |
| `WhirlWide` | 5 m | |
| `WhirlFar` | 8 m | |
| `OxenReach` | 10 m | |
| `OxenHooks` | 9 | so many at most, 0.07 s apart, nearest first |
| `OxenFall` | 1.05 s | when she falls on the heap |

**Targets, against the parent's table in `docs/PYTHONS.md`.** A form of the grade common should be as strong as the parent, in another way.

| | Black Iron Python | Iron Hook Snake should reach |
|---|---|---|
| 6 bandits, all keys | wins 100%, health 89 | the same, within 5 |
| 9 bandits, all keys | wins 93%, health 64 | wins 95 to 100%. Black was too weak here |
| 3 bandits and 2 archers | not measured | at least 10 more health left than the parent. This is what she is for |
| Pale Abbot, all keys | 47 s | 43 to 50 s |

If she does not beat the parent against archers, the hook is not worth a body. Then raise `HookReach` first, never the damage.

## Look

11.5 m long and 55 cm thick, wet iron grey with rust red edges on the scales, broad head with a low brow, copper eyes. **The tail is the face of this body:** the last 2.5 m are bare plates like the links of a chain, and they end in two curved hooks, each 45 cm long. While she crawls the hooks drag and leave two thin lines in the ground. At rest the tail stands up behind her and the hooks open and close.

What the snake thread can take over: body, comb and skin of `blackpython`, with new colours and a new tail. `TailRises` already swings the tail over the head (`Slam` in `FSpinePose`). New: the tail stretches forward to a point. The bones may not be stretched, so the front of the body lies in a tight bow for that moment and lends its length.

## Show list

| Moment | Second | Event | Body | What must be understood | Sound | Weight |
|---|---|---|---|---|---|---|
| The hook flies | 0 | `HookFlies` | tail shoots over the head | whom it goes for | `hook_fly`, a chain running out | light |
| It closes | 0.22 | `HookCloses` | both hooks round his waist | he is caught, his attack is over | `hook_close` | heavy |
| He is there | 0.57 | `HookBrings` | first coil closes as he lands | he came to her | `hook_bring` | light |
| She flies to a heavy one | 0.22 to 0.45 | `HookDraws` | tail holds, body follows | he was too heavy, so she went | `hook_close` | heavy |
| Drop pulls | 0.45 to 0.70 | `DropPulls` | tail draws back over the ground | everyone moves the same way | `hook_drag` | light |
| Whirl begins | 0.22 | `WhirlBegins` | he leaves the ground | the circle, 5 m | `hook_whirl`, rising | light |
| He hits another | any | `WhirlHits` | | it was the man who struck | `pythons_drag` | light |
| He is thrown | 0.82 | `WhirlThrows` | tail cracks like a whip | which way | `hook_throw` | heavy |
| Oxen: each hook | 0 to 0.6 | `OxenHooks` | tail strikes out, up to 9 times | nobody within 10 m gets away | `hook_close`, higher each time | light |
| Oxen: the pull | 0.65 | `OxenPull` | body draws tight | all to one point | `hook_drag`, loud | heavy |
| Oxen: the fall | 1.05 | `OxenFall` | the whole front at once | the largest blow she has | `pythons_mountain` | finisher |

Colours as the Black Iron Python: a forge gone cold, dust and sparks. The one new thing is the **chain**, a dark line from the tail to whoever it holds.

## Open

- Pei on his beam: the hook would pull him off with one press, and whoever falls has lost. So the hook must count as "too heavy" on the beam. The boss thread should know.
- The door bearer: the hook takes him from the front, door and all. I would allow it. It is the reward for the body, and he costs others a dodge.
- No native reader has checked the names: Tail Hook 鉤尾, Iron Hook Whirl 鐵鉤旋舞, Strength of Nine Oxen 九牛之力.
