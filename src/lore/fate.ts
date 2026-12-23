/** Names and words for birth, karma, the three ways, the sects and the furnace. Why each is called so is in docs/LORE.md. */

export interface Lot {
  han: string;
  name: string;
  says: string;
  /** What it gives, and what it costs. */
  good: string;
  bad: string;
}

export const TALENT_LORE = {
  sharp: { han: '利根', name: 'Sharp root', says: 'You learn a form by watching it once. Heaven keeps count.', good: 'Essence comes 40% faster', bad: 'Every breakthrough adds 12 karma' },
  middling: { han: '中根', name: 'Middling root', says: 'You learn the way most people learn, which is by getting it wrong.', good: 'Nothing is held against you', bad: 'Nothing is given to you' },
  dull: { han: '鈍根', name: 'Dull root', says: 'Slow to take in, and slower to forget.', good: 'Every breakthrough adds 5% power for good. Karma grows at half the pace', bad: 'Essence comes 25% slower' },
} satisfies Record<string, Lot>;

export const PHYSIQUE_LORE = {
  mortal: { han: '凡胎', name: 'Mortal body', says: 'It aches when it rains. Heaven has never once looked at it.', good: 'Heaven leaves you alone for a long time', bad: 'Purity starts at 50 of 100' },
  jade: { han: '玉骨', name: 'Jade bones', says: 'They ring when struck. Try not to be struck.', good: 'Health up 20%. Purity starts at 72', bad: 'Qi down 15%' },
  stone: { han: '石胎', name: 'Stone body', says: 'Your mother said you were a heavy child.', good: 'Health up 40%', bad: 'Essence comes 15% slower. Purity starts at 35' },
  flawless: { han: '無瑕', name: 'Without a flaw', says: 'Heaven cannot bear a thing without a flaw. It will try to put one in.', good: 'Health, qi and power up 10%. Purity starts at 100', bad: 'Heaven is jealous from the first day, and lightning finds you anywhere' },
} satisfies Record<string, Lot>;

export const BLOOD_LORE = {
  plain: { han: '凡血', name: 'Plain blood', says: 'Red, warm, and yours.', good: 'No surprises', bad: 'No surprises' },
  yin: { han: '玄陰', name: 'Cold yin', says: 'As a child you slept with frost on the pillow.', good: 'Your cuts chill a foe, and it moves at half its pace', bad: 'Each cut chills you too. Freeze over, and it breaks you. Techniques and thrown-back blows let the cold out' },
  yang: { han: '赤陽', name: 'Red sun', says: 'Snow does not settle on you.', good: 'Power up 15%', bad: 'Herbs heal you for little more than half' },
  ink: { han: '墨血', name: 'Ink blood', says: 'You were cut once, and it ran black. Nobody in the village has mentioned it since.', good: 'The nearer to death, the stronger: up to 35% more power', bad: 'Health down 15%' },
} satisfies Record<string, Lot>;

export const WAY_LORE = {
  none: { han: '未定', name: 'No way yet', tip: '', says: 'What you do to a beaten man will decide it.' },
  right: { han: '正道', name: 'Orthodox', tip: '中鋒', says: 'The upright tip. Rest washes away 10 karma, but foul deeds weigh double.' },
  crooked: { han: '旁門', name: 'Unorthodox', tip: '偏鋒', says: 'The slanted tip. Heaven loses sight of you more often, but your qi runs 10% lower.' },
  dark: { han: '魔道', name: 'Demonic', tip: '敗筆', says: 'The ruined stroke. Karma feeds your power, but rest no longer washes any of it away.' },
};

export const TERMS = {
  karma: '業', silver: '銀', purity: '體', envy: '天妒', demon: '心魔', toxin: '藥毒', fate: '命', ledger: '功過格', furnace: '丹爐', sect: '門派', pills: '丹藥',
};

/** Grades of the body, by purity. */
export const BODY_LORE: { from: number; han: string; name: string }[] = [
  { from: 100, han: '無瑕', name: 'Without a flaw' },
  { from: 85, han: '玉體', name: 'Jade' },
  { from: 70, han: '清體', name: 'Clear' },
  { from: 45, han: '凡體', name: 'Mortal' },
  { from: 0, han: '濁體', name: 'Clouded' },
];

export interface SectLore {
  han: string;
  name: string;
  who: string;
  /** Said with the offer. */
  offer: string;
  trial: string;
  trialNote: string;
  /** On the button. `{n}` is the price. */
  bribe: string;
  bribed: string;
  won: string;
  lost: string;
  exposed: string;
  settled: string;
  expelled: string;
  member: string;
  good: string;
  bad: string;
  refuses?: string;
}

export const SECT_LORE: Record<'yong' | 'sleeves' | 'borrowed' | 'beggars', SectLore> = {
  yong: {
    han: '永字門', name: 'House of Yong', who: 'Elder Wen, the last of the House',
    offer: '"The House of Yong has one pupil too few. It has had one too few for some time. There is an entrance trial. I invented most of it, but my teacher did as well."',
    trial: 'Take the trial', trialNote: 'Go to the old practice ground in the east. A stone guardian will strike at you. Throw back three of its blows with a late guard.',
    bribe: 'Pay the ink bill: {n} silver', bribed: '"The lampkeepers have been sending us that bill for three hundred years. Very well. You are a pupil. Do not tell the others." He looks round. "Ah. Yes."',
    won: '"Three returned, and you did not say anything clever. You are a pupil of the House of Yong."', lost: '"Again tomorrow. My teacher said that to me for a year."',
    exposed: 'Two men who failed the trial honestly want to know how you passed it.', settled: 'They bow, and mean it. Nobody asks about your entrance again.', expelled: 'Elder Wen closes the book. "I was the one who said, wait. I will not say it twice."',
    member: '"One word, eight strokes. Go and practise the first."',
    good: 'Qi up 15%. Karma grows a quarter slower', bad: 'Kill two who have knelt to you, and you are out', refuses: '"You have too much on you, child. Put some of it down first."',
  },
  sleeves: {
    han: '白袖幫', name: 'White Sleeves', who: 'Third Aunt Meng of the White Sleeves',
    offer: '"When the white came down, we ran to the House of Yong. They told us to wait, and leapt up the cliff. We are still waiting. So now we take. You want in? Our boys on the road do not know your face, and they will not learn it."',
    trial: 'Take the trial', trialNote: 'Three of theirs, all at once. Beat them within a minute.',
    bribe: 'Buy the table a drink: {n} silver', bribed: '"To the House of Yong," she says, "and may it wait." You let her tell only half of the story. So does she.',
    won: '"Not bad for somebody who still ties a proper belt. Roll your sleeves down. White side out."', lost: '"Go home. Do you have one? Then go there."',
    exposed: 'Two White Sleeves have been drinking, and working out who paid for it.', settled: 'They laugh until they have to sit down. You are one of them now.', expelled: '"We do not mind that you paid. We mind that you lost."',
    member: '"Sleeves down, eyes open. Purse?"',
    good: 'Twice the silver. Heaven finds you a quarter less often', bad: 'Essence comes 10% slower',
  },
  borrowed: {
    han: '借墨宗', name: 'House of Borrowed Ink', who: 'Master Jie, who is owed nothing',
    offer: '"Everyone here is made of ink. Some of them are hardly using it. We borrow. No, nobody has asked for it back. They are not in a state to."',
    trial: 'Take the trial', trialNote: 'Four ink wolves. Spill all four within fifty seconds.',
    bribe: 'Hand over a purse: {n} silver', bribed: '"Silver," he says, as if it were a children\'s word. "But a debt is a debt, and now you have one with us. Welcome."',
    won: '"Look how black it runs. You did not even hesitate. That is all we teach, really."', lost: '"Slow. They dried before you reached them."',
    exposed: 'The House of Borrowed Ink has sent two men to collect.', settled: 'You keep what they had. The House sends its congratulations.', expelled: '"Your account is closed," says a voice. Something of you has gone with it.',
    member: '"You look well. Whose is it?"',
    good: 'Essence comes 30% faster. Power up 10%', bad: 'Karma grows twice as fast', refuses: '"You smell of clean paper. Come back when you have done something."',
  },
  beggars: {
    han: '丐幫', name: 'Beggar Sect', who: 'Old Nine Bags',
    offer: '"What do we offer? Fleas. What else? No, that is all of it. People keep asking, as if there were a secret. There is no secret. Sit down, you are blocking the sun."',
    trial: 'Take the trial', trialNote: 'A man will hit you. Take three blows, and do not hit back.',
    bribe: 'Give away everything you own', bribed: '"All of it? Nobody has ever paid to get in here before." He counts it, and gives it to the next person who walks by.',
    won: '"Three, and not a finger raised. Terrible. You will fit in."', lost: '"You hit him! With what? A beggar owns nothing, least of all a grudge."',
    exposed: 'Two beggars have come to find out if you still own anything.', settled: 'You do not. They are satisfied.', expelled: '"Thrown out of the Beggar Sect," says Old Nine Bags. "I did not know that could be done."',
    member: '"Still here? Nobody stays. Have some sun."',
    good: 'Nothing at all', bad: 'Health, qi, power and essence down 10%. You can hold no silver, and only three herbs',
  },
};

export const PILL_LORE = {
  barrier: { han: '破障丹', name: 'Barrier pill', does: 'Your next tribulation strikes more softly' },
  bone: { han: '淬骨丹', name: 'Bone pill', does: 'Raises the purity of your body' },
  heart: { han: '清心丹', name: 'Clear heart pill', does: 'Lifts karma' },
};
export const GRADES = [
  { han: '廢丹', name: 'Slag' }, { han: '下品', name: 'Rough' }, { han: '中品', name: 'Fair' }, { han: '圓滿', name: 'Perfect' },
];

export const FATE_PEOPLE = { sleeve: '孟三娘', borrower: '借先生', beggar: '九袋翁' };
export const DEMON = { name: 'Heart demon', han: '心魔', opening: 'It knows every form you know. It has your face, and none of your excuses.' };
