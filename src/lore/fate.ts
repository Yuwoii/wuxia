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
  sharp: { han: '利根', name: 'Sharp root', says: 'You learn a form by watching it once. Heaven keeps count.', good: 'Foes teach you 15% more', bad: 'Every tier you break into adds 6 karma' },
  middling: { han: '中根', name: 'Middling root', says: 'You learn the way most people learn, which is by getting it wrong.', good: 'Nothing is held against you', bad: 'Nothing is given to you' },
  dull: { han: '鈍根', name: 'Dull root', says: 'Slow to take in, and slower to forget.', good: 'Karma sticks to you half as fast', bad: 'Foes teach you 10% less' },
} satisfies Record<string, Lot>;

export const PHYSIQUE_LORE = {
  mortal: { han: '凡胎', name: 'Mortal body', says: 'It aches when it rains. Heaven has never once looked at it.', good: 'Heaven leaves you alone until the fifth tier', bad: 'Purity starts at 40 of 100' },
  jade: { han: '玉骨', name: 'Jade bones', says: 'They ring when struck. Try not to be struck.', good: 'Health up 15%. Purity starts at 70', bad: 'Qi down 15%' },
  flawless: { han: '無瑕', name: 'Without a flaw', says: 'Heaven cannot bear a thing without a flaw. It will try to put one in.', good: 'Health, qi and sword up 5%. Purity starts at 100', bad: 'Heaven is jealous from the first day, and more than of others. Every bolt that lands leaves a flaw' },
} satisfies Record<string, Lot>;

export const BLOOD_LORE = {
  yin: { han: '玄陰', name: 'Cold yin', says: 'As a child you slept with frost on the pillow.', good: 'Your cuts chill a foe to half its pace, then freeze it. A technique, a blow thrown back or a Last Stroke lets your own cold out around you', bad: 'Each cut chills you too. Hold it until it is full and you freeze' },
  chime: { han: '磬血', name: 'Chime blood', says: 'Struck stone sings. So do you.', good: 'Each blow thrown back adds a note, five at most. A technique or a Last Stroke plays them all', bad: 'A guard raised too early silences every note. A wound costs one' },
  plain: { han: '凡血', name: 'Plain blood', says: 'Red, warm, and yours.', good: 'No surprises', bad: 'No surprises' },
} satisfies Record<string, Lot>;

export const WAY_LORE = {
  right: { han: '正道', name: 'Orthodox', tip: '中鋒', says: 'The upright tip.', good: 'A blow thrown back costs its owner much more balance', bad: 'Kill someone who kneels, and your sword intent is gone' },
  crooked: { han: '旁門', name: 'Unorthodox', tip: '偏鋒', says: 'The slanted tip.', good: 'A blow that you dodge lands on the others in its mark', bad: 'A little less time to throw a blow back' },
  dark: { han: '魔道', name: 'Demonic', tip: '敗筆', says: 'The ruined stroke.', good: 'A kill or a Last Stroke lays wet ink over your health, and the next wounds run off it', bad: 'Herbs heal a third less' },
};

/** Said at the first question, and on the button that says no. */
export const PULSE = {
  han: '脈', name: 'Your pulse',
  blood: 'You sit, and for the first time you hear it. Three fingers on the wrist, three questions. The first is the blood: how do you fight?',
  body: 'The second is the body: what were you given to carry all this in?',
  root: 'The third is the root: how do you learn?',
  later: 'Not today',
  /** Said once the questions are over. */
  where: 'Pause and open Fate to see this again, and to read where the four houses take people in.',
  laterNote: 'Nothing changes. The fate page in the pause menu asks again whenever you like.',
};

export const ENVY = {
  cloud: ['嫉', 'Heaven is jealous', 'You have fought too well, and a cloud has stopped above you. Sit at a shrine to call the storm down where you want it. Or walk on, and it will choose.'],
  again: 'The cloud is back above you.',
  breaks: ['天妒', 'The cloud breaks', 'It strikes at you, and at whoever stands beside you.'],
  called: ['天妒', 'You call it down', 'It cannot kill you. Throw it back.'],
  clean: 'The storm goes, and has not touched you. Your body rings like a cup.',
  done: 'The storm goes. What it burned away, you did not need.',
} as const;

export const DEEDS = {
  spare: 'let go', take: 'robbed on his knees', kill: 'killed on his knees',
  purse: 'You take his purse, {n} silver. He keeps his life, and an opinion of you.',
  debts: { kill: 'A man who knelt to you', take: 'A purse', bribe: 'A place that was somebody else\'s', loan: 'Borrowed strokes', root: 'Coming up too easily', betray: 'A house you walked out on' },
};

export const TERMS = {
  karma: '業', silver: '銀', purity: '體', envy: '天妒', demon: '心魔', fate: '命', ledger: '功過格', sect: '門派', way: '道', birth: '根骨',
};

/** Grades of the body, by purity, and what each adds to the ones below. */
export const BODY_LORE: { from: number; han: string; name: string; rule: string }[] = [
  { from: 100, han: '無瑕', name: 'Without a flaw', rule: 'Sword intent grows 15% faster' },
  { from: 85, han: '玉體', name: 'Jade', rule: 'After you throw a blow back, the next wound is a quarter lighter' },
  { from: 70, han: '清體', name: 'Clear', rule: 'Lightning thrown back strikes the nearest foe' },
  { from: 40, han: '凡體', name: 'Mortal', rule: 'Nothing yet' },
  { from: 0, han: '濁體', name: 'Clouded', rule: 'Nothing yet' },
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
  /** Where to look, for someone who has only heard of them. */
  rumour: string;
  art: string;
  artHan: string;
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
    exposed: 'Two men who failed the trial honestly are waiting at the shrine. They want to know how you passed it.', settled: 'They bow, and mean it. Nobody asks about your entrance again.', expelled: 'Elder Wen closes the book. "I was the one who said, wait. I will not say it twice."',
    member: '"One word, eight strokes. Go and practise the first."',
    rumour: 'An old man in the village is the last of a house of swordsmen. He will talk about anything else first.',
    art: 'One Word', artHan: '永字訣', good: 'Eight kinds of blow are the eight strokes of one word. Four different ones in a row, and your next technique is free. All eight, and everyone near you kneels', bad: 'Kill two who have knelt to you, and you are out', refuses: '"You have too much on you, child. Put some of it down first."',
  },
  sleeves: {
    han: '白袖幫', name: 'White Sleeves', who: 'Third Aunt Meng of the White Sleeves',
    offer: '"When the white came down, we ran to the House of Yong. They told us to wait, and leapt up the cliff. We are still waiting. So now we take. You want in? Our boys on the road do not know your face, and they will not learn it."',
    trial: 'Take the trial', trialNote: 'Three of theirs, all at once. Beat them within a minute.',
    bribe: 'Buy the table a drink: {n} silver', bribed: '"To the House of Yong," she says, "and may it wait." You let her tell only half of the story. So does she.',
    won: '"Not bad for somebody who still ties a proper belt. Roll your sleeves down. White side out."', lost: '"Go home. Do you have one? Then go there."',
    exposed: 'Two White Sleeves have been drinking, and working out who paid for it.', settled: 'They laugh until they have to sit down. You are one of them now.', expelled: '"We do not mind that you paid. We mind that you lost."',
    member: '"Sleeves down, eyes open. Purse?"',
    rumour: 'The straw hats on the forest road answer to an aunt. She sits where the road begins and drinks alone.',
    art: 'Shift the Load', artHan: '換擔', good: 'A blow that you throw back falls on the next foe as well', bad: 'Foes teach you 10% less',
  },
  borrowed: {
    han: '借墨宗', name: 'House of Borrowed Ink', who: 'Master Jie, who is owed nothing',
    offer: '"Everyone here is made of ink. Some of them are hardly using it. We borrow. No, nobody has asked for it back. They are not in a state to."',
    trial: 'Take the trial', trialNote: 'Four ink wolves. Spill all four within fifty seconds.',
    bribe: 'Hand over a purse: {n} silver', bribed: '"Silver," he says, as if it were a children\'s word. "But a debt is a debt, and now you have one with us. Welcome."',
    won: '"Look how black it runs. You did not even hesitate. That is all we teach, really."', lost: '"Slow. They dried before you reached them."',
    exposed: 'The House of Borrowed Ink has sent two men to collect.', settled: 'You keep what they had. The House sends its congratulations.', expelled: '"Your account is closed," says a voice. Something of you has gone with it.',
    member: '"You look well. Whose is it?"',
    rumour: 'North of the lake road somebody buys what is left of the dead. Wolves do not go there. Wolves are what he sells.',
    art: 'Borrowed Hand', artHan: '借手', good: 'After a Last Stroke your next technique hits half again as hard and costs no qi', bad: 'Each loan is one karma, and all karma grows half again as fast',
  },
  beggars: {
    han: '丐幫', name: 'Beggar Sect', who: 'Old Nine Bags',
    offer: '"What do we offer? Fleas. What else? No, that is all of it. People keep asking, as if there were a secret. There is no secret. Sit down, you are blocking the sun."',
    trial: 'Take the trial', trialNote: 'A man will hit you. Take three blows, and do not hit back.',
    bribe: 'Give away everything you own', bribed: '"All of it? Nobody has ever paid to get in here before." He counts it, and gives it to the next person who walks by.',
    won: '"Three, and not a finger raised. Terrible. You will fit in."', lost: '"You hit him! With what? A beggar owns nothing, least of all a grudge."',
    exposed: 'Two beggars have come to find out if you still own anything.', settled: 'You do not. They are satisfied.', expelled: '"Thrown out of the Beggar Sect," says Old Nine Bags. "I did not know that could be done."',
    member: '"Still here? Nobody stays. Have some sun."',
    rumour: 'There is a man by the well. Everyone will tell you not to.',
    art: 'None', artHan: '無', good: 'Nothing at all', bad: 'Health, qi, damage and what foes teach, all down 10%. No silver, and three herbs at most',
  },
};

export const FATE_PEOPLE = { sleeve: '孟三娘', borrower: '借先生', beggar: '九袋翁' };
/** What can be said to the two who come about a bribe. */
export const RIVALS = {
  han: '討個說法', name: 'A question at the shrine',
  fight: 'Cross swords', fightNote: 'Two at once. Lose, and the house hears of it',
  pay: 'Pay them {n} silver', payNote: 'They take it. It is over',
  own: 'Tell them the truth', ownNote: 'You give up the place, and the karma of it',
  owned: 'You tell them. One of them laughs, and then the other. The place is free again.',
};

export const DEMON = {
  name: 'Heart demon', han: '心魔',
  waits: 'Someone sits at the shrine, in your robe, with your sword over the knees. It looks up, and it is no mirror.',
  opening: 'It knows every form you know. It has your face, and none of your excuses.',
  face: 'Face it', faceNote: 'It has watched how you fight. Losing costs nothing',
  later: 'Not today', laterNote: 'It can wait. It has your patience',
  left: '"You always go left."', right: '"You always go right."', late: '"You always wait for the blow. Wait longer."',
  broken: '"That was not you," it says, and loses its step.',
  kneels: 'It kneels, with your face. Strike it, or say: that is me.',
  struck: ['斬', 'You strike it down', 'Your sword intent is full. It will come back knowing one habit more.'],
  owned: ['認', '"That is me"', 'It bows, and is gone. Half of what you carried goes with it.'],
  lost: '"Not yet," it says kindly, and lets you go.',
} as const;
