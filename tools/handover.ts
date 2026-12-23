/**
 * Records what a rebuild in another engine is checked against: tsx tools/handover.ts
 * Every run plays on a flat floor with nothing on it. The runs land in docs/runs. The numbers behind them are in docs/data (npm run export).
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import * as tuning from '../src/sim/tuning';
import { idleInput, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

const OUT = 'docs/runs';
/** The height of the floor. Above the water, which lies at 0. */
const FLOOR = 10;
const round = (n: number) => Math.round(n * 1e4) / 1e4;

/** An empty floor without end, with the hero at its middle, looking along +z. */
export function floor(realm = 0, seed = 1) {
  const w = new World(seed, { version: 1, realm, essence: 0, herbs: 3, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0 });
  const none = { solids: [], grove: { stems: [], push() {}, around: () => [] }, terrain: { height: () => FLOOR, slope: () => [0, 0] }, region: w.land.region, pathDistance: () => 99 };
  Object.defineProperty(w, 'land', { value: none });
  Object.defineProperty(w, 'grove', { value: none.grove });
  Object.defineProperty(w, 'terrain', { value: none.terrain });
  w.enemies = [];
  Object.assign(w.player, { x: 0, y: FLOOR, z: 0, yaw: 0, vx: 0, vz: 0, vy: 0, grounded: true, safeTime: 0, swift: 0 });
  return w;
}

interface Run {
  name: string;
  about: string;
  seconds: number;
  realm?: number;
  /** Puts a foe this far ahead. It has noticed the hero already. */
  bandit?: { z: number; hp?: number };
  input(t: number, w: World): Partial<Input>;
}

const ahead = { mz: 1, sprint: true };
/** True in the one tick that begins at this time. */
const at = (t: number, when: number) => Math.abs(t - when) < tuning.TICK / 2;
const every = (t: number, from: number, gap: number, n: number) => Array.from({ length: n }, (_, i) => from + i * gap).some((when) => at(t, when));
/** Presses guard so many seconds before the bandit's blow lands, and holds it. */
const guardBefore = (lead: number) => (_t: number, w: World): Partial<Input> => {
  const s = w.strikes[0];
  const up = w.player.state === 'guard' ? w.player.t < 0.6 : !!s && s.warn - s.t <= lead + 1e-6;
  return { guard: up };
};

const RUNS: Run[] = [
  { name: 'run-and-stop', about: 'Runs ahead for 1 s, lets go, walks for 1 s, lets go.', seconds: 3, input: (t) => (t < 1 ? ahead : t >= 1.5 && t < 2.5 ? { mz: 1 } : {}) },
  { name: 'turn', about: 'Runs ahead for 0.8 s, then to the right, then straight back.', seconds: 2.4, input: (t) => (t < 0.8 ? ahead : t < 1.6 ? { mx: 1, sprint: true } : { mz: -1, sprint: true }) },
  { name: 'swift-step', about: 'Runs, gathers the swift step from 0.5 s to 2 s, and strikes out of it.', seconds: 3, input: (t) => (t < 2 ? { ...ahead, swift: t >= 0.5, attack: at(t, 1.9) } : {}) },
  { name: 'jump-tapped', about: 'Realm 0. Jumps from a run and lets go of the button at once.', seconds: 1.5, input: (t) => ({ ...ahead, jump: at(t, 0.5) }) },
  { name: 'jump-held', about: 'Realm 0. The same with the button held.', seconds: 1.5, input: (t) => ({ ...ahead, jump: at(t, 0.5), jumpHeld: t >= 0.49 }) },
  { name: 'leap-twice', about: 'Realm 1. A leap, and a second one from the air.', seconds: 3, realm: 1, input: (t) => ({ ...ahead, jump: at(t, 0.5) || at(t, 1), jumpHeld: t >= 0.49 }) },
  { name: 'dodge', about: 'Dodges ahead from a stand, and presses again at 0.5 s, which is too early, and at 0.9 s.', seconds: 1.8, input: (t) => ({ mz: 1, dodge: at(t, 0.1) || at(t, 0.5) || at(t, 0.9) }) },
  { name: 'five-forms', about: 'All five forms on empty air. Strike is pressed every 0.1 s.', seconds: 3.6, input: (t) => ({ attack: every(t, 0.1, 0.1, 27) }) },
  { name: 'one-form', about: 'A single press of Strike.', seconds: 1, input: (t) => ({ attack: at(t, 0.1) }) },
  { name: 'cut-into-dodge', about: 'A cut that has landed gives way to a dodge at once. One that has not does not.', seconds: 1.4, input: (t) => ({ attack: at(t, 0.1), dodge: at(t, 0.15) || at(t, 0.3) }) },
  { name: 'forms-on-bandit', about: 'All five forms on a bandit with 400 health.', seconds: 3.2, bandit: { z: 2, hp: 400 }, input: (t) => ({ attack: every(t, 0.1, 0.1, 25) }) },
  { name: 'bandit-alone', about: 'A bandit comes from 9 m away and fights someone who does nothing.', seconds: 12, bandit: { z: 9 }, input: () => ({}) },
  { name: 'deflect', about: 'Guard goes up 0.1 s before each blow of the bandit.', seconds: 9, bandit: { z: 2, hp: 400 }, input: guardBefore(0.1) },
  { name: 'block', about: 'Guard goes up 0.4 s before each blow, so it only blocks.', seconds: 9, bandit: { z: 2, hp: 400 }, input: guardBefore(0.4) },
  {
    name: 'ink-shadow', about: 'Dodges to the side 0.1 s before the blow, and strikes: the world slows, and the strike flashes to the bandit.', seconds: 5, bandit: { z: 2, hp: 400 },
    input: (_t, w) => {
      const s = w.strikes[0];
      const dodge = !!s && s.warn - s.t <= 0.1 && w.player.state === 'move';
      return { mx: dodge ? 1 : 0, dodge, attack: w.player.flash > 0 && w.player.t > 0.3 };
    },
  },
  { name: 'last-stroke', about: 'Deflects until the bandit loses balance, then strikes: the Last Stroke.', seconds: 9, bandit: { z: 2, hp: 400 }, input: (t, w) => ({ ...guardBefore(0.1)(t, w), attack: w.enemies[0]?.state === 'stagger' && w.player.state !== 'guard' }) },
];

const COLUMNS = ['tick', 'time', 'state', 't', 'x', 'y', 'z', 'yaw', 'vx', 'vy', 'vz', 'hp', 'qi', 'combo', 'swift', 'frozen', 'slow'];
const FOE = ['foe', 'foeT', 'attack', 'foeX', 'foeZ', 'foeYaw', 'foeHp', 'foePoise'];

function record(run: Run) {
  const w = floor(run.realm);
  if (run.bandit) {
    const e = w.spawn('bandit', 0, run.bandit.z);
    Object.assign(e, { alert: true, yaw: Math.PI, rank: w.player.rank, tier: 0, hp: run.bandit.hp ?? e.hp, maxHp: run.bandit.hp ?? e.maxHp });
  }
  const inputs: Record<string, unknown>[] = [];
  const rows = [[...COLUMNS, ...(run.bandit ? FOE : []), 'events'].join(',')];
  let last = '';
  for (let k = 0; k < Math.round(run.seconds / tuning.TICK); k++) {
    const given = run.input(k * tuning.TICK, w);
    const now = JSON.stringify(given);
    if (now !== last) inputs.push({ tick: k, ...given });
    last = now;
    const { yaw } = w.player;
    w.step({ ...idleInput(), yaw, ...given });
    const p = w.player;
    const e = w.enemies[0];
    const events = w.events.map((o) => (o.type === 'hit' ? `hit:${o.damage}${o.killed ? ':killed' : ''}` : o.type === 'hurt' ? `hurt:${round(o.damage)}` : o.type === 'windup' ? `windup:${o.name}` : o.type === 'swing' ? `swing:${o.combo}` : o.type)).join(' ');
    rows.push([
      k, w.time, p.state, p.t, p.x, p.y - FLOOR, p.z, p.yaw, p.vx, p.vy, p.vz, p.hp, p.qi, p.combo, p.swift, w.freeze > 0 ? 1 : 0, w.pace,
      ...(run.bandit ? (e ? [e.state, e.t, e.attack?.name ?? '', e.x, e.z, e.yaw, e.hp, e.poise] : FOE.map(() => '')) : []), events,
    ].map((v) => (typeof v === 'number' ? round(v) : v)).join(','));
  }
  writeFileSync(`${OUT}/${run.name}.csv`, `${rows.join('\n')}\n`);
  return { name: run.name, about: run.about, realm: run.realm ?? 0, seconds: run.seconds, bandit: run.bandit ?? null, inputs };
}

/** What a bandit's slash does to a guard that goes up so long before it. */
function moments() {
  const out: Record<string, string> = {};
  for (let ticks = 1; ticks <= 24; ticks++) {
    const w = floor();
    const e = w.spawn('bandit', 0, 2);
    Object.assign(e, { alert: true, yaw: Math.PI, rank: w.player.rank, tier: 0 });
    let result = '';
    for (let k = 0; k < 600 && !result; k++) {
      const s = w.strikes[0];
      const left = s ? Math.round((s.warn - s.t) / tuning.TICK) : 99;
      w.step({ ...idleInput(), guard: w.player.state === 'guard' || left <= ticks });
      result = w.events.map((o) => o.type).find((o) => ['deflect', 'block', 'hurt'].includes(o)) ?? '';
    }
    out[ticks] = result;
  }
  return out;
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const index = RUNS.map(record);
writeFileSync(`${OUT}/runs.json`, `${JSON.stringify({ tick: tuning.TICK, seed: 1, guardTicksBeforeBlow: moments(), runs: index }, null, 1)}\n`);
console.log(`${index.length} runs`);
