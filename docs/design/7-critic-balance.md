# Critic: dominant builds, exploits, traps

**Method.** `balance-sim.ts` drives the real `World` with a bot, the paper rules laid on top: the Copyist, and three waves of three drafts, at ranks 282 and 582, even vessels, a bot noticing 97% or 75% of blows, 40 fights a point. *Strength* is health × damage: the square of the foe-strength at which a build wins half its fights. Means of four runs, range in brackets.

**Limits.** A bot, not a person. Single runs swing about 20%, tier 20 groups far more. Unclear rules were read my way. Not modelled: Shift the Load, turtle, bone.

| Build | Boss | Group |
|---|---|---|
| Plain, no trace | 1.00 | 1.00 |
| A Chime, Jade, orthodox, Yong | 1.40 (1.2–1.6) | 1.14 |
| B = A + three-fold storm | **0.29** | 1.15 |
| C Ink, Jade, unorthodox, brush | 0.84 | 1.08 (0.5–1.5) |
| D Sun, Stone, Yong, burning pill, reckless | **0.07** | **0.14** |
| E Sun, Jade, demonic, Borrowed | 1.45 (1.2–1.8) | **1.57** (1.5–1.7) |
| F Yin, Stone, demonic, Borrowed | **0.40** | 1.07 |
| G Yin, Jade, orthodox, Yong | **1.61** (1.4–2.0) | 1.14 |
| H Plain + sun trace, Jade, unorthodox, brush | **1.66** (1.5–1.8) | 1.44 (1.0–1.7) |
| L Sun, Jade, Yong, burning pill, careful | 0.77 | 1.40 (1.1–2.1) |

**The 25% limit fails.** Five of nine builds pass it somewhere.

## Faults

**1. Jade is the build. Kills the body choice.** Good players are hit rarely, so "after 8 s unhurt, half damage" covers most blows. Alone: 1.42 against bosses. Without it G falls to 1.17, H to 1.14, E to 1.10. **Fix:** ×0.75, not ×0.5. Tested: Jade 1.21, but G, H, E still 1.26 to 1.33. So an Ink Shadow or deflection should ready it, not waiting (untested).

**2. Dodging beats deflecting, and Chime, Yin and orthodox rest on deflecting. Hurts badly.** An Ink Shadow gives 16 intent, 15 qi, slowed time, a 34-damage flash, and answers heavy blows. A deflection gives 9 intent, 12 qi, 55 poise. A deflecting bot has 0.32 of a dodging one's strength against bosses. Chime lifts that only to 0.34, orthodox too. Part is my bot, which must stop cutting to guard. **Fix:** guard cancels a landed cut, as dodge does. Measure again before building Chime.

**3. A storm called on a boss is a trap. Hurts.** Three folds cut the 75% bot's wins against an equal boss from 100% to 65% at tier 10. Bosses take 35 per bolt, you lose 20% health. In groups one fold gives 1.45. **Fix:** 60 on bosses, and boss blows wait while a bolt is falling near you. Say whether bolts scale with realm power. I assumed yes (×4.1).

**4. Burning blood is a trap. Hurts.** Vessels already give more qi than a 20-second boss uses. The pill turns it into 11% health a cast and halves herbs: 0.21. "Never the last 5%" also makes casts free at 5% health, as with Red Sun. The bot died doing it; a careful person at range may not. **Fix:** qi first, health for the rest, no cast below 15%.

**5. Stone: 0.61 against bosses. Hurts.** Its 0.2 s safety probably lets chained cuts land twice, though 0.4 s did not help. **Fix (untested):** drop that price; heavy blows hurt 20% more.

**6. Fights end before gauges fill. Hurts.** Equal bosses last 15 to 20 s, three drafts 4 s. Cold needs about 10 s to reach 80. So Yin, Chime and Yong alone are within noise of plain. **Fix:** 80 chill in 5 s, full chord at four notes, or longer bosses.

**7. `excess` never fires, so "too strong, heaven strikes" is dead.** It reads health × damage from birth, sect, way and pills. Those bonuses were all cut. **Fix:** count recent fights won unhurt or in half the usual time.

**8. Karma is capped into nothing. Hurts.** One creditor stops at 25. Killing every kneeling man for the whole climb gives lightning ×1.13. Three unanswered blows, roughly 4% health each, wash off 8. From tier 11 a killer who pays averages 14. **Fix:** no cap per creditor, and those blows take 15% each.

**9. Nobody rational bribes. Kills a wish of the player.** The one steady silver is 5 per sold mercy. Borrowed's 60 costs twelve sales: 36 minutes early, 3 hours late. The trial takes about a minute, retries at once, and brings no karma or rival. Orthodox and demonic players earn nothing, yet Lan charges 4. **Fix:** bandits drop 2 silver, a failed trial closes for one rest, a bribe starts one rank higher.

**10. Sharp root farms bosses. Hurts.** Each rest returns the boss and resets "first two of a kind": 480 insight against Dull's 255, a gap of 1.9. Middling gets ×1.4 by letting each foe touch it. **Fix:** roots ignore bosses; Middling once per kind and rest.

**11. Poison does not limit pills. Hurts.** At 9 envy a minute, a fold every 11 minutes burns 30. Fine pills on every four-minute outing (my guess) leave 22. From tier 16, two-in-one plus inner pill bends three rules at once. **Fix:** 15 per fold; the inner pill counts as the one pill.

**12. Rewards and ways are mistimed. Hurts.** Fifteen folds at most make all parts flawless: 3 to 5 hours. Nine marks take 2 to 3 more, not twenty. "Charges" are undefined. Seven deeds at one plea per 15 minutes is 105 minutes, not 20. **Fix:** one mark per storm; a way is 4 of the last 6.

**Watch:** unorthodox splash takes 30% of a foe's *own* health at any rank. My bot does not herd foes and gained nothing; a person will. Use 30% of the blow.

## Cut

- Ask-the-heart pill: the sign is visible, and 15 karma is 7.5% lightning.
- Two- and three-fold storms, until one works.
- Two-in-one pills.
