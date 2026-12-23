import { describe, expect, it } from 'vitest';
import type { EnemyKind } from '../src/sim/level';
import { ART, COMBO, FINISH, INTENT, RISE, SHADOW, TICK } from '../src/sim/tuning';
import { idleInput, type Enemy, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

/** The player on level ground, two metres south of one enemy that does nothing by itself. */
function duel(kind: EnemyKind = 'bandit', realm = 1, away = 2): { w: World; e: Enemy } {
  const w = new World(1, { version: 1, realm, essence: 0, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0 });
  w.enemies = [];
  const p = w.player;
  [p.x, p.z, p.yaw] = [-6, 176, Math.PI];
  p.y = w.floor(p.x, p.z, 50);
  const e = w.spawn(kind, p.x, p.z - away);
  e.state = 'chase';
  e.alert = true;
  e.rest = 99;
  return { w, e };
}
const run = (w: World, seconds: number, input: (t: number) => Partial<Input> = () => ({}), seen: string[] = []) => {
  for (let t = 0; t < seconds; t += TICK) {
    w.step({ ...idleInput(), yaw: Math.PI, ...input(t) });
    seen.push(...w.events.map((e) => e.type));
  }
  return seen;
};
const first = (t: number) => t < TICK / 2;
/** A blow from the enemy that lands after this many seconds. */
const blow = (w: World, e: Enemy, warn: number) =>
  w.addStrike({ shape: 'circle', x: w.player.x, y: w.player.y, z: w.player.z, yaw: 0, size: 1.6, spread: 0, warn, damage: 20, heavy: false, owner: e.id, kind: 'blade' });

describe('Five Forms', () => {
  it('runs through every cut for a player who keeps striking, and then starts over', () => {
    const { w } = duel('guardian');
    const forms: number[] = [];
    for (let t = 0; t < 5; t += TICK) {
      w.step({ ...idleInput(), attack: Math.floor(t * 60) % 8 === 0 });
      for (const e of w.events) if (e.type === 'swing') forms.push(e.combo);
    }
    expect(forms.slice(0, COMBO.length + 1)).toEqual([0, 1, 2, 3, 4, 0]);
  });
});

describe('Ink Shadow', () => {
  it('slows the world, but not the player, after a dodge at the last moment', () => {
    const { w, e } = duel();
    blow(w, e, 0.12);
    const seen = run(w, 0.3, (t) => ({ dodge: first(t), mx: 1 }));
    expect(seen).toContain('shadow');
    expect(seen).not.toContain('hurt');
    expect(w.pace).toBeLessThan(0.5);
    const before = e.t;
    run(w, 0.2);
    expect(e.t - before).toBeLessThan(0.1);
    run(w, SHADOW.slow + 0.2);
    expect(w.pace).toBe(1);
  });

  it('gives nothing for a dodge that came early, or for one from nothing', () => {
    for (const warn of [0.33, 9]) {
      const { w, e } = duel();
      blow(w, e, warn);
      expect(run(w, 0.45, (t) => ({ dodge: first(t), mx: 1 }))).not.toContain('shadow');
    }
  });

  it('lets the next strike flash behind the attacker', () => {
    const { w, e } = duel('guardian', 1, 4);
    blow(w, e, 0.1);
    run(w, 0.2, (t) => ({ dodge: first(t), mx: 1 }));
    const hp = e.hp;
    const seen = run(w, 0.4, (t) => ({ attack: first(t) }));
    expect(seen).toContain('flash');
    expect(e.hp).toBeLessThan(hp);
    // From south of it to north of it.
    expect(w.player.z).toBeLessThan(e.z);
  });
});

describe('Rising Dragon', () => {
  const hold = (t: number): Partial<Input> => ({ attack: first(t), attackHeld: true });

  it('throws a light enemy up and rises after it, when Strike is held', () => {
    const { w, e } = duel('bandit');
    e.hp = e.maxHp = 500;
    const ground = e.y;
    let top = 0;
    const seen = run(w, 0.9, (t) => {
      top = Math.max(top, e.y - ground);
      return hold(t);
    });
    expect(seen).toContain('rise');
    expect(top).toBeGreaterThan(2);
    expect(e.state).toBe('lifted');
    expect(w.player.grounded).toBe(false);
    run(w, 2.5);
    expect(e.y).toBeCloseTo(ground, 0);
    expect(e.state).not.toBe('lifted');
  });

  it('is not for a tap, nor for the Dust realm, and cannot lift a stone guardian', () => {
    expect(run(duel().w, 0.9, (t) => ({ attack: first(t), attackHeld: t < 0.1 }))).not.toContain('rise');
    expect(run(duel('bandit', 0).w, 0.9, hold)).not.toContain('rise');
    const { w, e } = duel('guardian');
    run(w, 0.9, hold);
    expect(e.state).not.toBe('lifted');
  });

  it('allows three cuts in the air, and the fourth is the plunge', () => {
    const { w, e } = duel('bandit');
    e.hp = e.maxHp = 900;
    const seen = run(w, RISE.hold + 2.2, (t) => (t < 0.7 ? hold(t) : { attack: Math.floor(t * 60) % 6 === 0 }));
    expect(seen.filter((s) => s === 'air').length).toBe(3);
    expect(seen).toContain('plunge');
  });
});

describe('Last Stroke', () => {
  it('ends an enemy on its knees, and nothing can touch the player meanwhile', () => {
    const { w, e } = duel('guardian', 1);
    w.stagger(e);
    const hp = e.hp;
    blow(w, e, 0.6);
    const seen = run(w, FINISH.time + 0.2, (t) => ({ attack: first(t) }));
    expect(seen).toContain('finish');
    expect(seen).not.toContain('hurt');
    expect(hp - e.hp).toBeGreaterThan(100);
  });

  it('comes once per fall for a boss, and not for every small fry', () => {
    const { w, e } = duel('abbot', 3);
    w.stagger(e);
    run(w, FINISH.time + 0.1, (t) => ({ attack: first(t) }));
    expect(e.state).not.toBe('stagger');
    const b = w.spawn('bandit', w.player.x + 1.5, w.player.z);
    w.stagger(b);
    expect(run(w, 0.3, (t) => ({ attack: first(t), mx: 0.06 }))).not.toContain('finish');
  });
});

describe('Sword Intent', () => {
  it('fills from fighting well and lets loose one great art', () => {
    const { w, e } = duel('guardian', 1, 6);
    e.hp = e.maxHp = 9000;
    expect(run(w, 0.2, (t) => ({ art: first(t) }))).not.toContain('art');
    w.gainIntent(INTENT.full - 1);
    w.hitEnemy(e, 1, 0, false);
    w.player.intent = INTENT.full;
    const hp = e.hp;
    const seen = run(w, ART.time + 1, (t) => ({ art: first(t) }));
    expect(seen).toContain('art');
    expect(hp - e.hp).toBeGreaterThan(250);
    expect(w.player.intent).toBeLessThan(INTENT.full);
    expect(w.player.state).toBe('move');
  });
});

describe('a button pressed while a hit holds the world still', () => {
  it('counts as soon as it moves again', () => {
    const { w } = duel('bandit', 3);
    w.freeze = 0.05;
    expect(run(w, 0.3, (t) => ({ technique: first(t) ? 1 : 0 }))).toContain('cast');
  });
});

describe('Treading Snow', () => {
  it('springs off an enemy that is right below', () => {
    const { w, e } = duel('bandit');
    const p = w.player;
    [p.x, p.z, p.y] = [e.x, e.z + 0.3, e.y + 2.3];
    [p.grounded, p.vy, p.jumps, p.coyote] = [false, -4, 2, 0];
    const seen = run(w, 0.05, (t) => ({ jump: first(t) }));
    expect(seen).toContain('tread');
    expect(p.vy).toBeGreaterThan(8);
    expect(e.state).toBe('stagger');
  });
});
