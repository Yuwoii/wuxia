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
    id: 'leisandan', name: 'Iron Shoulder Lei Shan', han: '雷山', school: 'Iron Spear Escort Agency', schoolHan: '鐵槍鏢局', region: 'valley',
    place: 'the fields east of the road, near (52, 98), asleep against a load of salt', arms: 'a carrying pole of old mulberry',
    manual: 'Three Mountain Pole Art', manualHan: '一肩三擔', twist: 'Five Linked Strokes: the last cut sweeps all the way round',
    look: 'broad, sixty, one shoulder lower than the other, straw sandals, a towel round the neck',
    greeting: ['So you are the porter who traded a pole for a sword. Hah! I carried salt over these mountains for thirty years before I ever led an escort.', 'Come, let this old man see your skill. If you win, the manual of my pole art is yours. If you lose, you carry this salt to market for me.'],
    duel: ['Watch your legs!', 'Good! Your back is straight and your stance is low. The pole art will not die with me.', 'Your stance is too high. Train for another month, then come back.'],
  },
  {
    id: 'kuzhu', name: 'Abbess Kuzhu', han: '苦竹師太', school: 'White Void Temple', schoolHan: '留白寺', region: 'valley',
    place: 'the bamboo forest, near (-96, 44), sweeping a path that leads nowhere', arms: 'a bamboo broom',
    manual: 'Fallen Leaf Broom Art', manualHan: '掃葉譜', twist: 'Returning Tip: a deflected blow also throws back everyone behind the one who struck',
    look: 'small, straight, grey robe with a patched sleeve, shaved head, seventy',
    greeting: ['Amitabha. I left the White Void Temple when Abbot Suchen began to erase the world. Since then I have swept this path.', 'You carry a sword, young benefactor. Show me your swordsmanship. This broom will be enough for me.'],
    duel: ['Please, begin.', 'Amitabha. Your sword is steady, and so is your heart. Take the manual.', 'You are too hasty, young benefactor. Rest, and try again.'],
  },
  {
    id: 'yanjiu', name: 'Night Swallow Yan Jiu', han: '燕九娘', school: 'wanted in three provinces', schoolHan: '無門無派', region: 'farbank',
    place: 'the cliff top west of the high bridge, near (-92, 34)', arms: 'a pair of short blades on a red cord',
    manual: 'Swallow Skims the Water', manualHan: '燕子三抄水', twist: 'Dragonfly Touches the Water: up to three heads in a row, each leap higher',
    look: 'thirty, sleeves tied back with red cord, one earring, always sitting on something not meant for it',
    greeting: ['You climbed all the way up here to find me? Then you must be after the manual. I stole it from the imperial library, and the guards are still looking for it.', 'I will bet it on a duel. Nobody has caught the Night Swallow in ten years. Let us see if you are faster.'],
    duel: ['Try to keep up!', 'You really caught me! A bet is a bet. The manual is yours.', 'Too slow! Come back when your lightness skill is better.'],
  },
  {
    id: 'liuwuxian', name: 'Zither Ghost Liu Wuxian', han: '柳無弦', school: 'Broken String Valley', schoolHan: '斷弦谷', region: 'farbank',
    place: 'beside the Bell Shrine, near (20, 96), with a zither that has no strings', arms: 'a thin sword drawn out of the zither',
    manual: 'Wind Listening Manual', manualHan: '聽風譜', twist: 'Ink Shadow: the slow moment lasts longer if your eyes are off the enemy',
    look: 'blind, forty, white cloth over the eyes, long loose hair, a very old seven-string qin without strings',
    greeting: ['I lost my eyes at nineteen, and learned to hear a sword before it moves. In the martial world they call me the Zither Ghost.', 'You hold your breath before you strike. A master will kill you for that. Draw your sword, and I will show you.'],
    duel: ['I can hear you.', 'That stroke made no sound. In twenty years, you are the first. Take the manual.', 'I heard every step. Learn to breathe, then come again.'],
  },
  {
    id: 'lubushu', name: 'Iron Brush Lu Bushu', han: '陸不書', school: 'Black Pool Academy', schoolHan: '墨池書院', region: 'inkstone',
    place: 'the pine by the crack, near (106, -177), at a mound of worn-out brushes', arms: 'a brush as long as a spear, dry',
    manual: 'Withered Brush Manual', manualHan: '退筆塚', twist: 'Last Stroke: it can be struck from farther off, as a line of ink',
    look: 'eighty, thin as a brush, eyebrows to the cheekbones, scholar\'s cap, ink under every fingernail',
    greeting: ['I was the head of the Black Pool Academy, and I have worn out a thousand brushes. They are buried under this pine. Mo Lin was my best student, and he turned to evil because I taught him only to copy.', 'I am eighty, and I need an heir for my brush art. Fight me with everything you have, young one.'],
    duel: ['Junior, defend yourself!', 'Excellent! That stroke was your own. I can close my eyes in peace now.', 'Your strokes are borrowed from others. Practise until they are yours.'],
  },
];
