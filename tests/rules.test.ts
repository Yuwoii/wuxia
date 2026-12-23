import { describe, expect, it } from 'vitest';
import { Bot, SKILLS } from '../src/sim/bot';
import { GorgeBot } from '../src/sim/gorgebot';
import { InkBot } from '../src/sim/inkbot';
import { BUILDINGS, HERBS, LOTUSES, MESAS, PEAK, SHRINES, SPAWNS, STAIRS } from '../src/sim/level';
import { CHAPTERS } from '../src/sim/regions';
import { objective } from '../src/sim/story';
import { need } from '../src/sim/cultivation';
import { GLOW, RANKING, REALMS, TICK } from '../src/sim/tuning';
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
/** Jumps like someone who makes the most of every wall: up it to the end, a kick away, and back. */
const climbing = (w: World) => {
  const p = w.player;
  return { sprint: true, swift: true, jumpHeld: true, dodge: false, jump: p.grounded || (p.state === 'wall' ? p.t > 0.4 : p.jumps < 2 && p.vy < 1) };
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
      w.step({ ...idleInput(), mx: -Math.sin(a), mz: -Math.cos(a), sprint: true, swift: true, jump: Math.floor(t * 60) % 9 === 0, jumpHeld: true });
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
  it('kills a bandit with cuts and learns from it', () => {
    const w = start();
    put(w, -20, 121);
    const foe = w.spawn('bandit', w.player.x, w.player.z + 1.6);
    only(w, foe);
    run(w, 6, () => ({ attack: true }));
    expect(foe.hp).toBeLessThanOrEqual(0);
    expect(w.player.insight + w.player.rank).toBeGreaterThan(0);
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

/** Follows a path on foot, without a jump, and returns how close it came to the end. */
const walk = (w: World, path: [number, number][]) => {
  const p = w.player;
  put(w, path[0][0], path[0][1]);
  for (const [x, z] of path.slice(1)) {
    for (let t = 0; t < 40 && Math.hypot(x - p.x, z - p.z) > 1.5; t += TICK) {
      const d = Math.hypot(x - p.x, z - p.z);
      only(w);
      w.step({ ...idleInput(), mx: (x - p.x) / d, mz: (z - p.z) / d, sprint: true });
    }
  }
  const [x, z] = path[path.length - 1];
  return Math.hypot(x - p.x, z - p.z);
};

describe('the far bank', () => {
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
    for (const s of [...w.region.npcs, ...w.region.props, ...w.region.shrines, ...w.region.herbs]) expect(w.floor(s.x, s.z, 90), `${'kind' in s ? s.kind : s.id} at ${s.x}`).toBeGreaterThan(0.4);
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
    run(w, 12, () => ({ mx: -1, sprint: true, swift: true, yaw: -Math.PI / 2, pitch: 0 }));
    expect(w.player.state).not.toBe('fly');
    expect(new World(1, w.toSave()).litBeacons.has(b.id)).toBe(true);
  });

  it('is reached by a ferry that runs once the peak is painted', () => {
    const w = start({ realm: 3 });
    const { ferry } = w.region;
    put(w, ferry.x, ferry.z);
    expect(w.nearby()?.kind).not.toBe('ferry');
    w.bossDown = true;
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

describe('the Inkstone', () => {
  const w = start({ region: 'inkstone', realm: 1 });

  it('can be walked from the landing to the shoulder, to the lake, and along the terrace', () => {
    for (const path of w.region.paths) expect(walk(w, path), `from ${path[0]}`).toBeLessThan(2);
  });

  it('stands everything on dry ground', () => {
    for (const s of [...w.region.npcs, ...w.region.props, ...w.region.shrines, ...w.region.herbs]) expect(w.floor(s.x, s.z, 90), `${'kind' in s ? s.kind : s.id} at ${s.x}`).toBeGreaterThan(0.4);
  });

  /** From the shoulder over the crack. Returns true with footing on the terrace. */
  const cross = (w: World, x: number, z: number, input: (t: number) => Partial<Input>) => {
    const p = w.player;
    put(w, x, z);
    expect(p.y).toBeGreaterThan(30);
    let over = false;
    let fell = false;
    run(w, 9, (t) => {
      only(w);
      fell ||= p.y < 5;
      over ||= !fell && p.grounded && p.x * 0.67 + (p.z + 10) * 0.74 < 0;
      return { mx: -0.67, mz: -0.74, yaw: Math.atan2(-0.67, -0.74), ...input(t) };
    });
    return over;
  };
  const edges: [number, number][] = [[186, -86], [150, -100], [130, -92], [176, -112]];

  it('has a crack too wide for legs, wings or bridges', () => {
    for (const realm of [1, 5]) for (const [x, z] of edges) {
      const w = start({ region: 'inkstone', realm });
      const tick = (t: number, n: number, k = 0) => Math.floor(t * 60) % n === k;
      expect(cross(w, x, z, (t) => ({ sprint: true, swift: true, jump: tick(t, 14), jumpHeld: true })), `leap ${x}`).toBe(false);
      expect(cross(w, x, z, () => climbing(w)), `walls ${x}`).toBe(false);
      expect(cross(w, x, z, (t) => ({ sprint: true, swift: true, jump: tick(t, 14), jumpHeld: true, dodge: tick(t, 30, 9), fly: tick(t, 25), paint: tick(t, 31), echo: tick(t, 37) })), `all ${x}`).toBe(false);
    }
  });

  it('lets Wild Goose ride down from the shoulder and leap it', () => {
    const w = start({ region: 'inkstone', realm: 6 });
    let top = 0;
    let gone = false;
    const over = cross(w, 186, -86, (t) => {
      const p = w.player;
      top = Math.max(top, Math.hypot(p.vx, p.vz));
      // Leap at the lip.
      const lip = !gone && p.state === 'ride' && p.x * 0.67 + (p.z + 10) * 0.74 < 24;
      gone ||= lip;
      return { fly: t < TICK / 2, jump: lip };
    });
    expect(top).toBeGreaterThan(18);
    expect(over).toBe(true);
  });

  it('rides faster downhill than on the flat, and never gains height by it', () => {
    const w = start({ region: 'inkstone', realm: 6 });
    const p = w.player;
    const ride = (x: number, z: number, mx: number, mz: number) => {
      put(w, x, z);
      let best = 0;
      run(w, 5, (t) => {
        best = Math.max(best, Math.hypot(p.vx, p.vz));
        return { mx, mz, fly: t < TICK / 2 };
      });
      return best;
    };
    expect(ride(0, 190, -0.4, -0.9)).toBeLessThan(20);
    expect(ride(184, 20, -1, -0.1)).toBeGreaterThan(30);
    ride(60, 100, 0.8, -0.2);
    expect(p.y).toBeLessThan(45);
  });

  it('freezes the brush, except along a sketched line from First Line on', () => {
    for (const realm of [5, 6, 7]) {
      const w = start({ region: 'inkstone', realm });
      const s = w.region.sketch![0];
      put(w, s.ax, s.az);
      const yaw = Math.atan2(s.bx - s.ax, s.bz - s.az);
      run(w, 0.1, (t) => ({ yaw, paint: t < TICK / 2 }));
      expect(w.painted.length, `realm ${realm}`).toBe(realm === 7 ? 1 : 0);
    }
  });

  it('can be climbed to the top of the stick along the sketch', () => {
    const w = start({ region: 'inkstone', realm: 7 });
    const p = w.player;
    const lines = w.region.sketch!;
    put(w, lines[0].ax, lines[0].az);
    for (const s of lines) {
      const yaw = Math.atan2(s.bx - s.ax, s.bz - s.az);
      let inked: boolean = false;
      for (let t = 0; t < 14 && Math.hypot(p.x - s.bx, p.z - s.bz) > 1; t += TICK) {
        const [x, z] = inked && w.drawn(w.painted.at(-1)!) > 0.3 ? [s.bx, s.bz] : [s.ax, s.az];
        const d = Math.hypot(x - p.x, z - p.z);
        const paint: boolean = !inked && d < 1;
        inked ||= paint;
        w.step({ ...idleInput(), yaw, mx: (x - p.x) / Math.max(1, d), mz: (z - p.z) / Math.max(1, d), sprint: true, swift: true, paint });
      }
      expect(p.y, `to ${s.bx.toFixed(0)},${s.bz.toFixed(0)}`).toBeCloseTo(s.by, 0);
    }
    expect(p.y).toBeCloseTo(84, 0);
  });
});

describe('the end of the Inkstone', () => {
  it('is reached by an ice boat that waits in the gorge once the tower is lit', () => {
    const w = start({ region: 'farbank', realm: 5, bossDown: true, beacons: [0, 1, 2, 3, 4] });
    const { onward } = w.region;
    put(w, onward!.x, onward!.z);
    expect(w.nearby()?.kind).not.toBe('ferry');
    w.fallen.add('farbank');
    expect(objective(w)?.text).toContain('Inkstone');
    w.step({ ...idleInput(), interact: true });
    run(w, 3, () => ({}));
    expect(w.region.id).toBe('inkstone');
    expect(w.canBreakThrough).toBe(false);
    put(w, w.region.ferry.x, w.region.ferry.z);
    w.step({ ...idleInput(), interact: true });
    run(w, 3, () => ({}));
    expect(w.region.id).toBe('farbank');
    // The way home stays where it was.
    put(w, w.region.ferry.x, w.region.ferry.z);
    expect(w.nearby()).toEqual({ kind: 'ferry', to: 'valley' });
  });

  it('keeps the inked way up after a lost fight', () => {
    const w = start({ region: 'inkstone', realm: 7, shrine: 1 });
    const p = w.player;
    w.placeAtShrine();
    expect(w.painted.length).toBe(0);
    [p.x, p.y, p.z] = [0, 84, -10];
    run(w, 0.1, () => ({}));
    expect(w.boss).toBeTruthy();
    w.placeAtShrine();
    run(w, 60, () => ({}));
    for (const s of w.region.sketch!) expect(w.floor((s.ax + s.bx) / 2, (s.az + s.bz) / 2, 90)).toBeCloseTo((s.ay + s.by) / 2, 0);
    w.travel('valley');
    expect(w.painted.length).toBe(0);
  });

  it('can be beaten by bots, from the landing to the end', () => {
    for (const skill of [SKILLS.steady, SKILLS.novice]) {
      const w = start({ region: 'inkstone', realm: 5, bossDown: true });
      const bot = new InkBot(w, skill, 31);
      while (!w.fallen.has('inkstone') && w.time < 1500) w.step(bot.think());
      expect(w.fallen.has('inkstone')).toBe(true);
    }
  }, 60000);
});

describe('a start at a later region', () => {
  it('has the realm that the way there gives, and something to do', () => {
    for (const c of CHAPTERS) {
      const w = new World(1, c);
      expect(w.region.id).toBe(c.region);
      expect(w.player.realm).toBe(REALMS.length > c.realm ? c.realm : -1);
      expect(w.fallen.has(w.region.id)).toBe(false);
      expect(objective(w)).toBeTruthy();
      expect(w.canBreakThrough).toBe(false);
    }
  });
});

describe('the two powers of the gorge', () => {
  /** Without enemies, to test the way alone. */
  const gorge = (realm: number, beacons: number[] = []) => {
    const w = start({ region: 'farbank', realm, beacons, bossDown: true, fallen: ['valley', 'farbank'] });
    w.region.spawns.forEach(() => w.enemies.pop());
    w.spawn = () => ({}) as World['enemies'][number];
    return w;
  };
  const look = (w: World, to: { x: number; y: number; z: number }) => {
    const p = w.player;
    return { yaw: Math.atan2(to.x - p.x, to.z - p.z), pitch: Math.atan2(to.y - p.y - 1.4, Math.hypot(to.x - p.x, to.z - p.z)) };
  };
  const rock = (w: World, x: number, z: number) => w.region.mesas.find((m) => Math.hypot(m.x - x, m.z - z) < 1)!;
  const [quay, terrace, height, bell, tower] = [0, 1, 2, 3, 4];

  it('steps through the air to a lamp only from Echo Step on', () => {
    for (const realm of [3, 4]) {
      const w = gorge(realm);
      const lamp = w.region.lamps![0];
      put(w, lamp.x + 4, lamp.z - 24, w.terrain.height(lamp.x + 4, lamp.z - 24) + 0.2);
      w.step({ ...idleInput(), ...look(w, lamp), echo: true });
      run(w, 0.5, () => ({}));
      const off = Math.hypot(lamp.x - w.player.x, lamp.z - w.player.z);
      if (realm === 4) expect(off).toBeLessThan(5);
      else expect(off).toBeGreaterThan(20);
    }
  });

  it('finds no lamp behind the eyes, too far off or behind rock', () => {
    const w = gorge(4);
    const lamp = w.region.lamps![0];
    put(w, lamp.x + 4, lamp.z - 24, w.terrain.height(lamp.x + 4, lamp.z - 24) + 0.2);
    const eyes = look(w, lamp);
    expect(w.echoTarget(eyes.yaw, eyes.pitch)).toMatchObject({ x: lamp.x, z: lamp.z });
    expect(w.echoTarget(eyes.yaw + Math.PI, eyes.pitch)?.x).not.toBe(lamp.x);
    w.player.z -= 60;
    expect(w.echoTarget(eyes.yaw, eyes.pitch)?.x).not.toBe(lamp.x);
    // From the foot of its own rock the lamp is out of sight.
    const m = rock(w, 38, 150);
    const high = w.region.lamps!.find((l) => Math.hypot(l.x - m.x, l.z - m.z) < m.r)!;
    Object.assign(w.player, { x: m.x * 2 - high.x + (m.x - high.x), y: high.y - 30, z: m.z * 2 - high.z + (m.z - high.z) });
    const up = look(w, high);
    expect(w.echoTarget(up.yaw, up.pitch)?.x).not.toBe(high.x);
  });

  it('paints a bridge that carries for a few seconds, from Open Hand on', () => {
    for (const realm of [4, 5]) {
      const w = gorge(realm);
      const at = w.region.mesas.find((x) => x.top === 33)!;
      put(w, at.x + at.r - 1, at.z, at.top + 0.2);
      const qi = w.player.qi;
      w.step({ ...idleInput(), yaw: Math.PI / 2, pitch: -0.2, paint: true });
      run(w, 1.2, () => ({ mx: 1, sprint: true }));
      if (realm === 5) {
        expect(w.player.y).toBeGreaterThan(31);
        expect(w.player.x).toBeGreaterThan(at.x + at.r + 5);
        expect(w.player.qi).toBeLessThan(qi - 10);
      }
      let lowest = 99;
      run(w, 10, () => ((lowest = Math.min(lowest, w.player.y)), {}));
      expect(w.painted.length).toBe(0);
      expect(lowest).toBeLessThan(20);
    }
  });

  it('brings a painted bridge down on the rock it is aimed at', () => {
    const w = gorge(5);
    const [a, b] = w.region.piers!;
    const yaw = Math.atan2(b.x - a.x, b.z - a.z);
    put(w, a.x, a.z, a.top + 0.2);
    w.step({ ...idleInput(), yaw: yaw + 0.2, pitch: -0.4, paint: true });
    run(w, 5, () => {
      const d = Math.hypot(b.x - w.player.x, b.z - w.player.z);
      return d < 2 ? {} : { mx: (b.x - w.player.x) / d, mz: (b.z - w.player.z) / d };
    });
    expect(w.player.y).toBeCloseTo(b.top, 1);
  });

  it('breaks through at the Lantern Shrine under three beacons, and at the Bell Shrine under four', () => {
    for (const [realm, shrine, need] of [[3, 0, 3], [4, 1, 4]] as const) {
      for (const lit of [need - 1, need]) {
        const w = start({ region: 'farbank', realm, shrine, beacons: [0, 1, 2, 3, 4].slice(0, lit) });
        w.step({ ...idleInput(), interact: true });
        expect(!!w.tribulation, `realm ${realm} with ${lit} lit`).toBe(lit === need);
        if (!w.tribulation) continue;
        for (let t = 0; t < 30 && w.tribulation; t += TICK) {
          w.player.hp = w.realm.hp;
          w.step(idleInput());
        }
        expect(w.player.realm).toBe(realm + 1);
      }
    }
  });

  /** Jumps, dodges and glides at a rock from everywhere around it, and returns the greatest height it stood at there. */
  const storm = (realm: number, beacons: number[], t: { x: number; z: number; r: number; top: number }, tops: [number, number, number][]) => {
    const w = gorge(realm, beacons);
    let best = -99;
    const p = w.player;
    const go = (seconds: number, fly: boolean, climb = false) => {
      for (let s = 0; s < seconds; s += TICK) {
        const d = Math.hypot(t.x - p.x, t.z - p.z) || 1;
        const k = Math.floor(s * 60);
        const flying = p.state === 'fly';
        w.step({ ...idleInput(), mx: (t.x - p.x) / d, mz: (t.z - p.z) / d, yaw: Math.atan2(t.x - p.x, t.z - p.z), pitch: 0, sprint: true, swift: true, fly: fly && k === 1, jump: !flying && k % 27 === 5, dodge: !flying && k % 27 === 20, jumpHeld: true, ...(climb && climbing(w)) });
        if (p.grounded && Math.hypot(t.x - p.x, t.z - p.z) < t.r) best = Math.max(best, p.y);
      }
    };
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 6.283;
      const x = t.x + Math.sin(a) * (t.r + 9);
      const z = t.z + Math.cos(a) * (t.r + 9);
      for (const climb of [false, true]) {
        put(w, x, z, w.terrain.height(x, z) + 0.2);
        go(5, false, climb);
      }
    }
    for (const [x, z, y] of tops) {
      for (const climb of [false, true]) {
        put(w, x, z, y + 0.3);
        go(6, false, climb);
      }
    }
    for (const id of beacons) {
      const b = w.region.beacons![id];
      for (const wait of [0, 2, 7]) {
        put(w, b.x + 3, b.z, w.beaconBase(b) + 0.3);
        w.step({ ...idleInput(), fly: true });
        run(w, wait, () => ({ jumpHeld: true }));
        go(14, p.state !== 'fly');
      }
    }
    return best;
  };

  it('keeps the Bell Beacon from anyone who cannot step to a lamp', () => {
    const w = gorge(3);
    const b = w.region.beacons![bell];
    const top = rock(w, b.x, b.z) ?? w.region.mesas.find((m) => Math.hypot(m.x - b.x, m.z - b.z) < m.r)!;
    expect(storm(3, [quay, terrace, height], top, [])).toBeLessThan(top.top - 5);
  });

  it('keeps the Tower Beacon from anyone who cannot paint a bridge', () => {
    const w = gorge(4);
    const b = w.region.beacons![tower];
    const top = w.region.mesas.find((m) => Math.hypot(m.x - b.x, m.z - b.z) < m.r)!;
    const steps = w.region.piers!;
    // Echo Step reaches the other heights, so they count as places to leap from.
    const heights = w.region.mesas.filter((m) => m.top > 60 && m.z < -100 && m !== top).map((m): [number, number, number] => [m.x, m.z, m.top]);
    for (const [i, m] of [...steps, top].entries()) {
      if (!i) continue;
      const from = steps[i - 1];
      const d = Math.hypot(m.x - from.x, m.z - from.z);
      const edge: [number, number, number] = [from.x - ((m.x - from.x) / d) * (from.r - 1), from.z - ((m.z - from.z) / d) * (from.r - 1), from.top];
      expect(storm(4, i === 1 ? [] : [quay, terrace, height, bell], m, [edge, ...heights]), `step ${i}`).toBeLessThan(m.top - 0.5);
    }
  }, 60000);

  it('can be finished from the landing to the last beacon', () => {
    const w = gorge(3);
    w.shrine = -1;
    const p = w.player;
    let round = 0;
    const to = (x: number, z: number, near = 1.5, seconds = 60) => {
      for (let t = 0; t < seconds && Math.hypot(x - p.x, z - p.z) > near; t += TICK) {
        const d = Math.hypot(x - p.x, z - p.z);
        // Round a post or a stone that is in the way.
        if (t > 0.5 && Math.hypot(p.vx, p.vz) < 1) round = 40;
        const a = Math.atan2(x - p.x, z - p.z) + (round-- > 0 ? 1.4 : 0);
        w.step({ ...idleInput(), mx: Math.sin(a), mz: Math.cos(a), sprint: d > 4 });
      }
      expect(Math.hypot(x - p.x, z - p.z), `walk to ${Math.round(x)}, ${Math.round(z)} from ${Math.round(p.x)}, ${Math.round(p.y)}, ${Math.round(p.z)}`).toBeLessThan(near + 0.1);
    };
    const use = () => {
      run(w, 0.4, () => ({}));
      w.step({ ...idleInput(), interact: true });
    };
    const light = (id: number) => {
      const b = w.region.beacons![id];
      to(b.x, b.z, 3);
      use();
      expect(w.litBeacons.has(id), b.name).toBe(true);
    };
    const sit = (id: number) => {
      const s = w.region.shrines[id];
      to(s.x, s.z + 3);
      use();
      const { realm } = p;
      for (let t = 0; t < 32 && p.realm === realm; t += TICK) {
        p.hp = w.realm.hp;
        w.step(idleInput());
      }
      expect(p.realm).toBe(realm + 1);
      run(w, 1, () => ({}));
    };
    const [river, terraces, heights, south] = w.region.paths;
    const walk = (path: [number, number][]) => path.forEach(([x, z]) => to(x, z));
    walk(river);
    light(quay);
    to(...river[river.length - 1]);
    walk(terraces.slice(0, 4));
    light(terrace);
    to(...heights[0]);
    walk(heights);
    light(height);
    // Back to town by the way up, and over the bridge once the storm is past.
    to(...heights[4]);
    walk([...heights].reverse());
    walk(terraces.slice(0, 3).reverse());
    walk([...river].slice(4).reverse());
    sit(0);
    walk(river.slice(4));
    walk(terraces.slice(0, 4));
    walk(heights);
    to(-64, 21);
    walk(south.slice(1, 4));
    for (const lamp of w.region.lamps!.filter((l) => l.way === 'bell')) {
      const m = w.region.mesas.find((x) => Math.hypot(x.x - lamp.x, x.z - lamp.z) < x.r)!;
      for (let t = 0; t < 6 && !w.echoTargets().includes(lamp); t += TICK) {
        const d = Math.hypot(lamp.x - p.x, lamp.z - p.z);
        w.step({ ...idleInput(), mx: (lamp.x - p.x) / d / 2, mz: (lamp.z - p.z) / d / 2 });
      }
      w.step({ ...idleInput(), ...look(w, lamp), echo: true });
      run(w, 1.6, () => ({}));
      expect(p.y, `stands on the rock at ${m.x}`).toBeCloseTo(m.top, 0);
    }
    light(bell);
    const b = w.region.shrines[1];
    to(b.x + 9, b.z + 9);
    sit(1);
    // Up to the tower, one painted bridge after another.
    walk([[40, 88], [66, 56], [66, 29], [66, 18], [66, -90], [92, -84]]);
    walk(terraces.slice(3));
    const top = w.region.mesas.find((m) => Math.hypot(m.x - w.region.beacons![tower].x, m.z - w.region.beacons![tower].z) < m.r)!;
    for (const m of [...w.region.piers!, top]) {
      const d = Math.hypot(m.x - p.x, m.z - p.z);
      if (d > m.r + 22) to(m.x + ((p.x - m.x) / d) * (m.r + 22), m.z + ((p.z - m.z) / d) * (m.r + 22));
      w.step({ ...idleInput(), yaw: Math.atan2(m.x - p.x, m.z - p.z), pitch: -0.2, paint: true });
      to(m.x, m.z, m.r - 1.5, 5);
      expect(p.y).toBeCloseTo(m.top, 0);
    }
    light(tower);
    expect(w.litBeacons.size).toBe(5);
  }, 60000);
});

describe('who waits in the gorge', () => {
  const alone = (kind: 'snuffer' | 'moth' | 'husk') => {
    const w = start({ region: 'farbank', realm: 4 });
    put(w, 40, -112, 60);
    const e = w.spawn(kind, 34, -112, 60);
    only(w, e);
    e.alert = true;
    return { w, e };
  };

  it('has each of them hurt whoever stands still, and die to a sword', () => {
    for (const kind of ['snuffer', 'moth', 'husk'] as const) {
      const { w, e } = alone(kind);
      let hurt = false;
      const names = new Set<string>();
      for (let t = 0; t < 40; t += TICK) {
        w.player.hp = w.realm.hp;
        w.step(idleInput());
        for (const x of w.events) {
          if (x.type === 'hurt') hurt = true;
          if (x.type === 'windup') names.add(x.name);
        }
      }
      expect(hurt, kind).toBe(true);
      for (let t = 0; t < 30 && e.hp > 0; t += TICK) {
        w.player.hp = w.realm.hp;
        const d = Math.hypot(e.x - w.player.x, e.z - w.player.z) || 1;
        w.step({ ...idleInput(), mx: (e.x - w.player.x) / d, mz: (e.z - w.player.z) / d, sprint: d > 3, attack: d < 3 });
        for (const x of w.events) if (x.type === 'windup') names.add(x.name);
      }
      expect(names.size, `${kind} uses ${[...names]}`).toBeGreaterThan(0);
      expect(e.hp, kind).toBeLessThanOrEqual(0);
    }
  });

  it('stands them on dry ground, away from the town, the shrines and the landing', () => {
    const w = start({ region: 'farbank', realm: 3 });
    expect(w.enemies.length).toBeGreaterThan(20);
    for (const e of w.enemies) {
      expect(w.terrain.height(e.x, e.z), `${e.kind} at ${e.x}`).toBeGreaterThan(0.5);
      expect(w.floor(e.x, e.z, 300) - w.terrain.height(e.x, e.z), `${e.kind} at ${e.x}, ${e.z}`).toBeLessThan(0.1);
      for (const s of [...w.region.shrines, w.region.spawn, ...w.region.npcs]) expect(Math.hypot(e.x - s.x, e.z - s.z), `${e.kind} at ${e.x}`).toBeGreaterThan(22);
    }
  });

  it('wakes the Last Lamplighter when every beacon burns, and only then', () => {
    for (const beacons of [[0, 1, 2, 3], [0, 1, 2, 3, 4]]) {
      const w = start({ region: 'farbank', realm: 5, bossDown: true, beacons });
      const a = w.region.arena!;
      put(w, a.x, a.z + 6, a.top + 1);
      w.step(idleInput());
      expect(w.boss?.enemy.kind).toBe(beacons.length === 5 ? 'lastlamp' : undefined);
      if (!w.boss) continue;
      w.boss.enemy.hp = 1;
      w.hitEnemy(w.boss.enemy, 50, 0, false);
      const end = w.events.some((e) => e.type === 'bossDown');
      expect(end).toBe(true);
      expect(w.fallen.has('farbank')).toBe(true);
      run(w, 5, () => ({}));
      expect(w.boss).toBe(null);
      expect(w.enemies.some((e) => e.kind === 'lastlamp')).toBe(true);
      expect(new World(1, w.toSave()).fallen.has('farbank')).toBe(true);
    }
  });

  it('can be beaten by a bot, from the landing to the end', () => {
    const w = start({ region: 'farbank', realm: 3, bossDown: true });
    const bot = new GorgeBot(w, SKILLS.steady, 31);
    while (!w.fallen.has('farbank') && w.time < 2400) w.step(bot.think());
    expect(w.fallen.has('farbank')).toBe(true);
  }, 60000);
});

describe('scenery', () => {
  it('still has the rock that the waterfall runs from', () => {
    expect(MESAS.some((m) => Math.round(m.x) === 183 && Math.round(m.z) === 33)).toBe(true);
  });
});

describe('progress', () => {
  it('opens a realm by rank alone, so that fighting is enough', () => {
    for (const [realm, shrine] of [[0, 0], [1, 1], [2, 2]]) for (const short of [1, 0]) {
      const w = start({ realm, shrine, rank: RANKING.realm[realm + 1] - short });
      only(w);
      run(w, 0.1, () => ({ interact: true }));
      expect(!!w.tribulation && !w.tribulation.gate).toBe(!short);
    }
  });

  it('says so once when the last fight for a realm is won', () => {
    const w = start({ realm: 0, shrine: 0, rank: RANKING.realm[1] - 1 });
    expect(w.ahead.realm).toBe(true);
    expect(w.ahead.share).toBeLessThan(1);
    w.gainInsight(need(w.player.rank));
    expect(w.events.filter((e) => e.type === 'full')).toHaveLength(1);
    expect(w.ahead.share).toBe(1);
  });

  it('teaches more while essence burns, and only fights use it up', () => {
    const learned = (glow: number) => {
      const w = start({ realm: 1, rank: 10 });
      only(w);
      w.player.glow = glow;
      const foe = w.spawn('bandit', w.player.x + 2, w.player.z);
      w.hitEnemy(foe, 9999, 0, false);
      const e = w.events.find((o) => o.type === 'insight');
      return e?.type === 'insight' ? e.amount : 0;
    };
    expect(learned(9)).toBeCloseTo(learned(0) * GLOW.share, 5);
    const w = start();
    only(w);
    w.gainEssence(500);
    run(w, 1, () => ({}));
    expect(w.player.glow).toBe(GLOW.most);
    const foe = w.spawn('guardian', w.player.x, w.player.z - 9);
    foe.alert = true;
    run(w, 1, () => ({}));
    expect(w.player.glow).toBeLessThan(GLOW.most - 0.9);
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
