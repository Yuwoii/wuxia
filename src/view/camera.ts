import * as THREE from 'three';
import { angleDelta, clamp, damp, dampAngle, yawTo } from '../sim/math';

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
  /** How far a great moment has taken the camera over, and where to. */
  private taken = 0;
  private readonly shot = { yaw: 0, pitch: 0, room: 5 };
  private idle = 0;
  /** How far the view tips down because the ground climbs behind it. */
  private tip = 0;
  /** Leans with a run along a wall. */
  private lean = 0;
  /** Stands off from a wall that the player runs along, since it would fill the picture. */
  private readonly off = new THREE.Vector2();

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
      if (e.state === 'dead' || e.state === 'yield') continue;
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
      if (e.state === 'dead' || e.state === 'yield' || d > 34) this.lock = null;
      else {
        this.yaw = dampAngle(this.yaw, yawTo(x, z, e.x, e.z), 5.5, dt);
        this.pitch = damp(this.pitch, clamp(-0.2 + (e.y - y) * 0.03, -0.6, 0.3), 3, dt);
      }
    } else if (touch && this.idle > 1.1 && speed > 3 && p.state !== 'attack') {
      // With thumbs busy, drift round behind the direction of travel.
      const side = Math.sin(Math.atan2(p.vx, p.vz) - this.yaw);
      this.yaw += side * dt * (p.state === 'ride' ? 1.7 : 0.95);
    }
    if (p.state === 'wall' && p.side && !this.lock && this.idle > 0.25) {
      // Round behind the run and a little off the wall, or the eaves come between.
      const out = angleDelta(p.yaw, yawTo(0, 0, -p.wallX, -p.wallZ)) * 0.22;
      this.yaw = dampAngle(this.yaw, p.yaw + out, 3.5, dt);
    }
    const fly = p.state === 'fly' || p.state === 'ride';
    const boss = this.w.boss ? 1.6 : 0;
    this.distance = damp(this.distance, (fly ? 8.5 : 5.4) + boss + (this.lock ? 0.9 : 0) + clamp(speed - 8, 0, 20) * 0.07 - p.swift * 0.5, 3, dt);
    const lift = 1.55;
    this.focus.x = damp(this.focus.x, x, 22, dt);
    this.focus.z = damp(this.focus.z, z, 22, dt);
    this.focus.y = damp(this.focus.y, y + lift, p.grounded ? 12 : 16, dt);

    // The player keeps the reins: these shots only lean away from the chosen view and come back to it.
    const finish = p.state === 'finish' && p.t < 1.05;
    const art = p.state === 'art';
    this.taken = damp(this.taken, finish || art ? 1 : 0, finish ? 13 : art ? 5 : 6, dt);
    if (finish) Object.assign(this.shot, { yaw: p.yaw + 2.15 - p.t * 0.35, pitch: 0.03, room: 3.7 + p.t * 0.6 });
    else if (art) Object.assign(this.shot, p.t < 1.4 ? { yaw: p.yaw + Math.PI * 0.72 - p.t * 0.45, pitch: 0.32, room: 5 } : { yaw: p.yaw + 0.25, pitch: -0.24, room: 13 });
    const yaw = this.yaw + angleDelta(this.yaw, this.shot.yaw) * this.taken;
    const back = this.w.terrain.height(this.focus.x - Math.sin(yaw) * 4.5, this.focus.z - Math.cos(yaw) * 4.5) - y;
    this.tip = damp(this.tip, fly ? 0 : Math.atan(clamp(back, 0, 3.5) / 4.5) * 0.85, 3, dt);
    const pitch = Math.max(-1.25, this.pitch + (this.shot.pitch - this.pitch) * this.taken - this.tip);
    const wanted = this.distance + (this.shot.room - this.distance) * this.taken;
    const cp = Math.cos(pitch);
    const dx = -Math.sin(yaw) * cp;
    const dy = -Math.sin(pitch);
    const dz = -Math.cos(yaw) * cp;
    const wall = p.state === 'wall' && p.side ? 2.1 : 0;
    this.off.set(damp(this.off.x, p.wallX * wall, wall ? 7 : 3, dt), damp(this.off.y, p.wallZ * wall, wall ? 7 : 3, dt));
    // Tiles and horns stand up from a roof, so a wall runner needs more room over it.
    const over = p.state === 'wall' ? 0.6 : 0;
    let free = wanted;
    for (let s = 0.5; s <= wanted; s += 0.3) {
      const cx = this.focus.x + this.off.x + dx * s;
      const cy = this.focus.y + dy * s;
      const cz = this.focus.z + this.off.y + dz * s;
      if (cy < Math.max(0.25, this.w.terrain.height(cx, cz) + 0.3) || this.w.blocked(cx, cz, cy - 0.7 - over, 0.9 + over)) {
        free = Math.max(0.9, s - 0.35);
        break;
      }
    }
    // Pull in at once, ease back out.
    this.room = free < this.room ? damp(this.room, free, 26, dt) : damp(this.room, free, 4, dt);
    const c = this.camera;
    c.position.set(this.focus.x + this.off.x + dx * this.room, this.focus.y + dy * this.room, this.focus.z + this.off.y + dz * this.room);
    c.position.y = Math.max(c.position.y, this.w.terrain.height(c.position.x, c.position.z) + 0.25);
    // Over the right shoulder, a little.
    const s = shake * shake * 0.34;
    c.position.x += Math.sin(time * 71) * s;
    c.position.y += Math.sin(time * 83 + 1) * s;
    c.lookAt(this.focus.x + this.off.x * 0.5 - dx * 4, this.focus.y - dy * 4 + 0.15, this.focus.z + this.off.y * 0.5 - dz * 4);
    const along = p.state === 'wall' && p.side ? p.side * Math.cos(angleDelta(this.yaw, p.yaw)) * 0.11 : 0;
    this.lean = damp(this.lean, along, 5, dt);
    c.rotateZ(Math.sin(time * 59) * s * 0.1 + this.lean);
    this.kick = damp(this.kick, this.w.pace < 1 && !finish && !art ? -7 : fly ? clamp((speed - 12) / 22, 0, 1) * 15 : p.sprinting ? 5 + p.swift * 9 : 0, 4, dt);
    const base = c.aspect < 1 ? 72 : 58;
    if (Math.abs(c.fov - base - this.kick) > 0.05) {
      c.fov = base + this.kick;
      c.updateProjectionMatrix();
    }
  }
}

