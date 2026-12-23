/**
 * Plays the growth of beasts through, many times: npx tsx tools/beasts.ts grow
 * Players differ in how they like to fight and in whether they look at the book of forms. The question is whether somebody ever stands at a gate with nothing to become.
 */
import { AIM, type Ask, countMarks, type Mark, markOf, MARKS, marksFit, noTally, openTo, STAGES, type Tally } from '../src/beasts/marks';
import { childrenOf, firstOf, type Form, FORMS, STARTERS } from '../src/beasts/forms';
import { BLOW, EXTRA, HUMAN, type Kit, kitOf } from '../src/beasts/kits';
import type { EnemyKind } from '../src/sim/level';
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

export type Reader = 'without any aim' | 'follows the default' | 'aims';

/** One beast from the first level to the fifteenth tier. Deeds are taken as done, since they can be done at any time. */
export function grow(seed: number, starter: (typeof STARTERS)[number], reader: Reader) {
  const rng = dice(seed);
  const h = habit(rng, 1 + rng() * 2);
  const marks: Mark[] = [];
  let form: Form = firstOf(starter);
  const waits: number[] = [];
  const choices: number[] = [];
  const path = [form.id];
  for (const { stage, tier } of STAGES.slice(1)) {
    const kids = childrenOf(form.id);
    // The book pins the nearest form by itself after each change. Whoever aims picks one and also plays a little towards it.
    const asks = kids.filter((k) => k.marks !== null);
    const near = asks.reduce((a, b) => ((b.marks === 'even' ? 0.5 : h[b.marks as Mark]) > (a.marks === 'even' ? 0.5 : h[a.marks as Mark]) ? b : a));
    const goal = reader === 'without any aim' ? null : reader === 'aims' ? kids[Math.floor(rng() * kids.length)] : near;
    const step = () => {
      const held = countMarks(marks, STAGES[stage - 1].window);
      marks.push(markOf(level(h, rng, reader === 'aims' ? goal!.marks : null, 0.25), goal?.marks ?? null, held));
    };
    while (marks.length < (tier - 1) * 10) step();
    const wanted = () => !goal || openTo(kids, marks, stage).includes(goal);
    choices.push(kids.filter((k) => marksFit(marks, k.marks, stage)).length);
    let wait = 0;
    while (!wanted() && wait < 60) step(), wait++;
    waits.push(wait);
    const open = openTo(kids, marks, stage);
    form = goal && open.includes(goal) ? goal : open[Math.floor(rng() * open.length)] ?? kids[0];
    path.push(form.id);
  }
  return { path, waits, choices };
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
      console.log(`  ${s.padEnd(7)} ${line.join(' | ')}`);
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
export const SKILL = { novice: { avoid: 0.62, strikes: 0.6 }, steady: { avoid: 0.8, strikes: 0.75 }, master: { avoid: 0.92, strikes: 0.9 } };

/**
 * One fight on a line of time, without space: foes rest, wind up, strike and recover by their own tables. It knows nothing of distance, terrain or cleverness, so it can only show a form
 * whose numbers are far off, never one that is dull or awkward.
 */
export function fight(kit: Kit, scene: Scene, skill: keyof typeof SKILL, seed: number) {
  const rng = dice(seed);
  const { realm, foes } = SCENES[scene];
  const { hp: full, power } = REALMS[realm];
  const { avoid, strikes } = SKILL[skill];
  const most = full * kit.hp;
  const DT = 1 / 30;
  let [hp, herbs, busy, charge, finish, lost] = [most, 3, 0, kit.ready * kit.need, 0, 0];
  const band = foes.map((kind) => {
    const d = ENEMIES[kind];
    return { d, hp: d.hp, poise: 0, state: 'rest' as 'rest' | 'windup' | 'recover' | 'kneel', t: 0.8 + rng() * 1.5, a: d.attacks[0], steady: 0, kneel: REEL[kind] ?? 0.9, boss: kind === 'abbot' || kind === 'copyist' };
  });
  type Foe = (typeof band)[number];
  const hit = (f: Foe, damage: number, poise: number) => {
    if (f.hp <= 0) return;
    f.hp -= damage * power * (f.state === 'kneel' ? 1.35 : 1);
    if (f.state !== 'kneel') f.poise += poise * (f.steady > 0 ? 0.5 : 1);
    if (f.poise >= f.d.poise) Object.assign(f, { poise: 0, state: 'kneel', t: f.kneel });
    if (f.hp <= 0) hp = Math.min(most, hp + kit.mend * most);
  };
  const ranged = foes.filter((k) => k === 'archer').length;
  for (let t = 0; t < 240; t += DT) {
    const alive = band.filter((f) => f.hp > 0);
    if (!alive.length) return { won: true, time: t, lost: lost / most };
    busy -= DT;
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
          hit(f, kit.answer, kit.answerPoise);
          if (kit.charge === 'avoid') charge += 1;
          if (kit.turned && others.length) hit(others[Math.floor(rng() * others.length)], (f.a.damage * kit.turned) / power, 14 * kit.turned);
        } else {
          const wound = f.a.damage * kit.hurt;
          hp -= wound;
          lost += wound;
          hit(f, (f.a.damage * kit.thorns) / power, 0);
          if (kit.charge === 'avoid') charge = Math.max(0, charge - 1);
          busy = Math.max(busy, 0) + 0.3;
        }
        if (f.hp > 0 && f.state === 'windup') Object.assign(f, { state: 'recover', t: f.a.recover });
      } else Object.assign(f, { state: 'rest', t: f.d.rest[0] + rng() * (f.d.rest[1] - f.d.rest[0]) });
    }
    if (hp <= 0) return { won: false, time: t, lost: lost / most };
    if (hp < most * 0.35 && herbs > 0 && busy <= 0) herbs--, (hp = Math.min(most, hp + most * 0.4 * kit.herbs)), (busy = 0.7);
    const target = alive.find((f) => f.state === 'kneel') ?? alive[0];
    if (kit.charge === 'blind' && alive.some((f) => f.state === 'recover' || (f.state === 'windup' && f.t < 0.35 * f.a.windup))) charge += DT * strikes;
    hit(target, EXTRA.damage * strikes * DT, EXTRA.poise * strikes * DT);
    if (busy > 0) continue;
    if (target.state === 'kneel' && finish <= 0) {
      hit(target, 95, 0);
      busy = 1;
      finish = 8;
    } else if (charge >= kit.need) {
      charge = 0;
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
  return { won: false, time: 240, lost: lost / most };
}

const scenes = Object.keys(SCENES) as Scene[];
/** Time and wounds in one number each, over many fights: what a second and a full health bar are worth against each other is set so that both weigh about the same for the swordsman. */
export function measure(kit: Kit, runs: number, skill: keyof typeof SKILL = 'steady') {
  return Object.fromEntries(scenes.map((s) => {
    const all = Array.from({ length: runs }, (_, i) => fight(kit, s, skill, i * 7 + 1));
    const mean = (f: (r: (typeof all)[number]) => number) => all.reduce((n, r) => n + f(r), 0) / runs;
    return [s, { won: mean((r) => Number(r.won)), time: mean((r) => (r.won ? r.time : r.time * 1.6)), lost: mean((r) => r.lost) }];
  })) as Record<Scene, { won: number; time: number; lost: number }>;
}
/** How good a form is against the swordsman in one scene: 1 is the same. */
export const against = (a: ReturnType<typeof measure>, b: ReturnType<typeof measure>, s: Scene) => Math.sqrt((b[s].time / a[s].time) * ((b[s].lost + 0.15) / (a[s].lost + 0.15)));

const overall = (m: ReturnType<typeof measure>, man: ReturnType<typeof measure>) => {
  // The long fights count double, since in the short ones a single blow decides.
  const heavy = (s: Scene) => (['abbot', 'copyist', 'court'].includes(s) ? 2 : 1);
  return Math.exp(scenes.reduce((n, s) => n + heavy(s) * Math.log(against(m, man, s)), 0) / scenes.reduce((n, s) => n + heavy(s), 0));
};

if (process.argv[1]?.endsWith('beasts.ts') && (mode === 'fight' || mode === 'tune')) {
  const runs = Number(process.argv[3] ?? 100);
  if (mode === 'tune') {
    const man = measure(HUMAN, runs * 3);
    for (const f of FORMS) {
      let [low, high] = [0.5, 2];
      for (let i = 0; i < 9; i++) {
        const mid = (low + high) / 2;
        if (overall(measure(kitOf(f.starter, f.id, mid), runs), man) < 1) low = mid;
        else high = mid;
      }
      BLOW[f.id] = Number(((low + high) / 2).toFixed(2));
    }
    console.log(`export const BLOW: Record<string, number> = { ${Object.entries(BLOW).map(([k, v]) => `${k}: ${v}`).join(', ')} };`);
  }
  for (const skill of Object.keys(SKILL) as (keyof typeof SKILL)[]) {
    const man = measure(HUMAN, runs * 3, skill);
    console.log(`\n${skill}. Swordsman: ${scenes.map((s) => `${s} ${man[s].time.toFixed(0)} s, won ${share(man[s].won, 1)}, wounds ${share(man[s].lost, 1)}`).join(' | ')}`);
    for (const f of FORMS) {
      const m = measure(kitOf(f.starter, f.id), runs, skill);
      const all = overall(m, man);
      const odd = scenes.filter((s) => Math.abs(Math.log(against(m, man, s))) > 0.28 || m[s].won < man[s].won - 0.15);
      if (skill === 'steady' || Math.abs(all - 1) > 0.12 || odd.length) console.log(`${f.starter.padEnd(7)}${f.stage} ${f.title.padEnd(24)} ${all.toFixed(2)}  ${scenes.map((s) => against(m, man, s).toFixed(2)).join(' ')}  ${odd.map((s) => `${s}${m[s].won < 0.95 ? ` won ${share(m[s].won, 1)}` : ''}`).join(', ')}`);
    }
  }
}
