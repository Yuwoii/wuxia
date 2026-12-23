import { describe, expect, it } from 'vitest';
import { rankOf } from '../src/sim/cultivation';
import { GEAR, type GearId, ROBES, SWORDS } from '../src/sim/gear';
import { CHAPTERS } from '../src/sim/regions';
import { damagePlayer } from '../src/sim/player';
import { type GameEvent, idleInput, type Save } from '../src/sim/types';
import { World } from '../src/sim/world';

const ALL = [...SWORDS, ...ROBES].map((g) => g.id);
const start = (s: Partial<Save> = {}) => {
  const w = new World(1, { ...CHAPTERS[2], realm: 7, fallen: ['valley', 'farbank', 'inkstone'], rank: rankOf(9), ...s });
  w.enemies = [];
  return w;
};
/** Lets things have happened in one step. */
const happen = (w: World, ...events: GameEvent[]) => {
  w.events = events;
  (w as unknown as { countDeeds(): void }).countDeeds();
  return w.events.flatMap((e) => (e.type === 'earned' ? [e.id] : []));
};

describe('swords and robes', () => {
  it('start with a plain one of each, and only change to what was earned, outside a fight', () => {
    const w = start({ earned: ['heron'] });
    expect(w.player.earned.sort()).toEqual(['heron', 'jacket', 'pole']);
    w.equip('broad');
    expect(w.player.sword).toBe('pole');
    w.equip('heron');
    expect(w.player.sword).toBe('heron');
    w.spawn('draft', w.player.x + 3, w.player.z).alert = true;
    w.equip('pole');
    expect(w.player.sword).toBe('heron');
  });

  it('outlast a save, and nothing else does', () => {
    const w = start({ earned: ALL, sword: 'broken', robe: 'undyed' });
    const again = new World(2, w.toSave());
    expect([again.player.sword, again.player.robe, again.player.earned.length]).toEqual(['broken', 'undyed', ALL.length]);
    const forged = start({ earned: ['gold'], sword: 'broken', robe: 'gold' });
    expect([forged.player.sword, forged.player.robe]).toEqual(['pole', 'jacket']);
  });

  it('have no trait before the tier that opens the choice', () => {
    const early = start({ earned: ALL, sword: 'broad', rank: rankOf(GEAR.swords) - 1 });
    const late = start({ earned: ALL, sword: 'broad', rank: rankOf(GEAR.swords) });
    expect(late.bonus.blade / early.bonus.blade).toBeCloseTo(1.2);
  });

  it('can all be earned, each by its own deed and once', () => {
    const w = start();
    const foe = (kind: 'sealer' | 'draft') => ({ type: 'stagger', enemy: w.spawn(kind, w.player.x, w.player.z).id }) as const;
    expect(happen(w, ...Array.from({ length: 5 }, () => foe('draft')))).toEqual([]);
    expect(happen(w, ...Array.from({ length: 5 }, () => foe('sealer')))).toEqual(['broad']);
    w.player.grounded = false;
    expect(happen(w, ...Array.from({ length: 8 }, () => ({ type: 'wall', side: 1 }) as const))).toEqual(['heron']);
    const back = { type: 'deflect', x: 0, y: 0, z: 0 } as const;
    expect(happen(w, ...Array(6).fill(back), { type: 'hurt', damage: 1 }, back)).toEqual([]);
    expect(happen(w, ...Array(6).fill(back))).toEqual(['broken']);
    w.spawn('draft', w.player.x + 3, w.player.z).alert = true;
    expect(happen(w, ...[1, 2, 3].map((technique) => ({ type: 'cast', technique }) as const))).toEqual(['sleeves']);
    expect(happen(w, { type: 'bossStart' }, { type: 'heal' }, { type: 'bossDown' })).toEqual([]);
    expect(happen(w, { type: 'bossStart' }, { type: 'bossDown' })).toEqual(['undyed']);
    const boss = w.spawn('copyist', w.player.x, w.player.z);
    w.boss = { enemy: boss, phase: 0, floor: 30 };
    expect(happen(w, ...Array(4).fill({ type: 'stagger', enemy: boss.id }))).toEqual(['blunt']);
    expect([...w.player.earned].sort()).toEqual([...ALL].sort());
    expect(happen(w, ...Array(7).fill(back))).toEqual([]);
  });

  it('do what they say', () => {
    const cut = (sword: GearId, air = false) => {
      const w = start({ earned: ALL, sword });
      const p = w.player;
      const e = w.spawn('sealer', p.x + Math.sin(p.yaw) * 1.6, p.z + Math.cos(p.yaw) * 1.6, p.y + 1);
      Object.assign(e, { state: 'chase', alert: true, rest: 9 });
      w.step({ ...idleInput(), yaw: p.yaw, attack: true });
      let steps = 0;
      if (air) p.grounded = false;
      for (; p.state === 'attack' && steps < 100; steps++) w.step({ ...idleInput(), yaw: p.yaw });
      return { steps, hurt: e.maxHp - e.hp, poise: e.poise };
    };
    const plain = cut('pole');
    expect(cut('broad').steps).toBeGreaterThan(plain.steps);
    expect(cut('broad').hurt).toBeGreaterThan(plain.hurt);
    expect(cut('heron').hurt).toBeLessThan(plain.hurt);
    expect(cut('blunt').hurt).toBeLessThan(plain.hurt);
    expect(cut('blunt').poise).toBeGreaterThan(plain.poise);

    for (const [robe, state] of [['jacket', 'heal'], ['undyed', 'hurt']] as const) {
      const w = start({ earned: ALL, robe });
      w.player.state = 'heal';
      w.player.safeTime = 0;
      damagePlayer(w, 5, w.player.x + 1, w.player.z, false);
      expect(w.player.state).toBe(state);
    }
    for (const [robe, pays] of [['undyed', 'intent'], ['jacket', 'qi']] as const) {
      const w = start({ earned: ALL, robe });
      const p = w.player;
      Object.assign(p, { state: 'guard', guardAge: 5, intent: 100, qi: 60, safeTime: 0 });
      damagePlayer(w, 20, p.x + Math.sin(p.yaw), p.z + Math.cos(p.yaw), false);
      expect(pays === 'intent' ? [p.qi, p.intent < 100] : [p.intent, p.qi < 60]).toEqual([pays === 'intent' ? 60 : 100, true]);
    }
    for (const [robe, state] of [['sleeves', 'dodge'], ['jacket', 'cast']] as const) {
      const w = start({ earned: ALL, robe });
      Object.assign(w.player, { state: 'cast', technique: 1, done: true, t: 0.3 });
      w.step({ ...idleInput(), dodge: true });
      expect(w.player.state).toBe(state);
    }
  });
});
