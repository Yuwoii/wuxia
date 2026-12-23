import { describe, expect, it } from 'vitest';
import { heightOf } from '../src/sim/bamboo';
import { STAIRS } from '../src/sim/level';
import { BAMBOO, TICK } from '../src/sim/tuning';
import { idleInput, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

function grove(realm = 0) {
  const w = new World(1, { version: 1, realm, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0 });
  w.enemies = [];
  return w;
}
/** Beside a stem, facing `yaw`. */
function beside(w: World, k: number, yaw: number) {
  const s = w.bamboo[k];
  const [x, z] = [s.x - Math.sin(yaw) * 1.3, s.z - Math.cos(yaw) * 1.3];
  Object.assign(w.player, { x, z, y: w.floor(x, z, 60), vx: 0, vy: 0, vz: 0, yaw, grounded: true, state: 'move', stem: -1, flung: false, swift: 0 });
  return s;
}
const heading = (yaw: number): Partial<Input> => ({ mx: Math.sin(yaw), mz: Math.cos(yaw), sprint: true, swift: true });
/** Leaps, catches the stem, holds it for as long as it bends, and goes on to the next with the leap held. */
const sling = (w: World, t: number): Partial<Input> => ({ jump: w.player.grounded || (t > 0.2 && Math.floor(t * 60) % 9 === 0), jumpHeld: w.player.state !== 'stem' || w.player.t < BAMBOO.draw });

describe('借竹, the bamboo bow', () => {
  it('is there for a mortal: a stem is caught, bends away from the throw, and throws', () => {
    const w = grove();
    const k = w.bamboo.findIndex((s) => w.forest(s.x, s.z) > 0.95 && w.stemsAround(s.x, s.z, 11).length > 8);
    const s = beside(w, k, 0);
    const p = w.player;
    const seen: string[] = [];
    let bent = 0;
    for (let t = 0; t < 2.2; t += TICK) {
      w.step({ ...idleInput(), ...heading(0), jump: t < TICK / 2 || (p.state === 'move' && Math.abs(t - 0.2) < TICK / 2), jumpHeld: p.state !== 'stem' || p.t < BAMBOO.draw });
      seen.push(...w.events.map((e) => e.type));
      if (p.state === 'stem' && !seen.includes('fling')) bent = Math.min(bent, p.bendZ);
    }
    expect(seen).toContain('stem');
    expect(seen).toContain('fling');
    expect(bent).toBeLessThan(-BAMBOO.lean * s.scale * 0.6);
  });

  it('carries on from stem to stem across the forest without a foot on the ground', () => {
    const w = grove();
    const p = w.player;
    let best = 0;
    for (let k = 0; k < w.bamboo.length; k += 40) for (const yaw of [0, 1.6, 3.1, 4.7]) {
      beside(w, k, yaw);
      let row = 0;
      for (let t = 0; t < 9; t += TICK) {
        w.step({ ...idleInput(), ...heading(yaw), ...sling(w, t) });
        for (const e of w.events) if (e.type === 'stem') best = Math.max(best, ++row);
        if (p.grounded) row = 0;
      }
    }
    expect(best).toBeGreaterThan(4);
  });

  it('lets nobody up to where another realm belongs', () => {
    const w = grove();
    const p = w.player;
    for (let k = 0; k < w.bamboo.length; k += 3) {
      const s = w.bamboo[k];
      const stair = STAIRS.reduce((a, b) => (Math.hypot(a.x - s.x, a.z - s.z) < Math.hypot(b.x - s.x, b.z - s.z) ? a : b));
      if (Math.hypot(stair.x - s.x, stair.z - s.z) > 60) continue;
      const yaw = Math.atan2(stair.x - s.x, stair.z - s.z);
      beside(w, k, yaw);
      for (let t = 0; t < 7; t += TICK) {
        const to = Math.atan2(stair.x - p.x, stair.z - p.z);
        w.step({ ...idleInput(), ...heading(to), ...sling(w, t) });
        if (p.grounded) for (const m of STAIRS) expect(Math.hypot(p.x - m.x, p.z - m.z) < m.r && p.y > m.top - 1, `stem ${k}`).toBe(false);
      }
    }
  }, 60000);

  it('lets go when the player strikes, and never leaves anyone inside a stem', () => {
    const w = grove();
    const s = beside(w, 100, 0);
    const p = w.player;
    for (let t = 0; t < 0.4; t += TICK) w.step({ ...idleInput(), ...heading(0), jump: t < TICK / 2 || Math.abs(t - 0.2) < TICK / 2, jumpHeld: true });
    expect(p.state).toBe('stem');
    expect(p.y).toBeLessThan(s.y + heightOf(s));
    w.step({ ...idleInput(), jumpHeld: true, attack: true });
    w.step({ ...idleInput(), jumpHeld: true });
    expect(p.state).not.toBe('stem');
  });
});
