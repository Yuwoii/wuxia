# The climb as data

For the rebuild in Unreal Engine (phish, 2026-12-23). Written by `npm run export` from the browser game, so do not edit the files here by hand: change the game, export again, and
`tests/export.test.ts` fails when the two differ. Nothing of this has been imported into Unreal yet.

## The world is real

The browser game takes place in a painted scroll, the Unreal game in a real world (phish, 2026-12-23). `tools/world.ts` replaces the words that differ when the tables are written: tier 20, one rule, six foes and the four gifts. The row names (`paper`, `blot`) stay as they are, because they are keys and nobody reads them on a screen.

## What the player reads

phish (2026-12-23) finds the Chinese characters on the screen too many. So show `Title` and keep the menus, health bars and messages in English. The Chinese names stand apart, in the columns `Han`, `FromHan`,
`MoveHan` and `Seal` and the fields `han` and `seal`: they are for the landscape and a few big moments, never needed to understand a screen. Write large numbers in English too, as `spelled` in `checks.json` does.

## Files

Each `.csv` is meant for one DataTable: the first column is the row name, and the header names are the properties of the row struct. Text is UTF-8 and quoted. **Tiers, levels, grades and realms count from 1 in
the CSV files. Ranks count from 0. In `checks.json`, `place` counts everything from 0.** Use `double` for LogMight, Shown, Worth, Effort and Need.

| File | One row is |
|---|---|
| `ranks.csv` | one of 600 ranks: its names, might, and the insight it takes to leave it (`Need`, -1 at the top) |
| `pace.csv` | how many minutes a tier is meant to take in Unreal, and what is new in it. A plan too, by hand |
| `journey.csv` | a place or chapter on the way to the ending. **Written by hand, a plan full of guesses**, read by `tools/journey.ts` and not by a game. See `docs/JOURNEY.md` |
| `tiers.csv`, `realms.csv` | a tier of the ladder; a realm, with health, qi, power, speeds and the rank that opens it |
| `vessels.csv` | one of eight vessels: what one point, ten, 25, and 25 on the circuit give |
| `ways.csv` | one of twelve options, three for each of four moves. Its numbers are in `rules.json` under `ways` |
| `trials.csv`, `twists.csv` | the storm into a tier; a rule for a reclaimed region |
| `fate/` | birth, karma, ways, houses, storms and the heart demon, with a README of its own |
| `blood/` | bloodlines, their traits and the legacies that give them, with a README of its own |
| `swords.csv`, `robes.csv`, `treasures.csv` | a piece of gear; a gift of the story |
| `foes.csv`, `attacks.csv` | an enemy; one of its attacks (`Phase`: from which phase of a boss, `Next`: what follows it) |
| `arts/` | the martial arts: styles, skills, finishers, with a README of its own |
| `snakes/` | the snakes that are built in Unreal. `skills.csv`: one key of one snake, written by the game. `snakes.json`: the same for the website, by `npm run snakes`. See `docs/SNAKES.md` |
| `beasts/` | the beast path, with a README of its own. `beast_moves.csv` and `beast_forms.csv` are the snake of the proof, written by hand |
| `rules.json` | everything that is no table: constants of movement and combat, the eight strokes of 永 from the browser game's ending. Its lines are left out, because Unreal has another ending (`docs/LORE.md`) |
| `checks.json` | inputs and the results a rebuild must give |

`Gives` columns read `name=value`, separated by spaces, with the names of `rules.json` → `vessels.plain`, which holds the value of each when nothing is given.

## Rules between the tables

Lengths are metres, times seconds, angles radians, speeds metres a second. Unreal counts in centimetres.

1. **Rank** = (tier - 1) × 30 + (level - 1) × 3 + (grade - 1).
2. **Edge** of a over b = exp(LogMight[a] - LogMight[b]). Always subtract the logarithms first.
3. **Damage dealt** = blow × Power of the player's realm × edge(player, foe) × 0.92 to 1.08 at random. On a kneeling foe also × 1.35 × `kneeling`. **Damage taken** = blow × edge(foe, player) × `hurt`.
   The number on screen is the damage dealt × exp(LogMight of the foe).
4. **Insight** from a foe = `Teaches` (8 where that is 0) × Worth[foe] × min(1, √edge(foe, player)) × `insight` × the twist's `Teaches` × 1.25 if the choice is fresh (not among the last three) × 1.5 while essence burns.
   A boss of the story teaches 300 in place of `Teaches`, a reclaimed one 60, and at a new depth also 0.12 × the Effort of the three ranks of its level (`tuning.INSIGHT`).
5. **Rising**: while insight ≥ Need[rank], take Need away and go up a rank. From the last rank of a tier (29, 59, ...) it stops until the storm of `trials.csv` is won. What comes in meanwhile is kept.
   Rank 569 also waits for the end of the story.
6. **Story foes** have ranks from `tuning.RANKING.span`, but never above the player's. A story boss always has the player's rank. **Reclaimed** foes have the ranks of the chosen level, at most ten levels above the player's,
   and are brought up to the player's realm: health × max(1, Power now / Power of `NativeRealm`), blows × max(1, Health now / Health of `NativeRealm`), insight × (that health factor)^0.75.
7. **Vessels**: one point a level, 200 in all, at most 25 in one. Realm n opens vessel n. The gift at 25 works only on the circuit. Points move freely outside a fight.
8. **Gifts** (gear, treasures, and later birth and pills): factors add up among themselves as 1 + Σ(gift - 1), are held between 1/1.6 and 1.6 (insight 2), and then multiply what the vessels give.
   `mend`, `deflect`, `riposte`, `shadow`, `keep` and `ready` are simply added.
9. **Guard**: a blow is thrown back if the guard is younger than min(0.28, 0.2 + `deflect`), plus 0.1 with the setting for easier deflecting, and had been down for 0.35 before.
10. **Balance**: poise adds up, runs out at 9% a second, and at `Poise` the foe kneels for `KneelsFor` × `kneel`. A kneeling foe loses none. Bosses then lose only half as much for 4 s.
11. **Trials**: a circle of 13.5 to 15 m, 13 s. Every `GapStart` falling to `GapEnd` seconds one of `Shapes` comes, at random or in turns. A bolt takes `BoltShare` of full health. On hot ground it strikes again after 1.3 s with 0.55 of that.
    A bolt that is thrown back takes 1.2 s off. The shapes are in `src/sim/trials.ts`.

## What has to stay true

The rebuild is right when `checks.json` holds, and when bots or people see about this:

- Equals always fight the same fight, at rank 5 and at rank 595.
- A foe one tier below falls to a cut or two. One above, over the edge of the next tier, is a wall.
- Repeating one boss never climbs faster than clearing a region.
- About 3.2 hours to tier 10, 3.8 to its end, and 16 for all, at 170 insight a minute in worth of equals. Measure what a person really earns before trusting the hours.
- Tapping guard blindly, or only striking, never beats a boss of the same rank.
- No choice among ways or swords is more than about 25% faster than its sisters.
