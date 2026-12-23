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
  /** Breath that a skill costs. Its worth follows from this: about 2.2 times the cost in damage and half the balance, as for the arts of people. A finisher costs a full bar of intent. */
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
  { id: 'calm', rule: 'A guardian or a boss can be stopped, turned or made to miss by skills once in ten seconds. After that a skill only does its damage and balance' },
  { id: 'save', rule: 'Whatever saves you from a blow counts as the one save of those ten seconds' },
  { id: 'price', rule: 'Of all discounts only the largest counts, and no skill costs less than half' },
  { id: 'heavy', rule: 'Heavy blows and rings go through every settle' },
  { id: 'heart', rule: 'A leap counts as your dodge and a settle as your stillness, so the heart of your starter works through both' },
  { id: 'hold', rule: 'While you hold a foe, throw and settle work and keep your hold. Sweep, leap and finisher let go first' },
  { id: 'air', rule: 'A bird settles in the air. It hangs there, and each second costs a wing-beat' },
  { id: 'own', rule: 'Forms with a body of their own use one clip for all four gestures, and the effect tells them apart' },
  { id: 'ink', rule: 'What a skill calls up is ink, and washes away' },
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
  trail('mantis', '螳螂', 'Mantis', 2, 'Take the blow out of his hand', 'An empty egg case, full of small holes, on the bamboo by the Wild Ferry', 'Catch three straws that the wind throws at you, each a little later than the last', [
    ['Snatch', 'throw', 14, 'Catch a light blow as it starts, and it does not happen. A heavy one only comes a little later', 'He also loses his footing', 'You pull him past you, and he faces the wrong way'],
    ['Two Hooks', 'sweep', 24, 'Two strikes from two sides, head and then tail or paw and then paw. If the first is blocked, the second lands behind the guard', 'Both hooks draw him a step closer', 'Hold: the second waits until you let go'],
    ['Sway', 'settle', 24, 'Rock in place for two seconds. The first light blow aimed at you misses, and you stand beside him', 'It works on missiles too', 'You may walk while you sway'],
    ['The Cart Turns Aside', 'rear up', 0, 'Rear up before the largest foe. His next blow, if it comes within three seconds, breaks on you, and all of it goes back to him', 'Lesser foes nearby lose their balance', 'If he does not dare, you strike instead, for half'],
    ['Patience', 'habit', 0, 'After a second without striking, your next plain blow cannot be blocked', 'After two seconds it also breaks a stance', 'Throwing a blow back counts as waiting'],
  ]),
  trail('toad', '蟾蜍', 'Toad', 2, 'Swallow it, and give it back', 'A dry well behind the Wild Ferry inn, with a wet stone at the bottom', 'Stay on the stone while it rains gravel, and swallow what would hit you', [
    ['Gulp', 'settle', 14, 'For a second you swallow missiles, three at most. Use it again to spit them all', 'Spat things burst', 'They come out as one large one', 'Missiles that can be caught, turned and thrown'],
    ['Belly Flop', 'leap', 24, 'Hop and land flat: a ring that shakes everybody near', 'The harder the landing, the wider the ring', 'A second hop at once, half as strong'],
    ['Long Tongue', 'throw', 38, 'Your tongue takes the weapon arm of the nearest foe. A light foe comes along with it, a heavy one cannot strike with that arm for a moment', 'It also plucks whatever flies between you', 'Hold it, and swing him round once'],
    ['Swallow the Moon', 'curl', 0, 'It goes dark. For three seconds light blows against you are swallowed, and then the light comes back all at once, stronger for each', 'Lesser foes nearby are swallowed too, and spat where you look', 'You may move while it is dark'],
    ['Thick Skin', 'habit', 0, 'While you use a skill, light blows do not stop you', 'What fails to stop you gives a little breath', 'Your skills cannot be stopped while you stand in water'],
  ]),
  trail('crane', '鶴', 'Crane', 5, 'One leg, one point', 'Prints of a single foot along the shore of the black lake', 'Cross the posts in the black lake, one breath on each, and strike the reed on the last', [
    ['Peck', 'throw', 14, 'One small, exact strike. At the moment a foe draws back to strike it does three times the balance', 'It reaches twice as far', 'It can be used in the middle of the plain chain'],
    ['Wing Wall', 'sweep', 24, 'Turn once with everything spread, and whoever is near is swept round to the other side of you', 'Two who meet on the way crash', 'It draws them in as well'],
    ['One Leg', 'settle', 38, 'Stand still on a point for up to four seconds. Every blow you avoid without moving away stores a Peck, three at most, and they leave together', 'You may turn on the spot to choose where they go', 'A blow that hits costs one Peck and not the stance'],
    ['A Thousand Miles White', 'leap through', 0, 'A line across the whole field, as straight as a horizon. Whoever stands on it when you land is cut', 'Draw a second line across the first', 'The line stays for three seconds and cuts whoever crosses it'],
    ['Clean Feet', 'habit', 0, 'A blow that lands within a step of you and misses makes the next skill cost half', 'A blow that passes under you counts too', 'It also mends a little of what you lost in the last two seconds'],
  ]),
  trail('carp', '鯉', 'Carp', 4, 'Against the stream', 'A scale as large as a plate, wedged under the high bridge', 'Go up the gorge river while logs come down. Each log that you go over and not round counts', [
    ['Upstream', 'leap', 14, 'Dash into a blow that is coming. Closer to its heart is safer, and you come out behind it', 'Come out above it', 'Take the foe along to where you come out'],
    ['Backwater', 'sweep', 24, 'Leave a slow whirl on the ground for five seconds. A foe who strikes while standing in it strikes a quarter turn to the left', 'It follows the last foe you struck', 'Enter it yourself and be flung out where you look'],
    ['School', 'throw', 38, 'Seven fish of water swim round you. Each time a foe strikes at you, one of them strikes him', 'Send all seven at one foe', 'Those that are left after ten seconds come back as breath', 'Small things that follow you or a foe'],
    ['Burnt Tail', 'leap through', 0, 'A gate stands up in the water. Leap through it, and for eight seconds a wave follows every skill', 'The wave burns', 'It falls on the foe behind it when you are through'],
    ['Never Back', 'habit', 0, 'A dodge towards a foe gives back a little breath', 'Two in a row, and the next blow is heavy', 'It also works sideways round him, for half'],
  ]),
  trail('boar', '豪彘', 'Quill Boar', 6, 'Come and hold me', 'Broken quills in the door of the wayhouse above the black lake', 'Go through nine paper walls without slowing down, and stop before the tenth', [
    ['Loose Quills', 'throw', 14, 'Seven in a fan. They stay in whoever they hit, and the next heavy blow by anybody drives them all home', 'Call them back through everything between', 'He bleeds with every step', 'Things that stay in a foe'],
    ['Through the Wall', 'leap', 24, 'Run straight. Nothing light stops you, and whoever meets a wall with you is floored', 'Turn once on the way', 'You may stop at any moment, and what you pushed flies on'],
    ['Wallow', 'settle', 24, 'Roll, and you are caked in mud. The next three blows each break off a piece instead of hurting', 'The pieces fly at whoever broke them', 'Wet mud puts out fire and washes off poison'],
    ['Nobody Moves', 'curl', 0, 'Every quill on the field goes off at once, and you stand in the middle with all of them raised', 'It leaves a ring of quills for eight seconds', 'More quills already in a foe, more for him'],
    ['Bristle', 'habit', 0, 'Whoever strikes you from close by is pricked', 'So is whoever strikes you from behind', 'It pushes him a step away'],
  ]),
  trail('moth', '蛾', 'Moth', 7, 'What does he look at?', 'Dust in the shape of wings on the dead lamp at the foot of the Unlit Tower. The trial waits inside, and the tower opens with A Dark Night', 'Reach the last lamp unseen, by going only while the others flicker', [
    ['Dust', 'throw', 14, 'A cloud that hangs for four seconds. Who stands in it strikes once at where you were a moment ago', 'It drifts the way you go', 'It catches fire from any flame'],
    ['Two Eyes', 'sweep', 24, 'Show the eyes on your back. Whoever stands behind you steps back. Common foes also do not strike for two seconds', 'Whoever steps away trips on whatever is behind him', 'It works to the front, on one foe'],
    ['Drawn to It', 'settle', 24, 'Make one foe the flame. For four seconds every missile and thrown thing on the field bends to him', 'Lesser foes stumble towards him', 'When it ends, he burns for each thing that hit him'],
    ['Ten Thousand Wings', 'curl', 0, 'You fall apart into shadows of moths and are nowhere for two seconds. Then you come together on the foe where most of them sit, 12 m away at most', 'You choose the foe', 'Each moth takes a little from the foe it sits on and brings it back to you'],
    ['Soft', 'habit', 0, 'Your first step after a skill passes through foes', 'A blow out of that step comes from behind', 'It works after the last blow of the plain chain too'],
  ]),
  trail('cicada', '蟬', 'Cicada', 8, 'Loud, then gone', 'A husk on every tree of Round Hills, all facing the same way. Until High Water has opened that region, or if it is never built: on the pines of the Inkstone', 'Sing one note with the husks and stop exactly when they do', [
    ['One Note', 'settle', 14, 'Sing as long as you hold the key, for six breath a second. Around you missiles slow down and foes wind up more slowly, bosses by a tenth', 'It moves with you', 'Stop at the moment a foe strikes, and the silence costs him his balance', 'Winding up at another speed'],
    ['Drum', 'sweep', 24, 'Three beats, each wider. Press in time, and each one is stronger', 'The third beat floors', 'Your plain blows in time with the beats count as beats', 'A beat that the player can hit'],
    ['Shell Drop', 'leap', 38, 'Leap straight up and leave your weight behind. It falls on the foe, and you come down where you like within 8 m', 'It falls twice, the second time for half', 'Strike in the air, and you come down with it'],
    ['The Whole Tree', 'rear up', 0, 'Every husk on the field sings. For four seconds the next blow of each foe breaks off as he winds up, once, and costs him balance', 'Each blow that breaks off gives you breath', 'Whoever did not try to strike is hit when it ends'],
    ['Split Back', 'habit', 0, 'When a blow hits you during a skill, the skill still finishes, once in ten seconds', 'It finishes at twice the pace', 'You come out a step behind him'],
  ]),
  trail('ant', '蟻', 'Ant', 9, 'Many small ones', 'A line of dots across the ink stick that is not writing', 'Lead a line of ink ants to a crumb while Mo Lin\'s mill turns. Lose half, and still arrive', [
    ['Line', 'throw', 14, 'Ants run to one foe. Every blow that he strikes shakes some of them off, and those that are left bite together after six seconds', 'Those that are shaken off run back to you as breath', 'They run on to whoever stands beside him'],
    ['Hill', 'settle', 24, 'Raise a small hill where you look. It lifts whoever stands there, you or him', 'It falls in under him', 'Leap from it, and the leap goes twice as far', 'Ground that rises'],
    ['Lift', 'sweep', 38, 'Heave whatever is in front of you, ten times your weight, and throw it: a rock, a foe, a bell', 'It rolls on after it lands', 'What was thrown breaks, and the pieces hit those nearby', 'Things that can be lifted'],
    ['The Dam Breaks', 'rear up', 0, 'A crack runs through the ground from you to every foe, and floors whoever stands on it', 'Whoever is floored in it stays down longer', 'You choose one, and all of it runs to him'],
    ['Together', 'habit', 0, 'The more different skills you have used in a fight, the less the next one costs, down to three quarters', 'The finisher counts as two', 'After the fifth it starts again and gives breath'],
  ]),
];

/** What each starter already can, from its first ranks on, so that every key does something from the start. Four steps open two twists for each. Written for the snake, the others follow when they are built. */
export const OWN: Record<string, { skills: [string, string, string]; finisher: string; twists?: [string, string][] }> = {
  snake: {
    skills: ['Spit', 'Tail Lash', 'Ring'], finisher: 'One Cursive Stroke',
    twists: [
      ['It lands as a small pool, and whoever steps in takes a drop', 'Spat from the pile, it goes through everything in a line'],
      ['It pulls towards you what it hits', 'Two quick lashes, front and back'],
      ['It closes at once if a foe runs in', 'It stays open, and whoever leaves it is wound once'],
      ['The body is written twice, the second time across the first', 'Whoever is still standing is wound twice'],
    ],
  },
  fox: { skills: ['Foxfire', 'Borrowed Face', 'Fox Call'], finisher: 'The Fox Wedding' },
  tiger: { skills: ['Roar', 'Stand Over', 'Shake Dry'], finisher: 'Wind Follows the Tiger' },
  spider: { skills: ['Cast', 'Spread', 'Pluck'], finisher: 'Net of Heaven' },
  bird: { skills: ['Quills', 'Gust', 'Call'], finisher: 'The Flock' },
};

/** After the ending two finished trails meet in one new skill, which neither of them holds. Two steps each: the skill, and its twists. */
export const CROSSED: { id: string; title: string; tier: number; from: [string, string]; body: Gesture; cost: 38; rule: string; twists: [string, string] }[] = [
  { id: 'waited', title: 'Both Waited', tier: 11, from: ['mantis', 'crane'], body: 'settle', cost: 38, rule: 'You and one foe stand still. Whoever moves first is struck first, and you may strike by letting go of the key', twists: ['The longer it lasted, the harder', 'Others who come near break it, and are struck instead'] },
  { id: 'flood', title: 'Flood', tier: 12, from: ['toad', 'carp'], body: 'throw', cost: 38, rule: 'Spit out a river. It carries everybody on it to its far end, and their missiles with them', twists: ['You ride on it', 'It runs back to you'] },
  { id: 'overhead', title: 'Over Their Heads', tier: 13, from: ['carp', 'crane'], body: 'leap', cost: 38, rule: 'One leap from head to head, a peck on each, for as long as you press in time', twists: ['Against one foe you land on him three times', 'The last one is a drop from full height'] },
  { id: 'beats', title: 'Three Dark Beats', tier: 14, from: ['moth', 'cicada'], body: 'sweep', cost: 38, rule: 'Three beats of darkness. On each you strike from another side, and where depends on the stick', twists: ['Only the foe who is about to strike can be seen', 'Press nothing, and the third beat is a finisher for one common foe'] },
  { id: 'hillside', title: 'Moving Hill', tier: 15, from: ['boar', 'ant'], body: 'leap', cost: 38, rule: 'Push the ground ahead of you as a wall. It gathers all that stands in its way, and at the end it topples', twists: ['Let go early, and it topples early', 'You run on top of it'] },
  { id: 'echo', title: 'Echo in the Well', tier: 16, from: ['toad', 'cicada'], body: 'settle', cost: 38, rule: 'What you do in the next four seconds is done once more by itself, from the same places', twists: ['Backwards', 'By your last skin'] },
];
