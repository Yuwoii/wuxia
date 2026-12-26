> **Working paper, not the rules.** It still speaks of a painted world, which phish gave up on 2026-12-23. Written before the five starters were joined. Where it differs, [BEASTS.md](../../BEASTS.md) and [the tables](../../data/beasts/README.md) win: two forms of each starter were cut, the asks for marks and some conditions changed, the engine is now Unreal on PC. Useful for exact numbers of moves, crossings, cameras and sources.

# BIRD 羽: the sparrow 瓦雀

*Units as in `tuning.ts`: metres, seconds, damage at equal rank. **SOURCED ✓** = I read the passage on Chinese Wikisource on 2026-12-23. **SOURCED** = known text or belief, not re-read, check before printing. **OURS** = made up.
Damage figures are arithmetic on paper. Only the gate table in section 2 was computed on the real map. No bot and no person has flown this.*

## 0. Why a sparrow

1. **The old calendar says birds change, and the regions already stand on those dates.** Grain Rain (our valley): 鳴鳩拂其羽, "the crooning dove shakes its wings". Late autumn (our gorge, Double Ninth): 爵入大水爲蛤, "the sparrow enters the great water and becomes a clam". Early winter, just before our Inkstone: 雉入大水爲蜃, "the pheasant enters the great water and becomes a mirage-clam" (禮記・月令 ✓). Liezi adds a chain, 鷂之爲鸇，鸇之爲布穀，布穀久復爲鷂也: harrier to kestrel, to cuckoo, and in time to harrier again (列子・天瑞 ✓). A bird that evolves is almanac here, not fantasy.
2. **It is the proverb for small.** The crow has more glamour, but it is black, clever and grand already. A porter with no name deserves a sparrow with no name. It lives under every eave in the game.
3. **"The birds went first"** (the River Snow stone in the Inkstone). This one was in a crate and missed it.

## 1. The body

**The sparrow is oversized:** length 0.55, wingspan 1.3, hit radius 0.3 (human 0.45), height 0.6. Span by stage: II 1.8, III 2.4, IV 3, V as listed. It takes blows ×1.15. In silhouette: a ball with a short tail.

### Signature: 高 Height is ammunition
- **Spend.** Strike in the air is the stoop 搏. It falls at 30 m/s on the locked foe. **Damage 10 + 6 for each metre fallen, balance 8 + 4 per metre.** From 2.6 m it does 26 (a human plunge), from 8 m 58.
- **Get back.** Press Jump within 0.2 s of contact: 借勢, the rebound throws you up by 60% of the height you spent, away from the foe, at no cost. Miss the moment and you tumble 2.5 m past it and stand on the ground for 0.4 s, within reach of everyone.
- **Climb.** A wing-beat 振 is one press of Jump. Beats are few. **Feet on anything solid for 0.25 s give all of them back:** ground, roof, bamboo tip, post, a kneeling foe, a friend's shoulder. A hit gives back one.

A clean cycle from 8 m lasts about 1.65 s: 35 damage a second. A clumsy one lasts 2.5 s: 23. The human chain does 30. A clean cycle still uses two beats and wins back one, so nobody stays up for good. Humans have a plunge of fixed worth. The snake winds and the tiger stalks. Only the bird has a purse that everyone can see: how high it is.

### In the first ten seconds
Tao puts down the crate. Tilt, Jump twice, let go: a glide down the village street at 9 m/s, 0.5 m over the counters, and up onto the teahouse eaves. The turn is tight (3.2 rad/s gliding, 6 beating), the body banks, the view does not. On the ground it hops, 5 m/s, visibly annoyed. **Everything that can be perched on makes a small different sound.**

### Buttons at stage I

| Button | On its feet | In the air |
|---|---|---|
| Jump | Take off, first beat | A beat. **Held: glide**, 3 m forward for each metre lost. Released: drops |
| Strike, tap | Three pecks 啄: 8, 8, 14 in 0.9 s, reach 1.8 | Over 1.6 m: stoop. Lower: one peck in passing, 8 |
| Strike, held | Claw kick upwards: 16, and you are 3 m up without a beat | 盤 wheel round the locked foe, distance 4. Let go: stoop |
| Guard | Clap 撲: wings thrown wide. Same moment as the human deflection, 0.2 s | The same, hanging still for 0.5 s. Costs a beat. Arrows go back |
| Dodge | Hop, 9 m/s, safe 0.3 s | Side-slip, 14.5 m/s, safe 0.3 s, costs 1 m of height |
| Techniques, from ranks 7, 15, 20 | 翎 Quills: three feathers, 6 each. They stay stuck in the foe, and the next stoop finds it from any angle | 風 Gust: a cone of 7 m, balance 60, turns missiles. Pushes *you* back 4 m as well, or up if aimed down |
| | 鳴 Call: ring of 9 m. Those who wind up lose 0.3 s, and the unaware come to look | |
| Great art | 群雀 the flock: every sparrow of the scroll joins, 2.6 s | |

### The three ceilings (how flight stays honest)

1. **A few fathoms 數仞.** Before crossing 4 it does not fly, it flutters. Beats count from the last footing: 2 of 1.3 m, from crossing 2 on 4 of 1.7 m. That is a source, not an excuse. The quail in Zhuangzi says: 我騰躍而上，不過數仞而下, "I leap up, and come down after a few fathoms" (逍遙遊 ✓).
2. **Wings need painted air.** Glide and flight work only where the game already says there is sky (`hasSky`). Over blank paper and in the Inkstone's wind the wings close. Beats remain, and they carry no further than a human's double leap.
3. **The lid 戰雲.** While anyone fights you, no beat carries above **8 m over the floor of the fight**. A thin wash of cloud lies there. Beyond it is flight, and that ends the fight, as a human flying off does now. In a boss's arena there is no beyond.

### Why the ground stays dangerous
- **Dark marks reach 4.5 m up, vermilion ones to the lid.** Each mark stands as a faint curtain of ink, so you see from the side whether you are in it. 4.5 m is what melee foes reach today and 9 m what shooters reach. Heavy blows of bosses cannot be floated over.
- **迎 The brace.** Whoever is looked down on from over 4.5 m for 1.2 s lifts the weapon, with a red dot at its tip. Stoop into that front (120°) and you are caught: the foe's plain blow, and 0.9 s on the ground. A braced foe turns at 1.3 rad/s, you wheel at 2.5. **So: climb, go round, then fall.** Going up and down on the spot loses.
- **Archers are the natural enemy.** A shot that hits you in the air knocks you down. The archer is first on the list, as in life.
- **No sulking on roofs.** After 4 s out of everyone's reach they walk home and are whole again.
- **In a gate's storm** the lid is 2.6 m and bolts strike at any height. The clap throws them back.

### Camera and phone
**The camera stays with the fight, not with the bird.** In a fight it looks at a point 60% bird and 40% foe across the ground, at a fixed height of 3.5 m, from 11 m away. It never pitches with a stoop and never rolls. At 58° that shows 12.2 m of height: floor and lid both fit, always. The bird is then a tenth of the screen's height, 6 to 7 mm on a phone held sideways, against 17 for a human. Four things make up for it:
- **垂線, the plumb line:** a hair of ink from the bird to the ground, with a ring where you would land. The ring is red when a stoop now would meet a brace. This is the most important drawing in this paper.
- The wing-beat is drawn a third larger than the body needs, and every stoop leaves one wet stroke for 0.4 s.
- In a fight the foe is locked softly by itself. **The stick means round, nearer, further.** Up is only Jump, down is only letting go. Nobody has to steer in three dimensions with one thumb.
- With friends, only your own plumb line shows. Friends' birds get their seal colour on the tail.

Outside fights flight follows the camera, as the flying sword does now, at the same 21 and 34 m/s, so friends stay together.

**Bad at:** the ground, low roofs, archers, long guarding, wind, and patience.

## 2. The eight crossings

The human ranks for these are 0, 7, 15, 20, 34, 41, 53 and 57. **All eight fall within the first two tiers, that is in stages I and II.** So a crossing must belong to the starter and never to a form. All 17 forms keep all eight, each in its own look.

| Rank | The bird's way | Feel |
|---|---|---|
| 0 | **Flutter.** Two beats, a short glide. Village roofs are open from the start (see below) | A shopping street with an upstairs |
| 7 | **Four beats.** The Stairs, step by step, a breath on every rim | Climbing by not looking down |
| 15 | **Dry feathers.** Until now lake air gives a quarter of the glide: 弱水, the weak water of the old maps, said not to bear even a feather (SOURCED, note to 山海經). Now it carries, and the belly may rest on the water 1.5 s | Skimming, one line of rings behind you |
| 20 | **搏 Real flight,** where sky is painted. To Zhuangzi the wind under a great wing must be deep (風之積也不厚，則其負大翼也无力 ✓). Now there is enough under you | The first time you do not have to come down |
| 34 | **投燈 Falling toward a lamp.** Looked at, a lit lamp in sight within 52 m draws one bright thread through blank air, and you stoop along it, upwards | Falling, in the wrong direction |
| 41 | **鵲橋 Bridge of birds.** Call at the edge: seven dabs of wash with wings line up over 24 m and stay for 8 s. Hop from back to back. Friends walk over too. In the wind of the Inkstone nobody answers | Seven soft drums underfoot |
| 53 | **掠雪 Skimming.** Within 1 m of snow the wind cannot get under you. The same downhill physics as the ride, up to 52 m/s, and at the lip one press leaps the crack | A stone skipped across a mountain |
| 57 | **鳥跡 Footprints.** Hop along the sketched line, and each claw mark inks it. Cang Jie saw the tracks of birds and beasts and from them made writing (說文解字・敘 ✓) | It was your handwriting first |

**Checked on the valley's real height map,** with a flood fill in 1 m cells, wind and foes left out:

| Reach | Glide 3 : 1 | 4 : 1 | 5 : 1 |
|---|---|---|---|
| Rank 0 | Roofs yes, no Stair, no island | the same | **Reaches the first Stair and the island** |
| Rank 7, full glide over water | **Reaches the island** | reaches it | reaches it |
| Rank 7, a quarter over water | All Stairs, no island | the same | the same |
| Rank 15 | The island, not the peak | the same | the same |

So before crossing 4 **the glide must not be better than 3 : 1 and the weak water must be there.** After crossing 4 the glide is 6 : 1. **I challenge the frame on one point:** village roofs are open at rank 0. A sparrow that cannot get onto a roof is a joke about the design. It costs two lotuses taken early, no story gate. Gorge and Inkstone rely on rule 2 above. I read those maps but did not run them.

## 3. The graph

The old calendar turns in a ring, and so does this. **Each form of stage III is one kind of mark. Each form of stage IV stands between two neighbours. Stage V opens the ring.**

```
I                      tile sparrow
II          harrier       swallow        dove
III   kestrel(牙)  owl(影)  clam(皮)  magpie(遊)  bifang(息)
IV    nine-heads(牙影) manman(影遊) jingwei(遊皮) shen(皮息) chongming(息牙)
V            quail           peng           phoenix
```

Marks are counted over the **last** 10, 30, 50 and 50, rolling. Whoever misses a form just goes on playing. The 10 marks of stage I fall into three groups with 4 needed, so one of the three always fits.

### Stage I

**`sparrow` 瓦雀 Tile Sparrow.** SOURCED (folk name). Rule: height is ammunition. Trait **五臟俱全 All Five Organs:** a footing gives beats back in 0.1 s instead of 0.25. (The saying: a sparrow is small, and has all five organs.) Price: small purse. *Lore: Aunt Qiu knows it stole from the counter. She has put the counter nearer to the window.*

### Stage II (10 marks)

| id | 鷂 `harrier` | 燕 `swallow` | 鳩 `dove` |
|---|---|---|---|
| Source | 列子 ✓ | 列子 ✓, 燕子抄水 (folk) | 月令 ✓ |
| Body | Barred, broad wings, long yellow shanks | A sickle with a forked tail | A round chest and a small head, always nodding |
| Rule | **擒 Clutch.** A stoop on a foe with less than 75 balance grips. Beat, and it comes up with you. Let go, and *its* fall is the blow, on it and on whoever is below | **掠 Passing cut.** Speed counts as height: a horizontal pass does 10 + 2.5 for each m/s over 8. It never has to climb, only to keep moving. Turns cost no speed | **布穀 Two notes.** Hold Strike for the first note: all within 7 m wear a ring. The second note breaks any blow within 0.25 s of landing and takes 45 balance |
| Trait | Hook: kneeling small foes can be carried 2 s | Fork: a side-slip costs no height | Second note: Call may be sung twice |
| Price | Carrying: beats cost double, no clap | No hanging, no wheeling. On its feet it walks at 2 m/s | Whoever hears you looks at you. No glide while singing |
| Marks | 牙 4 | 影 + 遊 4 | 息 + 皮 4 |
| Deed | Strike down the archer on the second Stair from above him | Cross the valley lake to the Island Shrine without rising over 2 m | Call from the teahouse roof in Ferry Village |
| Lore | *The chickens have asked for a meeting.* | *It nests under the same beam each year and has opinions on the beam.* | *It says "sow the grain". It has never sown anything.* |

### Stage III (30 marks, 9 of the kind named)

**`kestrel` 鸇 Kestrel.** From harrier. SOURCED (列子 ✓: 鷂之爲鸇).
- Body: narrow, hanging in the air like a nail on a wall.
- Rule: **its lid is 14 m,** out of reach of arrows. One long hanging stare, then one fall that goes through a brace.
- Trait: Stare. Hanging still costs no beat.
- Price: hits give no beats back, and a miss means 1.2 s on the ground. The camera backs off to 15 m, so it reads worst on a phone.
- Condition: 牙 9. Strike a paper moth out of the air while it dives.
- *Lore: It can see a mouse from there. It can also see what the mouse thinks of it.*

**`owl` 鴟鵂 Owl.** From harrier or swallow. SOURCED (莊子・秋水 ✓: it picks fleas at night, and by day cannot see a hill).
- Body: a head with wings, no neck.
- Rule: **gliding is silent.** After 0.8 s without a beat foes lose you and look about. Nobody braces, archers lower the bow, and a stoop then counts as unseen.
- Trait: Soft edge. The first beat after a landing is not heard.
- Price: within 12 m of a burning lamp it does not work, and the gorge is full of lamps.
- Condition: 影 9. Fell five foes that never saw you.
- *Lore: People say it brings bad luck. It has only ever brought mice.*

**`clam` 蛤 Clam. The surprise.** From swallow or dove. SOURCED twice (月令 ✓, 列子 ✓: 鷰之爲蛤也).
- Body: a ribbed shell with a sparrow's brown bars, two wing-tips showing at the hinge.
- Rule: **it goes up on a bubble and comes down shut.** Beats are puffs of breath, straight up. Guard in the air closes the shell and drops it: the stoop. It lands closed, and closed it endures anything, vermilion too, paid in qi. No rebound and no tumble. Opening snaps at whoever stands close, 30.
- Trait: Hinge. Once per flight, a failed rebound ends in a safe shut.
- Price: walks at 2 m/s, cannot wheel, sees only a slit while closed.
- Condition: 皮 9. Stoop into the gorge's river from the high bridge, and let yourself sink.
- *Lore: The almanac says it happens every year. The almanac does not say how the sparrow feels.*

**`magpie` 鵲 Magpie.** From swallow or dove. SOURCED (淮南子・繆稱訓 ✓: 鵲巢知風之所起, its nest knows where the wind rises).
- Body: black and white, with a tail longer than the rest.
- Rule: **it builds its own footings.** Hold Jump at the top of a climb for 0.5 s, and a nest hangs in the air. Three at a time, three landings each. Friends may use them.
- Trait: Twig. One nest in each fight.
- Price: hits give no beats back. Without its nests it is a poor sparrow.
- Condition: 遊 9. Cross the gorge on the backs of birds, where Mother Ha says the fourth bridge was.
- *Lore: It lines the nest with nails, mostly other people's.*

**`bifang` 畢方 Bifang.** From harrier or dove. SOURCED (山海經・西山經 ✓: like a crane, one leg, red marks on blue, white beak. Where it is seen, strange fires).
- Body: a tall bird on **one** leg. The clearest silhouette of all.
- Rule: **it carries fire.** Fly through any flame, and the wings burn for 12 s: each beat drops a burning feather, and the ground there burns for 3 s. You draw where foes may stand.
- Trait: Ember. The first stoop after touching a flame leaves a burning spot.
- Price: it cannot walk, only bounce every 0.6 s. Water puts it out. Striking a spark without a flame costs double qi.
- Condition: 息 9. Fly through the fires of three beacons in one flight.
- *Lore: It arrives with the fire. Nobody has asked whether it came to help.*

### Stage IV (50 marks, 14 of each of two kinds)

**`nineheads` 鬼車 Nine Heads.** From kestrel or owl. SOURCED (太平廣記 462 ✓: some say nine heads, a dog bit one off, and it drips).
- Body: a fan of nine necks and one stump. Span 3.2.
- Rule: **every stoop leaves a head behind.** It holds on and pecks for 4 s by itself, balance rather than blood. Nine to spend. They come home when you stand. Three heads on one foe keep it from bracing.
- Trait: Stump. One head stays behind once a flight.
- Price: the stump drips. You can never be unseen, and each head away slows your turn.
- Condition: 牙 14, 影 14. On one Night Walk, fell nine foes from above.
- *Lore: Nine heads, one stomach. The arguments are about dinner.*

**`manman` 蠻蠻 The Paired Bird.** From owl or magpie. SOURCED (西山經 ✓: one wing, one eye, 相得乃飛, "together they can fly").
- Body: half a bird. **The other half is on the far side of the foe.**
- Rule: your second half mirrors you across the locked foe. You stoop, it stoops, and full worth comes only if both arrive. A foe can brace to one side only. In co-op a friend's blow within 0.8 s stands in for the other half.
- Trait: Other wing. After an exact side-slip your reflection stoops once.
- Price: what hits either half hits you, and beside walls the other half has no room.
- Condition: 影 14, 遊 14. Fell two foes with one pass, three times.
- *Lore: Neither half has ever admitted to being the left one.*

**`jingwei` 精衛 Jingwei.** From magpie or clam. SOURCED (北山經 ✓: like a crow, patterned head, white beak, red feet. A girl who drowned. She carries wood and stones to fill the sea).
- Body: small, span 1.6, always with something in its claws.
- Rule: **what it drops stays.** Every touch of the ground picks up a stone. Strike drops it from where you are, 8 + 4 per metre, without coming down. Stones lie there for the whole fight, foes stumble over them, and seven make a cairn 5 m high: a footing in the open. The longer the fight, the more it is yours.
- Trait: Pebble. The first Strike of a fight is a dropped stone.
- Price: without a stone, a stoop is worth 40%. The start is slow.
- Condition: 遊 14, 皮 14. Take a pebble from the milestone at Ferry Village and drop it into the black lake.
- *Lore: The sea is not full yet. She has not said when.*

**`shen` 蜃 The Mirage.** From clam or bifang. SOURCED (月令 ✓. 史記・天官書 ✓: the breath of the Shen by the sea takes the shape of towers).
- Body: a great shell with pheasant plumes, and over it a pavilion of breath.
- Rule: **it breathes a house.** Technique 3 raises a mist pavilion of two storeys (3 and 6 m, 10 s). For you its floors are solid. Foes inside see 3 m, and strike at whatever looks like you.
- Trait: Haze. The first footing you leave keeps your shape for 2 s.
- Price: slowest of all in a fight (6 m/s). Out of the mist it is a clam.
- Condition: 皮 14, 息 14. Stoop into the black lake of the Inkstone. It is the almanac's second sentence, and a greater water.
- *Lore: Three men have paid rent on it.*

**`chongming` 重明 The Double-Eyed Bird.** From bifang or kestrel. SOURCED (拾遺記 1 ✓: like a rooster, cries like the phoenix, two pupils in each eye, sheds its feathers and flies on bare flesh).
- Body: a fighting cock, upright, with bare arms for wings after a moult.
- Rule: **解羽 the moult.** All feathers go at once in a fan, and each stays where it struck. For 10 s you are bare: no glide and no clap, but **the only bird that wants the ground:** runs 10 m/s, spur chain of four, 60 in 1.9 s. Then plumage returns with all beats.
- Trait: Second pupil. You see a brace 0.4 s before it comes.
- Price: bare, it takes blows ×1.3 and arrows find it.
- Condition: 息 14, 牙 14. Break a seal bearer's balance from the front.
- *Lore: Every New Year people paint it on the door. It has never been paid.*

### Stage V (50 marks): three answers to one question

Zhuangzi puts the greatest bird and the small quail on one page and calls it the difference of small and great, 小大之辯 ✓. The phoenix is the third answer.

**`quail` 斥鴳 The Quail of the Marsh. The humble end.** From jingwei or nineheads. SOURCED (逍遙遊 ✓).
- Body: span 1.3 again. A sparrow's silhouette, somewhat rounder.
- Rule: **此亦飛之至也, "this too is the utmost of flying".** Its lid is 3 m, and its beats never run out. The rebound always works, in any direction, at full height. It fights between legs, and foes who strike at it strike each other.
- Trait: Marsh. The first 3 m of any climb are free.
- Price: 28 is the most a stoop will ever do. Always in reach, never a rest.
- Condition: 影 14, 皮 12. **Put on your first skin, and beat any region's boss as an equal in it.**
- *Lore: It heard about the south. It has been told it is very large.*

**`peng` 鵬 Peng.** From shen or manman. SOURCED (逍遙遊 ✓: a fish named Kun becomes a bird named Peng). It comes from the water, so from the Mirage, or from the pair that appears with great floods.
- Body: span 9. In a fight you see mainly its shadow.
- Rule: **it does not come down. The beat is the blow.** Each beat presses the 5 m under it: 14 damage, balance 14, every 0.55 s. Where the shadow lies, missiles sink. Friends may ride on its back, and leap from it.
- Trait: Deep wind. Beats also push down on whoever is below.
- Price: dark marks reach it at any height, it is too wide to slip through anything, and **once down it needs a run of 3 s to rise.** The camera backs off to 17 m.
- Condition: 遊 18, 息 12. With the wind gone, glide from the ink stick to the southern landing of the Inkstone without one beat.
- *Lore: It is on its way south. It has been on its way for as long as anyone can see up.*

**`phoenix` 鳳 The Phoenix.** From chongming or manman. SOURCED (山海經・南山經 ✓: like a rooster, five colours, with 德 義 禮 仁 信 written on head, wings, back, breast and belly. It sings and dances by itself, and 見則天下安寧). **No fire and no rebirth:** that is the Western bird, and the modern poem that borrowed it.
- Body: span 4, five long tail plumes, each with one colour of mark.
- Rule: **五采 five colours, and never the same one twice.** Strikes, claps, slips, calls and landings each light a plume. A move of a colour already lit does half. All five lit: it sings, foes in 12 m lose the blow they had begun and 90 balance, and friends regain all beats, or half their qi. It is a dancer who must not repeat a step.
- Trait: Plume. Three different moves in a row give a beat.
- Price: weakest of the three alone. It never starts a fight with the unaware, and herbs heal it by half: a picky eater since Zhuangzi (秋水 ✓).
- Condition: at least 7 of **every** kind. Then sing beside each of the three who were spared, with no fight in between.
- *Lore: Peace comes when it appears, they say. It has noticed that it is always asked to appear first.*

**Why the phoenix is not the best end.** The quail is best alone and in crowds, Peng for a party in the open, the phoenix for whoever likes variety. By design all three do 24 to 32 a second against one foe in steady hands, phoenix lowest. If bots show it leading, its song loses balance damage, not looks.

## 4. Three moments, and five fights

**Worth filming**
1. **The teahouse.** Two bandits below. A sparrow leaves the ridge, falls, bounces off a straw hat, off the second hat, and is back on the ridge. Both hats are crooked. Three seconds.
2. **The almanac.** Dusk on the high bridge, ten thousand lamps on the water. The swallow folds its wings and goes in. Rings. Silence. A clam rises on a bubble, very slowly, between the lamps.
3. **Footprints.** Black lake, wind, nothing ahead but a pencil line. A small bird hops along it, and behind each hop the line turns to ink.

**How it feels**

| Foe | In this body |
|---|---|
| Bandits and archers | A question of order. The archer first, then the rest is a playground. In reverse order, a bad evening |
| The Pale Abbot | He takes the ground away in the third part, and nobody minds less. But his white rain falls through all heights, and his slam reaches the lid: exactly then you must be off to the side |
| The Last Lamplighter | Her spiral of lamps is a staircase. Each lamp that hangs before it falls is a perch for half a second. Toll is vermilion. An owl is blind here until the lamps go out in the second part, and then it is her turn |
| The Copyist | He copies the stoop: a leap to the lid, a plumb line with a ring under *you*, and he rebounds better. The clap throws him down. This needs one new move for him |
| Seal Bearer | He braces well and turns badly. His stamp burns on, so there is no landing beside him. Land on him |

**With friends.** A foe that looks up at the bird has its back to the human, and one that turns to the human no longer braces. The stoop is a natural 起 or 轉 of the four-part stroke. A friend who holds Guard is a perch.

## 5. Self-criticism

**Weakest three.** *Chongming* is exciting for 10 s and then a sparrow again. *Nineheads* looks best on paper: nine necks on a phone may be a smear, and its rule partly plays itself. *Kestrel* has the slowest rhythm and the worst view.

**Likely must-pick.** *Magpie:* footings anywhere remove the bird's one shortage. If so, two nests instead of three. Among the traits it is *Pebble* or *Marsh*. In coop, Peng.

**Conditions.** Nobody would guess the clam or the shen, which is why the book prints the almanac's sentence beside them. The likely chore is Jingwei's pebble across two regions. It must survive death, travel and evolution, and carry a line each time you land. The phoenix's seven of each kind could become bookkeeping in the last ten levels.

**Larger worries**
1. **Phone size.** If the plumb line does not make depth clear at once, the whole starter fails. Build that first, with cubes, before any feather.
2. **The rebound is a second deflection.** Whoever cannot time 0.2 s gets 23 instead of 35. The ease setting must widen it to 0.3 s.
3. **The brace is new behaviour for every ground foe,** and against Peng, the clam and Jingwei it hardly matters. They need the marks and the shots to press them.
4. **Bodies.** Seven of the 17 are not a small bird with another tail: bifang, clam, shen, nineheads, manman, chongming, peng. For a first release: sparrow, the three of stage II, clam and magpie.
5. **Gates in gorge and Inkstone** are argued from the code and not computed. Run the same flood fill there first.
