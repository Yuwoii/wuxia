/**
 * What a beast learns between its evolutions. docs/BEASTS.md, "Trails", says why.
 * The animals are gone, but what they left still shows how they moved. Whoever follows a trail to its end can do it too.
 */

/** What the body does while it uses a skill. Every starter has one clip for each, cut into start, hold and end, and three great poses for finishers. */
export const GESTURES = ['throw', 'sweep', 'settle', 'leap'] as const;
export type Gesture = (typeof GESTURES)[number];
export const POSES = ['rear up', 'leap through', 'curl'] as const;
export type Pose = (typeof POSES)[number];

/** Which key a piece belongs to. Skills go on 1, 2 or 3 as the player likes, a finisher on T, and one habit is always on. */
export type Slot = 'skill' | 'finisher' | 'habit';

export interface Piece {
  id: string;
  title: string;
  slot: Slot;
  /** A gesture for a skill, a pose for a finisher, nothing for a habit. */
  body?: Gesture | Pose;
  /** Qi that a skill costs. Its worth follows from this: about 2.2 times the cost in damage and half the balance, as for the arts of people. A finisher costs a full bar of intent. */
  cost?: 14 | 24 | 38;
  /** Damage, area and cost stand apart, in attacks.ts. */
  rule: string;
  /** Two ways to use it. Either can be worn, and changed at any shrine. */
  twists: [string, string];
  /** What it needs that is not there yet, or nothing. At most a few for each trail, and never for a twist. */
  system?: string;
}
export interface Trail {
  id: string;
  han: string;
  title: string;
  /** The tier from which it can be found. */
  tier: number;
  idea: string;
  where: string;
  trial: string;
  pieces: Piece[];
}

/** From this tier on, every so many levels bring a step. */
export const STEPS = { fromTier: 2, everyLevels: 2 };
/** The order of the ten steps of a trail: which piece, and whether it is the piece itself or its two twists. A new thing to do comes at every other step at the latest. */
export const ORDER: [piece: number, what: 'piece' | 'twists'][] = [[1, 'piece'], [1, 'twists'], [2, 'piece'], [2, 'twists'], [5, 'piece'], [3, 'piece'], [3, 'twists'], [4, 'piece'], [4, 'twists'], [5, 'twists']];

/** What keeps skills honest, whatever they say. */
export const LIMITS = [
  { id: 'calm', rule: 'Guardians and bosses: Interrupt, Redirect and Stun from skills work once every 10 s. Damage always counts' },
  { id: 'save', rule: 'Effects that save you from an attack work once every 10 s, all skills together' },
  { id: 'price', rule: 'Only the largest qi discount counts. No skill costs less than 50%' },
  { id: 'heavy', rule: 'Heavy attacks and attacks on all sides end your stance' },
  { id: 'heart', rule: 'Leap skills count as your dodge and stances as standing still, so your beast\'s own rule works with them' },
  { id: 'hold', rule: 'While you hold an enemy you can use throws and stances. Sweeps, Leaps and finishers let go of him first' },
  { id: 'air', rule: 'Birds use stances in the air for 1 wing-beat per second' },
  { id: 'own', rule: 'Forms with a body of their own use 1 animation for all four gestures' },
  { id: 'ink', rule: 'Things that skills call up disappear after 10 s at most' },
];

type P = [title: string, body: Gesture | Pose | 'habit', cost: number, rule: string, a: string, b: string, system?: string];
const trail = (id: string, han: string, title: string, tier: number, idea: string, where: string, trial: string, pieces: P[]): Trail => ({
  id, han, title, tier, idea, where, trial,
  pieces: pieces.map(([name, body, cost, rule, a, b, system], i): Piece => {
    const base = { id: `${id}${i + 1}`, title: name, rule, twists: [a, b] as [string, string], ...(system ? { system } : {}) };
    if (body === 'habit') return { ...base, slot: 'habit' };
    return cost ? { ...base, slot: 'skill', body, cost: cost as Piece['cost'] } : { ...base, slot: 'finisher', body };
  }),
});

export const TRAILS: Trail[] = [
  trail('mantis', '螳螂', 'Mantis Style', 2, 'Catch the enemy\'s weapon arm before he strikes', 'An empty egg case on the bamboo by the Wild Ferry', 'Catch 3 straws that the wind throws at you', [
    ['Mantis Hook Hand', 'throw', 14, 'Strike his weapon arm as he attacks: Interrupt. Heavy attacks: Delay 0.5 s instead', 'Deals 2x balance damage', 'Also Pull the enemy 3 m past you, so that he faces away'],
    ['Twin Sickle Strike', 'sweep', 24, 'Strike twice. If the first strike is blocked, the second ignores guard', 'Each strike applies Pull 1 m', 'Hold to wait up to 1.5 s before the second strike'],
    ['Swaying Branch Stance', 'settle', 24, 'Sway for 2 s. The first light attack on you misses. You Dash 2 m beside the attacker and strike', 'Also works on missiles', 'You can walk while you sway'],
    ['Mantis Halts the Chariot', 'rear up', 0, 'Rear up for 3 s. The next enemy attack deals no damage to you and hits its owner instead', 'Adds AoE: common enemies within 5 m take 50% damage', 'If nobody attacks, strike the nearest enemy for 50%'],
    ['Mantis Patience', 'habit', 0, 'After 1 s without striking, your next strike cannot be blocked', 'After 2 s it also deals 2x balance damage', 'A deflect also starts this effect'],
  ]),
  trail('toad', '金蟾', 'Golden Toad Style', 2, 'Swallow missiles and attacks and spit them back', 'A dry well behind the Wild Ferry inn, with a wet stone at the bottom', 'Stay on the stone in a rain of gravel and swallow what would hit you', [
    ['Arrow Swallowing Breath', 'settle', 14, 'Keep the key pressed to swallow up to 3 missiles within 1 s. Let go to spit them out', 'Becomes AoE: each missile explodes, 3 m radius', 'Spit them as 1 missile with 3x damage', 'Missiles that can be caught, turned and thrown'],
    ['Quaking Toad Drop', 'leap', 24, 'Leap 5 m and slam the ground', 'Radius grows by 0.5 m per metre you fall', 'Slam a second time for 50% AoE damage'],
    ['Long Tongue Lash', 'throw', 38, 'Strike the nearest enemy with your tongue. Light enemies: Pull. Heavy enemies: Disarm for 2 s', 'Also catches missiles on the way', 'Hold to swing a light enemy in a circle with a radius of 4 m'],
    ['Toad Swallows the Moon', 'curl', 0, 'Swallow all light attacks for 3 s. Then release them all around you', 'Also swallow common enemies within 3 m and spit them where you look', 'You can move during these 3 s'],
    ['Iron Toad Hide', 'habit', 0, 'Light attacks cannot Interrupt your skills', 'Each light attack you take during a skill restores 2 qi', 'While you stand in water, you are Unstoppable during skills'],
  ]),
  trail('crane', '白鶴', 'White Crane Style', 5, 'Stand still, let the attack miss and strike 1 point', 'The prints of a single foot along the shore of the black lake', 'Cross the posts in the black lake, resting 1 second on each, and strike the reed on the last', [
    ['Crane Beak Strike', 'throw', 14, 'Stab 1 point. 3x balance damage while the enemy raises his weapon', '2x range', 'Can be used inside your combo without breaking it'],
    ['White Wing Sweep', 'sweep', 24, 'Spin once. Enemies you hit land on your other side', 'Enemies who collide take 1x more damage', 'Pull enemies from up to 7 m into the spin'],
    ['Lone Crane Stance', 'settle', 38, 'Stand still for up to 4 s. Each attack that misses you stores 1 strike, up to 3. At the end you release them all', 'You can turn to choose the target', 'A hit costs you 1 stored strike instead of ending the stance'],
    ['Thousand Mile Crane Flight', 'leap through', 0, 'Dash 25 m in a line through all enemies. They take the damage when you stop', 'Dash a second time across the first line for 50% damage', 'The line stays for 3 s and deals 4x AoE damage to enemies who cross it'],
    ['Crane Walks on Snow', 'habit', 0, 'If an attack misses you by less than 1 m, your next skill costs 50% qi', 'Also works when an attack passes under you', 'Also heals 30% of the damage you took in the last 2 s'],
  ]),
  trail('carp', '鯉', 'Carp Style', 4, 'Dodge into the attack and come out behind it', 'A scale as large as a plate, wedged under the high bridge', 'Swim up the gorge river and leap over 10 of the logs that come down', [
    ['Upstream Dash', 'leap', 14, 'Dash 6 m through an enemy attack and strike from behind. You are Invincible for 0.3 s', 'You come out 3 m above the enemy', 'The enemy takes Pull and moves with you'],
    ['Whirlpool Sweep', 'sweep', 24, 'Sweep all around you. A whirlpool, 4 m radius, stays for 5 s and Redirects attacks inside it 90 degrees to the left', 'The whirlpool follows the last enemy you hit', 'Step into it to Dash 8 m where you look'],
    ['Seven Carp Formation', 'throw', 38, 'Call 7 carp for 10 s. Each time an enemy attacks you, 1 carp hits him', 'After 10 s, all carp left strike 1 enemy', 'Each carp left after 10 s restores 2 qi', 'Small things that follow you or an enemy'],
    ['Leap over the Dragon Gate', 'leap through', 0, 'Leap 12 m through a gate of water. For 8 s each skill also sends out a wave: AoE, 6 m line, 2x damage', 'The waves apply Burn', 'The gate falls on the enemy behind it for 4x damage'],
    ['Upstream Heart', 'habit', 0, 'Dodge toward an enemy to restore 3 qi', 'After 2 such dodges in a row, your next strike deals 2x damage', 'Dodging sideways around him restores 1.5 qi'],
  ]),
  trail('boar', '豪彘', 'Quill Boar Style', 6, 'Make enemies pay for touching you', 'Broken quills in the door of the wayhouse above the black lake', 'Charge through 9 paper screens without slowing down, and stop before the tenth', [
    ['Seven Quill Volley', 'throw', 14, 'Fire 7 quills that stick in enemies. The next heavy attack on an enemy sets his quills off for the balance damage', 'After 3 s the quills fly back to you through all enemies for the same damage', 'Quills apply 2 Bleed', 'Things that stay in an enemy'],
    ['Wall Breaking Charge', 'leap', 24, 'Dash 9 m. Light attacks cannot stop you. Enemies you push into a wall take Knockdown', 'You can turn once during the Dash', 'Let go of the key to stop. The enemy takes Knockback 6 m'],
    ['Mud Armour Roll', 'settle', 24, 'Cover yourself in mud for 10 s. The next 3 hits deal no damage', 'Each hit deals 1x AoE damage back, 3 m radius', 'Also removes Burn and Venom from you'],
    ['Ten Thousand Quills', 'curl', 0, 'Fire quills in all directions. Quills already in enemies go off too', 'A ring of quills stays for 8 s: AoE, 5 m radius, 1x damage per second', 'Each quill already in an enemy adds 1x damage'],
    ['Iron Bristle Hide', 'habit', 0, 'Enemies who hit you from within 3 m take 0.5x damage', 'Also works against attacks from behind', 'Also Knockback 1 m'],
  ]),
  trail('moth', '蛾', 'Moth Style', 7, 'Turn the enemy\'s eyes away from you', 'Dust in the shape of wings on the dead lamp at the foot of the Unlit Tower. The trial waits inside, and the tower opens in A Dark Night', 'Reach the last lamp unseen by moving only while the others flicker', [
    ['Silver Dust Cloud', 'throw', 14, 'Throw a cloud that stays for 4 s. Redirect the first attack of each enemy in it to where you stood 1 s ago', 'The cloud follows you at 2 m per second', 'Any flame ignites it: Burn to all enemies inside'],
    ['Ghost Eye Wings', 'sweep', 24, 'Open your wings to apply Fear for 2 s to all enemies behind you', 'Enemies who back into an obstacle take Knockdown', 'Works to the front instead, on 1 enemy'],
    ['Lure of the Flame', 'settle', 24, 'Mark 1 enemy within 15 m for 4 s. All missiles and thrown things within 12 m Redirect to him', 'Common enemies within 6 m also take Pull 3 m toward him', 'He takes Burn if 3 or more things hit him'],
    ['Ten Thousand Wings', 'curl', 0, 'Become Invincible for 2 s. Then Blink to an enemy within 12 m and strike all around you', 'You choose the enemy', 'Heal 3% per enemy hit'],
    ['Moth Shadow Step', 'habit', 0, 'Your first Dash after a skill passes through enemies', 'A strike within 1 s after it counts as a strike from behind', 'Also works after the last strike of your combo'],
  ]),
  trail('cicada', '蟬', 'Cicada Style', 8, 'Delay enemies with sound and slip out of your shell', 'A husk on every tree of Round Hills. If that region is not open yet, the husks hang on the pines of the Inkstone', 'Hold 1 note with the husks and stop exactly when they do', [
    ['Cicada Song', 'settle', 14, 'Keep the key pressed to sing for 6 qi per second. Missiles around you are 50% slower and attacks 25% slower. Bosses: 10%', 'You can move while you sing', 'Stop within 0.2 s of an enemy attack to deal 3x balance damage', 'Winding up at another speed'],
    ['Three Thunder Drum', 'sweep', 24, 'Keep the key pressed to drum up to 3 times, each beat wider than the last', 'The third beat causes Knockdown', 'Combo strikes in time with the drum deal 1.5x damage', 'A beat that the player can hit'],
    ['Falling Shell Strike', 'leap', 38, 'Leap 8 m. Your shell falls on the enemy', 'The shell falls a second time for 50% damage', 'Strike in the air to land with the shell for 1x more damage'],
    ['Ten Thousand Cicadas Cry', 'rear up', 0, 'Hit all enemies around you. For 4 s, Interrupt the next attack of each', 'Each Interrupt restores 5 qi', 'Enemies who do not attack in these 4 s take 4x damage'],
    ['Cicada Shell Body', 'habit', 0, 'Once every 10 s, a hit cannot Interrupt your skill', 'That skill ends 2x as fast', 'You end that skill 2 m behind the attacker'],
  ]),
  trail('ant', '蟻', 'Ant Style', 9, 'Overcome one large enemy with many small bites', 'A line of dots on the Black Rock that turns out to be tracks', 'Lead a line of ants to a crumb while Mo Lin\'s mill turns, and bring half of them through', [
    ['Ant Swarm Bite', 'throw', 14, 'Send ants at 1 enemy. They deal their damage after 6 s. Each attack he makes removes 20% of them', 'Ants removed this way restore 1 qi each time', 'Ants removed this way go to the next enemy within 4 m'],
    ['Rising Hill Stance', 'settle', 24, 'Raise a hill, 2 m high, for 6 s. Enemies on it take Launch', 'It collapses at the end: Knockdown', 'Leaps from the hill go 2x as far', 'Ground that rises'],
    ['Mountain Lifting Throw', 'sweep', 38, 'Lift the enemy, rock or bell in front of you and throw it up to 12 m', 'It rolls on for 6 m and hits everything in its way', 'It breaks: 50% AoE damage, 6 m radius', 'Things that can be lifted'],
    ['Thousand Mile Dam Break', 'rear up', 0, 'Crack the ground to every enemy around you: Knockdown', 'Knockdown lasts 3 s', 'All cracks go to 1 enemy for 1.5x damage'],
    ['Ant Colony Breathing', 'habit', 0, 'Each different skill in a fight lowers the qi cost of the next by 5%, up to 25%', 'A finisher counts as 2 skills', 'After 5 skills, restore 20 qi and start again'],
  ]),
];

/** Qi of a starter's own three skills. */
export const OWN_COST = [14, 24, 24] as const;

/** What each starter already can, from its first ranks on, so that every key does something from the start. Four steps open two twists for each. Written for the snake, the others follow when they are built. */
export const OWN: Record<string, { skills: [string, string, string]; finisher: string; rules?: [string, string, string, string]; twists?: [string, string][] }> = {
  snake: {
    skills: ['Venom Arrow', 'Iron Tail Sweep', 'Serpent Ring Trap'], finisher: 'Wild Cursive Serpent',
    rules: [
      'Spit venom at an enemy to apply 2 Venom',
      'Sweep your tail all around you. Light enemies take Knockback 4 m',
      'Leave a ring for 8 s. When an enemy enters, it closes and applies 2 Coil to every enemy inside',
      'Dash 25 m through all enemies. Apply 2 Coil to each, then Squeeze all at once',
    ],
    twists: [
      ['It leaves a pool, 2 m wide, for 6 s. Enemies who step in take 1 Venom', 'From your coiled guard it pierces all enemies in a line'],
      ['Pull the enemies you hit 3 m', 'Sweep twice, front and back, for 60% damage each'],
      ['The ring opens again and can close a second time', 'The ring stays for 8 s and applies 1 Coil to every enemy who leaves it'],
      ['Dash a second time for 50% damage', 'Enemies still standing take 1 more Coil'],
    ],
  },
  fox: { skills: ['Foxfire', 'Stolen Face Art', 'Hundred Fox Cry'], finisher: 'Ghost Bride Procession' },
  tiger: { skills: ['Tiger Roar', 'Mountain Pinning Claw', 'Iron Hide Burst'], finisher: 'Wind Follows the Tiger' },
  spider: { skills: ['Flying Thread', 'Spreading Web', 'Thread Plucking Hand'], finisher: 'Net of Heaven' },
  bird: { skills: ['Feather Darts', 'Wing Gale', 'Piercing Cry'], finisher: 'Hundred Birds Formation' },
};

/** Skills that come with a form, in the order of the keys 1, 2, 3 and T. Built for the two pythons in wuxia-unreal (docs/PYTHONS.md there). Later forms take over those of the python they came from. */
export const FORM_SKILLS: Record<string, { title: string; cost: number; rule: string }[]> = {
  blackpython: [
    { title: 'Iron Tail Drop', cost: 12, rule: 'Raise your tail and drop it on all enemies in a line' },
    { title: 'Closing Ring', cost: 16, rule: 'Run a ring around all enemies near you and Pull them into one heap, 1.5 m wide' },
    { title: 'Mountain Plough', cost: 12, rule: 'Dash 11 m, take all enemies in your way along and end with Knockback 5 m' },
    { title: 'Mount Tai Falls', cost: 0, rule: 'Rise 5 m and fall on all enemies around you. They move at 30% speed while you rise' },
  ],
  whitepython: [
    { title: 'Silk Thread Strike', cost: 12, rule: 'Dash through up to 4 enemies while Invincible, then pull tight' },
    { title: 'Jade Mirror Scales', cost: 12, rule: 'For 5 s, give back up to 3 attacks. Each heals you 2%' },
    { title: 'Golden Cicada Skin', cost: 20, rule: 'Slip away and leave a Decoy for 2.6 s or 3 hits. Enemies within 12 m attack it. Then it bursts' },
    { title: 'White Rainbow Pierces the Sun', cost: 0, rule: 'Leap onto up to 5 enemies, one after the other. The others move at 30% speed' },
  ],
};

/** After the ending two finished trails meet in one new skill, which neither of them holds. Two steps each: the skill, and its twists. */
export const CROSSED: { id: string; title: string; tier: number; from: [string, string]; body: Gesture; cost: 38; rule: string; twists: [string, string] }[] = [
  { id: 'waited', title: 'Still Heart Counter', tier: 11, from: ['mantis', 'crane'], body: 'settle', cost: 38, rule: 'Face 1 enemy for up to 5 s. If he attacks, or when you let go, you strike first', twists: ['Each second of waiting adds 20% damage', 'Other enemies who come within 3 m are hit instead'] },
  { id: 'flood', title: 'River Overturning Torrent', tier: 12, from: ['toad', 'carp'], body: 'throw', cost: 38, rule: 'Spit a river. Enemies and missiles take Knockback to its end', twists: ['You Dash along the river', 'The river flows back: Pull to you'] },
  { id: 'overhead', title: 'Wave Treading Step', tier: 13, from: ['carp', 'crane'], body: 'leap', cost: 38, rule: 'Leap from enemy to enemy, up to 5 times. Keep the key pressed to go on', twists: ['A lone enemy is hit 3 times', 'The last Leap deals 2x damage'] },
  { id: 'beats', title: 'Three Strikes of Darkness', tier: 14, from: ['moth', 'cicada'], body: 'sweep', cost: 38, rule: 'Strike 3 times from sides you choose. You are Unseen in between', twists: ['Enemies about to attack glow', 'If you choose no side, the third strike kills 1 common enemy'] },
  { id: 'hillside', title: 'Moving Mountain Charge', tier: 15, from: ['boar', 'ant'], body: 'leap', cost: 38, rule: 'Push a wall of earth 12 m: Knockback to its end. Then it falls: Knockdown', twists: ['Let go of the key to let it fall early', 'You run on top of the wall'] },
  { id: 'echo', title: 'Echoing Valley Stance', tier: 16, from: ['toad', 'cicada'], body: 'settle', cost: 38, rule: 'For 4 s an echo repeats everything you do 1 s later for 50% damage from the same place', twists: ['It repeats it in reverse order', 'Your last skin repeats it, with its own rule'] },
];
