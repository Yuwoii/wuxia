# Blade-Devouring Python: brief for Unreal

*2026-12-25. phish on her line: "new iron line good". For the thread that builds her for the bare stage. Every number is a start value for `Data/tune`, no bot has tried them. If you find a better picture, take it and tell the beast thread.*

**In one sentence:** she eats their weapons, wears them on her back and gives them back point first.

## The five questions

1. **What does the player do?** The same keys as with the Black Iron Python. New are 2, 3 and T. One press each.
2. **What do they see and hear in the first half second?** Sabres are torn out of hands and scrape over the ground to her jaws, throwing sparks. She swallows them, and they break out of her back as a crest.
3. **Why press it instead of biting?** 2 stops every armed man within 10 m for 3 s. 3 pays for each Blade she carries: 0 to 6 Blades are 2.4x to 9.6x damage at 12 m. T is the largest blow she has.
4. **How does somebody who has read nothing understand it?** The Blades stand in her back. Six slots, no bar. The key row says "Blades 4 of 6" beside key 3.
5. **What does it replace or touch?** Closing Ring, Mountain Plough and, two levels later, Mount Tai Falls. They are not lost: [SNAKE_SKILLS](SNAKE_SKILLS.md) collects what is known about picking skills.

## When she comes

- Tier 2, level 14 with the deed, level 16 without it.
- **The deed: hit 3 enemies with one Iron Tail Drop, 5 times.**

## Body

3.6 m long, as thick as the Black Iron Python for her length. Take her model.

- **Colour:** gunmetal, almost black, with a cold blue edge where light falls. No glow anywhere. Copper belly gone to dull steel.
- **Iron dust** stands on her scales in short tufts and turns towards whatever iron is near: a sabre, a man who raises one. That is the picture when nothing happens.
- **The crest:** six places along the front half of the back. Empty at the start of a fight, each Blade fills one from the neck backwards. The sabres are those of the men (`Sabre`), set in at 50 degrees, handles up and back, all a little different. They sway with the body and rattle softly when she turns.
- **Head:** the python's own, 1.3x as wide as the neck at most.
- Picture of the idea: `/mnt/project-files/beasts/iron-line/blade.jpg`. The sabres there are wrong, take ours.

## Always: Blade Ridge

| Source | Blades |
|---|---|
| Feast of Blades | 1 for each man disarmed, 2 from an armed boss |
| Hold | 1 as the first coil closes. The man has no weapon from then on |
| Kill | 1, if he still had his weapon |
| Time | 1 every 5 s, a blade of her own iron |
| A boss attack that hits her during a skill | 1. His edge breaks off in her scales |

At most 6. Taken over: 0.35x damage during skills, nothing breaks them off, 0.6x while she holds, Drag.

## Keys

1x is one basic cut, 10 damage and 10 balance damage.

| Key | Name | Rule | Labels |
|---|---|---|---|
| Hold | **Drag** | as the Black Iron Python. Also takes his weapon: 1 Blade | as before |
| 1, 12 qi | **Iron Tail Drop** | unchanged | AoE, 7.5 m line. Damage 6x, balance damage 4.4x |
| 2, 16 qi | **Feast of Blades** 百刃宴 | **Disarm** all enemies within **10 m** for **3 s**. Their weapons fly into your jaws and cut everyone in between. Gain 1 Blade for each | AoE, 10 m radius. Damage 1.5x, balance damage 2x. Boss: **Delay 0.5 s** instead of Disarm, 2 Blades |
| 3, 14 qi | **Hundred Blades Return** 百刃齊還 | Whip all Blades and 2 of your own scales off your back at the enemies in front of you. Each Blade goes to its owner first | Multi-target, 12 m range. Damage 1.2x, balance damage 1x per Blade |
| T, full bar | **Mountain of Blades** 刀山 | A mountain of blades breaks out of the ground under your enemies | AoE, 8 m radius. AoE damage 9x, balance damage 12x. The strongest enemy: damage 15x |

**Together:** 2 takes their weapons, 3 gives them back.

**The name of 2 has changed** from Blade-Seizing Lodestone. The lodestone with its black sand belongs to Closing Ring since 24 December (`docs/PYTHONS.md`, "Eight skills, eight ideas"). There the men are pulled into a ball and get their swords back. Here the men stay where they are, and the swords are eaten.

## Pictures: no two alike

| Skill | What strikes | Shape | Rhythm | Colour | The moment one remembers |
|---|---|---|---|---|---|
| Feast of Blades | their own sabres, dragged | straight lines along the ground, from all sides to one point | rattle, all at once, then gulp, gulp, gulp | white sparks on dark steel | she swallows a sabre like a fish, and it comes out through her back |
| Hundred Blades Return | the same sabres, thrown | a fan at the height of a chest | one crack of the whip, then a drum roll as they hit | bare moonlit steel, no glow, thin white lines behind | each man looks at his own sabre coming back |
| Mountain of Blades | every blade that was ever lost here | a peak growing out of the ground | long and silent, one bell, then all at once | black blades before a red sky, for 1.5 s only | a field of swords stands there like graves, then it rises |

Not to be used here, because others have it: black sand and the ball (Closing Ring), a mountain falling from the sky (Mount Tai Falls), glowing cracks (Iron Tail Drop, later Molten Iron), serpents, shadows, mist.

## Beats

Seconds count from the key. She can dodge again from the time in the last column.

**Feast of Blades**

| Second | What happens | Rules |
|---|---|---|
| 0 | She presses herself flat and opens her jaws. The dust on her scales stands straight out | |
| 0.18 | The sabres tear loose. The men are jerked half a step after them | **Disarm** 3 s, his attack breaks off (not in its last 0.15 s) |
| 0.18 to 0.48 | The sabres scrape over the ground to her, 34 m/s, sparks behind them | cut everybody within 0.5 m of their line, once each |
| 0.48 | The first is in her throat | |
| 0.48 to 0.75 | One gulp per sabre, 0.05 s apart. Each breaks out of her back at once | +1 Blade each |
| 0.6 | | free |

- Who has no weapon (wolf, a man already disarmed) is only cut. If nobody within 10 m carries iron, the key stays shut.
- After 3 s a common enemy draws a knife: 0.7x damage for the rest of the fight. A knife gives no Blade. For the first version he may take a sabre from his back with the same clip.
- Archers lose their arrows, not the bow: the same 3 s.
- 3 s are the most. The same man can be disarmed once in 8 s.

**Hundred Blades Return**

| Second | What happens | Rules |
|---|---|---|
| 0 | The front half rears up, the crest lies back | turns to where most enemies stand |
| 0.24 | The body cracks forward like a whip, and every blade leaves her back, 0.02 s apart | |
| 0.3 to 0.55 | Hits, by distance, 42 m/s | per Blade 1.2x and 1x balance. First to its owner, then to whoever got fewest. A lone enemy gets all |
| 0.5 | | free |

- With 4 or more Blades in one man he is thrown back 3 m and nailed to the ground or the next post for 1 s: **Root 1 s**.
- The blades stay stuck where they landed for 8 s. They belong to the picture of T.

**Mountain of Blades**

| Second | What happens | Rules |
|---|---|---|
| 0 | She dives half into the ground. All blades on the field, and those on her back, sink in up to the hilt | others move at 0.3x |
| 0.35 | Silence. The sky goes red. Swords stand in the whole circle, old ones, rusty ones, hundreds | |
| 0.85 | One bell | |
| 0.95 | The mountain breaks out, 6 m high in its middle, tips outwards. The men are lifted by it | 9x and 12x balance. The strongest: 15x |
| 1.6 | It stands for one breath, with her coiled round the peak | |
| 2.0 | It falls to iron dust, which runs back into her scales. She lies where the peak was | 3 Blades in her back, free |

Nothing hurts her from 0 to 2.0. She comes out at the middle of the circle: at the strongest enemy within 10 m.

## Targets, against `docs/PYTHONS.md`

| | Black Iron Python | she should reach |
|---|---|---|
| 6 bandits, all keys | wins 100% | the same |
| 3 bandits and 2 archers | not measured | at least 10 more health left |
| Pale Abbot, all keys | by the newest table | within 10% of it |
| 3 wolves | not measured | wins, but clearly slower than Black Iron |

If Feast of Blades makes groups harmless: first 2 s of Disarm, then 8 m. If nobody uses 3: 1.4x per Blade.

## Sounds

`feast_tear` (many blades leave their sheaths), `feast_scrape`, `feast_gulp` (deep, wet, a ring of steel in it; higher for each sabre), `ridge_out`, `blades_whip`, `blades_hit` (as many as hit), `peak_sink`, `peak_bell`, `peak_rise`, `ridge_rattle` when she turns with 3 Blades or more.
