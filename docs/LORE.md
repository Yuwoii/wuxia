# Lore and style guide

phish on 2026-12-23: "a lot of wuxia stuff and lore and very chinese. VERY chinese."

How to write names and texts: [WRITING.md](WRITING.md).

This is what the world is, why it is that way, and how to add to it. The texts themselves live in `src/lore/`.

## The title

**Jiansheng: Path to Eternity**, 《劍聖：永恆之路》. phish on 2026-12-23: "jiansheng: path to eternity working title for now". It replaces *The Unpainted Peak* 未竟峰,
which phish does not like. The browser game is on hold and keeps the old name.

- **劍聖 jiànshèng** is the sword saint, the usual word for the greatest swordsman of an age. **劍蛇 jiànshé** is the sword snake. phish wants the play on the
  two, because a novel about a snake is what started this game.
- **How well it works.** In pinyin only *-ng* separates them. In speech the tone differs too: *shèng* falls and *shé* rises. So it is a near miss that somebody
  can mishear or miswrite, and not a pun that a Chinese player hears at once. The game has to show the second word once for the joke to land.
- **Sword snakes are real.** 劍蛇 is the Chinese name of *Sibynophis*, a genus of small snakes without venom. The Chinese species is 黑頭劍蛇.
- **永恆之路** begins with 永, the character that all sword practice in this world comes from, and tier 20 is 永恆至尊, Eternal Sovereign. So the path to eternity is
  the climb and the one word at the same time.
- **On a logo:** 劍聖 large and 永恆之路 small. Traditional characters, as everywhere. On screens the title is in English letters.
- 劍聖 and 永恆之路 are ordinary words. One quick search found no game with the whole title. That is no trademark check, which a release needs.

*Open:* how much of the painted scroll below stays under this title. phish is being asked. Until then it stands as it is.

## The idea: the world is a painted scroll

Everything Chinese in the game grows from one root: the world is a painted handscroll, 《萬里無款圖》,
*Ten Thousand Li, Unsigned*. So its laws are the laws of ink. That gives us our own cultivation world, and not
a copy of anybody's.

- **Swordsmanship is calligraphy.** The oldest text on brushwork, 《筆陣圖》 (ascribed to Lady Wei, 4th century), already
  calls the page a battlefield. The House of Yong took it at its word.
- **Cultivation is one character.** 永, "forever", contains the eight strokes that every other character is made of
  (永字八法). The game has eight realms. Each realm teaches one stroke, in the order of writing. The story ends
  when the hero writes the whole word.
- **The enemy is a half-read idea.** Leaving paper blank (留白) is the glory of Chinese painting. "Where nothing is painted,
  all is wonder" is the second half of a line. The abbot forgot the first half: "Empty and full give birth to each other."
- **Every area is a treasure of the study** (文房四寶): paper, ink, inkstone, brush.
- **People write on what they love.** Chinese scrolls carry the notes and seals of everyone who owned them. The
  inscriptions in the game are those notes.

## The story

The painter had no equal and no name: the scroll is 無款, unsigned. They stopped one stroke short of the summit and wrote on
a rock: *I leave one stroke, for whoever comes after.* Then they left.

For seven hundred years the people inside argued over the gap. Then what was blank began to spread.

1. **紙 Paper, the valley of 野渡.** Abbot Suchen of the White Void Temple meant to set the world free by finishing
   what the painter began: taking everything away. He is not cruel. He is tidy. The porter reaches the peak and draws the
   missing stroke.
2. **墨 Ink, 萬燈峽.** Ink is made from lamp soot. Ten thousand lamps burn so that the scroll never runs out of black.
   Song Wan keeps the last lamp and wrote to her father that she was tired. He corrected her handwriting. She put the lamp
   out. She is not evil either: nobody asked the wick.
3. **硯 Inkstone, 硯池.** Mo Lin, best student of the Black Pool Academy, can copy anything and has never drawn a line of
   his own. He has traced every stroke in the scroll to keep it alive, and what is traced too often wears through.
4. **筆 Brush.** The hero's own carrying pole. See [How it ends](#how-it-ends).

Each boss is a virtue that lost its other half: emptiness without fullness, duty without rest, study without a self. Each
is spared.

**The hero** is a porter with no name, member of the Carrying Pole Gang. Never say "chosen". Anybody could have done
it. Nobody had put down what they were carrying.

## How it ends

phish on 2026-12-23, asked whether the story should end around tier 10 or at tier 20: "tier 10 it is then". The rest of this section is
Claude's reading of that. The words are in `src/lore/ending.ts`, the rules in `src/sim/ending.ts`.
**Built: 1 to 5, and the lock on the gate into tier 20. Not built: signing (7).**

The painter left two notes, and they are the two halves of the game.

| | The note | Asks for | Tiers |
|---|---|---|---|
| **The story** | 留一筆，待後來者. *I leave one stroke, for whoever comes after* | the work | 1 to 10, Mortal and Master |
| **The climb** | 留此一角，待君落名. *I leave this corner, and wait for you to set down your name* | the one who did it | 11 to 20, Immortal and God |

**1. Saved, but thin.** After Mo Lin the wind is gone and nothing is being rubbed out, but all three regions have been painted back only once,
and one coat of ink is pale. A painter builds depth by layers (積墨). That is why the hero returns to the regions and repaints them (重繪): it is the
fourth act of the story and not a chore beside it. The spared bosses are there because they live there. They fight as practice, and are glad to lose.

**2. Four treasures, from four people.** Three of them come after a rematch in a region
painted at least that deep.

| Tier | Treasure | From | Why it is given |
|---|---|---|---|
| 5 Spirit Core | 素紙, a blank sheet | Suchen, who kept it blank for forty years | He has understood that a sheet is there to be painted on |
| 7 Great Grandmaster | 燈煙, nine nights of soot | Song Wan, who has slept | The finest ink is made from lamp soot |
| 9 Martial King | 舊硯, a worn inkstone | Mo Lin, who no longer needs it for copying | It belonged to the painter |
| 10 Martial Saint | 扁擔, the carrying pole, now a brush | Young Tao, who said he would look after it | What was put down is picked up again |

**3. Nine Turns.** The storm into the tenth tier is 九轉, the old alchemists' word for an elixir refined nine times. It is the last test of the ladder in the story, and it can be passed before or after the gifts.

**4. The whole word.** The ending opens with tier 10, the three bosses beaten, and the four treasures. On the first peak, where one stroke was missing, the hero writes
永 from the first stroke to the last. Each stroke is drawn with the power of its realm, and the storm answers each. In between, the old selves of the three
bosses come back in bare outline (白描), to ask whether it was meant. The real ones step in. No new villain: what comes back is what was given up.

**5. Dinner.** The card says 畫成, the picture is finished. Then everyone eats at Aunt Qiu's, and the small debts of the story are paid: the three
tiles, Tao's very large dinner, the third cup on Elder Wen's table, chilli for the abbot. The last card is the empty corner. Nobody mentions it.

**6. The climb.** Nothing needs saving any more, and that is the point. The first half made the picture whole. The second half is about
who made it. Up to tier 19, God Emperor, the climb is open to everyone, story or no story, so the ladder is never blocked. Only the gate into tier 20 waits
for the ending.

**7. 落款.** The hero signs. The player writes a name of their own, in any script, and from then on it stands with a red seal in the corner of the title
picture and under the painter's last note. Who the painter was is never said. The scroll is not unsigned any more, and that is all.

Rules for whoever builds or adds to this:

- **A small version comes first.** With tier 10 reached and the three bosses fallen: the card 畫成, the dinner lines, the last card. The gifts, the eight strokes and the signing can follow
  one at a time. Without the gifts, leave out the pole.
- **A fourth region** belongs to the climb: the painter's empty studio, past the corner of the scroll. The story must never need it.
  A new region before tier 10 is welcome too, and has a slot: the glue. See Round Hills below.
- **落款 is kept for the end of the climb.** No tier, move, cry or sign uses the word before that.
- Deeds may change who sits at the table and what they say. They never take away the dinner or the signature.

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

- The names are titles for power and say nothing about the scroll. The laws of ink still explain the world, its places and its people.
- The story ends at tier 10, Martial Saint, the peak of the martial world. The signature 落款 comes at tier 20, because the scroll is unsigned, and
  the gate into tier 20 waits until the story is over. See [How it ends](#how-it-ends).
- Levels are counted in 層, never 重, which is a shade of ink. Grades are 初期, 中期, 後期.
- Each realm opens one of the eight extraordinary vessels (奇經八脈): 任 督 衝 帶 陰維 陽維 陰蹻 陽蹻.
- To paint a beaten region anew is 重繪, and how deep it is painted is 墨深.

## The way from tier 3 to tier 10 (draft, not yet seen by phish)

The chapters are designed in `docs/JOURNEY.md`. This is what holds them to the world.

One coat of ink is pale, so the hero comes back in another season, by a way that was shut, to people whom the first visit changed. A saved world has owners,
collectors, monks nobody told, and its dead.

**One year**, from the first walk's winter solstice to the ending on the Double Ninth, when Elder Wen sets out his cups:

| Chapter | When | Why then |
|---|---|---|
| Two Names on a Door | 立春, first days of spring | New couplets go up, and here two families paste theirs on the same door. A ridge beam is raised with red cloth and couplets (上樑) |
| High Water | 元宵, first full moon | The river ice breaks. Lamps for joy and not for duty |
| The Sweepers | 立夏, summer begins | White noon on the peak |
| Nine Seals | 小滿, "lesser fullness" | The high lake thaws last. The calendar has a lesser fullness and no greater one: something is always left over at the margin |
| A Dark Night | 中元, middle of the seventh month | The night of the forgotten dead, who look for lamps on the river |
| The House That Holds | 端午, for sixty years | Inside, it is still the evening on which the gate was shut |
| His Own Line | 白露, white dew | First dawn at the lake |
| Ten Thousand Blows | 秋分, autumn equinox | Cool enough for glue to set |

**The white came sixty years ago for the first time**, far out at the edge: Round Hills shut its gate, and the Fourth Bridge was lost. Suchen did not begin it. He saw it, and gave it a reason.

**Round Hills 團嶺**, a new region about what holds people together: red rock, tea, and round earth houses with one gate. It was not rubbed out, it was kept.
Its head is 連守圓, Lian Shouyuan ("she who guards the round"), the virtue of holding without its other half, letting go. Her daughter is 連翹, Lian Qiao, named after forsythia. The cords are the five-coloured thread of the
festival (長命縷), tied on for a long life. The glue pots are cold for a reason that 《齊民要術》 gives: in heat it does not set, 熱則不凝. The glue here comes from antlers that deer have shed. It is no fifth treasure: soot and glue together are the ink.

**Yuan 阿鳶**, the boy with the kite, waits at a pillar of the Fourth Bridge for a girl who did not come, like Weisheng in 《莊子・盜跖》, who held on to his pillar while the water rose. The drowned are free only when they take somebody in
their place. In sixty years he never has. Mother Ha walked with him as far as the middle of the bridge. He was on his way to somebody else, and she has always known.

**The pole.** Through the middle the hero carries again. In Ten Thousand Blows the pole is the pestle, and splits on the ink. Tao cuts the good half down, and that is the brush.

**Other names:** 上渡 Upper Ferry, home of the White Sleeves · 裴大 Pei · 全收, Quan Shou, the Connoisseur ("take it all"), whose men are the seal bearers (鈐印將) · 錢五 Fifth Qian.

The ending must work while none of this is built.

## Beasts (drafts, not yet seen by phish)

For the beast path, whose rules belong to its own thread.

- People were drawn with an outline (勾勒), and an outline fixes a shape. Beasts were laid down as wash without one: 沒骨, "boneless", a real method that Shen Kuo describes in 《夢溪筆談》 17.
  So a beast can become something else. To take human form (化形) is to draw an outline round oneself, and an outline is also a cage.
- **Writing came from them.** 《說文解字》 says that Cang Jie, scribe of the Yellow Emperor, saw the tracks of birds and beasts and so first made writing: 見鳥獸蹄迒之跡 … 初造書契. The strokes of 永 still remember it: 啄 is a
  peck, 趯 a leap, 勒 a rein, 策 a whip. The last two are what people did with it.
- **Their grievance is just.** Glue is their hide, brushes are their hair. It is not a war of good beasts and bad people: most people never asked, and that is the fault.
- **Their ending at tier 10** is the same peak and the same word. The porter writes 永 with a brush. A beast runs it, and leaves it as a track. It needs paper, soot and stone, but no brush: this time nobody's hair is taken. Elder Wen
  looks at it for a long time and says that he has been copying it all his life. At dinner Aunt Qiu puts a bowl on the floor, looks again, and puts it on the table.
- **Their last tier is 點睛**, the dotted eye, as 落款 is the porter's. In the old story Zhang Sengyou left the eyes of his painted dragons blank, and those he dotted flew away (《歷代名畫記》 7). Nobody can dot their own eye without seeing it: it takes still
  water, or a friend. Then the beast may leave the scroll, and looks back.
- The beast is a hero of its own, not the porter under a spell. When someone plays a beast alone, the porter is still about, one step behind with a load, and is met at the dinner.
- No Fox of the painted skin, no White Snake of the lake: those are other people's stories.

## Schools and powers of the rivers and lakes (江湖)

| | Chinese | Who they are | How to know them |
|---|---|---|---|
| House of Yong | 永字門 | Sword school that taught from a copybook. Ruined. Elder Wen is the last | Ink stain on the right cuff, straight sword (劍) |
| Carrying Pole Gang | 扁擔幫 | Porters. Four rules. Recognise each other by tea bowls laid out on a table, as the old secret societies did | One callused shoulder, straw sandals |
| White Void Temple | 留白寺 | Monks who tended emptiness. Now the abbot and his shades | Undyed robes |
| Ten Thousand Lantern Guild | 萬燈行 | The Song family. Light, soot and ink | Long snuffing pole, soot on the brow |
| Black Pool Academy | 墨池書院 | Scholars who copied until the lake turned black (after Zhang Zhi, 臨池學書，池水盡黑) | Scholar's cap, inky nails |
| White Sleeve Gang | 白袖幫 | Porters and villagers whose homes were rubbed out. They rob because there is nowhere to go back to | White sleeves, straw hats |

Manners: hands meet as fist and palm (抱拳), right fist in left palm. Elders are named by surname and age: 文老, 殷婆婆.
A guest taps the table to thank for tea. Debts are repaid. Nobody strikes a person who is eating.

## Where the martial schools come from (draft, not yet seen by phish)

(From memory, the full text is still to be checked:) the 《公羊傳》 sorts what a book reports into what was seen, what was heard, and what was passed on by hearsay (所見, 所聞, 所傳聞). The painter painted all three, and it shows. Schools that were **seen** have wear on their steps. Schools that
were **heard of** have one person and a reputation. Schools from **hearsay** stand far off in pale wash, look exactly as everybody imagines them, and are proud of it. That is how Wudang stands in an unsigned scroll: it is the Wudang of the tales, never a claim about the real mountain or its people.

| On the screen | Teacher | Place | Painted from |
|---|---|---|---|
| House of Yong 永字門 | Elder Wen 文老 | Ferry Village | seen |
| Wudang Sect 武當派 | Daoist Yunchi 雲遲. He came down to buy salt, and there has been no clear day since | Ferry Village. His pale peak is only there on clear days | hearsay |
| Drunken Immortal Sect 醉仙門 | Drunken Immortal Du Jiu 杜九, who plays all Eight Immortals alone, because the white took the other seven of his troupe | the river stage of Lantern Town | heard |
| Crimson Flame Hall 赤焰堂 | Fire Crow Zhu Yan 祝炎, kiln master. 祝 as in 祝融, god of fire | the kilns of the gorge | seen |
| Tang Clan 唐門 | Thousand Hands Tang Shiyi 唐十一. She sells medicine and poison | a paint shop in Lantern Town, which supplies Sister Lan | hearsay |
| Blood Demon Cult 血魔教 | Blood Hand Huan 還, "pay back". He left Old Devil Jie (借, "borrow") | a pawnshop in Lantern Town | heard |
| Vajra Temple 金剛寺 | Iron Arhat Juehai 覺海. When the abbot took the bell down, he carried it off on his back | wherever he puts it down | hearsay |
| Iron Spear Escort Agency 鐵槍鏢局 | Iron Shoulder Lei Shan 雷山, chief escort. The pole came first, somebody put iron on it | the fields | seen |
| Broken String Valley 斷弦谷 | Zither Ghost Liu Wuxian 柳無弦 | the Bell Cliff | heard |
| Five Thunder Sect 五雷門 | Thunder Daoist Shen 申, struck eleven times. 申 is the old drawing of lightning | the highest bare rock | hearsay |
| Cold Moon Palace 寒月宮 | Frost Matriarch Yin 殷婆婆. Nine strokes to a character on her winter chart, so the frost counts to nine | the wayhouse | seen |
| Thousand Threads Sect 千絲門 | Ghost Hand Yan 偃 and his partner, after 偃師, who showed King Mu a man he had built (《列子・湯問》) | the river stage of Lantern Town at night | heard |
| Black Pool Academy 墨池書院 (no style yet) | Iron Brush Lu Bushu 陸不書. Strikes points, as if dotting a page | the pine by the crack | heard |

Abbess Kuzhu has left the White Void Temple, and Night Swallow Yan Jiu never had a school. They teach what fits every style: an inner art and a way of moving.

Limits: no real person, abbey or lineage is named as a teacher, and Shaolin is not used. Thunder rites are a living religion: no real talisman or invocation is copied. Copying scripture in one's own blood was an act of devotion, so the Blood Demon Cult never uses scripture.

## Birth, ways and doors
Words in `src/lore/fate.ts`, rules in `FATE.md`.
- **Three ways, three tips of the brush.** Orthodox 正道 writes with the upright tip 中鋒, unorthodox 旁門 with the slanted tip 偏鋒, demonic 魔道 is the ruined stroke 敗筆.
- **Roots** 利根, 中根 and 鈍根 are how Buddhist teachers sort students. **Bodies** are 凡胎, 玉骨 and 無瑕, a jade without a flaw. **Blood** is 玄陰, 磬血, after the stone chime, or 凡血.
- **Blood is lent** (draft, not yet seen by phish). Nobody was painted with fresh ink. The painter ground on yesterday's, and what sat on the stone overnight (宿墨) dries darker and stranger. The ink of the dead runs back to the stone and is used again.
  Whoever the white rubbed out leaves none, so legacies are rare. Blood never looks for the hero. It takes whoever stops.
- **Envy** 天妒: heaven is jealous of talent (天妒英才). The mark over the player is 嫉.
- **Karma** is kept like the ledgers of merit and demerit 功過格 that households wrote in the Ming.
- **Ink Devouring Sect 噬墨宗**: Old Devil Jie 借老魔 drains what is left of the fallen. Others call them scrapers.
- **The grudge.** When the white came, the villagers up the valley ran to the House of Yong and were told to wait. White Viper Meng Sanniang 孟三娘 of the White Sleeve Gang has not forgiven them. Elder Wen said it.
- **Beggar Sect 丐幫**: The Nine-Bag Elder 九袋長老 offers nothing, says so, and it is true. Nine bags are the rank of an elder in the tales.

## People

| Name | Chinese | What they want |
|---|---|---|
| Elder Wen | 文老 | One more argument with his friend Suchen |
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
| Abbot Suchen, the Pale Abbot | 素塵上人 | Silence. 素塵 is "plain dust", an old name for snow |
| Mo Lin, the Copyist | 莫臨 | To be told what to draw. Read as a sentence, his name says "do not copy" |

Elders joke when it is serious. Nobody explains their own symbolism. Lines are short enough to read on a phone.

## Foes

白袖客 bandit · 白羽 archer · 墨狼 wolf · 石敢當 guardian (real stones that guard roads and doors, now without a village) · 水鬼 wraith (the
drowned, who seek a substitute) · 素影 shade · 滅燭人 snuffer · 紙蛾 paper moth · 空燈 husk lantern · 白描 draft (a real term: drawing in pure line) ·
潑墨 blot (a real term: splashed ink) · 墨滴 droplet · 鈐印將 seal bearer (a general who stamps seals)

## Sword forms

The base moves are named after how a brush moves: 起・行・收 enter, travel, close (the combo) · 藏鋒 hidden tip (guard) · 回鋒
returning tip (deflect) · 留白 leave it blank (dodge: be where no ink is) · 高峰墜石 (plunge).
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
**Colours.** Ink, paper, vermilion, indigo, gamboge, malachite. Gold only on boards and seals.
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
| A moment that comes once in the story: a realm gained (the strokes of 永 so far), a region's boss beaten for the first time (one seal), 永 at the end, the signature | Anything that comes back: finishers, ranks, storms, rematches, duels, arrivals |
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

Checked against Chinese Wikisource on 2026-12-23: 《說文解字》 15, 《歷代名畫記》 7, 《夢溪筆談》 17, 《齊民要術》 9 (glue), 《莊子・盜跖》 (Weisheng) and 《荊楚歲時記》 (the five-coloured thread, by the name 長命縷), 《筆陣圖》, 《古畫品錄》 (six laws), 《苦瓜和尚畫語錄》 chapter 1 (shortened on the stone), 《畫筌》, 《無門關》
case 32, 《道德經》 8 and 64, 《論語》 9, 《莊子・養生主》, 《帝京景物略》 book 2 (winter chart), and the poems of Wang Wei, Zhang Ji, Li Shen, Liu Zongyuan
and Su Shi. 臨池學書，池水盡黑 is from Wei Heng's 《四體書勢》.

Not found in a full text yet, so not to be quoted: 膠敗而墨調 and the glue from antlers, both said to be in 《晁氏墨經》.

Taken from secondary sources only: the wording of the 石敢當 stone (other tellings write 壓 for 厭) and the palace chart's 亭前垂柳
(some write 庭前). The names of the eight strokes are standard. Traditional door couplets (未晚先投宿, 但願世間人無病, 耕讀傳家久, 向陽門第春常在 and
others) are common property and unsigned.

Made for this game: 一肩挑日月 / 兩腳踏江湖, 墜石成一點 / 陣雲起千山, 有燈皆是岸 / 無墨不成山, 池水千年黑 / 梅花一夜開, 門外千山雪 / 爐中一點春, the
guild rules, the painter's notes, and every inscription without an author.
