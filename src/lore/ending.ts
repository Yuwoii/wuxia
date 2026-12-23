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
    id: 'paper', han: '素紙', name: 'The Blank Sheet', from: 'Abbot Suchen', fromHan: '素塵上人', tier: 5, after: 'a rematch in the valley, painted at the fifth tier or deeper',
    lines: ['You hit harder than last time. The mountain is also darker than last time. I believe those are the same thing.', 'I have one sheet of paper. I kept it blank for forty years, and I was proud of it. Take it. It is time somebody spoiled it.'],
  },
  {
    id: 'soot', han: '燈煙', name: 'Nine Nights of Soot', from: 'Song Wan', fromHan: '宋晚', tier: 7, after: 'a rematch in the gorge, painted at the seventh tier or deeper',
    lines: ['I slept first. Then I swept the tower. This is what nine dark nights leave in a lamp bowl.', 'It is only dust until something holds it. My father says that about families. He said it to me, this time.'],
  },
  {
    id: 'stone', han: '舊硯', name: 'The Worn Inkstone', from: 'Mo Lin', fromHan: '莫臨', tier: 9, after: 'a rematch on the ink stick, painted at the ninth tier or deeper',
    lines: ['Again you did something I had not seen. I wrote none of it down. I am quite pleased about that.', 'I ground ink on this for everybody\'s pictures but mine. There is a hollow in it, the shape of other people. It still holds water. Use it.'],
  },
  {
    id: 'brush', han: '扁擔', name: 'Your Carrying Pole', from: 'Young Tao', fromHan: '小陶', tier: 10, after: 'the storm of Nine Turns, with the other three in hand',
    lines: ['I said a month, perhaps two. It split under a load of salt, so I cut the good half down and tied on some goat. The goat did not mind. He minded a little.', 'It is still your pole. It is only for carrying something else now.'],
  },
];

/** On the peak, one line for each stroke of 永 while the hero writes it. The storm and the old selves answer after each. */
export const STROKES = [
  'The dot. A stone lets go of the mountain.',
  'The level stroke. A thousand li of cloud fall into line.',
  'The upright. The water stands still to look.',
  'The hook. The old sword leaps.',
  'The rising stroke. Every lamp in the gorge leans the same way.',
  'The long sweep. Let go.',
  'The short sweep. A goose, and then the print of a goose.',
  'The last press. The brush opens.',
];

/** What the three were before, drawn in bare outline. They come back to ask whether it was meant. */
export const OLD_SELVES = [
  { boss: 'abbot', line: '"It was clean before you came."', helper: 'Suchen steps between. "It was empty. I have looked the word up."' },
  { boss: 'lastlamp', line: '"If I sit down, who will hold it up?"', helper: 'Song Wan takes the pole out of her own hands. "Sit down."' },
  { boss: 'copyist', line: '"Show me how it ends, and I will do it for you."', helper: 'Mo Lin turns his own page over. The back is blank. "Nobody knows how it ends. It is wonderful."' },
] as const;

/** When the eighth stroke is down. */
export const FINISHED = { seal: '永', han: '畫成', title: 'The picture is finished', text: 'Nobody cheers. It is very late, and everyone is hungry.' };

/** That night, at the noodle stall. The hero says nothing, as always. */
export const DINNER: { who: string; han: string; line: string }[] = [
  { who: 'Aunt Qiu', han: '邱嬸', line: 'Sit, all of you. Two coppers each. Not you. You owe me three tiles.' },
  { who: 'Elder Wen', han: '文老', line: 'Three cups this year. He says the lower corner wants more white. I said, sit down, Suchen, and eat.' },
  { who: 'Abbot Suchen', han: '素塵上人', line: 'With chilli, please.' },
  { who: 'Old Song', han: '宋掌燈', line: 'She slept until noon. I lit all ten thousand myself. My back is broken. Look how well she looks.' },
  { who: 'Mo Lin', han: '莫臨', line: 'I have drawn the noodles. They do not look like anybody\'s noodles.' },
  { who: 'Old Bao', han: '老鮑', line: 'A river with two sides. I rowed over and back tonight for no reason at all.' },
  { who: 'Young Tao', han: '小陶', line: 'You see? I said it would be a very large dinner.' },
];

/** The last card of the story. */
export const LAST = { han: '無款', title: 'Unsigned', text: 'In the corner of the scroll there is one blank space, about as wide as a name. Everyone has seen it. Nobody has said a word.' };

/** What people say from then on. */
export const AFTERWARDS: Record<string, string[]> = {
  elder: ['He left two notes, you know. The first asked for a stroke, and you gave it a whole word.', 'The second is on the lake, under the ice wind. It does not ask what you can do. It asks who did it. I am told that one takes longer.', 'There is no hurry. The mountain is not going anywhere. You saw to that.'],
  porter: ['I hung the other half of your pole on your peg. So that it is taken.'],
};

/** The twentieth tier, 落款. The name is what the player types. Who the painter was is never said. */
export const SIGNING = {
  ask: 'There is room here for one name.',
  done: { seal: '款', han: '落款', title: 'Signed', text: 'The ink dries. Somewhere below, a porter puts down a load, looks up at the mountain, and reads who made it.' },
  /** The note under the painter's last stone, once there is a name. */
  stone: 'There is a name under it now. It is yours.',
};
