import { MASTERS } from '../lore/masters';
import { HAILS, PLEAS, THANKS } from '../lore/mercy';
import { TIERS } from '../lore/ranks';
import { place, PER_TIER } from './cultivation';
import type { EnemyKind } from './level';
import { angleDelta, dampAngle, dist2, yawTo } from './math';
import { ENEMIES } from './tuning';
import type { Enemy, Player } from './types';
import type { World } from './world';

/** Those who know when they are beaten: people kneel, and beasts run. Paper, stone and ink do not know it. */
const KNEEL: EnemyKind[] = ['bandit', 'archer'];
const RUN: EnemyKind[] = ['wolf', 'moth'];

export const MERCY = {
  /** How far a runaway gets before it is gone, and the seconds it has at most. */
  gone: 34, time: 9,
  /** Someone left on the knees gets up again when nobody is this near. */
  alone: 24,
  /** From here the spared are within reach. */
  reach: 3,
  /** Seconds from the word of mercy to the first step away. */
  rise: 0.7,
  /** The last of a band gives up below this share of health, if others fell near him not long ago. */
  health: 0.35, near: 30, lately: 45,
  /** The sword stays still for so long when he kneels, so that a running combo does not kill him. */
  stay: 0.8,
  /** Seconds he waits for an answer. */
  patience: 5,
};

export const kneels = (e: Enemy) => e.state === 'yield' && !e.leaving;

/** Whether a foe is a whole tier below the player, and would rather not. */
export const outgrown = (w: World, e: Enemy) =>
  !w.boss && !w.tribulation && !w.duel && !w.writing && !w.bout && (KNEEL.includes(e.kind) || RUN.includes(e.kind)) && e.rank <= w.player.rank - PER_TIER;

/** Whether this is the last one standing of a band that has lost others. */
export function lastOfBand(w: World, e: Enemy) {
  if (!KNEEL.includes(e.kind) || w.boss || w.tribulation || w.duel || w.writing || w.bout || !w.felled) return false;
  if (w.time - w.felled.time > MERCY.lately || dist2(e.x, e.z, w.felled.x, w.felled.z) > MERCY.near) return false;
  return !w.enemies.some((o) => o !== e && KNEEL.includes(o.kind) && o.state !== 'dead' && o.state !== 'yield' && dist2(o.x, o.z, e.x, e.z) < MERCY.near);
}

/** The last of a band throws down his sword, and `by` holds the stroke. */
export function begForLife(w: World, e: Enemy, by: Player) {
  giveUp(w, e);
  e.last = true;
  w.felled = null;
  if (w.inCombat) return;
  by.stay = MERCY.stay;
  by.wantAttack = 0;
}

/** What someone on the knees teaches, whichever way it ends. */
const learn = (w: World, e: Enemy) => w.gainInsight(ENEMIES[e.kind].essence * w.teaches * e.tough ** 0.75, e.rank);

/** Ends the fight for one foe, who kneels or runs. */
export function giveUp(w: World, e: Enemy) {
  if (e.state === 'dead' || e.state === 'yield') return;
  e.state = 'yield';
  e.t = 0;
  e.alert = false;
  e.attack = null;
  e.leap = undefined;
  e.dash = e.poise = 0;
  e.leaving = !KNEEL.includes(e.kind);
  w.dropStrikes(e.id);
  w.emit({ type: 'yield', enemy: e.id, text: e.leaving ? '' : PLEAS[e.id % PLEAS.length] });
}

/** Lets a kneeling foe go. It teaches as much as a victory. */
export function spare(w: World, e: Enemy, by: Player) {
  if (!kneels(e)) return;
  e.leaving = true;
  e.t = 0;
  learn(w, e);
  w.emit({ type: 'spared', enemy: e.id, by, text: THANKS[e.id % THANKS.length] });
}

/** He gets up and goes, or `falls` where he knelt. What he teaches is the same. */
export function letGo(w: World, e: Enemy, falls = false) {
  if (e.why !== 'demon') learn(w, e);
  e.leaving = true;
  e.t = 0;
  if (falls) e.state = 'dead';
}

/** The nearest one on the knees within reach. */
export function begging(w: World): Enemy | null {
  const p = w.player;
  let best: Enemy | null = null;
  for (const e of w.enemies) {
    if (!kneels(e) || Math.abs(e.y - p.y) > 2) continue;
    const d = dist2(e.x, e.z, p.x, p.z);
    if (d < MERCY.reach && (!best || d < dist2(best.x, best.z, p.x, p.z))) best = e;
  }
  return best;
}

/** How one who has given up wants to move. */
export function stepYield(w: World, e: Enemy, dt: number): [number, number] {
  const p = w.player;
  const to = yawTo(e.x, e.z, p.x, p.z);
  if (!e.leaving) {
    e.yaw = dampAngle(e.yaw, to, 6, dt);
    if (e.why === 'demon') return [0, 0];
    if (e.last) {
      if (e.t < MERCY.patience || e.t - dt >= MERCY.patience) return [0, 0];
      w.emit({ type: 'waited', enemy: e.id });
      if (w.onWaited?.(e)) return [0, 0];
      learn(w, e);
      e.leaving = true;
      e.t = 0;
    } else if (dist2(e.x, e.z, p.x, p.z) > MERCY.alone) e.state = 'idle';
    return [0, 0];
  }
  const wait = KNEEL.includes(e.kind) ? MERCY.rise : 0.15;
  if (e.t < wait) return [0, 0];
  // Straight away from the player, or along whatever stands in the way.
  const away = to + Math.PI;
  const open = [0, 0.7, -0.7, 1.4, -1.4].find((a) => !w.blocked(e.x + Math.sin(away + a) * 2, e.z + Math.cos(away + a) * 2, e.y, 1)) ?? 0;
  e.yaw += angleDelta(e.yaw, away + open) * Math.min(1, dt * 8);
  if (e.t > MERCY.time || dist2(e.x, e.z, p.x, p.z) > MERCY.gone) e.gone = true;
  const speed = Math.max(6.5, ENEMIES[e.kind].speed * 1.25);
  return [Math.sin(e.yaw) * speed, Math.cos(e.yaw) * speed];
}

const tierOf = (rank: number) => place(rank).tier;

/** Whether someone has yet to see the tier that the player has reached. */
export const amazed = (w: World, id: string) => !MASTERS.some((m) => m.id === id) && tierOf(w.player.rank) > (w.hailed.get(id) ?? w.arrivedAs);

/** The first thing said to someone who has come up a tier, once for each who says it. */
export function hail(w: World, id: string): string[] {
  if (!amazed(w, id)) return [];
  const tier = tierOf(w.player.rank);
  w.hailed.set(id, tier);
  const lines = HAILS[Math.min(HAILS.length - 1, Math.floor(tier / 5))];
  const at = [...id].reduce((n, c) => n + c.charCodeAt(0), tier) % lines.length;
  return [lines[at].replace('{tier}', TIERS[tier].name)];
}
