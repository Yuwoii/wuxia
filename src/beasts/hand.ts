/**
 * What a snake can put on 1, 2, 3 and T, and the inner art she wears. docs/beasts/SNAKE_SKILLS.md says why.
 * One system with the swordsman: any three skills and one finisher, changed for nothing outside a fight. A body is to her what a stance is to him.
 * 10 damage is one basic cut, 1x. `built` means it can be played in wuxia-unreal. The other numbers were tried by bots in its rules, without pictures.
 */
export type Kind = 'spell' | 'martial';
export type Group = 'breath' | 'standard' | 'special' | 'finisher';

export interface Skill {
  id: string;
  title: string;
  han: string;
  kind: Kind;
  group: Group;
  /** The nature of a Breath, or the first body that brings a special skill. */
  of?: string;
  /** The level at which every snake learns it. Breaths and special skills come with their body. */
  level?: number;
  /** 0 for a finisher, which spends a full bar. */
  qi: number;
  target: 'Single target' | 'Multi-target' | 'AoE';
  area: string;
  damage: number;
  balance: number;
  /** When the numbers are reached, or what they are counted by. */
  per?: string;
  /** The one line on the screen beside the key. */
  hint: string;
  rule: string;
  /** One of the two is worn. */
  twists: [string, string];
  built?: boolean;
  /** Lifesteal: this share of the health that enemies lose by the skill is hers. A boss gives none. */
  lifesteal?: number;
}

/** Who steals life: LIFESTEAL.skills whoever wears them, LIFESTEAL.bodies with the hold. Chosen and measured in docs/beasts/SNAKE_SKILLS.md. */
export const LIFESTEAL = {
  skills: { flurry: 0.3, chain: 0.5 } as Record<string, number>,
  bodies: { hold: 0.5, of: ['shadowsnake', 'assassin', 'nightsnake', 'lampeater'] },
};

const s = (group: Group, kind: Kind, id: string, title: string, han: string, at: string | number | undefined, qi: number, target: Skill['target'], area: string, damage: number, balance: number, per: string, hint: string, rule: string, a: string, b: string, built?: 'built'): Skill =>
  ({ id, title, han, kind, group, ...(typeof at === 'string' ? { of: at } : at ? { level: at } : {}), qi, target, area, damage, balance, ...(per ? { per } : {}), hint, rule, twists: [a, b], ...(built ? { built: true } : {}), ...(LIFESTEAL.skills[id] ? { lifesteal: LIFESTEAL.skills[id] } : {}) });

/** The nature of a body decides its Breath. */
export const NATURES: Record<string, { title: string; breath: string; flight: string; bodies: string[] }> = {
  venom: { title: 'Venom', breath: 'arrow', flight: 'Straight through everybody', bodies: ['hatchling', 'fivepace', 'king'] },
  iron: { title: 'Iron', breath: 'gall', flight: 'One heavy ball that bounds on', bodies: ['blackpython', 'bladeeater'] },
  jade: { title: 'Jade', breath: 'disc', flight: 'Crystal scales, there and back', bodies: ['whitepython', 'twoheads'] },
  shadow: { title: 'Shadow', breath: 'sand', flight: 'Hits the shadow, not the man', bodies: ['shadowsnake', 'assassin', 'nightsnake', 'lampeater'] },
  fire: { title: 'Fire', breath: 'flowers', flight: 'High up, then a rain of sparks', bodies: ['molten'] },
  earth: { title: 'Earth', breath: 'stone', flight: 'Rolls on and grows', bodies: ['swallower', 'house'] },
  water: { title: 'Water', breath: 'jet', flight: 'A jet you hold on them', bodies: ['nineheads', 'river'] },
  thunder: { title: 'Thunder', breath: 'thunder', flight: 'Straight down from the sky', bodies: ['blackli', 'mistwinder'] },
};

export const SKILLS: Skill[] = [
  // One Breath is worn at a time.
  s('breath', 'spell', 'arrow', 'Venom Arrow', '毒箭', 'venom', 12, 'AoE', '12 m line', 14, 12, '', 'Pierces all enemies in 12 m: 2 Venom', 'Spit venom through all enemies in a 12 m line. Apply 2 Venom to each', 'It leaves a pool, 2 m wide, for 6 s. Enemies who step in take 1 Venom', 'Apply 3 Venom instead of 2', 'built'),
  s('breath', 'spell', 'gall', 'Iron Gall', '鐵膽', 'iron', 12, 'Multi-target', '14 m range, 4 enemies', 55, 40, 'on the first, 3.5x on the others', 'Bounds from man to man, up to 4: 5.5x damage', 'Spit an iron ball at 1 enemy: Interrupt and Knockback 4 m. It ignores guard. Then it bounds on to up to 3 more and grows with each', 'Knockback 8 m', 'It bounds on to 5 enemies', 'built'),
  s('breath', 'spell', 'disc', 'Jade Returns Whole', '完璧歸趙', 'jade', 12, 'Multi-target', '11 m range, 4 enemies', 24, 12, 'each, going and coming', 'Crystal scales strike 4 enemies and bring back 3 qi', 'Shed crystal scales at up to 4 enemies. They tear loose, fly home and return 3 qi to you. A lone enemy is hit twice on the way', 'They strike 6 enemies', 'They tear loose for 0.6x more damage', 'built'),
  s('breath', 'spell', 'sand', 'Shadow-Shooting Sand', '含沙射影', 'shadow', 12, 'Multi-target', '10 m range, 3 enemies', 12, 10, 'each', 'Pins 3 enemies by their shadows: Root 1.8 s', 'Spit sand at the shadows of 3 enemies. It cannot be blocked. Each takes Root for 1.8 s and cannot attack. Elites: 1.2 s', 'Pins 1 enemy for 5 s', 'Your next hit on a pinned enemy deals 2x damage', 'built'),
  s('breath', 'spell', 'flowers', 'Molten Iron Flowers', '打鐵花', 'fire', 12, 'AoE', '3 m radius, within 10 m', 20, 12, '', 'Sparks rain on 3 m: Burn 6 s', 'Spit molten iron over the enemies. It bursts and rains down on all within 3 m: Burn for 6 s', 'The ground burns for 4 s', 'Radius 5 m, without Burn'),
  s('breath', 'spell', 'stone', 'Siege Stone', '擂石', 'earth', 12, 'AoE', '14 m line', 28, 24, 'at 14 m, 1.4x beside you', 'Rolls 14 m and doubles its damage: Knockdown', 'Spit a stone that rolls 14 m and grows. All enemies in its way take Knockdown. Damage grows from 1.4x to 2.8x', 'It rolls back to you once', 'It stops at the first wall or elite and bursts: AoE, 4 m radius'),
  s('breath', 'spell', 'jet', 'Water Wears Through Stone', '水滴石穿', 'water', 12, 'AoE', '10 m line', 60, 48, 'over 1.5 s', 'Hold: pushes all in 10 m back, 6x damage', 'Hold for up to 1.5 s. A jet of water hits everybody in line, 4x per second, and 6x after 1 s. It causes Knockback 1 m with each hit', 'Hold for up to 3 s, for 24 qi', 'You can move while you hold'),
  s('breath', 'spell', 'thunder', 'Spring Thunder Wakes the Snake', '驚蟄', 'thunder', 12, 'Multi-target', '14 m range, 3 enemies', 18, 14, 'each', 'Lightning stops 3 attackers: Interrupt', 'Lightning falls on 3 enemies at once, on attackers first. It causes Interrupt', 'Enemies it hits become Charged', 'Hits 1 enemy for 4x damage'),

  s('standard', 'martial', 'wind', 'Autumn Wind Sweeps the Leaves', '秋風掃落葉', 3, 14, 'AoE', '3.5 m radius', 24, 26, '', 'Sweeps all around you off their feet', 'Whirl around once. All enemies within 3.5 m take Knockdown', 'Whirl a second time for 50% damage', 'Radius 5 m', 'built'),
  s('standard', 'spell', 'fang', 'Shadow Fang', '影牙', 4, 16, 'Single target', '10 m range', 20, 20, 'plus 0.8x per Venom', 'Blink behind 1 enemy: 2x, and 0.8x per Venom', 'Blink behind the enemy with the most Venom within 10 m and bite. Each Venom on him adds 0.8x damage and is used up', 'Enemies lose sight of you for 1 s', 'If the bite kills, it costs no qi', 'built'),
  s('standard', 'martial', 'flurry', 'Startled Snake Enters the Grass', '驚蛇入草', 7, 14, 'Single target', '4 m range', 70, 56, 'all 7 bites', '7 bites in 1 s: 7x damage, Lifesteal 30%', 'Bite 1 enemy 7 times in 1 s: Lifesteal 30%. If he falls, the next bites go to the nearest one', '9 bites', 'The last bite causes Knockback 5 m', 'built'),
  s('standard', 'spell', 'miasma', 'Miasma', '瘴氣', 11, 24, 'AoE', '3.5 m radius', 9, 6, 'per second', 'A cloud for 6 s: 0.9x and 1 Venom per second', 'Breathe a cloud for 6 s. It applies 1 Venom per second. For the first 3 s, nobody sees you while you are inside', 'The cloud moves with you', 'The cloud reaches 5 m', 'built'),
  s('standard', 'martial', 'hurl', 'Rolling Snake Throw', '滾蛇摔', 13, 16, 'AoE', '9 m line', 20, 24, '', 'Throws 1 enemy 9 m into the others', 'Wrap around the nearest enemy, swing him around and throw him 9 m. All enemies he hits take the same damage', 'Swing him around twice: AoE, 3 m radius', 'Keep hold of him and land with him', 'built'),
  s('standard', 'spell', 'cup', 'Snake in the Wine Cup', '杯弓蛇影', 17, 20, 'AoE', '7 m radius', 30, 20, 'each attack', 'Enemies within 7 m strike each other', 'All enemies within 7 m see a snake on the man beside them. The next attack of each hits him instead. Elites and bosses: Delay 1 s', 'Radius 10 m', 'It takes the next 2 attacks'),
  s('standard', 'martial', 'roll', 'Python Turns Over', '怪蟒翻身', 19, 12, 'AoE', '6 m line', 20, 40, '', 'Rolls 6 m over everybody while Invincible', 'Roll 6 m sideways over all enemies in your way. You are Invincible and cause Interrupt', 'Roll back once', 'Knockdown to all you roll over', 'built'),

  // Built for the pythons, and new for the Shadow Snake, who had none.
  s('special', 'spell', 'tail', 'Iron Tail Drop', '', 'blackpython', 12, 'AoE', '7.5 m line', 60, 44, '', 'One blow on a 7.5 m line: 6x damage', 'Raise your tail and drop it on all enemies in a line', 'The line is 11 m long', 'The ground stays broken for 4 s and slows by 50%', 'built'),
  s('special', 'spell', 'ring', 'Closing Ring', '', 'blackpython', 16, 'AoE', '4 m radius', 24, 26, '', 'Pulls all within 4 m into one heap', 'Run a ring around all enemies near you and Pull them into one heap, 1.5 m wide', 'Reaches 6 m', 'The heap takes Root for 1 s', 'built'),
  s('special', 'martial', 'plough', 'Mountain Plough', '', 'blackpython', 12, 'AoE', '11 m line', 35, 30, '5.5x at a wall', 'Carries all enemies along for 11 m', 'Dash 11 m, take all enemies in your way along and end with Knockback 5 m', 'Dash 16 m', 'You can turn once at the end and Dash back 6 m', 'built'),
  s('special', 'martial', 'thread', 'Silk Thread Strike', '', 'whitepython', 12, 'Multi-target', '9 m range, 4 enemies', 26, 28, 'each', 'Through 4 enemies while Invincible', 'Dash through up to 4 enemies while Invincible, then pull tight', 'Goes through 6 enemies', 'Pulling tight also applies Pull into one heap', 'built'),
  s('special', 'spell', 'mirror', 'Jade Mirror Scales', '', 'whitepython', 20, 'Single target', 'the attacker', 0, 55, 'and 2x the damage of his attack', 'Gives the next 2 attacks back at 2x damage', 'For 2.5 s, give back up to 2 attacks at 2x their damage. Each heals you 2%', 'Arrows also fly back', 'Lasts 4 s, for 1 attack', 'built'),
  s('special', 'spell', 'skin', 'Golden Cicada Skin', '金蟬脫殼', 'whitepython', 20, 'AoE', '3 m radius', 20, 16, '', 'Your empty skin takes the attacks, then bursts', 'Slip away and leave a Decoy for 2.6 s or 3 hits. Enemies within 12 m attack it. Then it bursts', 'You are Unseen for 2 s', 'The Decoy wraps 1 time around the first who strikes it (0.65x damage per second)', 'built'),
  s('special', 'martial', 'steps', 'Ten Steps, One Kill', '十步殺一人', 'shadowsnake', 14, 'Single target', '10 m range', 36, 20, '', 'Dash 10 m and bite: a kill gives back 7 qi', 'Dash up to 10 m to 1 enemy while Invincible and bite. If he dies, you get 7 qi back', 'If he dies, Dash on to the next for 50% damage', 'Deals 5x damage to an enemy who does not see you', 'built'),
  s('special', 'spell', 'chain', 'Chain Stratagem', '連環計', 'shadowsnake', 20, 'Multi-target', '9 m range, 5 enemies', 14, 10, 'each', 'Hurt one, all 5 take half of it. Lifesteal 50%', 'Chain 5 enemies for 6 s and Pull them together. When one takes damage, each of the others takes 50% of it. That damage has Lifesteal 50%', 'If one of them kneels, the others lose 50% of their balance', 'The chain is 5 m long: a Tether', 'built'),

  s('finisher', 'spell', 'snakes', 'Ten Thousand Snakes', '萬蛇朝宗', 5, 0, 'AoE', '6 m radius', 60, 72, 'all 3 waves', '3 waves within 6 m: 6x damage', 'Call snakes of qi from the ground in 3 waves. Each wave applies 1 Venom', 'Reaches 8 m', 'A 4th wave follows', 'built'),
  s('finisher', 'martial', 'reel', 'Great Silk Reeling', '大纏絲', 15, 0, 'Single target', '10 m range', 144, 108, 'all 9 times', 'Wrapped 9 times around the strongest enemy: 14x damage', 'Dash 10 m to the strongest enemy, wrap around him 9 times and burst open. All within 4 m take 4x AoE damage', 'Wrap around him 12 times', 'Common enemies you pass on the way are wrapped up with him', 'built'),
  s('finisher', 'spell', 'taishan', 'Mount Tai Falls', '', 'blackpython', 0, 'AoE', '5.5 m radius', 120, 160, '', 'Falls on all within 5.5 m: 12x damage', 'Rise 5 m and fall on all enemies around you. They move at 30% speed while you rise', 'Radius 7 m', 'Enemies who live take Knockdown for 3 s', 'built'),
  s('finisher', 'martial', 'rainbow', 'White Rainbow Pierces the Sun', '白虹貫日', 'whitepython', 0, 'Multi-target', '14 m range, 5 enemies', 46, 52, 'each', '5 leaps, 1 on each enemy: 4.6x damage', 'Leap onto up to 5 enemies, one after the other. The others move at 30% speed', '7 leaps', 'A lone enemy is hit 5 times', 'built'),
  s('finisher', 'martial', 'trace', 'A Thousand Miles Without a Trace', '千里不留行', 'assassin', 0, 'Multi-target', '13 m range, 6 bites', 42, 30, 'each bite', '6 bites out of the dark: 4.2x damage each', 'You are Unseen and Invincible for 2.3 s and bite 6 times, each time the nearest enemy you have not bitten yet', '8 bites', 'If all enemies are dead at the end, your bar stays half full', 'built'),
];

/** One is worn, all three come at level 8. This is what makes a caster feel other than a close fighter: it changes what Strike does. */
export const INNER: { id: string; title: string; han: string; path: string; rule: string; feel: string }[] = [
  { id: 'pill', title: 'Inner Pill Art', han: '內丹功', path: 'Caster', rule: 'Strike sends out your inner pill: Single target, 9 m range. It deals 0.8x damage every 0.55 s and restores 3 qi per hit', feel: 'You fight from 6 m away and never have to bite' },
  { id: 'sinew', title: 'Dragon Sinew Art', han: '龍筋功', path: 'Close fighter', rule: 'After each martial skill, a bite follows by itself: 0.8x damage, and it restores 5 qi', feel: 'One move flows into the next, and nobody gets a pause' },
  { id: 'circuit', title: 'Small Heavenly Circuit', han: '小周天', path: 'Between', rule: 'After a spell your next martial skill costs 70%, and the other way round. Each change heals 5%', feel: 'You cast on the way in and strike when you are there' },
];

export const HAND = { skills: 3, finishers: 1, innerArts: 1, breathsAtOnce: 1, awayFromHomeQi: 4, innerLevel: 8, trailsFromTier: 3 };

/** Three hands for each young body, one for each way to play. Bots played them: docs/beasts/SNAKE_SKILLS.md. */
export const SETS: { body: string; art: string; skills: [string, string, string]; finisher: string }[] = [
  { body: 'shadowsnake', art: 'pill', skills: ['sand', 'cup', 'miasma'], finisher: 'snakes' },
  { body: 'shadowsnake', art: 'sinew', skills: ['steps', 'roll', 'flurry'], finisher: 'reel' },
  { body: 'shadowsnake', art: 'circuit', skills: ['miasma', 'steps', 'wind'], finisher: 'snakes' },
  { body: 'blackpython', art: 'pill', skills: ['gall', 'tail', 'ring'], finisher: 'snakes' },
  { body: 'blackpython', art: 'sinew', skills: ['flurry', 'plough', 'roll'], finisher: 'taishan' },
  { body: 'blackpython', art: 'circuit', skills: ['gall', 'ring', 'plough'], finisher: 'taishan' },
  { body: 'whitepython', art: 'pill', skills: ['disc', 'mirror', 'skin'], finisher: 'snakes' },
  { body: 'whitepython', art: 'sinew', skills: ['thread', 'wind', 'flurry'], finisher: 'rainbow' },
  { body: 'whitepython', art: 'circuit', skills: ['disc', 'thread', 'skin'], finisher: 'rainbow' },
];

/** What each level of the first two tiers teaches. */
export const LESSONS: [level: number, what: string][] = [
  [2, 'Your Breath: Venom Arrow'], [3, 'Autumn Wind Sweeps the Leaves'], [4, 'Shadow Fang'], [5, 'Finisher: Ten Thousand Snakes'],
  [6, 'A new body, with its Breath and its first special skill'], [7, 'Startled Snake Enters the Grass'], [8, 'Three inner arts. Wear one'], [9, 'Second special skill'], [10, 'Third special skill, if the body has one'],
  [11, 'Miasma'], [12, 'The finisher of your body'], [13, 'Rolling Snake Throw'], [15, 'Finisher: Great Silk Reeling'], [16, 'The next body, at 14 with its deed'], [17, 'Snake in the Wine Cup'], [19, 'Python Turns Over'],
];
