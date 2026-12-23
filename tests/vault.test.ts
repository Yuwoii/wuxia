import { describe, expect, it } from 'vitest';
import { objective } from '../src/sim/story';
import { TICK } from '../src/sim/tuning';
import { idleInput } from '../src/sim/types';
import { World } from '../src/sim/world';

/** On the shoulder above the crack of the Inkstone, just after the breakthrough. */
function shoulder(x = 186, z = -86) {
  const w = new World(1, { version: 1, realm: 6, essence: 0, herbs: 5, shrine: 0, lotuses: [], bossDown: false, met: true, time: 0, region: 'inkstone' });
  w.enemies = [];
  Object.assign(w.player, { x, z, y: w.floor(x, z, 200), yaw: Math.atan2(-0.67, -0.74) });
  return w;
}
type P = World['player'];
const down = () => Math.atan2(-0.67, -0.74);
const shrine = (p: P) => Math.atan2(-18 - p.x, -150 - p.z);
/** How far it still is to the middle of the crack. */
const left = (p: P) => p.x * 0.67 + (p.z + 10) * 0.74;
const across = (p: P) => left(p) < -21 && p.grounded && p.y > 30;

/** Rides on with the way held down, and presses jump when told to. */
function ride(w: World, aim: (p: P) => number, press: (p: P) => boolean, seconds = 14) {
  const p = w.player;
  let presses = 0;
  let sunk = false;
  for (let t = 0; t < seconds && !across(p) && !sunk; t += TICK) {
    const yaw = aim(p);
    const jump = press(p);
    if (jump) presses++;
    w.step({ ...idleInput(), yaw, mx: Math.sin(yaw), mz: Math.cos(yaw), jump, fly: p.state === 'move' && t < 0.1 });
    sunk = p.state === 'sink';
  }
  return { presses, sunk };
}
/** Presses once, as soon as this is so. */
const once = (when: (p: P) => boolean) => {
  let done = false;
  return (p: P) => !done && (done = when(p));
};

describe('the leap over the crack', () => {
  const starts = [[186, -86], [190, -77], [180, -78]] as const;

  it('needs one press at any time while the moment lasts', () => {
    for (const [x, z] of starts) for (const aim of [down, shrine]) for (const late of [0, 0.15, 0.3, 0.45]) {
      const w = shoulder(x, z);
      let since = -1;
      const { presses } = ride(w, aim, once((p) => {
        if (p.leapFor > 0 && since < 0) since = w.time;
        return since >= 0 && w.time - since >= late;
      }));
      expect(presses).toBe(1);
      expect(across(w.player), `${x} ${aim.name} ${late}`).toBe(true);
    }
  });

  it('comes off for someone who presses all the time once under way', () => {
    for (const [x, z] of starts) {
      const w = shoulder(x, z);
      let n = 0;
      ride(w, down, (p) => left(p) < 58 && ++n % 12 === 0);
      expect(across(w.player)).toBe(true);
    }
  });

  it('gives a second chance to someone who leaps too early', () => {
    const w = shoulder();
    const p = w.player;
    ride(w, down, (q) => (q.jumps === 0 ? left(q) < 40 && q.grounded : q.leapFor > 0));
    expect(across(p)).toBe(true);
  });

  it('puts whoever misses it back above the edge, from where it can be made', () => {
    const w = shoulder();
    const p = w.player;
    expect(ride(w, down, () => false).sunk).toBe(true);
    for (let t = 0; t < 1.2; t += TICK) w.step({ ...idleInput(), yaw: down() });
    expect(p.state).toBe('move');
    expect(p.y).toBeGreaterThan(40);
    expect(left(p)).toBeLessThan(45);
    ride(w, down, once((q) => q.leapFor > 0));
    expect(across(p)).toBe(true);
  });

  it('is not offered where the ground goes on', () => {
    const w = shoulder(192, -40);
    ride(w, () => 0, () => false, 2);
    expect(w.player.state).toBe('ride');
    expect(w.player.leapFor).toBeLessThanOrEqual(0);
  });

  it('can be ridden up to by someone who stood with the back to it', () => {
    const w = shoulder();
    w.player.yaw = 0.74;
    ride(w, down, once((p) => p.leapFor > 0));
    expect(across(w.player)).toBe(true);
  });

  it('is what the way forward points to, until it is made', () => {
    const w = shoulder(150, -20);
    const at = () => { const o = objective(w)!; return Math.hypot(o.x - 187, o.z + 88); };
    expect(at()).toBeLessThan(6);
    Object.assign(w.player, { x: 60, z: -165, y: 42 });
    expect(at()).toBeGreaterThan(150);
  });
});
