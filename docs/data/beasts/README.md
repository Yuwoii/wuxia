# The beast path as data

`docs/BEASTS.md` says why. Written by `npm run export` from `src/beasts/`, in the form of [`../README.md`](../README.md): one CSV for each DataTable, the first column is the row name. Tiers and stages count from 1. Change the source, not these files.
Screens show `Title`. The Chinese stands apart in `Han`, for the landscape and a few great moments. Nothing has been imported into Unreal yet.

| File | One row is |
|---|---|
| `forms.csv` | one of 104 forms, 44 of them snakes. `From`: the forms it grows out of. `OpensAtTier`: its gate. `Grade`: how hard and how strong. `Ways`: which ways of fighting it deepens, snake only. `Condition`: the one thing to do for it. `Body`: `skin`, `parts` or `own`, what it takes to draw. `Work`: `data`, `clips` or `system`, what it takes to build |
| `attacks.csv` | one attack of a form or a skill (`Of`): `Target`, `Area`, `Damage`, `Poise` (10 is one basic cut, 1x), what others in the area take (`AoeDamage`, `AoePoise`), `Per`: when or by what it counts, `Instead`: what an area does that has no damage |
| `events.csv` | one deed and what it counts for its kind of mark. Guesses |
| `foe_verbs.csv` | one call that every foe answers, so that no beast reaches into a foe |
| `marks.csv` | a kind of mark |
| `gates.csv`, `grades.csv`, `ways.csv` | at which tier a starter takes its next body, and how long the snake is then; how strong a grade is, over a whole fight and in the form's own move; a way of fighting of the snake |
| `tiers.csv`, `growths.csv` | what a tier brings a beast; what grows on it at tiers 4, 6 and 8 |
| `trails.csv`, `trail_skills.csv` | a trail that a vanished animal left; a skill, finisher or habit that it teaches. `Step`, `TwistStep`: which step of the trail opens it and its twists. Two names in `Trail`: a crossed skill, open once both are finished and from `FromTier` on. `Labels`: whom it hits, the area, damage, balance damage and cost, as a screen shows them. `NewSystem`: what it needs beyond the calls |
| `form_skills.csv` | skills that come with a form: so far the Black Iron and White Jade Python, with the numbers built in Unreal |
| `snake_skills.csv` | everything a snake can put on 1, 2, 3 and T. `Kind`: spell or martial. `Of`: the nature of a Breath or the body that teaches it. `Level`: when every snake learns it. `Built`: can be played in Unreal. `Lifesteal`: the share of the damage that heals her; bodies that steal life are in `rules.json`. `docs/beasts/SNAKE_SKILLS.md` says why |
| `snake_breaths.csv`, `snake_inner_arts.csv`, `snake_sets.csv`, `snake_lessons.csv` | which bodies have which Breath; the three inner arts; nine tried hands; what each level teaches |
| `own_skills.csv` | what a starter can do from the beginning. Rules and twists are written for the snake only, one step each pair |
| `kept.csv` | what a chapter gives, for a person, for any beast, and for the snake |
| `crossings.csv` | how a starter passes one of eight kinds of obstacle, at the ranks of `../realms.csv` |
| `budgets.csv` | what a form may do in a fight. `human` is the swordsman, measured the same way |
| `rules.json`, `checks.json` | the numbers of coat and steps, `forms` and `limits` that hold for all, the measures of a long snake; inputs, and the results that a rebuild must give |

`../beast_moves.csv` and `../beast_forms.csv` are the snake of the proof, written by hand for `docs/beasts/SNAKE_PROOF.md`. They are not replaced by these.

## Rules

1. **Mark.** During a level add up `Counts` of `events.csv` for each kind. At its end one mark is added, of the kind with the most. Equal: the first in the order of `marks.csv`. Nothing done at all: the kind of the mark before. From tier `coat.everyGradeFrom` this happens at every grade.
   At the last rank it goes on, once for each time the insight of the last step has been earned again.
2. **Coat** = the last `coat.size` marks. Each gives `coat.each`. A kind with `coat.closes` or more closes its pattern. Older marks give `coat.sunk` each, at most `most` of them. Marks of one kind add up, then the factors multiply. Fang does not count for techniques.
3. **Open.** Look at the children of the skin that is **worn**. A child is open if its tier is reached and its `Condition` is met. Marks do not matter.
4. **Counting.** A condition counts from the first minute, in any skin, over deaths and rests. For forms of tier 3 and later only foes count that are at most one tier below the form's gate. A feat in one go keeps its best try for the book.
5. **Grade.** The numbers in `budgets.csv` already hold it. It is the grade of the worn form alone, whenever it was reached.
6. **Skins.** Everything ever opened can be worn at any shrine, and evolves from there. A skin changes no rank, mark or count. The cicada change (tier 13) goes to the skin that was chosen at the last shrine. Share of health, breath, waits and prices that are running go with the hero.
7. **What stays.** A skin has its own `Rule`, the `Rule` of the form it was first reached from, and the `Trait` of the form before that. From tier 11 one more trait, from any form ever opened. A trait does nothing while its own rule is awake, and never lifts the `Price` of the skin that is worn. Prices of older skins do not count.
   For the four starters with five bodies: own rule and the parent's trait, until they are redone.
8. **Saves** (an empty skin, a bubble, a fatal blow survived, somebody stepping in): at most one in ten seconds, whatever its source.
9. **Steps.** From tier `steps.fromTier` on, every `steps.everyLevels`th level gives one. It opens the next `Step` of any trail whose tier is reached and whose trial is done, or a pair of twists of the starter's own skills. Unused steps stay.
10. **Worn:** three skills, one finisher, one habit, from anything opened. One twist for each. Changed at any shrine, not in a fight. A finisher spends a full bar of intent.
11. **Limits** in `rules.json` hold for every skill, whatever its `Rule` says.

## Budgets

A model without space: `tools/beasts.ts`. Damage and balance are at equal rank and per second or per use.
`Chain`, `Poise`: plain strikes. `Charge`: what fills the one great thing the form does, by striking, by avoiding blows, or while a foe is committed (`blind`). `Need`: seconds or avoided blows until it is ready. `Burst`, `BurstPoise`, `BurstTime`, `Spread`: that thing, and the share others take.
`Answer`, `AnswerPoise`: to an avoided blow. `Thorns`: share of a blow taken that goes back. `Turned`: share of an avoided blow that another foe takes. `Hurt`, `Hp`: factors. `Evade`: a factor on how well blows are avoided, and the model divides the chance to be hit by its cube. `Reach`: share of a fight in which it can strike. `Mend`, `Drink`: health from a kill, and from the great thing. `Herbs`: how much a herb still works.
`Ready`: how full it is as a fight begins. `sameForEverybody` in `rules.json` is what techniques add.
