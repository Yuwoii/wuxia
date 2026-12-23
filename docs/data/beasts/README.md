# The beast path as data

`docs/BEASTS.md` says why. Written by `npm run export` from `src/beasts/`, in the form of [`../README.md`](../README.md): one CSV for each DataTable, the first column is the row name. Tiers and stages count from 1. Change the source, not these files.
Screens show `Title`. The Chinese stands apart in `Han`, for the landscape and a few great moments. Nothing has been imported into Unreal yet.

| File | One row is |
|---|---|
| `forms.csv` | one of 75 forms. `From`: the forms it grows out of. `Marks`: the kind it asks for, `even` for some of every kind, or `none`. `Body`: `skin`, `parts` or `own`, what it costs to draw |
| `marks.csv`, `stages.csv` | a kind of mark; what an evolution into a stage looks at and asks for |
| `tiers.csv`, `growths.csv` | what a tier brings a beast; what grows on it at tiers 6, 7 and 8 |
| `kept.csv` | what a chapter gives, for a person, for any beast, and for the snake |
| `crossings.csv` | how a starter passes one of eight kinds of obstacle, at the ranks of `../realms.csv` |
| `budgets.csv` | what a form may do in a fight. `human` is the swordsman, measured the same way |
| `rules.json`, `checks.json` | the numbers of coat and aim; inputs, and the results that a rebuild must give |

`../beast_moves.csv` and `../beast_forms.csv` are the snake of the proof, written by hand for `docs/beasts/SNAKE_PROOF.md`. They are not replaced by these.

## Rules

1. **Mark.** Count what was done during a level, in five kinds. At the level's end one mark is added: the kind of the pinned form if it is at least `aim` of the total, else the kind that was done most. For an `even` form it is the kind that is rarest in the window, among those with at least `aim`.
2. **Coat** = the last `coat.size` marks. Each gives what `marks.csv` says. A kind with `coat.closes` or more in it closes its pattern. Every older mark gives `coat.sunk`.
3. **Open.** A form is open if its parent is owned, its tier is reached, its deed is done, and its marks are among the last `LastMarks`: `OfOneKind` of its kind, or `OfEveryKind` of each. If the marks open no child of the form that is worn, the child with the fewest missing needs only its deed.
4. **Skins.** Everything ever opened can be worn at any shrine. A skin changes no rank, mark or trait slot.
5. **Traits.** Any trait of a form that was once opened, one slot from stage II and a second from tier 11. A trait does nothing on the form it comes from.

## Budgets

A model without space: `tools/beasts.ts`. Damage and balance are at equal rank and per second or per use.
`Chain`, `Poise`: plain strikes. `Charge`: what fills the one great thing the form does, by striking, by avoiding blows, or while a foe is committed (`blind`). `Need`: seconds or avoided blows until it is ready. `Burst`, `BurstPoise`, `BurstTime`, `Spread`: that thing, and the share others take.
`Answer`, `AnswerPoise`: to an avoided blow. `Thorns`: share of a blow taken that goes back. `Turned`: share of an avoided blow that another foe takes. `Evade`, `Hurt`, `Hp`: factors. `Reach`: share of a fight in which it can strike. `Mend`: health from a kill. `Herbs`: how much a herb still works.
`Ready`: how full it is as a fight begins. `sameForEverybody` in `rules.json` is what techniques add.
