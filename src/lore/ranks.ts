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
  { han: '浸骨', name: 'Steeped Bone', says: 'Bark lies in the stream until it forgets it was a tree.' },
  { han: '舂筋', name: 'Pounded Sinew', says: 'The hammer falls until nothing in you is knotted.' },
  { han: '凝膚', name: 'Settled Skin', says: 'The sheet sets on the screen, thin and whole.' },
  { han: '焙血', name: 'Fire-dried Blood', says: 'Brushed onto the hot wall. What does not tear is paper.' },
  { han: '礬身', name: 'Sized Body', says: 'Alum closes the grain. Ink now stays where it is put.' },
  { han: '燃燈', name: 'Lit Lamp', says: 'A wick is lit below the heart, and it smokes.' },
  { han: '聚煙', name: 'Gathered Soot', says: 'Ten thousand lamps, swept into one bowl.' },
  { han: '和膠', name: 'Bound Qi', says: 'Soot is dust until something holds it.' },
  { han: '萬杵', name: 'Ten Thousand Blows', says: 'Good ink has been struck more often than it can count.' },
  { han: '墨丹', name: 'Ink Core', says: 'It dries for years, and rings like jade.' },
  { han: '採石', name: 'Quarried Stone', says: 'You go down into the cold water for a mind that is hard enough.' },
  { han: '開池', name: 'Opened Pool', says: 'Cut a hollow. A mind with no hollow holds nothing.' },
  { han: '發墨', name: 'Waking Ink', says: 'Stone and ink touch, and the black comes up shining.' },
  { han: '磨心', name: 'Ground Heart', says: 'Who grinds whom? Both grow smaller. Both grow fine.' },
  { han: '墨海', name: 'Sea of Ink', says: 'The well no longer empties, however large the brush.' },
  { han: '擇毫', name: 'Chosen Hair', says: 'Out of a whole winter coat, the few hairs that stand.' },
  { han: '立鋒', name: 'Standing Tip', says: 'A thousand hairs, and one point.' },
  { han: '忘筆', name: 'Forgotten Brush', says: 'The hand moves. Nobody is holding anything.' },
  { han: '畫外', name: 'Beyond the Picture', says: 'You look up, and see the edge of the paper.' },
  { han: '落款', name: 'The Signature', says: 'There is room in the corner for one name.' },
];

/** Low, mid and high within each level. */
export const GRADES = [{ han: '初期', name: 'Low' }, { han: '中期', name: 'Mid' }, { han: '後期', name: 'High' }];
export const LEVEL_HAN = '一二三四五六七八九十';

/** What the panel and the messages call things. */
export const WORDS = { ladder: '修為', tier: '階', level: '層', storm: '破關', might: '戰力', vessels: '奇經八脈', depth: '墨深', repaint: '重繪' };

/** The eight extraordinary vessels, one opened by each realm. */
export const VESSELS: { han: string; name: string }[] = [
  { han: '任脈', name: 'Conception' }, { han: '督脈', name: 'Governor' }, { han: '衝脈', name: 'Thrusting' }, { han: '帶脈', name: 'Girdle' },
  { han: '陰維', name: 'Yin Link' }, { han: '陽維', name: 'Yang Link' }, { han: '陰蹻', name: 'Yin Heel' }, { han: '陽蹻', name: 'Yang Heel' },
];
