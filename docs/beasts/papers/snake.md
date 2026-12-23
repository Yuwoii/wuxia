> **Working paper, not the rules.** It still speaks of a painted world, which phish gave up on 2026-12-23. Written before the five starters were joined. Where it differs, [BEASTS.md](../../BEASTS.md) and [the tables](../../data/beasts/README.md) win: two forms of each starter were cut, the asks for marks and some conditions changed, the engine is now Unreal on PC. Useful for exact numbers of moves, crossings, cameras and sources.

# 蛇 Snake

*Starter paper, 2026-12-23. All numbers are first guesses at equal rank, worked out on paper. Nothing has been played.*

**In one line:** your body is the line you just drew. You spend it as reach, as rope and as armour, and each metre can be only one of these at a time.

**What I change in the frame**, openly:
- By `RANKING.realm` gates 1 to 4 open at ranks 0 to 20 and gates 5 to 8 at 34 to 57. So all eight fall in tiers 1 and 2, before stage III. The crossings therefore belong to the snake, and no form owns one. All three bosses are first met at stage I or II.
- "Marks of the last stretch" is a sliding window (the last 10, 30, 50, 50), so playing on always moves you towards another form.
- I first asked for two kinds of marks per form. In a simulation of players who ignore the book, half to four fifths then had no form open at the gate. Now each form asks for **one** kind, and 13 to 48% still have none. Hence **補筆, the brush makes up what is missing**: if no child is open at a gate, the child nearest in marks asks only for its deed.

## 1. The body

**Movement.** You steer the head. The body follows the exact path the head took, over roots, rails and itself. Run a curve round a post, look back, and it is written there: that is the ten-second pleasure. The belly leaves a wet wash on the ground that dries in 3 s.

| | Snake, stage I | Note |
|---|---|---|
| Walk, run | 4.6 / 8 | as the hero, so friends keep pace |
| Turn | head at once, no circle tighter than 0.7 | never a tank |
| Swift step | `SWIFT`, but gathers in 0.25 s along a wall, rail or root, 0.55 in the open | a snake needs something to push against |
| Jump | 8.4 | the front third flies and the rest is pulled after |
| Slip 滑 (dodge) | 0.42 s at 14.5, safe 0.3 for the **whole** body | about 6 m |
| Length 身長 | 6 (stages II to V: 7, 8, 10, 12) | reach and rope, never more damage |
| Health | 100 | |

**Where it can be hurt.** The head and the first 1.5 m take full damage, the rest 40%. One blow counts once, wherever it lands. Any part inside a danger mark **turns blank white** before the blow falls. In a fight the tail draws in to 3 m behind the head by itself, so nobody has to park it.

**Camera.** It hangs on a point 1.2 m above the ground, not on the low head, and stands 1 m further back than the hero's 5.4. While you wind it does **not** circle: it holds the line from you to the foe, and the head passes in front and behind. This one rule decides whether phones get seasick.

### Signature: 纏 Wind

**Hold strike.** The head runs round the nearest foe, post, bamboo or lamp that the stick points at. The first loop takes 0.45 s, each further one 0.6. A slim thing costs 2 m a loop. A stout one (guardian, seal bearer, bosses) costs 3 m. At least 1 m always stays free as neck.

With two loops on a bandit, 2 m are left to bite with. Loops are counted by looking at the foe, and there is no bar. On a foe:

- **One loop** slows it by 30%. Its arcs and lines pass over you. Its circles do not, and its friends can still hit you.
- **Two loops** hold a common foe's feet. A boss keeps walking and carries you.
- The grip lasts 3 s. A wound boss always answers with the heavy circle it already has. After that a boss or master is too slick to wind for 5 s.

| Button while wound | |
|---|---|
| Strike, tap | 緊 **Squeeze**: 14 damage, 24 poise, 0.35 s, wakes all ripe venom, spends one loop |
| Strike, hold | another loop |
| Stick | lean: a light foe is dragged at 2 m/s, a heavy one turned |
| Guard | swing behind it, so that it stands between you and the others |
| Jump | 拋 throw a foe under 75 poise, or vault off a heavier one |
| Slip | let go and be 6 m away |

**On a post or bamboo** the loops stay as long as you like. The rest of you hangs free as a striking arm with a reach of all unspent length, up to 4 m. On bamboo the stem bends and slings you with the numbers of `BAMBOO`. At stage I eaves stop you, so no roof is reached before its gate.

**On a friend** who answers with Interact: one loop, and you ride their shoulders. You take 40% of what hits them, and bite at 2.5 m while they walk and fight as usual. Either of you leaves with Jump.

### Venom that waits: 伏毒

Each bite leaves a drop (five at most), seen as a dark bead under the foe's skin. After 4 s it is ripe and turns vermilion. A ripe drop does nothing until the foe **exerts itself**, by starting a blow or being squeezed. Then it costs 4 damage and 3 poise. So waiting is an attack.

### Buttons at stage I

Current pad layout and existing phone buttons, nothing new.

| Pad | Phone | Snake |
|---|---|---|
| Left stick | left thumb | head, and lean while wound |
| X tap | Strike | 點點掃: bite 8, bite 8, tail 18 (reach 3.2, 3.2, then 4.2 almost all round), 1.34 s |
| X hold 0.24 s | hold Strike | Wind |
| A | Jump | jump; out of the pile, the spring |
| B | Slip | slip |
| LB | Guard | 盤 **Pile up**: blocks all round, cannot walk, same `GUARD` numbers. A strike out of the pile reaches 2 m further |
| Y | Interact | taste, read, greet |
| LT, RT, d-pad left | 1, 2, 3 | 吐 Spit (line 14 m, 12 damage, one ripe drop) · 鞭尾 Tail Lash (circle 4 m, 24, poise 60) · 圍 Ring (lie down in a circle; it closes after 1 s and takes a loop on every slim foe inside while length lasts). Costs and gates as the hero's 14, 24, 38 |
| L3 | Great art | 一筆草書 **One Cursive Stroke**: the body is written through every foe within 22 m and pulled tight. Worth `ART` |

On a phone the right thumb holds, lets go and taps; the left never has to draw a circle. The phone ticks once per loop.

**The sum.** The chain does 76 in 3 s, and 94 if every drop wakes, against the hero's 89. Two loops and two squeezes take 1.75 s and give 28 damage plus five ripe drops. That is less damage than biting, but 63 poise. So bite to load, wind to break, finish.

**Bad at:** archers in the open; a pack of three or more, because a loop on one is length missing against the rest; big circles; walking with guard up; anything with no waist (潑墨 blots and 墨滴 droplets cannot be wound).

## 2. The eight crossings

Reach, cost and speed are those of the human realms, so every gate stays shut and open where it was.

| | Answer | Feel |
|---|---|---|
| 1 Walk | 蛇行 | A line that writes itself |
| 2 Leaps, roofs | 踏己 **Step on yourself**: spring from the pile (13.6), then push off your own falling coils (12.4). Loops may now pass eaves | A whip cracked upwards |
| 3 Deep water | 浮筆 Swims with its head up, no time limit | Faster and quieter than land, one long V |
| 4 Over the peak | 遊霧 **Swim the mist**, 21 and 34 | The same wriggle, and nothing under it. Slow drum, no wings |
| 5 Lamp, 52 m | 熱 **Warmth**: the world goes grey, the lamp glows. The head strikes it at 85 m/s and the body is reeled in after | A bite, then being swallowed by your own speed |
| 6 Gap, 24 m | 蛻橋 **Skin bridge**: strike across, and crawl out of your skin. It hangs there 8 s, and friends walk on it | A small undressing, a large gift |
| 7 Snow, crack | 直 **The arrow**: body stiff, belly sled, steer by bending the tail. A flick jumps the crack | One ruled line down a white page |
| 8 Sketched stairs | 填 **Fill it in**: lie along the drawn line and be its wash for 13 s | A thing without outline lends its body to an outline without a thing |

## 3. The graph

```
I    虺
II   蝮 Viper        蟒 Python       草蛇 Grass Snake
III  異蛇 Yongzhou   鉤蛇 Hooktail   率然 Shuairan   騰蛇 Mistwinder   弓影 Bow-Shadow
IV   相柳 Nine Heads 巴蛇 Swallower  蛟 Flood        添足 Painted Feet 家蛇 House Snake
V    龍 Dragon       燭陰 Torch-Shade                灰線 Ash Line
```

36 ways through: 10 end in the dragon, 15 in Torch-Shade, 11 in Ash Line. Deeds count whenever they were done, in any skin. **Trait** is what a child may carry in its one slot, chosen among the forms on its way. A trait of stage V can be put on any old skin, and that is the reason to go back. A form's length is that of its stage unless noted.

### Stage I

**`hui` 虺 Hatchling.** Finger-thin, head too big. **Rule:** all of section 1. **Trait** 細 Slight: the first loop takes 0.3 s. **Price:** 6 m is one good idea at a time. **From:** birth. SOURCED: 《述異記》 *Shuyi Ji*, 水虺五百年化為蛟. *The book gives it five hundred years. Nobody has told it.*

### Stage II: 10 marks

**`viper` 蝮 Viper**, from 虺. Short, thick, arrow head, tail like a full stop. **Rule:** a strike out of the pile lays three drops, already ripe: you fence from a crouch. **Trait** 早熟 Early: the first bite on a fresh foe is ripe at once. **Price:** 2 m shorter. **Condition:** Fang 3; three foes fall to venom while you are over 5 m away. SOURCED: 《爾雅》 *Erya* measures the 蝮虺 as three inches broad. *It bites once and then has all day.*

**`python` 蟒 Python**, from 虺. A drainpipe with patience. **Rule:** struggle tightens. A wound foe that starts a blow gains a loop for free, up to three, even if you have no length left. **Trait** 越掙越緊 Struggle: such a foe loses 15 poise. **Price:** no venom, and a slip of 4.2 m. **Condition:** Hide 3; stay wound on a stone guardian through one of its sweeps. SOURCED: 《爾雅》, 蟒，王蛇. *It has never won a fight. It has only been there when others lost.*

**`grass` 草蛇 Grass Snake**, from 虺. An ordinary snake. **Rule:** still for 0.5 s in grass, reeds or shadow, you are unseen beyond 3 m, even in mid-fight. The first strike from there takes a loop by itself. **Trait** 入草 Into the Grass: hidden from anyone beyond 6 m. **Price:** no venom. **Condition:** no marks; take one foe that never saw you. OURS, after the saying 打草驚蛇. *Beat the grass and it is startled. Do not, and you are.*

### Stage III: 30 marks

**`yong` 異蛇 The Yongzhou Snake**, from 蝮. Black, with white bands like gaps in a brushstroke. **Rule:** the poison is in the skin. Whoever hits you, or is wound by you, takes drops; your trail withers, and gives one to each foe that crosses it. **Trait** 白章 White Bands: a blow thrown back leaves a ripe drop. **Price:** herbs wither too, and heal 0.25 instead of 0.4. **Condition:** Breath 7; read the stone of the House of Yong. SOURCED: Liu Zongyuan 《捕蛇者說》, 黑質而白章，觸草木盡死. *It was worth a year's tax. It has not forgiven the tax.*

**`hook` 鉤蛇 Hooktail**, from 蝮, 蟒. The tail ends in a fork like an anchor. **Rule:** the tail stroke becomes a hook of 7 m. It fetches light foes, and pulls you to heavy ones (never upwards). A foe dragged into deep water kneels. **Trait** 倒鉤 Barb: whoever you let go of is pulled 3 m along. **Price:** a miss sticks for 0.9 s, and you hang on posts by one loop only. **Condition:** Fang 7; throw a foe into deep water. SOURCED: 《水經注》 *Commentary on the Water Classic*, book 36, 尾末有岐. *It fishes. We are on the bank.*

**`shuairan` 率然 Shuairan**, from 蟒, 草蛇. Both ends raised, a drawn U. **Rule:** two ends. A slip with the stick at rest is 掉頭, **turn about**: you are now the other end, wherever it lies. When one end throws back a blow, the other bites (10). **Trait** 尾至 The Tail Arrives: a blow thrown back brings a tail stroke of 8. **Price:** two necks take full damage, and it is 1 m shorter. **Condition:** Hide 7; throw back blows of two different foes within 3 s. SOURCED: 《孫子兵法》 *Sunzi*, chapter 11, 擊其首則尾至. *A general wanted an army like this. The snake was not asked.*

**`teng` 騰蛇 Mistwinder**, from 草蛇. Ribbon-flat, always half off the ground. **Rule:** a spring leaves a ring of mist that stands for 4 s and is a **post in the air**: wind it, hang, strike down, sling off. **Trait** 餘霧 Last of the Mist: five air strikes instead of three. **Price:** after three rings the mist is gone, with no spring for 4 s. **Condition:** Roam 7; five bamboos in a row without touching the earth. SOURCED: 《韓非子・難勢》 *Han Feizi*, 騰蛇遊霧. *The same page says what it is when the mist clears: an earthworm.*

**`cup` 弓影 Bow-Shadow**, from 蝮, 草蛇. No thickness: a shadow with a bow's bend. **Rule:** Guard leaves a painted snake where you lie and moves you 2 m aside, unseen for 1 s. Whoever strikes it falls ill of what it believes: three ripe drops. **Trait** 疑 Doubt: each foe's first blow in a fight goes where you were a second ago. **Price:** no guard at all. A shadow stops nothing. **Condition:** Shadow 7; beat an archer whose arrows never touched you. SOURCED: 《風俗通義・怪神》 *Fengsu Tongyi*, a crossbow on the wall reflected in a cup. *The only venom that works by being looked at.*

### Stage IV: 50 marks

**`xiang` 相柳 Nine Heads**, from 異蛇, 率然. A fan of nine necks from one coil. **Rule:** the length is shared out. One press bites up to three foes, and Hold winds up to four, one neck each. Press again and all squeeze. **Trait** 餘首 Spare Head: every second bite also nips the next foe within 3 m for half. **Price:** never two loops on one foe, and reach 2.6. Weak in a duel. **Condition:** Breath 12; venom in four foes at once. SOURCED: 《山海經・海外北經》, 九首，以食于九山. There the heads are human; ours are not. *Nine opinions about dinner.*

**`ba` 巴蛇 Swallower**, from 鉤蛇, 率然. Jaw like a gate, and a bulge that travels. **Rule:** a Last Stroke on a common foe swallows it for 12 s. Spit then throws its bones, in its own manner: archer a volley, wolf a pounce, guardian a boulder. **Trait** 存骨 Kept Bones: a Last Stroke returns 8% health. **Price:** while full, 25% slower and no spring. **Condition:** Fang 12; Last Stroke on a seal bearer. SOURCED: 《山海經・海內南經》, 巴蛇食象，三歲而出其骨. Afterwards the swallowed climb out, wet and offended: this game spares. *The elephant took three years. Bandits are smaller.*

**`jiao` 蛟 Flood**, from 鉤蛇, 騰蛇. One stub of horn, four stubs of leg, mane of water. **Rule:** touching water or ink gives a sheath of 4 m of water for 20 s, real length to wind with. Each blow washes 2 m away **instead of** hurting. Tail Lash leaves a puddle to drink from. **Trait** 帶水 Dripping: after touching water, the next blow is taken by water. **Price:** dry, it is 3 m shorter than its stage. **Condition:** Roam 12; 走蛟, ride the gorge from the western landing to the last rock under both bridges without leaving the river. SOURCED: 《述異記》; 走蛟 is folk belief. *Bridges hang a sword underneath for this. It ducks.*

**`feet` 添足 Painted Feet**, from 騰蛇, 弓影. A fine snake with four bad feet in somebody else's hand. **Rule:** it can **walk while wound**, at full speed, with the foe in its arms, up walls too. **Trait** 一舉 One Thing Too Many: a fourth stroke, a kick of 10, after which Slip is free at once. **Price:** the feet are in the way. A loop takes 0.8 s, and there is no hiding. **Condition:** at least 5 of **every** kind, being superfluous; drink the cup at the Wild Ferry inn. SOURCED: 《戰國策・齊策二》 *Strategies of the Warring States*, 蛇固無足，子安能為之足. *He lost the wine. The feet turned out well.*

**`house` 家蛇 House Snake**, from 異蛇, 弓影, 率然. Plain, plump, dusty. It looks like nothing. **Rule:** Ring becomes a **threshold**, 2.5 m across the middle, for 8 s. Blows from outside land on your body at 40%, missiles stop, foes who step over lose 20 poise, and a herb eaten inside heals everyone. **Trait** 門檻 Doorsill: your pile stops missiles for whoever is behind it. **Price:** outside its ring its bites do 15% less. **Condition:** Hide 12; eat a Double Ninth cake at the gorge's cake stall. SOURCED: folk belief of Jiangnan. A house snake is not killed, grain it lay on does not run out, and in Yixing its birthday is the Double Ninth. *The family feeds it and mentions it to no one.*

### Stage V: 50 marks

**`long` 龍 Dragon**, from 蛟, 添足, 巴蛇. Antlers, whiskers, never touches the ground. Its eyes are empty circles: nobody has dotted them. **Rule:** it fights in flight. Hold strike is a pass of 12 m through everything on the way (16 each), and eight seconds into any fight it rains. **Trait** 雲從 Clouds Follow: hold Jump to fall slowly. **Price:** **it can no longer wind.** And 逆鱗: for 0.8 s after each pass the reversed scale at its throat shows, and a hit there counts half as much again. **Condition:** Roam 12; swim the gorge upstream and leap from the water at the western end. SOURCED: 《述異記》; 《韓非子・說難》, 喉下有逆鱗. *Everyone congratulates it. It misses holding things.*

**`zhu` 燭陰 Torch-Shade**, from 相柳, 巴蛇, 蛟, 家蛇. Red, vast, one lidded eye each side of a calm face. **Rule:** Guard shuts its eyes and it is **night**: foes see 0.4 as far, and drops ripen in 1 s. Opening them is **day**: every ripe drop on the field wakes at once. Spit is a breath of winter that slows. **Trait** 一瞑 One Blink: a slip in the last moment brings 2 s of night. **Price:** 不飲不食, no herbs, ever. Each drop woken by day gives back 0.5% health, up to 12% in 10 s. **Condition:** Breath 12; beat the Last Lamplighter in a repainting without a herb. SOURCED: 《山海經・海外北經》, 視為晝，瞑為夜. *It does not eat, drink or rest. It would like to be asked about it.*

**`ash` 灰線 Ash Line**, from 家蛇, 添足, 相柳. The hatchling again, one shade paler. **Rule:** everywhere your body has been in the last 10 s, a line of ash stays, hardly to be seen. Hold strike with no foe within 3.5 m and **pull**: the line goes taut, and each foe it crosses is dragged to it for 16 damage and 30 poise, three crossings at most. The fight you have been writing becomes one stroke. **Trait** 伏線 Foreshadowing: your last slip leaves a tripping line. **Price:** 6 m and one loop, for good. **Condition:** Shadow 12; go back to where you hatched, and lie down. SOURCED: 草蛇灰線, "a grass snake, a line of ash", Jin Shengtan's term for a thread hidden through a whole book. *Fifteen tiers, and the ferryman still says: mind the little snake.*

**Is the dragon the best end?** By design it is the strongest against crowds on open ground, and the poorest at breaking one big foe, because it gave up the squeeze. Ash Line is the opposite of a promotion and has the highest ceiling. It can be reached from 添足 because a snake with feet is halfway a dragon: the man who lost his wine was only early.

## 4. Three moments, and five fights

1. **The skin bridge 蛻橋.** A friend stands at a chasm. The snake strikes across 24 m, crawls out of its own face, and turns to look. The skin sways, pale and scaled. The friend tests it with a foot, then runs. It tears behind them.
2. **The pull.** Ash Line, six foes, twelve seconds of flight and near misses, no bite landed. It stops. The camera rises. The whole tangle stands on the ground as one grey cursive character. Tug. Black, and six men sit down.
3. **The Copyist copies the feet.** He meets 添足. He copies perfectly, so his ink snake has the four bad feet too. He looks at them. It is the first ugly thing he has ever drawn. (Rematch only: a line and a pose, no new attack.)

| Foe | In this body |
|---|---|
| 石敢當 Stone guardian | The teacher. Its sweep passes over you while you are wound. Its slam does not. Squeeze, squeeze, let go at the stamp. |
| Three bandits and an archer | The problem. Drag one between you and the bow (Guard), throw him at the second, bite the third |
| 素塵 Abbot, rank 18, stage I, 6 m | One loop leaves 3 m of neck. Bite between his sweeps, ride the thrust, wind, squeeze once, leave before the slam. Shades are slim: throw them at him |
| 宋晚 Lamplighter, stage II | Her light shrinks, and a long body has to fit into it. In phase three you fight piled up at her feet, which is where she needs somebody |
| 莫臨 Copyist, stage II | He uses your own bite, bite, tail (his windups unchanged). His last stroke, 44 m long, is the only line on the field longer than you. Lie along it, not across it |

## 5. Self-criticism

**Weakest three.** 家蛇 is a gift to friends and dull alone. If tests agree, its ring should move with it once. 蛟 depends on where the water is: the puddle is a patch, and on the abbot's dry peak it is a worse python. 相柳 has the best silhouette and the worst phone screen. Nine necks over four foes hide the danger marks, so perhaps only three may ever be drawn in front.

**Likely must-pick.** 率然. A blink over its own length on a neutral slip, plus free counters, is good everywhere. First cure: a turn about costs a double wait. Among the traits it is 早熟 Early, since it speeds the core loop of every venomous form.

**Conditions.** Nobody would guess the cup, the cake or lying down where you hatched: all three live only because the book of forms says so plainly. The five bamboos may be the chore, with a fall on the fourth. Three would do. Painted Feet will be reached by counting. Four of the deeds need things the regions may not have yet: a cup, a cake to eat, a current in the river, foes near deep water.

**Bigger doubts.**
- **The signature may be too good or too safe.** Being immune to arcs while wound is what makes it fun and what may break bosses. The dials are the grip of 3 s and the slick time of 5 s.
- **Two holds.** Pile (Guard) and Wind (Strike) are both coils. If testers mix them up, the pile must look quite different: tight, low, head in the middle.
- **Night and hiding with friends.** Foes that lose the snake turn on the friend. Hiding should drop them for a second, not redirect them.
- **A hose.** The body can be procedural, and co-op only needs the head's path. The head, jaw and squeeze still need a real animator.

**Build first:** head and following body, chain, slip, wind and squeeze on one bandit, one bamboo and one guardian, on a real phone. If that is not fun in ten seconds, no form will save it.

## Sources

Read on Chinese Wikisource on 2026-12-23: 《述異記》, 《山海經》 (海內南經, 海外北經), 《孫子兵法》, 《爾雅》, 《捕蛇者說》, 《韓非子》 (難勢, 說難), 《戰國策》 (齊二), 《風俗通義》 9, 《水經注》 36. From secondary sources only: the house snake, its birthday, and 走蛟 with the swords under bridges. The term 草蛇灰線 is certainly Jin Shengtan's, but I could not open his text, so it is described and not quoted. All dry lines in italics are OURS.
