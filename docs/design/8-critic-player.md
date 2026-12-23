# Critic: the player

*Code facts are checked. "Guess" is mine. Tier times: `effort()` at the project's guessed 100 insight a minute.*

## The first 60 minutes, as designed

| Minute | What it teaches | |
|---|---|---|
| 0–6 | Strike, dodge, deflect, Last Stroke, Ink Shadow, herb, ladder, vessels, kneeling, ledger | **Too much** |
| 6 | Gate 1: seals, bolts | |
| 6–13 | Realm storm, leap, wall-run, Crescent, launcher, plunge, great art. Pulse: 3 bloods, 4 bodies, 3 roots. Furnace. Sect doors | **Far too much** |
| 13 | Gate 2: rings | |
| 13–23 | Envy, cloud, call, hide, false kneelers, ways, sect trial | **Too much** |
| 23 | Gate 3: gusts | |
| 23–34 | Uninvited storm, awakening | Full |
| 34 | Gate 4: embers. Heart demon, readings, three endings | **Too much** |
| 49 | Gate 5: rain. Matters, collectors | **Too much** |

Eight systems beside 15 move lessons. FATE's own budget allows four.

## Faults

**1. The loud ideas miss the first build. Kills the promise.**
Borrowed Ink (the demonic sect) and bribes are stage 2. He asked for three ways, a demonic sect and bribing people.
*Fix:* Borrowed Ink replaces White Sleeves in stage 1. One bribe scene: silver on the table, the elder looks away, the rival watches you walk in.

**2. Heaven is barely jealous. Kills the promise.**
A flawless hero needs 11 minutes to fill a fold. It then breaks at 4% per worthy fight: 25 fights on average. The valley has only a handful of worthy camps per rest. After the scripted one, most players may never see another (guess).
*Fix:* a full cloud breaks in the first worthy fight at purity 80+, by the third otherwise. Keep the warning.

**3. First hour overload. Kills phone play.** See the table.
*Fix:* 0–10 fight only. 10 blood. 20 kneeling. 30 cloud. 45 sect. Demon, pills and ways after the hour. Gates 1–5 use bolts and rings only.

**4. "Hold Art to call" cannot work as written. Kills the feature.**
- `input.ts`: Art is a press, not a `Hold`. `startArt` fires on that press, so with full intent, holding looses the great art.
- `ui.ts`: on touch the Art button is hidden unless intent is full. With a cloud and half a gauge, there is no button.

*Fix:* no hold. **Under a cloud, the great art calls the storm.** One tap, a thousand swords, then lightning. At a shrine, the prompt calls it without intent.

**5. Kneeling now means two opposite things. Hurts badly.**
The game teaches at minute 3: "It is on its knees. Strike now." Later the same pose means "think, or gain +6 karma". A masher kills after the 0.8 s lock. Worse, `finishWait` blocks Last Stroke on common foes for 8 s. So: finish bandit one, bandit two pleads, you strike to kill, nothing happens, and at 5 s he pays. The game records extortion.
*Fix:* the pleader ignores `finishWait`. Broken foes slump on one knee. The pleader throws his hat, the music drops, and buttons show the verbs: Strike becomes **Kill**, the prompt **Spare**.

**6. Waiting is a fake choice. Hurts.**
Standing still for 5 s is a deed. Checking your phone makes you unorthodox. It has no button either.
*Fix:* Guard means "Pay", shown on the Guard button. Walking away is no deed.

**7. Forbidden blood fizzles. Hurts badly.**
A valley bandit has 42 health and dies in three cuts: 24 chill, minus 5 a second. The largest human camp (three) gives under 72. The paper's "60, 72, 84" against two bandits cannot happen. Chime is worse: one deflection adds 55 poise against a bandit's 22, so he kneels at note one. That note deals 12, about one cut. The freeze waits until tier 4.
*Fix:* chill +16, no fade in combat. Notes last until the fight ends. Freezing at first release, from minute ten.

**8. The gauges are in the wrong place. Hurts.**
The blood arc sits on the 58 px realm seal, top left (51 px in low landscape). That seal already has a fill ring, for essence. A decision "every few seconds" cannot live in the far corner.
*Fix:* show it on the hero: frost up the arm and across the screen edge, rising sound, a crack at 80. Karma: ink-stained hands.

**9. Body transformation is invisible. Hurts.**
Rewards are +10 poise, +0.03 s, ×0.96. Gold lines on the skin are stage 5.
*Fix:* move gold veins to stage 1 (vertex colour, S). Each part lights one limb. Five flawless: thunder crown, birds flee, small foes kneel as you walk in.

**10. Birth is homework. Hurts.**
Three bloods, four bodies, three roots: 36 combinations. Roots change insight by 10 to 20%, which nobody feels.
*Fix:* ask one question, blood. Then "Mortal or Flawless: heaven will hate you", which is his idea in one line. Roots go.

**11. Ways turn too slowly. Hurts.**
Seven deeds, at one plea per 3 minutes, is 21 minutes. At the late 15-minute gap it is 105.
*Fix:* 4 of the last 6, and joining a sect counts as 3 deeds.

**12. Too strong for heaven has no moment. Hurts.**
`excess` silently multiplies envy by at most 1.5.
*Fix:* the first time it passes 1.2, the sky cracks, a giant 嫉 hangs there, and all foes stop and look up.

## Cut

- Roots, Stone and Jade bodies.
- Gusts, embers, rain as gate forms, until tested.
- "Hide" as a menu act: a roof is enough.
- Four kneeling reasons in stage 1: keep Afraid and False.
- Ministers' heat curves.
- Salute, meals, standing still in a wraith's grip.
- The creditor table: show one number and three lines.
- Yong's six- and eight-stroke ranks: light four strokes on the blade.

## Keep loud

The Beggar joke holds. Never explain it. The demon's "You always go left" is the best line here.
