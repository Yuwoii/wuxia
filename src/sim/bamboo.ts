import { angleDelta, clamp, damp, dist2, yawTo } from './math';
import { enter } from './player';
import type { Bamboo } from './terrain';
import { BAMBOO, GRAVITY } from './tuning';
import type { Input, Player } from './types';
import type { World } from './world';

/** 借竹騰身: a stem of bamboo is caught, bends like a bow, and throws whoever let it bend. */

export const heightOf = (s: Bamboo) => 10 * s.scale;

/** Where a point of a bent stem is, `up` metres along it, when its tip leans by (x, z). */
export function bentAt(s: Bamboo, up: number, x: number, z: number): [number, number, number] {
  const v = clamp(up / heightOf(s), 0, 1);
  const k = v ** BAMBOO.curve;
  // What goes to the side is missing above.
  return [x * k, -((x * x + z * z) * k * v) / (1.6 * heightOf(s)), z * k];
}

const reachable = (p: Player, s: Bamboo) => p.y > s.y - 0.5 && p.y < s.y + BAMBOO.top * s.scale + 1;

/** Catches a stem in the air, on a press of the leap, or by holding it all the way from the last one. */
export function catchStem(w: World, p: Player, input: Input): boolean {
  if (p.grounded || p.state !== 'move' || (p.wantJump <= 0 && !(p.flung && input.jumpHeld && p.t > 0.15))) return false;
  const s = w.stemNear(p.x, p.z, BAMBOO.reach, p.stem);
  if (!s || !reachable(p, s)) return false;
  p.wantJump = 0;
  p.stem = w.bamboo.indexOf(s);
  p.bendX = p.bendZ = 0;
  p.hold = Math.max(p.y - s.y, 1);
  p.vx = p.vy = p.vz = 0;
  p.flung = false;
  p.bough = -1;
  p.jumps = 1;
  enter(p, 'stem');
  w.emit({ type: 'stem', stem: p.stem });
  return true;
}

/** The stem that a throw this way would come to: near the line of the throw, and not too close. */
function nextStem(w: World, p: Player, yaw: number, reach: number): Bamboo | null {
  let best: Bamboo | null = null;
  let score = Infinity;
  for (const s of w.stemsAround(p.x, p.z, reach)) {
    const d = dist2(p.x, p.z, s.x, s.z);
    const off = Math.abs(angleDelta(yaw, yawTo(p.x, p.z, s.x, s.z)));
    if (d < BAMBOO.least || d > reach || off > BAMBOO.cone || s === w.bamboo[p.stem]) continue;
    const at = off * 9 + Math.abs(d - reach * 0.85);
    if (at < score) [best, score] = [s, at];
  }
  return best;
}

export function stepStem(w: World, p: Player, input: Input, dt: number) {
  const s = w.bamboo[p.stem];
  const wish = Math.hypot(input.mx, input.mz);
  if (wish > 0.3) p.yaw += angleDelta(p.yaw, Math.atan2(input.mx, input.mz)) * Math.min(1, dt * 9);
  const pull = clamp(p.t / BAMBOO.draw, 0, 1);
  const lean = BAMBOO.lean * s.scale * (1 - (1 - pull) ** 2);
  p.bendX = damp(p.bendX, -Math.sin(p.yaw) * lean, 16, dt);
  p.bendZ = damp(p.bendZ, -Math.cos(p.yaw) * lean, 16, dt);
  p.hold = Math.min(BAMBOO.top * s.scale, p.hold + BAMBOO.climb * dt);
  const [x, y, z] = bentAt(s, p.hold, p.bendX, p.bendZ);
  // Beside the stem, on the side that the pull is on.
  [p.x, p.y, p.z] = [s.x + x - Math.sin(p.yaw) * 0.3, s.y + p.hold + y, s.z + z - Math.cos(p.yaw) * 0.3];
  p.vx = p.vy = p.vz = 0;
  p.grounded = false;
  const drop = p.wantDodge > 0 || p.wantAttack > 0;
  if (drop) enter(p, 'move');
  else if (p.t > BAMBOO.most || (p.t > BAMBOO.quick && !input.jumpHeld)) fling(w, p, pull);
}

function fling(w: World, p: Player, pull: number) {
  const power = 0.55 + 0.45 * pull;
  const to = nextStem(w, p, p.yaw, BAMBOO.far * power);
  p.vy = BAMBOO.up * power;
  if (to) {
    p.yaw = yawTo(p.x, p.z, to.x, to.z);
    p.bough = w.bamboo.indexOf(to);
  }
  p.vx = Math.sin(p.yaw) * BAMBOO.out * power;
  p.vz = Math.cos(p.yaw) * BAMBOO.out * power;
  p.flung = true;
  p.swift = 1;
  enter(p, 'move');
  w.emit({ type: 'fling', stem: p.stem });
}

/** Carried by the throw to where the next stem can be caught. False when there is none to go to. */
export function toStem(w: World, p: Player): boolean {
  const s = p.bough >= 0 && p.flung && !p.grounded && p.state === 'move' ? w.bamboo[p.bough] : null;
  if (!s) return false;
  const d = dist2(p.x, p.z, s.x, s.z);
  if (d < 0.9) {
    p.bough = -1;
    return false;
  }
  const at = s.y + BAMBOO.top * s.scale * 0.55;
  const left = clamp((p.vy + Math.sqrt(Math.max(0, p.vy * p.vy + 2 * GRAVITY * (p.y - at)))) / GRAVITY, 0.18, 2);
  const speed = Math.min(BAMBOO.out * 1.2, Math.max(7, d / left));
  p.vx = ((s.x - p.x) / d) * speed;
  p.vz = ((s.z - p.z) / d) * speed;
  return true;
}
