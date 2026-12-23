/**
 * The end of the story, around the tenth tier, and what the climb after it means. docs/LORE.md says why it goes like this.
 * Words only: the rules are in src/sim/ending.ts. SIGNING is not built yet.
 */

/** The four treasures, one from each of those the hero let live and one from a friend. */
export interface Gift {
  id: 'paper' | 'soot' | 'stone' | 'brush';
  han: string;
  name: string;
  from: string;
  fromHan: string;
  /** Earliest tier (階), counted from 1. The tier's own name says why. */
  tier: number;
  /** What earns it. */
  after: string;
  lines: string[];
}

export const GIFTS: Gift[] = [
  {
    id: 'paper', han: '素紙', name: 'Heavenly Blank Paper', from: 'Abbot Suchen', fromHan: '素塵上人', tier: 5, after: 'a rematch in the valley, painted at the fifth tier or deeper',
    lines: ['Your cultivation has grown, young hero. I am no longer your match.', 'For forty years I guarded this sheet of paper and let no one write on it. I was wrong. Take it. Use it to finish the mountain.'],
  },
  {
    id: 'soot', han: '燈煙', name: 'Nine Nights Soot', from: 'Song Wan', fromHan: '宋晚', tier: 7, after: 'a rematch in the gorge, painted at the seventh tier or deeper',
    lines: ['I slept for three days, and then I swept the tower. This soot is from the nine nights when the lamps were dark.', 'My father says that the finest ink is made from it. Please take it. I want to see what you paint.'],
  },
  {
    id: 'stone', han: '舊硯', name: 'Ancient Inkstone', from: 'Mo Lin', fromHan: '莫臨', tier: 9, after: 'a rematch on the ink stick, painted at the ninth tier or deeper',
    lines: ['You used a move that I had never seen, and I did not copy it. I only watched.', 'This inkstone served the painter himself. I ground ink on it for forty years, for other people\'s pictures. Now it should serve yours.'],
  },
  {
    id: 'brush', han: '扁擔', name: 'Carrying Pole Brush', from: 'Young Tao', fromHan: '小陶', tier: 10, after: 'the storm of Nine Turns, with the other three in hand',
    lines: ['You are back! Bad news first. Your old pole split under a load of salt.', 'So I cut the good half down and tied goat hair to it. Elder Wen says that it is a fine brush. Go and finish that mountain, my friend.'],
  },
];

/** On the peak, one line for each stroke of 永 while the hero writes it. The storm and the old selves answer after each. */
export const STROKES = [
  'The dot falls like a boulder from a high peak.',
  'The level stroke. Clouds gather in ranks for a thousand li.',
  'The upright. The lake grows as still as a mirror.',
  'The hook. Your sword cries out in its sheath.',
  'The rising stroke. Ten thousand lamps flare up in the gorge.',
  'The long sweep. The wind drives the last of the white from the sky.',
  'The short sweep. Wild geese return to the south.',
  'The last press. The mountain has its summit.',
];

/** What the three were before, drawn in bare outline. They come back to ask whether it was meant. */
export const OLD_SELVES = [
  { boss: 'abbot', line: '"You have stained a perfect world."', helper: 'Abbot Suchen steps between you. "That was my sin. I will face it myself."' },
  { boss: 'lastlamp', line: '"Let the lamps go out. Let everyone sleep."', helper: 'Song Wan catches the pole. "I have slept enough. Go home."' },
  { boss: 'copyist', line: '"I know every move you have. You cannot win."', helper: 'Mo Lin blocks the brush with his own. "That was years ago. We have both learned new ones."' },
] as const;

/** When the eighth stroke is down. */
export const FINISHED = { seal: '永', han: '畫成', title: 'The picture is finished', text: 'The mountain stands whole for the first time in seven hundred years. Down in the village, Aunt Qiu has lit the stove.' };

/** That night, at the noodle stall. The hero says nothing, as always. */
export const DINNER: { who: string; han: string; line: string }[] = [
  { who: 'Aunt Qiu', han: '邱嬸', line: 'Sit down, all of you! Tonight nobody pays. Except for you, young hero. You still owe me three roof tiles.' },
  { who: 'Elder Wen', han: '文老', line: 'I have set out a third cup this year. Suchen, you old fool, sit down and eat with us.' },
  { who: 'Abbot Suchen', han: '素塵上人', line: 'Forty years without chilli. Aunt Qiu, please, a large spoonful.' },
  { who: 'Old Song', han: '宋掌燈', line: 'My daughter slept until noon, so I lit all ten thousand lamps myself. My back is killing me. I have never been so happy.' },
  { who: 'Mo Lin', han: '莫臨', line: 'I drew the noodles from memory, and made two mistakes. Master Lu says that it is my best picture.' },
  { who: 'Old Bao', han: '老鮑', line: 'I rowed across the river and back tonight, just to look at the far bank.' },
  { who: 'Young Tao', han: '小陶', line: 'I told you that you would owe me a big dinner. Pass the dumplings!' },
];

/** The last card of the story. */
export const LAST = { han: '無款', title: 'Unsigned', text: 'In the corner of the scroll there is one empty space, the size of a name. The painter never signed the work.' };

/** What people say from then on. */
export const AFTERWARDS: Record<string, string[]> = {
  elder: ['The painter left two notes. You have answered the first one, and the mountain is whole.', 'The second is carved into a stone by the frozen lake. He wants the one who finished his scroll to sign it. Only a master of the twentieth tier can hold the brush for that.', 'Take your time, child. My teacher never saw anyone get past the tenth.'],
  porter: ['I hung the other half of your pole on your old peg. The Carrying Pole Gang will always keep your place.'],
};

/** The twentieth tier, 落款. The name is what the player types. Who the painter was is never said. */
export const SIGNING = {
  ask: 'Sign the scroll with your name.',
  done: { seal: '款', han: '落款', title: 'Signed', text: 'The ink dries, and the scroll has a master. Far below, a young porter puts down his load, looks up at the mountain and reads your name.' },
  /** The note under the painter's last stone, once there is a name. */
  stone: 'Your name now stands under the painter\'s note.',
};
