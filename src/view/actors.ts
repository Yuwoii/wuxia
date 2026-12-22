import * as THREE from 'three';
import { clamp, dampAngle, lerp } from '../sim/math';
import { NPCS } from '../sim/level';
import { COMBO, ENEMIES, HEAL, TECHNIQUES } from '../sim/tuning';
import type { Enemy, Player } from '../sim/types';
import type { World } from '../sim/world';
import { Figure, OUTFITS, swordGeometry } from './figure';
import { inkMaterial } from './ink';
import * as P from './poses';
import { Wolf } from './wolf';

const scratch = new Float32Array(P.COUNT);

class PlayerActor {
  readonly figure = new Figure('player', OUTFITS.player);
  private readonly sword: THREE.Mesh;
  private phase = 0;
  private flipTime = 9;
  private lastJumps = 0;
  private yaw = Math.PI;
  private lean = 0;
  hover = 0;

  constructor() {
    this.sword = new THREE.Mesh(swordGeometry(), inkMaterial({ vertexColors: true, wash: 0.05, emissive: '#1a1c20' }));
    this.sword.castShadow = true;
    this.figure.bones.handR.add(this.sword);
  }

  /** World position of the blade's tip and guard, for trails. */
  blade(tip: THREE.Vector3, base: THREE.Vector3) {
    this.sword.localToWorld(tip.set(0, 0, 1.1));
    this.sword.localToWorld(base.set(0, 0, 0.35));
  }

  update(p: Player, w: World, dt: number, time: number, x: number, y: number, z: number) {
    const f = this.figure;
    const speed = Math.hypot(p.vx, p.vz);
    const turnBefore = this.yaw;
    this.yaw = dampAngle(this.yaw, p.yaw, p.state === 'attack' ? 40 : 18, dt);
    const turning = clamp((this.yaw - turnBefore) / Math.max(dt, 0.001), -5, 5);
    let rate = 14;
    let plant = p.grounded;
    let clip: P.Clip | null = null;
    let k = 0;
    const pace = clamp((speed - 4.2) / 3.6, 0, 1);

    if (p.jumps === 2 && this.lastJumps < 2 && p.state === 'move') this.flipTime = 0;
    this.lastJumps = p.jumps;
    this.flipTime += dt;
    const flip = this.flipTime / 0.5;
    f.flip = flip < 1 && !p.grounded ? (1 - Math.pow(1 - flip, 2)) * Math.PI * 2 : 0;

    switch (p.state) {
      case 'attack': clip = P.CLIPS[`cut${p.combo}`]; k = p.t / COMBO[p.combo].time; rate = 38; break;
      case 'cast': clip = P.CLIPS[`cast${p.technique}`]; k = p.t / TECHNIQUES[p.technique - 1].time; rate = 30; break;
      case 'heal': clip = P.CLIPS.heal; k = p.t / HEAL.time; break;
      case 'hurt': clip = P.CLIPS.hurt; k = p.t / 0.32; rate = 26; break;
      case 'dead': clip = P.CLIPS.dead; k = p.t / 0.9; plant = false; break;
      case 'dodge': f.target.set(P.DODGE_POSE); rate = 26; break;
      case 'guard':
        f.target.set(P.GUARD_POSE);
        rate = 26;
        break;
      case 'plunge': f.target.set(P.PLUNGE_POSE); rate = 24; plant = false; break;
      case 'land': f.target.set(P.LAND_POSE); rate = 30; break;
      case 'meditate': f.target.set(P.LOTUS_POSE); rate = 7; plant = false; break;
      case 'sink': f.target.set(P.SINK_POSE); plant = false; break;
      case 'fly': f.target.set(P.FLY_POSE); rate = 8; plant = false; break;
      default:
        if (!p.grounded) {
          f.target.set(p.vy > 2 ? P.RISE : P.FALL);
          rate = p.vy > 2 ? 16 : 7;
        } else if (speed > 0.6) {
          this.phase += (dt * speed) / lerp(0.62, 1.12, pace);
          P.gait(f.target, this.phase, pace, true);
          rate = 20;
        } else {
          f.target.set(P.IDLE);
          const breath = Math.sin(time * 1.7);
          f.target[P.at.spineX] += breath * 0.02;
          f.target[P.at.rO] += breath * 0.02;
          f.target[P.at.lO] += breath * 0.02;
          f.target[P.at.y] -= 0.01;
          if (w.inCombat) {
            // Ready stance with the blade forward.
            f.target[P.at.rA] = 0.75;
            f.target[P.at.rE] = 0.65;
            f.target[P.at.rO] = 0.1;
            f.target[P.at.rW] = 0.75;
            f.target[P.at.hipY] = -0.35;
            f.target[P.at.rL] = -0.32;
            f.target[P.at.rK] = 0.4;
            f.target[P.at.lL] = 0.42;
            f.target[P.at.lK] = 0.46;
            f.target[P.at.lA] = 0.35;
            f.target[P.at.lE] = 1.2;
            f.target[P.at.headY] = 0.3;
          }
          rate = 10;
        }
    }
    if (clip) {
      P.sample(scratch, clip, clamp(k, 0, 1));
      f.target.set(scratch);
    }
    this.lean += ((p.state === 'move' && p.grounded ? -turning * 0.035 * pace : p.state === 'fly' ? -turning * 0.12 : 0) - this.lean) * Math.min(1, dt * 8);
    f.target[P.at.roll] += this.lean;
    // A finished spin equals no spin, so drop the full turn without unwinding it.
    if (p.state !== 'attack' && f.pose[P.at.turn] < -4) f.pose[P.at.turn] += Math.PI * 2;

    const fly = p.state === 'fly';
    this.hover += ((p.state === 'meditate' ? 0.35 + Math.sin(time * 1.5) * 0.06 : fly ? 0.32 + Math.sin(time * 2.2) * 0.05 : 0) - this.hover) * Math.min(1, dt * 4);
    f.group.position.set(x, y + this.hover, z);
    f.group.rotation.set(0, this.yaw, 0);
    if (fly && this.sword.parent !== f.group) {
      f.group.add(this.sword);
      this.sword.position.set(0, -0.05, -1.05);
      this.sword.rotation.set(0, 0, 0);
      this.sword.scale.set(4.6, 3, 1.9);
    } else if (!fly && this.sword.parent === f.group) {
      f.bones.handR.add(this.sword);
      this.sword.position.set(0, 0, 0);
      this.sword.rotation.set(0, 0, 0);
      this.sword.scale.setScalar(1);
    }
    f.update(dt, time, rate, plant);
    f.mesh.visible = !(p.safeTime > 0 && p.state !== 'dodge' && p.state !== 'hurt' && p.state !== 'meditate' && Math.floor(time * 18) % 3 === 0 && p.hp < w.realm.hp);
  }
}

const SCALE: Partial<Record<Enemy['kind'], number>> = { guardian: 1.75, abbot: 1.95, wraith: 1.12 };

class PersonActor {
  readonly figure: Figure;
  private phase = Math.random() * 6;
  private flash = 0;

  constructor(readonly kind: Enemy['kind']) {
    this.figure = new Figure(kind, OUTFITS[kind], SCALE[kind] ?? 1);
  }

  hit() {
    this.flash = 1;
  }

  update(e: Enemy, dt: number, time: number) {
    const f = this.figure;
    const speed = Math.hypot(e.vx, e.vz);
    const scale = f.scale;
    let rate = 14;
    let plant = e.kind !== 'wraith';
    let clip: P.Clip | null = null;
    let k = 0;
    const a = e.attack?.name;
    const pair: [string, string] =
      a === 'shoot' ? ['draw', 'loose']
      : a === 'lunge' || a === 'thrust' ? ['coil', 'stab']
      : a === 'slam' || a === 'rain' || a === 'swirl' ? ['heave', 'crash']
      : a === 'cross' || a === 'spit' ? ['heave', 'chop']
      : ['raise', 'chop'];
    if (e.state === 'windup') {
      clip = P.CLIPS[pair[0]];
      k = e.t / e.windup;
      rate = 16;
    } else if (e.state === 'recover') {
      clip = P.CLIPS[pair[1]];
      k = e.t / e.attack!.recover;
      rate = 34;
    } else if (e.state === 'stagger') {
      clip = P.CLIPS.reel;
      k = e.t / (e.kind === 'abbot' ? 2.6 : e.kind === 'guardian' ? 1.8 : 0.9);
      rate = 22;
    } else if (e.state === 'dead') {
      clip = P.CLIPS.dead;
      k = e.t / 0.8;
      plant = false;
    } else if (speed > 0.5) {
      const pace = clamp((speed / scale - 2.4) / 3.2, 0, 0.75);
      this.phase += (dt * speed) / (scale * lerp(0.6, 1, pace));
      P.gait(f.target, this.phase, pace, true);
      if (e.alert && e.kind !== 'archer') f.target[P.at.rA] += 0.5;
    } else {
      f.target.set(P.IDLE);
      f.target[P.at.spineX] += Math.sin(time * 1.6 + e.id) * 0.03 + (e.kind === 'guardian' && !e.alert ? 0.35 : 0);
      if (e.alert) f.target[P.at.rA] = 0.5;
      rate = 8;
    }
    if (clip) {
      P.sample(scratch, clip, clamp(k, 0, 1));
      f.target.set(scratch);
    }
    f.group.position.set(e.x, e.y + (e.kind === 'wraith' ? 0.35 + Math.sin(time * 1.8 + e.id) * 0.15 : 0), e.z);
    f.group.rotation.y = e.yaw;
    if (e.state === 'dead') f.group.position.y -= Math.max(0, e.t - 1.4) * 0.8 * scale;
    this.flash = Math.max(0, this.flash - dt * 7);
    f.material.emissive.setRGB(this.flash * 0.55, this.flash * 0.1, this.flash * 0.05);
    f.update(dt, time, rate, plant);
  }
}

class WolfActor {
  readonly wolf = new Wolf();
  private flash = 0;
  hit() {
    this.flash = 1;
  }
  update(e: Enemy, dt: number, time: number) {
    this.wolf.group.position.set(e.x, e.y - (e.state === 'dead' ? Math.max(0, e.t - 1.4) * 0.8 : 0), e.z);
    this.wolf.group.rotation.y = e.yaw;
    this.flash = Math.max(0, this.flash - dt * 7);
    this.wolf.material.emissive.setRGB(this.flash * 0.55, this.flash * 0.1, this.flash * 0.05);
    this.wolf.update(e, dt, time);
  }
}

/** Every living thing on screen, kept in step with the simulation. */
export class Actors {
  readonly group = new THREE.Group();
  readonly player = new PlayerActor();
  private readonly enemies = new Map<number, PersonActor | WolfActor>();
  private readonly people: { figure: Figure; id: string; yaw: number }[] = [];

  constructor(private readonly w: World) {
    this.group.add(this.player.figure.group);
    for (const n of NPCS) {
      const figure = new Figure(n.id, OUTFITS[n.id]);
      figure.group.position.set(n.x, w.floor(n.x, n.z, 20), n.z);
      figure.group.rotation.y = n.yaw;
      if (n.id === 'elder') {
        figure.target[P.at.rA] = 0.55;
        figure.target[P.at.rE] = 0.75;
        figure.target[P.at.rW] = 1.3;
        figure.target[P.at.spineX] = 0.14;
      }
      this.group.add(figure.group);
      this.people.push({ figure, id: n.id, yaw: n.yaw });
    }
  }

  hit(id: number) {
    this.enemies.get(id)?.hit();
  }

  position(id: number) {
    const a = this.enemies.get(id);
    return a instanceof WolfActor ? a.wolf.group.position : a?.figure.group.position;
  }

  update(dt: number, time: number, x: number, y: number, z: number) {
    const p = this.w.player;
    this.player.update(p, this.w, dt, time, x, y, z);
    const seen = new Set<number>();
    for (const e of this.w.enemies) {
      const d = Math.hypot(e.x - p.x, e.z - p.z);
      if (d > 85) continue;
      seen.add(e.id);
      let a = this.enemies.get(e.id);
      if (!a) {
        a = e.kind === 'wolf' ? new WolfActor() : new PersonActor(e.kind);
        this.enemies.set(e.id, a);
        this.group.add(a instanceof WolfActor ? a.wolf.group : a.figure.group);
      }
      a.update(e, dt, time);
    }
    for (const [id, a] of this.enemies) {
      if (seen.has(id)) continue;
      const g = a instanceof WolfActor ? a.wolf : a.figure;
      this.group.remove(g.group);
      g.dispose();
      this.enemies.delete(id);
    }
    for (const n of this.people) {
      const g = n.figure.group;
      const d = Math.hypot(g.position.x - p.x, g.position.z - p.z);
      g.visible = d < 90;
      if (!g.visible) continue;
      const want = d < 6 ? Math.atan2(p.x - g.position.x, p.z - g.position.z) : n.yaw;
      g.rotation.y = dampAngle(g.rotation.y, want, 3, dt);
      n.figure.target[P.at.headX] = Math.sin(time * 0.9 + n.yaw * 3) * 0.05;
      n.figure.update(dt, time, 8, true);
    }
  }
}

export const heightOf = (e: Enemy) => ENEMIES[e.kind].height;
