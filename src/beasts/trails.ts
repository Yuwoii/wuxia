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
  { id: 'calm', rule: 'Skills can stop, turn or trick a guardian or boss once every 10 seconds. After that they only do damage and take balance' },
  { id: 'save', rule: 'All your skills together can save you from a blow once every 10 seconds' },
  { id: 'price', rule: 'If several effects make a skill cheaper, only the largest counts. No skill costs less than half' },
  { id: 'heavy', rule: 'Heavy blows and attacks that strike all around break through your stances' },
  { id: 'heart', rule: 'A leap counts as your dodge, and a stance counts as standing still, so the main move of your beast works with both' },
  { id: 'hold', rule: 'While you hold an enemy you can use throwing skills and stances. Sweeps, leaps and finishers make you let go first' },
  { id: 'air', rule: 'A bird can use a stance in the air. Each second costs 1 wing-beat' },
  { id: 'own', rule: 'Forms with a body of their own use one animation for all four gestures. The effect shows which skill it is' },
  { id: 'ink', rule: 'Everything a skill summons is ink and washes away' },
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
    ['Mantis Hook Hand', 'throw', 14, 'You hook the enemy\'s wrist as he begins to strike. A light blow is stopped. A heavy blow comes a little later', 'The enemy also loses balance', 'You pull him past you, and he faces the wrong way'],
    ['Twin Sickle Strike', 'sweep', 24, 'You strike twice, from the left and then from the right. If the first strike is blocked, the second lands behind his guard', 'Each strike pulls the enemy 1 step closer', 'Hold the key to delay the second strike'],
    ['Swaying Branch Stance', 'settle', 24, 'You rock from side to side like a branch in the wind for 2 seconds. The first light blow aimed at you misses, and you end up beside the attacker', 'It also avoids missiles', 'You can walk in this stance'],
    ['Mantis Halts the Chariot', 'rear up', 0, 'You rear up in front of the strongest enemy with both arms raised. If he strikes within 3 seconds, the whole blow is turned back on him', 'Weaker enemies nearby lose balance', 'If he does not strike, you strike him for half the damage'],
    ['Mantis Patience', 'habit', 0, 'After 1 second without striking, your next strike cannot be blocked', 'After 2 seconds it also breaks the enemy\'s stance', 'Deflecting a blow counts as waiting'],
  ]),
  trail('toad', '金蟾', 'Golden Toad Style', 2, 'Swallow missiles and blows and spit them back', 'A dry well behind the Wild Ferry inn, with a wet stone at the bottom', 'Stay on the stone in a rain of gravel and swallow what would hit you', [
    ['Arrow Swallowing Breath', 'settle', 14, 'You open your mouth wide and swallow the missiles that fly at you. It lasts 1 second and holds 3 missiles. Use it again to spit them all out', 'The missiles burst when they land', 'You spit them out as a single large one', 'Missiles that can be caught, turned and thrown'],
    ['Quaking Toad Drop', 'leap', 24, 'You leap up and slam your belly on the ground. The shock staggers everyone near you', 'The higher you fall from, the wider the shock', 'You hop a second time for half the effect'],
    ['Long Tongue Lash', 'throw', 38, 'You shoot out your tongue and seize the weapon arm of the nearest enemy. A light enemy is pulled to you. A heavy enemy cannot strike with that arm for a moment', 'It also catches missiles between you and him', 'Hold the key to swing him round once'],
    ['Toad Swallows the Moon', 'curl', 0, 'You draw in a deep breath, and the light goes out. For 3 seconds you swallow all light blows. Then the light bursts out of you, stronger for each blow', 'You also swallow weaker enemies nearby and spit them where you look', 'You can move in the dark'],
    ['Iron Toad Hide', 'habit', 0, 'Light blows do not interrupt your skills', 'A blow that fails to interrupt you restores a little qi', 'Nothing interrupts your skills while you stand in water'],
  ]),
  trail('crane', '白鶴', 'White Crane Style', 5, 'Stand still, avoid the blow and strike one precise point', 'The prints of a single foot along the shore of the black lake', 'Cross the posts in the black lake, resting 1 second on each, and strike the reed on the last', [
    ['Crane Beak Strike', 'throw', 14, 'You stab at a single point, as fast as a beak. If the enemy is just drawing back to strike, he loses 3 times the balance', 'It reaches twice as far', 'You can use it in the middle of your combo'],
    ['White Wing Sweep', 'sweep', 24, 'You spread yourself wide and spin once. Everyone near you is swept to your other side', 'Enemies who collide are staggered', 'It also pulls enemies in'],
    ['Lone Crane Stance', 'settle', 38, 'You stand on one point without moving for up to 4 seconds. Each blow that misses you stores 1 Crane Beak Strike, up to 3. When the stance ends, they are all released together', 'You can turn to choose the target', 'If a blow hits you, you lose 1 stored strike and keep the stance'],
    ['Thousand Mile Crane Flight', 'leap through', 0, 'You fly across the whole field in a straight line. When you land, every enemy on that line is cut', 'You fly a second line across the first', 'The line stays for 3 seconds and cuts anyone who crosses it'],
    ['Crane Walks on Snow', 'habit', 0, 'When a blow lands within 1 step of you and misses, your next skill costs half', 'A blow that passes under you also counts', 'It also restores a little of the health you lost in the last 2 seconds'],
  ]),
  trail('carp', '鯉', 'Carp Style', 4, 'Dodge into the blow and come out behind it', 'A scale as large as a plate, wedged under the high bridge', 'Swim up the gorge river and leap over 10 of the logs that come down', [
    ['Upstream Dash', 'leap', 14, 'You dash straight into a blow and come out behind it. The closer you are to its centre, the safer you are', 'You come out above the enemy', 'You carry the enemy with you'],
    ['Whirlpool Sweep', 'sweep', 24, 'You sweep the ground and leave a slow whirlpool behind for 5 seconds. It turns any enemy who strikes inside it a quarter turn to the left, so his blow goes that way', 'It follows the last enemy you struck', 'Step into it, and it flings you where you look'],
    ['Seven Carp Formation', 'throw', 38, 'You call up seven carp of water that circle round you. Each time an enemy strikes at you, one of them strikes him', 'You send all 7 at one enemy', 'After 10 seconds the carp that are left turn back into qi', 'Small things that follow you or an enemy'],
    ['Leap over the Dragon Gate', 'leap through', 0, 'You raise a gate of water and leap through it. For 8 seconds a wave follows each of your skills', 'The wave burns', 'The gate falls on the enemy behind it'],
    ['Upstream Heart', 'habit', 0, 'Dodging towards an enemy restores a little qi', 'After 2 such dodges in a row, your next strike is heavy', 'Dodging round him also works, for half'],
  ]),
  trail('boar', '豪彘', 'Quill Boar Style', 6, 'Make enemies pay for touching you', 'Broken quills in the door of the wayhouse above the black lake', 'Charge through 9 paper walls without slowing down, and stop before the tenth', [
    ['Seven Quill Volley', 'throw', 14, 'You shake seven quills loose in a fan. They stick in whoever they hit. The next heavy blow on that enemy drives them all in', 'You can call the quills back through everything in between', 'The enemy bleeds with every step', 'Things that stay in an enemy'],
    ['Wall Breaking Charge', 'leap', 24, 'You lower your head and charge in a straight line. Light blows cannot stop you. An enemy you push into a wall is knocked down', 'You can turn once', 'You can stop at any moment, and the enemy you pushed flies on'],
    ['Mud Armour Roll', 'settle', 24, 'You roll in the mud until it covers you like armour. The next 3 blows each break off a piece and do no damage', 'The pieces fly at the attacker', 'The mud also puts out fire and washes off venom'],
    ['Ten Thousand Quills', 'curl', 0, 'You curl up and raise every quill. All quills on the field burst at once, also those you shot before', 'It leaves a ring of quills for 8 seconds', 'An enemy who already has quills in him takes more damage'],
    ['Iron Bristle Hide', 'habit', 0, 'An enemy who hits you from close by is hurt', 'This also works from behind', 'It also pushes him back 1 step'],
  ]),
  trail('moth', '蛾', 'Moth Style', 7, 'Turn the enemy\'s eyes away from you', 'Dust in the shape of wings on the dead lamp at the foot of the Unlit Tower. The trial waits inside, and the tower opens in A Dark Night', 'Reach the last lamp unseen by moving only while the others flicker', [
    ['Silver Dust Cloud', 'throw', 14, 'You beat out a cloud of silver dust that hangs in the air for 4 seconds. An enemy inside it strikes once at the place where you stood a moment ago', 'The cloud drifts the way you go', 'Any flame sets it on fire'],
    ['Ghost Eye Wings', 'sweep', 24, 'You spread your back and show two great eyes. Enemies behind you step back, and common enemies do not strike for 2 seconds', 'Enemies who step back trip over whatever is behind them', 'It works to the front, on one enemy'],
    ['Lure of the Flame', 'settle', 24, 'You light a flame on one enemy. For 4 seconds every missile and thrown thing on the field turns towards him', 'Weaker enemies stumble towards him', 'When it ends, he burns for each thing that hit him'],
    ['Ten Thousand Wings', 'curl', 0, 'You scatter into a swarm of moths, and nothing can hit you for 2 seconds. You take shape again on the enemy where most of them sit, up to 12 metres away', 'You choose the enemy', 'Each moth drains a little health and brings it to you'],
    ['Moth Shadow Step', 'habit', 0, 'Your first step after a skill passes through enemies', 'A strike out of that step counts as a strike from behind', 'It also works after the last strike of your combo'],
  ]),
  trail('cicada', '蟬', 'Cicada Style', 8, 'Stagger enemies with sound and slip out of your shell', 'A husk on every tree of Round Hills. If that region is not open yet, the husks hang on the pines of the Inkstone', 'Hold 1 note with the husks and stop exactly when they do', [
    ['Cicada Song', 'settle', 14, 'You sing one long note for as long as you hold the key. It costs 6 qi per second. Near you missiles fly more slowly and enemies take longer to strike. Bosses are slowed by only a tenth', 'You can move while you sing', 'If you stop just as an enemy strikes, he loses balance', 'Winding up at another speed'],
    ['Three Thunder Drum', 'sweep', 24, 'You drum on the ground three times, and each beat reaches further. Press the key in time to make each beat stronger', 'The third beat knocks enemies down', 'Strikes in time with the drum count as beats', 'A beat that the player can hit'],
    ['Falling Shell Strike', 'leap', 38, 'You leap straight up out of your shell, and the heavy shell crashes down on the enemy. You can land anywhere within 8 metres', 'The shell falls twice, the second time for half', 'Strike in the air to come down with it'],
    ['Ten Thousand Cicadas Cry', 'rear up', 0, 'You cry out, and every husk on the field answers. For 4 seconds the next attack of each enemy is interrupted once and costs him balance', 'Each interrupted attack restores qi', 'Enemies who did not attack are hit at the end'],
    ['Cicada Shell Body', 'habit', 0, 'If a blow hits you during a skill, you still finish the skill. This works once every 10 seconds', 'You finish it twice as fast', 'You come out one step behind the attacker'],
  ]),
  trail('ant', '蟻', 'Ant Style', 9, 'Overcome one large enemy with many small bites', 'A line of dots on the ink stick that turns out to be tracks', 'Lead a line of ink ants to a crumb while Mo Lin\'s mill turns, and bring half of them through', [
    ['Ant Swarm Bite', 'throw', 14, 'You send a line of ants up one enemy\'s legs. Each blow he strikes shakes some of them off. After 6 seconds those that are left bite together', 'The ants he shakes off come back to you as qi', 'The ants run on to the enemy beside him'],
    ['Rising Hill Stance', 'settle', 24, 'You strike the ground, and a small hill rises where you look. It lifts whoever stands there, you or an enemy', 'The hill collapses under an enemy', 'A leap from the hill goes twice as far', 'Ground that rises'],
    ['Mountain Lifting Throw', 'sweep', 38, 'You heave up whatever is in front of you and throw it. You can lift ten times your own weight: a rock, an enemy, a temple bell', 'It keeps rolling after it lands', 'It breaks, and the pieces hit enemies nearby', 'Things that can be lifted'],
    ['Thousand Mile Dam Break', 'rear up', 0, 'You slam the ground, and cracks run from you to every enemy. Everyone standing on a crack is knocked down', 'They stay down longer', 'All cracks run to one enemy you choose'],
    ['Ant Colony Breathing', 'habit', 0, 'Each different skill you use in a fight makes the next one cheaper, down to three quarters of its cost', 'Your finisher counts as 2 skills', 'After the fifth skill the count starts again and restores qi'],
  ]),
];

/** What each starter already can, from its first ranks on, so that every key does something from the start. Four steps open two twists for each. Written for the snake, the others follow when they are built. */
export const OWN: Record<string, { skills: [string, string, string]; finisher: string; twists?: [string, string][] }> = {
  snake: {
    skills: ['Venom Arrow', 'Iron Tail Sweep', 'Serpent Ring Trap'], finisher: 'Wild Cursive Serpent',
    twists: [
      ['It leaves a small pool, and whoever steps into it gets 1 stack of venom', 'From your coiled guard it flies through every enemy in a line'],
      ['It pulls the enemies it hits towards you', 'You sweep twice, to the front and to the back'],
      ['The ring closes at once if an enemy runs into it', 'The ring stays open, and whoever leaves it gets 1 coil'],
      ['You cross the field a second time', 'Every enemy still standing gets 2 coils'],
    ],
  },
  fox: { skills: ['Foxfire', 'Stolen Face Art', 'Hundred Fox Cry'], finisher: 'Ghost Bride Procession' },
  tiger: { skills: ['Tiger Roar', 'Mountain Pinning Claw', 'Iron Hide Burst'], finisher: 'Wind Follows the Tiger' },
  spider: { skills: ['Flying Thread', 'Spreading Web', 'Thread Plucking Hand'], finisher: 'Net of Heaven' },
  bird: { skills: ['Feather Darts', 'Wing Gale', 'Piercing Cry'], finisher: 'Hundred Birds Formation' },
};

/** After the ending two finished trails meet in one new skill, which neither of them holds. Two steps each: the skill, and its twists. */
export const CROSSED: { id: string; title: string; tier: number; from: [string, string]; body: Gesture; cost: 38; rule: string; twists: [string, string] }[] = [
  { id: 'waited', title: 'Still Heart Counter', tier: 11, from: ['mantis', 'crane'], body: 'settle', cost: 38, rule: 'You face one enemy, and both of you stand still. Whoever moves first is struck first. Release the key to strike', twists: ['The longer you wait, the harder you strike', 'Enemies who come near are struck instead'] },
  { id: 'flood', title: 'River Overturning Torrent', tier: 12, from: ['toad', 'carp'], body: 'throw', cost: 38, rule: 'You spit out a river that sweeps across the field. It carries enemies and their missiles to its far end', twists: ['You ride on the river', 'The river flows back to you'] },
  { id: 'overhead', title: 'Wave Treading Step', tier: 13, from: ['carp', 'crane'], body: 'leap', cost: 38, rule: 'You leap from head to head and strike each enemy as you land. You keep going as long as you press the key in time', twists: ['Against a single enemy you land on him 3 times', 'The last strike is a dive from full height'] },
  { id: 'beats', title: 'Three Strikes of Darkness', tier: 14, from: ['moth', 'cicada'], body: 'sweep', cost: 38, rule: 'You beat the ground three times, and each beat brings a moment of darkness. In each you strike from another side, which you choose with the stick', twists: ['Only the enemy who is about to strike can be seen', 'If you press nothing, the third beat kills one common enemy, even if he is not kneeling'] },
  { id: 'hillside', title: 'Moving Mountain Charge', tier: 15, from: ['boar', 'ant'], body: 'leap', cost: 38, rule: 'You push a wall of earth across the field. It gathers everything in its way and topples at the end', twists: ['Release the key early to topple it early', 'You run on top of the wall'] },
  { id: 'echo', title: 'Echoing Valley Stance', tier: 16, from: ['toad', 'cicada'], body: 'settle', cost: 38, rule: 'You strike the ground, and the valley answers. Everything you do in the next 4 seconds is repeated once from the same place', twists: ['It is repeated in reverse order', 'The form you wore before this one repeats it'] },
];
