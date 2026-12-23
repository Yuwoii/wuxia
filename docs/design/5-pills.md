# Pills 煉丹

## 1. The idea
The feeling: one more turn, or open the lid? At each rest you decide whether to carry a pill, which bends one rule until the next. About once an hour you cook by hand, for 30 seconds.

## 2. The rules

### The furnace 九轉
A pill is cooked in up to nine turns 轉. **Hold anywhere to feed the fire, let go to starve it.** Each turn asks for one fire:

| Fire | Heat | Wander, rad/s | Steam |
|---|---|---|---|
| 文 Civil | 0.36 | ±0.05, 3.2 | curls |
| 武 Martial | 0.76 | ±0.04, 6.4 | a straight column |
| 沐 Bathing | 0.14 | none | none |

| Set | Turns | Seconds each | Not judged at first | Half the band | Opened after it |
|---|---|---|---|---|---|
| 1 | 3 | 4.2 | 2.0 | 0.14 | Rough 下品 |
| 2 | 2 | 3.9 | 1.6 | 0.12 | Fair 中品 |
| 3 | 2 | 3.6 | 1.2 | 0.087 | Fine 上品 |
| 4 | 2 | 3.3 | 0.65 | 0.059 | Perfect 圓滿 |

- After each set the fire rests, untimed. Two large buttons: **Open 開爐** or **On 再轉**.
- The pot starts whole, at 100. Outside the band it loses `24 × min(2, 0.6 + off / half)` a second. A clean turn mends 6. Cracks show and carry over.
- Broken: one grade below the last rest. In set 1 it is slag 藥渣, and the rare ingredient comes back.
- Each broken pot adds 8 wholeness to that recipe, up to 40, until a new best grade.
- `v += ((fed ? up : -down) - 2v)dt; h += v·dt`, from 0.1. The mark moves over 0.5 s. Each set starts at rest on the last mark.

**What a master can do.** Every recipe is a fixed row of nine signs, its *score* 火候. Finished turns are written down. A master knows 沐 follows 武, and lets the fire fall *before* the steam says so.

`tools/pills-sim.mjs`, 2,100 pots each, tea fire:

| Hands | Slag | Rough | Fair | Fine | Perfect |
|---|---|---|---|---|---|
| Beginner | 4% | 37 | 56 | 3 | 0 |
| Average | 0 | 4 | 37 | 59 | 0 |
| Average, knows the score | 0 | 0 | 34 | 4 | 62 |
| Skilled, does not | 0 | 1 | 89 | 9 | 2 |
| Skilled, knows it | 0 | 0 | 26 | 0 | 74 |

Blind holding or tapping gives slag. Modelled hands, not people.

### Ingredients
One **sovereign** 君 decides the pill and its score. Two **ministers** 臣 decide the fire. Add two herbs. Every pairing works, so recipes are found by trying.

| Minister, with herbs of | up / down | Fire |
|---|---|---|
| 春茶 Spring tea, valley | 1.0 / 0.8 | even |
| 燈煤 Lamp soot, gorge | 1.15 / 0.68 | hot, slow to cool. Hardest |
| 寒梅 Winter plum, inkstone | 0.88 / 0.95 | cold, easiest |

Soot is warm, plum cold. Against your blood (soot for cold yin, plum for red sun): poison −4. With it: poison +8, but it lasts two outings.

Sovereigns come from a **Last Stroke** landed on that foe: always, but one per kind between rests. Pocket: three of each, six ministers.

### Six pills and one
**One pill at a time**, taken at a shrine. It ends at the next rest after an *outing*: 8 worthy foes (at most a tier below), or a boss. Death does not end it. Barrier waits for its gate. Grade never changes strength, only poison. Perfect adds a line.

| Pill, score | Sovereign | Light | Shadow | Perfect adds |
|---|---|---|---|---|
| 龜息丹 Turtle breath 文武文武沐文武沐文 | Wolf's gall 墨膽 | Foes see 0.4 as far. First cut on the unaware brings it to its knees | Qi does not return by itself | Hidden again after 6 s of peace |
| 淬骨丹 Bone 文文武沐文武武沐文 | Marrow 石髓: guardian, seal bearer | A deflection burns 4 poison, up to 48 | Herbs do not heal | Next storm asks one seal fewer |
| 破障丹 Barrier 武文武沐武武文沐武 | Struck wood 雷擊木: any gate or storm | Next gate: lightning ×0.6 | The Met seal cannot be earned | It can |
| 懸鋒丹 Raised brush 武沐文武文沐武文武 | Moth dust 蛾粉 | Ink Shadow has no wait and lasts 0.6 s longer | You cannot guard | The flash goes on to a second foe |
| 問心丹 Ask the heart 文沐文文武沐文武沐 | Burnt wick 殘芯: husk, snuffer | You read *why* a foe kneels. Next storm counts 15 less karma | New debts double | Demon has one reading fewer |
| 燃血丹 Burning blood 武武文武沐武文沐武 | Thick ink 濃墨: blot | Techniques cost health, 0.4% per qi, never the last 5%. A kill returns 5% | Herbs heal half | Last Stroke repays the last technique |
| 洗髓丹 Marrow washing 文武沐文武沐文武沐 | One each from valley, gorge, inkstone | Opens the change of birth | Poison | None |

Marrow washing needs Fair and six herbs. **If it breaks, the sovereigns return.**

### Poison 藥毒, 0 to 100
Rough 24, Fair 16, Fine 8, Perfect 0. An outing without a pill clears 12. A weathered fold clears 30. So rough pills can be carried one outing in three, fair three in seven, fine three in five.

| Poison | What it does |
|---|---|
| 0 to 10 | Clean seal possible |
| always | Purity −poison/2, so **heaven notices you less** |
| 50 up | 毒血 Bitter blood: whoever wounds you loses 6% health over 6 s (bosses 1%). Blood gauges ×0.75, herbs heal half |
| 100 | Refuses pills |

### When heaven strikes the pill 丹劫
A perfect pill rises from the furnace, and lightning wants *it*. Six bolts, two more per fold of cloud, 1.05 to 0.62 s apart, up to 4 m from the furnace, warning 0.95 s. **For once you run into the marks.** Deflected: nothing. Plain guard: 4% health. Body: 14%. It cannot kill.

Two bolts missed: the pill is Fine. All deflected: one struck wood. Kept: envy +15.

### Mastered
Sister Lan cooks any pill at your best hand-made grade, up to Fine. At once, for the ingredients and 4 silver. Perfect is always yours to make. Estimate: 30 to 40 pots by hand in 30 hours.

## 3. What it takes and gives

| System | Pills read | It reads |
|---|---|---|
| Birth | Plain blood: half poison. Flawless: double. Yin and sun: the minister's nature | Marrow pill. Gauges ×0.75 from 50 |
| Body, heaven | −30 per fold. Folds add bolts to 丹劫 | Clean, Met, purity, ×0.6, envy +15 |
| Karma | Killing a kneeler: living ink, below | Reasons shown, −15, one reading fewer. Perfect: Heaven's debt +2 |
| Sects | Yong's copybook shows five signs of every score. Sleeves sell a sovereign, 12 silver, one per rest. Borrowed members who kill a kneeler get 生墨 living ink: any sovereign except for marrow washing, never above Fine, karma +4 at cooking. Beggars: no silver, so Lan never cooks | A perfect pill pays 40 silver of a bribe. A borrowed attack: poison +1 |
| Ladder, region | Tier, foe's rank, herb places | `Bonus.cost`, sight, `shadowWait`. **No insight pill, no might** |

## 4. As the player sees it
**A minute.** Two turns to go, three cracks. The steam is straight, but 沐 comes next. You let go early, and the heat falls into the band as the steam stops.

**An hour.** Turtle breath in the bamboo: one bandit knelt before he saw you. The gate is close, and 24 poison costs you the Clean seal. Two outings without a pill, or a bone pill and deflect it out?

**Twenty hours.** Lan cooks the ordinary ones. You cook one, for the perfect line. Lightning falls beside her house. She asks about the roof.

## 5. Over the 20 tiers

| Tier | Opens |
|---|---|
| 2 | Lan's furnace, sets 1 and 2, turtle breath, bone. Lan cooks |
| 3 | Barrier, brush, heart (gorge) |
| 4 | Set 3, burning blood (inkstone) |
| 6 | Marrow washing |
| 7 | Set 4, 丹劫 |
| 8 | 手爐 Hand furnace: cook at any shrine |
| 12 | 合丹 Two in one: two sovereigns, scores alternate by set, both lights, shadows and poisons |
| 16 | 內丹 Inner pill: turtle, brush or blood, once made Perfect, lives in you without poison, shadow included. Swap at any shrine |
| 20 | Your own seal on the pill |

## 6. Stages

| Stage | Contents | Cost |
|---|---|---|
| 1 | Furnace, sets 1 to 3, scores, two pills, poison, Lan cooks | M |
| 2 | Other four pills, ministers, marrow washing | S, sight and guard M |
| 3 | Set 4, 丹劫, hand furnace | M |
| 4 | Two in one, inner pill | S |

## 7. Cut or changed
- **One wandering band for 18 s:** nothing to learn or dare. Average hands got Perfect 31% of the time at once.
- **Grade as strength (0.6 to 1.5):** a tax on weaker hands.
- **Pills that raise purity or wash karma:** those must be earned.
- **Silver in recipes:** cut, so Beggars can cook.
- **Insight and healing pills:** would become a duty.

## 8. Weakest points
1. A known score may make Perfect routine: 74% in the model. 丹劫 and two-in-one must keep it tense.
2. Carrying no pill may be best, as poison spoils the Clean seal.
3. Pill strength is unmeasured. Burning blood with red sun may break the 25% limit.
