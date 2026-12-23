/**
 * The twenty tiers (階) of the ladder. The scroll is made of the four treasures, and a cultivator is made the same way:
 * the body like paper, the qi like ink, the mind like an inkstone, the spirit like a brush.
 * docs/LORE.md says why. The eight realms (境) are something else: they are strokes of 永, and give movement.
 */
export const TREASURES = [
  { han: '紙', name: 'Paper', says: 'The body is made the way paper is made.' },
  { han: '墨', name: 'Ink', says: 'Qi is made the way ink is made.' },
  { han: '硯', name: 'Inkstone', says: 'The mind is worked the way an inkstone is worked.' },
  { han: '筆', name: 'Brush', says: 'The spirit is shaped the way a brush is shaped.' },
];

/** The five inks. Within each treasure the aura darkens from one to the next. */
export const INKS = [
  { han: '清', name: 'clear' }, { han: '淡', name: 'pale' }, { han: '重', name: 'heavy' }, { han: '濃', name: 'thick' }, { han: '焦', name: 'scorched' },
];

export const TIERS: { han: string; name: string; says: string }[] = [
  { han: '浸骨', name: 'Steeped Bone', says: 'Qi soaks into your bones and washes out what is weak in them.' },
  { han: '舂筋', name: 'Pounded Sinew', says: 'Your sinews are pounded until they are as tough as bowstrings.' },
  { han: '凝膚', name: 'Settled Skin', says: 'Your skin hardens. An ordinary knife can no longer cut it.' },
  { han: '焙血', name: 'Fire-dried Blood', says: 'Your blood runs hot, and wounds close before your eyes.' },
  { han: '礬身', name: 'Sized Body', says: 'Skin, sinew, blood and bone become one. The mortal body is complete.' },
  { han: '燃燈', name: 'Lit Lamp', says: 'A flame is lit below your heart, and you can feel qi for the first time.' },
  { han: '聚煙', name: 'Gathered Soot', says: 'Qi gathers around you like smoke from ten thousand lamps.' },
  { han: '和膠', name: 'Bound Qi', says: 'The scattered qi is bound together and obeys your will.' },
  { han: '萬杵', name: 'Ten Thousand Blows', says: 'Your qi is hammered ten thousand times, until nothing impure is left.' },
  { han: '墨丹', name: 'Ink Core', says: 'Your qi condenses into a core, black as ink and hard as jade.' },
  { han: '採石', name: 'Quarried Stone', says: 'You dive into the depths of your own mind and return with a will of stone.' },
  { han: '開池', name: 'Opened Pool', says: 'A pool opens in your mind, wide enough to hold a lake of qi.' },
  { han: '發墨', name: 'Waking Ink', says: 'Mind and qi meet for the first time, and your techniques shine.' },
  { han: '磨心', name: 'Ground Heart', says: 'Your heart is ground smooth. Fear and anger no longer move it.' },
  { han: '墨海', name: 'Sea of Ink', says: 'The pool has become a sea. Your qi does not run dry.' },
  { han: '擇毫', name: 'Chosen Hair', says: 'Out of a thousand sword arts you choose the few that are truly yours.' },
  { han: '立鋒', name: 'Standing Tip', says: 'A thousand edges gather into one point. Nothing can stop it.' },
  { han: '忘筆', name: 'Forgotten Brush', says: 'You no longer think of the sword. It moves when you wish it.' },
  { han: '畫外', name: 'Beyond the Picture', says: 'You see beyond the sky, to the edge of the world itself.' },
  { han: '落款', name: 'The Signature', says: 'The painter\'s own height. You may sign your name on the world.' },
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
