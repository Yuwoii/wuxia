import { FORMS, type Starter } from './forms';
import { kitOf } from './kits';

/**
 * Whom an attack hits, where and how hard: the labelled lines that stand beside every skill text (docs/WRITING.md, "Skill descriptions").
 * 10 damage is one basic cut, 1x. The great attack of tiger, spider and bird forms comes from the budgets in kits.ts, so label and balance cannot drift apart.
 */
export type Target = 'Single target' | 'Multi-target' | 'AoE' | 'Single target + AoE';
export interface Attack {
  title: string;
  target: Target;
  area: string;
  damage: number;
  balance: number;
  /** What the others in the area take, if it is less than the target takes. */
  aoe?: [damage: number, balance: number];
  /** When the numbers are reached, or what they are counted by. */
  per?: string;
  /** For an area that does no damage of its own. */
  instead?: string;
}

const hit = (title: string, target: Target, area: string, damage: number, balance: number, per?: string, aoe?: [number, number]): Attack => ({ title, target, area, damage, balance, ...(per ? { per } : {}), ...(aoe ? { aoe } : {}) });
const only = (title: string, target: Target, area: string, instead: string): Attack => ({ title, target, area, damage: 0, balance: 0, instead });

const bite = (area = '3.2 m range', target: Target = 'Single target') => hit('Bite', target, area, 8, 8);
const SQUEEZE = hit('Squeeze', 'Single target', 'the enemy you hold', 12, 0, 'per second, wrapped around him 2 times. 1 time: 0.75x');
const SQUEEZE_3 = hit('Squeeze', 'Single target', 'the enemy you hold', 22, 0, 'per second, wrapped around him 3 times');
/** The jade bodies are thinner and squeeze less. */
const SQUEEZE_JADE = hit('Squeeze', 'Single target', 'the enemy you hold', 19, 0, 'per second, wrapped around him 3 times');
const THIRD_COIL = hit('Third Wrap', 'AoE', '3 m radius', 0, 20);

/** Attacks that a form adds or changes. A form that is missing here adds none. */
const FORM_ATTACKS: Record<string, Attack[]> = {
  // Snake
  hatchling: [bite(), SQUEEZE], viper: [bite()], python: [SQUEEZE_3, THIRD_COIL], bamboo: [bite('5.2 m range, from above')],
  blackpython: [hit('Drag', 'Multi-target', 'enemies the held one hits', 6, 24)],
  whitepython: [SQUEEZE_JADE, only('Returned Attack', 'AoE', '3.5 m radius', '50% of the damage of the attack you caught')],
  barrel: [hit('Bite', 'Single target', '3.2 m range', 8, 8, 'per second')], bladeeater: [hit('Hundred Blades Return', 'Multi-target', '12 m range', 12, 10, 'per Blade')], molten: [hit('Shattered Statue', 'Single target', '9 m line', 40, 50)], assassin: [bite('3.2 m range, from behind')], twoheads: [bite(), SQUEEZE_JADE],
  king: [only('Venom', 'Single target', '6 m range', 'Moves the remaining stacks')], house: [only('Ring', 'AoE', '3 m radius', 'Wraps around them 1 time: 0.75x damage per second')],
  feet: [hit('Drop', 'Single target', 'the enemy you hold', 6, 5, 'per metre, up to 8 m')], needle: [bite('6 m line, 3 enemies', 'Multi-target')], castskin: [SQUEEZE],
  lampeater: [only('Darkness', 'AoE', '7 m radius', 'No damage')], swallower: [hit('Bones After Three Years', 'AoE', '5 m radius', 30, 50, 'and 1.2x more for each enemy swallowed')], nineheads: [bite('3.2 m range, 3 enemies', 'Multi-target')],
  marsh: [only('Marsh', 'AoE', '2 m radius', '1 Venom per second')], ashline: [hit('Ash Line', 'AoE', 'along the line', 14, 20)],
  moundcoiler: [only('Ring', 'AoE', 'edge of the ring, 10 m radius', 'Wraps around them 1 time: 0.75x damage per second')], torch: [only('Daybreak', 'AoE', '20 m radius', 'Sets off all Venom')], dragon: [hit('Dragon Dash', 'AoE', '15 m line', 70, 34)],
  // Fox
  purple: [hit('Foxfire', 'Single target', '12 m range', 37, 30)], black: [hit('Tail Strike', 'AoE', '1.8 m wide, in front', 36, 30)], skull: [hit('Stolen Attack', 'Single target + AoE', '3 m radius', 46, 50, undefined, [18, 20])],
  pearl: [hit('Pearl', 'AoE', '2.5 m radius', 12, 0, 'per second'), hit('Return', 'Single target + AoE', '12 m line', 40, 30, undefined, [20, 15])],
  icefox: [hit('Weapon Run', 'Single target', 'the attacker', 13, 22)], unseen: [hit('Miss', 'Single target', 'the attacker', 0, 20)], drought: [hit('Dive', 'Single target + AoE', '3 m radius', 29, 30, undefined, [14, 15])],
  steed: [hit('Charge', 'Single target + AoE', '6 m line', 25, 40, undefined, [12, 20])], ninetail: [hit('Nine Tails', 'Multi-target', '3 m radius, 9 enemies', 6, 6, 'per tail')], heavenfox: [hit('False Fox', 'Single target', '22 m range', 0, 40)],
  mangy: [hit('Answer', 'Single target', 'the attacker', 18, 26)],
};
const EXTRA_ATTACKS: Record<string, Attack[]> = {
  flytiger: [hit('Leap', 'Single target', '11 m range', 24, 10)], doorkeeper: [hit('Ambush', 'Single target', 'the enemy above you', 28, 20)], zither: [hit('Pluck, short thread', 'AoE', '4 m line', 10, 6), hit('Pluck, long thread', 'AoE', '10 m line', 10, 6)],
  oxtail: [hit('Sharp Thread', 'Multi-target', 'enemies who cross it', 2, 1, 'per 1 m/s of their speed')], dove: [hit('Second Call', 'AoE', '7 m radius', 0, 26)], clam: [hit('Shell Snap', 'AoE', '2 m radius', 30, 20)],
};

const one = (n: number) => Math.round(n);
/** The attack that a starter's fight is built on, with the numbers of the form. */
function great(starter: Starter, id: string): Attack | undefined {
  const k = kitOf(starter, id);
  const wide = k.spread >= 0.2;
  const aoe: [number, number] | undefined = wide ? [one(k.burst * k.spread), one(k.burstPoise * k.spread)] : undefined;
  const make = (title: string, area: string, per: string, single: Target = 'Single target') => hit(title, wide ? 'Single target + AoE' : single, wide ? '3 m radius' : area, one(k.burst), one(k.burstPoise), per, aoe);
  if (starter === 'tiger') return make('Pounce', '6 m range', 'with 3 Strokes');
  if (starter === 'spider') return id === 'slingshot' ? { ...make('Sling Leap', '22 m range', 'at full draw') } : make('Squeeze', 'all enemies in your threads', id === 'flytiger' ? 'wrapped 3 times' : 'wrapped 5 times', 'Multi-target');
  if (starter !== 'bird') return undefined;
  if (id === 'peng') return hit('Wing-beat', 'AoE', '5 m radius, below you', one(k.burst), one(k.burstPoise), 'every 0.55 s');
  if (id === 'phoenix') return hit('Phoenix Song', 'Single target + AoE', '12 m radius', one(k.burst), one(k.burstPoise), 'with 5 plumes', aoe);
  if (id === 'doubleeye') return hit('Feather Fan', 'AoE', '7 m cone', 30, 30);
  if (id === 'swallow') return hit('Wing Cut', 'Multi-target', 'enemies within 2 m of your path', one(k.burst), one(k.burstPoise), 'at full speed');
  return make(id === 'jingwei' ? 'Stone Drop' : id === 'harrier' ? 'Drop' : 'Dive', 'where you land', 'from full height');
}

/** Trail skills, finishers and crossed skills. */
const SKILL_ATTACKS: Record<string, Attack[]> = {
  mantis1: [hit('', 'Single target', '3 m range', 14, 20)], mantis2: [hit('', 'Single target', '3 m range', 34, 36, 'both strikes')], mantis3: [hit('', 'Single target', 'the attacker', 20, 26)], mantis4: [hit('', 'Single target', 'the attacker', 220, 160)],
  toad1: [hit('', 'Single target', '15 m range', 9, 6, 'per missile, up to 3')], toad2: [hit('', 'AoE', '4 m radius', 32, 44)], toad3: [hit('', 'Single target', '9 m range', 40, 50)], toad4: [hit('', 'AoE', '10 m radius', 200, 160, 'plus 2x per attack swallowed')],
  crane1: [hit('', 'Single target', '3 m range', 16, 14)], crane2: [hit('', 'AoE', '4 m radius', 30, 40)], crane3: [hit('', 'Single target', '3 m range', 17, 18, 'per stored strike, up to 3')], crane4: [hit('', 'AoE', '25 m line', 224, 150)],
  carp1: [hit('', 'Single target', '6 m range', 18, 20)], carp2: [hit('', 'AoE', '4 m radius', 28, 34)], carp3: [hit('', 'Single target', 'the attacker', 9, 5, 'per carp, 7 carp')], carp4: [hit('', 'AoE', '5 m radius', 180, 150)],
  boar1: [hit('', 'AoE', '10 m cone', 20, 20, 'all 7 quills')], boar2: [hit('', 'AoE', '9 m line', 30, 42)], boar4: [hit('', 'AoE', '12 m radius', 224, 150)],
  moth1: [only('', 'AoE', '2 m radius', 'No damage')], moth2: [hit('', 'AoE', '6 m cone, behind you', 16, 30)], moth3: [only('', 'Single target', '15 m range', 'No damage')], moth4: [hit('', 'AoE', '4 m radius', 210, 170)],
  cicada1: [only('', 'AoE', '8 m radius', 'No damage')], cicada2: [hit('', 'AoE', '3 m, 5 m and 7 m radius', 36, 34, 'all 3 beats')], cicada3: [hit('', 'AoE', '2 m radius', 48, 66)], cicada4: [hit('', 'AoE', '15 m radius', 180, 190)],
  ant1: [hit('', 'Single target', '10 m range', 28, 20)], ant2: [hit('', 'AoE', '2 m radius, within 10 m', 20, 40)], ant3: [hit('', 'AoE', '3 m radius, within 12 m', 48, 68)], ant4: [hit('', 'AoE', '20 m radius', 200, 180)],
  waited: [hit('', 'Single target', '4 m range', 56, 56)], flood: [hit('', 'AoE', '14 m line', 44, 56)], overhead: [hit('', 'Multi-target', '8 m range, 5 enemies', 13, 8, 'per Leap, up to 5')], beats: [hit('', 'Single target', '4 m range', 56, 50, 'all 3 strikes')],
  hillside: [hit('', 'AoE', '12 m line', 44, 60)], echo: [only('', 'Single target', 'the same place', 'Copies your attack at 50% damage')],
  // The two pythons as built in wuxia-unreal, docs/PYTHONS.md. They deal more for their qi than trail skills do, and wait for phish's hands.
  blackpython1: [hit('', 'AoE', '7.5 m line, 3 m wide', 38, 44)], blackpython2: [hit('', 'AoE', '4 m radius', 24, 26)], blackpython3: [hit('', 'AoE', '11 m line', 20, 0, '4x if a wall is in the way')], blackpython4: [hit('', 'AoE', '5.5 m radius', 120, 160)],
  whitepython1: [hit('', 'Multi-target', '4 enemies', 26, 0, 'a lone enemy is hit 2 times')], whitepython2: [hit('', 'Single target', 'the attacker', 0, 55, 'plus 2x the damage of his attack, 3 attacks')], whitepython3: [hit('', 'AoE', '3 m radius', 20, 0, 'when the skin bursts')],
  whitepython4: [hit('', 'Multi-target', '5 enemies', 46, 0, 'per enemy, half to those beside them. A lone enemy is hit 3 times')],
  snakeOwn1: [hit('', 'Multi-target', '12 m line', 14, 12)], snakeOwn2: [hit('', 'Single target', '10 m range', 20, 20)], snakeOwn3: [hit('', 'AoE', '3.5 m radius', 9, 6, 'per second')], snakeOwn4: [hit('', 'AoE', '6 m radius', 60, 72, '3 waves of 2x')],
};

export const formAttacks = (id: string): Attack[] => {
  const f = FORMS.find((x) => x.id === id)!;
  const main = great(f.starter, id);
  return [...(FORM_ATTACKS[id] ?? []), ...(EXTRA_ATTACKS[id] ?? []), ...(main ? [main] : [])];
};
export const skillAttacks = (id: string): Attack[] => SKILL_ATTACKS[id] ?? [];
export const LABELLED = { forms: [...Object.keys(FORM_ATTACKS), ...Object.keys(EXTRA_ATTACKS)], skills: Object.keys(SKILL_ATTACKS) };

const x = (n: number) => `${n >= 100 ? Math.round(n / 10) : n / 10}x`;
/** The labels as one line: "Pounce: Single target + AoE, 3 m radius. Damage 7.6x. AoE damage 1.5x. Balance damage 8x, with 3 Strokes". */
export function label(a: Attack): string {
  const lines = [`${a.title ? `${a.title}: ` : ''}${a.target}, ${a.area}`];
  if (a.instead) return [...lines, a.instead].join('. ');
  if (a.damage) lines.push(`${a.target === 'AoE' ? 'AoE damage' : 'Damage'} ${x(a.damage)}`);
  if (a.aoe?.[0]) lines.push(`AoE damage ${x(a.aoe[0])}`);
  if (a.balance) lines.push(`Balance damage ${x(a.balance)}`);
  if (a.aoe?.[1]) lines.push(`AoE balance damage ${x(a.aoe[1])}`);
  return lines.join('. ') + (a.per ? ` (${a.per})` : '');
}
export const labels = (list: Attack[]): string => list.map(label).join('. ') || 'No damage';
