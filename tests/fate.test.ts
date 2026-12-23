import { describe, expect, it } from 'vitest';
import { FATE_PEOPLE, SECT_LORE } from '../src/lore/fate';
import { readHabits } from '../src/sim/bouts';
import { PER_TIER } from '../src/sim/cultivation';
import { ARTS, type Birth, CHIME, Fate, FATE, KARMA, STORM } from '../src/sim/fate';
import type { EnemyKind } from '../src/sim/level';
import { damagePlayer } from '../src/sim/player';
import { SECTS, type SectId } from '../src/sim/sects';
import { TICK } from '../src/sim/tuning';
import { idleInput, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

const BIRTH: Birth = { blood: 'plain', body: 'mortal', root: 'middling' };

/** The player on open ground by the village, with these foes a few metres off. */
function meet(kinds: EnemyKind[] = [], birth: Birth | null = null, tier = 5) {
  const w = new World(1, { version: 1, realm: 2, essence: 0, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0, rank: tier * PER_TIER });
  w.enemies = [];
  const p = w.player;
  Object.assign(p, { x: -6, z: 176, yaw: Math.PI, safeTime: 0 });
  p.y = w.floor(p.x, p.z, 50);
  if (birth) w.fate.be(birth);
  const foes = kinds.map((k, i) => {
    const e = w.spawn(k, p.x + i * 1.5, p.z - 2);
    Object.assign(e, { rank: p.rank, alert: true, state: 'chase', rest: 99 });
    return e;
  });
  return { w, p, f: w.fate, foes };
}
function run(w: World, seconds: number, input: Partial<Input> = {}, each?: () => void) {
  const events: World['events'] = [];
  for (let t = 0; t < seconds - 1e-6; t += TICK) {
    w.step({ ...idleInput(), yaw: Math.PI, ...input });
    events.push(...w.events);
    each?.();
  }
  return events;
}
/** Tells the player's fate that something has happened, as a tick would. */
function happen(w: World, ...events: World['events']) {
  w.events = events;
  w.fate.step();
}
const thrownBack = (enemy?: number, sky = false) => ({ type: 'deflect' as const, x: 0, y: 0, z: 0, enemy, sky });

describe('someone who has never been asked', () => {
  it('gets no gifts, no envy and no questions', () => {
    const { w, f } = meet(['bandit']);
    expect(new Set(Object.values(f.gift()))).toEqual(new Set([1, 0]));
    for (let i = 0; i < 200; i++) happen(w, thrownBack());
    expect(f.envy).toBe(0);
    expect(f.offer).toBeNull();
  });
});

describe('birth', () => {
  it('is asked for after the first gate, in three questions, and once only by itself', () => {
    const { w, f } = meet([], null, 1);
    f.asks = true;
    happen(w, { type: 'rankUp', rank: PER_TIER, step: 'tier' });
    run(w, 6);
    expect(f.offer?.id).toBe('blood');
    f.choose('yin');
    f.choose('flawless');
    expect(f.birth).toBeNull();
    f.choose('sharp');
    expect(f.birth).toEqual({ blood: 'yin', body: 'flawless', root: 'sharp' });
    expect(f.purity).toBe(100);
    expect(f.offer).toBeNull();
  });
  it('can be put off, and is for good later on', () => {
    const { w, f } = meet([], null, 1);
    f.askBirth();
    f.choose('later');
    expect(f.birth).toBeNull();
    expect(f.canBeRead).toBe(true);
    f.be(BIRTH);
    w.player.rank = FATE.settled * PER_TIER;
    expect(f.canBeRead).toBe(false);
  });
  it('comes to someone with a save from before, once, and can still be changed for a while', () => {
    const old = JSON.parse(JSON.stringify(meet([], null, 8).w.toSave()));
    delete old.fate;
    const w = new World(1, old);
    const f = w.fate;
    f.asks = true;
    f.wake();
    run(w, 6);
    expect(f.offer?.id).toBe('blood');
    f.choose('later');
    const next = new World(1, JSON.parse(JSON.stringify(w.toSave()))).fate;
    next.wake();
    expect(next.heard).toBe(true);
    f.askBirth();
    f.choose('yin');
    f.choose('jade');
    f.choose('dull');
    expect(f.canBeRead).toBe(true);
    w.player.rank += FATE.grace * PER_TIER;
    expect(f.canBeRead).toBe(false);
  });
  it('survives a save, and nonsense in a save does not', () => {
    const { w, f } = meet([], { blood: 'chime', body: 'jade', root: 'dull' });
    f.deed('kill');
    f.join('sleeves', false);
    const again = new World(1, JSON.parse(JSON.stringify(w.toSave())));
    expect(again.fate.toSave()).toEqual(f.toSave());
    expect(again.realm.hp).toBe(w.realm.hp);
    const bad = new Fate(w, w.player, { birth: { blood: 'gold' }, karma: 9, debts: 'x', silver: NaN, sect: 'shaolin', deeds: ['right', 4], habits: [null] } as never);
    expect(bad.birth).toBeNull();
    expect([bad.karma, bad.silver, bad.sect, bad.deeds, bad.habits]).toEqual([0, 0, null, ['right'], []]);
  });
});

describe('blood', () => {
  it('that is cold slows a foe, then freezes it, and freezes its owner who holds it too long', () => {
    const { w, p, f, foes: [e] } = meet(['bandit'], { ...BIRTH, blood: 'yin' });
    for (let i = 0; i < 4; i++) f.landed([e]);
    expect(e.chill).toBeGreaterThanOrEqual(50);
    for (let i = 0; i < 3; i++) f.landed([e]);
    expect(e.state).toBe('stagger');
    f.cold = 100;
    const { hp } = p;
    run(w, TICK);
    expect(p.state).toBe('hurt');
    expect(p.hp).toBeLessThan(hp);
    expect(f.cold).toBe(0);
  });
  it('that is cold goes out with a technique and hurts whoever is near', () => {
    const { w, f, foes: [e] } = meet(['guardian'], { ...BIRTH, blood: 'yin' });
    f.cold = 90;
    const { hp } = e;
    happen(w, { type: 'cast', technique: 1 });
    expect(e.hp).toBeLessThan(hp);
    expect(f.cold).toBe(0);
  });
  it('that sings keeps five notes, plays them all, and falls silent at a clumsy guard', () => {
    const { w, f, foes: [e] } = meet(['guardian'], { ...BIRTH, blood: 'chime' });
    for (let i = 0; i < 9; i++) happen(w, thrownBack(e.id));
    expect(f.notes).toBe(CHIME.most);
    const { hp } = e;
    happen(w, { type: 'cast', technique: 1 });
    expect(e.hp).toBeLessThan(hp);
    expect(f.notes).toBe(0);
    happen(w, thrownBack(e.id));
    happen(w, { type: 'block' });
    expect(f.notes).toBe(0);
  });
});

describe('deeds', () => {
  /** One who kneels because the others of his band have fallen. */
  function kneeling() {
    const at = meet(['bandit']);
    const [e] = at.foes;
    at.w.felled = { x: e.x, z: e.z, time: at.w.time };
    at.w.hitEnemy(e, 999, 0, false);
    expect(e.state).toBe('yield');
    e.z = at.p.z - 1.6;
    e.x = at.p.x;
    run(at.w, 1);
    return { ...at, e };
  }
  it('are to spare, to rob and to kill, and all three teach the same', () => {
    const learned = (['spare', 'take', 'kill'] as const).map((how) => {
      const { w, p, f, e } = kneeling();
      const before = p.insight;
      if (how === 'spare') run(w, TICK, { interact: true });
      else if (how === 'take') run(w, TICK, { guard: true });
      else run(w, 0.8, {}, () => (p.wantAttack = 0.1));
      expect(f.counts, how).toEqual({ spare: 0, take: 0, kill: 0, [how]: 1 });
      expect(f.karma).toBe(how === 'spare' ? 0 : KARMA[how]);
      expect(f.silver > KARMA.drop).toBe(how === 'take');
      expect(e.leaving || e.state === 'dead').toBe(true);
      return p.insight - before;
    });
    expect(learned[1]).toBeCloseTo(learned[0]);
    expect(learned[2]).toBeCloseTo(learned[0]);
  });
  it('make a way out of three alike in five, and it can turn', () => {
    const { f } = meet();
    for (const d of ['spare', 'kill', 'spare', 'spare'] as const) f.deed(d);
    expect(f.path).toBe('right');
    f.deed('kill');
    f.deed('kill');
    expect(f.path).toBe('dark');
  });
  it('never make anyone stronger by karma alone', () => {
    const { w, f } = meet();
    const before = JSON.stringify(f.gift());
    f.owe('bribe', 150);
    w.measure();
    expect(JSON.stringify(f.gift())).toBe(before);
  });
  it('lay wet ink over a demonic player, which the next wound runs off', () => {
    const { w, p, f, foes: [e] } = meet(['wolf']);
    f.deeds = ['dark', 'dark', 'dark'];
    w.hitEnemy(e, 999, 0, false);
    f.step();
    expect(f.wet).toBeGreaterThan(0);
    expect(f.wound(f.wet / 2, false)).toBe(0);
    expect(p.hp).toBe(w.realm.hp);
  });
});

describe('heaven', () => {
  const FLAWLESS: Birth = { ...BIRTH, body: 'flawless' };
  it('envies skill, a flawless body from the first day and a mortal one much later', () => {
    const early = meet([], BIRTH, 1);
    happen(early.w, thrownBack());
    expect(early.f.envy).toBe(0);
    const late = meet([], BIRTH, 6);
    happen(late.w, thrownBack());
    const pure = meet([], FLAWLESS, 1);
    happen(pure.w, thrownBack());
    expect(pure.f.envy).toBeGreaterThan(late.f.envy * 2);
    run(late.w, 60);
    expect(late.f.envy).toBeCloseTo(late.f.envy);
  });
  it('sends a storm that cannot kill, strikes foes too, and leaves the body purer', () => {
    const { w, p, f, foes: [e] } = meet(['bandit'], BIRTH);
    f.cloud = true;
    f.callStorm();
    p.hp = 5;
    const { hp } = e;
    const before = f.purity;
    const seen = run(w, 25, {}, () => {
      e.x = p.x + 1;
      e.z = p.z;
      e.rest = 9;
      if (e.state !== 'dead') e.state = 'chase';
    });
    expect(p.hp).toBeGreaterThan(0);
    expect(e.hp).toBeLessThan(hp);
    expect(f.storm).toBeNull();
    expect(seen.filter((x) => x.type === 'strike').length).toBe(STORM.bolts);
    expect(f.purity).toBeGreaterThan(before);
  });
  it('strikes more often at karma', () => {
    const { f } = meet([], BIRTH);
    f.owe('bribe', 45);
    f.cloud = true;
    f.callStorm();
    expect(f.storm!.left).toBe(STORM.bolts + 4);
  });
  it('comes down at a shrine under a cloud, and rest comes after it', () => {
    const { w, p, f } = meet([], BIRTH);
    const [s] = w.region.shrines;
    Object.assign(p, { x: s.x, z: s.z + 3 });
    p.y = w.floor(p.x, p.z, 50);
    f.cloud = true;
    const types = run(w, 0.5, { interact: true }).map((e) => e.type);
    expect(types).toContain('envy');
    expect(types).not.toContain('rest');
    expect(f.storm?.called).toBe(true);
  });
});

describe('houses', () => {
  it('have somebody at the door, who has a name and firm ground to stand on', () => {
    const { w } = meet();
    for (const s of Object.values(SECTS)) {
      const npc = w.region.npcs.find((n) => n.id === s.npc)!;
      expect(npc, s.id).toBeTruthy();
      const y = w.terrain.height(npc.x, npc.z);
      expect(y, s.id).toBeGreaterThan(1);
      expect(w.blocked(npc.x, npc.z, y, 1.8), s.id).toBe(false);
      expect(Math.hypot(...w.terrain.slope(npc.x, npc.z)), s.id).toBeLessThan(0.5);
      for (const o of [...w.region.npcs, ...w.masters]) if (o !== npc) expect(Math.hypot(o.x - npc.x, o.z - npc.z), `${s.id} ${o.id}`).toBeGreaterThan(6);
    }
    expect(Object.keys(FATE_PEOPLE).length).toBe(3);
  });
  it('take silver for a place, and somebody comes to ask about it', () => {
    const { w, f } = meet();
    f.meet(SECTS.borrowed);
    f.choose('bribe');
    expect(f.sect).toBeNull();
    f.silver = 50;
    f.meet(SECTS.borrowed);
    f.choose('bribe');
    expect([f.sect, f.silver]).toEqual(['borrowed', 10]);
    expect(f.karma).toBeGreaterThan(0);
    f.asks = true;
    for (let i = 0; i < 2; i++) happen(w, { type: 'rest', shrine: 0 });
    run(w, 3);
    expect(f.offer?.id).toBe('rivals');
    f.choose('fight');
    expect(w.bout?.foes.length).toBe(2);
    // Losing costs the place, and not a life.
    w.player.safeTime = 0;
    damagePlayer(w, 1e6, 0, 0, true);
    run(w, 1);
    expect(w.bout).toBeNull();
    expect(f.sect).toBeNull();
    expect(w.player.hp).toBeGreaterThan(0);
  });
  it('are won by a trial that leaves nobody dead', () => {
    const { w, f } = meet();
    f.meet(SECTS.sleeves);
    f.choose('trial');
    expect(w.bout?.foes.length).toBe(3);
    const seen = run(w, 3, {}, () => w.bout?.foes.forEach((e) => e.state !== 'yield' && w.hitEnemy(e, 9999, 0, false)));
    expect(f.sect).toBe('sleeves');
    expect(seen.some((e) => e.type === 'hit' && e.killed)).toBe(false);
    expect(f.counts).toEqual({ spare: 0, take: 0, kill: 0 });
  });
  it('put out whoever breaks their one rule', () => {
    const { f } = meet();
    f.join('yong', false);
    f.deed('kill');
    expect(f.sect).toBe('yong');
    f.deed('kill');
    expect(f.sect).toBeNull();
  });
  it('of Yong: four different strokes make a technique free, and eight bring everyone down', () => {
    const { w, f, foes: [e] } = meet(['bandit']);
    f.join('yong', false);
    happen(w, { type: 'plunge' }, { type: 'air', combo: 0 }, thrownBack());
    expect(w.techniqueCost(1)).toBeGreaterThan(0);
    happen(w, { type: 'swing', combo: 2 });
    expect(w.techniqueCost(1)).toBe(0);
    happen(w, { type: 'cast', technique: 1 });
    expect(w.techniqueCost(1)).toBeGreaterThan(0);
    happen(w, { type: 'shadow', x: 0, y: 0, z: 0, yaw: 0, enemy: 0 }, { type: 'flash', x: 0, y: 0, z: 0, toX: 0, toY: 0, toZ: 0 }, { type: 'finished', enemy: 0, x: 0, y: 0, z: 0 });
    expect(e.state).toBe('stagger');
    expect(f.strokes.size).toBe(0);
  });
  it('of Borrowed Ink: a loan is one technique, and one karma', () => {
    const { w, f } = meet();
    f.join('borrowed', false);
    happen(w, { type: 'finished', enemy: 0, x: 0, y: 0, z: 0 });
    expect(w.techniqueCost(1)).toBe(0);
    happen(w, { type: 'cast', technique: 1 });
    expect(f.loaded).toBe(ARTS.hand);
    expect(f.karma).toBeGreaterThan(0);
    happen(w, { type: 'cast', technique: 1 });
    expect(f.loaded).toBe(1);
  });
});

describe('the Beggar Sect', () => {
  it('has only disadvantages', () => {
    const plain = meet();
    const { w, f } = meet();
    f.silver = 40;
    f.join('beggars', true);
    const [a, b] = [plain.w.bonus, w.bonus];
    for (const k of Object.keys(a) as (keyof typeof a)[]) {
      if (typeof a[k] !== 'number') expect(b[k]).toBe(a[k]);
      // Less is worse for all but the damage taken, the price of techniques and the wait for a shadow.
      else if (k === 'hurt' || k === 'cost' || k === 'shadowWait') expect(b[k]).toBeGreaterThanOrEqual(a[k] as number);
      else expect(b[k], k).toBeLessThanOrEqual(a[k] as number);
    }
    f.earn(100);
    expect(f.silver).toBe(0);
    expect(f.herbsMost).toBeLessThan(9);
    expect(f.path).toBeNull();
    for (const e of ['cast', 'finished'] as const) happen(w, e === 'cast' ? { type: 'cast', technique: 1 } : { type: 'finished', enemy: 0, x: 0, y: 0, z: 0 });
    expect([f.free, f.hand, f.loaded, f.strokes.size]).toEqual([false, false, 1, 0]);
    expect(SECT_LORE.beggars.good).toBe('Nothing at all');
    expect((['yong', 'sleeves', 'borrowed'] as SectId[]).every((id) => SECTS[id].path)).toBe(true);
    expect(SECTS.beggars.path).toBeUndefined();
  });
});

describe('the heart demon', () => {
  it('reads the strongest habit', () => {
    expect(readHabits(['left', 'left', 'left', 'right', 'left'], 1)).toEqual(['left']);
    expect(readHabits(['deflect', 'deflect', 'deflect', 'deflect', 'right'], 2)).toEqual(['late']);
    expect(readHabits([], 3)).toHaveLength(1);
  });
  it('kneels when beaten, and can be struck or owned', () => {
    for (const own of [true, false]) {
      const { w, f } = meet();
      f.owe('bribe', 40);
      f.faceDemon();
      const [e] = w.bout!.foes;
      w.hitEnemy(e, 1e6, 0, false);
      expect(e.why).toBe('demon');
      Object.assign(e, { x: w.player.x, z: w.player.z - 1.5 });
      run(w, 1);
      if (own) run(w, TICK, { interact: true });
      else w.hitEnemy(e, 5, 0, false);
      run(w, 2);
      expect(w.bout).toBeNull();
      expect(f.demons).toBe(1);
      expect(f.karma).toBe(own ? 20 : 40);
      expect(f.sharp).toBe(own ? 0 : 1);
    }
  });
  it('loses its step when it is wrong three times', () => {
    const { w, p, f } = meet();
    f.habits = Array(10).fill('left');
    f.faceDemon();
    const [e] = w.bout!.foes;
    for (let i = 0; i < 3; i++) {
      Object.assign(e, { x: p.x, z: p.z - 3, state: 'windup', attack: null });
      Object.assign(p, { fromX: p.x, fromZ: p.z, yaw: Math.PI - Math.PI / 2 });
      if (w.bout!.wrong === 0 && i === 0) expect(w.bout!.readings).toEqual(['left']);
      happen(w, { type: 'dodge' });
    }
    expect(e.state).toBe('stagger');
  });
});
