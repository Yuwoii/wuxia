# Critic 9: coherence and buildability

Checked against the code, with bots on a copy (6 valley runs, `tools/pacing.ts`). *Guess* = untested.

## Matrix: row reads column

● real, ○ too small to notice, ✗ contradictory or missing, – none

| | Blood | Body | Storm | Deeds | Karma | Demon | Sect | Pill |
|---|---|---|---|---|---|---|---|---|
| Blood | | ○ | ● | ○ | – | – | ○ | ● |
| Body | ✗ | | ● | – | ● | – | – | ● |
| Storm | ○ | ○ | | ● | ○ | – | ○ | ● |
| Deeds | – | – | – | | – | – | ✗ | ● |
| Karma | ✗ | – | ● | ● | | ● | ● | ● |
| Demon | ● | – | – | ● | ○ | | ● | ● |
| Sect | – | – | ○ | ● | ✗ | – | | ○ |
| Pill | ● | ● | ● | ● | – | – | ● | |

- **Fake:** six killed kneelers make about 25 karma, the creditor's cap. A gate bolt goes from 24% to 27% of health.
- **Fake:** Yong refuses above 60. Killing in the valley alone cannot reach it.
- **Missing:** what sparing pays in essence and insight. If only killing pays, killing is correct.

## Faults

**1. The demon comes after the story. Kills the slice.** "After tier 4" is rank 120, which the bot reaches as the last boss falls. By the ladder's table tiers 1 to 4 last 36 minutes, and about eight systems open in them. The budget allows one per 15 minutes. *Fix:* first demon after tier 1 and three deeds. Later openings by region.

**2. Kneeling cannot be read from events. Kills it.** `hitEnemy` kills and pays before `Fate.step` looks. `finishWait` is 8 s but he waits 5, so after a Last Stroke in that fight he cannot be killed. He uses `stagger`, so the `finish` lesson says "It is on its knees. Strike now". *Fix:* a check inside `hitEnemy`, a new enemy state `plead`, no `finishWait` for it.

**3. People kneel before birth. Hurts.** Paper 3 and the draft say nothing exists before it, FATE disagrees. Bots never answer a plea, so `playtest`'s "7.2m, 66 kills" changes. `toSave` drops everything unborn. *Fix:* no pleas before birth. Give bots a deed policy.

**4. A way cannot turn. Hurts.** From tier 10 pleas come every 15 minutes, so seven deeds take 105 minutes. Paper 4 says 20. In valley runs 9 to 13 last men fell in one cut, 6 to 9 could plead, 2 remained after the 3-minute gap. White Sleeves members get no deeds from bandits. *Fix:* 3 of the last 5, gap 2 minutes, later 5 (*guess*).

**5. Hold Art does not exist. Hurts.** Art fires on press, and on touch its button is hidden until intent is full. Firing on release delays the great art. *Fix:* the existing `.act` button reads "Call the storm" when nothing else is near.

**6. Envy storms misuse the strike code. Hurts.**
- Outside `tribulation`, dodging a bolt casts Ink Shadow. Tested: time at 0.18, +16 intent. Each bolt then feeds envy.
- `stepStrikes` hits only the player.
- "Reach a roof": the only overhead solids are floating rocks. `hasSky` is false in the windy Inkstone.
- Light, sound and top bar read `w.tribulation`.

*Fix:* no shadow from lightning, a loop over foes, distance only, one `stormy` getter. The story already has eleven storms in about an hour (seven realms, four gates): postpone uninvited ones.

**7. Two purity scales. Hurts.** Five parts give 40 to 100, but Stone starts at 35. Mortal's gift moves a threshold paper 2 removed. *Fix:* birth sets part grades.

**8. Karma still pays. Hurts.** FATE 4 forbids it, yet paper 2 gives demonic storms insight ×(1 + karma/200). Demonic's price "rest washes no karma" is empty, since rest washes nobody's. Sharp root owes 6 in paper 1, 3 in paper 3. *Fix:* cut the first two, keep 3. Every 10 karma adds a bolt (*guess*).

**9. Lan cannot wait at the shrine. Hurts.** `nearby()` returns a shrine within 4.5 m before any person, and people are fixed per region. Chapter starts never meet her. *Fix:* birth at her village house, or "Read my pulse" at shrines.

**10. Events lack sources. Hurts.** `hit` has no move, `hurt` and `deflect` no foe, arrows no owner. Chill, One Word and Middling root need them. *Fix:* `src` on `hitEnemy`, `by` on events, `owner` on shots.

**11. Qi is also a gate. Hurts, later.** Seven sketched lines cost 140 qi. Red Sun has 129, and turtle breath stops its return: stranded on a rock. *Fix:* both apply only in combat.

**12. The draft is another design. Hurts.** Lifetime deeds, storm timer, power bonuses. It has 29 type errors, and its characters fail the font test. *Fix:* keep `Offer`, `Trial`, `steer`, `spot`, rewrite the rest.

## First playable stage: valley only

| # | Build | Files and hooks |
|---|---|---|
| 1 | Sources, `World.fate`, optional `Save.fate` (version stays 1), font | `types`, `world`, `player`, `arts` |
| 2 | `plead`, three answers paying equally, ledger, way | `hitEnemy`, `stepEnemy`, `nearby`, `.act`, pose in `actors` |
| 3 | Birth: cold yin, chime, plain | `gifts`, `Offer` panel, arc in `ui` |
| 4 | One fold, called. Karma adds bolts | new `heaven.ts`, `main`, `audio` |
| 5 | Demon: Copyist's attacks, player's outfit, two readings (dodge side, late third cut), strike or "That is me" | `ENEMIES`, `enemies`, `FOES`, `OUTFITS` |
| 6 | Yong by trial or bribe, One Word. Beggars | `sects`, one outfit |
| 7 | Heart pill from herbs, poison | `pills`, `steer` |
| 8 | Bot policies, Beggar test, 25% check | `bot`, `tests` |

Heart pill first: it alone touches deeds, storm and demon.

**Postpone:** seals, roots, bodies, uninvited storms, White Sleeves (throwing is new physics), collectors, other pills, marrow washing.

**Cut:** folds two and three, storm twists, `excess`, nine marks, envy factors of blood and sect.
