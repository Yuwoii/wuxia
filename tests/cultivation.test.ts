import { describe, expect, it } from 'vitest';
import { TIERS, VESSELS } from '../src/lore/ranks';
import { atGate, brief, edge, effort, lesson, levelEffort, might, need, place, PER_TIER, rankOf, RANKS, stepInto, TIER_COUNT, TOP, worth } from '../src/sim/cultivation';
import { bonus, GIFT_LIMIT, noVessels, pointsAt, sound, soundCircuit, spent, VESSEL_COUNT, VESSEL_MAX, VESSEL_TEXT } from '../src/sim/meridians';
import { InkBot } from '../src/sim/inkbot';
import { Bot, SKILLS } from '../src/sim/bot';
import { CHAPTERS } from '../src/sim/regions';
import { GUARD, INSIGHT, TICK } from '../src/sim/tuning';
import { idleInput, type Save } from '../src/sim/types';
import type { EnemyKind } from '../src/sim/level';
import { TRIALS } from '../src/sim/trials';
import { type WayId, WAYS } from '../src/sim/ways';
import { EDGELESS, type TwistId, TWISTS } from '../src/sim/twists';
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
    for (const r of ranks.slice(1)) expect(might(r)).toBeGreaterThan(might(r - 1) * 1.02);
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
    expect([100, 9999, 10000, 34200, 1e8, 2.5e13, 1e20].map(brief)).toEqual(['100', '9999', '10K', '34.2K', '100M', '25T', '100Qi']);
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
    const w = start({ rank: 29, shrine: 0, realm: 3 });
    w.gainInsight(need(29) / worth(29) + 200);
    expect(atGate(w.player.rank)).toBe(true);
    expect(w.gateReady).toBe(true);
    const kept = w.player.insight;
    w.enemies = [];
    w.step({ ...idleInput(), interact: true });
    expect(w.tribulation?.gate).toBe(true);
    for (let t = 0; t < 20 && w.tribulation; t += TICK) {
      w.player.hp = w.realm.hp;
      w.step(idleInput());
    }
    expect(w.player.realm).toBe(3);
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
    for (const c of CHAPTERS) for (const rank of [0, 40, 300]) {
      const w = start({ ...c, rank });
      for (const e of w.enemies) expect(e.rank).toBeLessThanOrEqual(w.player.rank);
    }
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
    expect(w.realm.hp).toBe(106);
    w.empty();
    expect(w.points).toBe(3);
    expect(w.player.hp).toBeLessThanOrEqual(w.realm.hp);
  });

  it('mix with gifts from elsewhere', () => {
    const w = start({ rank: 8, vessels: [3] });
    w.gifts.push(() => ({ hp: 2, mend: 0.1, cling: true }));
    w.measure();
    expect([w.realm.hp, w.bonus.mend, w.bonus.cling]).toEqual([170, 0.1, true]);
  });

  it('do not let many gifts multiply each other', () => {
    const w = start();
    for (let i = 0; i < 20; i++) w.gifts.push(() => ({ blade: 1.2, hurt: 0.8 }));
    w.measure();
    expect(w.bonus.blade).toBeCloseTo(GIFT_LIMIT.factor);
    expect(w.bonus.hurt).toBeCloseTo(1 / GIFT_LIMIT.factor);
  });

  it('are held fast in a fight', () => {
    const w = start({ rank: 8 });
    w.enemies[0].alert = true;
    Object.assign(w.player, { x: w.enemies[0].x, z: w.enemies[0].z });
    expect(w.inCombat).toBe(true);
    w.fill(0, 1);
    w.fillEvenly();
    expect(spent(w.player.vessels)).toBe(0);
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
    expect(w.boss?.enemy.rank).toBe(272);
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

describe('what a repainting pays', () => {
  const win = (deepest: Record<string, number>, twist: TwistId | null = null, recent: string[] = ['inkstone plain']) => {
    const w = beaten({ shrine: 1, depth: 94, deepest, twist, recent });
    const { arena } = w.region;
    Object.assign(w.player, { x: arena!.x, z: arena!.z, y: arena!.top });
    w.step(idleInput());
    const from = w.events.length;
    w.hitEnemy(w.boss!.enemy, 1e12, 0, true, true);
    return w.events.slice(from).reduce((sum, e) => sum + (e.type === 'insight' ? e.amount : 0), 0) / lesson(284, w.player.rank);
  };

  it('is a mark for a new depth, and little for the same boss again', () => {
    expect(win({ inkstone: 94 })).toBeCloseTo(INSIGHT.boss, 0);
    expect(win({ inkstone: 93 })).toBeCloseTo(INSIGHT.boss + INSIGHT.first * levelEffort(284), 0);
  });

  it('falls faster than their might for foes below the player', () => {
    expect(lesson(100, 100)).toBe(worth(100));
    expect(lesson(130, 100)).toBe(worth(130));
    expect(lesson(70, 100) / worth(100)).toBeCloseTo(0.1, 6);
  });
});

describe('twists', () => {
  const painted = (twist: TwistId, more: Partial<Save> = {}) => {
    const w = beaten({ rank: TOP - 5, twist, depth: 190, ...more });
    w.enemies = [];
    return w;
  };
  const near = (w: World, kind: EnemyKind, d = 3) => {
    const e = w.spawn(kind, w.player.x, w.player.z + d, w.player.y + 1);
    e.alert = true;
    return e;
  };

  it('are learned tier by tier, kept in the save, and never touch the story', () => {
    for (const t of TWISTS) {
      expect(beaten({ rank: t.tier * PER_TIER - 1 }).knows(t.id), t.id).toBe(false);
      expect(beaten({ rank: t.tier * PER_TIER }).knows(t.id), t.id).toBe(true);
    }
    const w = beaten({ rank: TOP });
    w.repaint(100, 'night');
    expect(start(w.toSave()).rule).toBe('night');
    w.repaint(null, 'night');
    expect(w.rule).toBeNull();
  });

  it('pay a little more when they are not among the last few', () => {
    const w = beaten({ rank: TOP });
    const seen = ([null, 'night', 'splash', 'seals', null, null] as const).map((t) => (w.repaint(100, t), w.fresh));
    expect(seen).toEqual([true, true, true, true, true, false]);
  });

  it('splash: whoever falls leaves two droplets, and droplets leave nothing', () => {
    const w = painted('splash');
    w.hitEnemy(near(w, 'draft'), 1e12, 0, true, true);
    const left = w.enemies.filter((e) => e.state !== 'dead');
    expect(left.map((e) => e.kind)).toEqual(['droplet', 'droplet']);
    for (const e of left) w.hitEnemy(e, 1e12, 0, true, true);
    expect(w.enemies.filter((e) => e.state !== 'dead')).toEqual([]);
  });

  it('seals: the ground burns twice', () => {
    const w = painted('seals');
    w.hitEnemy(near(w, 'draft'), 1e12, 0, true, true);
    expect(w.strikes.length).toBe(2);
  });

  it('outline: only a foe that strikes or reels can be cut', () => {
    const w = painted('outline');
    const e = near(w, 'wolf');
    w.hitEnemy(e, 50, 0, false);
    expect(e.hp).toBe(e.maxHp);
    w.stagger(e);
    w.hitEnemy(e, 50, 0, false);
    expect(e.hp).toBeLessThan(e.maxHp);
  });

  it('edgeless: blades hardly cut', () => {
    const cut = (twist: TwistId) => {
      const w = painted(twist);
      const e = near(w, 'guardian');
      w.hitEnemy(e, 100, 0, false);
      return e.maxHp - e.hp;
    };
    expect(cut('edgeless') / cut('seals')).toBeCloseTo(EDGELESS.share, 1);
  });

  it('breath: kills give qi and health, herbs do nothing', () => {
    const w = painted('breath', { herbs: 5 });
    const p = w.player;
    [p.hp, p.qi] = [10, 0];
    for (let i = 0; i < 60; i++) w.step({ ...idleInput(), heal: i === 0 });
    expect([p.herbs, p.qi, p.hp]).toEqual([5, 0, 10]);
    w.hitEnemy(near(w, 'draft'), 1e12, 0, true, true);
    expect(p.qi).toBeGreaterThan(20);
    expect(p.hp).toBeGreaterThan(10);
  });

  it('thunder: lightning strikes foes too', () => {
    const w = painted('thunder');
    const e = near(w, 'guardian', 1);
    for (let i = 0; i < 400 && e.hp === e.maxHp; i++) w.step(idleInput());
    expect(e.hp).toBeLessThan(e.maxHp);
  });

  it('night: one that has not seen the player can be finished at once', () => {
    const w = painted('night');
    const e = near(w, 'draft');
    e.alert = false;
    expect(w.kneels(e)).toBe(true);
    e.alert = true;
    expect(w.kneels(e)).toBe(false);
  });

  it('guests: every region can hold every guest', () => {
    for (const region of ['valley', 'farbank', 'inkstone'] as const) {
      const w = beaten({ region, rank: TOP - 5, depth: 190, twist: 'guests', shrine: 0 });
      const plain = beaten({ region, rank: TOP - 5, depth: 190, shrine: 0 });
      expect(w.enemies.length).toBe(plain.enemies.length);
      expect(w.enemies.map((e) => e.kind)).not.toEqual(plain.enemies.map((e) => e.kind));
      for (let i = 0; i < 120; i++) w.step(idleInput());
    }
  });
});

describe('trials', () => {
  it('has a different one for every gate', () => {
    expect(TRIALS.length).toBe(TIER_COUNT - 1);
    expect(new Set(TRIALS.map((t) => JSON.stringify([t.shapes, t.hot, t.shrink]))).size).toBe(TRIALS.length);
  });

  it.each(TRIALS.map((t, i) => [t.name, i] as const))('%s can be weathered', (_, i) => {
    let won = 0;
    for (let seed = 1; seed <= 6; seed++) {
      const w = new World(seed, { ...CHAPTERS[2], region: 'valley', realm: Math.min(7, i + 1), shrine: 0, fallen: ['valley'], rank: i * PER_TIER + PER_TIER - 1, insight: 1e30, finished: true });
      const s = w.region.shrines[0];
      w.enemies = [];
      Object.assign(w.player, { x: s.x, z: s.z + 2, essence: 0 });
      w.interact();
      expect(w.tribulation?.trial).toBe(i);
      const bot = new Bot(w, SKILLS.steady, seed);
      while (w.tribulation && w.player.state !== 'dead') w.step(bot.think());
      if (w.player.rank >= (i + 1) * PER_TIER) won++;
    }
    expect(won).toBeGreaterThanOrEqual(3);
  });
});

describe('the circuit', () => {
  it('lets the great knot work only where there is a place, and gives a place to a vessel that has just filled', () => {
    expect(soundCircuit(undefined, [25], 2 * PER_TIER - 1)).toEqual([]);
    const later = beaten({ rank: 90, vessels: [25] });
    expect(later.bonus.cling).toBe(true);
    later.link(0);
    expect(later.bonus.cling).toBe(false);
  });

  it('keeps old saves whole, and never holds more than its places', () => {
    const full = Array(8).fill(25);
    expect(beaten({ rank: TOP, vessels: full }).player.circuit).toEqual([0, 1, 2]);
    const w = beaten({ rank: TOP, vessels: full, circuit: [5, 7] });
    expect(w.player.circuit).toEqual([5, 7]);
    w.link(0);
    w.link(3);
    expect(w.player.circuit).toEqual([7, 0, 3]);
    w.empty();
    expect(w.player.circuit).toEqual([]);
  });
});

describe('ways', () => {
  const taught = (id: WayId, more: Partial<Save> = {}) => {
    const w = beaten({ rank: TOP - 5, depth: 190, ways: WAYS.map((way) => way.options.findIndex((o) => o.id === id)), ...more });
    w.enemies = [];
    w.player.yaw = 0;
    return w;
  };
  const put = (w: World, kind: EnemyKind, x: number, z: number) => {
    const e = w.spawn(kind, w.player.x + x, w.player.z + z, w.player.y + 1);
    Object.assign(e, { alert: true, rest: 99, hp: 1e9, maxHp: 1e9 });
    return e;
  };
  const run = (w: World, ticks: number, input: (k: number) => object = () => ({})) => {
    const seen = [];
    for (let k = 0; k < ticks; k++) {
      w.step({ ...idleInput(), ...input(k) });
      seen.push(...w.events);
    }
    return seen;
  };

  it('open with their tiers, are kept, and cannot change in a fight', () => {
    const w = start({ rank: PER_TIER });
    expect(w.waysWaiting).toBe(1);
    w.chooseWay(1, 0);
    w.chooseWay(0, 2);
    expect(w.player.ways).toEqual([2, -1, -1, -1]);
    expect(start(w.toSave()).follows('tide')).toBe(true);
    Object.assign(w.enemies[0], { alert: true, x: w.player.x, z: w.player.z });
    w.chooseWay(0, 1);
    expect(w.player.ways[0]).toBe(2);
    expect(start({ rank: 0, ways: [1, 1, 1, 1] }).player.ways).toEqual([-1, -1, -1, -1]);
  });

  it('Gathered Force: a stroke held back lands harder', () => {
    const blow = (hold: boolean) => {
      const w = taught('held');
      const e = put(w, 'guardian', 0, 2.5);
      Object.assign(w.player, { state: 'attack', combo: 4, t: 0, done: false, charge: 0 });
      run(w, 110, () => ({ attackHeld: hold }));
      return 1e9 - e.hp;
    };
    expect(blow(true) / blow(false)).toBeGreaterThan(1.25);
  });

  it('Unbroken Sword: a dodge keeps the chain', () => {
    for (const [id, combo] of [['chain', 2], ['tide', 0]] as const) {
      const w = taught(id);
      Object.assign(w.player, { state: 'attack', combo: 1, t: 0.2, done: true });
      const seen = run(w, 45, (k) => ({ dodge: k === 0, attack: k === 32 }));
      expect(seen.find((e) => e.type === 'swing'), id).toMatchObject({ combo });
    }
  });

  it('Tide Pull: the third stroke draws foes in', () => {
    const w = taught('tide');
    const e = put(w, 'draft', 0, 6);
    Object.assign(w.player, { state: 'attack', combo: 2, t: 0, done: false });
    run(w, 40);
    expect(e.z - w.player.z).toBeLessThan(4.5);
  });

  const missed = (id: WayId) => {
    const w = taught(id);
    const e = put(w, 'draft', 0, 2);
    Object.assign(w.player, { state: 'dodge', t: 0.05, fromX: w.player.x, fromZ: w.player.z, shadowWait: 0 });
    w.addStrike({ shape: 'circle', x: w.player.x, y: w.player.y, z: w.player.z, yaw: 0, size: 4, spread: 0, warn: 0, damage: 5, heavy: false, owner: e.id, kind: 'blade' });
    return { w, e, seen: run(w, 3) };
  };

  it('Ink Burst, Stolen Momentum and Shadow Decoy: each makes something else of a dodge at the last moment', () => {
    const a = missed('burst');
    expect(a.w.slow).toBeGreaterThan(0);
    expect(run(a.w, 90).some((e) => e.type === 'inkburst')).toBe(true);
    const b = missed('broken');
    expect(b.w.slow).toBeLessThanOrEqual(0);
    expect(b.seen.some((e) => e.type === 'stagger')).toBe(true);
    const c = missed('decoy');
    c.w.player.x += 8;
    expect(c.w.seenBy(c.e).x).not.toBe(c.w.player.x);
    run(c.w, 700);
    expect(c.w.seenBy(c.e)).toBe(c.w.player);
  });

  it('Returning, Still and Full Moon: each sends the Crescent another way', () => {
    const hits = (id: WayId, kind: EnemyKind = 'guardian') => {
      const w = taught(id);
      const e = put(w, kind, 0, 9);
      return { w, e, n: run(w, 260, (k) => ({ technique: k === 0 ? 1 : 0 })).filter((x) => x.type === 'hit').length };
    };
    expect(hits('tide').n).toBe(1);
    expect(hits('back').n).toBe(2);
    expect(hits('stay').n).toBeGreaterThan(4);
    const w = taught('broad');
    w.addShot({ kind: 'arrow', x: w.player.x, y: w.player.y + 1, z: w.player.z + 9, vx: 0, vy: 0, vz: 0, friendly: false, damage: 1, poise: 0, radius: 0.2, life: 9 });
    run(w, 70, (k) => ({ technique: k === 0 ? 1 : 0 }));
    expect(w.shots.some((s) => s.kind === 'arrow')).toBe(false);
  });

  const guarded = (id: WayId, heavy: boolean, early: boolean) => {
    const w = taught(id);
    const e = put(w, 'guardian', 0, 2);
    w.player.safeTime = 0;
    if (early) run(w, 40, () => ({ guard: true }));
    const hp = w.player.hp;
    w.addStrike({ shape: 'circle', x: w.player.x, y: w.player.y, z: w.player.z + 1, yaw: 0, size: 4, spread: 0, warn: 0.05, damage: 20, heavy, owner: e.id, kind: 'blade' });
    run(w, 8, () => ({ guard: true }));
    return { w, e, lost: hp - w.player.hp };
  };

  it('Sword Counter, Walking Guard and Mountain Guard: each makes something else of the guard', () => {
    const a = guarded('blade', false, false);
    expect(a.lost).toBe(0);
    expect(run(a.w, 20, (k) => ({ attack: k === 1 })).find((x) => x.type === 'swing')).toMatchObject({ combo: 2 });
    const pace = (id: WayId) => {
      const w = taught(id);
      run(w, 40, () => ({ guard: true, mx: 1 }));
      return Math.hypot(w.player.vx, w.player.vz);
    };
    expect(pace('walk')).toBeGreaterThan(pace('blade') * 1.4);
    expect(guarded('mountain', true, true).lost).toBeLessThan(guarded('blade', true, true).lost);
    expect(guarded('mountain', true, false).e.state).toBe('stagger');
  });

  it('add up: a tapped guard only blocks, and one that kneels gets up again', () => {
    const w = taught('blade');
    run(w, 12, (k) => ({ guard: k < 6 || k > 8 }));
    expect(w.player.guardAge).toBeGreaterThan(GUARD.most);
    const e = put(w, 'draft', 0, 2);
    w.stagger(e);
    let up = 0;
    for (; up < 200 && e.state === 'stagger'; up++) {
      if (up % 6 === 0) w.hitEnemy(e, 1, 60, false);
      w.step(idleInput());
    }
    expect(up).toBeLessThan(150);
  });
});
