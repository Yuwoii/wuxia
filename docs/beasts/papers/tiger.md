> **Working paper, not the rules.** It still speaks of a painted world, which phish gave up on 2026-12-23. Written before the five starters were joined. Where it differs, [BEASTS.md](../../BEASTS.md) and [the tables](../../data/beasts/README.md) win: two forms of each starter were cut, the asks for marks and some conditions changed, the engine is now Unreal on PC. Useful for exact numbers of moves, crossings, cameras and sources.

# TIGER 虎

*Starter paper, 2026-12-23. Units as in `src/sim/tuning.ts`: metres, seconds, damage at equal rank. Every number is a first guess on paper; nothing here has been played.*

**In one line:** a tiger is not strong. It is *patient*, and then for half a second it is strong. The player learns to read where a foe is looking, and to live where it is not.

## 0. The hard problem: stealth against a boss who is awake

The answer is already in the code. In `enemies.ts` a foe turns after its target only during the first 65% of a windup. After that its body stays fixed until it has recovered. **So a foe that strikes is blind everywhere but ahead of it.** I added up that time from the ENEMIES table (last 35% of the windup, plus recovery, against the whole cycle with its rest):

| | Blind per attack | Whole cycle | Share of the fight |
|---|---|---|---|
| Bandit / wolf | 0.93 / 0.93 | 2.55 / 2.65 | 36 / 35% |
| Guardian / seal bearer | 1.29 / 1.32 | 3.03 / 2.97 | 43 / 45% |
| Pale Abbot | 0.96 | 2.20 | 44% |
| Last Lamplighter | 1.10 | 2.34 | 47% |
| Copyist | 1.43 | 2.94 | 49% |

A boss is blind for almost half of its own fight, and the more it attacks, the blinder it is. For a human that time is an opening. For a tiger it is *grass*. Stealth stops being a state before the fight and becomes a rhythm inside it.

So the rule is one sentence: **what is not looking at you cannot see you, however awake it is.**

## 1. The body

**The first ten seconds.** A cub with paws two sizes too large. It runs faster than a man and cannot stop: it brakes in a skid, hind end first, and leaves four long scratches in the ink. Press guard, and the world changes. The camera drops from 1.6 m to 0.7 m, grass blades cross the lens, colour drains from everything but the living, and from each foe a pale fan of wash spreads over the ground: what it sees. Outside the fan, one horizontal stroke appears on your brow. Then a second. Then a third. Let go with the strike button, and the vertical stroke goes through all three: **王**.

| | Human | Tiger, stage I |
|---|---|---|
| Walk / run | 4.6 / 8 | 4.4 / 9.2, top speed after 0.5 s |
| Turning at a run | at once | 2.8 rad/s; a full stop needs 2.5 m |
| Low | none | 3.6, silent, turns at once |
| Jump | 8.4 (1.4 m) | 9.6 (1.8 m), and it pulls itself up 0.8 m more by the claws |
| Dodge | 0.42 s, safe 0.30 | 0.36 s, safe 0.20, *and it ends low* |
| Health / breath | 100 / 40 | 100 / 40 |

**Buttons.** A tiger has three moves: 一撲，一掀，一剪, a pounce, a heave, a shear of the tail (《水滸傳》 ch. 23, SOURCED). That is the whole kit.

| Button | Stage I |
|---|---|
| Strike, tap | Left paw, right paw, **剪** tail: 8 + 8 + 18 in 1.6 s. The tail goes all the way round, 3.4 m. 21 a second, against the human 30 |
| Strike while low (or hold 0.24 s, release) | **撲 The pounce.** See below |
| Guard, hold | **伏 Low.** It stops no blow |
| Guard, pressed as a blow lands (0.20 s, the same rules against tapping as a human guard) | **掀 The heave.** Hips up: the blow is thrown back, 45 balance, one stroke on the brow |
| Technique 1, 16 breath | **嘯 The roar**, 12 m. Every foe turns to you, and whoever is ready to strike does so within 0.6 s. It *asks* for the attack that blinds them |
| Technique 2, 24 breath, from 踏雲's rank | **盤 Stand over.** The next foe pinned is held 1.2 s longer. A boss in recovery is held 0.4 s, once per 10 s |
| Technique 3 | Belongs to the form |
| Great art | **風從虎 Wind Follows the Tiger.** For 5 s a wind lays every gaze flat to the ground. The brow is full, and refills twice: pounce, pounce, pounce |
| Interact | As a human. On a tree, post, wall or rock: scratch it |

### The signature: 王, three strokes and the one through them

- A stroke is drawn for every **0.6 s spent low, within 12 m of a foe that is awake and not looking at you**. An unaware foe counts too. A gaze is a fan of 120°.
- A drawn stroke stays. A half-drawn one fades when the foe looks at you again. A blow that lands on you costs one stroke.
- The pounce spends all of them. It reaches 6 m, plus 2 m per stroke, is in the air for 0.45 s, and is steered by at most 15°.

| Strokes | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Damage | 12 | 24 | 42 | **78** |
| Balance | 10 | 25 | 45 | 80 |
| What it brings down | nothing | a wolf | a bandit | any common foe of the valley but the guardian |

- **Hit:** up to 40 balance the foe goes under your paws, pinned for 1 s. Anything larger you *hang on*, for 1.2 s at most: bite (3 × 8), or jump to kick off.
- **Miss:** 0.7 s on your chin. After three misses in a row, strokes come at half speed for 6 s. So says the same book.

**Sums.** If a player catches three quarters of the blind time, a full brow takes 5.5 s against the Abbot and about 5 s against the other two. That is 14 damage a second from pounces, and about 6 from claws in the pauses: 20. So does a human who strikes two thirds of the time. Bots must check it.

**With friends.** A foe that looks at your friend is not looking at you, so a friend is the best grass there is. Strokes gained this way come at half speed, or the tiger would be everybody's must-have second player. A fox walking in front of a tiger (狐假虎威) should do something; the fox's designer and I should agree what.

**Bad at:** staying in a fight (lowest steady damage); hurrying; anything that shoots from many sides (six eyes leave no gap); small swift things; stopping before an edge; and it has **no way to stand and take a blow**.

**On a phone** the fans are drawn only while low, only within 20 m, at most five. From behind the brow cannot be seen, so the strokes repeat as bars between the shoulders, each with its own drum note.

## 2. The eight crossings

| | The tiger's way | Feel |
|---|---|---|
| 1 | **爪 Paws.** Walks, skids, scrambles up low walls | A kitten on a polished floor |
| 2 | **縱 The bound.** From a crouch to the eaves; the claws catch, and the hind legs kick it over | One heave, tiles rattle |
| 3 | **泅 Swimming.** Tigers like water. Head and tail above, 5.4 m/s, no time limit. Shaking dry throws a ring of ink | Calm. The first time it is graceful |
| 4 | **風從虎 Up the wind.** Does not fly: it gallops on gusts, each bound a tread of cloud, 21 m/s, and sinks if it stops running | A staircase that is only there while you run |
| 5 | **一目放光 The lit eye.** By night one eye of a tiger throws light and the other looks (《酉陽雜俎》, SOURCED). It lights one eye, the gleam touches the lamp, and it leaps along it, 52 m | One blink, one pounce |
| 6 | **卸紋 Lending the stripes.** Six stripes slide off the hide and lie across the gap as planks, 24 m. Friends may cross. They climb back on behind the last paw | A bare yellow cat walks on its own pattern |
| 7 | **騶吾步 The Zouwu's pace.** After the beast like a tiger, its tail longer than its body, that goes a thousand li in a day (《山海經・海內北經》, SOURCED). Full gallop on snow, tail as rudder, cracks taken in stride | The skid of the first minute, finally on purpose |
| 8 | **梅花印 Plum-blossom prints.** It treads on the bare outline and each print fills the step with ink | Up the unpainted stairs, leaving flowers |

## 3. The graph

```
I    於菟
II   彪                貙                大蟲
III  倀將軍   嘯風   類狗   虞吏   趙城虎
IV   窮奇   檮杌   陸吾   酋耳   白額
V    沒骨虎           山君           開明獸
```

| Child | Parents | Child | Parents |
|---|---|---|---|
| 倀將軍 | 彪, 貙 | 陸吾 | 倀將軍, 虞吏 |
| 嘯風 | 彪, 大蟲 | 酋耳 | 虞吏, 趙城虎 |
| 類狗 | 彪, 貙 | 白額 | 趙城虎, 類狗 |
| 虞吏 | 貙, 大蟲 | 沒骨虎 | 窮奇, 檮杌, 白額 |
| 趙城虎 | 大蟲, 彪 | 山君 | 檮杌, 陸吾, 酋耳, 白額 |
| 窮奇 | 倀將軍, 嘯風 | 開明獸 | 窮奇, 陸吾, 酋耳 |
| 檮杌 | 嘯風, 類狗 | | |

Marks are counted in the last stretch only: 10 for stage II, 30 for III, 50 for IV, 50 for V. "Trait" is what a child may inherit. "Strokes" are those on the brow.

### Stage I

**cub · 於菟 Wutu** — all paws and head, tail straight up.
*Rule:* the signature. *Trait* **奶膘 Puppy fat:** the first missed pounce of a fight costs no strokes. *Price:* skids. SOURCED (《左傳》, Duke Xuan 4: Chu's word for a tiger).
*Lore:* Chu named a chief minister after the tiger that suckled him. Nobody asked how the tiger found the time.

### Stage II

**third · 彪 Biao, the Third Cub** — lean, high shoulders, half an ear gone.
*Rule:* **a pounce that kills frees the paws at once and leaves one stroke**, so it leaps from fall to fall. *Trait* **搶食 First at the bowl:** a pounce on an unhurt foe counts one stroke more. *Price:* half spirit after two misses, not three.
*Condition:* 5 Fang; bring down three ink wolves in the valley without resting. SOURCED (《癸辛雜識》, sequel).
*Lore:* Of three cubs one is a biao, and eats the others. The mother takes it over the river first, last, and on every trip between.

**chu · 貙 Chu** — small, long, flat as a dropped scarf; lies along branches.
*Rule:* **height and stillness.** Still for 0.8 s in grass, bamboo or shadow, it is hidden even from a foe that faces it. It clings to a stem, post or wall for 4 s, and a pounce that falls 3 m counts one stroke more. *Trait* **懸 Hang:** the cling, 2 s. *Price:* a sprint wipes one stroke a second.
*Condition:* 4 Shadow; pounce from a stem in the bamboo by the Bamboo Shrine. SOURCED (《搜神記》 12).
*Lore:* Its kin pass for people. Look at the feet: no heels. A hunter found one sitting in his tiger trap, in an official's red headcloth. It had its summons along.

**bug · 大蟲 the Big Bug** — a tiger. Square, thick neck, tail like an iron bar.
*Rule:* **一撲一掀一剪.** Pounce, heave and tail within 4 s of each other: each uses all the strokes and spends only one. The same move twice spends all. *Trait* **剪 Shear:** the tail may spend one stroke for 25 more balance. *Price:* half spirit lasts 10 s, not 6.
*Condition:* any ten marks; walk through the paifang of Ferry Village. Always open. SOURCED (《水滸傳》).
*Lore:* "Big Bug" is what people say when they would rather not say it. It thinks the word means "sir".

### Stage III

**general · 倀將軍 the Ghosts' General** — upright neck, a ruff like a collar; ahead of it up to three thin figures, one with a lantern.
*Rule:* **為虎作倀.** A common human foe that dies pinned under you gets up as a 倀 and walks ahead (box below). *Trait* **呵道 One who walks ahead:** a single ghost. *Price:* **each ghost holds one stroke of your brow.** With three it is bare: a general, and no tiger.
*Condition:* 10 Shadow, 6 Fang; bring down one of the White Sleeves with a pounce, and do not leave him for five seconds. SOURCED (《太平廣記》 430, from 《傳奇》; "general" is their word).
*Lore:* The ghosts sprang the hunter's bow, and later wept over the body: who has killed our general? They had to be told what had eaten them. They had not known that the general was a tiger.

> **In play.** Technique 3 sends a ghost up to 14 m. Foes look at it for up to 3 s: grass wherever you want some. A boss who is ready strikes at it and spends the blow, as the ghosts spring the trap. In the tale the bow is then *set again*: **the blow after a sprung one comes 0.3 s sooner, and always at you.** A struck ghost is gone for 12 s.
>
> **The moral price is not a meter.** Each ghost keeps a name, its clothes and one ordinary worry from a written list: whether the kettle is off, who has the other sandal. It mentions it, politely, to "the general". They are porters whose homes were rubbed out. Villagers nod to them and step back from you.
>
> **Telling them.** At any shrine you may tell a ghost what you are. As in the tale it curses you, in one line, and goes, and its worry stays in the book with an answer beside it. It costs no power. Three told stand in for the deed of 趙城虎.
>
> **And they lead.** In 《廣異記》 (《太平廣記》 431, SOURCED) a ghost puts a tiger's skin on a man and commands him against his heart. So with three out, *they* choose the way, to the nearest human foe, whatever you point at. The general is following.

**windy · 嘯風 the Roaring Wind** — chest like a drum, mane always blown forward.
*Rule:* **the roar leaves a wind for 6 s, in its direction.** Missiles against it fall; foes facing it shut their eyes for 1.2 s; a pounce goes 5 m further with it, 3 m less against it. *Trait* **順風 Tailwind:** roaring gives the next pounce 2 m. *Price:* everything asleep within 25 m wakes.
*Condition:* 11 Breath; roar at the Bell Shrine in the gorge until the bell answers (three times). Saying SOURCED (wind follows the tiger, 《易經》), beast OURS.
*Lore:* The bell was made to be struck. It has not decided what this was.

**notdog · 類狗 Meant to Be a Tiger** — a dog, one ear up. In some lights, stripes.
*Rule:* **nobody counts it.** Common foes ignore it until it pounces, and strokes come while it stands before them, wagging. A boss knows better but loses interest: 3 s without a blow from you and his gaze leaves you until his next one. *Trait* **不起眼 Hardly worth it:** foes notice you 2 s later. *Price:* the roar is a bark (4 m), and the pounce is 4 m shorter.
*Condition:* no kind of mark above 10 of 30; miss three pounces in a row on one foe. Saying SOURCED (《後漢書》, Ma Yuan's letter: who paints a tiger and fails ends up with a dog), beast OURS.
*Lore:* The painter was tired that day, or it was raining. It has never held it against anyone.

**warden · 虞吏 the Warden of the Hill** — long, narrow; sits like somebody behind a desk.
*Rule:* **territory.** A scratched tree, post, wall or rock makes 14 m round it your district, one at a time. Inside, a stroke takes 0.45 s, half-drawn ones do not fade, and you may leap to the scratch as if to a foe. *Trait* **爪痕 Scratch:** a district of 6 m. *Price:* outside it the brow holds two strokes.
*Condition:* 9 Roam, 6 Hide; leave a scratch at three shrines. SOURCED (《抱朴子》 17: who calls himself Warden in the hills on a tiger day is a tiger).
*Lore:* It says it is from the forestry office. It has a point about the firewood.

**son · 趙城虎 the Tiger of Zhaocheng** — heavy, head low, a deer across the shoulders.
*Rule:* **it lets go.** Press guard over a pinned common foe: he is out of the fight, counts as beaten, and teaches as much. A boss let go strikes his next blow at half, and you keep a stroke. Once per fight, when you would fall, one you spared steps in; he sits down unharmed, and complains. You may also pounce *onto a friend* and take the blow meant for them. *Trait* **放 Let go:** without the debt and the friend. *Price:* it cannot bite what is pinned.
*Condition:* 10 Hide; carry a catch from the woods to Aunt Qiu's doorstep. SOURCED (《聊齋志異》 5).
*Lore:* It ate an old woman's only son. The magistrate asked if it would be her son instead, and it nodded. There was a deer at the door at dawn. The shrine calls it righteous.

### Stage IV

**contrary · 窮奇 Qiongqi** — wings too large, folded like a badly closed umbrella.
*Rule:* **it eats whoever is in the right,** by which it means whoever is winning. Against a foe with a larger share of health left than your own, a pounce counts one stroke more and may turn once in the air. Two common foes caught in one roar fight each other for 5 s. *Trait* **添亂 Stir:** the last sentence, 3 s. *Price:* against a foe doing worse than you the brow holds two strokes.
*Condition:* 13 Breath, 12 Fang; beat any boss after having been below a third of your health in the fight. SOURCED (《神異經》; winged in 《山海經・海內北經》).
*Lore:* It hears a quarrel and eats the honest one. It hears of a villain and brings him game. It believes this is called balance.

**untaught · 檮杌 Taowu** — dog's hair, boar's tusks, a man's face, and a tail longer than all the rest.
*Rule:* **the tail draws.** 5.4 m of it follow the path you really ran. **Close a ring round a foe and pull: 60 balance, and all three strokes.** *Trait* **難訓 Unteachable:** blows do not break off a pounce. *Price:* the tail can be hit, and lying low draws nothing: everybody sees the tail.
*Condition:* 13 Fang, 12 Roam; beat a guardian, snuffer or seal bearer without going low. SOURCED (《神異經》; "hard to teach" is one of its names).
*Lore:* The book gives the body two feet and the tail eighteen. Whoever measured it began at the wrong end.

**steward · 陸吾 Lu Wu** — tiger, a human face, nine tails in a fan.
*Rule:* **nine parts.** The boss's floor (or 12 m squares outside) has nine fields. Going low in one plants a tail. There, foes show their mark 0.25 s earlier, and strokes come even if they look. *All nine:* the season turns, for 9 s nobody sees you, and the tails come home. *Trait* **分野 A field of one's own:** one tail. *Price:* each planted tail makes your tail stroke 0.3 m shorter, and a blow on the field uproots it.
*Condition:* 14 Roam, 10 Shadow; read one inscription in each of the three regions. SOURCED (《山海經・西次三經》: it keeps the nine parts of heaven and the seasons of the god's garden).
*Lore:* Autumn was late once. There was a note in the file.

**tyrantbane · 酋耳 Qiu'er** — enormous, forehead like a cliff; walks and never slinks.
*Rule:* **the stalk in plain sight.** Its prey is the strongest foe awake. *Walking straight at him, upright, in his gaze*, draws strokes; a heave draws two. Lesser foes stand aside until you touch one. *Trait* **不食 It does not eat:** at most two lesser foes attack you at once. *Price:* touching a lesser foe empties the brow, and a dodge costs a stroke.
*Condition:* 16 Hide; beat a guardian or seal bearer before touching any lesser foe near him. SOURCED (《朝野僉載》, in 《太平廣記》 426).
*Lore:* In a county with too many tigers it came at noon, followed one into somebody's house and killed it. It did not eat. The household described it as larger.

**whitebrow · 白額 Old White-Brow** — a tiger again, gaunt, loose skin, white brow.
*Rule:* **the stare 對視.** Low and still before a foe you hold his eye: he cannot begin a blow while neither moves, 3 s, or 1.5 s for a boss, then 8 s before the next. The blow that follows lands where you *lay*, however early you leave. The one form that decides *when*. *Trait* **沉得住氣 In no hurry:** half-drawn strokes never fade. *Price:* one foe only; the others are delighted.
*Condition:* 20 Shadow and Hide together; win a duel with a hidden master with at most one missed pounce. SOURCED (the brow, 《水滸傳》; at five hundred years the coat turns white, 《抱朴子》 3).
*Lore:* It used to know fourteen ways to begin. Now it knows that the other one will.

### Stage V

**hill · 山君 Lord of the Hill** — a tiger. Larger. That is all. *The humble end.*
*Rule:* **it no longer hides.** Any blow within 12 m that does not touch you draws a stroke, whether you were low, standing or washing a paw. *Trait* **坐 Sit:** sitting for 2 s draws one stroke. *Price:* there is no other way to get them, so no ambush. If nobody attacks, there is no tiger.
*Condition:* any 50 marks; sit on the first peak for ten seconds. SOURCED (《說文》, lord of the beasts of the hill).
*Lore:* Everybody asked what it had become. It had stopped becoming.

**ninefold · 開明獸 Kaiming** — a tiger's body like a gatehouse, nine human faces.
*Rule:* **the gate.** Going low plants the feet and draws a threshold, 7 m round. Inside it you never turn: the nearest head strikes and heaves (moment 0.28 s, the most the rules allow). *Whoever crosses the line, in or out, draws a stroke.* A pounce goes out on any side and returns. *Trait* **八面 Eight ways:** the heave works behind you. *Price:* it can never be unseen, and leaving the ring empties the brow.
*Condition:* 18 Hide, 12 Roam; pass a gate's storm without leaving a ring of 7 m, drawn on the ground. SOURCED (《山海經・海內西經》: nine heads with human faces, at the gates of Kunlun, facing east).
*Lore:* Nine heads, and all of them look east. Nothing has ever been reported from the other three sides.

**boneless · 沒骨虎 the Boneless Tiger** — no body: seven stripes, a brow and an eye, moving together. In silhouette the background shows through.
*Rule:* **blank between the stripes.** Low, any blow drawn as a *line* passes through you; arcs and circles do not. Each pounce leaves a stripe standing where it began, and **the next pounce may start from any standing stripe.** *Trait* **留白:** line blows pass during the whole dodge. *Price:* a standing stripe is a seventh of your health, gone until you brush past it.
*Condition:* 18 Shadow, 12 Breath; lie low for six seconds on the first peak, where the stroke was missing. Proverb SOURCED (a tiger's skin can be painted, its bones hardly), beast OURS.
*Lore:* The proverb is about how little one knows of people. The painter took it as an instruction.

**The argument of the graph.** The left end cannot be seen, the right end lets everyone look, and the middle, 山君, no longer needs the question.

## 4. Three moments worth filming

1. **The Abbot's slam.** Suchen raises his staff; the ring of 7 m floods the ground. The cub is out of it in one skid, and goes flat. The camera sinks into the grass. His fan of sight points at where it was. One stroke, two. The staff comes down, silence, the third. Then a small animal sails through the air onto the back of a man 3.6 m high, and stays there.
2. **The fourth person on the bridge.** Night in the gorge. Three thin figures with lanterns come over a rope bridge, in step, calling the road clear. Two snuffers lower their poles and turn to look. In the dark behind the last lantern one single eye is lit.
3. **"It is only a dog."** Four White Sleeves at a fire. A dog wanders in, sits, is scratched behind the ear. Three strokes appear on its forehead, slowly, one after the other. The man stops scratching.

## 5. What the fights feel like

| Foe | In this body |
|---|---|
| **Wolves** | The worst lesson and the right one: small, swift, five gazes. Roar, let them all leap at once, be elsewhere. All blind for 0.93 s |
| **Stone guardian** | The tiger's schoolroom. Slam: 1.49 s of blindness. Two strokes per blow. |
| **Pale Abbot** | Quick sweeps give only 0.72 s, so greed after a sweep fails, and a slam is a gift. Waiting for the *right* blow is the fight |
| **Last Lamplighter** | Her light should matter: near a burning lamp fans are 40° wider, and what she snuffs goes dark for you both. Her toll: 1.37 s |
| **Copyist** | He copies: at his second phase he goes low too, and his fan disappears. Only the drum note tells you that he is drawing. His own stroke leaves 1.97 s. (New work: one attack.) |
| **Archers, husks** | Weak spot. They stand far off and the pounce does not reach. Grass, walls, and patience |

## 6. Self-criticism

**Weakest three.** *嘯風*: players will forget which way it blows, and a tiger with a big roar is the least surprising idea here. *陸吾*: planting nine tails while a boss attacks may be bookkeeping; five fields may do. *窮奇*: may teach players to get hurt on purpose, and slows the last third of a boss, which is the wrong third.

**Likely must-pick.** *倀將軍*, or its single ghost as a trait: a gaze you can put where you like answers every question the tiger asks. Measure the held stroke first. In the last stage *山君*, since bosses always attack.

**Conditions.** The book shows them all, but: *類狗* asks for failure, and good players must miss on purpose, a joke that works once. *開明獸*'s ring is the one nobody would guess, and some storms (焦土, 收網) may make it impossible, so the book must say which gate suits. *趙城虎*'s errand walks back to the first village, a chore unless met on a rematch. *白額* may cost ten attempts.

**Risks in the idea itself.**
- **The brawler reading.** Whoever mashes strike meets a weak animal and may leave within a minute. The first bandit should have his back turned, and the first lesson awake should be a guardian, not a pack.
- **Waiting is not everybody's fun.** 5 s between great blows is slow beside a human's sword. If tests agree, make strokes cheaper (0.45 s) and weaker before adding anything.
- **Attack tables.** Quick chains starve the tiger. Every new foe needs at least 0.9 s of blindness on average.
- **Overlap** with fox (illusions) and snake (lying low). The tiger should own *the gaze*.
- **Ghosts of the poor.** Making servants of robbed porters is meant to be bitter. The game must neither reward it as the best choice nor scold: no karma number, only one line of text.

**Where I leave the frame, openly.** (1) Holding guard is no guard here; there is still no new button. (2) A foe's gaze becomes a drawn, fixed rule for all foes: 120°, still from 65% of the windup on. The second half is built; the fan needs a decision by the lead. (3) "Kills" that make ghosts apply to common human foes only: bandits, archers, snuffers. The spared stay spared.

**Sources.** Read on Chinese Wikisource today through a tool that returns excerpts, not full pages: 《水滸傳》 23, 《太平廣記》 426, 430 and 431, 《酉陽雜俎》 16, 《抱朴子》 3 and 17, 《搜神記》 12, 《神異經》, 《山海經》 (海內北經, 海內西經, 西山經), 《聊齋志異》 5, 《癸辛雜識》 sequel, 《左傳》, 《後漢書》 24. From memory and still to be checked: 《說文》, 《易經》, the fox and the tiger (《戰國策》), the proverb of the bones. The lore lines are our own retelling.
