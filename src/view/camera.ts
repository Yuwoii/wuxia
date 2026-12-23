import * as THREE from 'three';
import { clamp, damp, dampAngle, yawTo } from '../sim/math';

import type { Enemy } from '../sim/types';
import type { World } from '../sim/world';

/** Follows behind the player, keeps out of walls, and can hold an enemy in view. */
export class ChaseCamera {
  yaw = Math.PI;
  /** Positive looks up. */
  pitch = -0.2;
  lock: Enemy | null = null;
  readonly camera = new THREE.PerspectiveCamera(58, 1, 0.12, 1100);
  private distance = 6;
  private room = 6;
  private readonly focus = new THREE.Vector3();
  private kick = 0;
  private idle = 0;

  constructor(private readonly w: World) {}

  turn(dx: number, dy: number) {
    this.yaw -= dx;
    this.pitch = clamp(this.pitch - dy, -1.25, 0.95);
    if (dx || dy) this.idle = 0;
  }

  toggleLock() {
    if (this.lock) {
      this.lock = null;
      return;
    }
    const p = this.w.player;
    let best = Infinity;
    for (const e of this.w.enemies) {
      if (e.state === 'dead') continue;
      const d = Math.hypot(e.x - p.x, e.z - p.z);
      const off = Math.abs(((yawTo(p.x, p.z, e.x, e.z) - this.yaw + Math.PI * 5) % (Math.PI * 2)) - Math.PI);
      const score = d + off * 9;
      if (d < 26 && Math.abs(e.y - p.y) < 9 && score < best) {
        best = score;
        this.lock = e;
      }
    }
  }

  snap(x: number, y: number, z: number, yaw: number) {
    this.focus.set(x, y + 1.5, z);
    this.yaw = yaw;
    this.pitch = -0.16;
    this.lock = null;
  }

  update(dt: number, x: number, y: number, z: number, shake: number, time: number, touch: boolean) {
    const p = this.w.player;
    const speed = Math.hypot(p.vx, p.vz);
    this.idle += dt;
    if (this.lock) {
      const e = this.lock;
      const d = Math.hypot(e.x - x, e.z - z);
      if (e.state === 'dead' || d > 34) this.lock = null;
      else {
        this.yaw = dampAngle(this.yaw, yawTo(x, z, e.x, e.z), 5.5, dt);
        this.pitch = damp(this.pitch, clamp(-0.2 + (e.y - y) * 0.03, -0.6, 0.3), 3, dt);
      }
    } else if (touch && this.idle > 1.1 && speed > 3 && p.state !== 'attack') {
      // With thumbs busy, drift round behind the direction of travel.
      const side = Math.sin(Math.atan2(p.vx, p.vz) - this.yaw);
      this.yaw += side * dt * (p.state === 'ride' ? 1.7 : 0.95);
    }
    const fly = p.state === 'fly' || p.state === 'ride';
    const boss = this.w.boss ? 1.6 : 0;
    this.distance = damp(this.distance, (fly ? 8.5 : 5.4) + boss + (this.lock ? 0.9 : 0) + clamp(speed - 8, 0, 20) * 0.07, 3, dt);
    const lift = 1.55;
    this.focus.x = damp(this.focus.x, x, 22, dt);
    this.focus.z = damp(this.focus.z, z, 22, dt);
    this.focus.y = damp(this.focus.y, y + lift, p.grounded ? 12 : 16, dt);

    const cp = Math.cos(this.pitch);
    const dx = -Math.sin(this.yaw) * cp;
    const dy = -Math.sin(this.pitch);
    const dz = -Math.cos(this.yaw) * cp;
    let free = this.distance;
    for (let s = 0.5; s <= this.distance; s += 0.3) {
      const cx = this.focus.x + dx * s;
      const cy = this.focus.y + dy * s;
      const cz = this.focus.z + dz * s;
      if (cy < Math.max(0.25, this.w.terrain.height(cx, cz) + 0.3) || this.w.blocked(cx, cz, cy - 0.7, 0.9)) {
        free = Math.max(0.9, s - 0.35);
        break;
      }
    }
    // Pull in at once, ease back out.
    this.room = free < this.room ? damp(this.room, free, 26, dt) : damp(this.room, free, 4, dt);
    const c = this.camera;
    c.position.set(this.focus.x + dx * this.room, this.focus.y + dy * this.room, this.focus.z + dz * this.room);
    c.position.y = Math.max(c.position.y, this.w.terrain.height(c.position.x, c.position.z) + 0.25);
    // Over the right shoulder, a little.
    const s = shake * shake * 0.34;
    c.position.x += Math.sin(time * 71) * s;
    c.position.y += Math.sin(time * 83 + 1) * s;
    c.lookAt(this.focus.x - dx * 4, this.focus.y - dy * 4 + 0.15, this.focus.z - dz * 4);
    c.rotateZ(Math.sin(time * 59) * s * 0.1);
    this.kick = damp(this.kick, fly ? clamp((speed - 12) / 22, 0, 1) * 15 : p.sprinting ? 5 : 0, 4, dt);
    const base = c.aspect < 1 ? 72 : 58;
    if (Math.abs(c.fov - base - this.kick) > 0.05) {
      c.fov = base + this.kick;
      c.updateProjectionMatrix();
    }
  }
}

