# The way to the ending: places, chapters and length

*Fifth draft, 2026-12-24: the world is real and no longer a painting (phish, 2026-12-23), so the reasons follow the new story in [LORE.md](LORE.md#the-story), which phish has not judged yet. Moves, choices and numbers are the same. Names and spoken lines are written by [WRITING.md](WRITING.md), which also holds for every text a chapter still needs. The rest of this page is for builders. Design for the Unreal game, nothing of it is built. phish on the second draft: "return for now, rest sounds good", and "8-10 hours is to little, the first few levels you can rush through but level up slows down a bit over
time so learning new skills can be a fun thing". So the climb is now [much longer](#length), and what fills it is learning. Five designers wrote papers, three critics found 33 faults, and this page settles them.
`CLIMB.md` says what each tier opens, `FATE.md` who the hero is, `LORE.md` owns names and story. Minutes, lessons and body counts are guesses until one chapter exists.*

**The gap.** At the browser game's prices the first walk through the valley, the gorge and the Inkstone lifts a hero to the start of tier 3, and the story ends at tier 10. In between there was only "reclaim a
region deeper and fight again", which is the most common complaint about this genre: a new realm that changes nothing but the numbers.

**The answer in one sentence.** The first walk asked what is missing. The middle asks **what a saved world does with itself**: the water comes back, and so do owners, collectors, sleepers who wake in the wrong year, monks nobody told, and the dead.

## Length

**About 20 hours until the ending, and about 65 for all 600 ranks once the further climb is filled.** Quick at first, then slower:

| Tier | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Minutes | 15 | 40 | 80 | 115 | 135 | 150 | 165 | 180 | 200 | 210 | 310 |
| One level takes | 1.5 | 4 | 8 | 11 | 13 | 15 | 16 | 18 | 20 | 21 | 31 |
| One grade takes | 0.5 | 1.3 | 2.7 | 4 | 4.5 | 5 | 5.5 | 6 | 7 | 7 | 10 |

- **A longer climb must not be more of the same.** `npx tsx tools/journey.ts` counts first times: a place, a chapter, a style, a duel that has not been fought. For tiers 1 to 9 there are enough of them for all 18 hours, if a player takes the chapters and about
  half of the rest. Whoever skips them fights instead, with skills that keep changing.
- **After tier 10 there are not.** First times fill only about a quarter of tiers 10 to 20. So those tiers **open in steps, about two with each new region**, and nobody is asked to grind through the empty rest.
- **Every level gives something to choose:** a point for a vessel, as built, and one step in an art.

## Something to learn at every level

phish wants many different skills and finishers, by style: Wudang, Tang poison, a fire clan, demons, the drunken fighter, and really different ones, not one skill in five colours. **The twelve styles are in [ARTS.md](ARTS.md).** This is the place they get in the climb:

- **The first style from tier 2,** about twenty minutes in. Then doors at 3, 4, 6, 7 and 8, and on the further climb at 10, 12, 13, 15 and 17. By the ending a player has about four whole, or a piece of seven.
- **A style is found** at a person or a place, and begins with a trial. Never in a menu.
- **One step in an art with every level**, about 80 until the ending and 110 after it. A skill for 1, 2 or 3, the finisher on T, or a real choice between two ways to use one.
- **Mixing is free** outside a fight. No style opens a gate, and the best build stays within 25% of the plainest.
- A tier brings its own thing, as in `CLIMB.md`. The arts are what goes on inside it.

## Three layers

| Layer | What | Of the 18 hours in tiers 1 to 9 |
|---|---|---|
| **Places** | Three first walks and eight chapters. Each chapter has a new verb, a choice that stays, and **a move that the hero keeps** | about 8 |
| **Learning and doings** | Styles with their trials and teachers, duels by appointment, loads, storms, a contested road, the Trial Tower, pockets for the curious | about 10 |
| **Fighting on** | Any region, any layer, with the rules as built | can replace all of it |

**The first walks** carry tiers 1 to 4: the valley in 1 and 2, the gorge in 3, the Inkstone in 4. Two chapters already run beside them, so returns and new land take turns.

**Everything stays.** What was chosen, delivered or burnt is still there an hour later. The White lies over the land in layers. Each one the hero drives back shows an older land, and what people build there stays.

## The eight chapters

The chapters make one year, from New Year to the Double Ninth. No region comes twice running, and the third visit to one is always short, and indoors or up.

| Tier | Opens at | Chapter | Where and when | New verb | The hero keeps | Build |
|---|---|---|---|---|---|---|
| 3 | 3 | **Two Names on a Door** | Upper Ferry above the valley, the turn of the year, sleet | Carry | **Iron Shoulder Charge:** strike out of a sprint. Bowls over light foes, turns a shield aside | must |
| 4 | 4 | **High Water** | The gorge in flood, first full moon | Ride | **Wave Breaking Strike:** a plunge throws the light ones up round you, and you rise with them | must |
| 5 | 5 | **The Sweepers** | The peak, first days of summer, white noon | Clear the ground | **Cleansing Shadow:** an Ink Shadow wipes every mark off the ground round you | must |
| 6 | 5 | **Nine Seals** | The Academy, early summer, when the high lake thaws last of all | Get out from under | **Binding Seal:** a Last Stroke stamps the ground, and the next foe who steps on it stands still | could |
| 7 | 7 | **A Dark Night** | Inside the Unlit Tower, Ghost Festival, no lamp lit | Reveal | **Lightless Step:** after an Ink Shadow nobody sees you for a breath | must |
| 8 | 6 | **The House That Holds** | Round Hills, the new region, where it is always one evening | Bind | **Soul Binding Rope:** tie two foes together. What shakes one shakes both | should |
| 9 | 8 | **His Own Line** | The Black Rock, first dawn at the lake | Break your habit | **Free Sword Form:** put your five strokes in any order you like | must |
| 9 | 9 | **Ten Thousand Blows** | The Fourth Bridge, one autumn night | Defend | The new stone | should |

Long chapters take 55 to 70 minutes, short ones 25. **The ending asks only for The Sweepers, A Dark Night and His Own Line**, because those hold the three treasures. "Build" says how badly we want to make a chapter, not what a player has to do.
Whoever meets Mo Lin early gets the treasure at the next shrine once the tier for it is reached. High Water waits for the Inkstone, whose ice it is that breaks. No kept move needs a new button, and none opens a gate or a shortcut. They count towards the 25% that builds may differ.
**Every chapter has two minutes of plain excess**: thirty bandits, a terrace full of monks, a captain who once was a wall and now kneels at first sight.

### 1. Two Names on a Door

Behind a rockfall lies Upper Ferry, where the White Sleeves came from. It lay under the White until the valley was freed. Some families moved into its empty houses this winter, and now the old owners have woken up in them and think it is still the same evening. So every door has two names and two families. New couplets go up at New Year, and nobody agrees whose.
**You are a porter again.** You carry a ridge beam uphill through three ambushes. Under it you cannot jump, but when you turn, it sweeps eight metres and everybody on it. At the top, on the raised beam, waits Pei, who is loyal and knows only his own. Whoever falls off has lost.

- *New foe:* the **door bearer**, who carries the door of his lost house. Cuts from the front bounce. Dodge through him.
- *Choice:* whose name stands on the beam. The one you name keeps the road for you from then on, the other sends a challenger.

### 2. High Water

The lake is free, the ice in the river breaks and the gorge fills seven metres deep, on the night of the lamps. The way leads over roofs and boats. Two barges tear loose, one with the town's rice, one with its lamp oil. **You drop onto one and fight along it for 380 metres. The other is gone for good.**
One plank too many on the high bridge leads to the pier of the **Fourth Bridge**, which only Mother Ha remembers. A drowned man holds it: Yuan, who had a kite, and was on his way to somebody on the other side when the bridge was pulled in. The drowned go free by taking another in their place. In sixty years he never has. His blows go out and come back like tides.

- *New foes:* **rope bandits**, who snap a rope taut at your knees (jump, do not dodge), and the drowned, who drag you with the current.
- *Choice:* with the rice, porters block one end of the bridge in the last chapter. With the oil, you can set the river alight there.

### 3. The Sweepers

Suchen has stopped. Nobody told his monks. They still call the mist down. They aim at your floor and never at you, so you clear your own footing. Whoever stands in the mist for too long falls asleep.
**White Void Abbot Suchen.** He wants to see whether you can stand still without falling asleep. Mist floods the peak, one clear patch is safe, and he stands in it too. Then two patches, one each. At last he sits down, and whoever strikes gets it back. *Do nothing for three seconds, and he bows.* He gives the White Scale. This is the only fight in the game that is won by not striking.

- *New foe:* the **held blow**, a raised sword that waits for you to flinch. A stamp of the heel always comes just before it falls.
- *Choice:* leave one courtyard asleep under the mist, where no storm ever finds you, or clear it, and a garden with a duelling ground grows there.

### 4. Nine Seals

Much of what woke up at the lake has no owner any more, and somebody is buying it up. His red seals lie on the courts of the Academy, each as large as a room, and inside them no herb opens and no technique works. Each belongs to somebody, and a heavy foe who is lured through one breaks it.
**Seal Master Quan Shou** loves a thing without leaving it room. He stamps where you stand, and every stamp makes the court smaller for him as well. Shut him in with his own seals. He owns the first page of the oldest chronicle, and will not show it. He ends as keeper of the Academy's storehouse.

- *New foes:* **three beats**, blows from three sides in time with a clapper that plays them first.
- *Choice:* the lake belongs to the students, who then teach a twist, or to whoever looks, and travellers with duels come.

### 5. A Dark Night

Song Wan has slept. The guild votes for one night without lamps, and the forgotten come up the river for their names. A nameless one cannot be hurt until light shows who it was, and then many of them simply bow.
**Lamp Snuffer Song Wan.** Rested, quick, enjoying herself. The fight is a chase up the Unlit Tower: she puts lamps out ahead of you, you light them behind her. Whoever stands in light is seen and strikes hard, whoever stands in the dark strikes first. On the roof one lamp is left for both. She gives the Ever-Burning Lamp. One very long shape on the river has no name, and she is afraid to light a lamp for it.

- *New foe:* the **soaring moth**, five metres up. Go and get it.
- *Choice:* a dark night every month, with its own foes and stars, or never again.

### 6. The House That Holds

**Round Hills** is the only new region before the ending: red sandstone towers, tea terraces, and one great round house of rammed earth, in summer rain, everything shining like resin. Sixty years ago the White came down here first.
The house took everybody in, shut its one gate and pulled in the bridge, on the evening of the Dragon Boat festival. The mist closed over it. **Inside, it has been that evening ever since.** Nobody has aged, dinner has not ended, and everybody wears a five-coloured thread that is tied to somebody else.
Since the hour never changes, the region can open at any time of the player's year.

- **The cord.** The button for the Bridge of Ink throws a cord. You to a rock: lean back and be flung. Foe to foe: they share their balance. Foe to you: you are held too, and any cut frees both. Afterwards the hero can tie two foes together anywhere.
- **The dinner.** Nobody strikes a person who is eating. Every bowl heals, and lays a thread on you. *Stay*, or *Stand up*. Stand, and you run up four galleries and round the roof while the doors close behind you.
- **Boss: Matriarch Lian Shouyuan:** holding that forgot letting go. She ties you to her people: tie them to each other. All the threads of the house hold her up, and grow back when cut. *Lead her cord round the gate post, and her own pull brings the gate down.* She is spared.
  "I kept every one of them alive. For sixty years I have not let them see the sun. Young hero, open the gate."
- *Then the pier:* the gate is open, and her daughter Qiao walks across the Fourth Bridge, as young as on that evening. Mother Ha, who carried their notes as a girl, is old, and comes to see it. "You are late." "So are you." Yuan lets go of the pillar.
  The sixty years do not fall on those who come out. They stay as young as they were, in a world that went on without them. That is the price of the house.
- *New foes:* the **runaway cart**, which two men push and nobody can stop, and the **mender**, who gets a fallen foe back on its feet unless touched.
- *Choice:* the gate stays open, or gets a key, and you say who keeps it.

She gives the **threshold of the gate**, the stone over which nobody stepped for sixty years. It becomes the new stone on the peak. Until the region is built, Tao brings a stone at tier 9, and Qiao comes to the pier all the same.

### 7. His Own Line

Mo Lin lives on the Black Rock now, among everything he ever copied.
**Thousand Stroke Mo Lin.** He has sworn off copying, for both of you. An opening that you use twice running comes back at you as a stroke of black qi. One he has not seen for a while passes his guard. In the last phase he drops every copy: new blows, fast and fair, that nobody has ever seen. He gives the True Page: he has compared the ink of both chronicles and knows which one is older.

- *New foes:* pale wolves that sink into pools of mist and rise below you, and **echoes**, pale copies beside a true one. Only the true one leaves prints.
- *Choice:* tell him it is good, and he teaches his own sword art in public, or that it is his, and he sends you a new duel now and then.

### 8. Ten Thousand Blows

On the Fourth Bridge a stonecutter carves the true name into the new stone. It takes him one night and ten thousand blows of the hammer. Half the martial world traces its fame back to the Sword Saint, so its fighters come from both ends to break the stone. The stone rests on the pole that you have carried since tier 3. The pole breaks that night, and Tao mends it with iron. No boss, 25 minutes, the most foes at once in the whole story.
**Those you were good to come, one event each:** porters block an end with the beam, monks sweep a whole wave off its feet, the drowned pull three under, one rival fights beside you. If nobody comes, both ends stay open. Harder, and still to be won alone.
Then a quiet hour: a shrine, the open road, no fight that has to be fought. Only after that Nine Turns, and then the way under the mountain to Han Yong, as in [LORE.md](LORE.md#how-it-ends).

## The doings

| From | What | With your hands | Why the tenth differs from the first | Build |
|---|---|---|---|---|
| 4 | **Duel by appointment** | A note on a door. You choose place and hour, salute, and fight alone. The five masters, three rivals, and proud people you spared | They come with a new move of their own. Win, and it is yours to try | must |
| 3 | **Load** | The pole on your shoulder: run, but no sprint and no flight. **Each load is a weapon:** bees for whoever strikes you, iron that calls lightning, a bell stone that stuns. Four minutes | **What arrives stays:** a roof to run on, a bell, herbs. Three loads at first | should |
| 5 | **Storm on purpose** | Call a full cloud at a shrine you chose. Bolts strike foes too | The ground decides its shape, and what is struck stays struck | should |
| 6 | **Contested road** | Five posts. Take one for a house, for the other, or for nobody | The fights grow. All five held, and that road is over for good | could |
| 7 | **Trial Tower** | Sixty floors, one short fight each, a mark every five | At each mark you choose two twists of three | should |

Never doing a doing is fine.

**For the curious: three pockets in each region**, five to ten minutes each, never marked and never needed. Behind each stands one thing: a master, a foe that lives nowhere else, a sword's deed, a dye or a cut for the wardrobe. The five hidden masters sit in such places already. At tiers 3, 4, 5, 6, 7 and 9 one pocket is a legacy that can change your bloodline ([BLOODLINES.md](BLOODLINES.md)).

**How each system is met.** On the day it starts to matter, and by a person. When birth, storms and bribes begin is settled in `FATE.md`. The scenes: Lan feels your pulse. Fifth Qian kneels on a sack of salt with your own brotherhood's knot on it.
A small cloud follows you home, people take in the washing, and Rong the watchman politely asks you to stand elsewhere. Two houses want the road you walk every day. Whoever bribed a door meets the one whose place that was. Blind Liu says "you breathed left again", and at the next shrine sits somebody who breathes left.

## Enemies

Twelve new foes and habits, nearly all on bodies that exist already. They grow by company:

- **A band** is bodies, a place and one order from a captain with a flag: cover, ring, run for the gong, beat, give way, carry (an archer riding a stone guardian). When the captain falls, all lose four seconds.
- **Three rivals** come back at 5, 7 and 9. The third time your own deed decides: spared, one stands beside you.
- **Only the heart demon and Mo Lin turn your own style against you.** Everybody else brings something of their own.
- **Every blow that touches you can be deflected, and every warning is seen and heard** at least 0.4 s ahead.
- Story foes on the road stand 0 to 6 ranks below the player, whenever the chapter is played, and bosses at the same rank.

| | New for the middle | Must exist first |
|---|---|---|
| Not human | none | pale wolf, stone guardian, lamp moth, mist wraith, snake |
| Human | Pei, Yuan, Quan Shou, Lian Shouyuan, Qiao, 3 rivals: faces and clothes, one skeleton | all other foes, 3 bosses, 5 masters |
| Animations | about 120, with the snake's versions. Perhaps half can be bought | the hero's own, about 120 |
| Land | Round Hills: two scenes and one great house. One scene each for Upper Ferry, the Academy court and the Fourth Bridge. One tower floor, used again | three regions |
| Rules | loads, a moving floor, ground that is wiped, seals, light and dark, the cord, bands under orders | the fight |

## As a snake

Every chapter must be crossed by a snake before it counts as made. Its version of every kept move, and what grows on it between two evolutions, are in `BEASTS.md` and `data/beasts/`.
Animals are heard again after each first boss, and seen again step by step at tiers 5, 7 and 9: that is why a beast goes on.

| Chapter | The snake |
|---|---|
| Two Names | Two loops round the beam, the tail end sweeps. Pei is wound off it |
| High Water | Swims, bites from below the barge's edge, and may take the river the whole way |
| The Sweepers | Too long for the patch: pile up, or wind the only post, which is Suchen |
| Nine Seals | Long enough to lie across two seals at once and break them |
| Dark Night | Feels warmth in the dark. Up the centre post, a lamp in a coil |
| Round Hills | **It is the cord:** a loop on each of two foes. The cook of this house once ordered a snake for the feast, and has been waiting for it. "The cook ordered a snake sixty years ago. You are late" |
| His Own Line | Two bites are one opening. Wind, spit, spring and pile are others |

What the snake can learn about where it comes from, and where, is in LORE.md under "How the secret comes out". Before tier 4 nobody says "sword snake".

## Two players who say no

- **"I only want to fight."** *Fight on* stays the first line at a shrine. Fighting alone gives every lesson, in about the same time as everything else. The three chapters with treasures wait for the day the player wants the ending.
- **"I hate sects."** The road has a third side, nobody's. Whoever belongs to nobody is challenged by everybody.

## Prices

A lesson is the worth unit of a foe of your own rank. A person who only fights gets about 110 a minute, a guess that counts walking and dying.

- **A tier costs its minutes times 110**, so 8800 lessons in tier 3 and 22 000 in tier 9. In the browser game they cost 2700 and 5500, and it stays that way there, because it has no content for more.
- **Whatever is done for the first time teaches at least as well as fighting on.** A chapter, a walk, a won duel or a passed trial pays its share when it ends, once, at the player's own height. So nobody loses time by doing what is fun, and nothing can be farmed.
  The built reward for a first win at a new depth stays at an eighth of a level.
- No fight asks for more rank than the road to it pays.
- **Content sets the price.** If a chapter or a style is not made, its minutes leave `docs/data/pace.csv`, and the tier gets cheaper. Tiers that have nothing yet are short.
- All 600 ranks stay. The minutes are corrected after phish has played one chapter.

## How a return is built

1. **All visits to a region are drawn on one map before it is built**: closed gate, second path, high-water line, the barge's channel, the inside of the tower. The ground never changes afterwards. A route that was not planned from the first day is dear.
2. Light, weather and people are cheap. One bigger change for each visit, such as high water. A chapter's flood ends with the chapter.
3. **What stays** from choices and doings is a small thing without collision and one flag in the save, a dozen for each region at most. Only chapters switch the region.
4. **Chapter or Reclaim?** One "no" means Reclaim. Does the hand do something it did not do here before? Would the old way through fail? Can somebody say why the place changed, in one sentence with a person in it?
5. Light has to stay live. Baked light would make every visit pay for its own light again, so in `UNREAL.md` it should be the last way out.

## Order of making

Each step is played by a bot and by phish, as a swordsman and as a snake.

| | Step | What it tells |
|---|---|---|
| 1a | **The return test**, after phish's yes to the fight: the proof's 150 m at another hour, one path closed, one open, the door bearer | Does the same place feel new? **The whole middle rests on this** |
| 1b | One load through the same scene | Is carrying fun? If not, loads are cut, and the beam stays |
| 1c | Grey boxes: a moving floor, a cord between two bodies, the beam | Can we make the three hard things? |
| 2 | The valley, then Two Names on a Door | Tiers 1 to 3 |
| 3 | The Sweepers, one duel, Fifth Qian | Tiers 1 to 5 in one region |
| 4 | The gorge. Then the Inkstone. Then the small ending | A whole game from start to end, with low prices for the tiers that have no chapter yet |
| 5 | His Own Line, before the rest, because rushed last stretches are what this genre is blamed for | |
| 6 | A Dark Night, then High Water | |
| 7 | Round Hills: the great house first, terraces and sling route after | |
| 8 | Ten Thousand Blows, Nine Seals, the contested road | |

**We found no loved action game whose middle is mostly returns.** If the return test fails, drop whole chapters with their price instead of thinning them all, and spend the work on a second new region.

**Cut first:** Nine Seals · the contested road · the terraces of Round Hills · Ten Thousand Blows · Round Hills whole.
**Hold on to:** the beam, the barge, a move from every chapter, the pier, and that everything stays. In Round Hills, the dinner.

## Open

- Names and story are agreed with the lore thread, and not yet judged by phish or a native reader.
- The number of styles, and how many steps one holds, wait for the thread that designs them.
- The man who waits at a bridge pillar comes from Weisheng in the *Zhuangzi*, which the lore thread has checked.
- The long papers are in the project's shared folder under `journey/papers/`.
