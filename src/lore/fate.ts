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
  sharp: { han: '利根', name: 'Heavenly root', says: 'A genius seen once in a hundred years. You learn a sword art after watching it once, and heaven envies you for it.', good: 'Foes teach you 15% more', bad: 'Every tier you break into adds 6 karma' },
  middling: { han: '中根', name: 'Common root', says: 'An ordinary talent. What you achieve, you achieve by training.', good: 'No bonus', bad: 'No penalty' },
  dull: { han: '鈍根', name: 'Dull root', says: 'The elders shake their heads at you. You learn slowly, but your heart is calm and karma hardly touches you.', good: 'Karma sticks to you half as fast', bad: 'Foes teach you 10% less' },
} satisfies Record<string, Lot>;

export const PHYSIQUE_LORE = {
  mortal: { han: '凡胎', name: 'Mortal body', says: 'The body of an ordinary porter, strong from carrying loads.', good: 'Heaven leaves you alone until the fifth tier', bad: 'Purity starts at 40 of 100' },
  jade: { han: '玉骨', name: 'Jade bones', says: 'Your bones are as clear and hard as white jade. Many sects would fight over a disciple like you.', good: 'Health up 15%. Purity starts at 70', bad: 'Qi down 15%' },
  flawless: { han: '無瑕', name: 'Flawless body', says: 'A perfect body, born once in a thousand years. Heaven is jealous and sends its lightning to destroy it.', good: 'Health, qi and sword up 5%. Purity starts at 100', bad: 'Heaven is jealous from the first day, and more than of others. Every bolt that lands leaves a flaw' },
} satisfies Record<string, Lot>;

export const BLOOD_LORE = {
  yin: { han: '玄陰', name: 'Cold Yin blood', says: 'You were born on the coldest night of the year. Frost covered your cradle, and your qi can freeze a river.', good: 'Your cuts chill a foe to half its pace, then freeze it. A technique, a blow thrown back or a Last Stroke lets your own cold out around you', bad: 'Each cut chills you too. Hold it until it is full and you freeze' },
  chime: { han: '磬血', name: 'Chime blood', says: 'Your blood rings like a stone chime when you are struck, and the sound can shatter an enemy\'s organs.', good: 'Each blow thrown back adds a note, five at most. A technique or a Last Stroke plays them all', bad: 'A guard raised too early silences every note. A wound costs one' },
  plain: { han: '凡血', name: 'Mortal blood', says: 'The blood of common people. No legend speaks of it.', good: 'No bonus', bad: 'No penalty' },
} satisfies Record<string, Lot>;

export const WAY_LORE = {
  right: { han: '正道', name: 'Orthodox', tip: '中鋒', says: 'The path of the righteous sects: spare the defeated and keep your word.', good: 'A blow thrown back costs its owner much more balance', bad: 'Kill someone who kneels, and your sword intent is gone' },
  crooked: { han: '旁門', name: 'Unorthodox', tip: '偏鋒', says: 'The path of those who belong to no great sect and win by cunning.', good: 'A blow that you dodge lands on the others in its mark', bad: 'A little less time to throw a blow back' },
  dark: { han: '魔道', name: 'Demonic', tip: '敗筆', says: 'The path of the demonic cults, where power is taken from the lives of others.', good: 'A kill or a Last Stroke lays wet ink over your health, and the next wounds run off it', bad: 'Herbs heal a third less' },
};

/** Said at the first question, and on the button that says no. */
export const PULSE = {
  han: '脈', name: 'Your pulse',
  blood: 'You sit down and listen to your own pulse. There are three things to find out. First, what blood runs in your veins?',
  body: 'Second, what kind of body were you born with?',
  root: 'Third, how great is your talent?',
  later: 'Not today',
  /** Said once the questions are over. */
  where: 'Open Fate in the pause menu to see this again, and to read where the four sects take in disciples.',
  laterNote: 'Nothing changes. You can choose later on the fate page in the pause menu.',
};

export const ENVY = {
  cloud: ['嫉', 'Heaven is jealous', 'Your talent has angered heaven, and a storm cloud gathers above you. Sit at a shrine to face the lightning when you are ready. Otherwise it will strike when it likes.'],
  again: 'The storm cloud is above you again.',
  breaks: ['天妒', 'The cloud breaks', 'Lightning strikes at you and at everyone near you.'],
  called: ['天妒', 'You call it down', 'This lightning cannot kill you. Deflect it.'],
  clean: 'The storm passes without touching you, and your body is purer than before.',
  done: 'The storm passes. Its lightning has burned the impurities from your body.',
} as const;

export const DEEDS = {
  spare: 'let go', take: 'robbed on his knees', kill: 'killed on his knees',
  purse: 'You take his purse, {n} silver. He runs, and he will not forget your face.',
  debts: { kill: 'A man who knelt to you', take: 'A purse', bribe: 'A bribe that cost others their place', loan: 'Power taken from the dead', root: 'Rising too fast', betray: 'Betraying your sect' },
};

export const TERMS = {
  karma: '業', silver: '銀', purity: '體', envy: '天妒', demon: '心魔', fate: '命', ledger: '功過格', sect: '門派', way: '道', birth: '根骨',
};

/** Grades of the body, by purity, and what each adds to the ones below. */
export const BODY_LORE: { from: number; han: string; name: string; rule: string }[] = [
  { from: 100, han: '無瑕', name: 'Flawless', rule: 'Sword intent grows 15% faster' },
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
    han: '永字門', name: 'House of Yong', who: 'Elder Wen, last elder of the House of Yong',
    offer: '"The House of Yong once had three hundred disciples. Now there is only this old man. If you can pass the entrance trial, I will teach you our sword art."',
    trial: 'Take the entrance trial', trialNote: 'Go to the old training ground in the east. Deflect three blows of the stone guardian there.',
    bribe: 'Pay the debts of the House: {n} silver', bribed: 'He looks at the silver for a long time. "The roof does leak. Very well, you are a disciple. Do not speak of this to anyone."',
    won: '"Three blows deflected! My teacher would have been glad to see it. From today you are a disciple of the House of Yong."', lost: '"Your heart was not calm. Come back tomorrow. I failed this trial for a whole year."',
    exposed: 'Two men who failed the trial are waiting at the shrine. They have heard that you bought your place.', settled: 'They bow to you. Nobody will question your place in the sect again.', expelled: 'Elder Wen turns his back to you. "The House of Yong has no such disciple."',
    member: '"Our sword art has eight strokes. Practise the first one until you can do it in your sleep."',
    rumour: 'People say that the old man in the village is the last elder of a great sword sect.',
    art: 'Eight Strokes of Yong', artHan: '永字訣', good: 'Hit with four different kinds of blow in a row, and your next technique costs no qi. Hit with all eight kinds, and every enemy near you kneels', bad: 'Kill two enemies who kneel before you, and you are expelled', refuses: '"There is too much blood on your hands, child. Atone for it first, then come back."',
  },
  sleeves: {
    han: '白袖幫', name: 'White Sleeve Gang', who: 'White Viper Meng Sanniang',
    offer: '"When the white swallowed our villages, we ran to the House of Yong. Their swordsmen told us to wait, and none of them came back. So we became bandits. Do you want to eat with us, or do you want to fight?"',
    trial: 'Take the entrance trial', trialNote: 'Defeat three members of the gang at once, within one minute.',
    bribe: 'Buy wine for the whole gang: {n} silver', bribed: 'She pours you the first bowl. "Anyone who buys wine for my brothers is a friend. Welcome to the White Sleeves!"',
    won: '"Hahaha! Good! You fight like one of us. Brothers, bring the wine!"', lost: '"Is that all you have? Go home, little porter, before you get hurt."',
    exposed: 'Two of the gang say that you paid for your place and cannot fight. They want to see for themselves.', settled: 'They laugh and slap you on the back. You are one of the family now.', expelled: '"The White Sleeves have no place for a coward. Get out of my sight!"',
    member: '"Little hero! Any rich merchants on the road today?"',
    rumour: 'The bandits on the forest road obey a woman called the White Viper. She drinks alone where the road begins.',
    art: 'Shifting the Load', artHan: '換擔', good: 'When you deflect a blow, the next enemy is hit by it as well', bad: 'Foes teach you 10% less',
  },
  borrowed: {
    han: '噬墨宗', name: 'Ink Devouring Sect', who: 'Old Devil Jie',
    offer: '"Hehehe. Everything in this world is made of ink, little friend, even you. When somebody dies, all that power flows into the ground. We drink it instead. Do you want to learn how?"',
    trial: 'Take the entrance trial', trialNote: 'Kill four ink wolves within fifty seconds.',
    bribe: 'Offer a tribute: {n} silver', bribed: '"Silver? This old man has no use for silver. But I like your sincerity. Come in, come in."',
    won: '"Good, good! No mercy at all. You were born for the demonic path."', lost: '"Too slow. Their ink has already dried up. Useless!"',
    exposed: 'The Ink Devouring Sect has sent two disciples to test you. If you lose, they will drink your ink.', settled: 'You take their power for yourself. The sect is pleased with you.', expelled: '"Worthless trash." Old Devil Jie waves his sleeve, and part of your strength flows away with it.',
    member: '"Your qi smells delicious today, disciple. Whom did you kill?"',
    rumour: 'North of the lake road lives an old devil who buys corpses. Even the wolves stay away from him.',
    art: 'Ink Devouring Hand', artHan: '借手', good: 'After a Last Stroke your next technique deals half again as much damage and costs no qi', bad: 'Each use adds 1 karma, and all karma grows half again as fast',
  },
  beggars: {
    han: '丐幫', name: 'Beggar Sect', who: 'The Nine-Bag Elder',
    offer: '"You want to join the Beggar Sect? We have no silver, no sword art and no roof. We have fleas. Everyone thinks that I am hiding a secret manual. I am not!"',
    trial: 'Take the entrance trial', trialNote: 'Let a man strike you three times without hitting back.',
    bribe: 'Give away everything you own', bribed: '"Everything? Hahaha! In sixty years nobody has bribed his way into the Beggar Sect!" He hands your silver to a hungry child.',
    won: '"Three blows, and you did not even curse. Good. Here is your bowl."', lost: '"You hit back! A beggar must be able to swallow his anger. Go away."',
    exposed: 'Two beggars have heard that you still have silver hidden in your boots.', settled: 'They search you, find nothing and share their rice with you.', expelled: '"Thrown out of the Beggar Sect," says the Nine-Bag Elder and shakes his head. "This old man has never seen that before."',
    member: '"You are still here? Then sit down. There is a little rice left."',
    rumour: 'An old beggar with nine bags sits by the well. People say that joining him brings nothing but trouble.',
    art: 'None', artHan: '無', good: 'No bonus', bad: 'Health, qi, damage and what foes teach, all down 10%. No silver, and three herbs at most',
  },
};

export const FATE_PEOPLE = { sleeve: '孟三娘', borrower: '借老魔', beggar: '九袋長老' };
/** What can be said to the two who come about a bribe. */
export const RIVALS = {
  han: '討個說法', name: 'Challengers at the shrine',
  fight: 'Accept the challenge', fightNote: 'You fight both at once. If you lose, the sect hears of it',
  pay: 'Pay them {n} silver', payNote: 'They take the silver and leave',
  own: 'Tell them the truth', ownNote: 'You give up your place, and lose the karma of the bribe',
  owned: 'You tell them the truth and give up your place. They salute you with fist and palm.',
};

export const DEMON = {
  name: 'Heart demon', han: '心魔',
  waits: 'Your heart demon sits at the shrine. It has your face, and your sword lies across its knees.',
  opening: 'It knows every move you know.',
  face: 'Fight it', faceNote: 'It has studied how you fight. Losing costs nothing',
  later: 'Not today', laterNote: 'It will wait for you here',
  left: '"You always dodge to the left!"', right: '"You always dodge to the right!"', late: '"You always wait for my blow. Then wait!"',
  broken: '"Impossible! You never fought like this before!" It loses its balance.',
  kneels: 'Your heart demon kneels. Kill it, or accept it as a part of yourself.',
  struck: ['斬', 'You kill your heart demon', 'Your sword intent is full. The demon will return, and it will know you better.'],
  owned: ['認', 'You accept your heart demon', 'It bows and fades away. You lose half of your karma.'],
  lost: '"You are too weak," it says, and lets you go.',
} as const;
