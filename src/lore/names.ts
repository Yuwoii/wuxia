import type { EnemyKind, Region } from '../sim/level';

/**
 * Every Chinese name in one place, so that each can be checked and the brush font can be cut to fit.
 * Traditional characters throughout. docs/LORE.md says where each comes from.
 */

type Place = Region['id'];

export const TITLE = { han: '未竟峰', scroll: '萬里無款圖' };

/** The name of each area, the season it is painted in, and the treasure of the study it stands for. */
export const PLACES: Record<Place, { han: string; season: string; treasure: string }> = {
  valley: { han: '野渡', season: '穀雨・暮春', treasure: '紙' },
  farbank: { han: '萬燈峽', season: '重陽・深秋', treasure: '墨' },
  inkstone: { han: '硯池', season: '冬至・長夜', treasure: '硯' },
};

/** One realm, one stroke of the character 永, in the order in which it is written. */
export const REALM_LORE: { han: string; stroke: string; pinyin: string; says: string }[] = [
  { han: '塵中境', stroke: '側', pinyin: 'cè', says: 'The dot, leaning like a stone about to fall.' },
  { han: '踏雲境', stroke: '勒', pinyin: 'lè', says: 'The level stroke, held back like a horse on the rein.' },
  { han: '止水境', stroke: '努', pinyin: 'nǔ', says: 'The upright, straining like a drawn bow.' },
  { han: '劍心境', stroke: '趯', pinyin: 'tì', says: 'The hook, which gathers its strength and leaps.' },
  { han: '留影境', stroke: '策', pinyin: 'cè', says: 'The rising stroke, quick as the flick of a whip.' },
  { han: '撒手境', stroke: '掠', pinyin: 'lüè', says: 'The long sweep, which skims past and lets go.' },
  { han: '飛鴻境', stroke: '啄', pinyin: 'zhuó', says: 'The short sweep, like a bird pecking in flight.' },
  { han: '一畫境', stroke: '磔', pinyin: 'zhé', says: 'The last press. The brush opens, and the word is complete.' },
];

/** Sword forms, by the name the game's code gives them. */
export const FORMS = {
  combo: { han: '起・行・收', name: 'Enter, travel, close' },
  plunge: { han: '高峰墜石', name: 'Stone Falls from the High Peak' },
  guard: { han: '藏鋒', name: 'Hidden Tip' },
  deflect: { han: '回鋒', name: 'Returning Tip' },
  swift: { han: '神行', name: 'Swift as a Spirit' },
  stem: { han: '借竹騰身', name: 'Borrow the Bamboo' },
  dodge: { han: '留白', name: 'Leave It Blank' },
  crescent: { han: '殘月', name: 'Crescent' },
  ripple: { han: '漣漪', name: 'Ripple' },
  rain: { han: '劍雨', name: 'Sword Rain' },
  fly: { han: '御劍', name: 'Sword Flight' },
  echo: { han: '移燈換影', name: 'Echo Step' },
  paint: { han: '墨橋', name: 'Bridge of Ink' },
  ride: { han: '飛鴻踏雪', name: 'Wild Goose Treads the Snow' },
  line: { han: '一畫開天', name: 'One Stroke Opens the Sky' },
} as const;

/** The three techniques in the order of TECHNIQUES. */
export const TECHNIQUE_HAN = [FORMS.crescent.han, FORMS.ripple.han, FORMS.rain.han];

export const PEOPLE: Record<string, string> = {
  elder: '文老', ferryman: '老鮑', healer: '蘭姑', cook: '邱嬸', watchman: '阿榮', porter: '小陶', weaver: '舒織娘', sleeve: '孟三娘', borrower: '借老魔', beggar: '九袋長老',
  lamplighter: '宋掌燈', tea: '哈媽媽', bridgekeeper: '刀叔', wayhouse: '殷婆婆',
};

export const FOES: Record<EnemyKind, string> = {
  bandit: '白袖客', archer: '白羽', wolf: '墨狼', guardian: '石敢當', wraith: '水鬼', shade: '素影', abbot: '素塵上人',
  snuffer: '滅燭人', moth: '紙蛾', husk: '空燈', lastlamp: '宋晚',
  draft: '白描', blot: '潑墨', droplet: '墨滴', sealer: '鈐印將', copyist: '莫臨',
  leisandan: '雷山', kuzhu: '苦竹師太', yanjiu: '燕九娘', liuwuxian: '柳無弦', lubushu: '陸不書', demon: '心魔',
};

export const SHRINES: Record<Place, string[]> = {
  valley: ['聽雲', '止水', '劍心'],
  farbank: ['掌燈', '聞鐘', '守塔'],
  inkstone: ['雪肩', '臨池'],
};

export const BEACONS = ['埠頭燈', '梯田燈', '望鄉燈', '鐘崖燈', '塔燈'];

/** Written over gates, right to left. The first line of a couplet hangs on the right of whoever faces it. */
export const GATES = {
  village: { board: '始於足下', couplet: ['一肩挑日月', '兩腳踏江湖'], back: '野渡' },
  bamboo: { board: '永字門', couplet: ['墜石成一點', '陣雲起千山'], back: '心正筆正' },
  gorge: { board: '萬燈峽', couplet: ['有燈皆是岸', '無墨不成山'] },
  studio: { board: '墨池書院', couplet: ['池水千年黑', '梅花一夜開'] },
};

/** Moves of the second pass on combat. `cry` can flash over the picture, `says` is for the journal. */
export const MOVES = {
  five: { han: '連筆五式', seal: '連', name: 'Five Linked Strokes', says: 'Five sword cuts in one unbroken motion, as a master of grass script writes five words without lifting the brush.', cuts: ['落筆', '行筆', '轉鋒', '蝶戀花', '仙人指路'], cutNames: ['Set the Brush', 'Draw It Out', 'Turn the Tip', 'Butterfly Loves the Flower', 'The Immortal Points the Way'] },
  shadow: { han: '墨影', seal: '墨', name: 'Ink Shadow', says: 'Dodge at the last instant, and the enemy cuts only the ink shadow you leave behind.' },
  rising: { han: '魚躍龍門', seal: '躍', name: 'Carp Leaps the Dragon Gate', says: 'A rising cut that throws the enemy into the air. It is named after the carp that leaps the Dragon Gate and turns into a dragon.' },
  last: { han: '絕筆', seal: '絕', name: 'Last Stroke', says: 'The killing stroke of the House of Yong, for an enemy who has been brought to his knees. The school allowed no one to practise it on a living man.' },
  intent: { han: '劍意', seal: '意', name: 'Sword Intent', says: 'The will of the sword, which gathers as you fight. Masters are said to win with it before the blade is drawn.' },
  thousand: { han: '千鋒一筆', seal: '千', name: 'A Thousand Tips, One Stroke', says: 'The highest art of the House of Yong. Sword intent becomes a thousand blades, and all of them fall as one stroke.' },
  dragonfly: { han: '蜻蜓點水', seal: '點', name: 'Dragonfly Touches the Water', says: 'A lightness skill as old as the martial world. You step on an enemy\'s head and leap again.' },
  eaves: { han: '飛簷走壁', seal: '簷', name: 'Flying Eaves, Walking Walls', says: 'The lightness skill of thieves and night riders. You run along walls and over rooftops.' },
} as const;

/** For the finisher, written across the picture. */
export const CRIES = [
  { han: '斷', says: 'Cut' },
  { han: '絕筆', says: 'The last stroke' },
  { han: '收鋒', says: 'The tip is drawn in' },
  { han: '一筆勾銷', says: 'One stroke settles the account' },
  { han: '入木三分', says: 'Three tenths deep into the wood' },
  { han: '力透紙背', says: 'Through the back of the paper' },
  { han: '畫龍點睛', says: 'And last, the dragon\'s eye' },
  { han: '一氣呵成', says: 'All in one breath' },
];
