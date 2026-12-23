# The beast path as data

`docs/BEASTS.md` says why. Written by `npm run export` from `src/beasts/`, in the form of [`../README.md`](../README.md): one CSV for each DataTable, the first column is the row name. Tiers and stages count from 1. Change the source, not these files.
Screens show `Title`. The Chinese stands apart in `Han`, for the landscape and a few great moments. Nothing has been imported into Unreal yet.

| File | One row is |
|---|---|
| `forms.csv` | one of 75 forms. `From`: the forms it grows out of. `Marks`: the kind it asks for, `even` for some of every kind, or `none`. `Body`: `skin`, `parts` or `own`, what it takes to draw. `Work`: `data`, `clips` or `system`, what it takes to build |
| `events.csv` | one deed and what it counts for its kind of mark. Guesses |
| `foe_verbs.csv` | one call that every foe answers, so that no beast reaches into a foe |
| `marks.csv`, `stages.csv` | a kind of mark; what an evolution into a stage looks at and asks for |
| `tiers.csv`, `growths.csv` | what a tier brings a beast; what grows on it at tiers 6, 7 and 8 |
| `trails.csv`, `trail_skills.csv` | a trail that a vanished animal left; a skill, finisher or habit that it teaches. `Step`, `TwistStep`: which step of the trail opens it and its twists. Two names in `Trail`: a crossed skill, open once both are finished and from `FromTier` on. `NewSystem`: what it needs beyond the calls |
| `own_skills.csv` | what a starter can do from the beginning. Twists are written for the snake only, one step each pair |
| `kept.csv` | what a chapter gives, for a person, for any beast, and for the snake |
| `crossings.csv` | how a starter passes one of eight kinds of obstacle, at the ranks of `../realms.csv` |
| `budgets.csv` | what a form may do in a fight. `human` is the swordsman, measured the same way |
| `rules.json`, `checks.json` | the numbers of coat and aim; inputs, and the results that a rebuild must give |

`../beast_moves.csv` and `../beast_forms.csv` are the snake of the proof, written by hand for `docs/beasts/SNAKE_PROOF.md`. They are not replaced by these.

## Rules

1. **Mark.** During a level add up `Counts` of `events.csv` for each kind. At its end one mark is added, of the kind with the most. Equal: the first in the order of `marks.csv`. Nothing done at all: the kind of the mark before. From tier `coat.everyGradeFrom` this happens at every grade.
   At the last rank it goes on, once for each time the insight of the last step has been earned again.
2. **Dot.** Beside the mark, if a form is pinned: its kind, if that is another kind and has at least `aim` of the total. For an `even` form: the kind that is rarest in the window of its stage, among those with at least `aimForEven`.
3. **Coat** = the last `coat.size` marks, without dots. Each gives `coat.each`. A kind with `coat.closes` or more closes its pattern. Older marks give `coat.sunk` each, at most `most` of them. Marks of one kind add up, then the factors multiply. Fang does not count for techniques.
4. **Open.** Look at the children of the skin that is **worn**. A child is open if its tier is reached, its deed is done, and marks and dots of the last `LastMarks` levels hold `OfOneKind` of its kind, or `OfEveryKind` of each.
   If the **marks** fit no child, whatever the deeds, the child that lacks the fewest needs only its deed. Equal: the first in the order of `forms.csv`.
5. **The book pins** by itself the child nearest to the marks of the last ten levels, until the player pins another. Without a child nothing is pinned, and no dots are made.
6. **Skins.** Everything ever opened can be worn at any shrine. A skin changes no rank, mark or deed. The cicada change (tier 9) goes to the skin that was chosen at the last shrine. Share of health, breath, waits and prices that are running go with the hero.
7. **Traits.** A skin always has the trait of the form it was first reached from. From tier 11 one more, from any form ever opened. A trait does nothing on the form it comes from, and never lifts the `Price` of the skin that is worn: Eight Spokes gives no second line to whoever has only one.
8. **Saves** (an empty skin, a bubble, a fatal blow survived, somebody stepping in): at most one in ten seconds, whatever its source.
9. **Steps.** From tier `steps.fromTier` on, every `steps.everyLevels`th level gives one. It opens the next `Step` of any trail whose tier is reached and whose trial is done, or a pair of twists of the starter's own skills. Unused steps stay.
10. **Worn:** three skills, one finisher, one habit, from anything opened. One twist for each. Changed at any shrine, not in a fight. A finisher spends a full bar of intent.
11. **Limits** in `rules.json` hold for every skill, whatever its `Rule` says.

## Budgets

A model without space: `tools/beasts.ts`. Damage and balance are at equal rank and per second or per use.
`Chain`, `Poise`: plain strikes. `Charge`: what fills the one great thing the form does, by striking, by avoiding blows, or while a foe is committed (`blind`). `Need`: seconds or avoided blows until it is ready. `Burst`, `BurstPoise`, `BurstTime`, `Spread`: that thing, and the share others take.
`Answer`, `AnswerPoise`: to an avoided blow. `Thorns`: share of a blow taken that goes back. `Turned`: share of an avoided blow that another foe takes. `Hurt`, `Hp`: factors. `Evade`: a factor on how well blows are avoided, and the model divides the chance to be hit by its cube. `Reach`: share of a fight in which it can strike. `Mend`, `Drink`: health from a kill, and from the great thing. `Herbs`: how much a herb still works.
`Ready`: how full it is as a fight begins. `sameForEverybody` in `rules.json` is what techniques add.
