/**
 * Measures the beasts: npx tsx tools/beasts.ts fight | coat | tune | ways
 * fight: every form against the strength of its grade. coat: marks against vessels. ways: how many roads lead through the forms.
 */
import { COAT, coat, type Mark, MARKS } from '../src/beasts/marks';
import { childrenOf, firstOf, FORMS, GATES, GRADES, STARTERS } from '../src/beasts/forms';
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

const share = (n: number, of: number) => `${Math.round((100 * n) / of)}%`;
const mode = process.argv[2] ?? 'ways';
if (process.argv[1]?.endsWith('beasts.ts') && mode === 'ways') {
  const ways = (id: string): number => { const k = childrenOf(id); return k.length ? k.reduce((n, c) => n + ways(c.id), 0) : 1; };
  for (const s of STARTERS) {
    const own = FORMS.filter((f) => f.starter === s);
    console.log(`${s}: ${own.length} forms, ${ways(firstOf(s).id)} ways through, ${GATES[s].map((t, i) => `tier ${t}: ${own.filter((f) => f.stage === i + 1).length}`).join(', ')}`);
  }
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
  let held: { foe: Foe; left: number } | null = null;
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
    if (held) {
      // One long press: his health runs out, and he cannot act. Bosses stay free and are held for 3 s at most.
      const { foe } = held;
      held.left -= DT;
      if (!foe.boss && foe.state !== 'kneel') Object.assign(foe, { state: 'rest', t: 0.4 });
      hit(foe, (kit.burst / kit.burstTime) * DT, 0);
      if (held.left <= 0 || foe.hp <= 0) {
        for (const o of alive.slice(0, 4)) if (o !== foe) hit(o, kit.burst * kit.spread, kit.burstPoise);
        held = null;
        busy = 0;
      } else busy = Math.max(busy, 0.3);
    }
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
      if (kit.hold) {
        held = { foe: target, left: target.boss ? 3 : kit.burstTime };
        busy = 0.45;
        continue;
      }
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
      if (overall(measure(kit, runs, 'novice'), novice) * overall(measure(kit, runs), steady) < GRADES[f.grade].whole ** 2) low = mid;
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
      const all = overall(m, man) / GRADES[f.grade].whole;
      each.push(all);
      single.push(...scenes.map((s) => against(m, man, s) / GRADES[f.grade].whole));
      const odd = scenes.filter((s) => m[s].won < man[s].won - 0.15);
      if (process.argv[4] === 'all' || Math.abs(all - 1) > 0.12 || odd.length) console.log(`${f.starter.padEnd(7)}${f.stage} ${f.id.padEnd(12)} ${all.toFixed(2)}  ${scenes.map((s) => against(m, man, s).toFixed(2)).join(' ')}  ${odd.map((s) => `${s} won ${share(m[s].won, 1)}`).join(', ')}`);
    }
    const span = (l: number[]) => { const o = [...l].sort((a, b) => a - b); return `${o[0].toFixed(2)} to ${o.at(-1)!.toFixed(2)}, nine in ten ${o[Math.floor(o.length * 0.05)].toFixed(2)} to ${o[Math.floor(o.length * 0.95)].toFixed(2)}`; };
    console.log(`  measured against its grade, over all scenes ${span(each)} | single scenes ${span(single)}`);
  }
}

/* ---- Coat against vessels ---- */

/** Techniques: three quarters of what they do hangs on breath, the rest comes from the great art. */
const mixed = (f: number) => 0.25 + 0.75 * f;
export function coatOf(shares: number[], level: number): More {
  const before = level >= (COAT.everyGradeFrom - 1) * 10 ? (level - (COAT.everyGradeFrom - 1) * 10) * 3 + (COAT.everyGradeFrom - 1) * 10 : level;
  const top = shares.flatMap((n, i) => Array<Mark>(n).fill(MARKS[i]));
  const c = coat([...Array<Mark>(Math.max(0, before - top.length)).fill('fang'), ...top]);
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
