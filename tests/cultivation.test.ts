import { describe, expect, it } from 'vitest';
import { TIERS, VESSELS } from '../src/lore/ranks';
import { atGate, count, edge, effort, might, need, place, PER_TIER, rankOf, RANKS, stepInto, TIER_COUNT, TOP, worth } from '../src/sim/cultivation';
import { bonus, noVessels, pointsAt, sound, spent, VESSEL_COUNT, VESSEL_MAX, VESSEL_TEXT } from '../src/sim/meridians';
import { InkBot } from '../src/sim/inkbot';
import { SKILLS } from '../src/sim/bot';
import { CHAPTERS } from '../src/sim/regions';
import { TICK } from '../src/sim/tuning';
import { idleInput, type Save } from '../src/sim/types';
import { World } from '../src/sim/world';

const ranks = Array.from({ length: RANKS }, (_, i) => i);
const start = (s: Partial<Save> = {}) => new World(1, { version: 1, realm: 0, essence: 0, herbs: 3, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0, rank: 0, ...s });
const beaten = (s: Partial<Save> = {}) => start({ ...CHAPTERS[2], realm: 7, fallen: ['valley', 'farbank', 'inkstone'], rank: 283, ...s });

describe('the ladder', () => {
  it('has 20 tiers of 10 levels of 3 grades, each with a name', () => {
    expect(RANKS).toBe(600);
    expect(TIERS.length).toBe(TIER_COUNT);
    expect(new Set(TIERS.map((t) => t.han)).size).toBe(TIER_COUNT);
    for (const r of ranks) {
      const { tier, level, grade } = place(r);
      expect(rankOf(tier, level, grade)).toBe(r);
    }
  });

  it('makes every step stronger, a level more than a grade, and every tier ten times the last', () => {
    for (const r of ranks.slice(1)) expect(might(r)).toBeGreaterThan(might(r - 1) * 1.03);
    expect(edge(3, 2)).toBeGreaterThan(edge(2, 1));
    for (let r = 0; r + PER_TIER < RANKS; r++) expect(edge(r + PER_TIER, r)).toBeCloseTo(10, 6);
    expect(edge(TOP, TOP)).toBe(1);
  });

  it('asks for more within a tier, and for less right after a breakthrough', () => {
    for (const r of ranks.slice(1, TOP)) {
      if (stepInto(r) === 'tier') expect(effort(r)).toBeLessThan(effort(r - 1));
      else expect(effort(r)).toBeGreaterThan(effort(r - 1));
    }
    expect(need(TOP)).toBe(Infinity);
  });

  it('writes numbers in units of ten thousand', () => {
    expect([100, 9999, 10000, 34200, 1e8, 2.5e13, 1e20].map(count)).toEqual(['100', '9999', '1萬', '3.42萬', '1億', '25兆', '1垓']);
  });

  it('gives exactly the points that fill all vessels', () => {
    expect(pointsAt(TOP)).toBe(VESSEL_COUNT * VESSEL_MAX);
    expect([VESSELS.length, VESSEL_TEXT.length]).toEqual([VESSEL_COUNT, VESSEL_COUNT]);
  });
});

describe('climbing', () => {
  it('goes through several ranks at once and loses nothing', () => {
    const w = start();
    const costs = need(0) + need(1) + need(2);
    w.gainInsight(costs + 1);
    expect(w.player.rank).toBe(3);
    expect(w.player.insight).toBeCloseTo(1, 5);
    expect(w.points).toBe(2);
  });

  it('stops at the gate of a tier, keeps what comes in, and goes on after the storm', () => {
    const w = start({ rank: 29, shrine: 0 });
    w.gainInsight(need(29) / worth(29) + 200);
    expect(atGate(w.player.rank)).toBe(true);
    expect(w.gateReady).toBe(true);
    const kept = w.player.insight;
    w.enemies = [];
    w.step({ ...idleInput(), interact: true });
    expect(w.tribulation?.gate).toBe(true);
    w.player.realm = 0;
    for (let t = 0; t < 20 && w.tribulation; t += TICK) {
      w.player.hp = w.realm.hp;
      w.step(idleInput());
    }
    expect(w.player.realm).toBe(0);
    expect(w.player.rank).toBeGreaterThan(30);
    expect(w.player.insight).toBeLessThan(kept);
  });

  it('takes nothing away on death', () => {
    const w = start({ rank: 40, insight: 7 });
    w.player.hp = 0;
    w.player.state = 'dead';
    for (let t = 0; t < 4; t += TICK) w.step(idleInput());
    expect(w.player.state).not.toBe('dead');
    expect([w.player.rank, w.player.insight]).toEqual([40, 7]);
  });

  it('survives a save, and lets old saves in', () => {
    const w = beaten({ insight: 12, vessels: [5, 4, 3, 2, 1, 0, 0, 0], depth: 90, deepest: { valley: 12 } });
    const again = new World(1, JSON.parse(JSON.stringify(w.toSave())));
    expect([again.player.rank, again.player.insight, again.player.vessels, again.depth, again.deepest]).toEqual([283, 12, [5, 4, 3, 2, 1, 0, 0, 0], 90, { valley: 12 }]);
    const { rank, ...old } = w.toSave();
    expect(rank).toBe(283);
    expect(new World(1, { ...old, insight: undefined, vessels: undefined }).player.rank).toBeGreaterThan(0);
  });
});

describe('might in a fight', () => {
  const wound = (rank: number, foe: number) => {
    const w = start({ rank });
    const e = w.spawn('guardian', 0, 0);
    e.rank = foe;
    w.hitEnemy(e, 10, 0, false);
    return e.maxHp - e.hp;
  };

  it('changes nothing between equals, at any height', () => {
    expect(wound(0, 0)).toBe(wound(500, 500));
    const w = beaten();
    const e = w.enemies[0];
    e.rank = w.player.rank;
    expect(w.force(e, 17)).toBe(17);
  });

  it('counts both ways', () => {
    expect(wound(30, 0)).toBeGreaterThan(wound(0, 0) * 8);
    expect(wound(0, 30)).toBeLessThan(wound(0, 0) / 5);
    const w = start({ rank: 30 });
    const e = w.spawn('bandit', 0, 0);
    e.rank = 0;
    expect(w.force(e, 100)).toBeCloseTo(10, 5);
  });

  it('never sets a foe above the player in the story', () => {
    for (const c of CHAPTERS) for (const rank of [0, 40, 300]) for (const e of start({ ...c, rank }).enemies) expect(e.rank).toBeLessThanOrEqual(rank);
  });

  it('leaves speed and jumps alone', () => {
    const [low, high] = [beaten({ rank: 0 }), beaten({ rank: TOP, vessels: Array(8).fill(25) })];
    expect([high.realm.run, high.realm.walk]).toEqual([low.realm.run, low.realm.walk]);
  });
});

describe('vessels', () => {
  it('are plain without points', () => {
    for (const [k, v] of Object.entries(bonus(noVessels()))) expect([0, 1, false], k).toContain(v);
  });

  it('open with the realms and take only the points that are there', () => {
    const w = start({ rank: 8 });
    w.fill(1, 5);
    expect(spent(w.player.vessels)).toBe(0);
    w.fill(0, 99);
    expect(w.player.vessels[0]).toBe(3);
    expect(w.realm.hp).toBe(109);
    w.empty();
    expect(w.points).toBe(3);
    expect(w.player.hp).toBeLessThanOrEqual(w.realm.hp);
  });

  it('mix with gifts from elsewhere', () => {
    const w = start({ rank: 8, vessels: [3] });
    w.gifts.push(() => ({ hp: 2, mend: 0.1, cling: true }));
    w.measure();
    expect([w.realm.hp, w.bonus.mend, w.bonus.cling]).toEqual([218, 0.1, true]);
  });

  it('do not believe a save that spent too much', () => expect(spent(sound([25, 25, 25], 8))).toBe(3));

  it('let the first one hold on to life once between rests', () => {
    const w = beaten({ vessels: [25, 0, 0, 0, 0, 0, 0, 0] });
    const p = w.player;
    const strike = () => {
      p.safeTime = 0;
      w.addStrike({ shape: 'circle', x: p.x, y: p.y, z: p.z, yaw: 0, size: 3, spread: 0, warn: 0, damage: 99999, heavy: true, owner: 0, kind: 'blade' });
      for (let i = 0; i < 6; i++) w.step(idleInput());
    };
    w.enemies = [];
    strike();
    expect(p.hp).toBe(1);
    strike();
    expect(p.state).toBe('dead');
  });
});

describe('repainting', () => {
  it('is only for beaten regions, and no further than a tier above', () => {
    expect(start().repaint(3)).toBe(false);
    const w = beaten();
    w.repaint(500);
    expect(w.deep).toBe(w.deepestAllowed);
    const ranks = w.enemies.map((e) => e.rank);
    expect(Math.min(...ranks)).toBeGreaterThanOrEqual(w.deep! * 3);
  });

  it('brings the boss back once for every rest, and remembers the deepest win', () => {
    const w = beaten({ shrine: 1 });
    w.repaint(90);
    const { arena } = w.region;
    const enter = () => {
      Object.assign(w.player, { x: arena!.x, z: arena!.z, y: arena!.top });
      w.step(idleInput());
    };
    enter();
    expect(w.boss?.enemy.rank).toBe(273);
    w.hitEnemy(w.boss!.enemy, 1e9, 0, true, true);
    expect(w.deepest.inkstone).toBe(90);
    enter();
    expect(w.boss).toBeNull();
    w.repaint(null);
    enter();
    expect(w.boss).toBeNull();
  });

  it('can be beaten by a bot at its own rank', () => {
    const w = beaten({ shrine: 1, depth: 94, vessels: Array(8).fill(11) });
    const bot = new InkBot(w, SKILLS.steady, 31);
    let won = false;
    while (w.time < 600 && !won) {
      w.step(bot.think());
      won = w.events.some((e) => e.type === 'bossDown');
    }
    expect(won).toBe(true);
  });
});
