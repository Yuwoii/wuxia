import { describe, expect, it } from 'vitest';
import { GIFTS } from '../src/lore/ending';
import { YONG } from '../src/lore/yong';
import { Bot, SKILLS } from '../src/sim/bot';
import { rankOf } from '../src/sim/cultivation';
import { ENDING, GATE_OF_THE_NAME, penAt, STROKE_PATHS, strokeLength } from '../src/sim/ending';
import { PEAK } from '../src/sim/level';
import { CHAPTERS } from '../src/sim/regions';
import { epilogue, talk } from '../src/sim/story';
import { idleInput, type Save } from '../src/sim/types';
import { World } from '../src/sim/world';

const ALL = GIFTS.map((g) => g.id);
const start = (s: Partial<Save> = {}, seed = 1) => new World(seed, { ...CHAPTERS[2], region: 'valley', shrine: -1, realm: 7, bossDown: true, fallen: ['valley', 'farbank', 'inkstone'], rank: rankOf(9), ...s });
const climb = (w: World) => Object.assign(w.player, { x: PEAK.x, y: PEAK.top, z: PEAK.z, grounded: true });
/** Beats the boss of this painting at once. */
function rematch(w: World) {
  const a = w.region.arena!;
  Object.assign(w.player, { x: a.x, y: a.top, z: a.z });
  // A win holds the world still for a moment.
  for (let i = 0; i < 40 && !w.boss; i++) w.step(idleInput());
  const boss = w.boss!.enemy;
  boss.hp = 1;
  boss.state = 'stagger';
  w.hitEnemy(boss, 10, 0, false, true);
}

describe('the four treasures', () => {
  it('come from a rematch at the right depth, once, and only there', () => {
    for (const [region, id, tier] of [['valley', 'paper', 5], ['farbank', 'soot', 7], ['inkstone', 'stone', 9]] as const) {
      const w = start({ region, beacons: [0, 1, 2, 3, 4] });
      w.repaint((tier - 1) * 10 - 1);
      rematch(w);
      expect(w.player.treasures).toEqual([]);
      w.repaint((tier - 1) * 10);
      rematch(w);
      expect(w.player.treasures).toEqual([id]);
      expect(w.events.filter((e) => e.type === 'treasure').length).toBe(1);
      w.repaint((tier - 1) * 10);
      rematch(w);
      expect(w.player.treasures).toEqual([id]);
    }
  });

  it('makes the hero a little stronger, and stays in the save', () => {
    const [bare, rich] = [start(), start({ treasures: [...ALL, 'gold'] })];
    expect(rich.player.treasures).toEqual(ALL);
    expect(rich.realm.hp).toBeGreaterThan(bare.realm.hp);
    expect(rich.bonus.blade).toBeCloseTo(bare.bonus.blade * 1.05);
    expect(new World(1, rich.toSave()).player.treasures).toEqual(ALL);
  });

  it('ends with the brush from Young Tao, for whoever has the others and the tenth tier', () => {
    const tao = start().region.npcs.find((n) => n.id === 'porter')!;
    for (const [s, has] of [[{ treasures: ['paper', 'soot'] }, false], [{ treasures: ALL.slice(0, 3), rank: rankOf(9) - 1 }, false], [{ treasures: ALL.slice(0, 3) }, true]] as const) {
      const w = start({ ...s, treasures: [...s.treasures] });
      talk(w, tao);
      expect(w.player.treasures.includes('brush')).toBe(has);
    }
  });

  it('are pointed out one after another', () => {
    const w = start({ rank: rankOf(4) });
    expect(epilogue(w)?.text).toContain('repainted');
    w.repaint(40);
    expect(epilogue(w)?.text).toContain('Abbot Suchen');
    w.receive('paper');
    expect(epilogue(w)).toBeNull();
    const ready = start({ treasures: ALL });
    expect(epilogue(ready)).toMatchObject({ x: PEAK.x, z: PEAK.z });
  });
});

describe('the whole word', () => {
  it('has a way through every stroke that lies in its ink and on the peak', () => {
    STROKE_PATHS.forEach((path, n) => {
      const box = YONG[n].match(/\d+ \d+/g)!.map((s) => s.split(' ').map(Number));
      for (const { x, z } of path) {
        const [u, v] = [(x - PEAK.x) / ENDING.scale + 50, (z - PEAK.z) / ENDING.scale + 50];
        for (const [k, c] of [u, v].entries()) {
          expect(c).toBeGreaterThan(Math.min(...box.map((b) => b[k])) - 2);
          expect(c).toBeLessThan(Math.max(...box.map((b) => b[k])) + 2);
        }
        expect(Math.hypot(x - PEAK.x, z - PEAK.z)).toBeLessThan(PEAK.r - 3);
      }
      expect(penAt(n, 0)).toEqual(path[0]);
      expect(penAt(n, strokeLength(n)).x).toBeCloseTo(path.at(-1)!.x);
    });
  });

  it('waits for tier, bosses and treasures', () => {
    const can = (s: Partial<Save>) => {
      const w = start(s);
      climb(w);
      return w.nearby()?.kind === 'write';
    };
    expect(can({ treasures: ALL })).toBe(true);
    expect(can({ treasures: ALL.slice(1) })).toBe(false);
    expect(can({ treasures: ALL, rank: rankOf(9) - 1 })).toBe(false);
    expect(can({ treasures: ALL, finished: true })).toBe(false);
  });

  const write = (seed: number) => {
    const w = start({ treasures: ALL, vessels: Array(8).fill(10) }, seed);
    climb(w);
    w.interact();
    const bot = new Bot(w, SKILLS.steady, seed * 7);
    const seen: string[] = [];
    for (let t = 0; t < 60 * 900 && !w.finished; t++) {
      w.step(w.writing ? bot.think() : idleInput());
      for (const e of w.events) {
        if (e.type === 'stroke') seen.push(String(e.n));
        if (e.type === 'oldSelf') seen.push(e.down ? 'home' : 'back');
      }
    }
    return { w, seen };
  };

  it('can be written by a steady player, with every old self met once', () => {
    for (const seed of [1, 2]) {
      const { w, seen } = write(seed);
      expect(w.finished).toBe(true);
      expect(seen.filter((s) => /\d/.test(s)).join('')).toBe('01234567');
      expect(seen.filter((s) => s === 'home').length).toBe(3);
    }
  }, 60000);

  it('keeps its strokes when the hero falls or walks away', () => {
    const w = start({ treasures: ALL, written: 3, faced: 1 });
    climb(w);
    w.interact();
    expect(w.writing?.stroke).toBe(3);
    w.player.hp = 0;
    w.player.state = 'dead';
    w.player.t = 0;
    for (let i = 0; i < 200; i++) w.step(idleInput());
    expect(w.writing?.stroke).toBe(3);
    expect(w.player.y).toBeCloseTo(PEAK.top, 0);
    Object.assign(w.player, { x: 0, z: 172, y: 4 });
    w.step(idleInput());
    expect(w.writing).toBeNull();
    expect(new World(1, w.toSave()).written).toBe(3);
  });

  it('never goes back over an old self by falling', () => {
    const w = start({ treasures: ALL, written: 2 });
    climb(w);
    w.interact();
    w.step(idleInput());
    expect(w.writing?.self?.kind).toBe('abbot');
  });

  it('is followed by dinner, once', () => {
    const w = start({ treasures: ALL, finished: true });
    const cook = w.region.npcs.find((n) => n.id === 'cook')!;
    talk(w, cook);
    expect(w.events.at(-1)?.type).toBe('dinner');
    talk(w, cook);
    expect(w.events.at(-1)?.type).toBe('talk');
    expect(epilogue(w)).toBeNull();
  });
});

describe('the last gate', () => {
  it('opens only once the picture is finished', () => {
    for (const finished of [false, true]) {
      const w = start({ rank: GATE_OF_THE_NAME, insight: 1e300, finished });
      expect(w.sealed).toBe(!finished);
      expect(w.gateReady).toBe(finished);
    }
  });
});
