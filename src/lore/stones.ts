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
      note: 'Porters touch this stone for luck before a long journey. The corner has been worn smooth.',
    },
    {
      id: 'pole', kind: 'board', x: -13, z: 193, yaw: 1.4, title: 'Rules of the Carrying Pole Gang', head: '擔規',
      han: ['一不欺弱', '二不棄擔', '三不問來處', '四不留人在雨中'],
      english: 'One: do not bully the weak. Two: do not drop your load. Three: do not ask where a person comes from. Four: leave nobody standing in the rain.',
      note: 'The Carrying Pole Gang, 扁擔幫, has members in every river town. A porter in trouble lays his pole across two bowls in a teahouse, and any brother who sees it must help him.',
    },
    {
      id: 'dot', kind: 'stele', x: -48.5, z: 92.5, yaw: 0.6, title: 'The first stroke of Yong', head: '側',
      han: ['高峰墜石', '磕磕然', '實如崩也'], english: 'A stone falling from a high peak, knocking and knocking, as if the mountain itself gave way.', by: 'Battle Formation of the Brush, ascribed to Lady Wei',
      note: 'Lady Wei wrote this about the dot in calligraphy. The House of Yong made a sword move of it: leap high, and fall on the enemy like a boulder.',
    },
    {
      id: 'gate', kind: 'stele', x: -96, z: 60, yaw: 0.2, title: 'The House of Yong', head: '永',
      han: ['一字八筆', '一筆一境', '筆成字成', '字成人成'],
      english: 'One word, eight strokes. For each stroke, a realm. Complete the strokes, and the word is complete. Complete the word, and the disciple is complete.',
      note: '永字門, the House of Yong. It taught one sword art in eight strokes, after the word 永, "forever". Once it had three hundred disciples. Only Elder Wen is left.',
    },
    {
      id: 'guard', kind: 'stele', x: -85, z: 13, yaw: -0.6, title: 'The stone that dares', head: '石敢當',
      han: ['石敢當', '鎮百鬼', '厭災殃'], english: 'This stone dares stand up to them. It holds down a hundred ghosts. It turns disaster away.', by: 'From a Tang village stone, as tradition gives it',
      note: 'Villages set up such stones to keep evil spirits away. When the white swallowed the villages, the stones came to life. Now they attack everyone.',
    },
    {
      id: 'cloud', kind: 'cliff', x: -90, z: -26, yaw: 0.2, title: 'The second stroke of Yong', head: '勒',
      han: ['如千里陣雲', '隱隱然', '其實有形'], english: 'Like clouds drawn up in ranks for a thousand li: faint, faint, and yet they have a form.', by: 'Battle Formation of the Brush, ascribed to Lady Wei',
      note: 'The second stroke of the House of Yong. Its disciples had to climb this cliff with their lightness skill before they were allowed to learn it.',
    },
    {
      id: 'blank', kind: 'stele', x: -29, z: -104, yaw: -0.7, title: 'The creed of the White Void Temple', head: '留白',
      han: ['虛實相生', '無畫處', '皆成妙境'], english: 'Empty and full give birth to each other. Where nothing is painted, all is wonder.', by: 'Da Chongguang, The Painter\'s Trap',
      note: 'The monks of 留白寺, the White Void Temple, live by these lines. Their abbot, Suchen, came to believe that the world would be perfect if nothing were left in it.',
    },
    {
      id: 'water', kind: 'stele', x: 52, z: 82, yaw: -2.2, title: 'At the lake', head: '上善',
      han: ['上善若水', '水善利萬物', '而不爭'], english: 'The highest good is like water. It is good to all things, and contends with none.', by: 'Laozi, chapter 8',
      note: 'Somebody has scratched below it: "Good for fish, too. Bao was here."',
    },
    {
      id: 'end', kind: 'stele', x: 121, z: 37, yaw: 0.3, title: 'Where the water ends', head: '雲起',
      han: ['行到水窮處', '坐看雲起時'], english: 'I walk to where the water ends, and sit, and watch the clouds rise.', by: 'Wang Wei, Tang dynasty',
      note: 'Disciples of the House of Yong came to this island to learn the third stroke. They meditated here for a year before they were allowed to run on water.',
    },
    {
      id: 'painter', kind: 'stele', x: -7.6, z: -97.5, yaw: -0.5, title: 'The painter\'s first note', head: '未竟',
      han: ['此峰未竟', '非力不足', '留一筆', '待後來者'],
      english: 'This peak is unfinished. My strength did not fail. I leave one stroke, for whoever comes after.',
      note: 'The note bears no name. Nobody knows who the painter was, or why the summit was left unfinished seven hundred years ago.',
    },
  ],
  farbank: [
    {
      id: 'heights', kind: 'stele', x: -195, z: -42.5, yaw: 1.1, title: 'The ninth of the ninth', head: '重陽',
      han: ['遙知兄弟登高處', '遍插茱萸少一人'], english: 'Far off, I know, my brothers climb the heights with dogwood in their hair, and count one too few.', by: 'Wang Wei, Tang dynasty',
      note: 'On the Double Ninth, families climb the heights together and drink chrysanthemum wine. This year there are many empty places.',
    },
    {
      id: 'soot', kind: 'board', x: -37, z: -59, yaw: 0.2, title: 'Over the soot-house door', head: '煙墨',
      han: ['油盡成煙', '煙聚成墨', '墨落成山', '山下有燈'],
      english: 'The oil burns down to smoke. The smoke is gathered into ink. The ink falls, and is a mountain. Under the mountain, a lamp.',
      note: 'The best ink is made like this: lamps burn in a closed room, and the soot is brushed from bowls that hang above the flames. The gorge has made ink for the whole world since the painter\'s day.',
    },
    {
      id: 'guild', kind: 'board', x: -33, z: -40, yaw: 0.3, title: 'Rules of the Ten Thousand Lantern Guild', head: '燈規',
      han: ['天未黑', '燈先明', '寧少一盞飯', '不少一盞燈'], english: 'Before the sky is dark, the lamp is bright. Sooner go short a bowl of rice than a bowl of light.',
      note: 'The Song family has led the Ten Thousand Lantern Guild, 萬燈行, for eleven generations. The head of the family lights the first lamp each evening. The youngest child lights the last one, up in the tower.',
    },
    {
      id: 'rice', kind: 'stele', x: 84, z: -34, yaw: 0.9, title: 'On the terraces', head: '粒粒',
      han: ['誰知盤中飧', '粒粒皆辛苦'], english: 'Who thinks, over the bowl, that every grain of it was toil?', by: 'Li Shen, Tang dynasty',
      note: 'Children here learn it before they learn to use chopsticks, and hear it again every time they leave a grain.',
    },
    {
      id: 'names', kind: 'stele', x: -53, z: -119, yaw: 0.4, title: 'The stone of names', head: '記名',
      han: ['放一燈', '記一人', '有人記得', '便不曾去'], english: 'Float one lamp, remember one name. Whoever is remembered has not gone.',
      note: 'People float these lamps for those whom the white has taken. Many lamps have no name on them, because nobody can remember it.',
    },
    {
      id: 'bell', kind: 'stele', x: -5, z: 101, yaw: 0.5, title: 'At the bell', head: '夜半鐘',
      han: ['月落烏啼霜滿天', '江楓漁火對愁眠', '姑蘇城外寒山寺', '夜半鐘聲到客船'],
      english: 'The moon sets, crows call, frost fills the sky. River maples, fishing fires, and a sleeper kept from sleep. From Cold Mountain Temple, beyond Suzhou\'s walls, the midnight bell comes to the traveller\'s boat.', by: 'Zhang Ji, Tang dynasty',
      note: 'The bell is struck at every watch of the night. The people of the gorge believe that the white cannot take a place while its bell is ringing.',
    },
    {
      id: 'letgo', kind: 'cliff', x: 12, z: 112, yaw: -0.4, title: 'The verse of the open hand', head: '撒手',
      han: ['劍刃上行', '冰稜上走', '不涉階梯', '懸崖撒手'], english: 'Walk on the sword\'s edge. Run on the ridge of ice. Climb by no stair. At the cliff, let go.', by: 'Wumen Huikai, The Gateless Barrier, case 32',
      note: 'A riddle of the Chan monks. The House of Yong made its sixth sword move from it.',
    },
    {
      id: 'fire', kind: 'stele', x: 162.5, z: -156, yaw: 2.7, title: 'Under the Unlit Tower', head: '火傳',
      han: ['指窮於為薪', '火傳也', '不知其盡也'], english: 'The fingers come to the end of the wood they feed it. The fire passes on, and nobody knows its end.', by: 'Zhuangzi, "The Secret of Caring for Life"',
      note: 'Song Wan learned to write by copying these lines. Under them she has scratched: "And who thinks of the wood?"',
    },
  ],
  inkstone: [
    {
      id: 'river', kind: 'stele', x: 6, z: 190, yaw: 0, title: 'River snow', head: '江雪',
      han: ['千山鳥飛絕', '萬徑人蹤滅', '孤舟簑笠翁', '獨釣寒江雪'], english: 'A thousand mountains, and no bird flies. Ten thousand paths, and no footprint. One boat, one old man in a straw cloak, fishing alone in the cold river snow.', by: 'Liu Zongyuan, Tang dynasty',
      note: 'The birds disappeared from this lake first. Then the fishermen disappeared.',
    },
    {
      id: 'nines', kind: 'board', x: -27.6, z: 139.6, yaw: 1.35, title: 'The chart of nines', head: '消寒',
      han: ['亭前垂柳', '珍重待春風'], english: 'The willow before the pavilion waits, with care, for the spring wind.', by: 'Winter chart, Qing palace',
      note: 'A winter chart has nine words of nine strokes. From the solstice on, you ink one stroke each day, and when all of them are black, spring is here. Grandmother Yin has been waiting to ink the last one for years.',
    },
    {
      id: 'pool', kind: 'stele', x: 2, z: 92, yaw: 0, title: 'The pool of ink', head: '墨池',
      han: ['臨池學書', '池水盡黑'], english: 'He practised writing at the pool, until all its water was black.', by: 'Wei Heng, on the calligrapher Zhang Zhi',
      note: 'The students of the Black Pool Academy have washed their brushes in this lake for seven hundred years. That is why the water is black.',
    },
    {
      id: 'goose', kind: 'stele', x: 182, z: -72, yaw: 0.3, title: 'The goose on the snow', head: '飛鴻',
      han: ['人生到處知何似', '應似飛鴻踏雪泥', '泥上偶然留指爪', '鴻飛那復計東西'],
      english: 'What is a life like, going here and there? A wild goose that treads on melting snow. By chance it leaves a claw mark in the slush, and flies, and gives no thought to east or west.', by: 'Su Shi, Song dynasty',
      note: 'The seventh stroke of the House of Yong is as light as a goose\'s foot on snow. Whoever hesitates on this slope falls into the crack.',
    },
    {
      id: 'pine', kind: 'stele', x: 90, z: -161, yaw: 1.4, title: 'After the cold', head: '歲寒',
      han: ['歲寒', '然後知', '松柏之後凋也'], english: 'Only when the year turns cold do we learn that pine and cypress are the last to fade.', by: 'Confucius, Analects 9',
      note: 'Every student who left the Black Pool Academy, 墨池書院, planted a pine here. Lu Bushu still knows all their names.',
    },
    {
      id: 'laws', kind: 'board', x: -30, z: -165, yaw: 0.2, title: 'The six laws', head: '六法',
      han: ['一氣韻生動', '二骨法用筆', '三應物象形', '四隨類賦彩', '五經營位置', '六傳移模寫'],
      english: 'One: breath and life. Two: bone, in the use of the brush. Three: likeness to things. Four: colour according to kind. Five: a place for everything. Six: to pass it on by copying.', by: 'Xie He, Southern Qi dynasty',
      note: 'Mo Lin has circled the sixth law in red until the paper tore. Beside the first he has written: "How?"',
    },
    {
      id: 'one', kind: 'stele', x: -5, z: -152, yaw: 0.1, title: 'The one stroke', head: '一畫',
      han: ['太古無法', '太樸不散', '法於何立', '立於一畫'], english: 'In high antiquity there was no method, for the great simplicity was whole. On what does method stand? It stands on the one stroke.', by: 'Shitao, Qing dynasty (shortened)',
      note: 'The eighth realm of the House of Yong. Its founder needed his whole life to reach it.',
    },
    {
      id: 'unsigned', kind: 'stele', x: 14, z: -20, yaw: -0.7, title: 'The painter\'s last note', head: '無款',
      han: ['畫成而無款', '非忘也', '留此一角', '待君落名'], english: 'The painting has no signature. I did not forget. I leave this corner, and wait for you to set down your name.',
      note: 'The first note asked for one stroke. This one asks for a name.',
    },
  ],
};

export const ALL_STONES = Object.values(STONES).flat();
