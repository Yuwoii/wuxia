# 1. Birth 命

## 1. The idea

Your body is a gift that wants something back. You choose it once, about ten minutes in, after trying it. From then on your blood asks in every fight: hold on, or let go?

## 2. The rules

**When.** After the first storm, Sister Lan waits at the Bamboo Shrine. By then every kind of move is open. A Chinese pulse is read with three fingers (寸關尺), so there are three questions:

| Finger | Question | Felt every |
|---|---|---|
| Blood 血 | How do you fight? | few seconds |
| Body 體 | How do you get hurt? | fight |
| Root 根 | How do you learn? | hour |

**Not blind.** Each blood shows three lines: *fills, lets go, turns on you*. "Try it" gives 30 seconds against a bandit of ink who cannot die or kill. Lan marks the blood that fits your fights so far (deflections, Ink Shadows, techniques, blows taken). "Not today" changes nothing, and she can be asked later in the village. Old saves start there too.

### Blood: one gauge, one move, one danger

| | Fills | Lets go | Turns on you |
|---|---|---|---|
| **Cold Yin 玄陰** | Each cut that lands: chill +8. Fades 5 a second | Technique, deflection or finisher: damage 0.5 × chill within 4 m, ×1.6 from 80 up | At 100 you freeze: stiff 0.8 s, health −14%, qi halved |
| **Red Sun 赤陽** | 60% of damage taken glows as embers for 5 s. Too little qi? A technique is paid in health, 0.5% per missing qi, all of it embers | Each cut that lands turns embers into health, up to 4% | Embers not won back are gone. Qi ×0.6, herbs heal ×0.6 |
| **Ink Blood 墨血** | An Ink Shadow leaves a double for 5 s. It holds 10% of your health | It repeats your cuts at 30% on foes within 4 m. Walk through it to take the health back | If it dries or is struck, that health is lost |
| **Chime Blood 磬血** | Each deflection adds a note: 宮商角徵羽, five at most. They fade after 12 s | Technique or finisher plays them all: 12, 28, 48, 72, 100 damage | A late block silences all and leaks double. A wound costs one note |
| **Plain 凡血** | – | From tier 4, one *trace*: another blood's rule at half size, without its danger. Change it at any shrine | Never as strong as the real thing |

For all bloods:
- Gauges count once per swing. Great-art hits do not fill them.
- Damage goes through `hitEnemy`, so rank counts. Techniques use `art`, the rest `blade`.
- Blood's own costs never go below 5% health. Freezing waits until you stand on the ground.
- No new button. The gauge is a thin arc round the health seal, and shows on the sword.

### Awakening

| Tier | Yin | Sun | Ink | Chime | Plain |
|---|---|---|---|---|---|
| 4 焙血 | Release from 80: foes freeze 1 s (bosses half pace, 2 s) | Finisher wins back all embers | Taking a double back: +10 intent | Returned arrows carry your notes | First trace |
| 8 和膠 | Finishing a frozen foe keeps 50 chill | Fifth cut over embers throws fire, 15 damage | Two doubles | Three notes or more: +60 poise | Barrier pill covers two storms |
| 13 發墨 **with** 順 | Freezing no longer hurts. You are untouched 1.2 s, then burst for 60 | Embers last until used. Herbs do nothing | Doubles repeat techniques, and hold 15% | Seven notes (120, 140). A wound loses all | Second trace |
| 13 發墨 **against** 逆 | Deflections and Ink Shadows give 30 chill to the foe: half pace, 3 s | Herbs heal fully. Embers last 3 s | A struck double kneels common foes and returns its health | A block costs one note. Four at most | Second trace |
| 18 忘筆 | Great art spends chill and freezes all | Once per rest, a fatal blow gives 5 s to win back 20% health | Doubles join the great art at 30% | Great art plays the full scale | Letting go of one trace lets go of both |

*With* doubles the blood's envy. *Against* sets it to 0. Switch at any shrine.

### Body

| | Purity at start | Gift | Price |
|---|---|---|---|
| Mortal 凡胎 | 50 | Heaven notices from purity 80, not 65. Storms purify ×1.5 | The longest road |
| Jade 玉骨 | 70 | After 8 s unhurt, the next blow is halved | A second blow within 2 s hurts 25% more |
| Stone 石胎 | 35 | Light blows do not interrupt your strokes | Safety after a blow is 0.2 s, not 0.55 |
| Flawless 無瑕 | 100 | Unhurt since rest: intent ×1.5. A survived storm mends the flaw | Envied from the first day. Pill poison counts double |

### Root

| | Teaches more | Teaches less |
|---|---|---|
| Sharp 利根 | First two of each kind of foe since rest ×1.6 | Later ones ×0.85. Each tier: karma +6 |
| Middling 中根 | A foe that wounded you ×1.4. A boss that beat you ×1.5 | – |
| Dull 鈍根 | Same kind in a row: +6% each, up to +48%. Karma gains ×0.75 | Starts at ×0.85. Another kind halves the row |

Target for each: ×1.1 to ×1.2 on average, checked with bots.

### Changing it: 洗髓, washing the marrow

Free with Lan through tier 5, about half an hour in. After that, one finger at a time:
1. Purity 70 or more, poison 10 or less.
2. A marrow pill, fair or better: 6 herbs, 20 silver.
3. Rest at a shrine. You already have the new birth, and fight a heart demon with your old one.

Win: it is yours, karma +10. Lose: you keep the old one and the pill. A new blood lacks its latest awakening until it has let go 40 times. All else stays.

**Balance.** Target gain: 10 to 15% for steady hands, at most 25% for a master. A steady bot of each blood must beat each boss within 12% of plain's time.

## 3. Takes and gives

| System | Birth takes | Birth gives |
|---|---|---|
| Body, envy | Below purity 40 the latest awakening sleeps | Start purity. Envy: plain 0, ink 6, others 12 |
| Pills | Poison above 50: gauges let go at ×0.75 | Plain blood: half the poison. New marrow pill |
| Karma, demon | Karma 70 or more: no switching between *with* and *against* | Root's karma. The demon fights with your blood, unless you went *against* |
| Ways | Demonic: chill, embers, doubles and notes last 25% longer. Orthodox: a wound costs no note, freezing 7% | – |
| Sects | White Sleeves hide blood envy (×0.75) | Borrowed Ink takes Ink Blood without a bribe or karma. Beggars must leave their sect to wash marrow: no silver, three herbs |
| Ladder | Tier wakes blood | Root shapes insight |

Other thread's hooks: `birth.blood`, `birth.stage`.

## 4. How it feels

**A minute.** Cold Yin against two bandits. Frost climbs the blade: 60, 72, 84. One raises his arm. Cut once more, or guard? You guard late. The blow goes back with 84 cold behind it. Both stand white.

**An hour.** You know how far you dare to go. Lightning in the open taught you that envy is real. One pill too many has dulled the cold.

**Twenty hours.** Your danger is a tool now, or tamed. The heart demon freezes *you*. You wonder about chimes, and wash your marrow to find out.

## 5. Over the 20 tiers

| Tiers | What opens |
|---|---|
| 1 to 3 | Pulse, trials |
| 4 to 7 | First awakening, plain's trace. From 6, marrow washing |
| 8 to 12 | Second awakening |
| 13 to 17 | With or against |
| 18 to 20 | Great art and blood are one. At 20, birth is signed under your name |

## 6. Stages

| Stage | Contents | Cost |
|---|---|---|
| 1 | Lan's pulse and trials (M). Cold Yin, Chime, Plain, tier 4 (S). Gauge (M). Roots, bodies, free change (S) | M |
| 2 | Red Sun (S), Ink Blood with doubles (M), tiers 8 and 13 (M), marrow washing, demon with your blood (M) | M |
| 3 | Tier 18 (M). Replays | M |

**Replays.** From the second game on, choose at once. A finished hero leaves a collector's seal on the scroll, and is a duellist with that blood in the next game. No strength carries over.

## 7. Cut or changed

- **Choice before play:** moved to minute ten. Nobody can judge a blood before fighting.
- **Red Sun +15% power, Ink +35% near death, +40% essence, +40% health:** cut. Numbers, not ways to fight.
- **Hidden births:** cut. They reward looking things up.
- **Chime Blood:** new. No blood owned deflection.
- **Dull root's lasting power:** cut. Over 20 tiers it became simply best.

## 8. Weakest points

1. Ink and Chime need timing. On a phone, beginners may find them empty.
2. Three questions plus trials slow the opening by about four minutes.
3. Five bloods, four steps and a fork are much to balance. No number is tested.
