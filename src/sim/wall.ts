import { yawTo } from './math';
import { enter } from './player';
import { GRAVITY, JUMP, WALL } from './tuning';
import type { Input } from './types';
import { WATER, type World } from './world';

/** 飛簷走壁: a few steps along a wall, or up it, and a kick away. */

const FEELERS = 16;

/** Which way a wall within reach faces, or null. It must stand higher than a ledge that hands could catch. */
function facing(w: World, reach: number): [number, number] | null {
  const p = w.player;
  let nx = 0;
  let nz = 0;
  for (let i = 0; i < FEELERS; i++) {
    const a = (i / FEELERS) * Math.PI * 2;
    const [x, z] = [Math.sin(a), Math.cos(a)];
    if (w.blocked(p.x + x * reach, p.z + z * reach, p.y + 0.9, 0.6)) {
      nx -= x;
      nz -= z;
    }
  }
  const d = Math.hypot(nx, nz);
  return d > 0.4 ? [nx / d, nz / d] : null;
}

const free = (w: World, x: number, z: number, y: number) => !w.blocked(x, z, y, 1.7) && w.terrain.height(x, z) < y;

/** How high the feet may come: no higher than a second leap from the last ground would have brought them. */
const most = (w: World) => w.player.ground + JUMP.leap ** 2 / (2 * GRAVITY) + JUMP.second ** 2 / (2 * GRAVITY);
/** The leap that ends at that height, or a smaller one. */
const leap = (w: World, wanted: number) => Math.min(wanted, Math.sqrt(2 * GRAVITY * Math.max(0, most(w) - w.player.y)));

/** Takes to a wall when a sprint through the air meets one. */
export function startWall(w: World, input: Input): boolean {
  const p = w.player;
  const wish = Math.hypot(input.mx, input.mz);
  if (p.realm < WALL.realm || p.grounded || !input.sprint || wish < 0.5 || p.walls >= WALL.most || p.vy < -9 || p.y > most(w) - WALL.spare) return false;
  if (p.realm < 2 && w.floor(p.x, p.z, p.y) < WATER - 0.7) return false;
  if (p.y - Math.max(WATER, w.floor(p.x, p.z, p.y)) < 0.5) return false;
  const n = facing(w, WALL.reach);
  if (!n) return false;
  // The same wall does not carry twice in one flight.
  if (p.walls && n[0] * p.wallX + n[1] * p.wallZ > 0.5) return false;
  const [mx, mz] = [input.mx / wish, input.mz / wish];
  const into = -(mx * n[0] + mz * n[1]);
  if (into < 0.15) return false;
  // The wall is on the right hand when what is ahead turns that way.
  const left = mx * n[1] - mz * n[0];
  p.side = into > WALL.up ? 0 : left > 0 ? 1 : -1;
  [p.wallX, p.wallZ] = n;
  p.walls++;
  p.vy = p.side ? Math.min(Math.max(p.vy, WALL.along), WALL.along + 2) : WALL.climb;
  enter(p, 'wall');
  w.emit({ type: 'wall', side: p.side });
  return true;
}

/** False when the wall is done with and the body is in the air again. */
export function stepWall(w: World, input: Input, dt: number): boolean {
  const p = w.player;
  const drop = () => {
    enter(p, 'move');
    return false;
  };
  const kick = () => {
    p.wantJump = 0;
    p.jumps = 2;
    p.vy = leap(w, WALL.kick);
    p.vx = p.wallX * WALL.away + (p.side ? p.vx * 0.7 : 0);
    p.vz = p.wallZ * WALL.away + (p.side ? p.vz * 0.7 : 0);
    p.yaw = yawTo(0, 0, p.vx, p.vz);
    w.emit({ type: 'jump', second: true });
    return drop();
  };
  if (p.wantJump > 0) return kick();
  if (p.wantAttack > 0 || p.wantDodge > 0) {
    // Whatever comes next starts from the wall, not into it.
    p.vx += p.wallX * 3;
    p.vz += p.wallZ * 3;
    return drop();
  }
  const n = facing(w, WALL.reach + 0.35);
  if (!n) {
    // Up and over the edge, or on past the corner.
    if (!p.side) {
      p.vy = leap(w, WALL.over);
      p.vx = -p.wallX * 4;
      p.vz = -p.wallZ * 4;
    }
    return drop();
  }
  if (p.t > (p.side ? WALL.time : WALL.timeUp) || Math.hypot(input.mx, input.mz) < 0.3) return drop();
  [p.wallX, p.wallZ] = n;
  p.vy -= (p.side ? WALL.sag : WALL.tire) * dt;
  if (p.y + p.vy * dt > most(w) - WALL.spare) p.vy = Math.min(0, p.vy);
  const speed = p.side ? Math.max(w.realm.run * WALL.pace, 0) : 0;
  // Along the wall, with it on the side where it was met.
  const [tx, tz] = [n[1] * p.side, -n[0] * p.side];
  p.vx = tx * speed;
  p.vz = tz * speed;
  p.yaw = p.side ? yawTo(0, 0, tx, tz) : yawTo(0, 0, -n[0], -n[1]);
  p.sprinting = true;
  const y = p.y + p.vy * dt;
  let moved = false;
  for (const out of [0, 0.06, 0.15, 0.3]) {
    const [x, z] = [p.x + p.vx * dt + n[0] * out, p.z + p.vz * dt + n[1] * out];
    if (!free(w, x, z, y)) continue;
    // Keep the feet on it where it curves away.
    const lean = free(w, x - n[0] * 0.05, z - n[1] * 0.05, y) && !facing(w, WALL.near) ? 0.05 : 0;
    [p.x, p.y, p.z] = [x - n[0] * lean, y, z - n[1] * lean];
    moved = true;
    break;
  }
  if (!moved || w.floor(p.x, p.z, p.y) >= p.y - 0.05) return drop();
  return true;
}
