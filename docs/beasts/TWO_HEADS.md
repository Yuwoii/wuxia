# Two-Headed Snake: brief for Unreal

*2026-12-24, for the snake thread, by the five questions of `docs/TEAM.md` in yuwoii/wuxia-unreal. The next body after the White Jade Python. A design: nothing is built, and phish has not judged it. Every number is a start value for `Data/tune`.*

> **Size since 2026-12-24:** 4 m at tier 2, not 10 m. The turn then throws the new head up to 4 m further, about 8 m in all. For T, two dragons of jade light do the lifting. Lengths below are for the old size.

**In one sentence:** she has no back, because both ends bite, and she can be either of them.

## The five questions

1. **What does the player do?** The same as before. New: dodge **without** pushing a direction, and you are at her other end.
2. **What do they see and hear in the first half second?** The tail lifts a second head and hisses. It bites whoever comes near, all by itself. On the dodge the camera flies along her body, and the enemies turn round to look for her.
3. **Why use it instead of biting?** The second head bites for 0.8x every 0.9 s while you do something else. That is about 9 damage a second on top of about 25 from plain biting, but only if an enemy stands at the other end. The dodge takes you 10 m out of a ring of enemies.
4. **How does somebody who has read nothing understand it?** The second head bites in the first fight without any key. One line: "Dodge without a direction: you are at your other end."
5. **What does it replace or touch?** Dodge without a direction, key 3 and T. Keys 1 and 2 stay. Golden Cicada Skin goes.

## When it opens, and how it is earned

- **Tier 2, Fierce Beast.** At level 14 if the deed is done, at level 17 without it. The levelling thread moves both.
- **The deed: give back 5 blows in one fight, in 3 fights.** Catch, Jade Mirror Scales and deflect all count. Her grade is great, so it asks for more than the Blade-Devouring Python's.
- As a card at the next shrine or after the next fight, beside "Stay as you are".

## Keys

| Key | Name | Rule |
|---|---|---|
| always | **Second Head** | Your tail bites the nearest enemy within 3 m of it, every 0.9 s |
| Dodge, no direction | **Head Turns Tail** | **Blink** to your other end, up to 10 m away. **Invincible** for 0.25 s |
| Hold | **Catch** | as the White Jade Python. Meanwhile the second head goes on biting |
| 1, 12 qi | **Silk Thread Strike** | as before, but starts from the head that is closer to the enemies |
| 2, 12 qi | **Jade Mirror Scales** | as before |
| 3, 24 qi | **Twin Body Art** | Part into 2 snakes for 6 s. The second fights by itself. Then it **Dashes** back through everyone in its way |
| T, full bar | **Two Dragons Seize the Pearl** | Both heads catch 1 enemy, tear at him in the air 4 times and slam him down |

| | Labels |
|---|---|
| Second Head | Single target, 3 m range. Damage 0.8x, balance damage 0.8x |
| Twin Body Art | Second snake: single target, a bite every 0.7 s. Damage 0.8x, balance damage 0.8x. Return: multi-target, line. Damage 2x, balance damage 1.6x |
| Two Dragons Seize the Pearl | Single target + AoE, 4 m radius. Damage 16x (4 times 2.5x, then 6x). AoE damage 4x, balance damage 5x. On a boss: 14x, and he stays on the ground |

**Together:** 3 splits the crowd, the dodge takes you to the half that is not looking, T ends the strongest.

**What stays from the White Jade Python:** catch and give back, body and speed. **Weakness:** both ends take full damage, the first and the last 1.5 m. Between them it stays at 0.4x.

**Rules in detail**

- **Turning round is not a second move.** The middle line of the body is read from the other end, head and tail change places, and the body itself does not move at all. That makes it cheap and right: `FSpine::Path` is turned round, `Nose` goes to the old tip, and `Yaw` looks out of the body there.
- Enemies within 6 m of the old head keep striking at that place for 0.6 s (`FBout::Fool`), if they can be fooled.
- The camera needs 0.25 s and flies along the body. It never cuts. Its direction stays as it was, so that forward stays forward.
- While she holds somebody, the dodge lets go and leaves by the other end.
- The second head never kills an enemy who has 1x health or less and never brings anybody to his knees. Those moments belong to the player. It adds nothing to a row of plain cuts (`FBout::Row`), so no sabre is raised because of it.
- **Twin Body Art:** each half is 5 m long. Up to 3 enemies nearest to the second snake go for it. It cannot die, but 3 blows bring it back early. She keeps all her skills except 3. T and the shedding wait until both are one again.
- T needs a target within 10 m: the enemy with the most health left.

## Numbers

| Name | Value | What |
|---|---|---|
| `TailBite`, `TailEvery`, `TailNear` | 0.8x, 0.9 s, 3 m | the second head |
| `TurnSafe`, `TurnFool`, `TurnWait` | 0.25 s, 0.6 s, 0.8 s | Head Turns Tail. The wait is until the next one |
| `TwinFor`, `TwinBlows`, `TwinTaunt` | 6 s, 3, 3 | |
| `TwinEvery`, `TwinSpeed` | 0.7 s, 7 m/s | |
| `PearlReach`, `PearlHigh`, `PearlTime` | 10 m, 4 m, 1.9 s | others move at 0.3x speed |

**Targets.** Her grade is great, so a whole fight goes about 10% better than with the parent. The parent already wins every fight against six, so nine and the Abbot count.

| | White Jade Python | Two-Headed Snake should reach |
|---|---|---|
| 9 bandits, only bites | wins 25%, health 26 | wins 40 to 55% |
| 9 bandits, all keys | wins 99%, health 97 | the same. She must not become stronger here |
| Pale Abbot, all keys | 42 s | 38 to 42 s, never under 38 |

White is already the stronger of the two pythons in groups. If the second head pushes her further, raise `TailEvery` to 1.3 s.

## Look

10 m long, 40 cm thick from end to end: **she does not get thin at the back.** White with pale green bands as before, and a grey band in the middle where the two halves meet. Both heads are the same model. The one you play has gold eyes, the other red. They change on the turn. The second head is always 40 to 60 cm above the ground, sways, and looks at the nearest enemy.

What the snake thread can take over: body and skin of `whitepython`, and its head twice. New: a head on the last bones, `head_2` with jaw and tongue, and a line of thickness that is the same at both ends (`FSpine::Shape`). For Twin Body Art: the same body at half length, twice. If that is too much for the first round, **leave out key 3 and keep Golden Cicada Skin.** The turn and the second head are what make this body.

## Show list

| Moment | Second | Event | Body | What must be understood | Sound | Weight |
|---|---|---|---|---|---|---|
| Second head bites | any | `TailBites` | the other head darts 1 m | she did it by herself | `twin_bite`, higher than hers | light |
| Turn begins | 0 | `TurnsTail` | old head sinks, eyes go red | I am leaving | `twin_turn` | light |
| Turn ends | 0.25 | `TurnedTail` | other head rises, eyes go gold | I am here now | the same | light |
| Parts in two | 0 | `Parts` | splits at the grey band | two snakes, and which is mine | `twin_part` | heavy |
| The second is struck | any | `TwinStruck` | it winces | how many blows are left | `pythons_skin_struck` | light |
| Comes back | at most 6 | `TwinReturns` | a straight white line to her | the line hurts | `twin_return` | heavy |
| Pearl: both catch | 0.3 | `PearlCaught` | a head on each side of him | it is him | `twin_part` | light |
| Pearl: each bite | 0.6, 0.85, 1.1, 1.35 | `PearlBites` | the heads cross through him, 4 m up | four, and faster | `bite` | heavy |
| Pearl: the slam | 1.7 | `PearlFalls` | both drive him down | the ring of 4 m | `pythons_mountain` | finisher |

Colour `pearl`, as the White Jade Python. The second head's bites get one thin line and no more, or the screen never rests.

## Open

- Will a player turn by accident, because he dodges without pushing? The distance helps: it happens where he can see it, and the enemies lose him. If phish finds it confusing, the turn moves to dodge plus back.
- The spine goes both ways in the rules. On stairs and slopes nobody has tried it.
- Names not checked by a native reader: Head Turns Tail 首尾相應, Twin Body Art 分身術, Two Dragons Seize the Pearl 雙龍搶珠 (a set phrase, and usual as the name of a move).
