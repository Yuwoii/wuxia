import { describe, expect, it } from 'vitest';
import { Bot, SKILLS } from '../src/sim/bot';
import { BUILDINGS, HERBS, LOTUSES, MESAS, PEAK, SHRINES, SPAWNS, STAIRS } from '../src/sim/level';
import { REALMS, TICK } from '../src/sim/tuning';
import { idleInput, type Input, type Save } from '../src/sim/types';
import { World } from '../src/sim/world';

const start = (s: Partial<Save> = {}) => new World(1, { version: 1, realm: 0, essence: 0, herbs: 3, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0, ...s });
const put = (w: World, x: number, z: number, from = 200) => {
  const p = w.player;
  Object.assign(p, { x, z, y: w.floor(x, z, from), vx: 0, vy: 0, vz: 0, grounded: true, state: 'move' });
  w.safe = { x, y: p.y, z };
};
const run = (w: World, seconds: number, input: (t: number) => Partial<Input>) => {
  for (let t = 0; t < seconds; t += TICK) w.step({ ...idleInput(), ...input(t) });
};
const only = (w: World, ...keep: World['enemies']) => (w.enemies = keep);

/** Runs and jumps at a target as hard as the realm allows, and returns the greatest height reached. */
function assault(realm: number, target: { x: number; z: number; r: number }) {
  const w = start({ realm });
  let best = -99;
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * 6.283;
    const x = target.x + Math.sin(a) * (target.r + 6);
    const z = target.z + Math.cos(a) * (target.r + 6);
    if (w.terrain.height(x, z) < 1) continue;
    put(w, x, z, w.terrain.height(x, z) + 0.1);
    for (let t = 0; t < 4; t += TICK) {
      only(w);
      w.step({ ...idleInput(), mx: -Math.sin(a), mz: -Math.cos(a), sprint: true, jump: Math.floor(t * 60) % 9 === 0, jumpHeld: true });
      if (w.player.grounded) best = Math.max(best, w.player.y);
    }
  }
  return best;
}

describe('places open in order', () => {
  it('keeps a mortal off the Stairs, and lets Cloud Step up', () => {
    expect(assault(0, STAIRS[0])).toBeLessThan(STAIRS[0].top - 1);
    expect(assault(1, STAIRS[0])).toBeGreaterThan(STAIRS[0].top - 0.5);
  });

  it('keeps a mortal off the rooftops', () => {
    const b = BUILDINGS[2];
    expect(assault(0, { x: b.x, z: b.z, r: 4 })).toBeLessThan(b.base + b.eave - 0.5);
  });

  it('gives back the shore to anyone who cannot run on water', () => {
    for (const [realm, dry] of [[1, true], [2, false]] as const) {
      const w = start({ realm });
      put(w, 60, 60);
      only(w);
      let furthest = 0;
      for (let t = 0; t < 9; t += TICK) {
        w.step({ ...idleInput(), mx: 0.92, mz: -0.39, sprint: true });
        if (w.player.grounded || w.player.onWater) furthest = Math.max(furthest, w.player.x);
      }
      if (dry) expect(furthest).toBeLessThan(SHRINES[2].x - 30);
      else expect(furthest).toBeGreaterThan(SHRINES[2].x - 14);
    }
  });

  it('flies only in the last realm', () => {
    for (const realm of [0, 1, 2, 3]) {
      const w = start({ realm });
      run(w, 0.2, () => ({ fly: true }));
      expect(w.player.state === 'fly' || w.events.length > 0 && realm === 3).toBe(realm === 3);
    }
    expect(PEAK.top).toBeGreaterThan(Math.max(...STAIRS.map((s) => s.top)) + 20);
  });
});

describe('fighting', () => {
  it('kills a bandit with cuts and grants its essence', () => {
    const w = start();
    put(w, -20, 121);
    const foe = w.spawn('bandit', w.player.x, w.player.z + 1.6);
    only(w, foe);
    run(w, 6, () => ({ attack: true }));
    expect(foe.hp).toBeLessThanOrEqual(0);
    expect(w.player.essence).toBeGreaterThan(0);
  });

  const blow = (input: (left: number) => Partial<Input>, heavy = false) => {
    const w = start();
    only(w);
    const p = w.player;
    const s = w.addStrike({ shape: 'circle', x: p.x + Math.sin(p.yaw), y: p.y, z: p.z + Math.cos(p.yaw), yaw: 0, size: 2, spread: 0, warn: 1, damage: 30, heavy, owner: 0, kind: 'blade' });
    p.safeTime = 0;
    for (let i = 0; i < 90; i++) w.step({ ...idleInput(), ...input(s.warn - s.t) });
    return REALMS[0].hp - w.player.hp;
  };
  it('hurts whoever stands in the mark', () => expect(blow(() => ({}))).toBe(30));
  it('misses a dodge at the right time', () => expect(blow((left) => ({ dodge: left < 0.15 && left > 0.1 }))).toBe(0));
  it('is thrown back by a late guard', () => expect(blow((left) => ({ guard: left < 0.1 }))).toBe(0));
  it('leaks through an early guard', () => {
    const lost = blow(() => ({ guard: true }));
    expect(lost).toBeGreaterThan(0);
    expect(lost).toBeLessThan(15);
  });
  it('breaks a held guard when heavy', () => expect(blow(() => ({ guard: true }), true)).toBe(30));
});

describe('the far bank', () => {
  /** Follows a path on foot, without a jump, and returns how close it came to the end. */
  const walk = (w: World, path: [number, number][]) => {
    const p = w.player;
    put(w, path[0][0], path[0][1]);
    for (const [x, z] of path.slice(1)) {
      for (let t = 0; t < 40 && Math.hypot(x - p.x, z - p.z) > 1.5; t += TICK) {
        const d = Math.hypot(x - p.x, z - p.z);
        w.step({ ...idleInput(), mx: (x - p.x) / d, mz: (z - p.z) / d, sprint: true });
      }
    }
    const [x, z] = path[path.length - 1];
    return Math.hypot(x - p.x, z - p.z);
  };

  it('can be walked from the landing to the tower and over both bridges by anyone', () => {
    const w = start({ region: 'farbank' });
    const [river, terraces, heights, south] = w.region.paths;
    for (const path of [river, terraces, heights, south]) expect(walk(w, path), `from ${path[0]}`).toBeLessThan(2);
    expect(walk(w, [[-64, -120], [-64, 21]])).toBeLessThan(2);
    expect(w.player.y).toBeGreaterThan(30);
    expect(walk(w, [[66, -92], [66, 18], [66, 29], [66, 56]])).toBeLessThan(2);
    expect(w.player.y).toBeGreaterThan(30);
  });

  it('keeps people, lamps and shrines on dry ground', () => {
    const w = start({ region: 'farbank' });
    for (const s of [...w.region.npcs, ...w.region.props, ...w.region.shrines]) expect(w.terrain.height(s.x, s.z), `${'kind' in s ? s.kind : s.id} at ${s.x}`).toBeGreaterThan(0.4);
  });

  it('lets a sword fly only under a lit beacon', () => {
    const w = start({ region: 'farbank', realm: 3 });
    const [b] = w.region.beacons!;
    put(w, b.x, b.z + 2.6, w.terrain.height(b.x, b.z + 2.6) + 0.2);
    w.step({ ...idleInput(), fly: true });
    expect(w.player.state).not.toBe('fly');
    w.step({ ...idleInput(), interact: true });
    expect(w.litBeacons.has(b.id)).toBe(true);
    run(w, 0.3, () => ({}));
    w.step({ ...idleInput(), fly: true });
    expect(w.player.state).toBe('fly');
    run(w, 12, () => ({ mx: -1, sprint: true, yaw: -Math.PI / 2, pitch: 0 }));
    expect(w.player.state).not.toBe('fly');
    expect(new World(1, w.toSave()).litBeacons.has(b.id)).toBe(true);
  });

  it('is reached by a ferry that runs once the peak is painted', () => {
    const w = start({ realm: 3, bossDown: true });
    const { ferry } = w.region;
    put(w, ferry.x, ferry.z);
    expect(w.nearby()?.kind).not.toBe('ferry');
    w.ferryRuns = true;
    w.step({ ...idleInput(), interact: true });
    run(w, 3, () => ({}));
    expect(w.region.id).toBe('farbank');
    put(w, w.region.ferry.x, w.region.ferry.z);
    w.step({ ...idleInput(), interact: true });
    run(w, 3, () => ({}));
    expect(w.region.id).toBe('valley');
  });

  it('is remembered in a save, and older saves open in the valley', () => {
    const w = start({ realm: 3 });
    expect(w.region.id).toBe('valley');
    w.travel('farbank');
    expect(new World(1, w.toSave()).region.id).toBe('farbank');
    w.travel('valley');
    expect(w.player.z).toBeCloseTo(192, 0);
  });
});

describe('scenery', () => {
  it('still has the rock that the waterfall runs from', () => {
    expect(MESAS.some((m) => Math.round(m.x) === 183 && Math.round(m.z) === 33)).toBe(true);
  });
});

describe('progress', () => {
  it('needs a full realm for the tribulation', () => {
    for (const essence of [REALMS[0].need - 1, REALMS[0].need]) {
      const w = start({ essence, shrine: 0 });
      only(w);
      run(w, 0.1, () => ({ interact: true }));
      expect(!!w.tribulation).toBe(essence === REALMS[0].need);
    }
  });

  it('survives a save', () => {
    const w = start({ realm: 2, essence: 33, shrine: 1 });
    w.takenLotuses.add(4);
    const again = new World(9, JSON.parse(JSON.stringify(w.toSave())));
    expect(again.toSave()).toEqual(w.toSave());
    expect(again.player.y).toBeCloseTo(SHRINES[1].top!, 0);
  });

  it('puts nothing inside rock or under water', () => {
    const w = start();
    for (const h of HERBS) expect(w.floor(h.x, h.z, 500), `herb ${h.id}`).toBeCloseTo(w.terrain.height(h.x, h.z), 3);
    for (const h of [...HERBS, ...LOTUSES.filter((l) => l.y === undefined)]) expect(w.terrain.height(h.x, h.z)).toBeGreaterThan(0.5);
    for (const s of SPAWNS) if (s.kind !== 'wraith') expect(w.terrain.height(s.x, s.z)).toBeGreaterThan(0.5);
    expect(MESAS.length).toBeGreaterThan(30);
  });

  it('can be finished by a bot from a new game', () => {
    const w = new World(1);
    const bot = new Bot(w, SKILLS.steady, 31);
    while (!w.bossDown && w.time < 1800) w.step(bot.think());
    expect(w.bossDown).toBe(true);
  }, 60000);
});
