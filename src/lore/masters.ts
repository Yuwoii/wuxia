import type { Region } from '../sim/level';

/** Hidden masters, for the duels that docs/PLAN.md speaks of. Where they stand is a suggestion. */
export interface Master {
  id: string;
  name: string;
  han: string;
  school: string;
  schoolHan: string;
  region: Region['id'];
  /** Where, in words. */
  place: string;
  arms: string;
  /** The book they give up when beaten. */
  manual: string;
  manualHan: string;
  /** The twist it puts on a move of MOVES or FORMS. */
  twist: string;
  look: string;
  greeting: string[];
  /** One line when the duel starts, one when it is lost, and one if they win. */
  duel: [start: string, beaten: string, wins: string];
}

export const MASTERS: Master[] = [
  {
    id: 'leisandan', name: 'Lei Three-Loads', han: '雷三擔', school: 'Shoulder-Pole Brotherhood', schoolHan: '扁擔會', region: 'valley',
    place: 'the fields east of the road, near (52, 98), asleep against a load of salt', arms: 'a carrying pole of old mulberry',
    manual: 'Three Loads, One Shoulder', manualHan: '一肩三擔', twist: 'Five Linked Strokes: the last cut sweeps all the way round',
    look: 'broad, sixty, one shoulder lower than the other, straw sandals, a towel round the neck',
    greeting: ['You put your pole down, I hear. For a sword. A sword carries nothing. Try eating off a sword.', 'Show me it was worth it. If you win, there is a book. If I win, you take the salt to market.'],
    duel: ['Mind your toes.', 'Ha! Good. Straight back, bent knees. You are still a porter.', 'Market is that way. It is only forty li.'],
  },
  {
    id: 'kuzhu', name: 'Sister Kuzhu', han: '苦竹師太', school: 'Temple of the Left Blank', schoolHan: '留白寺', region: 'valley',
    place: 'the bamboo forest, near (-116, 40), sweeping a path that leads nowhere', arms: 'a bamboo broom',
    manual: 'Sweeping Leaves', manualHan: '掃葉譜', twist: 'Returning Tip: a deflected blow also throws back everyone behind the one who struck',
    look: 'small, straight, grey robe with a patched sleeve, shaved head, seventy',
    greeting: ['Every day I sweep the path, and every day it is covered again. People take that for a complaint.', 'I left the temple when the abbot swept away the path as well. Raise your sword. I will only be sweeping.'],
    duel: ['There is a leaf on you.', 'Clean. Thank you. Now it will all fall again.', 'There. Swept.'],
  },
  {
    id: 'yanjiu', name: 'Swallow Nine', han: '燕九娘', school: 'no school, and several warrants', schoolHan: '無門無派', region: 'farbank',
    place: 'the cliff top west of the high bridge, near (-92, 34)', arms: 'a pair of short blades on a red cord',
    manual: 'The Swallow Skims Three Times', manualHan: '燕子三抄水', twist: 'Dragonfly Touches the Water: up to three heads in a row, each leap higher',
    look: 'thirty, sleeves tied back with red cord, one earring, always sitting on something not meant for it',
    greeting: ['Uncle Knife says nobody runs on his handrail. I say, define nobody.', 'I stole this book from a man who stole it from the palace. I would love to see somebody do it properly.'],
    duel: ['Do not look down. Look at me.', 'Take it, take it! I only ever read the pictures.', 'And that is why you hold the rope.'],
  },
  {
    id: 'liuwuxian', name: 'Liu No-String', han: '柳無弦', school: 'the Bell Cliff', schoolHan: '聞鐘崖', region: 'farbank',
    place: 'beside the Bell Shrine, near (20, 96), with a zither that has no strings', arms: 'a thin sword drawn out of the zither',
    manual: 'Listening to the Wind', manualHan: '聽風譜', twist: 'Ink Shadow: the slow moment lasts longer if your eyes are off the enemy',
    look: 'blind, forty, white cloth over the eyes, long loose hair, a very old seven-string qin without strings',
    greeting: ['Laozi says the greatest music makes little sound. I took off the strings one at a time to be sure. He is right, but it does not pay.', 'You breathe before you strike. Everybody does. Come, and I will tell you when.'],
    duel: ['Now.', 'That time I heard nothing. How lovely.', 'You breathed.'],
  },
  {
    id: 'lubushu', name: 'Lu Writes-Nothing', han: '陸不書', school: 'Academy by the Pool', schoolHan: '臨池院', region: 'inkstone',
    place: 'the pine by the crack, near (106, -177), at a mound of worn-out brushes', arms: 'a brush as long as a spear, dry',
    manual: 'The Grave of Brushes', manualHan: '退筆塚', twist: 'Last Stroke: it can be struck from farther off, as a line of ink',
    look: 'eighty, thin as a brush, eyebrows to the cheekbones, scholar\'s cap, ink under every fingernail',
    greeting: ['There was a monk, Zhiyong, who wrote for thirty years and buried his worn brushes in a grave. I have the grave. I am still waiting for the writing.', 'I taught Mo Lin to copy. I never taught him to stop. Fight me, so that I may teach somebody something before it is too late.'],
    duel: ['Do not copy me.', 'And that one was yours. I have never seen it before.', 'Neat. Very neat. That was the trouble with him as well.'],
  },
];
