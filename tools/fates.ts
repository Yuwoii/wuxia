/**
 * How much stronger do birth, way and house make a player? npx tsx tools/fates.ts [seeds] [part of a name]
 * A bot fights at tier 10 against a boss, and against three waves of three. For each build it finds how strong the foes
 * may be before the bot loses half of its fights. Plain is 1.00, and nothing should be above 1.25.
 * `npx tsx tools/fates.ts 40 demon` fights the heart demon with bots that miss more or less of what is coming.
 * `npx tsx tools/fates.ts 4 envy` plays the valley and counts the clouds.
 */
import { readHabits, startBout } from '../src/sim/bouts';
import { CHAPTERS } from '../src/sim/regions';
import { Bot, SKILLS } from '../src/sim/bot';
import { FATE, type Birth, type Fate } from '../src/sim/fate';
import { dist2, makeRng, yawTo } from '../src/sim/math';
import type { Path, SectId } from '../src/sim/sects';
import { ENEMIES, TICK } from '../src/sim/tuning';
import { type Enemy, idleInput } from '../src/sim/types';
import { World } from '../src/sim/world';

interface Build { name: string; birth?: Partial<Birth>; path?: Path; sect?: SectId; storm?: boolean; purity?: number }
type Scene = 'boss' | 'waves' | 'demon';
/** How long the last fight took, and the health that was left. */
const last = { time: 0, hp: 0 };
const RANK = 282;

function fight(b: Build, scene: Scene, k: number, seed: number, guard: number, notice = 0.93, early = false): boolean {
  const rank = early ? 75 : RANK;
  const w = new World(seed, { ...CHAPTERS[2], realm: early ? 2 : 7, shrine: 1, fallen: ['valley', 'farbank', 'inkstone'], rank, depth: rank / 3 - 1, vessels: Array(8).fill(early ? 2 : 11), herbs: 4 });
  const p = w.player;
  const f: Fate = w.fate;
  const a = w.region.arena!;
  const rng = makeRng(seed * 77 + 3);
  w.enemies = [];
  if (b.birth) f.be({ blood: 'plain', body: 'mortal', root: 'middling', ...b.birth });
  if (b.purity !== undefined) f.purity = b.purity;
  if (b.path) f.deeds = [b.path, b.path, b.path];
  f.sect = b.sect ?? null;
  w.measure();
  Object.assign(p, { x: a.x, z: a.z + 6, y: a.top, hp: w.realm.hp, qi: w.realm.qi, herbs: Math.min(f.herbsMost, scene === 'boss' ? 4 : 3), intent: 0 });
  // The foes are stronger by k, both in what they deal and in what they stand.
  const [hit, force] = [w.hitEnemy.bind(w), w.force.bind(w)];
  w.hitEnemy = (e, damage, ...rest) => hit(e, damage / k, ...rest);
  w.force = (e, damage) => force(e, damage) * k;
  let waves = scene === 'waves' ? 3 : 0;
  // Nobody begs here, or a wave would end early.
  const next = () => {
    waves--;
    for (let i = -1; i <= 1; i++) Object.assign(w.spawn(['draft', 'draft', 'sealer'][i + 1] as 'draft', a.x + i * 4, a.z - 4, a.top + 1), { alert: true, rank: RANK, rest: 0.9 + i * 0.4 });
  };
  if (scene === 'waves') {
    Object.assign(w, { rematch: false });
    next();
  }
  if (b.storm) {
    f.cloud = true;
    f.callStorm();
  }
  if (scene === 'demon') {
    f.habits = ['left', 'left', 'left', 'right', 'deflect', 'deflect', 'left', 'left'];
    startBout(w, p, { kind: 'demon', rule: { rule: 'win', need: 1, seconds: Infinity, foes: ['demon'] }, readings: readHabits(f.habits, 1) });
  }
  let judged = 0;
  let plan = '';
  const think = () => {
    const i = idleInput();
    const foes = w.enemies.filter((e) => e.state !== 'dead' && e.state !== 'yield').sort((m, n) => dist2(m.x, m.z, p.x, p.z) - dist2(n.x, n.z, p.x, p.z));
    const foe: Enemy | undefined = foes[0];
    if (!foe || w.freeze > 0) return i;
    const d = dist2(p.x, p.z, foe.x, foe.z);
    const yaw = yawTo(p.x, p.z, foe.x, foe.z);
    const danger = w.threat(p.x, p.y, p.z, 0.55);
    const shot = w.shots.find((s) => !s.friendly && dist2(s.x, s.z, p.x, p.z) < 6);
    const id = danger?.id ?? shot?.id ?? 0;
    if (id) {
      if (id !== judged) {
        judged = id;
        plan = rng() > notice ? '' : rng() < guard && !danger?.heavy ? 'guard' : 'dodge';
      }
      const left = danger ? (danger.warn - danger.t) / w.pace : dist2(shot!.x, shot!.z, p.x, p.z) / 25 / w.pace;
      if (plan === 'guard') {
        i.guard = left < (b.path === 'crooked' ? 0.12 : 0.15) + rng() * 0.03;
        i.yaw = yaw;
        if (i.guard || p.state === 'guard' || left < 0.5) return i;
      } else if (plan === 'dodge' && left < 0.45 && p.state !== 'flash') {
        let best = -99;
        for (let q = 0; q < 12; q++) {
          const y = (q / 12) * 6.283;
          const [x, z] = [p.x + Math.sin(y) * 4.5, p.z + Math.cos(y) * 4.5];
          const score = (w.threat(x, p.y, z, 1.4) ? 0 : 10) - Math.max(0, dist2(x, z, a.x, a.z) - (w.boss?.floor ?? a.r) + 3) * 3 + rng();
          if (score > best) [best, i.mx, i.mz] = [score, Math.sin(y), Math.cos(y)];
        }
        i.dodge = left < 0.18;
        if (left < 0.22) return i;
      }
    }
    [i.mx, i.mz, i.yaw] = [Math.sin(yaw) * 0.2, Math.cos(yaw) * 0.2, yaw];
    if (p.flash > 0 && !danger) return { ...i, attack: true };
    if (p.hp < w.realm.hp * 0.45 && p.herbs > 0 && !danger && (d > 5 || foe.state === 'recover' || foe.state === 'stagger' || w.slow > 0)) return { ...i, heal: true };
    if (p.intent >= 100 && d < 12 && !danger) i.art = true;
    if ((p.state === 'move' || (p.state === 'attack' && p.done)) && d < 18) {
      const full = f.cold >= 80 || f.notes >= 4;
      if (p.qi >= w.techniqueCost(3)) i.technique = 3;
      else if (full && p.qi >= w.techniqueCost(1)) i.technique = 1;
    }
    if (d > 2.5 + ENEMIES[foe.kind].radius) [i.mx, i.mz, i.sprint] = [Math.sin(yaw), Math.cos(yaw), d > 5];
    // Someone about to freeze waits for the qi of a technique, or for a blow to throw back.
    else if (f.cold < 93) i.attack = foe.state !== 'windup' || foe.t < foe.windup * 0.5 || !danger;
    return i;
  };
  for (let t = 0; t < 240; t += TICK) {
    w.step(think());
    Object.assign(last, { time: t, hp: p.hp / w.realm.hp });
    if (scene === 'demon') {
      if (w.bout && w.bout.foes[0].state !== 'yield') continue;
      return !!w.bout;
    }
    if (w.events.some((e) => e.type === 'died')) return false;
    if (scene === 'boss' ? w.events.some((e) => e.type === 'bossDown') : !w.enemies.some((e) => e.state !== 'dead')) {
      if (!waves) return true;
      next();
    }
  }
  return false;
}

const seeds = Number(process.argv[2] ?? 12);
/** The strength of foes that is beaten half the time, for the habit that suits the build best: the wins over a ladder of strengths, added up. */
function edge(b: Build, scene: Scene) {
  const [from, step, rungs] = [Math.log(1.6), 0.17, 13];
  return Math.max(...[0.15, 0.7].map((guard) => {
    let won = 0;
    for (let q = 0; q < rungs; q++) for (let s = 1; s <= seeds; s++) if (fight(b, scene, Math.exp(from + q * step), s * 13 + q, guard)) won++;
    return Math.exp(from + (won / seeds - 0.5) * step);
  }));
}

const BUILDS: Build[] = [
  { name: 'yin', birth: { blood: 'yin' } }, { name: 'chime', birth: { blood: 'chime' } },
  { name: 'jade', birth: { body: 'jade' }, purity: 90 }, { name: 'flawless', birth: { body: 'flawless' } },
  { name: 'right', path: 'right' }, { name: 'crooked', path: 'crooked' }, { name: 'dark', path: 'dark' },
  { name: 'yong', sect: 'yong' }, { name: 'sleeves', sect: 'sleeves' }, { name: 'borrowed', sect: 'borrowed' }, { name: 'beggars', sect: 'beggars' },
  { name: 'storm', birth: {}, storm: true },
  { name: 'all yin-flawless-dark-borrowed', birth: { blood: 'yin', body: 'flawless' }, path: 'dark', sect: 'borrowed' },
  { name: 'all yin-jade-right-yong', birth: { blood: 'yin', body: 'jade' }, path: 'right', sect: 'yong', purity: 90 },
  { name: 'all chime-jade-right-yong', birth: { blood: 'chime', body: 'jade' }, path: 'right', sect: 'yong', purity: 90 },
  { name: 'all chime-flawless-right-sleeves', birth: { blood: 'chime', body: 'flawless' }, path: 'right', sect: 'sleeves' },
  { name: 'all chime-flawless-dark-borrowed', birth: { blood: 'chime', body: 'flawless' }, path: 'dark', sect: 'borrowed' },
];
const mode = process.argv[3];
if (mode === 'demon') {
  for (const early of [true, false]) for (const notice of [0.3, 0.6, 0.93]) {
    let [won, time, hp] = [0, 0, 0];
    for (let q = 1; q <= seeds; q++) {
      if (fight({ name: 'plain' }, 'demon', 1, q * 7, 0.4, notice, early)) [won, hp] = [won + 1, hp + last.hp];
      time += last.time;
    }
    console.log(`tier ${early ? 3 : 10}, sees ${notice * 100}% of what comes: wins ${Math.round((won / seeds) * 100)}%, ${(time / seeds).toFixed(0)}s, ${Math.round((hp / Math.max(1, won)) * 100)}% health left`);
  }
} else if (mode === 'envy') {
  // Heaven looks at everybody at once here, since the valley is over before it would.
  FATE.envied = 0;
  for (const [skill, body] of [['novice', 'mortal'], ['steady', 'mortal'], ['master', 'mortal'], ['steady', 'jade'], ['steady', 'flawless'], ['master', 'flawless']] as const) {
    const counts = { cloud: 0, breaks: 0, minutes: 0, deaths: 0 };
    for (let q = 1; q <= seeds; q++) {
      const w = new World(q);
      const bot = new Bot(w, SKILLS[skill], q * 31);
      w.fate.be({ blood: 'plain', body, root: 'middling' });
      while (w.time < 1500 && !w.bossDown) {
        w.step(bot.think());
        for (const e of w.events) {
          if (e.type === 'died') counts.deaths++;
          if (e.type === 'envy' && (e.what === 'cloud' || e.what === 'breaks')) counts[e.what]++;
        }
        // A cloud that hangs for two minutes is called down, as a player would.
        if (w.fate.cloudFor > 120 && w.fate.cloud) w.fate.callStorm();
      }
      counts.minutes += w.time / 60;
    }
    console.log(`${skill} ${body}: a cloud every ${(counts.minutes / counts.cloud).toFixed(1)} min, ${counts.breaks} of ${counts.cloud} broke by themselves, ${counts.deaths} deaths in ${counts.minutes.toFixed(0)} min`);
  }
} else {
  const plain = { boss: edge({ name: 'plain' }, 'boss'), waves: edge({ name: 'plain' }, 'waves') };
  console.log('plain'.padEnd(36), 'beats', plain.boss.toFixed(2), plain.waves.toFixed(2));
  for (const b of BUILDS) if (!mode || new RegExp(mode).test(b.name)) console.log(b.name.padEnd(36), 'boss', (edge(b, 'boss') / plain.boss).toFixed(2), ' waves', (edge(b, 'waves') / plain.waves).toFixed(2));
}
