import { describe, expect, it } from 'vitest';
import { COMBO, GUARD, TICK } from '../src/sim/tuning';
import { idleInput, type Enemy, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

/** The player with a stone guardian in reach, one tick into the opening cut. */
function cutting(): { w: World; e: Enemy } {
  const w = new World(1, { version: 1, realm: 1, essence: 0, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0 });
  w.enemies = [];
  const p = w.player;
  [p.x, p.z, p.yaw, p.safeTime] = [-6, 176, Math.PI, 0];
  p.y = w.floor(p.x, p.z, 50);
  const e = w.spawn('guardian', p.x, p.z - 2);
  Object.assign(e, { state: 'chase', alert: true, rest: 99 });
  w.step({ ...idleInput(), yaw: Math.PI, attack: true });
  expect(p.state).toBe('attack');
  return { w, e };
}
function run(w: World, seconds: number, input: (t: number) => Partial<Input> = () => ({})) {
  const events: World['events'] = [];
  for (let t = 0; t < seconds - TICK / 2; t += TICK) {
    w.step({ ...idleInput(), yaw: Math.PI, ...input(t) });
    events.push(...w.events);
  }
  return events;
}
const strike = (w: World, e: Enemy, warn: number) =>
  w.addStrike({ shape: 'circle', x: e.x, y: w.player.y, z: e.z, yaw: 0, size: 3.5, spread: 0, warn, damage: 20, heavy: false, owner: e.id, kind: 'blade' });
const cuts = (events: World['events']) => events.flatMap((e) => (e.type === 'swing' ? [e.combo] : []));
const press = (key: 'guard' | 'attack', at: number) => (t: number): Partial<Input> => ({ [key]: Math.abs(t - at) < TICK / 2 });

describe('a deflection in the middle of a cut', () => {
  it('throws a blow back before the cut has landed', () => {
    const { w, e } = cutting();
    const hp = w.player.hp;
    strike(w, e, 0.08);
    const seen = run(w, 0.3, (t) => ({ guard: t < 0.12 }));
    expect(seen.some((o) => o.type === 'deflect')).toBe(true);
    expect(w.player.hp).toBe(hp);
    expect(e.hp).toBe(e.maxHp);
  });

  it('needs a fresh press, so a guard held down does not stop the sword', () => {
    const { w } = cutting();
    run(w, COMBO[0].time + 0.4);
    run(w, 0.2, () => ({ guard: true }));
    run(w, TICK, () => ({ guard: true, attack: true }));
    const seen = run(w, COMBO[0].hit + 0.05, () => ({ guard: true }));
    expect(seen.some((o) => o.type === 'hit')).toBe(true);
  });

  it('carries the forms on from where they were', () => {
    const { w, e } = cutting();
    run(w, COMBO[0].hit + 0.03);
    expect(w.player.done).toBe(true);
    strike(w, e, 0.08);
    const seen = run(w, 0.5, (t) => ({ guard: t < 0.12, ...press('attack', 0.2)(t) }));
    expect(seen.some((o) => o.type === 'deflect')).toBe(true);
    expect(cuts(seen)).toEqual([1]);
  });

  it('starts the forms over when it caught nothing, and is no faster than striking on', () => {
    const { w } = cutting();
    run(w, COMBO[0].hit + 0.03);
    const seen = run(w, GUARD.weave - TICK, (t) => ({ guard: t < TICK / 2, attack: t > TICK / 2 }));
    expect(cuts(seen)).toEqual([]);
    expect(cuts(run(w, 0.2, press('attack', 0)))).toEqual([0]);
  });

  it('gives more time to those who ask for it', () => {
    for (const ease of [false, true]) {
      const { w, e } = cutting();
      strike(w, e, GUARD.deflect + 0.05);
      const seen = run(w, 0.5, () => ({ guard: true, ease }));
      expect(seen.some((o) => o.type === 'deflect')).toBe(ease);
    }
  });
});
