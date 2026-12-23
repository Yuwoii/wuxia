import { DEMON } from '../lore/fate';
import { damp, dist2, yawTo } from './math';
import { giveUp } from './mercy';
import type { SectId, TrialRule } from './sects';
import { PER_TIER } from './cultivation';
import { ENEMIES, REEL, TIER } from './tuning';
import type { EnemyKind } from './level';
import type { Enemy, GameEvent, Player } from './types';
import type { World } from './world';

/** Fights with a ring round them, that nobody dies of: the trial of a house, a rival with a question, and the heart demon. */

export const BOUT = { ring: 17, demonRing: 20, mercy: 0.5, bow: 1.4, demon: 2000, demonTier: 0.1, late: 0.35, ahead: 3.3, breaks: 3, again: 12 };

/** A habit that the demon counts on. */
export type Reading = 'left' | 'right' | 'late';

export interface Bout {
  kind: 'trial' | 'rival' | 'demon';
  sect?: SectId;
  rule: TrialRule;
  foes: Enemy[];
  x: number;
  z: number;
  t: number;
  /** Beaten, returned or endured so far. */
  count: number;
  /** Seconds since it was decided, or -1. */
  over: number;
  won: boolean;
  /** What the demon expects, how often that has been wrong, and the seconds until it has looked again. */
  readings: Reading[];
  wrong: number;
  blind: number;
}

/** What the player did lately, newest last. */
export type Habit = 'left' | 'right' | 'back' | 'deflect';

/** The strongest habits, as many as asked for. */
export function readHabits(habits: Habit[], most: number): Reading[] {
  const n = (h: Habit) => habits.filter((o) => o === h).length;
  const [l, r, back, d] = [n('left'), n('right'), n('back'), n('deflect')];
  const found: Reading[] = [];
  if (l + r >= 4 && Math.max(l, r) >= 0.6 * (l + r)) found.push(l > r ? 'left' : 'right');
  if (d >= 4 && d >= 0.5 * (d + l + r + back)) found.push('late');
  // Someone without a habit is still guessed at.
  if (!found.length) found.push(l >= r ? 'left' : 'right');
  return found.slice(0, most);
}

export function startBout(w: World, p: Player, over: Pick<Bout, 'kind' | 'rule'> & Partial<Bout>) {
  const { foes: kinds } = over.rule;
  const bout: Bout = { foes: [], x: p.x, z: p.z, t: 0, count: 0, over: -1, won: false, readings: [], wrong: 0, blind: 0, ...over };
  w.strikes = [];
  w.shots = [];
  kinds.forEach((kind: EnemyKind, i) => {
    // In front of the player, or wherever else there is room.
    const spread = (i - (kinds.length - 1) / 2) * 0.55;
    const open = [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4, Math.PI].map((a) => p.yaw + a + spread).find((a) => {
      const [x, z] = [p.x + Math.sin(a) * 6.5, p.z + Math.cos(a) * 6.5];
      const y = w.floor(x, z, p.y + 1);
      return !w.blocked(x, z, y, 2) && Math.abs(y - p.y) < 1.5 && y > 0.2;
    }) ?? p.yaw;
    const e = w.spawn(kind, p.x + Math.sin(open) * 6.5, p.z + Math.cos(open) * 6.5, p.y + 1);
    e.rank = p.rank;
    e.outline = false;
    if (kind === 'demon') e.hp = e.maxHp = Math.round(BOUT.demon * w.realm.power * (1 + BOUT.demonTier * Math.max(0, Math.floor(p.rank / PER_TIER) - 2)));
    // The stone is there to strike, not to be broken.
    if (over.rule.rule !== 'win') e.hp = e.maxHp = 1e7;
    e.tier = (w.realm.hp / 100 - 1) / TIER.damage;
    e.yaw = yawTo(e.x, e.z, p.x, p.z);
    e.state = 'chase';
    e.alert = true;
    e.rest = 1.4 + i * 0.5;
    bout.foes.push(e);
  });
  p.safeTime = Math.max(p.safeTime, 1);
  w.bout = bout;
  w.emit({ type: 'bout', kind: bout.kind });
}

const settle = (b: Bout, won: boolean) => {
  if (b.over >= 0) return;
  b.over = 0;
  b.won = won;
};

export function endBout(w: World) {
  const { bout } = w;
  if (!bout) return;
  const ids = bout.foes.map((e) => e.id);
  for (const id of ids) w.dropStrikes(id);
  w.shots = [];
  w.enemies = w.enemies.filter((e) => !bout.foes.includes(e));
  w.bout = null;
}

/** Whoever is beaten in a ring gives up instead of dying. */
export function yieldInBout(w: World, e: Enemy) {
  const b = w.bout!;
  e.hp = 1;
  giveUp(w, e);
  if (b.kind === 'demon') {
    e.leaving = false;
    e.why = 'demon';
    w.strikes = [];
    w.emit({ type: 'notice', text: DEMON.kneels });
    return;
  }
  e.leaving = true;
  b.count++;
  if (b.count >= b.foes.length) settle(b, true);
}

/** Instead of a death in the ring. */
export function loseBout(w: World, p: Player) {
  const b = w.bout;
  if (!b || b.over >= 0) return;
  p.hp = Math.max(1, p.hp, w.realm.hp * BOUT.mercy);
  p.safeTime = 1.5;
  settle(b, false);
}

/** The side of a dodge as the foe's opponent sees it. */
export function sideOf(p: Player, e: Enemy): Habit {
  const to = yawTo(p.fromX, p.fromZ, e.x, e.z);
  const [dx, dz] = [Math.sin(p.yaw), Math.cos(p.yaw)];
  const side = dx * Math.cos(to) - dz * Math.sin(to);
  return Math.abs(side) < 0.4 ? 'back' : side > 0 ? 'left' : 'right';
}

/** The demon strikes where it knows that the player will be. Called when it starts a cut that follows another. */
export function foresee(w: World, e: Enemy, p: Player) {
  const b = w.bout;
  if (!b || b.blind > 0) return;
  if (b.readings.includes('late') && e.attack!.name === 'cut2') {
    e.windup += BOUT.late;
    return;
  }
  const side = b.readings.find((r) => r !== 'late');
  if (!side) return;
  const to = yawTo(p.x, p.z, e.x, e.z) + (side === 'left' ? 1 : -1) * 1.45;
  w.addStrike({ shape: 'circle', x: p.x + Math.sin(to) * BOUT.ahead, y: p.y, z: p.z + Math.cos(to) * BOUT.ahead, yaw: 0, size: 1.9, spread: 0, warn: e.windup + 0.22, damage: w.force(e, e.attack!.damage * (1 + e.tier * TIER.damage)), heavy: false, owner: e.id, kind: 'brush' });
}

/** One tick. Says how it ended, once it has. */
export function stepBout(w: World, p: Player, dt: number, events: GameEvent[]): 'won' | 'lost' | null {
  const b = w.bout!;
  b.t += dt;
  if (b.over >= 0) {
    b.over += dt;
    for (const e of b.foes) w.dropStrikes(e.id);
    if (b.over < (b.won ? BOUT.bow : 0.4)) return null;
    endBout(w);
    return b.won ? 'won' : 'lost';
  }
  // Nobody leaves the ring.
  const ring = b.kind === 'demon' ? BOUT.demonRing : BOUT.ring;
  const d = dist2(p.x, p.z, b.x, b.z);
  if (d > ring) {
    p.x = damp(p.x, b.x + ((p.x - b.x) / d) * ring, 20, dt);
    p.z = damp(p.z, b.z + ((p.z - b.z) / d) * ring, 20, dt);
    if (d > ring + 9) loseBout(w, p);
  }
  if (p.state === 'dead') loseBout(w, p);
  if (b.kind === 'demon') {
    const e = b.foes[0];
    if ((b.blind -= dt) > 0 || e.state === 'yield') return null;
    for (const ev of events) {
      const reads = (r: Reading) => b.readings.includes(r);
      if (ev.type !== 'dodge' || (e.state !== 'windup' && e.state !== 'recover')) continue;
      const side = sideOf(p, e);
      if ((reads('left') && side === 'right') || (reads('right') && side === 'left') || (!reads('left') && !reads('right'))) b.wrong++;
    }
    if (b.wrong < BOUT.breaks) return null;
    b.wrong = 0;
    b.blind = BOUT.again;
    if (e.state !== 'stagger' && e.state !== 'lifted') w.stagger(e);
    w.emit({ type: 'notice', text: DEMON.broken });
    return null;
  }
  const { rule, need, seconds } = b.rule;
  for (const ev of events) {
    if (rule === 'return' && ev.type === 'deflect') b.count++;
    if (rule === 'endure') {
      if (ev.type === 'hurt') b.count++;
      if (ev.type === 'hit') settle(b, false);
    }
  }
  if (rule !== 'win' && b.count >= need) settle(b, true);
  if (b.t > seconds) settle(b, false);
  return null;
}

/** Heavy ones only sway when the cold takes them. */
export const firm = (e: Enemy) => e.kind in REEL || ENEMIES[e.kind].poise >= 150;
