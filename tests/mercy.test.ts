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
    expect(p.essence).toBeGreaterThan(0);
    const essence = p.essence;
    run(w, TICK / 2, { interact: true });
    expect(p.essence).toBe(essence);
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
