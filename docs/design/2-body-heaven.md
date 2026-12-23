# Body and Heaven 體・天妒

## 1. The idea

You are paper, and heaven tears what is too well made. At every gate you decide how well to pass, not only whether. Between gates, fine play gathers a cloud every 10 to 20 minutes: call it, hide, or let it thicken.

## 2. The rules

Numbers are first guesses, not simulated.

### Five parts

Bone 骨, sinew 筋, skin 膚, blood 血, grain 理. The gate ending tier `t` works part `(t-1) % 5`, so each returns in ink, inkstone and brush. Gates never lower a grade.

| Grade | 粗 Rough | 成 Whole | 精 Fine | 無瑕 Flawless |
|---|---|---|---|---|
| Seals | 0 | 1 | 2 | 3 |
| Purity | 8 | 12 | 16 | 20 |

`purity = sum - poison / 2`. Perfect is five flawless parts and no poison.

| Seal | Asks |
|---|---|
| 淨 Clean | Poison 10 or less at the start |
| 迎 Met | Answer three of five gold-rimmed strikes |
| 全 Unbroken | Lightning takes at most 30% of health in total |

So: prepared, brave, careful. Survival alone still wins the tier.

| Part | Fine | Flawless adds |
|---|---|---|
| Bone | Deflections deal 65 poise, not 55 | Every 20 s, one light blow does not interrupt you |
| Sinew | `shadow` +0.03 s | Ink Shadow gives 8 more intent |
| Skin | `hurt` ×0.96 | Guard leaks 10%, not 25% |
| Blood | `mend` +0.01 | Herbs take 0.45 s, not 0.7 |
| Grain | `cost` ×0.95 | Carried lightning keeps until used |

Rough has no penalty. Target for the whole set: 10%.

### Twenty storms: five answers, four twists

| Part | What comes | Answer to gold |
|---|---|---|
| Bone | 雷 Bolts at you | Deflect |
| Sinew | 杵 Rings, every 1.2 s | Dodge in the last 0.25 s |
| Skin | 風 Gusts that push | Stand still in the calm circle, 0.8 s |
| Blood | 火 Lines of fire, 3 s | Cut the ember before it flares |
| Grain | 雨 Hard rain everywhere | Hold guard 1.5 s, 20% of qi |

| Treasure | Twist |
|---|---|
| Paper | One form alone |
| Ink | Bolts join. An answer gives 10 qi, a miss takes 10 |
| Inkstone | A silent double strikes where you stood 2 s ago |
| Brush | A stroke of 永 is written across the ground. Safety is the blank |

Gates last 13 s, bolts take 24% of health. Realm storms stay as they are.

### Envy 天妒, 0 to 300

No timer. Playing well fills it.

| Act | Envy |
|---|---|
| Deflect / Ink Shadow / finisher | 1 / 1.5 / 3 |
| Kill, unhurt in this fight | 1 |
| Boss phase unhurt | 10 |
| Perfect pill / flawless gate | 15 / 20 |
| Being hurt | -2, never below a full fold |

Gains × `(0.25 + 0.75 × purity / 100)` × blood × sect × `clamp(1 + 2 × excess, 1, 1.5)`. `excess` is how far health × damage from birth, sect, way and pills stands above plain. At most 15 per fight. Foes a tier below give none. Estimate: 9 a minute at purity 100, 5 at 40.

**Each full 100 is one fold of cloud (疊), at most three.** It waits for ever.

| Folds | Seconds | Bolt | Breaks by itself, per worthy fight | Insight |
|---|---|---|---|---|
| 1 | 14 | 14% | 4% | 40 |
| 2 | 20 | 17% | 6% | 100 |
| 3 | 26 | 20% | 10% | 180 |

A boss gives 300 insight.

**Call 引雷.** With a cloud up, hold the Art button 0.6 s under open sky. A tap stays the great art. Allowed once per boss fight.

**Hide 韜光.** At a shrine. Envy falls to 30. Only the storm is lost.

**Uninvited 不請.** Rolled once, 3 s into a worthy fight: three foes or one elite, within three levels of you. Met is then free. It needs:

- open sky, firm ground, health above 60%
- no boss, trial, duel, brewing or kneeling foe
- no villager within 25 m, 30 s since arriving, 5 min since the last storm

**Warning, 4 s.** Birds stop, sleeves rise, a gong sounds. The first bolt lands 8 m away. Reach a roof, or get 20 m away, and the cloud goes back whole. A setting turns uninvited storms off.

**Lightning is a weapon.** Foes keep fighting. A bolt deals 60 damage and 60 poise to foes in its mark, or 35 and none to bosses. A deflected bolt jumps to a foe within 12 m for 45, and the next technique within 4 s deals 30% more.

**An envy storm cannot kill.** A fatal bolt leaves 1 health and ends it: "Heaven is satisfied." Envy goes to 0, no reward. Foes can still kill.

**Weathered**, per fold: -30 poison, -5 karma.

- Two seals raise the lowest worked part one grade. Flawless needs three.
- With nothing to raise, three seals give 1, 2 or 3 thunder marks 雷紋, by folds. A clean realm storm or repeated flawless gate gives 1. At most nine.
- At 3, 6 and 9 marks the blade carries one, two, three charges.
- **Nine marks, spent at a shrine, change your physique** (易胎). Parts stay.

### Fair on a phone

- At most four heavenly marks at once. A bolt waits if a foe's blow lands on that spot within 0.35 s.
- Warning 0.95 s, on touch 1.1. Each failure at a gate adds 0.1, up to 0.3, at no cost to the grade.
- The camera rises 20%. Marks differ by shape and sound, not only colour. Five dots count answers.
- Losing to a storm costs nothing. Today a failed gate can cost 15% of essence.

## 3. Take and give

| System | Body and Heaven reads | It reads from us |
|---|---|---|
| Karma, demon | Lightning ×`(1 + karma / 200)`. Above 50, one gate bolt breaks Unbroken | -5 karma per fold. The double wears the demon's face |
| Pills | Barrier softens the next gate 24, 40, 60%. A rough one leaves 16 poison and breaks Clean | -30 poison per fold |
| Physique | Jade: fine bone. Stone: lightning ×0.75, envy ×0.8. Flawless: starts at 100, but the first five gates write what was earned | Nine marks change it |
| Blood | Yin, sun, ink: envy ×1.15. Sun: fire ×0.5, rain ×1.5 | Deflected bolts let out 40 chill |
| Ways | Orthodox: Unbroken allows 40%. Unorthodox: bolts hurt foes 25% more. Demonic: storm insight ×`(1 + karma / 200)` | Flawless gates passed |
| Sects | White Sleeves: envy ×0.75. Beggars ×0.5, a true loss: storms are the prize | Purity and marks as entrance terms |
| Ladder | Gate, tier, rank | Insight, never might |

## 4. As the player sees it

**A minute.** Three snuffers. Two deflections. The gong. You stand between two of them, wait for the mark, step out. Both kneel.

**An hour.** Five gates, each asking for another button. Skin came out rough, because of a rough pill. A cloud hangs. You take it to the guardians and call it. Skin is whole.

**Twenty hours.** Two folds overhead, a boss ahead, seven marks. Call now, or carry it in as a weapon?

## 5. Over the 20 tiers

| Tier | Opens |
|---|---|
| 1 | Seals |
| 3 | Envy, one fold, call, hide |
| 4 | Uninvited storms. The first is certain and gentle |
| 6 | Ink twist, thunder marks |
| 8 | Second fold |
| 11 | Inkstone twist |
| 13 | Third fold |
| 16 | Brush twist |
| 20 | At the last rank heaven sends nothing. You write your name |

## 6. Stages

| Stage | Contents | Cost |
|---|---|---|
| 1 | Parts, seals, bolts and rings. One fold: call, hide, bolts that hurt foes | M |
| 2 | Uninvited storms, sky signs, wind, fire, rain | M |
| 3 | Folds, marks, charges, change of physique | S |
| 4 | Ink and inkstone twists | M |
| 5 | Brush twist, signature, gold lines on skin | M |

Code: new `body.ts` and `heaven.ts`, `stepTribulation` split into forms, one new strike shape (ring). Without a birth nothing changes. Old saves count passed parts as whole. Bots need a rule per answer.

## 7. Cut or changed

- **Storm timer, storms only in calm moments:** cut. They interrupt walking and never hit a foe.
- **Purity as health:** cut. Bolts take a share of health, so it never helped.
- **Bone pill:** should burn poison. Purity is earned.
- **Flawless birth, +10% to all:** cut. A perfect start to defend is enough.
- **Debuffs for strong stats:** now `excess`. Heaven looks harder, and takes no power away.
- **Random:** kept, but announced, refusable and worth more.

## 8. Weakest points

1. A storm in a crowded fight may be unreadable on a small screen. Test this first.
2. Weaker players see fewer clouds, and late gates are hours apart, so their parts mend slowly.
3. Five answers in 40 minutes is much to teach. Stillness and embers may feel foreign in a sword game.
