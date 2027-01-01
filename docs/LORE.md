# Lore and style guide

phish on 2026-12-23: "a lot of wuxia stuff and lore and very chinese. VERY chinese."

How to write names and texts: [WRITING.md](WRITING.md).

This is what the world is, why it is that way, and how to add to it. The texts themselves live in `src/lore/`.

## The title

**Jiansheng: Path of the Snake**, 《劍聖：蛇之路》. phish picked the English title for the Steam page on a card on 2026-12-26, and the game follows. The Chinese is Claude's, and no native reader has checked it.
Before that it was *Path to Eternity* 永恆之路 (phish, 2026-12-23: "working title for now"). *The Unpainted Peak* 未竟峰 is the browser game, which is on hold and keeps its name.

- **劍聖 jiànshèng** is the sword saint, the usual word for the greatest swordsman of an age. **劍蛇 jiànshé** is the sword snake. phish wants the play on the
  two, because a novel about a snake is what started this game.
- **How well it works.** In pinyin only *-ng* separates them. In speech the tone differs too: *shèng* falls and *shé* rises. So it is a near miss that somebody
  can mishear or miswrite, and not a pun that a Chinese player hears at once. The story is built on exactly that: history heard it wrong. See [the story](#the-story).
- **Sword snakes are real.** 劍蛇 is the Chinese name of *Sibynophis*, a genus of small snakes without venom. The Chinese species is 黑頭劍蛇.
- **Saint and snake now stand in one title.** That may make a player wonder, and it gives nothing away: the snake in it is the one you play. The words "sword snake" still stand nowhere before tier 4.
- **永 and eternity stay in the story:** the eight strokes, the White, and tier 20, 永恆至尊, Eternal Sovereign.
- **On a logo:** 劍聖 large and 蛇之路 small. Traditional characters, as everywhere. On screens the title is in English letters.
- 劍聖 and 蛇之路 are ordinary words. Nobody has checked the title for trademarks, which a release needs.

## The idea: a real world with a lie at its root

phish chose this on 2026-12-23, on a card: "Real world, sword snake legend". **The world is not a painting.** Mountains, towns, clans and people are as real as in any wuxia novel.
What follows is Claude's draft of the story, and phish has not judged it yet.

*The texts in `src/lore/` and the browser game still tell the older story, in which the world was a painted scroll. That game is on hold and stays as it is. The older version of this page is in git at `5f69a76`.*

**In one sentence:** everyone worships the first Sword Saint 劍聖, and he was a murderer. His teacher was a sword snake 劍蛇.

- **Swordsmanship is one character.** 永, "forever", holds the eight strokes that all writing is made of (永字八法). The House of Yong fights with them, and each of the eight realms teaches one.
  The oldest dictionary says that 永 shows a long, winding river (《說文解字》). In our world it shows a snake.
- **What lasts is what changes.** A snake grows old, sheds its skin and goes on. A teacher dies, and the art goes on in the pupil. That is the path to eternity. Everybody who tries to hold on to things as they are makes them worse.
- **The White** is eternity gone wrong: a cold mist in which nothing ages, moves or remembers.

## The story

**Seven hundred years ago** a great snake lived on the peak above Ferry Village. It moved so well that its track in the snow was a perfect sword art. A young woodcutter, **Han Yong 韓永**, copied the track with a stick, and the snake let him.
It taught him seven strokes. The eighth, it said, he would see when it had finished its last shedding and became a dragon.

Han Yong could not wait. He was afraid that it would fly away and leave him with half an art. While it lay blind in its old skin he killed it, with a stroke of his own. That became the eighth stroke of his school, 磔, a word that also means to tear a body apart.
He came down with a sword and a sword art. When people asked for his teacher he told the truth once: *jianshe*, a sword snake. They heard *jiansheng*, sword saint, and bowed. He never corrected them. He founded the House of Yong and carved seven strokes into the peak.
People still say that he was too modest to carve the eighth. In truth he could not bring himself to do it.

**The shedding never ended.** The snake was dead, and its old skin went on growing under the mountain. Han Yong pinned it down with his sword, and that held for more than six hundred years.

**Sixty years ago** two friends of eighteen climbed the peak to see the Sword Saint's blade. They pulled it out. Their names were Wen and Suchen. The White came up behind them, and the first villages were gone that week.
Wen kept the sword and said nothing. Suchen had read what was scratched into the rock beneath it, went into a temple, and said nothing either. They still drink tea together every Double Ninth, or did, until the White reached the valley.

### The White 白霧

- It is cold and quiet, and it creeps in low like a skin over the land. Colours go first, then sounds, then names.
- **Whoever is lost in it sleeps.** They do not age. When the White goes back they wake up and think that it is still the same evening. So every place that the hero frees comes back with its people, some after a week and some after sixty years.
- Lamplight, fire and moving water keep it off. So Lantern Gorge burns ten thousand lamps.
- **It lies in layers.** To clear a place is to drive back the uppermost one. Below lies an older one with stronger things in it. Going back to a region one layer deeper is called **Reclaim**, which was "repaint" (重繪) before. The rules do not change.
- Things that have slept in it too long come out pale and hostile: wolves, guardians, shades.

### The three regions

Each boss wants to stop time, for a good reason. Each is spared.

1. **Ferry Village and its valley 野渡.** Abbot Suchen of the White Void Temple lets the White come down. The martial world was built on a murder, he says, and in the White nobody is hurt any more. He is not cruel, he is tired of guilt.
   The hero beats him on the peak and drives the White out of the valley.
2. **Lantern Gorge 萬燈峽.** The lamps must never go out. Song Wan has kept the last one for nine nights without sleep, and her father scolded her for her handwriting. She puts the lamp out. One night of rest for her is a night of White for the whole town.
3. **The Inkstone 硯池**, a black lake where it has been winter for years, because the White holds the season still. Mo Lin of the Black Pool Academy copies everything before it is lost, sword arts too, and has never made anything of his own.
   He also copied the oldest chronicle, twice. In one copy the first line says 劍聖, in the other 劍蛇, and he no longer knows which of them is true. This is the first time that the player hears of it.

**The human hero** is a porter with no name, member of the Carrying Pole Gang. Never say "chosen". Anybody could have done it.
**The snake hero** hatched from the last egg on the peak, was caught, and wakes up in a crate on its way to a cook. It does not know whose child it is, and nothing about it looks special.

The two begin again what began on the peak, a person and a snake. That is also why playing together fits this story: in the first pair one killed the other, and this pair can do better.

### How the secret comes out

Nobody explains it before the end. The player can work it out, and each step also makes sense to somebody who has not.

| Tier | Where | What there is to see |
|---|---|---|
| 1 | Ferry Village | The statue of the Sword Saint wears a robe down to the ground. No statue in the land shows his feet. The House of Yong bows before a fight with the whole body, low and to one side |
| 2 | The peak | Seven strokes in the rock, each as wide as a cart. No sword is that wide |
| 3 | Lantern Gorge | The oldest lantern in the New Year procession is a dragon without horns or legs. The Songs say that the frame maker was poor |
| 4 | The Inkstone | Mo Lin's two copies. In the fight he asks: "Saint or snake? Tell me which one I should copy!" |
| 5 | The peak | Suchen gives the hero a white scale as large as a hand and says: "Ask Wen where I got it". In the back yard of the House of Yong the ghost of Ping Yanqiu asks Elder Wen: "Where is the Saint's sword? It was on the peak when I died." Wen looks into his cup and does not answer |
| 6 | The Academy | Quan Shou the collector owns the first page of the chronicle and will not show it |
| 7 | The Unlit Tower | On the dark night the forgotten dead come for their names. One very long shape has none, and Song Wan lights no lamp for it because she is afraid |
| 8 | Round Hills | People who have slept for sixty years still know the old nursery rhyme, in which a snake teaches the woodcutter |
| 9 | The Inkstone | Mo Lin has compared the ink. The snake is the older one, and the saint was written over it |
| 10 | Ferry Village | Elder Wen tells the rest |

For the texts of skills, clans and beasts this is a secret. The words "sword snake" stand nowhere before tier 4. Among beasts, some older snakes know a story and stop halfway.

## How it ends

phish on 2026-12-23, asked whether the story should end around tier 10 or at tier 20: "tier 10 it is then".

**1. Safe for now.** After Mo Lin the White has left all three regions, but only its top layer. It will come back, because nobody has touched the cause. So the hero returns to places that woke up, and drives it deeper. The spared bosses live there. They fight as practice, and are glad to lose.

**2. Four gifts, from four people.** The first three come after a rematch in a region that is reclaimed at least that deep.

| Tier | Gift | From | What it is for |
|---|---|---|---|
| 5 Spirit Core | **White Scale** 白鱗 | Abbot Suchen, who hid it for sixty years | The White opens before whoever carries it |
| 7 Great Grandmaster | **Ever-Burning Lamp** 長明燈 | Song Wan, who has slept | Light under the mountain, where no other flame burns |
| 9 Martial King | **True Page** 真本 | Mo Lin, who has compared the ink | Proof of what was written first |
| 10 Martial Saint | **The carrying pole** 扁擔, mended with iron | Young Tao, who said he would look after it | Something heavy has to go up the mountain |

**3. The new stone.** Round Hills gives the stone: the threshold of the gate that was shut for sixty years. On the Fourth Bridge a stonecutter carves the true name into it, one night long, with ten thousand blows. People come to stop them, because half the martial world traces its fame back to the Sword Saint.
Those you were good to come to help. The pole breaks that night under the stone, and Tao mends it. If this chapter is not built, Tao brings the stone along with the pole.

**4. Nine Turns.** The storm into the tenth tier is 九轉, the old alchemists' word for an elixir refined nine times. It can be passed before or after the gifts.

**5. Under the mountain.** Elder Wen confesses at his table, with the third cup in front of him. Then the hero carries the stone up the peak. At the top the White opens, and the lamp shows the way down to the bones, a kilometre of them.
There stands **Han Yong**, the last boss: the first thing that the White ever took, still young, still guarding his secret. Everyone has called him Sword Saint for seven hundred years, and he has not had one quiet hour. He fights with the hero's own school, seven strokes and the killing eighth.
The three spared bosses hold back the White meanwhile, each on one side of the peak.

**6. The eighth stroke.** He kneels, and asks for the stroke that he used. The hero gives him the true one. It is the press at the end of 永, in which the hand opens and lets go. The old skin tears from one end of the land to the other, and the White slides off the mountains like a slough.
For a moment a dragon stands in the sky, as long as the valley. Then it is gone, and it is raining. The sleepers wake up.
Han Yong takes the chisel and writes the second line on the new stone himself: *My teacher.* Then he is old, and then he is dust.

**7. Dinner.** Everyone eats at Aunt Qiu's, and the small debts of the story are paid: the three tiles, Tao's very large dinner, the third cup on Elder Wen's table, chilli for the abbot. On the last picture the new stone stands on the peak. 劍蛇, it says, and under it there is room for one more name.

**As the snake.** The same way and the same gifts. The human stone is a riddle to it, but the scratches under the sword are a track, and it can read them: the last thing that its parent wrote. Tao walks one step behind with the stone on the pole. Han Yong sees it come and thinks that his teacher has come back.
His eighth stroke strikes true, and the skin that it cuts is empty. The snake has shed. That is the true eighth stroke, and nobody has to be taught it who can do it.

**As fox, tiger, spider or bird.** Every beast can read a track, so they read the scratches too: the last words of the snake that their old ones told them about. Han Yong's eighth stroke also misses them, each in its own way. He cuts the fox's illusion.
He cuts the tiger's winter coat, which comes off in one piece. He cuts the husk that the spider has moulted, and it is still standing in its web. He cuts a cloud of old feathers, and the bird is above him. All of them leave something behind and go on, and that is the true eighth stroke.

**8. The climb, tiers 11 to 20.** Nothing needs saving any more. Up there sit immortals who saw it all and wrote "sword saint" into the register of heaven, because no snake was to stand in it. The climb goes to the last name in that register. Up to tier 19 it is open to everyone, story or no story, so the ladder is never blocked. Only the gate into tier 20 waits for the ending.

**9. The name.** At tier 20, Eternal Sovereign, the player writes a name of their own under the sword snake's, in any script. From then on it stands on the peak and in the title picture. The hero is the next Jiansheng.

Rules for whoever builds or adds to this:

- **A small version comes first:** tier 10 reached, the three bosses beaten, Wen's confession, the walk up, Han Yong, dinner. The gifts, the stone and the name can follow one at a time.
- The ending must work while the middle chapters are not built.
- Han Yong is spared like everyone else, and nobody forgives him in words.
- Deeds may change who sits at the table and what they say. They never take away the dinner or the name.
- No one says the moral out loud.

### Words that change for Unreal

| Before | Now |
|---|---|
| Repaint, painted at a depth, coat | Reclaim, layer |
| Rubbed out, erased | Taken by the White, asleep |
| Paper, soot, inkstone, brush | Scale, lamp, page, pole |
| Soot and glue make ink (JOURNEY, chapters 6 and 8) | Round Hills gives the gate stone, and on the Fourth Bridge the carving is defended |
| Painting your own footing (The Sweepers) | Clearing the mist off the floor. Whoever stands in it too long falls asleep |
| Ink wolf, blot, droplet, draft | Pale wolf, mist wraith, mistling, echo: a pale copy of somebody who sleeps |
| Splitting Ink | Splitting Mist |
| Ink Shadow, Ink Burst, Bridge of Ink | They stay. The qi of the House of Yong is black, and people call it ink |
| Sign the scroll | Write your name on the stone. "You may sign your name on the world" becomes "Your name may stand on the stone of the Sword Saint" |

## Realms

| Realm | Chinese | Seal | Stroke of 永 | Where it comes from |
|---|---|---|---|---|
| Dust | 塵中境 | 塵 | 側 cè, dot | 紅塵, the red dust of the ordinary world. 《筆陣圖》: 如高峰墜石, a stone falling from a high peak |
| Cloud Step | 踏雲境 | 雲 | 勒 lè, level | 《筆陣圖》: 如千里陣雲, like clouds arrayed for a thousand li |
| Still Water | 止水境 | 水 | 努 nǔ, upright | Still water as a mirror for the mind (Zhuangzi) |
| Sword Heart | 劍心境 | 劍 | 趯 tì, hook | 趯 means "leap" |
| Echo Step | 留影境 | 影 | 策 cè, rising | 策 is the flick of a whip |
| Open Hand | 撒手境 | 撒 | 掠 lüè, long sweep | 懸崖撒手, let go at the cliff (《無門關》, case 32) |
| Wild Goose | 飛鴻境 | 鴻 | 啄 zhuó, short sweep | 應似飛鴻踏雪泥 (Su Shi). 啄 is a bird's peck |
| First Line | 一畫境 | 一 | 磔 zhé, press | Shitao's one stroke: 法於何立，立於一畫 |

A breakthrough is a 渡劫, a crossing through heaven's lightning. The seal is what the shrine shows.

## The twenty tiers

A realm (境) is a stroke of 永 and gives movement. A tier (階) is how deep the cultivator goes, and gives might. The two never use
each other's words: a realm ends in 渡劫, a tier in 破關. The names are in `src/lore/ranks.ts`, and the rules in `docs/CULTIVATION.md`.

phish chose the names on 2026-12-23. An earlier list, named after the making of paper, ink, inkstone and brush, was too poetic and its steps did not
seem connected. The names are plain titles that a reader of the genre knows, and each one clearly stands above the last.

| Stage | Tiers |
|---|---|
| Mortal 凡 | Mortal, Iron Body, Golden Body, Spirit Vein, Spirit Core |
| Master 武 | Grandmaster, Great Grandmaster, Martial Lord, Martial King, Martial Saint |
| Immortal 仙 | Half Immortal, Earth Immortal, Heaven Immortal, Immortal King, Immortal Emperor |
| God 神 | Ascended God, War God, God King, God Emperor, Eternal Sovereign |

- The names are titles for power. In the story, half the world calls Han Yong a Martial Saint too, and the hero stands level with him when they meet.
- The story ends at tier 10, Martial Saint, the peak of the martial world. The name on the stone comes at tier 20, and
  the gate into tier 20 waits until the story is over. See [How it ends](#how-it-ends).
- Levels are counted in 層, never 重, which is a shade of ink. Grades are 初期, 中期, 後期.
- Each realm opens one of the eight extraordinary vessels (奇經八脈): 任 督 衝 帶 陰維 陽維 陰蹻 陽蹻.
- To drive the White out of a region one layer deeper is Reclaim 收復. The old words 重繪 and 墨深 belong to the browser game.

## The way from tier 3 to tier 10 (draft, not yet seen by phish)

The chapters are designed in `docs/JOURNEY.md`. This is what holds them to the world.

The hero comes back in another season, by a way that was shut, to people whom the first visit changed. A saved world has owners, collectors, monks nobody told, sleepers who wake up in the wrong year, and its dead.

**One year**, from the first walk's winter solstice to the ending on the Double Ninth, when Elder Wen sets out his cups:

| Chapter | When | Why then |
|---|---|---|
| Two Names on a Door | 立春, first days of spring | New couplets go up. One family moved into an empty house, the other has woken up in it, and both paste theirs on the same door. A ridge beam is raised with red cloth and couplets (上樑) |
| High Water | 元宵, first full moon | The river ice breaks. Lamps for joy and not for duty |
| The Sweepers | 立夏, summer begins | White noon on the peak. The monks still call the mist down, and the floor has to be cleared of it |
| Nine Seals | 小滿, "lesser fullness" | The high lake thaws last. Quan Shou buys up what woke up without an owner |
| A Dark Night | 中元, middle of the seventh month | The night of the forgotten dead, who look for lamps on the river |
| The House That Holds | 端午, for sixty years | The house shut its gate, and the White closed over it. Inside, it is still that evening |
| His Own Line | 白露, white dew | First dawn at the lake |
| Ten Thousand Blows | 秋分, autumn equinox | The new stone is carved |

**Round Hills 團嶺** is a new region about what holds people together: red rock, tea, and round earth houses with one gate. It was the first place that the White reached, sixty years ago, and so was the Fourth Bridge.
Its head is 連守圓, Lian Shouyuan ("she who guards the round"). She could have opened the gate and led everyone out, and kept it shut so that nobody would be lost. Her daughter is 連翹, Lian Qiao, named after forsythia. The cords are the five-coloured thread of the
festival (長命縷), tied on for a long life. She gives the threshold of the gate, and that becomes the new stone.

**Yuan 阿鳶**, the boy with the kite, waits at a pillar of the Fourth Bridge for a girl who did not come, like Weisheng in 《莊子・盜跖》, who held on to his pillar while the water rose. The drowned are free only when they take somebody in
their place. In sixty years he never has. Mother Ha walked with him as far as the middle of the bridge. He was on his way to somebody else, and she has always known.

**The pole.** Through the middle the hero carries again. In Ten Thousand Blows it breaks under the stone, and Tao mends it with iron.

**Other names:** 上渡 Upper Ferry, home of the White Sleeves · 裴大 Pei · 全收, Quan Shou, the Connoisseur ("take it all"), whose men are the seal bearers (鈐印將) · 錢五 Fifth Qian.

## Beasts (draft, not yet seen by phish)

For the beast path, whose rules belong to its own thread.

- **A beast becomes something else because it sheds.** It leaves its old self behind and goes on. People cannot, and so they build monuments. No beast needs another explanation for its evolutions.
- **The snake hero** comes from the last egg of the sword snake. The White kept it cold for seven hundred years and it did not age. When the White moved down the mountain, the egg rolled out of it. A trapper found the hatchling and sold it as soup, and Young Tao carries the crate without knowing what is in it.
  It is an ordinary little snake and grows step by step like any other. Being the heir gives no bonus and no special form. The white snake that moves swords is a choice like the others, and nobody explains her before tier 4. It decides only how the ending plays.
- **The dragon in the ending is the old snake,** which finishes its own shedding. The player does not become one there.
- **Fox, tiger, spider and bird** have a stake of their own. They remember what people have forgotten: their old ones all knew the snake. When it was killed, the beasts stopped speaking to people, and since the White came they are silent among each other too. Each boss that falls brings some of their voices back. In the ending they carry the message to every beast in the land.
- **Their grievance is just.** Hides, horns and gall are sold in every town, and most people never asked where they come from. It is not a war of good beasts and bad people.
- **Human form 化形** at tier 6 is one more skin. A beast that has shed often enough can put on a human one for a while and take it off again. It keeps one thing that gives it away, such as its eyes or its shadow, and somebody has to trust it with a name first.
- **Writing came from them.** 《說文解字》 says that Cang Jie, scribe of the Yellow Emperor, saw the tracks of birds and beasts and so first made writing: 見鳥獸蹄迒之跡 … 初造書契. So a snake whose track is a word is an old thought here.
- **Their last tier** asks for the name on the stone as well. A beast does not write it. It leaves its track.
- The beast is a hero of its own, not the porter under a spell. When someone plays a beast alone, the porter is still about, one step behind with a load, and is met at the dinner.
- No Fox of the painted skin and no White Snake of the lake: those are other people's stories. The same goes for *Becoming the Doomsday Serpent*, the novel that phish likes. We take nothing from its plot, and the sword snake wins no horns, crystal or crown.

Places and foes in the conditions for evolutions: the blank sheet is the **sleeping court** on the peak, which the White never quite leaves. The soot is the **lamp loft** of the Unlit Tower. The ink stick is the **Black Rock** in the lake. Ink wolves are **pale wolves**, paper moths are **lamp moths**, and sketched lines are **ice threads** over the lake, which hold for a moment.

## Schools and powers of the rivers and lakes (江湖)

| | Chinese | Who they are | How to know them |
|---|---|---|---|
| House of Yong | 永字門 | Sword school of the eight strokes, founded by Han Yong, the "Sword Saint". Ruined. Elder Wen is the last | Ink stain on the right cuff, straight sword (劍) |
| Carrying Pole Gang | 扁擔幫 | Porters. Four rules. Recognise each other by tea bowls laid out on a table, as the old secret societies did | One callused shoulder, straw sandals |
| White Void Temple | 留白寺 | Monks who sought stillness, and found too much of it. Now the abbot and his shades | Undyed robes |
| Ten Thousand Lantern Guild | 萬燈行 | The Song family. Their lamps keep the White out | Long snuffing pole, soot on the brow |
| Black Pool Academy | 墨池書院 | Scholars who copied until the lake turned black (after Zhang Zhi, 臨池學書，池水盡黑) | Scholar's cap, inky nails |
| White Sleeve Gang | 白袖幫 | Porters and villagers whose homes the White took. They rob because there is nowhere to go back to | White sleeves, straw hats |

Manners: hands meet as fist and palm (抱拳), right fist in left palm. Elders are named by surname and age: 文老, 殷婆婆.
A guest taps the table to thank for tea. Debts are repaid. Nobody strikes a person who is eating.

## Where the martial schools come from (draft, not yet seen by phish)

Twelve clans and sects have a style of their own. Some live near the hero's way, others far off, and have sent one teacher. Wudang is the Wudang of the tales, never a claim about the real mountain or its people.
All of them honour the Sword Saint, and some trace their founder back to him. That is why the truth is unwelcome.

| On the screen | Teacher | Place |
|---|---|---|
| House of Yong 永字門 | Elder Wen 文老 | Ferry Village |
| Wudang Sect 武當派 | Daoist Yunchi 雲遲. He came down to buy salt, and there has been no clear day since | Ferry Village. His pale peak is only there on clear days |
| Drunken Immortal Sect 醉仙門 | Drunken Immortal Du Jiu 杜九, who plays all Eight Immortals alone, because the white took the other seven of his troupe | the river stage of Lantern Town |
| Crimson Flame Hall 赤焰堂 | Fire Crow Zhu Yan 祝炎, kiln master. 祝 as in 祝融, god of fire | the kilns of the gorge |
| Tang Clan 唐門 | Thousand Hands Tang Shiyi 唐十一. She sells medicine and poison | a paint shop in Lantern Town, which supplies Sister Lan |
| Blood Demon Cult 血魔教 | Blood Hand Huan 還, "pay back". He left Old Devil Jie (借, "borrow") | a pawnshop in Lantern Town |
| Vajra Temple 金剛寺 | Iron Arhat Juehai 覺海. When the abbot took the bell down, he carried it off on his back | wherever he puts it down |
| Iron Spear Escort Agency 鐵槍鏢局 | Iron Shoulder Lei Shan 雷山, chief escort. The pole came first, somebody put iron on it | the fields |
| Broken String Valley 斷弦谷 | Zither Ghost Liu Wuxian 柳無弦 | the Bell Cliff |
| Five Thunder Sect 五雷門 | Thunder Daoist Shen 申, struck eleven times. 申 is the old drawing of lightning | the highest bare rock |
| Cold Moon Palace 寒月宮 | Frost Matriarch Yin 殷婆婆. Nine strokes to a character on her winter chart, so the frost counts to nine | the wayhouse |
| Thousand Threads Sect 千絲門 | Ghost Hand Yan 偃 and his partner, after 偃師, who showed King Mu a man he had built (《列子・湯問》) | the river stage of Lantern Town at night |
| Black Pool Academy 墨池書院 (no style yet) | Iron Brush Lu Bushu 陸不書. Strikes points, as if dotting a page | the pine by the crack |

Abbess Kuzhu has left the White Void Temple, and Night Swallow Yan Jiu never had a school. They teach what fits every style: an inner art and a way of moving.

Limits: no real person, abbey or lineage is named as a teacher, and Shaolin is not used. Thunder rites are a living religion: no real talisman or invocation is copied. Copying scripture in one's own blood was an act of devotion, so the Blood Demon Cult never uses scripture.

## Birth, ways and doors
Words in `src/lore/fate.ts`, rules in `FATE.md`.
- **Three ways, three tips of the brush.** Orthodox 正道 writes with the upright tip 中鋒, unorthodox 旁門 with the slanted tip 偏鋒, demonic 魔道 is the ruined stroke 敗筆.
- **Roots** 利根, 中根 and 鈍根 are how Buddhist teachers sort students. **Bodies** are 凡胎, 玉骨 and 無瑕, a jade without a flaw. **Blood** is 玄陰, 磬血, after the stone chime, or 凡血.
- **Blood is inherited** (draft, not yet seen by phish). Somewhere in the family there was a person whom a great beast, an immortal, a curse or a strange pill had changed. A legacy lies where such a person died, and takes whoever finds it.
  People whom the White took are asleep and not dead, so they leave none. A bloodline of the sword snake is not in the lists, because it would give the story away.
  The dead stay when something is left undone, and go when somebody finishes it. People asleep in the White are not dead and never appear as ghosts.
- **Envy** 天妒: heaven is jealous of talent (天妒英才). The mark over the player is 嫉.
- **Karma** is kept like the ledgers of merit and demerit 功過格 that households wrote in the Ming.
- **Ink Devouring Sect 噬墨宗**: Old Devil Jie 借老魔 drinks the qi of the dead, which comes out of them black as ink.
- **The grudge.** When the white came, the villagers up the valley ran to the House of Yong and were told to wait. White Viper Meng Sanniang 孟三娘 of the White Sleeve Gang has not forgiven them. Elder Wen said it.
- **Beggar Sect 丐幫**: The Nine-Bag Elder 九袋長老 offers nothing, says so, and it is true. Nine bags are the rank of an elder in the tales.

## People

| Name | Chinese | What they want |
|---|---|---|
| Elder Wen | 文老 | To tell somebody what he did when he was eighteen |
| Old Bao, ferryman | 老鮑 | A river with two sides |
| Sister Lan, healer | 蘭姑 | Dust on her medicine shelves |
| Aunt Qiu, noodle seller | 邱嬸 | Her three tiles |
| Rong, night watchman | 阿榮 | The count to come out right. He calls 天乾物燥，小心火燭 |
| Young Tao, porter | 小陶 | You back |
| Weaver Shu | 舒織娘 | A blue that holds |
| Old Song, lamplighter | 宋掌燈 | To have answered a letter differently |
| Song Wan, the Last Lamplighter | 宋晚 | One night of sleep. 晚 is "late", and "evening" |
| Mother Ha, tea seller | 哈媽媽 | Somebody else to remember the fourth bridge |
| Uncle Dao, bridge keeper | 刀叔 | A hundred and six planks. 刀 is a real surname, and means knife |
| Grandmother Yin | 殷婆婆 | The right day for the last stroke of her winter chart |
| Han Yong, the "Sword Saint" | 韓永 | To be found out, after seven hundred years |
| Abbot Suchen, the Pale Abbot | 素塵上人 | Silence. 素塵 is "plain dust", an old name for snow |
| Mo Lin, the Copyist | 莫臨 | To be told what to draw. Read as a sentence, his name says "do not copy" |

Elders joke when it is serious. Nobody explains their own symbolism. Lines are short enough to read on a phone.

## Foes

白袖客 bandit · 白羽 archer · 蒼狼 pale wolf · 石敢當 guardian (real stones that guard roads and doors, now without a village) · 水鬼 wraith (the
drowned, who seek a substitute) · 素影 shade · 滅燭人 snuffer · 燈蛾 lamp moth · 空燈 husk lantern · 殘影 echo (a pale copy of somebody who sleeps) ·
霧魅 mist wraith and 霧滴 mistling · 鈐印將 seal bearer (a general who stamps seals)

## Sword forms

The base moves are named after how a brush moves: 起・行・收 enter, travel, close (the combo) · 藏鋒 hidden tip (guard) · 回鋒
returning tip (deflect) · 留白 leave it blank (dodge: be where the blow is not) · 高峰墜石 (plunge).
Techniques: 殘月 Crescent · 漣漪 Ripple · 劍雨 Sword Rain · 御劍 Sword Flight · 移燈換影 Echo Step · 墨橋 Bridge of Ink · 飛鴻踏雪 the snow
ride · 一畫開天 First Line (an old saying about the first line of the trigrams).

The second pass on combat has its names, seals, one line of lore each and the finisher's cries in `MOVES` and `CRIES` in
`src/lore/names.ts`. Changes to the working names, and why:

| Working name | Now | Why |
|---|---|---|
| 五式 | 連筆五式, with a name for each cut | 仙人指路 and 蝶戀花 are old phrases, and the last two poses fit them |
| 升龍 | 魚躍龍門 | 升龍 reads as a well-known fighting game. The carp at Dragon Gate is ours and everyone's |
| 千劍同書 | 千鋒一筆 | Shorter, and a true thing about brushes: a thousand hairs, one stroke |
| 踏雪 | 蜻蜓點水 | 踏雪 already belongs to the ride. The dragonfly is the classic lightness skill |
| 飛簷 | 飛簷走壁 | The whole saying |

墨影, 絕筆 and 劍意 stay. **絕筆** is a good pun: the last writing of a life.

## Hidden masters

Five, with looks, places, lines, manuals (秘笈) and their twist, in `src/lore/masters.ts`: 雷山 (a pole in the fields), 苦竹師太 (a broom
in the bamboo), 燕九娘 (on the handrail of the high bridge), 柳無弦 (a blind man with a stringless zither) and 陸不書 (a dry brush
as long as a spear). They are found, never marked on the map, and they win gracefully.

## Seasons and festivals

| Area | Season | What people do |
|---|---|---|
| 野渡 | 穀雨 Grain Rain, late spring | First tea, dyeing, new couplets still bright on the doors |
| 萬燈峽 | 重陽 Double Ninth, late autumn | Climb heights, wear dogwood, drink chrysanthemum wine, eat 重陽糕. Lamps on the river for the lost |
| 硯池 | 冬至 winter solstice, the longest night | Dumplings, and the chart of nines: 亭前垂柳珍重待春風, nine characters of nine strokes, one stroke a day until spring |

## How things look

**Buildings.** Timber frame, white plaster, grey tile. Hip-and-gable or gable roofs with raised corners, a ridge with 鴟吻 at its
ends, round tile ends. Lattice windows in stepped (步步錦) or cracked-ice (冰裂紋) patterns, never a plain square grid, which
reads as shoji. Double doors with 福 and couplets. A village has a 牌坊 (pillared gate with a name board), never a torii: a
torii has two bare crossbars, a paifang has a written board and tiled roofs.
**Dress.** Crossed collar, the wearer's left side over the right (右衽). The other way is for the dead. Wide sleeves for scholars, tied
sleeves for work. Hair up in a knot with a pin or cloth. Vermilion belongs to the player and to what matters.
**Weapons.** The straight two-edged 劍 for the player, with a tassel. Curved single-edged 刀 for bandits. No katana shapes, no
long two-handed grips.
**Trees.** Plum and peach with angular dark branches, Huangshan pine, bamboo, willow, ginkgo, persimmon. Avoid round pink cherry.
**Colours.** Black, off-white, vermilion, indigo, gamboge, malachite. Gold only on boards and seals.
**Sound.** Guqin, guzheng, xiao and dizi, erhu, pipa, temple block, bell stone. The pentatonic scale with 角 and 羽 modes. Watchman's
clapper and gong at night. No shakuhachi, koto or taiko phrasing.

## Where Chinese characters appear

phish on 2026-12-23: "remove too much chinese characters, in landscape is alr and during certain interactions etc but its a bit pestering for now,keepinmind".
This holds for every version of the game, the Unreal one too. **The world is written in Chinese. The screens are written in English.**

| Yes | No |
|---|---|
| The landscape: signs, boards, couplets, gates, stones, seals on shrines, flags | Bars, buttons, tips, menus, lists and their headings |
| Reading an inscription: the characters large, the English beside them | Names of people, foes, moves, tiers, vessels, swords and places on a screen |
| The title picture | Numbers. 15B, never 150億 |
| A moment that comes once in the story: a realm gained (the strokes of 永 so far), a region's boss beaten for the first time (one seal), 永 and 劍蛇 at the end | Anything that comes back: finishers, ranks, storms, rematches, duels, arrivals |
| | Dialogue. People speak English, with no Chinese phrase in front of it |

- One moment shows **one** thing in Chinese, never a name, a seal and a line together.
- Nobody may need to read a character in order to play.
- The Chinese names in `src/lore/` stay. They are where the English comes from, and the world writes with them.
- The game stays very Chinese by what it shows and says: roofs, robes, music, manners, stories, and English names that carry the thought.

`tests/lore.test.ts` fails when a character gets into the code of a screen.

## Writing Chinese

- Traditional characters always. The world is old.
- Boards and gates read **right to left**. Columns run top to bottom, first column **on the right**.
- Couplets: equal length, matching parts of speech, the first line ends on an oblique tone (仄) and hangs on the **right** of whoever
  faces it, the second ends on a level tone (平). Compare 有燈皆是岸 / 無墨不成山.
- Real quotations carry their author. Check every one against the source first. Never make up a line and give it to a poet.
- Pinyin without tone marks for names (Song Wan, never Sung). English says what a thing means, Chinese says what it is called.
- No invented characters, no decorative nonsense, nothing written only to look Chinese.
- After adding any character run `python3 tools/font.py <folder with the two fonts>`. A test fails if one is missing.

## Sources

永 as a long winding river (象水巠理之長) is the entry in 《說文解字》, confirmed on 2026-12-23 in search results that quote it, not in the full text. That 磔 also means tearing a body apart is from memory and still has to be looked up in a dictionary.

Checked against Chinese Wikisource on 2026-12-23: 《說文解字》 15, 《歷代名畫記》 7, 《夢溪筆談》 17, 《齊民要術》 9 (glue), 《莊子・盜跖》 (Weisheng) and 《荊楚歲時記》 (the five-coloured thread, by the name 長命縷), 《筆陣圖》, 《古畫品錄》 (six laws), 《苦瓜和尚畫語錄》 chapter 1 (shortened on the stone), 《畫筌》, 《無門關》
case 32, 《道德經》 8 and 64, 《論語》 9, 《莊子・養生主》, 《帝京景物略》 book 2 (winter chart), and the poems of Wang Wei, Zhang Ji, Li Shen, Liu Zongyuan
and Su Shi. 臨池學書，池水盡黑 is from Wei Heng's 《四體書勢》.

Not found in a full text yet, so not to be quoted: 膠敗而墨調 and the glue from antlers, both said to be in 《晁氏墨經》.

Taken from secondary sources only: the wording of the 石敢當 stone (other tellings write 壓 for 厭) and the palace chart's 亭前垂柳
(some write 庭前). The names of the eight strokes are standard. Traditional door couplets (未晚先投宿, 但願世間人無病, 耕讀傳家久, 向陽門第春常在 and
others) are common property and unsigned.

Made for this game: 一肩挑日月 / 兩腳踏江湖, 墜石成一點 / 陣雲起千山, 有燈皆是岸 / 無墨不成山, 池水千年黑 / 梅花一夜開, 門外千山雪 / 爐中一點春, the
guild rules, and every inscription without an author.
