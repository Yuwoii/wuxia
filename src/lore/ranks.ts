/**
 * The twenty tiers (階) of the ladder, chosen by phish on 2026-12-24: plain titles from the genre, five to a stage.
 * The eight realms (境) are something else: they are strokes of 永, and give movement.
 */
export const STAGES = [
  { han: '凡', name: 'Mortal', says: 'You train your body and learn to use qi.' },
  { han: '武', name: 'Master', says: 'You rise to the top of the martial world.' },
  { han: '仙', name: 'Immortal', says: 'You leave old age and death behind.' },
  { han: '神', name: 'God', says: 'You rise above the immortals and take your place among the gods.' },
];

export const TIERS: { han: string; name: string; says: string }[] = [
  { han: '凡人', name: 'Mortal', says: 'You have the body of an ordinary person, and you have started to train it.' },
  { han: '鐵身', name: 'Iron Body', says: 'Your muscles and bones are as hard as iron. A wooden staff breaks when it hits you.' },
  { han: '金身', name: 'Golden Body', says: 'Your skin shines like bronze in the sun, and ordinary blades no longer cut it.' },
  { han: '靈脈', name: 'Spirit Vein', says: 'Your meridians open, and qi flows through your body for the first time.' },
  { han: '靈丹', name: 'Spirit Core', says: 'The qi in your belly condenses into a core. Your mortal training is complete.' },
  { han: '宗師', name: 'Grandmaster', says: 'Your name is known in every teahouse, and schools send students to learn from you.' },
  { han: '大宗師', name: 'Great Grandmaster', says: 'You could found a school of your own. Few people alive can last ten moves against you.' },
  { han: '武尊', name: 'Martial Lord', says: 'Your qi leaves the body and strikes from a distance. Sect leaders bow when you enter.' },
  { han: '武王', name: 'Martial King', says: 'Whole armies avoid the road you are on.' },
  { han: '武聖', name: 'Martial Saint', says: 'You have reached the peak of the martial world. Such a master appears once in a hundred years.' },
  { han: '半仙', name: 'Half Immortal', says: 'You have one foot in the world of the immortals. Your hair stops turning grey.' },
  { han: '地仙', name: 'Earth Immortal', says: 'You no longer age, and mountains and rivers lend you their qi.' },
  { han: '天仙', name: 'Heaven Immortal', says: 'You walk on the clouds, and the heavens know your name.' },
  { han: '仙王', name: 'Immortal King', says: 'Other immortals kneel before you and follow your orders.' },
  { han: '仙帝', name: 'Immortal Emperor', says: 'You rule over all immortals. One word from you ends a war.' },
  { han: '登神', name: 'Ascended God', says: 'You leave the immortals behind and rise among the gods.' },
  { han: '戰神', name: 'War God', says: 'People pray to you before a battle. You have never lost one since your ascension.' },
  { han: '神王', name: 'God King', says: 'Lesser gods serve in your palace and carry your banners.' },
  { han: '神帝', name: 'God Emperor', says: 'All the gods obey you, and heaven itself no longer dares to test you.' },
  { han: '永恆至尊', name: 'Eternal Sovereign', says: 'Nothing stands above you, and time cannot touch you. You may sign your name on the world.' },
];

/** Early, middle and late within each level. */
export const GRADES = [{ han: '初期', name: 'Early' }, { han: '中期', name: 'Middle' }, { han: '後期', name: 'Late' }];
export const LEVEL_HAN = '一二三四五六七八九十';

/** What the panel and the messages call things. */
export const WORDS = { ladder: '修為', tier: '階', level: '層', storm: '破關', might: '戰力', vessels: '奇經八脈', depth: '墨深', repaint: '重繪' };

/** The eight extraordinary vessels, one opened by each realm. */
export const VESSELS: { han: string; name: string }[] = [
  { han: '任脈', name: 'Conception' }, { han: '督脈', name: 'Governor' }, { han: '衝脈', name: 'Thrusting' }, { han: '帶脈', name: 'Girdle' },
  { han: '陰維', name: 'Yin Link' }, { han: '陽維', name: 'Yang Link' }, { han: '陰蹻', name: 'Yin Heel' }, { han: '陽蹻', name: 'Yang Heel' },
];
