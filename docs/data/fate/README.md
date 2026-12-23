# Fate as data

Birth, karma, ways, houses, storms and the heart demon, for the rebuild in Unreal. `docs/FATE.md` says why. Written by `npm run export`, in the form of
`docs/data/README.md`: one CSV for each DataTable, the first column is the row name. **Tiers count from 1.** Metres and seconds. Nothing has been imported into Unreal yet.

| File | One row is |
|---|---|
| `births.csv` | one choice of blood, body or root, with its words |
| `gifts.csv` | one factor on one of the player's numbers, from a root, a body, full purity or a house. `karma` is how fast debts grow |
| `ways.csv`, `purity.csv` | a way, and the deed that leads there; a grade of the body and its rule |
| `sects.csv` | a house: who lets people in, the trial, the price of a bribe. -1 is no limit |
| `strokes.csv` | the eight kinds of blow that One Word counts, in the order of writing |
| `numbers.csv` | every other number, with a note on what it is for |
| `texts.csv` | everything said. Chinese has the column `Han`: screens show English, Chinese is for the landscape and a few great moments |
| `checks.json` | inputs, and the results that a rebuild must give |

The demon's attacks are in `../attacks.csv` under `demon`. Names like `Storm.gap` below are rows of `numbers.csv`.

## What a player has

One of these for each player, never for the world: birth (blood, body, root, or none), purity 0 to 100, envy 0 to 100, cloud, debts (who and how much), the last five deeds, silver, house, kneeling men killed since joining,
rests until rivals come, tier of the next demon, demons met, one habit more or not, the last 40 habits. For the moment of a fight also: cold, notes, wet ink, strokes, a free technique, a borrowed hand, the storm.

**Whoever has no birth, no house and no deeds plays as if none of this existed.**

## Rules

1. **Gifts** join those of gear and treasures by rule 8 of `../README.md`. Within Fate, the factors on the same number multiply first.
2. **Birth** is offered at a shrine from tier `Fate.birth`, and can be told again below tier `Fate.settled`, or for `Fate.grace` tiers by whoever was born later than that. A save from before all this is asked once, soon after it is loaded. Purity gained since stays.
3. **Karma** is the sum of all debts, at most `Karma.most`. A new debt is `Karma.<why>` × the `karma` gifts, and joins an older one of the same name. Payment takes from the oldest first.
4. **Kneeling.** The last human of a band kneels below `Kneeling.health`, if another fell within `Kneeling.near` metres and `Kneeling.lately` seconds. Presses do nothing for `Kneeling.stay`. Spare: pays off `Karma.spare`.
   Take the purse: silver between `Karma.purse.0` and `.1`, and a debt. Kill: a debt. All three teach the same.
5. **Way.** Each answer is a deed, and joining a house is one of its way. Three alike of the last five make the way. Its rule holds while they do.
   - Orthodox: throwing a blow back takes `Ways.shake` more balance. Killing one who kneels empties sword intent.
   - Unorthodox: a blow that is dodged deals `Ways.splash` and `Ways.splashPoise` to every other foe in its mark. The time to deflect changes by `Ways.window`.
   - Demonic: a kill or a finisher adds `Ways.wet` × full health of wet ink, at most `Ways.wetMost`. Wounds take the ink first, and it dries by `Ways.dry` a second. Herbs heal × `Ways.herbs`.
6. **Envy** grows by `Envy.<deed>` × 1.5 for a flawless body × the factor of purity. Bodies that are not flawless gain none below tier `Fate.envied`. At 100 there is a cloud.
7. **Storm.** Called at a shrine, or it breaks by itself: after `Storm.wait` seconds of cloud, 2.5 s into a fight against three or more, a strong foe or one of higher rank, with chance `Storm.chance`. Never at a boss, a duel, a trial or a breakthrough.
   Bolts = min(`Storm.most`, `Storm.bolts` + ⌊karma ÷ `Storm.per`⌋). Each strikes where the player will be in `Storm.lead` seconds, and can be thrown back. It cannot take the last point of health. It strikes foes as well.
   Over: envy 0, `Karma.storm` paid off, purity up by `Fate.storm.0`, or `.1` if no bolt struck. If the player falls to something else: the storm ends, envy 50.
8. **Cold Yin.** A stroke that hits adds `Yin.own` to the player once and `Yin.foe` to each foe. A technique, a deflection or a finisher lets it all out from `Yin.least` on: cold × `Yin.burst` damage around, × `Yin.share` from `Yin.great` on.
   At 100 the player freezes for about a second and loses `Yin.hurt` of full health, but never the last 5%. A foe slows at `Yin.half`, and at 100 stands frozen; heavy ones lose `Yin.shake` balance instead.
9. **Chime.** A deflection adds a note. A technique or a finisher plays all of them: `Chime.play.<notes>` to the nearest, `Chime.others` of it to the rest. A block silences all, a wound one.
10. **Houses.** Trials: `win` beats all, `return` throws back so many blows, `endure` takes so many and never strikes. Bribe: silver and a debt, and after `Rivals.rests` rests two ask how. Fight both, pay `Rivals.price`, or own up,
    which gives back the place and the debt. Losing means expulsion. Changing houses is the debt `betray`; leaving is free. Beggars earn no silver and lose what they have.
    - One Word: a stroke that is new in the row counts, and the row ends `Arts.last` seconds after the last. At `Arts.free` the next technique costs no qi. At `Arts.all` everyone near kneels, heavy foes lose `Arts.shake` balance.
    - Shift the Load: throwing a blow back deals `Arts.load` and `Arts.loadPoise` to the foe nearest to the one who struck.
    - Borrowed Hand: a finisher makes the next technique free and × `Arts.hand`, and that technique is the debt `loan`.
11. **Heart demon.** Offered at a shrine from tier `Demon.from` after `Demon.deeds` deeds, and `Demon.every` tiers after the last. Health = `Ring.demon` × Power of the realm × (1 + `Ring.demonTier` × tiers above the third) × (1 + karma ÷ 200).
    It reads one habit, two from the third demon on, and one more if the last was struck down (`checks.json`, `habits`). *Left* or *right*: with its second and third cut a mark of 1.9 m appears `Ring.ahead` to that side. *Late*: the third cut waits `Ring.late` longer.
    `Ring.breaks` dodges to the other side make it lose its balance, and it reads nothing for `Ring.again` seconds. Beaten, it kneels. Strike it: full sword intent, and the next knows one habit more. "That is me": every debt is halved.
    Losing costs nothing.

## Measured

Bots, on the browser version, 16 to 24 fights at each of 13 strengths of foe. 1.00 is a hero without any of this, and one run differs from the next by about 0.05. `npx tsx tools/fates.ts` repeats it.

| | Boss | Groups | | Boss | Groups |
|---|---|---|---|---|---|
| Cold Yin | 1.12 | 0.98 | House of Yong | 1.04 | 0.97 |
| Chime | 1.00 | 0.97 | White Sleeves | 0.99 | 0.97 |
| Jade | 1.14 | 1.09 | Borrowed Ink | 0.97 | 0.91 |
| Flawless | 1.07 | 1.14 | Beggars | 0.86 | 0.85 |
| Orthodox | 0.97 | 1.00 | Yin, Jade, Orthodox, Yong | 1.19 | 1.21 |
| Unorthodox | 1.02 | 1.00 | Yin, Flawless, Demonic, Borrowed | 1.15 | 1.25 |
| Demonic | 0.97 | 1.09 | Chime, Flawless, Orthodox, Sleeves | 1.07 | 1.09 |

- Bots do not play around an art: they never aim for a row of strokes or a last blow. In good hands Yong, Borrowed Ink and Chime are worth more than this says.
- Heart demon: 50 to 60 seconds. Who sees 30% of what comes never wins at tier 3 and half the time at tier 10, 60% wins 58% and 83%, 93% nearly always.
- Envy, with heaven looking from the start, over about 27 minutes for each line: a good mortal player meets a cloud every 7 minutes, a middling one every 28, a poor one never. A flawless body every 5 to 7.

## What has to stay true

- No build is above 1.25, and the Beggar Sect gives nothing, not even a secret.
- Karma never makes anyone stronger. Losing to a storm, a trial or the demon costs nothing but the attempt.
- With friends, one player's deed never changes another's karma, and no question stops the world.
