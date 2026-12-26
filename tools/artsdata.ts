/**
 * Writes the martial arts as tables for another engine: npm run export, into docs/data/arts/.
 * The source is one file for each style in docs/data/arts/styles/, written by hand. docs/ARTS.md says why, docs/data/arts/README.md what each table means.
 * `npx tsx tools/artsdata.ts pace` shows when a player who follows the default order learns what.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { TERMS } from './terms';

export interface Turn { title: string; does: string }
/** Whom a blow hits (`target`), where (`area`), and when its damage is reached (`per`). Every enemy hit takes the full damage. */
export interface Hits { target: 'Single target' | 'Multi-target' | 'AoE' | 'Single target + AoE' | 'Copy' | 'No damage'; area: string; per: string;
  /** The one line on the screen beside the key: what it does, with a number. */
  hint: string }
export interface Skill extends Hits {
  id: string; title: string; han: string; verb: string; does: string; home: string; kind: string; use: string; qi: number; time: number; hit: number; reach: number;
  damage: number; poise: number; asks: string; state: string; when: string; turns: [Turn, Turn]; clips: number; work: string;
}
export interface Finisher extends Hits { id: string; title: string; han: string; does: string; time: number; damage: number; poise: number; silhouette: string; clips: number; work: string }
export interface Style {
  id: string; title: string; han: string; hand: string; about: string; answer: string; rule: string; price: string; loop: string;
  door: { tier: number; who: string; where: string; trial: string };
  cuts: [string, string]; skills: Skill[]; finishers: [Finisher, Finisher];
  footwork: { title: string; han: string; does: string }; inner: { title: string; han: string; does: string }; whole: { title: string; han: string; does: string };
  air: { skill: string; does: string }; meetings: { title: string; with: string; does: string }[];
  one: string; many: string; weak: string; foe: string; calls: string[]; sources: string[];
  clips_own: number; small: { skills: string[]; finisher: string }; boss: number; band: number;
}

export const ARTS_FOLDER = new URL('../docs/data/arts/', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, ARTS_FOLDER), 'utf8');

export const STYLES: Style[] = readdirSync(new URL('styles/', ARTS_FOLDER)).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(read(`styles/${f}`)) as Style)
  .sort((a, b) => a.door.tier - b.door.tier);

/** States a blow can leave on a foe. The same list serves people and beasts. Numbers are for equals. */
export const STATES = [
  { Name: 'venom', Title: 'Venom', Most: 9, Damage: 5, Poise: 4, Seconds: 0, Rule: 'Stacks. Each stack deals this damage every time the enemy attacks' },
  { Name: 'burning', Title: 'Burn', Most: 1, Damage: 4, Poise: 0, Seconds: 6, Rule: 'Damage per second. Spreads to enemies who touch' },
  { Name: 'frost', Title: 'Frost', Most: 9, Damage: 14, Poise: 8, Seconds: 0, Rule: 'Stacks. A Counter Cut shatters all stacks for this damage each. Shattered any other way: 5 damage and 3 balance damage. 1 stack equals 11 chill of Cold Yin, which alone slows and freezes' },
  { Name: 'bleeding', Title: 'Bleed', Most: 4, Damage: 3, Poise: 0, Seconds: 0, Rule: 'Stacks. Each stack deals this damage per metre moved. Each metre uses 1 stack' },
  { Name: 'tied', Title: 'Root', Most: 1, Damage: 0, Poise: 0, Seconds: 2, Rule: 'Cannot move, can still attack. The skill says how long' },
  { Name: 'tether', Title: 'Tether', Most: 1, Damage: 0, Poise: 0, Seconds: 4, Rule: 'Joined to a person or another enemy. Cannot go farther away than the bond is long. The skill says how long it lasts' },
  { Name: 'coil', Title: 'Wrapped', Most: 5, Damage: 0, Poise: 0, Seconds: 0, Rule: 'How often a body or thread is wrapped around the enemy. Only beasts lay it. A Root or Tether does not remove it' },
  { Name: 'charged', Title: 'Charged', Most: 1, Damage: 12, Poise: 8, Seconds: 0, Rule: 'The next lightning or metal hit nearby jumps to this enemy' },
  { Name: 'afraid', Title: 'Fear', Most: 1, Damage: 0, Poise: 0, Seconds: 3, Rule: 'Backs away and does not attack. Common enemies only' },
];

/** What a step costs, by what it teaches. The door itself gives the stance and the first skill. */
export const STEP = { skill: 1, turns: 1, footwork: 1, inner: 1, finisher: 2, whole: 2, meeting: 1 };

export interface Lesson { style: string; kind: keyof typeof STEP; id: string; title: string; steps: number }
/** The order in which a master offers the lessons. A player may take any other, except that the whole waits for its conditions. */
export function lessons(s: Style): Lesson[] {
  const skill = (id: string) => s.skills.find((k) => k.id === id)!;
  const rest = s.skills.filter((k) => !s.small.skills.includes(k.id));
  const last = s.finishers.find((f) => f.id !== s.small.finisher)!;
  const first = s.finishers.find((f) => f.id === s.small.finisher)!;
  const one = (kind: Lesson['kind'], id: string, title: string): Lesson => ({ style: s.id, kind, id, title, steps: STEP[kind] });
  const learn = (k: Skill) => one('skill', k.id, k.title);
  const turns = (k: Skill) => one('turns', k.id, `${k.title}: ${k.turns[0].title} or ${k.turns[1].title}`);
  const [a, b, c] = s.small.skills.map(skill);
  return [
    learn(b), learn(c), one('finisher', first.id, first.title), turns(a), one('footwork', `${s.id}_footwork`, s.footwork.title), learn(rest[0]), one('inner', `${s.id}_inner`, s.inner.title), turns(b),
    one('whole', `${s.id}_whole`, s.whole.title), learn(rest[1]), turns(c), learn(rest[2]), one('finisher', last.id, last.title), ...rest.map(turns),
  ];
}
export const stepsOf = (s: Style) => lessons(s).reduce((n, l) => n + l.steps, 0);

/**
 * Worth of a skill on one enemy, and what it has to reach. Free cuts bring 60 in a second (measured in Unreal: 41 damage and as much balance damage, which counts half).
 * A skill has to bring a quarter more, or nobody has a reason to press it. phish, 2026-12-24: "feels a bit pointless when base atk so much damage".
 */
export const worth = (k: { damage: number; poise: number }) => k.damage + k.poise / 2;
export const floorOf = (k: { time: number; qi: number }) => 75 * k.time + 0.5 * k.qi;

type Row = { Name: string } & Record<string, string | number | boolean>;
function csv(rows: Row[]) {
  const columns = Object.keys(rows[0]);
  if (rows.some((r) => Object.keys(r).join() !== columns.join())) throw new Error('rows with other columns');
  if (new Set(rows.map((r) => r.Name)).size !== rows.length) throw new Error('a name twice');
  const cell = (v: string | number | boolean) => (typeof v === 'string' ? `"${v.replaceAll('"', '""')}"` : String(v));
  return `${[columns.join(','), ...rows.map((r) => columns.map((c) => cell(r[c])).join(','))].join('\n')}\n`;
}

export function artsTables(): Record<string, string> {
  const of = <T>(f: (s: Style) => T[]) => STYLES.flatMap(f);
  return {
    'styles.csv': csv(STYLES.map((s) => ({
      Name: s.id, Han: s.han, Title: s.title, Hand: s.hand, OpensAtTier: s.door.tier, Teacher: s.door.who, Where: s.door.where, Trial: s.door.trial, About: s.about, Answer: s.answer, Rule: s.rule, Price: s.price, Loop: s.loop,
      Cut4: s.cuts[0], Cut5: s.cuts[1], AirSkill: `${s.id}_${s.air.skill}`, Air: s.air.does, One: s.one, Many: s.many, Weak: s.weak, AsAFoe: s.foe, Calls: s.calls.join(' | '), Steps: stepsOf(s), OwnClips: s.clips_own,
      SmallSkills: s.small.skills.map((k) => `${s.id}_${k}`).join(' '), SmallFinisher: `${s.id}_${s.small.finisher}`, GuessBoss: s.boss, GuessBand: s.band,
    }))),
    'skills.csv': csv(of((s) => s.skills.map((k) => ({
      Name: `${s.id}_${k.id}`, Style: s.id, Han: k.han, Title: k.title, Verb: k.verb, Does: k.does, Hint: k.hint, Target: k.target, Area: k.area, DamagePer: k.per, When: k.when, AtHome: k.home, Shape: k.kind, Press: k.use, Qi: k.qi, Time: k.time, Hit: k.hit, Reach: k.reach, Damage: k.damage, Poise: k.poise,
      Asks: k.asks, State: k.state, TurnA: k.turns[0].title, TurnADoes: k.turns[0].does, TurnB: k.turns[1].title, TurnBDoes: k.turns[1].does, Clips: k.clips, Work: k.work,
    })))),
    'finishers.csv': csv(of((s) => s.finishers.map((f) => ({ Name: `${s.id}_${f.id}`, Style: s.id, Han: f.han, Title: f.title, Does: f.does, Hint: f.hint, Target: f.target, Area: f.area, DamagePer: f.per, Time: f.time, Damage: f.damage, Poise: f.poise, Silhouette: f.silhouette, Clips: f.clips, Work: f.work })))),
    'habits.csv': csv(of((s) => (['footwork', 'inner', 'whole'] as const).map((kind) => ({ Name: `${s.id}_${kind}`, Style: s.id, Kind: kind, Han: s[kind].han, Title: s[kind].title, Does: s[kind].does })))),
    'meetings.csv': csv(of((s) => s.meetings.map((m, i) => ({ Name: `${s.id}_meeting${i + 1}`, Style: s.id, With: m.with, Title: m.title, Does: m.does })))),
    'lessons.csv': csv(of((s) => lessons(s).map((l, i) => ({ Name: `${s.id}_${i + 1}`, Style: s.id, Order: i + 1, Kind: l.kind, Teaches: l.id.startsWith(`${s.id}_`) ? l.id : `${s.id}_${l.id}`, Title: l.title, Steps: l.steps })))),
    'states.csv': csv(STATES),
    'terms.csv': csv(TERMS.map((t) => ({ Name: t.term, Kind: t.kind, Means: t.means }))),
  };
}

/** One step with every level from tier 2 on, in the order of the doors: when does what open? Minutes are those of the levelling thread. */
export function pace() {
  const minutes = readFileSync(new URL('../docs/data/pace.csv', import.meta.url), 'utf8').trim().split('\n').slice(1).map((l) => Number(l.split(',')[1]) / 10);
  const open = new Map<number, { style: string; got: number; want: Lesson[] }>();
  const out: { hour: number; tier: number; level: number; what: string }[] = [];
  let time = 0, steps = 0, spent = 0;
  STYLES.forEach((s, i) => open.set(i, { style: s.id, got: 0, want: lessons(s) }));
  for (let tier = 1; tier <= 20; tier++) for (let level = 1; level <= 10; level++) {
    if (level === 1) for (const s of STYLES) if (s.door.tier === tier) out.push({ hour: time / 60, tier, level, what: `door: ${s.title}` });
    time += minutes[tier - 1];
    steps += 1;
    // Newest door first up to its first finisher, then whatever is least finished: how a curious player goes about it.
    const doors = [...open.values()].filter((_, i) => STYLES[i].door.tier <= tier && open.get(i)!.want.length);
    const next = doors.filter((d) => d.got < 3).at(-1) ?? doors.sort((a, b) => a.got - b.got)[0];
    if (!next || steps - spent < next.want[0].steps) continue;
    const l = next.want.shift()!;
    next.got++;
    spent += l.steps;
    out.push({ hour: time / 60, tier, level, what: `${l.style}: ${l.title}` });
  }
  const learnt = (tier: number) => out.filter((o) => o.tier < tier && !o.what.startsWith('door')).length;
  return { out, hours: time / 60, steps, spent, learnt };
}

for (const [name, text] of Object.entries(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href ? artsTables() : {})) {
  mkdirSync(ARTS_FOLDER, { recursive: true });
  writeFileSync(new URL(name, ARTS_FOLDER), text);
}
if (process.argv[2] === 'pace') {
  const p = pace();
  for (const o of p.out) console.log(`${o.hour.toFixed(1).padStart(5)} h  tier ${o.tier}, level ${o.level}  ${o.what}`);
  console.log(`${p.steps} steps in ${p.hours.toFixed(0)} hours. All styles hold ${STYLES.reduce((n, s) => n + stepsOf(s), 0)}. Lessons before tier 10: ${p.learnt(10)}`);
}
