import { describe, expect, it } from 'vitest';
import { COMBO, REALMS, SWIFT, TICK } from '../src/sim/tuning';
import { idleInput, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

/** On the village road, with nobody about. */
function open(realm = 0) {
  const w = new World(1, { version: 1, realm, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0 });
  w.enemies = [];
  Object.assign(w.player, { x: -6, z: 176, yaw: Math.PI, y: w.floor(-6, 176, 50) });
  return w;
}
function run(w: World, seconds: number, input: Partial<Input>) {
  const events: World['events'] = [];
  for (let t = 0; t < seconds; t += TICK) {
    w.step({ ...idleInput(), ...input });
    events.push(...w.events);
  }
  return events;
}
const north = { mz: -1, sprint: true };
const speed = (w: World) => Math.hypot(w.player.vx, w.player.vz);

describe('神行, the swift step', () => {
  it('is there from the first realm on, and well above the usual run', () => {
    const w = open();
    run(w, 1, north);
    expect(speed(w)).toBeCloseTo(REALMS[0].run, 0);
    const seen = run(w, 1.2, { ...north, swift: true });
    expect(speed(w)).toBeGreaterThan(REALMS[0].run * 1.4);
    expect(seen.filter((e) => e.type === 'swift')).toHaveLength(1);
    run(w, 1, north);
    expect(speed(w)).toBeLessThan(REALMS[0].run * 1.05);
  });

  it('opens with the long third form, and not with it from a mere run', () => {
    for (const swift of [true, false]) {
      const w = open();
      run(w, 1, { ...north, swift });
      const cut = run(w, COMBO[0].time, { ...north, swift, attack: true }).find((e) => e.type === 'swing');
      expect(cut?.type === 'swing' && cut.combo).toBe(swift ? SWIFT.form : 0);
    }
  });
});
