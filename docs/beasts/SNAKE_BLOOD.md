# Three bloodlines for the snake: brief for Unreal

*2026-12-24, for the snake thread, agreed in kind with the three of the swordsman (Divine Thunder, Burning Sun, Ghost Shadow). phish has not judged them. A rough version was tried by test players in the real rules, over 20,000 fights in all rounds. The numbers below are the ones that worked.*

**In one sentence:** biting often, holding long or being hit becomes the best way to fight, depending on whose blood you carry.

| Bloodline | Asks you to | Rule |
|---|---|---|
| **Five Venoms Bloodline** 五毒血脈 | bite many | Each bite applies **1 Venom**, up to 3. A dying enemy passes his **Venom** to all enemies within 4 m |
| **Elephant Devouring Bloodline** 吞象血脈 | hold long | You grow for each 1 s you hold: 8% more damage, 10% less damage taken, 5 health. Up to 5 times |
| **Black Tortoise Bloodline** 玄武血脈 | get hit | Your shell takes 1 attack for you and bursts: 1.5x **AoE damage** within 3 m. It returns after 10 bites |

**Venom** is the word we already have: each stack deals 0.5x damage and 0.4x balance damage every time the enemy attacks. So poisoned enemies pay for attacking, and with 3 Venom they are soon on their knees.

## The five questions

1. **What does the player do?** Bites, holds, or walks into a blow. No key, no second press, no right moment.
2. **What do they see and hear in the first half second?** The fight starts with it, so nobody waits for the first time.
   - *Five Venoms:* the first bite leaves a green mark that runs through his veins. When he raises his weapon it flares and he winces.
   - *Elephant Devouring:* after 1 s of holding she swells by a hand's breadth, with a deep heartbeat. After 5 s she is a third larger.
   - *Black Tortoise:* six dark plates lie round her from the start. The first blow breaks them, and they fly outwards.
3. **Why not simply bite?** See the table. Each one lifts one way of fighting and leaves the others almost as they were.
4. **How does somebody who has read nothing understand it?** One line in the first fight, until it has happened once: "Each bite poisons. Enemies take damage when they attack." / "Keep holding. You grow." / "Your shell takes the next hit. Then bite 10 times."
5. **What does it touch?** Bites, coils and blows. The skills on 1, 2, 3 and T do not change, apart from the damage while grown, which counts for bites, coils, the strong bite and the Last Stroke only.

## Measured

Test players in the rules of the second hand-over, 100 fights each, 30 against the Abbot. They see two of five blows, three of four at the Abbot. They do nothing for the bloodline and fight as they always do. Wins of 100, then health left.

| Six bandits | None | Five Venoms | Elephant Devouring | Black Tortoise |
|---|---|---|---|---|
| Hatchling, only bites | 22, 27 | **94, 50** | 26, 27 | **86, 57** |
| Hatchling, only holds | 10, 21 | 58, 22 | **63, 60** | 63, 28 |
| Black Iron, only bites | 23, 27 | **90, 50** | 25, 33 | **90, 59** |
| Black Iron, only holds | 22, 21 | 71, 24 | **81, 62** | 65, 32 |
| White Jade, only bites | 27, 41 | **96, 54** | 32, 41 | **91, 63** |

| Pale Abbot, seconds | None | Five Venoms | Elephant Devouring | Black Tortoise |
|---|---|---|---|---|
| Hatchling, only bites | 65.5 | 57.0, 1.15x | 59.2, 1.11x | 62.5, 1.05x |
| Hatchling, only holds | 73.9 | 59.4, 1.24x | 58.0, **1.27x** | 70.3, 1.05x |
| Black Iron, everything | 46.7 | 42.7, 1.09x | 45.3, 1.03x | 46.4, 1.01x |
| White Jade, only holds | 71.0 | 59.7, 1.19x | 56.0, **1.27x** | 70.5, 1.01x |
| White Jade, everything | 41.9 | 39.1, 1.07x | 41.4, 1.01x | 40.8, 1.03x |

- **All stay within the agreed 1.3x at the Abbot.** Elephant Devouring comes closest. If it needs less, take `GrowDamage` to 0.07.
- **The three differ in how you fight, not in how strong they are.** Elephant Devouring does nothing for somebody who only bites. That is meant, and the choice has to say so.
- **A python who uses all her keys hardly needs a bloodline against six:** she wins 100 of 100 without one. They will be felt by the small snake, against nine and against bosses. So offer the choice **before** the shedding, not after it.
- **Not tried:** archers, wolves, the door bearer, and what happens in a real hand.
- The first versions were worse, and that is worth knowing. A shell that came back after 4 hits won 100 of 100 for whoever only bit. Growing only every 2.5 s was not noticed in any fight against a group.

## Rules in detail

**Five Venoms.** Bites and the strong bite apply it, squeezing does not. It deals its damage the moment the enemy raises a weapon, once for each attack. It does not run out while the fight lasts. It never adds to the patience of the Abbot (`Strain`), and it stops at `Floor`. When somebody dies of anything, everybody within 4 m gets his stacks on top, up to 3.

**Elephant Devouring.** Counted while at least one coil lies round him. The strong bite and the Last Stroke count as 1 s each, so it works on bosses. An enemy who dies in the coils counts as 2 s more. While she has grown at least once, an ordinary blow no longer opens a coil. A heavy blow still does. Growth lasts 20 s after the last time and ends at once with the fight.
Size: 6% longer and thicker for each step, eased over 0.4 s. Her reach grows with it, and so does what can be hit.

**Black Tortoise.** Up at the start of each fight. It takes one attack whole, a heavy one too, before anything else is asked, but after Jade Mirror Scales, Catch and a deflect. Nothing is interrupted by it and no coil opens. The burst: 1.5x damage, 2x balance damage within 3 m. One bite counts once, no matter how many it meets. A pulse of the squeeze counts as a bite.

| Name | Value | Name | Value | Name | Value |
|---|---|---|---|---|---|
| `VenomMost` | 3 | `GrowEvery` | 1 s | `ShellDamage` | 1.5x |
| `VenomDamage` | 0.5x | `GrowDamage` | 0.08 | `ShellBalance` | 2x |
| `VenomBalance` | 0.4x | `GrowArmour` | 0.10 | `ShellWide` | 3 m |
| `VenomPass` | 4 m | `GrowHeal` | 5 health | `ShellBites` | 10 |
| | | `GrowMost`, `GrowFor` | 5, 20 s | | |

The version that was measured is a patch against `59c0276` of yuwoii/wuxia-unreal: `next/blood_trial.patch` in the project files under `beasts/`. It is for reading and trying only. It is one global and one bot, without news, tests, growth of the body or anything to see. The rules above belong in a file of their own, `Rules/SnakeBlood.*`.

## Show list

| Moment | Event | Body and effect | What must be understood | Sound | Weight |
|---|---|---|---|---|---|
| Venom is applied | `VenomOn`, 1 to 3 | green lines in his skin, one more each time | how many he has | `venom_drip`, higher each time | light |
| Venom strikes | `VenomBites` | the lines flare as he raises his weapon | his own attack did this | `venom_burn` | light |
| Venom passes on | `VenomPasses` | green mist jumps from the dead man to each one | who has it now | `venom_leap` | heavy |
| She grows | `Grows`, 1 to 5 | body swells once, from the coils to both ends | bigger, and how far | `grow_beat`, deeper each time | heavy |
| She shrinks | `Shrinks` | a long breath out | it is over | `grow_end` | light |
| The shell is up | `ShellUp` | six dark plates close over the back | the next hit is free | `shell_up` | light |
| It breaks | `ShellBursts` | plates fly out to 3 m | that did not hurt me, it hurt them | `shell_burst` | heavy |

Colours: Venom a poisonous green, clearly not Wudang's `jade`. Growth has no colour of its own, the size is the effect. The shell is black with a dull bronze edge. The effects thread decides.

## Beside the swordsman's three

| Swordsman | Snake | Why they are not the same |
|---|---|---|
| **Divine Thunder:** every 5th hit | **Five Venoms:** every bite | Thunder strikes at once, and the hand decides when. Venom waits until the enemy attacks |
| **Burning Sun:** wounds become strength | **Black Tortoise:** the hit does not wound | The sun wants you hurt. The shell keeps you whole and wants the next bites |
| **Ghost Shadow:** a late dodge | **Elephant Devouring:** staying where you are | One leaves, the other does not let go |

## When and where

Offered once, as three cards, with the first level that has no other card for the small snake. The levelling thread chooses it. One at a time. As with the swordsman's, only level 1 is designed here. Later levels follow `docs/BLOODLINES.md`: up to 5 Venom, growth that others can see from afar, a second shell.

**Story:** a beast is born with its blood, and these three are old names everybody knows: the five venomous animals, the serpent that swallowed an elephant, the Black Tortoise with the snake round its shell. None of them is the sword snake, and none hints at it.

No native reader has checked the names. In one web search none of the three turned up as a bloodline in a novel.
