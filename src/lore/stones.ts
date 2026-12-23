import type { Region } from '../sim/level';

/**
 * Things to read: stones by the road, carvings, and papers on a wall. Chinese paintings are written on by those who
 * loved them, so the travellers who passed through this one left lines of the old poets behind. Lines with a `by` are
 * real and were checked against their source; lines without one belong to this world. See docs/LORE.md.
 */
export interface Stone {
  id: string;
  kind: 'stele' | 'cliff' | 'board';
  x: number;
  z: number;
  /** Which way its face looks. 0 is south. */
  yaw: number;
  title: string;
  /** The heading, written large on the stone itself. At most four characters. */
  head: string;
  /** Columns, first one on the right. */
  han: string[];
  english: string;
  /** Author and work, for a line that is really theirs. */
  by?: string;
  /** What it has to do with the story. */
  note: string;
}

export const STONES: Record<Region['id'], Stone[]> = {
  valley: [
    {
      id: 'road', kind: 'stele', x: -7.6, z: 150.5, yaw: 0.35, title: 'The milestone', head: '千里',
      han: ['千里之行', '始於足下'], english: 'A journey of a thousand li begins beneath your feet.', by: 'Laozi, chapter 64',
      note: 'Every porter touches it on the way out. The corner is worn as smooth as a teacup.',
    },
    {
      id: 'pole', kind: 'board', x: -13, z: 193, yaw: 1.4, title: 'Rules of the Shoulder-Pole Brotherhood', head: '擔規',
      han: ['一不欺弱', '二不棄擔', '三不問來處', '四不留人在雨中'],
      english: 'One: do not bully the weak. Two: do not drop your load. Three: do not ask where a person comes from. Four: leave nobody standing in the rain.',
      note: 'Your brotherhood, 扁擔會. Lay your pole across two bowls in any teahouse, and whoever turns one bowl over is family.',
    },
    {
      id: 'dot', kind: 'stele', x: -48.5, z: 92.5, yaw: 0.6, title: 'The first stroke of Yong', head: '側',
      han: ['高峰墜石', '磕磕然', '實如崩也'], english: 'A stone falling from a high peak, knocking and knocking, as if the mountain itself gave way.', by: 'Battle Formation of the Brush, ascribed to Lady Wei',
      note: 'She meant the dot of a brush. The House of Yong read it as swordsmanship: leap, and come down like that.',
    },
    {
      id: 'gate', kind: 'stele', x: -96, z: 60, yaw: 0.2, title: 'The House of Yong', head: '永',
      han: ['一字八筆', '一筆一境', '筆成字成', '字成人成'],
      english: 'One word, eight strokes. For each stroke, a realm. When the strokes are done the word is done, and so are you.',
      note: '永字門, the school that taught the sword out of a copybook. 永 means "forever". Bamboo grows through its practice yard now.',
    },
    {
      id: 'guard', kind: 'stele', x: -85, z: 13, yaw: -0.6, title: 'The stone that dares', head: '石敢當',
      han: ['石敢當', '鎮百鬼', '厭災殃'], english: 'This stone dares stand up to them. It holds down a hundred ghosts. It turns disaster away.', by: 'From a Tang village stone, as tradition gives it',
      note: 'Villages set such stones where a road points straight at a door. With no village left behind them, these ones got up and walked.',
    },
    {
      id: 'cloud', kind: 'cliff', x: -90, z: -26, yaw: 0.2, title: 'The second stroke of Yong', head: '勒',
      han: ['如千里陣雲', '隱隱然', '其實有形'], english: 'Like clouds drawn up in ranks for a thousand li: faint, faint, and yet they have a form.', by: 'Battle Formation of the Brush, ascribed to Lady Wei',
      note: 'The level stroke. From here the House of Yong went up by leaping, and carved this for those who looked for steps.',
    },
    {
      id: 'blank', kind: 'stele', x: -29, z: -104, yaw: -0.7, title: 'The creed of the Temple of the Left Blank', head: '留白',
      han: ['虛實相生', '無畫處', '皆成妙境'], english: 'Empty and full give birth to each other. Where nothing is painted, all is wonder.', by: 'Da Chongguang, The Painter\'s Trap',
      note: 'The monks of 留白寺 swept a path each morning and left the snow beside it untouched. Then their abbot, Suchen, read only the second half of the line.',
    },
    {
      id: 'water', kind: 'stele', x: 52, z: 82, yaw: -2.2, title: 'At the lake', head: '上善',
      han: ['上善若水', '水善利萬物', '而不爭'], english: 'The highest good is like water. It is good to all things, and contends with none.', by: 'Laozi, chapter 8',
      note: 'Below it, smaller and in a worse hand: "But it does get into the boots. Bao."',
    },
    {
      id: 'end', kind: 'stele', x: 121, z: 37, yaw: 0.3, title: 'Where the water ends', head: '雲起',
      han: ['行到水窮處', '坐看雲起時'], english: 'I walk to where the water ends, and sit, and watch the clouds rise.', by: 'Wang Wei, Tang dynasty',
      note: 'Swordsmen of Yong came to the island for their third stroke. Most of them sat for a year. The hurried ones sat for three.',
    },
    {
      id: 'painter', kind: 'stele', x: -7.6, z: -97.5, yaw: -0.5, title: 'The painter\'s first note', head: '未竟',
      han: ['此峰未竟', '非力不足', '留一筆', '待後來者'],
      english: 'This peak is unfinished. My strength did not fail. I leave one stroke, for whoever comes after.',
      note: 'There is no name under it. In all the scroll there is no name: 無款, unsigned. The valley has argued for generations whether that was modesty or fear.',
    },
  ],
  farbank: [
    {
      id: 'heights', kind: 'stele', x: -195, z: -42.5, yaw: 1.1, title: 'The ninth of the ninth', head: '重陽',
      han: ['遙知兄弟登高處', '遍插茱萸少一人'], english: 'Far off, I know, my brothers climb the heights with dogwood in their hair, and count one too few.', by: 'Wang Wei, Tang dynasty',
      note: 'On the Double Ninth the gorge climbs its cliffs, drinks chrysanthemum wine, and counts heads. This year they counted twice.',
    },
    {
      id: 'soot', kind: 'board', x: -37, z: -59, yaw: 0.2, title: 'Over the soot-house door', head: '煙墨',
      han: ['油盡成煙', '煙聚成墨', '墨落成山', '山下有燈'],
      english: 'The oil burns down to smoke. The smoke is gathered into ink. The ink falls, and is a mountain. Under the mountain, a lamp.',
      note: 'This is how the best ink is really made: lamps burn in a closed room, and the soot is brushed from bowls hung over the flames. Ten thousand lamps, and the scroll never ran out of black.',
    },
    {
      id: 'guild', kind: 'board', x: -33, z: -40, yaw: 0.3, title: 'Rules of the Lampkeepers\' Guild', head: '燈規',
      han: ['天未黑', '燈先明', '寧少一盞飯', '不少一盞燈'], english: 'Before the sky is dark, the lamp is bright. Sooner go short a bowl of rice than a bowl of light.',
      note: 'The Song family has held the guild, 掌燈行, for eleven generations. The first lamp is lit by the eldest, and the last, in the tower, by the youngest.',
    },
    {
      id: 'rice', kind: 'stele', x: 84, z: -34, yaw: 0.9, title: 'On the terraces', head: '粒粒',
      han: ['誰知盤中飧', '粒粒皆辛苦'], english: 'Who thinks, over the bowl, that every grain of it was toil?', by: 'Li Shen, Tang dynasty',
      note: 'Children here learn it before they learn to use chopsticks, and hear it again every time they leave a grain.',
    },
    {
      id: 'names', kind: 'stele', x: -53, z: -119, yaw: 0.4, title: 'The stone of names', head: '記名',
      han: ['放一燈', '記一人', '有人記得', '便不曾去'], english: 'Float one lamp, remember one name. Whoever is remembered has not gone.',
      note: 'The lamps on the river are for those who were rubbed out. Some have no name on them, only "the one who sat by the window".',
    },
    {
      id: 'bell', kind: 'stele', x: -5, z: 101, yaw: 0.5, title: 'At the bell', head: '夜半鐘',
      han: ['月落烏啼霜滿天', '江楓漁火對愁眠', '姑蘇城外寒山寺', '夜半鐘聲到客船'],
      english: 'The moon sets, crows call, frost fills the sky. River maples, fishing fires, and a sleeper kept from sleep. From Cold Mountain Temple, beyond Suzhou\'s walls, the midnight bell comes to the traveller\'s boat.', by: 'Zhang Ji, Tang dynasty',
      note: 'The bell is struck at each of the five watches. It is said that a place can be erased while it is asleep, and not while it is listening.',
    },
    {
      id: 'letgo', kind: 'cliff', x: 12, z: 112, yaw: -0.4, title: 'The verse of the open hand', head: '撒手',
      han: ['劍刃上行', '冰稜上走', '不涉階梯', '懸崖撒手'], english: 'Walk on the sword\'s edge. Run on the ridge of ice. Climb by no stair. At the cliff, let go.', by: 'Wumen Huikai, The Gateless Barrier, case 32',
      note: 'A riddle of the Chan monks. The House of Yong took it as directions.',
    },
    {
      id: 'fire', kind: 'stele', x: 162.5, z: -156, yaw: 2.7, title: 'Under the Unlit Tower', head: '火傳',
      han: ['指窮於為薪', '火傳也', '不知其盡也'], english: 'The fingers come to the end of the wood they feed it. The fire passes on, and nobody knows its end.', by: 'Zhuangzi, "The Secret of Caring for Life"',
      note: 'Song Wan learned to write by copying this. Scratched beneath it, new: "And who asks the wood?"',
    },
  ],
  inkstone: [
    {
      id: 'river', kind: 'stele', x: 6, z: 190, yaw: 0, title: 'River snow', head: '江雪',
      han: ['千山鳥飛絕', '萬徑人蹤滅', '孤舟簑笠翁', '獨釣寒江雪'], english: 'A thousand mountains, and no bird flies. Ten thousand paths, and no footprint. One boat, one old man in a straw cloak, fishing alone in the cold river snow.', by: 'Liu Zongyuan, Tang dynasty',
      note: 'Here it was never only a poem. The birds went first.',
    },
    {
      id: 'nines', kind: 'board', x: -27.6, z: 139.6, yaw: 1.35, title: 'The chart of nines', head: '消寒',
      han: ['亭前垂柳', '珍重待春風'], english: 'The willow before the pavilion waits, with care, for the spring wind.', by: 'Winter chart, Qing palace',
      note: 'Nine characters of nine strokes. From the winter solstice you ink one stroke each day, and when all eighty-one are black it is spring. Grandmother Yin has been on the last stroke for years. "It has to be the right day," she says.',
    },
    {
      id: 'pool', kind: 'stele', x: 2, z: 92, yaw: 0, title: 'The pool of ink', head: '墨池',
      han: ['臨池學書', '池水盡黑'], english: 'He practised writing at the pool, until all its water was black.', by: 'Wei Heng, on the calligrapher Zhang Zhi',
      note: 'There was one brush in the studio and one copyist to wash it. The lake is as deep as his patience.',
    },
    {
      id: 'goose', kind: 'stele', x: 182, z: -72, yaw: 0.3, title: 'The goose on the snow', head: '飛鴻',
      han: ['人生到處知何似', '應似飛鴻踏雪泥', '泥上偶然留指爪', '鴻飛那復計東西'],
      english: 'What is a life like, going here and there? A wild goose that treads on melting snow. By chance it leaves a claw mark in the slush, and flies, and gives no thought to east or west.', by: 'Su Shi, Song dynasty',
      note: 'The seventh stroke of Yong is a peck: touch, and be gone. Those who dig in their heels do not cross the crack.',
    },
    {
      id: 'pine', kind: 'stele', x: 90, z: -161, yaw: 1.4, title: 'After the cold', head: '歲寒',
      han: ['歲寒', '然後知', '松柏之後凋也'], english: 'Only when the year turns cold do we learn that pine and cypress are the last to fade.', by: 'Confucius, Analects 9',
      note: 'The students of 臨池院, the Academy by the Pool, planted a pine for each one who left. There are a great many pines.',
    },
    {
      id: 'laws', kind: 'board', x: -30, z: -165, yaw: 0.2, title: 'The six laws', head: '六法',
      han: ['一氣韻生動', '二骨法用筆', '三應物象形', '四隨類賦彩', '五經營位置', '六傳移模寫'],
      english: 'One: breath and life. Two: bone, in the use of the brush. Three: likeness to things. Four: colour according to kind. Five: a place for everything. Six: to pass it on by copying.', by: 'Xie He, Southern Qi dynasty',
      note: 'The sixth is circled in red, again and again, until the paper has torn. Beside the first, in a small neat hand: "How?"',
    },
    {
      id: 'one', kind: 'stele', x: -5, z: -152, yaw: 0.1, title: 'The one stroke', head: '一畫',
      han: ['太古無法', '太樸不散', '法於何立', '立於一畫'], english: 'In high antiquity there was no method, for the great simplicity was whole. On what does method stand? It stands on the one stroke.', by: 'Shitao, Qing dynasty (shortened)',
      note: 'The eighth realm of Yong. It took the founder of the school his whole life to reach it, and what he drew there was a line.',
    },
    {
      id: 'unsigned', kind: 'stele', x: 14, z: -20, yaw: -0.7, title: 'The painter\'s last note', head: '無款',
      han: ['畫成而無款', '非忘也', '留此一角', '待君落名'], english: 'The painting has no signature. I did not forget. I leave this corner, and wait for you to set down your name.',
      note: 'The first note asked for a stroke. This one asks who drew it.',
    },
  ],
};

export const ALL_STONES = Object.values(STONES).flat();
