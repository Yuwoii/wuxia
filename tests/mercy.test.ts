import { describe, expect, it } from 'vitest';
import type { EnemyKind } from '../src/sim/level';
import { PER_TIER } from '../src/sim/cultivation';
import { giveUp, kneels, MERCY } from '../src/sim/mercy';
import { TICK } from '../src/sim/tuning';
import { idleInput, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

/** The player with one foe a few metres off, `above` steps of the ladder below. */
function meet(above: number, kind: EnemyKind = 'bandit', away = 5) {
  const w = new World(1, { version: 1, realm: 2, essence: 0, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0, rank: 65 });
  w.enemies = [];
  const p = w.player;
  Object.assign(p, { x: -6, z: 176, yaw: Math.PI, safeTime: 0 });
  p.y = w.floor(p.x, p.z, 50);
  const e = w.spawn(kind, p.x, p.z - away);
  e.rank = p.rank - above;
  return { w, p, e };
}
function run(w: World, seconds: number, input: Partial<Input> = {}) {
  const events: World['events'] = [];
  for (let t = 0; t < seconds; t += TICK) {
    w.step({ ...idleInput(), yaw: Math.PI, ...input });
    events.push(...w.events);
  }
  return events;
}
const types = (events: World['events']) => events.map((e) => e.type);

describe('foes whom the player has outgrown', () => {
  it('kneel when they are a whole tier below, and fight when they are not', () => {
    const low = meet(PER_TIER);
    expect(types(run(low.w, 1))).toContain('yield');
    expect(kneels(low.e)).toBe(true);
    expect(low.w.inCombat).toBe(false);
    const hp = low.p.hp;
    run(low.w, 6);
    expect(low.p.hp).toBe(hp);
    const near = meet(PER_TIER - 1);
    run(near.w, 1);
    expect(near.e.alert).toBe(true);
  });

  it('are spared for the same reward as a victory, and leave', () => {
    const { w, p, e } = meet(PER_TIER, 'bandit', 2);
    run(w, 1);
    const seen = types(run(w, TICK / 2, { interact: true }));
    expect(seen).toContain('spared');
    expect(p.insight).toBeGreaterThan(0);
    const { insight } = p;
    run(w, TICK / 2, { interact: true });
    expect(p.insight).toBe(insight);
    run(w, MERCY.time + 1);
    expect(w.enemies).not.toContain(e);
  });

  it('may also be cut down, by one stroke that is meant for them', () => {
    const { w, e } = meet(PER_TIER, 'bandit', 2);
    run(w, 1);
    run(w, 0.6, { attack: true });
    expect(e.state).toBe('dead');
  });

  it('are passed over by a blade that is busy with others', () => {
    const { w, e } = meet(PER_TIER, 'bandit', 2);
    giveUp(w, e);
    const other = w.spawn('bandit', w.player.x + 6, w.player.z);
    other.rank = w.player.rank;
    other.alert = true;
    w.hitEnemy(e, 999, 0, false);
    expect(e.hp).toBe(e.maxHp);
  });

  it('run when they are beasts, and stand when they are stone', () => {
    const wolf = meet(PER_TIER, 'wolf');
    run(wolf.w, 3);
    expect(Math.hypot(wolf.e.x - wolf.p.x, wolf.e.z - wolf.p.z)).toBeGreaterThan(12);
    const stone = meet(PER_TIER, 'guardian');
    run(stone.w, 1);
    expect(stone.e.alert).toBe(true);
  });
});

describe('the people of the village', () => {
  const words = (w: World) => {
    w.interact();
    const e = w.events.find((o) => o.type === 'talk');
    w.events = [];
    return e?.type === 'talk' ? e.lines : [];
  };
  it('each wish the player well once after a new tier', () => {
    const { w, p } = meet(0);
    w.enemies = [];
    const npc = w.region.npcs.find((n) => n.id === 'cook')!;
    Object.assign(p, { x: npc.x, z: npc.z + 1, y: w.floor(npc.x, npc.z + 1, 50) });
    const plain = words(w);
    p.rank += PER_TIER;
    const glad = words(w);
    expect(glad).toHaveLength(plain.length + 1);
    expect(glad[0]).not.toContain('{tier}');
    expect(words(w)).toEqual(plain);
  });
});

describe('the last of a band', () => {
  /** Two of the player's own strength, of whom one has already fallen. */
  function band() {
    const { w, p, e } = meet(0, 'bandit', 2);
    const mate = w.spawn('bandit', p.x + 3, p.z - 2);
    mate.rank = p.rank;
    for (const o of [e, mate]) Object.assign(o, { alert: true, hp: 10_000, maxHp: 10_000 });
    return { w, p, e, mate };
  }
  const fell = (o: ReturnType<typeof band>) => {
    o.w.hitEnemy(o.mate, 1e6, 0, false);
    o.w.events = [];
  };

  it('kneels at a third of his health, and only when he is the last', () => {
    const o = band();
    o.e.hp = 3000;
    o.w.hitEnemy(o.e, 1, 0, false);
    expect(o.e.state).not.toBe('yield');
    fell(o);
    o.w.hitEnemy(o.e, 1, 0, false);
    expect(kneels(o.e)).toBe(true);
    expect(o.e.last).toBe(true);
  });

  it('fights on when he came alone', () => {
    const { w, e } = band();
    w.enemies = [e];
    e.hp = 3000;
    w.hitEnemy(e, 1, 0, false);
    expect(e.state).not.toBe('yield');
  });

  it('is left with one breath by a blow that would have killed him', () => {
    const o = band();
    fell(o);
    o.w.hitEnemy(o.e, 1e6, 0, false);
    expect(o.e.hp).toBe(1);
    expect(o.w.events.find((x) => x.type === 'hit')).toMatchObject({ killed: false });
    expect(kneels(o.e)).toBe(true);
  });

  it('is not cut down by a combo that was still running, but by a later blow', () => {
    const o = band();
    fell(o);
    run(o.w, 0.05, { attack: true });
    o.w.hitEnemy(o.e, 1e6, 0, false);
    run(o.w, MERCY.stay - 0.1, { attack: true });
    expect(kneels(o.e)).toBe(true);
    const seen = run(o.w, 1, { attack: true });
    expect(o.e.state).toBe('dead');
    expect(seen.find((x) => x.type === 'hit' && x.killed)).toMatchObject({ by: o.p });
  });

  it('teaches the same when spared, cut down or let go', () => {
    const gains = ['spare', 'strike', 'wait'].map((how) => {
      const o = band();
      fell(o);
      o.w.hitEnemy(o.e, 1e6, 0, false);
      const from = o.p.insight + o.p.rank * 1e6;
      const seen = run(o.w, MERCY.stay + 0.1);
      if (how === 'spare') seen.push(...run(o.w, TICK / 2, { interact: true }));
      if (how === 'strike') o.w.hitEnemy(o.e, 1, 0, false);
      if (how === 'wait') seen.push(...run(o.w, MERCY.patience));
      if (how === 'spare') expect(seen.find((x) => x.type === 'spared')).toMatchObject({ by: o.p });
      if (how === 'wait') expect(types(seen)).toContain('waited');
      expect(kneels(o.e)).toBe(false);
      return o.p.insight + o.p.rank * 1e6 - from;
    });
    expect(gains[0]).toBeGreaterThan(0);
    expect(gains[1]).toBeCloseTo(gains[0]);
    expect(gains[2]).toBeCloseTo(gains[0]);
  });

  it('leaves what happens after the wait to whoever asks for it', () => {
    const o = band();
    fell(o);
    o.w.hitEnemy(o.e, 1e6, 0, false);
    o.e.why = 'debt';
    let asked = '';
    o.w.onWaited = (e) => { asked = e.why ?? ''; return true; };
    run(o.w, MERCY.patience + 0.2);
    expect(asked).toBe('debt');
    expect(kneels(o.e)).toBe(true);
  });
});
