# Bloodlines as data

For the rebuild in Unreal. `docs/BLOODLINES.md` says why. The sources are `bloodlines.json` and `legacies.json`, written by hand: change those, then `npm run export` writes the tables, in the form of `docs/data/README.md`.
Metres and seconds, tiers count from 1. Damage and balance 10 are one basic cut (1x). Terms are those of `docs/WRITING.md`. Nothing has been imported into Unreal yet.

| File | One row is |
|---|---|
| `stages.csv` | one of the nine levels, its name and the tier that opens it |
| `bloodlines.csv` | a bloodline: what it asks for, its story, its drawback, its look at levels 1, 5 and 9. `Wave` is the order of building |
| `traits.csv` | a trait. Awakenings have one row, refinements two (`Option` A and B). `Hits`, `Area`, `Damage`, `Balance`, `Cooldown` are the labelled lines beside the text; 0 or empty means that there is no such line |
| `awakenings.csv` | what opens a level above the first: the scene, the burden, the deed |
| `numbers.csv` | every other number of a trait or keepsake, by its key |
| `legacies.csv` | a find: person, place, clue, scene, trial and the three answers. `Bloodline` is empty for the one that gives none |

## Rules that no table says

1. **A fight** begins when an enemy sees you and ends after 5 s without one. A burden counts only fights with 3 enemies or an elite.
2. **An option changes the trait of the level before it.** A percentage in it applies to that trait's damage. The option of level 8 changes level 7, never level 1.
3. **Order when an attack arrives:** Invincible, deflected or dodged, bloodline, effects of a style, block, wet ink, health. One bloodline event for each attack.
4. A dodge at the last moment is the one that slows time (Ink Shadow in the browser version). It counts once in 0.5 s.
5. Deflects and dodges count only against enemies and bolts of heaven, wounds only when they really arrive. Health that you spend never counts.
6. An elite that begs for mercy counts as defeated. Without the killer within 18 m, a fall is an ordinary fall.
7. Keepsakes work with every Last Stroke. Hidden Dragon Body at level 5 wears two, and they also work with hidden cuts.
8. Extreme Yin and Heavenly Sound (there Cold Yin and Chime Stone) have older numbers in `../fate/`, which describe the browser version. For Unreal these tables win.
9. With friends: what a bloodline leaves in the world belongs to its owner and never hurts a friend. Time never slows for others.
