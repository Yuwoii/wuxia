import { type Gift, GIFTS, OLD_SELVES } from '../lore/ending';
import { SPINES } from '../lore/yong';
import { PER_TIER, place } from './cultivation';
import { type EnemyKind, PEAK, type Region } from './level';
import { clamp, dist2 } from './math';
import type { Bonus } from './meridians';
import { ENEMIES, INSIGHT, REALMS, TRIBULATION } from './tuning';
import { NATIVE } from './twists';
import type { Enemy, Player } from './types';
import type { World } from './world';

/**
 * The end of the story: three rematches that each give a treasure, and then 永, written whole on the peak by running its strokes.
 * docs/LORE.md says why it goes like this. The words are in src/lore/ending.ts.
 */

export type TreasureId = Gift['id'];

/** The last rank before the tier that is a signature. */
export const GATE_OF_THE_NAME = 19 * PER_TIER - 1;

export const ENDING = {
  /** The tier, counted from 0, at which the word can be written. */
  tier: 9,
  /** Metres to one part in a hundred of the word. */
  scale: 0.42,
  /** How near the hero has to be for the ink to follow. */
  reach: 2.4,
  /** An old self comes once this many strokes stand. */
  selves: [2, 4, 6],
  /** Their health, as a share of what they had as a boss, and what the friend who steps in gives back. */
  health: 0.3, help: 0.35,
  /** Seconds between bolts at the first stroke and at the last. */
  gap: [1.9, 1.15],
  /** Quiet seconds after somebody has spoken. */
  pause: 3.2,
};

const FROM: Record<Region['id'], TreasureId> = { valley: 'paper', farbank: 'soot', inkstone: 'stone' };
const gift = (id: TreasureId) => GIFTS.find((g) => g.id === id)!;

/** What a boss gives who was beaten in a painting this many levels deep. */
export function treasureOf(region: Region['id'], deep: number): TreasureId | null {
  const id = FROM[region];
  return place(deep * 3).tier + 1 >= gift(id).tier ? id : null;
}

export const soundTreasures = (v: unknown): TreasureId[] => (Array.isArray(v) ? GIFTS.filter((g) => v.includes(g.id)).map((g) => g.id) : []);

/** Paper is the body, ink the qi, the stone the mind, and the brush the hand. */
const GIVES: Record<TreasureId, Partial<Bonus>> = { paper: { hp: 1.06 }, soot: { qi: 1.1 }, stone: { insight: 1.08 }, brush: { blade: 1.05, art: 1.05 } };
export const TREASURE_TEXT: Record<TreasureId, string> = { paper: '+6% health', soot: '+10% qi', stone: '+8% insight', brush: '+5% blade and techniques' };

export function treasureGifts(p: Player): Partial<Bonus> {
  return Object.assign({}, ...p.treasures.map((id) => GIVES[id]));
}

/** The porter has the brush ready, once there is something to write with it. */
export const brushWaits = (w: World) => {
  const { treasures, rank } = w.player;
  return !treasures.includes('brush') && treasures.length === GIFTS.length - 1 && place(rank).tier >= ENDING.tier;
};

export interface Writing {
  /** The stroke under the brush, 0 to 7, and the metres of it that are written. */
  stroke: number;
  along: number;
  t: number;
  next: number;
  bolts: number;
  self: Enemy | null;
  pause: number;
}

const at = ([x, y]: [number, number]) => ({ x: PEAK.x + (x - 50) * ENDING.scale, z: PEAK.z + (y - 50) * ENDING.scale });
/** The way of each stroke over the peak, read from the south. */
export const STROKE_PATHS = SPINES.map((s) => s.map(at));
export const strokeLength = (n: number) => STROKE_PATHS[n].reduce((sum, a, i, all) => (i ? sum + dist2(a.x, a.z, all[i - 1].x, all[i - 1].z) : 0), 0);

/** The place that many metres along a stroke. */
export function penAt(n: number, along: number) {
  const path = STROKE_PATHS[n];
  let left = along;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]];
    const d = dist2(a.x, a.z, b.x, b.z);
    if (left <= d) return { x: a.x + ((b.x - a.x) * left) / d, z: a.z + ((b.z - a.z) * left) / d };
    left -= d;
  }
  return path[path.length - 1];
}

/** Everything is in hand for the whole word. */
export const readyToWrite = (w: World) => {
  const { treasures, rank } = w.player;
  return !w.finished && treasures.length === GIFTS.length && place(rank).tier >= ENDING.tier && w.fallen.size >= 3;
};

export function canWrite(w: World) {
  const p = w.player;
  return w.region.id === 'valley' && !w.writing && !w.boss && readyToWrite(w) && dist2(p.x, p.z, PEAK.x, PEAK.z) < 6 && Math.abs(p.y - PEAK.top) < 3;
}

/** Begins at the first stroke that does not stand yet. `again` is for someone who was struck down and is carried back up. */
export function beginWriting(w: World, again = false) {
  const p = w.player;
  if (again) {
    p.x = PEAK.x;
    p.z = PEAK.z + PEAK.r - 6;
    p.y = PEAK.top;
    p.yaw = Math.PI;
    w.safe = { x: p.x, y: p.y, z: p.z };
  }
  w.writing = { stroke: w.written, along: 0, t: 0, next: 1.6, bolts: 0, self: null, pause: again ? 1.5 : 0 };
  w.emit({ type: 'write', stroke: w.written });
}

/** What was given up comes back in outline, to ask whether it was meant. */
function comeBack(w: World, writing: Writing) {
  const p = w.player;
  const kind = OLD_SELVES[w.faced].boss as EnemyKind;
  // It rises across the peak from the hero, and is brought up to the hero's realm.
  const side = Math.atan2(PEAK.x - p.x, PEAK.z - p.z);
  const e = w.spawn(kind, PEAK.x + Math.sin(side) * 9, PEAK.z + Math.cos(side) * 9, PEAK.top + 2);
  const [native, now] = [REALMS[NATIVE[kind]!], w.realm];
  e.outline = true;
  e.rank = p.rank;
  e.tough = Math.max(1, now.power / native.power);
  e.brawn = Math.max(1, REALMS[p.realm].hp / native.hp);
  e.hp = e.maxHp = Math.round(ENEMIES[kind].hp * ENDING.health * e.tough);
  e.alert = true;
  e.rest = 2.6;
  e.yaw = side + Math.PI;
  writing.self = e;
  w.strikes = [];
  w.emit({ type: 'oldSelf', n: w.faced, down: false });
}

export function stepWriting(w: World, dt: number) {
  const { writing } = w;
  const p = w.player;
  // Whoever falls gets up on the peak, so the writing goes on from there.
  if (!writing || p.state === 'dead') return;
  if (dist2(p.x, p.z, PEAK.x, PEAK.z) > PEAK.r + 8 || Math.abs(p.y - PEAK.top) > 16) {
    w.enemies = w.enemies.filter((e) => e !== writing.self);
    w.strikes = [];
    w.writing = null;
    w.emit({ type: 'notice', text: 'You lay the brush down. The strokes that stand will wait.' });
    return;
  }
  writing.t += dt;
  if (writing.self) {
    if (writing.self.state !== 'dead') return;
    writing.self = null;
    writing.pause = ENDING.pause;
    p.hp = Math.min(w.realm.hp, p.hp + w.realm.hp * ENDING.help);
    w.emit({ type: 'oldSelf', n: w.faced, down: true });
    w.faced++;
    return;
  }
  if ((writing.pause -= dt) > 0) return;
  if (w.faced < ENDING.selves.length && w.written >= ENDING.selves[w.faced]) {
    comeBack(w, writing);
    return;
  }
  const length = strokeLength(writing.stroke);
  for (let ahead = penAt(writing.stroke, writing.along); writing.along < length && dist2(p.x, p.z, ahead.x, ahead.z) < ENDING.reach && p.y < PEAK.top + 2.5;) {
    writing.along = Math.min(length, writing.along + 0.2);
    ahead = penAt(writing.stroke, writing.along);
  }
  if (writing.along >= length) {
    const n = writing.stroke;
    w.written = n + 1;
    w.emit({ type: 'stroke', n });
    if (w.written === SPINES.length) {
      finish(w);
      return;
    }
    writing.stroke++;
    writing.along = 0;
    // Heaven answers every stroke with a ring to get out of.
    const turn = w.rng() * 6.283;
    for (let i = 0; i < 7; i++) bolt(w, p.x + Math.sin(turn + (i / 7) * 6.283) * 6, p.z + Math.cos(turn + (i / 7) * 6.283) * 6, 1.3, 2.1);
    writing.next = writing.t + 1.8;
    return;
  }
  if (writing.t < writing.next) return;
  const [slow, fast] = ENDING.gap;
  writing.next = writing.t + slow + (fast - slow) * (writing.stroke / (SPINES.length - 1));
  // One where the hero is or will be, and every third time some along the way still to be written.
  const lead = w.rng() < 0.5 ? 0.6 : 0;
  bolt(w, p.x + p.vx * lead, p.z + p.vz * lead);
  if (++writing.bolts % 3 === 0) for (let m = writing.along + 3; m < length; m += 4.5) {
    const to = penAt(writing.stroke, m);
    bolt(w, to.x, to.z, 1.1 + (m - writing.along) * 0.03, 2);
  }
}

function bolt(w: World, x: number, z: number, warn = TRIBULATION.warn, size = TRIBULATION.strikeRadius) {
  if (dist2(x, z, PEAK.x, PEAK.z) > PEAK.r) return;
  w.addStrike({ shape: 'circle', x, y: PEAK.top, z, yaw: 0, size, spread: 0, warn, damage: Math.round(w.realm.hp * clamp(TRIBULATION.damageShare * 0.85, 0, 1)), heavy: false, owner: 0, kind: 'lightning' });
}

function finish(w: World) {
  const p = w.player;
  w.writing = null;
  w.finished = true;
  w.strikes = [];
  p.hp = w.realm.hp;
  p.qi = w.realm.qi;
  w.emit({ type: 'whole' });
  w.gainInsight(INSIGHT.story);
}
