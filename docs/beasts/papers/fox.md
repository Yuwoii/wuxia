> **Working paper, not the rules.** It still speaks of a painted world, which phish gave up on 2026-12-23. Written before the five starters were joined. Where it differs, [BEASTS.md](../../BEASTS.md) and [the tables](../../data/beasts/README.md) win: two forms of each starter were cut, the asks for marks and some conditions changed, the engine is now Unreal on PC. Useful for exact numbers of moves, crossings, cameras and sources.

# 狐 Fox: the one they believe in

*A small, low, very quick animal with a short bite, whose best weapon is its enemy's opinion of where it is. Numbers are first guesses in the units of `tuning.ts`, at equal rank. "Human" means the hero as built.*

**The picture behind it.** People believe in outlines. Beasts are painted 沒骨, without one. So when a fox lies, it leaves behind **a fox drawn in outline**, and everybody strikes at that. The real fox is the soft wash beside it. So even on a phone, in a crowd, *you* always know which one is you.

## 1. The body

**Size.** Shoulder 0.55 m, length 1.1 m plus a 0.7 m tail. Radius 0.35 (human 0.45).

**The first ten seconds.** Push the stick: it is at full speed in 0.15 s. Pull it round: the hind legs overtake the front, the tail swings out as a counterweight, and it goes the other way in 0.25 s without stopping. Hold Strike in long grass: ears forward, haunches wiggle, and it goes up in an arc and comes down **nose first** on whatever was rustling. That toy must be fun in an empty field before anything else is built.

| | Fox, stage I | Human, Dust |
|---|---|---|
| Walk / run / swift | 4.4 / 9.0 / 12.6 | 4.6 / 8 / 12 |
| Jump | 8.4, the same height as a mortal | 8.4 |
| Dodge | 0.34 s at 15 m/s (5 m), safe 0.22, cooldown 0.2, a second hop may follow at once | 0.42 s at 14.5 (6 m), safe 0.3, cooldown 0.28 |
| Chain | 4 bites, 52 in 1.9 s (27 a second), balance 54 | 5 cuts, 89 in 3 s (30 a second), balance 94 |
| Reach | 1.7 m | 2.9 m |
| Health / qi | 85 / 40 | 100 / 40 |

**Camera.** 1.1 m up and 4.2 m back when alone, so grass is high and the world is large. With three foes or a boss alert it rises to 2.6 m and 6.5 m, so that every danger mark on the ground is seen.

**Buttons**

| Button | Stage I |
|---|---|
| **Strike, tap** | Nip, nip, rake, twist: 7, 7, 13, 25. Each bite lands a little further round the foe, about 40°, so the chain *circles*. After four you stand at the flank |
| **Strike, hold** | 撲 **Mousing leap**, held 0.24 s: 5.5 m in a high arc. 22 damage, balance 35, radius 1.2. In the air: the same dive, straight down |
| **Dodge** | A flat hop. It goes *between the legs* of anything taller than 1.6 m |
| **Guard** | 留尾 **Leave the tail** (below). Held without a tail: lie flat; arrows and spit pass over, everything else hurts at 70% |
| **Technique 1** | 狐火 **Foxfire** (qi 14, 0.4 s, thrown 12 m): 18 damage. The flame sits on the foe for 4 s, and **one other foe takes him for you**. |
| **Technique 2** | 借面 **Borrowed face** (qi 24): you look like the last foe you bit for 6 s, or until you bite. Common foes let you walk among them. The bite that ends it counts double. A boss sees himself: his next blow hangs 0.5 s longer at its height |
| **Technique 3** | 狐鳴 **Fox call** (qi 38): your voice comes from a place up to 18 m away. All common foes within 14 m turn that way for 2.5 s, balance −14. (狐鳴 as in 史記, where a staged fox's cry starts a rebellion) |
| **Great art** | 狐嫁女 **The fox wedding**: a procession of gauze lanterns, horns and gongs crosses the field, 22 m, 2.6 s. Foes are swept along in it and set down **facing one another**. 215 damage in all. |

The great art fills from foes' blows that hit a lie (+9), late lies (+16) and bites (+1.2).

### The signature: 信 what they believe

Every foe has **one place where it believes you are**. A thin ink thread runs from its eyes to that place (at most six drawn, attackers first). Usually it ends at you. A fox can move the other end.

1. **Guard leaves the tail.** The tail comes off as a false fox in outline, where you stood. You slip 3.2 m the way the stick points, low and unseen for 0.6 s. Foes within 14 m whose thread was on you now hold the false one.
2. **A fooled foe strikes at the lie, and the blow is real.** Any *other* foe in its shape takes double damage and balance, three at most. A guardian's slam (30) does 60 to a bandit (42). It counts as your deed and teaches you in full.
3. **Alone, a fooled foe strikes nothing:** it loses 30 balance and recovers 0.4 s slower. This is the boss half of the rule.
4. **Bites on a foe who believes something else count ×1.4.**
5. **The tail is the charge.** While it is out you are visibly a bobtailed fox. It grows back 3 s after the lie ends, or at once after four bites.
6. **Doubt 疑.** A foe who struck a lie is wary for 4 s (the thread turns dry and broken) and ignores a lie left early. **A late lie, left in the last 0.25 s before the blow, is always believed**, and gives the tail straight back. Guard must have rested 0.35 s, as for deflecting.
7. **The more tails, the less each is worth.** A lie stands 6 s from a fox with one tail, 4 s with two or three, 2 s with nine.

A beginner drops a fox and runs. A good player asks: where must I stand so that his blow goes through *them*?

**Different noses.** Wolves sniff: a lie holds them half as long. Moths and husk lanterns prefer foxfire to foxes. Guardians believe longest and turn slowest. Drafts 白描, themselves pure outline, never strike a false fox: they stand next to it like a relative, facing nobody. Liu No-String is blind: outlines are nothing to him, but the fox call is everything.

**With friends.** A lie never turns a foe's blow onto a player's side: friends inside a fooled blow take nothing from it. Fooled foes show friends their backs, and every player sees which fox is false.

**Bad at:** reach; standing its ground (no true block); open ground against a lone archer; single foes without patience; being caught, as 85 health and small bones mean three clean hits.

## 2. The eight crossings

| | Answer | Feel |
|---|---|---|
| 1 Walk | Trot, squeeze, slip under | One paw in front of the other, a single line of prints |
| 2 Leap | 蹬尾 The second jump pushes off its own tail (13.6, then 12.4) | The tail slaps down like a hand on a table |
| 3 Deep water | 聽冰 Each paw lays a plate of thin ice; stand 1.5 s and it cracks | Head cocked, a note under every step, rising before it breaks |
| 4 Flight | 踏火 Foxfires light under the paws and it gallops on them (21, fast 34). Stand still: one flame, slowly sinking | Not flying. Running, where there is nothing |
| 5 Lit lamp, 52 m | 鑽燈 It dives into its own flame, and the lamp sneezes out a fox | The lamp burns blue for five seconds and is embarrassed |
| 6 Gap, 24 m | 換尾 It throws the false fox across, and then decides that *that* one was real. The one left behind is an outline, and fades | A jump cut, with a wink. |
| 7 Snow | 鑽雪 It dives in and runs beneath the powder, a travelling ridge with two ears, and breaches over the crack | A porpoise. |
| 8 Sketched stairs | 當真 It walks up as if they were real. For 13 s the outline is too polite to object | Prints ink the line in, step by step |

Limits follow `ECHO`, `PAINT`, `RIDE` and `LINE`, so no gate opens early.

## 3. The graph

Marks are counted among the last stretch: 10 marks before II, 30 before III, 50 before IV and V. The window slides, so a condition missed today can be met tomorrow. A form stays playable to rank 600: evolving is an offer. 〔I〕 is the *inherited* trait.

```
I    野狐
II   斑狐 ───────── 紫狐 ───────── 玄狐
III  戴髑(斑紫)  朱獳(斑紫)  吐丹(紫)  假虎(斑玄)  聽冰(玄紫)
IV   胡博士(髑丹)  四相公(髑獳)  獙獙(獳丹)  乘黃(虎冰)  首丘(冰虎)
V    九尾(博士 獙獙 乘黃)  天狐(博士 四相公 獙獙)  疥狐(首丘 乘黃 四相公)
```

### I

**`wild` 野狐 Wild Fox.** *Body:* thin, big ears, one tail as long as itself. *Rule:* everything above. *〔I〕 Light Sleeper:* a foe about to strike from outside the picture shows its thread at the edge. *Price:* none, and nothing to boast of. *Condition:* birth. *Lore:* the wash was still wet, and someone's sleeve went through it. OURS.

### II

**`motley` 斑狐 Motley Fox** · from 野狐. *Body:* patched coat, two thin tails. *Rule:* **the lie moves.** The false fox runs on the way you were running, and foes run after it. Two tails, so two lies. *〔I〕 Legs of its own:* your first lie in a fight runs. *Price:* a lie in motion breaks after 3 s, and bites do 10% less. *Condition:* 影 4, and make one foe strike another. *Lore:* it studied until it could argue with a minister. It should have stopped at winning. SOURCED (搜神記 18, Zhang Hua).

**`purple` 紫狐 Purple Fox** · from 野狐. *Body:* the tail stands up like a brush, with a spark at the tip. *Rule:* **the tail strikes fire.** Every fourth bite, and every tail that comes back, throws a foxfire without cost. *〔I〕 Tinder:* a foe hit from behind catches foxfire. *Price:* it shines: a lie left within 3 m of your own fire is not believed. *Condition:* 息 4, and foxfire on three foes in one fight. *Lore:* hikers report a lamp that is always one hill further. SOURCED (酉陽雜俎 15).

**`black` 玄狐 Black Fox** · from 野狐. *Body:* heavy shoulders, one enormous bushy tail. *Rule:* **the tail is a limb.** Guard held swings it: a true block to the front 1.8 m wide, and a swat on release (16 damage, balance 40). Tapped, it still leaves a lie. *〔I〕 Heavy Tail:* the dive's radius becomes 2.2 m. *Price:* no double hop; the tail takes 6 s to come back, and for so long you have neither shield nor lie. *Condition:* 牙 and 皮 together 4, and break a stone guardian's balance. *Lore:* from the mountain where everything is black. It thinks other foxes overdressed. SOURCED (山海經 海內經: a dark fox with a bushy tail).

### III

**`skull` 戴髑狐 Skull-Wearer** · from 斑狐, 紫狐. *Body:* a human skull worn like a hat, slightly too large. *Rule:* **borrow a face and one blow.** Technique 2 on a common foe who is down keeps his face as a mask: you may use *one* of his attacks from it (a guardian's slam, an archer's shot, a blot's leap) as your technique 2, at his numbers, until you take another. *〔I〕 One Good Impression:* a borrowed face outlasts its first bite. *Price:* **it must not fall.** A hit knocks the mask off, and you must pick it up. Bosses' faces do not fit. *Condition:* 影 12, 息 6, and on the height over the gorge town, bow to the north, then reach the quay without being struck. *Lore:* the Dipper has seen this done well twice. SOURCED (酉陽雜俎 15).

**`fin` 朱獳 Zhuru** · from 斑狐, 紫狐. *Body:* low and long, fish fins at the elbows, a tail like a fan. *Rule:* **the water lies for you.** Technique 1 becomes a spat pool, 4 m across, for 8 s (two at most). While you stand in it, foes believe your *reflection*: they strike the point opposite you, mirrored across the pool's centre. Dodge from one pool comes up in the other. *〔I〕 Wet Paws:* the first dodge after leaving water or ice is safe to its end. *Price:* no foxfire, and a tail left on dry ground lasts half as long. *Condition:* 遊 12, 影 6, and swim the gorge from the quay to the stone of names among the floating lamps, putting none out. *Lore:* where it is seen the country is afraid. Nobody has asked it. SOURCED (山海經 東山經).

**`pearl` 吐丹狐 Pearl-Breather** · from 紫狐. *Body:* slim, chin always lifted, one bright bead in front of the mouth. *Rule:* **your life is a second body.** Technique 3 breathes the pearl out. It flies where you aim, hangs there and burns whatever is near (12 a second, 2.5 m). Again: it returns *in a line through everything between*, 40 damage. Foes may believe in the pearl instead of you. *〔I〕 Held Breath:* standing 1 s without striking doubles the next technique's size. *Price:* while it is out you deal half with bites, and a blow that hits the pearl hurts you. *Condition:* 息 14, and give your fire to the Height Beacon. *Lore:* breathe it out, breathe it in. The moon has never once kept it. SOURCED (聊齋 1, 王蘭); as a fighting style OURS.

**`tiger` 假虎 Tiger's Usher** · from 斑狐, 玄狐. *Body:* a small upright fox, and *behind* it the outline of a tiger, five times its size. *Rule:* **they believe what is behind you.** The false tail stands at your back as a tiger. Common foes in front of you hesitate a second before each blow and give ground as you walk, so you *herd* them, off ledges or into a guardian's slam. Hold Guard: the tiger roars once, balance −45 in front. *〔I〕 Good Company:* foes facing you and a strong foe or friend behind you hesitate too. *Price:* seen from behind, there is no tiger. One hit and it is gone for 8 s. Bosses only blink. *Condition:* 皮 8, 影 8, and lead a stone guardian into a band of three, so that they give ground or fall to it. *Lore:* the tiger was told that everyone ran from the fox. He checked. SOURCED (戰國策 楚策一, 狐假虎威).

**`ice` 聽冰狐 Ice-Listener** · from 玄狐, 紫狐. *Body:* head low and turned, one ear on the ground, one forepaw always lifted. *Rule:* **step onto the blow.** Each windup sounds as a note that rises to the strike. A dodge *towards* the foe in its last 0.25 s lands you on the weapon and up to the shoulders for 1.5 s: free bites, and **other foes strike at you up there and hit him.** *〔I〕 The Lifted Paw:* after standing still 0.4 s, the next dodge is safe 0.08 s longer. *Price:* one tail, and lies are believed only when late. *Condition:* 影 10, 牙 6, and cross the valley lake to the island and back without once breaking the ice. *Lore:* the carts wait at the river until it has crossed. It charges nothing, and is sorry about that. SOURCED (水經注 5, after 述征記).

### IV

**`doctor` 胡博士 Doctor Hu** · from 戴髑狐, 吐丹狐. *Body:* upright, white brows, scholar's cap, a book; three small foxes in a row behind. *Rule:* **pupils.** Your three tails sit down where you leave them and *stay* (one blow each, no 4 s limit). Whatever technique or fourth bite you do, each repeats 0.6 s later from where it sits, at a fifth of the strength. *〔I〕 Repetition:* your last lie repeats your next technique once. *Price:* two legs: run 7, no double hop. Pupils do not follow you. *Condition:* 息 18, 遊 10, and read all eight stones of the gorge, where it is always the Double Ninth. *Lore:* on the Double Ninth, climbers heard a lecture under the ground. The class ran. The teacher finished his sentence. SOURCED (搜神記 18; the last sentence is ours).

**`fourth` 胡四相公 The Fourth Master Hu** · from 戴髑狐, 朱獳. *Body:* nothing: footprints, a dent in the grass, a hanging tail-tip, a cup that lifts itself. You see a pale wash. *Rule:* **nobody has seen you.** Foes know you only by sound. Walking is silent; running, bites and landings leave a ring where they happened, and foes believe *the last ring*. *〔I〕 Good Manners:* the first 2 s of any fight you are unseen. *Price:* no false foxes at all; one hit and you are visible for 5 s. *Condition:* 影 22, and end a whole band without one of them ever aiming at you. *Lore:* a most generous host. The guest asked to see him once, and it was the last visit. SOURCED (聊齋 4, 胡四相公).

**`drought` 獙獙 Bibi** · from 朱獳, 吐丹狐. *Body:* a fox with a goose's wings, always slightly surprised by them. *Rule:* **a fighter of the air.** Hold Jump to glide; a dodge in the air is a wingbeat, three before landing; mousing leaps chain from foe to foe without touching ground. Your shadow is the lie: foes on the ground strike at the *shadow* while you are above 3 m. *〔I〕 Hot Wind:* once per leap, a second dodge in the air. *Price:* drought: herbs heal you half, and on the ground you have one tail and 15% less health. *Condition:* 遊 16, 息 12, and strike down three foes between leaving the ground and touching it. *Lore:* where it is seen, great drought. It only came to look at the river. SOURCED (山海經 東山經).

**`steed` 乘黃 Chenghuang** · from 假虎, 聽冰狐. *Body:* 1.3 m at the shoulder, two horns on its *back*, a long neck. *Rule:* **they aim at the rider.** The tail sits on your back as a false rider. Shots and sweeps go for it, over your head, unless you stand still. You fight by running through: ram 30, balance 60, wheel, again. A friend may truly ride, and fights from up there. *〔I〕 Sure Back:* the first hit after a full second of running only staggers. *Price:* it cannot squeeze between legs, cannot hide, needs 6 m to turn; and a circle strikes horse and rider alike. *Condition:* 遊 14, 皮 14, and carry Young Tao's load from the village to the Bamboo Shrine without being struck. *Lore:* whoever rides it lives two thousand years. Nobody asks what the horse gets. SOURCED (山海經 海外西經).

**`mound` 首丘狐 Fox of the Mound** · from 聽冰狐, 假虎. *Body:* plain, grey at the muzzle, one good tail. *Rule:* **one lie, and it is the other way round.** Tap Guard: this is home, a small mound. Tap again, anywhere within 20 m: *you* are at home, and what stands where you were is the false one, with every thread still on it. *〔I〕 Home:* after a fall or a crossing gone wrong you stand at your last mound. *Price:* one tail, and nothing else at all: no fire on bites, no beast, no wings. A mound must rest 5 s before it can move. *Condition:* any one kind of mark at most 20, and go back to the milestone 千里 where the road began, and sleep beside it. *Lore:* a fox dies with its head towards its hill. The Rites call this humane. It has not planned on dying. SOURCED (禮記 檀弓上).

### V

**`nine` 九尾狐 Nine-Tail** · from 胡博士, 獙獙, 乘黃. *Body:* everyone knows it: a wheel of tails, 3 m across. *Rule:* **too famous to lie.** The tails are limbs: each strikes a different foe after your bites. Guard sends out *all* of them: for 2 s every foe near sees a fox beside its neighbour. The call is an infant's cry, and carries 30 m. *〔I, to old skins〕 A Name:* common foes a tier below you kneel at sight. *Price:* **foes begin every fight wary**, and only a late lie is ever believed. You are a large target, and each hit costs a tail (shorter reach, fewer blows) until a kill returns it. *Condition:* no kind of mark above 18, and fool nine different kinds of foe. *Lore:* it is in the book. That is the trouble. SOURCED (山海經 南山經).

**`heaven` 天狐 Heaven's Fox** · from 胡博士, 胡四相公, 獙獙. *Body:* narrow, gilt line along the spine, one long tail that ends in the air like an unfinished stroke. *Rule:* **point, and that is the fox.** Guard with aim, up to 22 m: a lamp, a boulder, a pillar, *a foe* becomes what the chosen foe believes in. You leave no false body. A blow into stone or iron costs him 45 balance instead of 30. *〔I, to old skins〕 A Thousand Li:* each foe's next blow is named by its seal over its head. *Price:* one foe at a time, and the others see you perfectly well. And no slip: you stand where you stood. *Condition:* 影 16, 息 16, and on the last stick of ink let the Copyist strike the fox that *he* drew. *Lore:* at a thousand years it is on terms with heaven, and does errands in the palaces of sun and moon. SOURCED (玄中記 in 太平廣記 447; 酉陽雜俎 15).

**`mangy` 疥狐 Mangy Fox** · from 首丘狐, 乘黃, 胡四相公. *Body:* **no tail.** Patchy, one ear bent, scratching. *Rule:* **it has stopped lying, and nobody believes it.** Stand still 0.5 s and every foe takes the *real* fox for the false one: its next blow goes to the empty place 2 m behind you, where a clever fox would be. Then you bite, ×1.8. *〔I, to old skins〕 Not Impressed:* what frightens or shouts does not slow you. *Price:* no tail, so no false foxes, no fire from it, no slip. Once per foe every 5 s, and **circles do not care what anyone believes**. *Condition:* 皮 16, 牙 10, and beat any boss at your rank without leaving a single tail. *Lore:* they set five or six hounds on it. The hounds would not go, and the fox did not run. SOURCED (酉陽雜俎 15; the rule is ours).

**Keeping it honest.** `tools/builds.ts` needs a fox bot that drops lies blindly and one that drops them late. Foes' blows on foes, all sources, may supply at most half of a fight's damage against a band. Stage V inheritance only works if old skins may take a trait from a later one; the lead should decide.

## 4. Three to film, and five to fight

1. **The guardian's slam.** Four White Sleeves and a stone guardian in the bamboo. The thread swings from fox to outline. The slam comes down. Four hats on the ground, and a bobtailed fox trots through the dust, its tail growing back.
2. **Snow.** A ridge with two ears tears down the long slope of the Inkstone, dips, and a fox breaches over the crack against the moon, shedding powder.
3. **The mangy fox and the last stroke.** The Copyist winds up his one own line, 44 m long. The fox sits down and scratches its ear. The stroke goes through the snow two metres behind it.

| Foe | In this body |
|---|---|
| **Abbot Suchen** | The easiest to fool, and it is in character: an outline out of place is one more thing to tidy. He goes for the false fox *first*. But his slam wipes everything within 7 m, lies too. |
| **Song Wan** | She follows light. Foxfire on the ground draws her lance; she snuffs it, and for that half second her back is yours. Never stand between her and it. Her toll (7.5 m) punishes greedy biters. |
| **Mo Lin** | He copies your lie: his false fox is perfect, *outlined*, and a trap you can read at once. In the last phase there are two of him, and you find the real one by where the ink has no edge |
| **Liu No-String** | The exam. No lie works on him. Stand still and he waits. Call from behind him and he draws at the sound: a 12 m dash into nothing. |
| **Seal bearer with drafts** | A comedy of manners. Drafts gather round the false fox like cousins; the bearer stamps it, and them. |

## 5. Self-criticism

**Challenges to the frame and the build**

- The human Way 留影 already makes common foes fight a shadow. The fox goes further (placed on purpose, foes hurt each other, works on bosses, tail as charge), but the two *will* be compared. I would change that Way.
- The storm before each tier has no eyes, so there a lie is worth nothing. I would let lightning take the false tail for a tree.
- Two bodies per fox means animation cost. The outline fox shares the rig, so it is cheap; 乘黃, 獙獙 and 胡博士 each need their own.

**Weakest three.** *朱獳:* mirrored strikes may read as noise on a phone; if so, cut to "pools hide you". *胡博士:* placing three pupils is slow in fights that move, and bosses move. *九尾:* with a price this honest, some will be angry that the famous form is not the crown. The book must say so first.

**The must-pick.** 首丘狐: escape and lie in one tap, no upkeep. If it wins everywhere, raise the 5 s, not the price list. *Legs of its own* (斑狐) is the likely must-carry trait. Runner-up: 聽冰狐 in duels; bosses must allow the ride only once in 6 s.

**Conditions at risk.** Nobody would guess 天狐's (make Mo Lin strike his own drawing) without the book; it must be drawn there. 胡博士's eight stones are a chore for anyone who does not read; they count from the first visit. 朱獳's swim needs lamps with a collision that do not exist yet, and 乘黃's needs a load to carry. 假虎's guardian may not follow so far; its leash wants checking. "Fool nine kinds" may mean a hunt, so the book names who is missing.

**What I do not know.** Whether the thread from the eyes is clear or clutter with six foes. Everything rests on it. The first prototype should be one field, three bandits, one guardian, one tail.

**Sources.** Text seen on Chinese Wikisource today: 山海經 東山經 and 南山經, 酉陽雜俎 15, 太平廣記 447, 搜神記 18, 禮記 檀弓上, 聊齋 1 and 4. Only through search summaries: 山海經 海內經 and 海外西經, 水經注 (juan 5 from memory), 史記 陳涉世家. From memory, not opened: 戰國策. Lore lines are paraphrase or ours, never quotation; check the last two groups before any line is shown in the game.
