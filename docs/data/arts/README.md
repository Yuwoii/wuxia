# The martial arts as data

`docs/ARTS.md` says why. **`styles/` is the source,** one JSON file for each style, written by hand. The tables are written from it by `npm run export`, in the form of [`../README.md`](../README.md): one CSV for each DataTable, the first column is the row name.
Change a style there and export again. `tests/arts.test.ts` holds the limits. Screens show `Title`. The Chinese stands apart in `Han`. Nothing has been imported into Unreal yet, and every number is a guess until a bot or a person has played it.

| File | One row is |
|---|---|
| `styles.csv` | a style: a short history (`About`), door, rule, price, the two cuts of its own, what it does in the air, and the small build to make first. `GuessBoss`, `GuessBand`: time of the plain sword style ÷ its own, on paper. `GuessBand` is older than the last repairs |
| `skills.csv` | a skill for 1, 2, 3. `AtHome` works only in its own stance. `Hint`: the one line on the screen, with a number. `Press`: tap, hold or direction. Never a second press, and a hold needs no right moment to let go. `Hit`: seconds until it lands. `Damage` and `Poise` are sums on one enemy, with `Asks` fulfilled. Every enemy hit takes all of it. `Target` (single target, multi-target, AoE), `Area` and `DamagePer` (when the sum is reached) are the labels a screen shows beside them, with 10 written as 1x. `TurnA`, `TurnB`: one is worn |
| `finishers.csv` | a finisher for T. It spends a full bar of Intent (100) |
| `habits.csv` | `footwork` (only in its stance), `inner` (one is worn, in any stance), `whole` |
| `meetings.csv` | a joint move. `With` is a style, or a state on the foe |
| `lessons.csv` | the order in which a teacher offers things, and what each costs in steps. A player may choose otherwise |
| `states.csv` | a state on a foe, the same for people and beasts. `Damage` and `Poise` for each count, or second where the rule says so |
| `terms.csv` | a fixed word of skill texts and its one meaning, for every screen in the game. Source: `tools/terms.ts`, rules: `docs/WRITING.md`. Texts are plain, and the screen puts these words in bold with the number behind them |

`Work`: `data` (numbers only), `clips` (new animation), `system` (new code). `Shape`: strike, line, circle, field, mark, self or call.

**Prices.** Worth of a skill = `Damage` + `Poise` / 2. It should reach 60 × `Time` + 0.5 × `Qi`, what free cuts bring in the same time, unless the skill pays in something else. Against a boss who recovers balance quickly, count `Poise` / 5.
