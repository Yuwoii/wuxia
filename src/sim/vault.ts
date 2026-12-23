import { angleDelta } from './math';
import type { Player } from './types';
import type { World } from './world';

/** 飛渡: a rider who comes to a gulf is shown the moment to leap, and one press in it carries him over. */
export const VAULT = {
  /** The moment opens so many seconds before the edge, but never nearer than `least` metres. */
  ahead: 0.55, least: 9,
  /** Seconds that it lasts beyond the edge. */
  grace: 0.35,
  /** The widest gulf, and how far behind its edge the rider comes down. */
  most: 80, inside: 7,
  /** What is below this is no ground, and who comes to a gulf stands at least so much above it. */
  void: 1, high: 15,
  /** So far below the other side the leap is lost. */
  lost: 12,
  slow: 20, fast: 42, gravity: 18,
};
type Place = [number, number, number];

/** Where a leap this way would come down, if a gulf opens within `reach` and has another side. */
function landing(w: World, p: Player, yaw: number, reach: number): Place | null {
  const [dx, dz] = [Math.sin(yaw), Math.cos(yaw)];
  const h = (s: number) => w.terrain.height(p.x + dx * s, p.z + dz * s);
  let s = 0;
  while (h(s) > VAULT.void) if ((s += 1.5) > reach) return null;
  while (h(s) < VAULT.high) if ((s += 1.5) > VAULT.most) return null;
  s += VAULT.inside;
  const [x, z] = [p.x + dx * s, p.z + dz * s];
  const y = h(s);
  const [sx, sz] = w.terrain.slope(x, z);
  if (y < VAULT.high || y > p.y + 16 || Math.hypot(sx, sz) > 1 || w.floor(x, z, y + 4) > y + 1) return null;
  const [t, up] = arc(p, x, y, z);
  for (let k = 0.1; k < 0.97; k += 0.025) if (w.blocked(p.x + (x - p.x) * k, p.z + (z - p.z) * k, p.y + up * t * k - (VAULT.gravity * (t * k) ** 2) / 2, 2)) return null;
  return [x, y, z];
}

/** Seconds in the air, and the speed upwards that it takes. */
function arc(p: Player, x: number, y: number, z: number): [number, number] {
  const d = Math.hypot(x - p.x, z - p.z);
  const t = Math.max(1.1, d / Math.min(VAULT.fast, Math.max(VAULT.slow, Math.hypot(p.vx, p.vz), d / 2.2)));
  return [t, (y + 0.3 - p.y + (VAULT.gravity * t * t) / 2) / t];
}

/** Looks out for a gulf ahead of the rider, and keeps the moment for the leap. */
export function watchLeap(w: World, p: Player, heading: number, dt: number) {
  p.leapFor -= dt;
  if (p.vault > 0 || p.y < VAULT.high) return;
  const speed = Math.hypot(p.vx, p.vz);
  // In the air the moment comes on the way down, and only once.
  if (!p.grounded && (p.over || p.vy > 2)) return;
  const reach = p.grounded ? Math.max(VAULT.least, speed * VAULT.ahead) : 0;
  for (const turn of [0, 0.2, -0.2, 0.4, -0.4]) {
    const at = landing(w, p, heading + turn, reach);
    if (!at) continue;
    if (p.grounded && !p.over) w.safe = { x: p.x, y: p.y, z: p.z };
    [p.leapX, p.leapY, p.leapZ] = at;
    p.leapFor = VAULT.grace;
    p.over = true;
    return;
  }
}

/** The leap itself, thrown so that it comes down on the other side. */
export function vault(w: World, p: Player) {
  const [t, up] = arc(p, p.leapX, p.leapY, p.leapZ);
  p.vx = (p.leapX - p.x) / t;
  p.vz = (p.leapZ - p.z) / t;
  p.vy = up;
  p.vault = t + 0.3;
  p.leapFor = p.wantJump = p.coyote = 0;
  p.jumps = 2;
  p.grounded = p.onWater = false;
  p.yaw += angleDelta(p.yaw, Math.atan2(p.vx, p.vz));
  w.emit({ type: 'launch', speed: Math.hypot(p.vx, p.vz) });
}
