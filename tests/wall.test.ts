import { describe, expect, it } from 'vitest';
import { REGIONS } from '../src/sim/regions';
import { GRAVITY, JUMP, TICK } from '../src/sim/tuning';
import { idleInput, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

const LEAPS = (JUMP.leap ** 2 + JUMP.second ** 2) / (2 * GRAVITY);
/** Tall rocks of the valley. The tests use the first one with level ground beside it. */
const rocks = REGIONS.valley.mesas.filter((m) => m.r > 3);
let rock = rocks[0];

function before(realm: number, away = 5) {
  const w = new World(1, { version: 1, realm, essence: 0, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0 });
  w.enemies = [];
  const p = w.player;
  for (let i = 0; i < 24 * rocks.length; i++) {
    const a = (i / 24) * Math.PI * 2;
    rock = rocks[Math.floor(i / 24)];
    const [x, z] = [rock.x + Math.sin(a) * (rock.r + away), rock.z + Math.cos(a) * (rock.r + away)];
    const y = w.terrain.height(x, z);
    if (y < 1 || y > rock.top - 12 || Math.hypot(...w.terrain.slope(x, z)) > 0.2) continue;
    Object.assign(p, { x, z, y: w.floor(x, z, 60), grounded: true });
    return { w, p, a };
  }
  throw new Error('no dry side');
}
type Seen = { states: string[]; events: string[]; top: number };
function go(w: World, seconds: number, input: (t: number) => Partial<Input>): Seen {
  const seen: Seen = { states: [], events: [], top: -99 };
  for (let t = 0; t < seconds; t += TICK) {
    w.enemies = [];
    w.step({ ...idleInput(), ...input(t) });
    seen.states.push(w.player.state);
    seen.events.push(...w.events.map((e) => e.type));
    seen.top = Math.max(seen.top, w.player.y);
  }
  return seen;
}
const at = (a: number, b: number) => Math.abs(a - b) < TICK / 2;

describe('Flying Eaves, Walking Walls', () => {
  it('runs up a wall that is met head on', () => {
    const { w, p, a } = before(1);
    const y = p.y;
    const seen = go(w, 1.2, (t) => ({ mx: -Math.sin(a), mz: -Math.cos(a), sprint: true, swift: true, jump: at(t, 0.1), jumpHeld: true }));
    expect(seen.states).toContain('wall');
    expect(p.side).toBe(0);
    expect(seen.top - y).toBeGreaterThan(JUMP.leap ** 2 / (2 * GRAVITY) + 0.5);
  });

  it('runs along a wall that is met at a slant, without losing height for a while', () => {
    const { w, p, a } = before(1, 2.5);
    const h = a + Math.PI + 1;
    const from = { x: p.x, z: p.z };
    const seen = go(w, 1.3, (t) => ({ mx: Math.sin(h), mz: Math.cos(h), sprint: true, swift: true, jump: at(t, 0), jumpHeld: true }));
    expect(seen.states.filter((s) => s === 'wall').length).toBeGreaterThan(25);
    expect(Math.abs(p.side)).toBe(1);
    expect(Math.hypot(p.x - from.x, p.z - from.z)).toBeGreaterThan(5);
  });

  it('has the wall on the hand that `side` names', () => {
    for (const turn of [1, -1]) {
      const { w, p, a } = before(1, 2.5);
      const h = a + Math.PI + turn;
      for (let t = 0; t < 1.5 && p.state !== 'wall'; t += TICK) w.step({ ...idleInput(), mx: Math.sin(h), mz: Math.cos(h), sprint: true, swift: true, jump: at(t, 0), jumpHeld: true });
      for (let i = 0; i < 6; i++) w.step({ ...idleInput(), mx: Math.sin(h), mz: Math.cos(h), sprint: true, swift: true, jumpHeld: true });
      expect(p.state).toBe('wall');
      // Yaw grows to the left hand.
      const left = (rock.x - p.x) * Math.cos(p.yaw) - (rock.z - p.z) * Math.sin(p.yaw);
      expect(Math.sign(left)).toBe(p.side);
    }
  });

  it('kicks away from the wall, and never comes higher than two leaps', () => {
    for (let k = 4; k < 60; k += 3) {
      const { w, p, a } = before(1);
      const y = p.y;
      let since = -1;
      const seen = go(w, 3, (t) => {
        if (p.state === 'wall') since++;
        return { mx: -Math.sin(a), mz: -Math.cos(a), sprint: true, swift: true, jump: at(t, 0.1) || since === k || Math.floor(t * 60) % k === 0, jumpHeld: true };
      });
      expect(seen.top - y).toBeLessThan(LEAPS + 1.7);
    }
    const { w, p, a } = before(1);
    go(w, 0.9, (t) => ({ mx: -Math.sin(a), mz: -Math.cos(a), sprint: true, swift: true, jump: at(t, 0.1), jumpHeld: true }));
    if (p.state !== 'wall') throw new Error(`not on the wall: ${p.state}`);
    const near = Math.hypot(p.x - rock.x, p.z - rock.z);
    const seen = go(w, 0.4, (t) => ({ jump: at(t, 0), jumpHeld: true }));
    expect(seen.events).toContain('jump');
    expect(Math.hypot(p.x - rock.x, p.z - rock.z)).toBeGreaterThan(near + 1.5);
  });

  it('is not for a mortal, nor for someone who only walks', () => {
    for (const [realm, sprint] of [[0, true], [1, false]] as const) {
      const { w, a } = before(realm, 3);
      const seen = go(w, 1.5, (t) => ({ mx: -Math.sin(a), mz: -Math.cos(a), sprint, jump: at(t, 0.1), jumpHeld: true }));
      expect(seen.states).not.toContain('wall');
    }
  });
});
