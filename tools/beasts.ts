/**
 * Plays the growth of beasts through, many times: npx tsx tools/beasts.ts grow
 * Players differ in how they like to fight and in whether they look at the book of forms. The question is whether somebody ever stands at a gate with nothing to become.
 */
import { AIM, type Ask, COAT, coat, countMarks, type Mark, MARKS, marksFit, missing, noTally, openTo, paint, type Painted, STAGES, type Tally } from '../src/beasts/marks';
import { childrenOf, firstOf, type Form, FORMS, STARTERS } from '../src/beasts/forms';
import { BLOW, EXTRA, HUMAN, type Kit, kitOf } from '../src/beasts/kits';
import type { EnemyKind } from '../src/sim/level';
import { bonus, soundCircuit } from '../src/sim/meridians';
import { ENEMIES, REALMS, REEL } from '../src/sim/tuning';

/** Small and repeatable. */
function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** How somebody plays: a share for each kind, and how much one level differs from the next. */
function habit(rng: () => number, narrow: number): Tally {
  const t = noTally();
  for (const m of MARKS) t[m] = (0.15 + rng()) ** narrow;
  return t;
}
const level = (h: Tally, rng: () => number, toward: Ask, push: number): Tally => {
  const t = noTally();
  const all = MARKS.reduce((n, m) => n + h[m], 0);
  for (const m of MARKS) t[m] = (h[m] / all) * (0.4 + 1.2 * rng());
  if (toward && toward !== 'even') t[toward] += push;
  if (toward === 'even') for (const m of MARKS) t[m] += push / 2;
  return t;
};

/** How many marks there are at the gate into a tier. */
const marksBy = (tier: number) => (tier - 1) * 10 + Math.max(0, tier - COAT.everyGradeFrom) * 20;

export type Reader = 'without any aim' | 'follows the default' | 'aims';

/** One beast from the first level to the fifteenth tier. Deeds are taken as done, since they can be done at any time. */
export function grow(seed: number, starter: (typeof STARTERS)[number], reader: Reader) {
  const rng = dice(seed);
  const h = habit(rng, 1 + rng() * 2);
  const marks: Painted[] = [];
  let form: Form = firstOf(starter);
  const waits: number[] = [];
  const choices: number[] = [];
  const path = [form.id];
  let spared = 0;
  for (const { stage, tier } of STAGES.slice(1)) {
    const kids = childrenOf(form.id);
    // The book pins the nearest form by itself after each change. Whoever aims picks one and also plays a little towards it.
    const asks = kids.filter((k) => k.marks !== null);
    // It goes by the marks of the last ten levels, since that is all it knows. A form that asks for no marks is pinned if nothing else is near.
    const near = () => {
      const lately = countMarks(marks, 10);
      const nearest = asks.reduce((a, b) => ((b.marks === 'even' ? 1 : lately[b.marks as Mark]) > (a.marks === 'even' ? 1 : lately[a.marks as Mark]) ? b : a));
      return marks.length < 3 ? nearest : missing(marks, nearest.marks, stage) > STAGES[stage - 1].asks - 1 ? kids.find((k) => k.marks === null) ?? nearest : nearest;
    };
    let goal = reader === 'without any aim' ? null : reader === 'aims' ? kids[Math.floor(rng() * kids.length)] : near();
    const step = () => {
      const held = countMarks(marks, STAGES[stage - 1].window);
      marks.push(paint(level(h, rng, reader === 'aims' ? goal!.marks : null, 0.25), goal?.marks ?? null, held));
    };
    while (marks.length < marksBy(tier)) {
      if (reader === 'follows the default' && marks.length % 10 === 0) goal = near();
      step();
    }
    const wanted = () => !goal || reader === 'follows the default' || openTo(kids, marks, stage).includes(goal);
    choices.push(kids.filter((k) => marksFit(marks, k.marks, stage)).length);
    let wait = 0;
    const mercy = !!goal && kids.every((k) => !marksFit(marks, k.marks, stage));
    if (mercy) spared++;
    while (!wanted() && wait < 60) step(), wait++;
    waits.push(wait);
    const open = openTo(kids, marks, stage);
    form = goal && open.includes(goal) ? goal : open[Math.floor(rng() * open.length)] ?? kids[0];
    path.push(form.id);
  }
  return { path, waits, choices, spared };
}

const share = (n: number, of: number) => `${Math.round((100 * n) / of)}%`;
const mode = process.argv[2] ?? 'grow';
if (process.argv[1]?.endsWith('beasts.ts') && mode === 'grow') {
  const runs = Number(process.argv[3] ?? 2000);
  console.log(`${runs} beasts of each starter. A level counts for the form aimed for from a share of ${AIM}.`);
  for (const reader of ['without any aim', 'follows the default', 'aims'] as Reader[]) {
    console.log(`\n${reader}`);
    for (const s of STARTERS) {
      const all = Array.from({ length: runs }, (_, i) => grow(i + 1, s, reader));
      const line = [0, 1, 2, 3].map((g) => {
        const none = all.filter((r) => r.choices[g] === 0).length;
        const late = all.filter((r) => r.waits[g] > 0).map((r) => r.waits[g]).sort((a, b) => a - b);
        const open = all.reduce((n, r) => n + r.choices[g], 0) / runs;
        return `${['II', 'III', 'IV', 'V'][g]}: ${open.toFixed(1)} open, none ${share(none, runs)}, waits ${share(late.length, runs)}${late.length ? ` for ${late[late.length >> 1]} (worst ${late.at(-1)}) levels` : ''}`;
      });
      console.log(`  ${s.padEnd(7)} ${line.join(' | ')} | let pass by the nearest-form rule: ${(all.reduce((n, r) => n + r.spared, 0) / runs / 4 * 100).toFixed(1)}% of gates`);
      const seen = new Map<string, number>();
      for (const r of all) for (const id of r.path) seen.set(id, (seen.get(id) ?? 0) + 1);
      const rare = FORMS.filter((f) => f.starter === s && (seen.get(f.id) ?? 0) < runs * 0.05).map((f) => `${f.title} ${share(seen.get(f.id) ?? 0, runs)}`);
      if (rare.length && reader === 'aims') console.log(`          rare: ${rare.join(', ')}`);
    }
  }
  const ways = (id: string): number => { const k = childrenOf(id); return k.length ? k.reduce((n, c) => n + ways(c.id), 0) : 1; };
  console.log(`\nWays through: ${STARTERS.map((s) => `${s} ${ways(firstOf(s).id)}`).join(', ')}`);
}

/* ---- Fights ---- */

export type Scene = 'abbot' | 'copyist' | 'bandits' | 'court' | 'guardian' | 'archers';
/** The realm in which the player meets them, and who stands there. */
const SCENES: Record<Scene, { realm: number; foes: EnemyKind[] }> = {
  abbot: { realm: 3, foes: ['abbot'] },
  copyist: { realm: 7, foes: ['copyist'] },
  bandits: { realm: 0, foes: ['bandit', 'bandit', 'bandit'] },
  court: { realm: 6, foes: ['draft', 'sealer', 'draft', 'draft'] },
  guardian: { realm: 1, foes: ['guardian', 'wolf'] },
  archers: { realm: 0, foes: ['archer', 'archer', 'bandit'] },
};
/**
 * What a hero has beyond the kit: a coat or vessels. Damage of plain strikes and of techniques, damage taken, health and so on, all 1 or nothing for a plain one.
 * Three quarters of what techniques do is taken to hang on breath.
 */
export interface More { strike: number; art: number; hurt: number; hp: number; after: number; mend: number; cling: boolean; kneels: number; kneeling: number; shake: number }
const PLAIN: More = { strike: 1, art: 1, hurt: 1, hp: 1, after: 1, mend: 0, cling: false, kneels: 1, kneeling: 1, shake: 1 };
/** Factor on all balance taken in this model, set so that the swordsman floors the Abbot some three times and the Copyist twice in a fight, as the steady bot of the browser game does. */
const SHAKE = 1.9;
export const SKILL = { novice: { avoid: 0.62, strikes: 0.6 }, steady: { avoid: 0.8, strikes: 0.75 }, master: { avoid: 0.92, strikes: 0.9 } };

/**
 * One fight on a line of time, without space: foes rest, wind up, strike and recover by their own tables. It knows nothing of distance, terrain or cleverness, so it can only show a form
 * whose numbers are far off, never one that is dull or awkward.
 */
export function fight(kit: Kit, scene: Scene, skill: keyof typeof SKILL, seed: number, more = PLAIN) {
  const rng = dice(seed);
  const { realm, foes } = SCENES[scene];
  const { hp: full, power } = REALMS[realm];
  const { avoid, strikes } = SKILL[skill];
  const most = full * kit.hp * more.hp;
  const DT = 1 / 30;
  let [hp, herbs, busy, charge, finish, lost, after, floored] = [most, 3, 0, kit.ready * kit.need, 0, 0, 0, 0];
  let cling = more.cling;
  const band = foes.map((kind) => {
    const d = ENEMIES[kind];
    return { d, hp: d.hp, poise: 0, state: 'rest' as 'rest' | 'windup' | 'recover' | 'kneel', t: 0.8 + rng() * 1.5, a: d.attacks[0], steady: 0, kneel: REEL[kind] ?? 0.9, boss: kind === 'abbot' || kind === 'copyist' };
  });
  type Foe = (typeof band)[number];
  const hit = (f: Foe, damage: number, poise: number, own = more.strike) => {
    if (f.hp <= 0) return;
    f.hp -= damage * own * (after > 0 ? more.after : 1) * power * (f.state === 'kneel' ? 1.35 * more.kneeling : 1);
    if (f.state !== 'kneel') f.poise += SHAKE * more.shake * poise * (f.steady > 0 ? 0.5 : 1);
    if (f.poise >= f.d.poise) Object.assign(f, { poise: 0, state: 'kneel', t: f.kneel * more.kneels }), floored++;
    if (f.hp <= 0) hp = Math.min(most, hp + (kit.mend + more.mend) * most);
  };
  const ranged = foes.filter((k) => k === 'archer').length;
  for (let t = 0; t < 240; t += DT) {
    const alive = band.filter((f) => f.hp > 0);
    if (!alive.length) return { won: true, time: t, lost: lost / most, floored };
    busy -= DT;
    after -= DT;
    finish -= DT;
    // Only two wind up at once, as in the game.
    let winding = alive.filter((f) => f.state === 'windup').length;
    for (const f of alive) {
      f.t -= DT;
      f.steady -= DT;
      f.poise = Math.max(0, f.poise - f.d.poise * 0.09 * DT);
      if (f.t > 0) continue;
      if (f.state === 'kneel') Object.assign(f, { state: 'rest', t: 0.6, steady: f.boss ? 4 : 0 });
      else if (f.state === 'rest') {
        if (winding >= 2) { f.t = 0.3; continue; }
        winding++;
        const list = f.d.attacks.filter((a) => !a.phase);
        f.a = list[Math.floor(rng() * list.length)];
        Object.assign(f, { state: 'windup', t: f.a.windup });
      } else if (f.state === 'windup') {
        const others = alive.filter((o) => o !== f);
        // Two blows at once, or a hand that is busy, are harder to avoid.
        const chance = 1 - (1 - avoid) * (busy > 0.2 ? 1.35 : 1) / kit.evade ** 3;
        if (rng() < chance) {
          busy = Math.max(busy, 0) + 0.35;
          after = 2;
          hit(f, kit.answer, kit.answerPoise);
          if (kit.charge === 'avoid') charge += 1;
          if (kit.turned && others.length) hit(others[Math.floor(rng() * others.length)], (f.a.damage * kit.turned) / power, 14 * kit.turned);
        } else {
          const wound = f.a.damage * kit.hurt * more.hurt;
          hp -= wound;
          lost += wound;
          hit(f, (f.a.damage * kit.thorns) / power, 0);
          if (kit.charge === 'avoid') charge = Math.max(0, charge - 1);
          busy = Math.max(busy, 0) + 0.3;
        }
        if (f.hp > 0 && f.state === 'windup') Object.assign(f, { state: 'recover', t: f.a.recover });
      } else Object.assign(f, { state: 'rest', t: f.d.rest[0] + rng() * (f.d.rest[1] - f.d.rest[0]) });
    }
    if (hp <= 0 && cling) (hp = 1), (cling = false);
    if (hp <= 0) return { won: false, time: t, lost: lost / most, floored };
    if (hp < most * 0.35 && herbs > 0 && busy <= 0) herbs--, (hp = Math.min(most, hp + most * 0.4 * kit.herbs)), (busy = 0.7);
    const target = alive.find((f) => f.state === 'kneel') ?? alive[0];
    if (kit.charge === 'blind' && alive.some((f) => f.state === 'recover' || (f.state === 'windup' && f.t < 0.35 * f.a.windup))) charge += DT * strikes;
    hit(target, EXTRA.damage * strikes * DT, EXTRA.poise * strikes * DT, more.art);
    if (busy > 0) continue;
    if (target.state === 'kneel' && finish <= 0) {
      hit(target, 95, 0);
      busy = 1;
      finish = 8;
    } else if (charge >= kit.need) {
      charge = 0;
      hp = Math.min(most, hp + kit.drink * most);
      busy = kit.burstTime;
      hit(target, kit.burst, kit.burstPoise);
      for (const o of alive.slice(0, 4)) if (o !== target) hit(o, kit.burst * kit.spread, kit.burstPoise * kit.spread);
    } else {
      const share = strikes * kit.reach * (ranged && target.d === ENEMIES.archer ? 0.75 : 1) * DT;
      hit(target, kit.chain * share, kit.poise * share);
      for (const o of alive.slice(0, 4)) if (o !== target) hit(o, kit.chain * share * kit.sweep, kit.poise * share * kit.sweep);
      if (kit.charge === 'strike') charge += DT * strikes;
    }
  }
  return { won: false, time: 240, lost: lost / most, floored };
}

const scenes = Object.keys(SCENES) as Scene[];
/** Time and wounds in one number each, over many fights: what a second and a full health bar are worth against each other is set so that both weigh about the same for the swordsman. */
export function measure(kit: Kit, runs: number, skill: keyof typeof SKILL = 'steady', from = 1, more = PLAIN) {
  return Object.fromEntries(scenes.map((s) => {
    const all = Array.from({ length: runs }, (_, i) => fight(kit, s, skill, i * 7 + from, more));
    const mean = (f: (r: (typeof all)[number]) => number) => all.reduce((n, r) => n + f(r), 0) / runs;
    return [s, { won: mean((r) => Number(r.won)), time: mean((r) => (r.won ? r.time : r.time * 1.6)), lost: mean((r) => r.lost), floored: mean((r) => r.floored) }];
  })) as Record<Scene, { won: number; time: number; lost: number; floored: number }>;
}
/** How good a form is against the swordsman in one scene: 1 is the same. Winning counts most, or a form that dies fast would look quick and unhurt. */
export const against = (a: ReturnType<typeof measure>, b: ReturnType<typeof measure>, s: Scene) => Math.sqrt((b[s].time / a[s].time) * ((b[s].lost + 0.15) / (a[s].lost + 0.15))) * ((a[s].won + 0.05) / (b[s].won + 0.05));

const overall = (m: ReturnType<typeof measure>, man: ReturnType<typeof measure>) => {
  // The long fights count double, since in the short ones a single blow decides.
  const heavy = (s: Scene) => (['abbot', 'copyist', 'court'].includes(s) ? 2 : 1);
  return Math.exp(scenes.reduce((n, s) => n + heavy(s) * Math.log(against(m, man, s)), 0) / scenes.reduce((n, s) => n + heavy(s), 0));
};

const skills = Object.keys(SKILL) as (keyof typeof SKILL)[];
const running = process.argv[1]?.endsWith('beasts.ts');
if (running && mode === 'tune') {
  // Beginners and steady players count alike. Only what a form deals is turned, so what it cannot heal or take has to be repaired in its kit.
  const runs = Number(process.argv[3] ?? 40);
  const [novice, steady] = [measure(HUMAN, runs * 4, 'novice'), measure(HUMAN, runs * 4)];
  for (const f of FORMS) {
    let [low, high] = [0.5, 2];
    for (let i = 0; i < 8; i++) {
      const mid = (low + high) / 2;
      const kit = kitOf(f.starter, f.id, mid);
      if (overall(measure(kit, runs, 'novice'), novice) * overall(measure(kit, runs), steady) < 1) low = mid;
      else high = mid;
    }
    BLOW[f.id] = Number(((low + high) / 2).toFixed(2));
  }
  console.log(`export const BLOW: Record<string, number> = { ${Object.entries(BLOW).map(([k, v]) => `${k}: ${v}`).join(', ')} };`);
}
if (running && mode === 'fight') {
  const runs = Number(process.argv[3] ?? 100);
  // Other seeds than those the forms were tuned on.
  const from = 100003;
  for (const skill of skills) {
    const man = measure(HUMAN, runs * 3, skill, from);
    console.log(`\n${skill}. Swordsman: ${scenes.map((s) => `${s} ${man[s].time.toFixed(0)} s, won ${share(man[s].won, 1)}, wounds ${share(man[s].lost, 1)}, floored ${man[s].floored.toFixed(1)}`).join(' | ')}`);
    const each: number[] = [];
    const single: number[] = [];
    for (const f of FORMS) {
      const m = measure(kitOf(f.starter, f.id), runs, skill, from);
      const all = overall(m, man);
      each.push(all);
      single.push(...scenes.map((s) => against(m, man, s)));
      const odd = scenes.filter((s) => m[s].won < man[s].won - 0.15);
      if (process.argv[4] === 'all' || Math.abs(all - 1) > 0.12 || odd.length) console.log(`${f.starter.padEnd(7)}${f.stage} ${f.id.padEnd(12)} ${all.toFixed(2)}  ${scenes.map((s) => against(m, man, s).toFixed(2)).join(' ')}  ${odd.map((s) => `${s} won ${share(m[s].won, 1)}`).join(', ')}`);
    }
    const span = (l: number[]) => { const o = [...l].sort((a, b) => a - b); return `${o[0].toFixed(2)} to ${o.at(-1)!.toFixed(2)}, nine in ten ${o[Math.floor(o.length * 0.05)].toFixed(2)} to ${o[Math.floor(o.length * 0.95)].toFixed(2)}`; };
    console.log(`  over all scenes ${span(each)} | single scenes ${span(single)}`);
  }
}

/* ---- Coat against vessels ---- */

/** Techniques: three quarters of what they do hangs on breath, the rest comes from the great art. */
const mixed = (f: number) => 0.25 + 0.75 * f;
export function coatOf(shares: number[], level: number): More {
  const before = level >= (COAT.everyGradeFrom - 1) * 10 ? (level - (COAT.everyGradeFrom - 1) * 10) * 3 + (COAT.everyGradeFrom - 1) * 10 : level;
  const top = shares.flatMap((n, i) => Array<Painted>(n).fill({ mark: MARKS[i] }));
  const c = coat([...Array<Painted>(Math.max(0, before - top.length)).fill({ mark: 'fang' }), ...top]);
  const closed = (m: Mark) => c.closed.includes(m);
  return { ...PLAIN, strike: c.strike, art: (c.art / 1) * mixed(c.breath * (closed('breath') ? 4 / 3 : 1)), hurt: c.hurt, hp: c.hp, after: c.afterDodge * (closed('shadow') ? 1.04 : 1), mend: closed('roam') ? 0.03 : 0, cling: closed('hide'), kneels: closed('fang') ? 4 / 3 : 1 };
}
function vesselsOf(v: number[], level: number): More {
  const b = bonus(v, soundCircuit(null, v, (level - 1) * 3));
  const art = mixed(b.art * b.qi * (b.sip > 1 ? 1.2 : 1) * (b.breath > 1 ? 1.2 : 1) / b.cost) * (b.crescents > 1 ? 1.15 : 1);
  return { ...PLAIN, strike: b.blade * (b.finisher > 1 ? 1.12 : 1), art, hurt: b.hurt, hp: b.hp, mend: b.mend, cling: b.cling, kneels: b.kneel, kneeling: b.kneeling, shake: b.poise };
}
if (running && mode === 'coat') {
  const runs = Number(process.argv[3] ?? 60);
  // The same body for both, so that only coat and vessels differ.
  const plain = measure(HUMAN, runs * 3);
  const worth = (m: More) => overall(measure(HUMAN, runs, 'steady', 1, m), plain);
  const COATS = [[50, 0, 0, 0, 0], [0, 50, 0, 0, 0], [0, 0, 50, 0, 0], [0, 0, 0, 50, 0], [0, 0, 0, 0, 50], [25, 25, 0, 0, 0], [25, 0, 25, 0, 0], [25, 0, 0, 25, 0], [25, 0, 0, 0, 25], [0, 25, 25, 0, 0], [0, 25, 0, 25, 0], [0, 25, 0, 0, 25], [0, 0, 25, 25, 0], [0, 0, 25, 0, 25], [0, 0, 0, 25, 25], [10, 10, 10, 10, 10]];
  const VESSELS: Record<number, number[][]> = {
    50: [[25, 25, 0, 0, 0, 0, 0, 0], [0, 25, 25, 0, 0, 0, 0, 0], [0, 15, 25, 0, 10, 0, 0, 0], [7, 7, 6, 6, 6, 6, 6, 6]],
    100: [[25, 25, 25, 25, 0, 0, 0, 0], [15, 15, 25, 0, 25, 0, 0, 20], [0, 25, 25, 0, 25, 25, 0, 0], [13, 13, 13, 13, 12, 12, 12, 12]],
    200: [[25, 25, 25, 25, 25, 25, 25, 25]],
  };
  for (const level of [50, 100, 200]) {
    const all = COATS.map((c) => ({ c, is: worth(coatOf(c, level)) })).sort((a, b) => b.is - a.is);
    console.log(`Level ${level}. Vessels: ${VESSELS[level].map((v) => `${v.join('/')} ${worth(vesselsOf(v, level)).toFixed(2)}`).join(', ')}`);
    console.log(`  Coats (${MARKS.join('/')}): ${all.map((x) => `${x.c.join('/')} ${x.is.toFixed(2)}`).join(', ')}`);
  }
}
