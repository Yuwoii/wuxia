import { describe, expect, it } from 'vitest';
import { MASTERS } from '../src/lore/masters';
import { type ManualId } from '../src/sim/duels';
import type { EnemyKind } from '../src/sim/level';
import { CHAPTERS } from '../src/sim/regions';
import { COMBO, DUEL, ENEMIES, SHADOW, TICK } from '../src/sim/tuning';
import { idleInput, type Enemy, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

const visit = (id: string, manuals: string[] = []) => {
  const m = MASTERS.find((o) => o.id === id)!;
  const w = new World(3, { ...CHAPTERS.find((c) => c.region === m.region)!, realm: m.region === 'valley' ? 1 : m.region === 'farbank' ? 3 : 5, manuals });
  const npc = w.masters.find((n) => n.id === id)!;
  const p = w.player;
  Object.assign(p, { x: npc.x, z: npc.z - 2, y: w.floor(npc.x, npc.z - 2, 60), grounded: true });
  w.step(idleInput());
  p.safeTime = 0;
  return { w, p, npc, m };
};
const ask = (w: World) => {
  w.step({ ...idleInput(), interact: true });
  return w.events.map((e) => e.type);
};
const run = (w: World, seconds: number, input: (t: number) => Partial<Input> = () => ({})) => {
  const seen: string[] = [];
  for (let t = 0; t < seconds; t += TICK) {
    w.step({ ...idleInput(), ...input(t) });
    seen.push(...w.events.map((e) => e.type));
  }
  return seen;
};
const ids = MASTERS.map((m) => m.id);

describe('hidden masters', () => {
  it('stand on open ground with room for a duel', () => {
    for (const id of ids) {
      const { w, npc } = visit(id);
      const y = w.floor(npc.x, npc.z, 60);
      expect(w.enemies.filter((e) => Math.hypot(e.x - npc.x, e.z - npc.z) < 13).map((e) => e.kind), id).toEqual([]);
      let open = 0;
      for (let a = 0; a < 16; a++) for (const r of [3, 6, 9]) {
        const [x, z] = [npc.x + Math.sin((a / 16) * 6.283) * r, npc.z + Math.cos((a / 16) * 6.283) * r];
        const at = w.floor(x, z, y + 3);
        if (at > 0.4 && Math.abs(at - y) < 2.6 && !w.blocked(x, z, at, 1.7)) open++;
      }
      expect(open, id).toBeGreaterThan(40);
    }
  });

  it('greet first, and cross swords when asked again', () => {
    for (const id of ids) {
      const { w } = visit(id);
      expect(ask(w)).toContain('talk');
      expect(w.duel).toBeNull();
      expect(ask(w)).toContain('duel');
      expect(w.duel!.enemy.kind).toBe(id);
      expect(w.nearby()).toBeNull();
      expect(w.inCombat).toBe(true);
    }
  });

  it('give up their book when beaten, live, and the book is saved', () => {
    for (const id of ids) {
      const { w, npc } = visit(id);
      ask(w);
      ask(w);
      w.hitEnemy(w.duel!.enemy, 1e6, 0, true);
      const seen = run(w, DUEL.bow + 0.5);
      expect(seen).toContain('duelWon');
      expect(w.duel).toBeNull();
      expect([...w.manuals]).toEqual([id]);
      expect(w.enemies.some((e) => e.kind === id)).toBe(false);
      Object.assign(w.player, { x: npc.x, z: npc.z - 2 });
      expect(w.nearby()).toMatchObject({ kind: 'npc', npc: { id } });
      expect([...new World(1, JSON.parse(JSON.stringify(w.toSave()))).manuals]).toEqual([id]);
    }
  });

  it('take no life and no essence from a guest who loses', () => {
    const { w, p } = visit('leisandan');
    p.insight = 0.5;
    ask(w);
    ask(w);
    p.hp = 1;
    const e = w.duel!.enemy;
    w.addStrike({ shape: 'circle', x: p.x, y: p.y, z: p.z, yaw: 0, size: 3, spread: 0, warn: 0.05, damage: 50, heavy: true, owner: e.id, kind: 'blade' });
    expect(run(w, 0.3)).toContain('duelLost');
    expect(p.state).not.toBe('dead');
    expect(p.hp).toBeGreaterThan(w.realm.hp * 0.4);
    expect(p.insight).toBe(0.5);
    expect(w.manuals.size).toBe(0);
    expect(w.duel).toBeNull();
  });

  it('let nobody come between', () => {
    const { w, p } = visit('kuzhu');
    ask(w);
    ask(w);
    const wolf = w.spawn('wolf', p.x + 5, p.z);
    const [x, z] = [wolf.x, wolf.z];
    run(w, 2);
    expect([wolf.x, wolf.z]).toEqual([x, z]);
  });

  it('end the duel for a guest who walks away', () => {
    const { w, p } = visit('lubushu');
    ask(w);
    ask(w);
    p.x -= DUEL.leave + 2;
    p.y = w.floor(p.x, p.z, 60);
    expect(run(w, 0.1)).toContain('duelLost');
  });

  it('hold their ground, so that nobody loses by driving them back', () => {
    for (const m of MASTERS) {
      const { w } = visit(m.id);
      ask(w);
      ask(w);
      const { duel } = w;
      const e = duel!.enemy;
      Object.assign(e, { x: duel!.x + DUEL.hold + 6, rest: 99 });
      w.player.safeTime = 99;
      w.step(idleInput());
      expect(Math.hypot(e.x - duel!.x, e.z - duel!.z)).toBeLessThan(DUEL.hold + 0.01);
    }
  });

  it('use every move they have', () => {
    for (const id of ids) {
      const { w, p, npc } = visit(id);
      ask(w);
      ask(w);
      const seen = new Set<string>();
      for (let t = 0; t < 60; t += TICK) {
        p.hp = w.realm.hp;
        p.safeTime = 1;
        const far = 2 + 4 * (1 + Math.sin(t * 0.7));
        const { enemy } = w.duel!;
        [enemy.x, enemy.z] = [npc.x, npc.z];
        [p.x, p.z] = [npc.x + Math.sin(t * 0.3) * far, npc.z + Math.cos(t * 0.3) * far];
        p.y = w.floor(p.x, p.z, 60);
        w.step(idleInput());
        for (const e of w.events) if (e.type === 'windup') seen.add(e.name);
      }
      expect([...seen].sort(), id).toEqual(ENEMIES[id as EnemyKind].attacks.map((a) => a.name).sort());
    }
  });
});

describe('manuals', () => {
  const field = (manual?: ManualId) => {
    const { w, p } = visit('leisandan', manual ? [manual] : []);
    w.enemies = [];
    p.yaw = Math.PI;
    const add = (x: number, z: number, kind: EnemyKind = 'guardian') => {
      const e = w.spawn(kind, p.x + x, p.z + z);
      Object.assign(e, { state: 'chase', alert: true, rest: 99, hp: 5000, maxHp: 5000, homeX: e.x, homeZ: e.z });
      return e;
    };
    return { w, p, add };
  };

  it('一肩三擔 takes the last cut all the way round', () => {
    for (const manual of ['leisandan', undefined] as const) {
      const { w, add } = field(manual);
      add(0, -2.2);
      const behind = add(0, 2.6);
      const forms: number[] = [];
      for (let t = 0; t < 4 && !(forms.includes(COMBO.length - 1) && behind.hp < 5000); t += TICK) {
        w.step({ ...idleInput(), mz: -0.1, attack: Math.floor(t * 60) % 8 === 0 });
        for (const e of w.events) if (e.type === 'swing') forms.push(e.combo);
      }
      expect(behind.hp < 5000).toBe(!!manual);
    }
  });

  it('掃葉譜 throws back whoever stands behind the one who struck', () => {
    for (const manual of ['kuzhu', undefined] as const) {
      const { w, p, add } = field(manual);
      const [e, behind] = [add(0, -2), add(0.5, -5)];
      w.step({ ...idleInput(), guard: true });
      w.addStrike({ shape: 'circle', x: e.x, y: p.y, z: e.z, yaw: 0, size: 3, spread: 0, warn: 0.05, damage: 10, heavy: false, owner: e.id, kind: 'blade' });
      const seen = run(w, 0.4, () => ({ guard: true }));
      expect(seen).toContain('deflect');
      expect(behind.hp < 5000).toBe(!!manual);
    }
  });

  it('燕子三抄水 goes from head to head', () => {
    const { w, p, add } = field('yanjiu');
    const line: Enemy[] = [add(0, -3, 'bandit'), add(0, -10, 'bandit'), add(0, -17, 'bandit')];
    Object.assign(p, { x: line[0].x, z: line[0].z, y: line[0].y + 2.4, vy: -1, grounded: false, jumps: 2 });
    const trodden: number[] = [];
    for (let t = 0; t < 5; t += TICK) {
      const before = p.vy;
      w.step({ ...idleInput(), jump: before < 1 && line.some((e) => Math.hypot(e.x - p.x, e.z - p.z) < 1 && p.y - e.y < 3), jumpHeld: true });
      for (const e of w.events) if (e.type === 'tread') trodden.push(e.enemy);
      if (p.grounded) break;
    }
    expect(new Set(trodden).size).toBeGreaterThanOrEqual(3);
  });

  it('聽風譜 slows the world for longer when the eyes are elsewhere', () => {
    const slow = (yaw: number, manual?: ManualId) => {
      const { w, p, add } = field(manual);
      const e = add(0, -2, 'bandit');
      w.addStrike({ shape: 'circle', x: p.x, y: p.y, z: p.z, yaw: 0, size: 1.6, spread: 0, warn: 0.12, damage: 20, heavy: false, owner: e.id, kind: 'blade' });
      let most = 0;
      run(w, 0.4, (t) => {
        most = Math.max(most, w.slow);
        return { yaw, mx: 1, dodge: t > 0.05 && t < 0.07 };
      });
      return most;
    };
    expect(slow(Math.PI, 'liuwuxian')).toBeCloseTo(SHADOW.slow, 1);
    expect(slow(0, 'liuwuxian')).toBeGreaterThan(SHADOW.slow * 1.5);
    expect(slow(0)).toBeCloseTo(SHADOW.slow, 1);
  });

  it('退筆塚 lets the Last Stroke be drawn from farther off', () => {
    for (const manual of ['lubushu', undefined] as const) {
      const { w, add } = field(manual);
      const e = add(0, -8);
      w.stagger(e);
      const seen = run(w, 0.3, (t) => ({ attack: t < TICK / 2, mz: -0.1 }));
      expect(seen.includes('finish')).toBe(!!manual);
    }
  });
});
