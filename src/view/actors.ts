import * as THREE from 'three';
import { angleDelta, clamp, damp, dampAngle, lerp, smooth } from '../sim/math';
import { AIR, ART, BAMBOO, COMBO, DODGE, ENEMIES, FINISH, FLASH, HEAL, REEL, RISE, TECHNIQUES } from '../sim/tuning';
import type { Enemy, Player } from '../sim/types';
import { solid, type World } from '../sim/world';
import { Figure, OUTFITS, swordGeometry, tasselGeometry } from './figure';
import { Husk, Moth } from './gorgefolk';
import { Blot, charcoalMaterial } from './inkfolk';
import { inkMaterial } from './ink';
import { bentAt } from '../sim/bamboo';
import { amazed, kneels, MERCY } from '../sim/mercy';
import { MASTER_ENDS, MASTER_MOVES, MASTER_SCALE, YIELD } from './masters';
import { box, join, paint } from './shapes';
import * as P from './poses';
import { Wolf } from './wolf';

const stroke = new Float32Array(P.COUNT);
/** Seconds to put the sword up after a fight. */
const FLOWER = 0.95;
/** Seconds to pull up from a run. */
const HALT = 0.55;
/** Seconds in which a throw from bamboo turns twice. */
const SPIN = 0.5;
/** When the sword leaves the hand in the great art. */
const THROWN = 0.96;

/** The tassel on the hilt swings by its own weight. */
class Tassel {
  private readonly mesh = new THREE.Mesh(tasselGeometry(), inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.1 }));
  private readonly bob = new THREE.Vector3();
  private readonly speed = new THREE.Vector3();
  private started = false;

  constructor(sword: THREE.Mesh) {
    this.mesh.position.z = -0.135;
    sword.add(this.mesh);
  }

  update(dt: number, shown: boolean) {
    const { mesh, bob, speed } = this;
    mesh.visible = shown;
    if (!shown || dt <= 0) {
      this.started &&= shown;
      return;
    }
    mesh.parent!.updateWorldMatrix(true, false);
    knot.copy(mesh.position).applyMatrix4(mesh.parent!.matrixWorld);
    if (!this.started || bob.distanceTo(knot) > 3) {
      this.started = true;
      bob.copy(knot).y -= SWING;
      speed.setScalar(0);
    }
    const was = swing.copy(bob);
    speed.y -= 16 * dt;
    speed.multiplyScalar(Math.exp(-3.2 * dt));
    bob.addScaledVector(speed, dt).sub(knot).setLength(SWING).add(knot);
    speed.subVectors(bob, was).divideScalar(dt).clampLength(0, 14);
    was.subVectors(bob, knot).normalize().applyQuaternion(mesh.parent!.getWorldQuaternion(held).invert());
    mesh.quaternion.setFromUnitVectors(DOWN, was);
  }
}
const SWING = 0.3;
const DOWN = new THREE.Vector3(0, -1, 0);
const knot = new THREE.Vector3();
const swing = new THREE.Vector3();
const held = new THREE.Quaternion();

export class PlayerActor {
  readonly figure = new Figure('player', OUTFITS.player);
  private readonly sword: THREE.Mesh;
  private readonly tassel: Tassel;
  private phase = 0;
  private flipTime = 9;
  private lastJumps = 0;
  /** The second leap is a turn upright instead of a somersault. */
  private whirls = false;
  private fought = false;
  private flower = 9;
  private halt = 9;
  private ran = 0;
  /** Speed a moment ago. */
  private pace = 0;
  /** 0..1, pushing off. */
  private brace = 0;
  yaw = Math.PI;
  private lean = 0;
  private held: 'hand' | 'board' | 'float' | 'sky' = 'hand';
  private settle = 1;
  hover = 0;
  /** How far the body is tipped forward on the way to a lamp. */
  private slope = 0;
  private tilt = 0;
  private stroke = 9;
  private lastBridge = -1;

  constructor() {
    this.sword = new THREE.Mesh(swordGeometry(), inkMaterial({ vertexColors: true, wash: 0.05, emissive: '#1a1c20' }));
    this.sword.castShadow = true;
    this.sword.position.y = -0.035;
    this.figure.bones.handR.add(this.sword);
    this.tassel = new Tassel(this.sword);
  }

  /** From where the rules have the hero to where the hands on a stem put the body, and how much of it is shown. */
  private readonly hung = new THREE.Vector3();
  private holds = 0;
  private spin = 0;

  /** World position of the blade's tip and guard, for trails. */
  blade(tip: THREE.Vector3, base: THREE.Vector3) {
    this.sword.localToWorld(tip.set(0, 0, 1.1));
    this.sword.localToWorld(base.set(0, 0, 0.35));
  }

  /** Moves the body so that its hands are on the stem, wherever that has bent to, and lets go of it softly. */
  private sling(p: Player, w: World, dt: number, sin: number, cos: number) {
    const s = p.state === 'stem' ? w.bamboo[p.stem] : undefined;
    if (s) {
      const pitch = this.figure.pose[P.at.pitch];
      const up = p.hold + lerp(1.6, 1.1, clamp(p.t / BAMBOO.draw, 0, 1));
      const [bx, by, bz] = bentAt(s, up, p.bendX, p.bendZ);
      const high = P.GRIP[0] * Math.cos(pitch) - P.GRIP[1] * Math.sin(pitch);
      const far = P.GRIP[0] * Math.sin(pitch) + P.GRIP[1] * Math.cos(pitch);
      this.hung.set(s.x + bx - p.x - sin * far, s.y + up + by - p.y - high, s.z + bz - p.z - cos * far);
    } else this.hung.multiplyScalar(Math.exp(-9 * dt));
    this.holds = damp(this.holds, 1, 16, dt);
    if (!s && this.hung.lengthSq() < 1e-5) this.holds = 0;
    this.figure.group.position.addScaledVector(this.hung, this.holds);
  }

  update(p: Player, w: World, dt: number, time: number, x: number, y: number, z: number) {
    const f = this.figure;
    const o = f.target;
    const speed = Math.hypot(p.vx, p.vz);
    const turnBefore = this.yaw;
    this.yaw = dampAngle(this.yaw, p.yaw, p.state === 'attack' || p.state === 'echo' || p.state === 'flash' ? 40 : 18, dt);
    const turning = clamp((this.yaw - turnBefore) / Math.max(dt, 0.001), -5, 5);
    let action: string = p.state;
    let blend = 0.1;
    let plant = p.grounded;

    if (p.jumps === 2 && this.lastJumps < 2 && p.state === 'move') {
      this.flipTime = 0;
      this.whirls = speed < 3;
    }
    this.lastJumps = p.jumps;
    this.flipTime += dt;
    const flip = this.flipTime / 0.5;
    const way = p.state === 'echo' ? w.echo : null;
    // Head first, however steep the way.
    const tilt = way ? Math.atan2(Math.hypot(way.to.x - way.x, way.to.z - way.z), way.to.y - way.y) : 0;
    this.tilt = damp(this.tilt, tilt, way ? 26 : 10, dt);
    if (this.tilt < 0.002) this.tilt = 0;
    f.flip = this.tilt + (flip < 1 && !p.grounded && !this.whirls ? (1 - Math.pow(1 - flip, 2)) * Math.PI * 2 : 0);
    const play = (name: string, length: number, fade: number) => {
      P.sample(o, P.CLIPS[name], clamp(p.t / length, 0, 1));
      action = name;
      blend = fade;
    };

    // How the hero stands off from a wall underfoot.
    let aside = 0;
    let ahead = 0;
    let spin = 0;
    // The step changes late in the gathering, where it can be seen to happen.
    const swift = p.state === 'move' && p.grounded ? smooth(0.35, 1, p.swift) * smooth(7, 10, speed) : 0;
    const { side } = p;
    const slower = speed < this.pace - dt * 8;
    if (this.ran > 0.3 && slower && speed < 4 && !w.inCombat) {
      this.halt = this.ran = 0;
    }
    this.halt += dt;
    // Pulling up from a run, until he moves off again.
    const stopping = this.halt < HALT && (slower || speed < 0.6);

    switch (p.state) {
      case 'attack':
        play(`cut${p.combo}`, COMBO[p.combo].time, 0.075);
        // Cuts in the air have nothing to stand on: one knee up, the other leg trailing.
        if (!p.grounded && p.combo < 2) for (let c = P.at.rfx; c < P.COUNT; c++) o[c] = P.RISE[c];
        break;
      case 'cast': play(`cast${p.technique}`, TECHNIQUES[p.technique - 1].time, 0.09); break;
      case 'heal': play('heal', HEAL.time, 0.16); break;
      case 'hurt': play('hurt', 0.32, 0.04); break;
      case 'dead': play('dead', 0.9, 0.1); plant = false; break;
      case 'dodge': play('dodge', DODGE.time, 0.07); break;
      case 'flash': play('flash', FLASH.time, 0.04); break;
      case 'finish': play('finish', FINISH.time, 0.09); break;
      case 'rise': play('rise', RISE.time, 0.05); plant = false; break;
      case 'air': play(`air${Math.min(p.combo, 2)}`, AIR.time, 0.06); plant = false; break;
      case 'art': play('art', ART.time, 0.14); break;
      case 'stem': {
        // Caught with both hands, then drawn back with the stem like an arrow on its string.
        const pull = 1 - (1 - clamp(p.t / BAMBOO.draw, 0, 1)) ** 2;
        for (let c = 0; c < P.COUNT; c++) o[c] = lerp(P.HANG[c], P.DRAWN[c], pull);
        o[P.at.roll] += Math.sin(time * 41) * 0.012 * pull;
        action = 'stem';
        blend = 0.12;
        plant = false;
        break;
      }
      case 'wall': {
        // The same run, with the wall for a floor.
        const pace = Math.max(6, Math.hypot(speed, p.vy));
        this.phase = (this.phase + (dt * pace) / P.bound(pace)) % 1;
        P.run(o, this.phase, pace);
        if (side) {
          o[P.at.roll] = side * 1.05;
          o[P.at.headZ] = -side * 0.5;
          o[P.at.up] = 0.3;
          aside = side * 0.5;
        } else {
          o[P.at.pitch] = -1.25;
          o[P.at.up] = 0.2;
          ahead = 0.4;
        }
        action = `wall${side}`;
        blend = 0.12;
        plant = false;
        break;
      }
      case 'guard': o.set(P.GUARD_POSE); break;
      case 'plunge': o.set(P.PLUNGE_POSE); blend = 0.12; plant = false; break;
      case 'land': o.set(P.LAND_POSE); blend = 0.05; break;
      case 'meditate': o.set(P.LOTUS_POSE); o[P.at.chestX] += Math.sin(time * 1.3) * 0.015; blend = 0.5; plant = false; break;
      case 'echo': o.set(P.ECHO_POSE); blend = 0.09; plant = false; break;
      case 'sink': o.set(P.SINK_POSE); blend = 0.2; plant = false; break;
      case 'fly':
      case 'ride':
        o.set(P.FLY_POSE);
        // Crouch into speed and give with the wind.
        o[P.at.y] -= clamp(speed / 34, 0, 1) * 0.16 + Math.sin(time * 2.2) * 0.02;
        o[P.at.chestX] += clamp(speed / 34, 0, 1) * 0.3;
        // Knees bent for the ground, and straight again in the air.
        if (p.state === 'ride' && p.grounded) o[P.at.y] -= 0.09 + Math.abs(Math.sin(time * 13)) * 0.012 * clamp(speed / 20, 0, 1);
        blend = 0.35;
        plant = false;
        break;
      default:
        if (p.flung && !p.grounded && flip >= 1) {
          // Loosed: along the line of flight, twice round like a drill, then open for the next stem or the ground.
          const straight = p.t < SPIN || (p.bough < 0 && p.vy > 0);
          o.set(straight ? P.FLUNG : p.bough >= 0 ? P.REACH : P.FALL);
          if (straight) o[P.at.pitch] = clamp(Math.atan2(speed, p.vy), 0.5, 1.75);
          spin = smooth(0, SPIN, p.t) * Math.PI * 4;
          action = straight ? 'flung' : p.bough >= 0 ? 'reach' : 'fall';
          blend = straight ? 0.09 : 0.2;
        } else if (!p.grounded) {
          const rising = p.vy > 2;
          o.set(rising ? P.RISE : P.FALL);
          action = rising ? 'rise' : 'fall';
          blend = rising ? 0.12 : 0.32;
          if (this.whirls && flip < 1.1) {
            o.set(P.WHIRL);
            o[P.at.turn] = smooth(-0.1, 1.1, flip) * Math.PI * 2;
            action = 'whirl';
          }
        } else if (stopping) {
          P.sample(o, P.CLIPS.halt, this.halt / HALT);
          action = 'halt';
          blend = 0.1;
        } else if (speed > 0.6) {
          this.phase = (this.phase + (dt * speed) / lerp(P.bound(speed), P.SKIM, swift)) % 1;
          P.run(o, this.phase, speed);
          if (swift > 0) {
            P.skim(stroke, this.phase, time);
            for (let c = 0; c < P.COUNT; c++) o[c] = lerp(o[c], stroke[c], swift);
          }
          // Into a start or a new way with the whole body, low and leaning.
          const push = clamp((speed - this.pace) / Math.max(dt, 0.001) / 40, 0, 1);
          this.brace = damp(this.brace, Math.max(push, smooth(1.2, 2.6, Math.abs(angleDelta(this.yaw, p.yaw)))), 14, dt);
          o[P.at.y] -= this.brace * 0.09;
          o[P.at.z] += this.brace * 0.05;
          o[P.at.chestX] += this.brace * 0.24;
          action = 'run';
          blend = 0.13;
        } else {
          o.set(w.inCombat ? P.READY.player : P.STAND.player);
          action = w.inCombat ? 'ready' : 'stand';
          blend = 0.22;
          breathe(o, time, 1);
          // The fight is over, or he has come to a halt after one.
          if (this.fought && !w.inCombat) this.flower = 0;
          this.fought = w.inCombat;
          this.flower += dt;
          if (this.flower < FLOWER && !w.inCombat) {
            P.sample(o, P.CLIPS.flower, this.flower / FLOWER);
            action = 'flower';
          }
        }
    }
    if (w.inCombat) this.fought = true;
    // How long he has been at a run, which decides whether he has to pull up.
    this.ran = p.state === 'move' && p.grounded && speed > 0.6 ? (speed > 4 ? this.ran + dt : this.ran) : 0;
    this.pace = speed;
    this.brush(p, w, dt, speed);
    const fast = clamp((speed - 4.2) / 3.6, 0, 1);
    this.lean += ((p.state === 'move' && p.grounded ? -turning * 0.055 * fast : p.state === 'fly' ? -turning * 0.12 : p.state === 'ride' ? -turning * 0.2 : 0) - this.lean) * Math.min(1, dt * 8);
    o[P.at.roll] += this.lean;

    const riding = p.state === 'ride';
    const fly = p.state === 'fly' || riding;
    this.hover += ((p.state === 'meditate' ? 0.35 + Math.sin(time * 1.5) * 0.06 : riding ? 0.13 : fly ? 0.32 + Math.sin(time * 2.2) * 0.05 : 0) - this.hover) * Math.min(1, dt * 4);
    const [sin, cos] = [Math.sin(this.yaw), Math.cos(this.yaw)];
    f.group.position.set(x + cos * aside + sin * ahead, y + this.hover, z - sin * aside + cos * ahead);
    this.sling(p, w, dt, sin, cos);
    if (spin) this.spin = spin % (Math.PI * 2);
    else this.spin = damp(this.spin > Math.PI ? this.spin - Math.PI * 2 : this.spin, 0, 14, dt);
    f.spin = Math.abs(this.spin) < 0.002 ? 0 : this.spin;
    // On the sword the body goes with the slope.
    this.slope = damp(this.slope, riding && speed > 3 ? clamp(-Math.atan2(p.vy, speed), -0.6, 0.6) * 0.8 : 0, 9, dt);
    f.group.rotation.set(this.slope, this.yaw, 0, 'YXZ');
    this.carry(fly ? 'board' : p.state === 'meditate' ? 'float' : action === 'art' && p.t > THROWN ? 'sky' : 'hand', dt, time);
    f.tuck = damp(f.tuck, action === 'run' ? smooth(2.2, 4.4, speed) : 0, 12, dt);
    f.update(dt, time, action, blend, plant);
    this.tassel.update(dt, this.held === 'hand' || this.held === 'float');
    f.mesh.visible = !(p.safeTime > 0 && p.state !== 'dodge' && p.state !== 'echo' && p.state !== 'hurt' && p.state !== 'meditate' && Math.floor(time * 18) % 3 === 0 && p.hp < w.realm.hp);
  }

  /** Painting a bridge is a stroke of the arms and chest, while the legs go on with what they do. */
  private brush(p: Player, w: World, dt: number, speed: number) {
    const bridge = w.painted[w.painted.length - 1];
    this.stroke += dt;
    if (bridge && bridge.id !== this.lastBridge) {
      this.lastBridge = bridge.id;
      this.stroke = 0;
    }
    if (p.state !== 'move') this.stroke = 9;
    const t = this.stroke / 0.62;
    if (t >= 1) return;
    P.sample(stroke, P.CLIPS.paint, t);
    const k = smooth(0, 0.1, t) * smooth(1, 0.62, t);
    const legs = p.grounded ? k * smooth(1.5, 0.3, speed) : 0;
    const o = this.figure.target;
    for (let c = P.at.x; c < P.COUNT; c++) o[c] = lerp(o[c], stroke[c], c >= P.at.chestX && c < P.at.rfx ? k : legs);
  }

  /** In the hand, underfoot, or hanging in the air behind someone who meditates. */
  private carry(where: 'hand' | 'board' | 'float' | 'sky', dt: number, time: number) {
    const { sword, figure } = this;
    if (where !== this.held) {
      this.held = where;
      this.settle = 0;
      (where === 'hand' ? figure.bones.handR : figure.group).add(sword);
      sword.position.set(0, -0.035, 0);
      sword.rotation.set(0, 0, 0);
      sword.scale.setScalar(1);
    }
    this.settle = Math.min(1, this.settle + dt * 3.5);
    const k = smooth(0, 1, this.settle);
    if (where === 'board') {
      // Turned on its side, so that the flat of the blade is underfoot.
      sword.rotation.z = Math.PI / 2;
      sword.scale.set(lerp(1, 2.4, k), lerp(1, 5.5, k), lerp(1, 1.9, k));
      sword.position.set(0, -0.02, -1.15 * k);
    } else if (where === 'sky') {
      // Thrown up turning, until it is one of the many up there.
      const up = this.settle * 3.5;
      sword.rotation.set(-Math.PI / 2, 0, up * 9);
      sword.position.set(-0.2, 2 + this.settle * 6.5, 0.12);
      sword.scale.setScalar(smooth(1, 0.55, this.settle));
    } else if (where === 'float') {
      sword.rotation.set(Math.PI / 2, 0, 0);
      sword.position.set(0, 1.62 + Math.sin(time * 1.1) * 0.04, -0.5 - (1 - k) * 0.5);
      sword.scale.setScalar(k);
    }
  }
}

/** Small movements of someone who stands still. */
function breathe(o: Float32Array, time: number, amount: number) {
  const b = Math.sin(time * 1.7) * amount;
  o[P.at.chestX] += b * 0.018;
  o[P.at.y] += b * 0.004 - 0.004;
  o[P.at.ry] += b * 0.007;
  o[P.at.ly] += b * 0.007;
  o[P.at.x] += Math.sin(time * 0.6) * 0.012 * amount;
}

/** The pose of the warning and the pose of the blow, for each attack. */
const MOVES: Record<string, [string, string]> = {
  slash: ['raise', 'chop'], lunge: ['coil', 'stab'], thrust: ['coil', 'stab'], shoot: ['draw', 'loose'], sweep: ['wind', 'sweep'],
  hook: ['aim', 'hook'], reap: ['gauge', 'reap'], douse: ['lift', 'douse'],
  lance: ['coil', 'stab'], wheel: ['furlPole', 'wheel'], toll: ['hush', 'toll'], lamps: ['call', 'fall'],
  stamp: ['hoist', 'stamp'], shove: ['wind', 'sweep'], echo: ['vanish', 'appear'], stroke: ['consider', 'stroke'],
  cut: ['cutCopy', 'cutBlow'], cut1: ['cut1Copy', 'cut1Blow'], cut2: ['cut2Copy', 'cut2Blow'], crescent: ['crescentCopy', 'crescentBlow'], ripple: ['rippleCopy', 'rippleBlow'],
  slam: ['heave', 'crash'], rain: ['heave', 'crash'], cross: ['heave', 'crash'], spit: ['gather', 'cast'], swirl: ['furl', 'unfurl'],
};

const SCALE: Partial<Record<Enemy['kind'], number>> = { guardian: 1.75, abbot: 1.95, wraith: 1.12, snuffer: 1.22, lastlamp: 1.6, sealer: 1.95, copyist: 1.6 };
/** Attacks that look different in other hands. */
const OWN: Partial<Record<Enemy['kind'], Record<string, [string, string]>>> = {
  lastlamp: { sweep: MOVES.reap }, demon: { rain: ['rainCopy', 'rainBlow'] }, copyist: { rain: ['rainCopy', 'rainBlow'] },
};
/** How those end who do not fall down. */
const ENDS: Partial<Record<Enemy['kind'], string>> = { lastlamp: 'kneel', copyist: 'sit' };

/** A low desk with one sheet on it, and one line on the sheet. */
function deskGeometry() {
  const [y, z, wood] = [0.44, 0.66, '#4a2f28'];
  const parts = [paint(box(1.05, 0.035, 0.42, 0, y - 0.018, z), wood)];
  for (const s of [-1, 1]) parts.push(paint(box(0.05, y - 0.03, 0.36, s * 0.44, (y - 0.03) / 2, z), wood), paint(box(0.04, 0.045, 0.42, s * 0.52, y, z), wood));
  parts.push(paint(box(0.56, 0.006, 0.3, 0.02, y + 0.004, z), '#f1efe8'), paint(box(0.36, 0.006, 0.034, 0.02, y + 0.008, z), '#101116'));
  parts.push(paint(box(0.12, 0.03, 0.17, -0.4, y + 0.015, z), '#23252c'));
  return join(parts);
}

/** One metre of red cord with a short blade at its far end, thin because the length is stretched to nine. */
function dartGeometry() {
  return join([
    paint(new THREE.CylinderGeometry(0.012, 0.012, 0.94, 5).rotateX(Math.PI / 2).translate(0, 0, 0.47), '#c9341f'),
    paint(new THREE.ConeGeometry(0.06, 0.06, 4).rotateX(Math.PI / 2).scale(0.3, 1, 1).translate(0, 0, 0.97), '#d3d9d8'),
  ]);
}

/** She sweeps while she waits, and while she talks. */
function sweeping(o: Float32Array, time: number) {
  const k = Math.sin(time * 1.7);
  o[P.at.bx] += k * 0.42;
  o[P.at.rx] += k * 0.05;
  o[P.at.chestY] += k * 0.16;
  o[P.at.by] += Math.max(0, Math.cos(time * 1.7)) * 0.1;
}

/** Seconds to get down and put the weapon away. */
const BEG = 1;

/** Thrown up into the air by a blow. */
const lifted = (e: Enemy) => e.state === 'lifted';

export class PersonActor {
  readonly figure: Figure;
  private desk: THREE.Mesh | null = null;
  private dart: THREE.Mesh | null = null;
  private phase = Math.random() * 6;
  private flash = 0;

  constructor(readonly kind: Enemy['kind'], outline = false) {
    this.figure = new Figure(kind, outline ? { ...OUTFITS[kind], sketch: true } : OUTFITS[kind], SCALE[kind] ?? MASTER_SCALE[kind] ?? 1);
  }

  hit() {
    this.flash = 1;
  }

  update(e: Enemy, dt: number, time: number) {
    const f = this.figure;
    const o = f.target;
    const speed = Math.hypot(e.vx, e.vz) / f.scale;
    const ghost = e.kind === 'wraith';
    const attack = e.attack?.name ?? '';
    let action: string = e.state;
    let blend = 0.12;
    let plant = !ghost;
    const play = (name: string, k: number, fade: number) => {
      P.sample(o, P.CLIPS[name], clamp(k, 0, 1));
      action = name;
      blend = fade;
    };
    f.draw = -1;
    // Put down once, it stays down, unless they are left alone and take heart.
    f.laid = e.state === 'yield' ? f.laid || (kneels(e) && e.t > BEG * 0.52) : e.state === 'dead' && f.laid;
    const moves = MASTER_MOVES[e.kind]?.[attack] ?? OWN[e.kind]?.[attack] ?? MOVES[attack] ?? MOVES.slash;
    const ends = MASTER_ENDS[e.kind] ?? ENDS[e.kind];
    if (e.state === 'windup') {
      const k = e.t / e.windup;
      play(moves[0], k, 0.16);
      if (attack === 'shoot') f.draw = smooth(0.28, 0.7, k);
    } else if (e.state === 'recover') {
      // A cut that runs on into the next keeps its own pace.
      const { recover, next } = e.attack!;
      play(moves[1], e.t / (next ? Math.max(recover, 0.45) : recover), 0.05);
    } else if (e.state === 'stagger') {
      play('reel', e.t / (REEL[e.kind] ?? 0.9), 0.06);
      if (f.hangs) [o[P.at.bx], o[P.at.by], o[P.at.bz]] = [-0.35, 0.9, 0.3];
    } else if (lifted(e)) {
      play('lifted', e.t / 0.6, 0.08);
      o[P.at.turn] = e.t * 1.7;
      plant = false;
    } else if (kneels(e)) {
      play(e.kind === 'archer' ? 'surrenderBow' : 'surrender', e.t / BEG, 0.12);
      if (e.t > BEG) {
        // The clasped hands shake, and the head goes down between two looks up.
        const plead = Math.sin(time * 2.1 + e.id);
        o[P.at.ry] += Math.sin(time * 13) * 0.012 * Math.max(0, plead);
        o[P.at.ly] += Math.sin(time * 13) * 0.012 * Math.max(0, plead);
        o[P.at.chestX] += 0.12 - plead * 0.12;
        o[P.at.headX] += 0.14 - plead * 0.2;
      }
    } else if (e.state === 'yield' && f.laid && e.t < MERCY.rise) {
      play('thanks', e.t / MERCY.rise, 0.1);
    } else if (e.state === 'dead') {
      if (ends) play(ends, e.t / (e.kind in MASTER_ENDS ? YIELD : 1.6), 0.2);
      else play('dead', e.t / 0.9, 0.08);
      plant = false;
    } else if (speed > 0.4 && !ghost) {
      this.phase = (this.phase + (dt * speed) / P.stride(speed)) % 1;
      const ready = P.READY[e.kind];
      P.gait(o, this.phase, speed, e.kind === 'guardian' || e.kind === 'sealer' ? 'heavy' : e.kind === 'archer' || f.laid ? 'free' : 'armed');
      if (f.hangs || e.kind === 'sealer') {
        // A long pole would drag on the ground behind a runner, and a seal is not swung.
        const carried = e.alert && ready ? ready : P.STAND[e.kind];
        for (let i = P.at.rx; i < P.at.rfx; i++) o[i] = carried[i];
      }
      // Someone who circles a foe keeps the guard up over moving feet.
      if (e.alert && ready) {
        const along = (e.vx * Math.sin(e.yaw) + e.vz * Math.cos(e.yaw)) / f.scale;
        const guard = 1 - smooth(2.4, 4.4, speed);
        for (let i = P.at.chestX; i < P.at.two; i++) o[i] = lerp(o[i], ready[i], guard);
        sidestep(o, clamp(along / speed, -1, 1), (e.vx * Math.cos(e.yaw) - e.vz * Math.sin(e.yaw)) / f.scale / speed);
      }
      action = 'walk';
    } else {
      o.set((e.alert ? P.READY[e.kind] : undefined) ?? P.STAND[e.kind] ?? P.RELAX);
      action = e.alert ? 'ready' : 'stand';
      blend = 0.25;
      breathe(o, time + e.id * 1.7, 1.3);
      if (e.kind === 'kuzhu') sweeping(o, time);
      if (ghost) {
        // Drifting forward, the ghost leans and lets its arms trail.
        const k = clamp(speed / 5, 0, 1);
        o[P.at.chestX] += k * 0.25;
        o[P.at.rz] -= k * 0.3;
        o[P.at.lz] -= k * 0.4;
        o[P.at.ry] += Math.sin(time * 1.3) * 0.05;
        o[P.at.ly] += Math.sin(time * 1.3 + 2) * 0.05;
      }
    }
    f.group.position.set(e.x, e.y + (ghost ? 0.35 + Math.sin(time * 1.8 + e.id) * 0.15 : 0), e.z);
    f.group.rotation.y = e.yaw;
    if (e.state === 'dead' && !ends) f.group.position.y -= Math.max(0, e.t - 1.4) * 0.8 * f.scale;
    this.flash = Math.max(0, this.flash - dt * 7);
    f.material.emissive.setRGB(this.flash * 0.55, this.flash * 0.1, this.flash * 0.05);
    if (e.outline) {
      // Filled in for as long as he can be cut.
      f.solid.value = damp(f.solid.value, solid(e) ? 1 : 0, 22, dt);
      f.mesh.castShadow = f.solid.value > 0.5;
    }
    if (e.kind === 'copyist' && e.state === 'dead') {
      if (!this.desk) f.group.add((this.desk = new THREE.Mesh(deskGeometry(), inkMaterial({ vertexColors: true, wash: 0.2 }))));
      this.desk.castShadow = true;
      this.desk.scale.setScalar(Math.max(0.001, smooth(0.9, 1.7, e.t)));
    }
    f.update(dt, time, action, blend, plant);
    if (e.kind === 'yanjiu') this.fling(e);
  }

  /** The blade that flies out on its cord and is pulled home. */
  private fling(e: Enemy) {
    const out = e.state === 'recover' && e.attack?.name === 'cord' ? smooth(0, 0.12, e.t) * smooth(0.36, 0.22, e.t) : 0;
    if (out > 0 && !this.dart) this.figure.group.add((this.dart = new THREE.Mesh(dartGeometry(), inkMaterial({ vertexColors: true, wash: 0.1 }))));
    if (!this.dart) return;
    this.dart.visible = out > 0.02;
    // The blade is drawn at the end of a cord one metre long, which is then stretched.
    const s = this.figure.scale;
    this.dart.position.set(-0.04, 1.2, 0.8).multiplyScalar(s);
    this.dart.scale.set(1, 1, Math.max(0.01, out * (e.attack?.size ?? 9) - 0.8 * s));
  }

  dispose() {
    this.dart?.geometry.dispose();
    (this.dart?.material as THREE.Material | undefined)?.dispose();
    this.desk?.geometry.dispose();
    (this.desk?.material as THREE.Material | undefined)?.dispose();
    this.figure.dispose();
  }
}

/** The feet of a gait turned to walk another way than the body faces. */
function sidestep(o: Float32Array, along: number, across: number) {
  for (const i of [P.at.rfx, P.at.lfx]) {
    const z = o[i + 2];
    o[i] = o[i] * 1.5 + z * across * 0.6;
    o[i + 2] = z * along;
  }
}

export class WolfActor {
  readonly wolf = new Wolf();
  /** 0..1, thrown on its back. */
  private turned = 0;
  private flash = 0;
  hit() {
    this.flash = 1;
  }
  update(e: Enemy, dt: number, time: number) {
    this.wolf.group.position.set(e.x, e.y - (e.state === 'dead' ? Math.max(0, e.t - 1.4) * 0.8 : 0), e.z);
    this.turned = damp(this.turned, lifted(e) ? 1 : 0, 9, dt);
    this.wolf.group.position.y += this.turned * 1.5;
    this.wolf.group.rotation.set(0, e.yaw + (lifted(e) ? e.t * 1.7 : 0), this.turned * 2.7, 'YXZ');
    this.flash = Math.max(0, this.flash - dt * 7);
    this.wolf.material.emissive.setRGB(this.flash * 0.55, this.flash * 0.1, this.flash * 0.05);
    this.wolf.update(e, dt, time);
  }
}

/** Things without a skeleton of ours. The rules keep them on the ground, and those that fly or leap are lifted here. */
export class CreatureActor {
  readonly body: Moth | Husk | Blot;
  private flash = 0;
  constructor(kind: 'moth' | 'husk' | 'blot' | 'droplet') {
    this.body = kind === 'moth' ? new Moth() : kind === 'husk' ? new Husk() : new Blot(kind === 'blot' ? 1.15 : 0.69);
  }
  hit() {
    this.flash = 1;
  }
  update(e: Enemy, dt: number, time: number) {
    this.body.act(e, dt, time);
    this.flash = Math.max(0, this.flash - dt * 7);
    const lit = this.body instanceof Husk ? this.body.glow : 0;
    this.body.material.emissive.setRGB(this.flash * 0.55 + lit * 0.8, this.flash * 0.1 + lit * 0.24, this.flash * 0.05 + lit * 0.04);
  }
}

type EnemyActor = PersonActor | WolfActor | CreatureActor;
export const actorFor = (kind: Enemy['kind'], outline = false): EnemyActor =>
  kind === 'wolf' ? new WolfActor() : kind === 'moth' || kind === 'husk' || kind === 'blot' || kind === 'droplet' ? new CreatureActor(kind) : new PersonActor(kind, outline);
export const bodyOf = (a: EnemyActor) => (a instanceof WolfActor ? a.wolf : a instanceof CreatureActor ? a.body : a.figure);

/** Beasts and blots under the outline rule: the same body, drawn in charcoal until it can be cut. */
class Sketch {
  private readonly full = { value: 0 };
  private readonly line = charcoalMaterial(this.full);
  constructor(private readonly body: { mesh: THREE.SkinnedMesh; material: THREE.Material }) {
    body.mesh.material = this.line;
  }
  update(e: Enemy, dt: number) {
    this.full.value = damp(this.full.value, solid(e) ? 1 : 0, 22, dt);
    const there = this.full.value > 0.97;
    this.body.mesh.material = there ? this.body.material : this.line;
    this.body.mesh.castShadow = this.full.value > 0.5;
  }
  dispose() {
    this.line.dispose();
  }
}

/** Every living thing on screen, kept in step with the simulation. */
export class Actors {
  readonly group = new THREE.Group();
  readonly player = new PlayerActor();
  private readonly enemies = new Map<number, EnemyActor>();
  private readonly sketches = new Map<number, Sketch>();
  private readonly people: { figure: Figure; id: string; name: string; yaw: number; met: number; guest?: boolean }[] = [];

  constructor(private readonly w: World) {
    this.group.add(this.player.figure.group);
    for (const n of [...w.region.npcs, ...w.masters]) {
      const figure = new Figure(n.look ?? n.id, OUTFITS[n.look ?? n.id], MASTER_SCALE[n.id] ?? 1);
      figure.group.position.set(n.x, w.floor(n.x, n.z, 99), n.z);
      figure.group.rotation.y = n.yaw;
      this.group.add(figure.group);
      this.people.push({ figure, id: n.look ?? n.id, name: n.id, yaw: n.yaw, met: 9 });
    }
  }

  /** Once the picture is finished, those who were spared sit by the noodle stall like anybody else. */
  private seatGuests() {
    for (const [id, x, z] of [['abbot', 9.4, 169.6], ['lastlamp', 8.4, 172.4], ['copyist', 9.6, 175.2]] as const) {
      const figure = new Figure(id, { ...OUTFITS[id], weapon: undefined }, 1);
      const yaw = Math.atan2(12.8 - x, 172.2 - z);
      figure.group.position.set(x, this.w.floor(x, z, 99), z);
      figure.group.rotation.y = yaw;
      this.group.add(figure.group);
      this.people.push({ figure, id, name: id, yaw, met: 9, guest: true });
    }
  }

  hit(id: number) {
    this.enemies.get(id)?.hit();
  }

  position(id: number) {
    const a = this.enemies.get(id);
    return a && bodyOf(a).group.position;
  }

  update(dt: number, time: number, x: number, y: number, z: number) {
    const p = this.w.player;
    this.player.update(p, this.w, dt, time, x, y, z);
    if (this.w.finished && this.w.region.id === 'valley' && !this.people.some((n) => n.guest)) this.seatGuests();
    const seen = new Set<number>();
    for (const e of this.w.enemies) {
      const d = Math.hypot(e.x - p.x, e.z - p.z);
      if (d > 85) continue;
      seen.add(e.id);
      let a = this.enemies.get(e.id);
      if (!a) {
        a = actorFor(e.kind, e.outline);
        if (e.outline && !(a instanceof PersonActor)) this.sketches.set(e.id, new Sketch(bodyOf(a)));
        this.enemies.set(e.id, a);
        this.group.add(bodyOf(a).group);
      }
      if (a instanceof PersonActor) a.figure.distant = d > 45;
      // They slow down with the world, and the hero does not.
      a.update(e, dt * this.w.pace, time);
      this.sketches.get(e.id)?.update(e, dt);
    }
    for (const [id, a] of this.enemies) {
      if (seen.has(id)) continue;
      const g = bodyOf(a);
      this.group.remove(g.group);
      (a instanceof PersonActor ? a : g).dispose();
      this.enemies.delete(id);
      this.sketches.get(id)?.dispose();
      this.sketches.delete(id);
    }
    for (const n of this.people) {
      const g = n.figure.group;
      const d = Math.hypot(g.position.x - p.x, g.position.z - p.z);
      // Whoever crosses swords is drawn as the one who fights.
      g.visible = d < 90 && n.id !== this.w.duel?.master.id;
      if (!g.visible) continue;
      const want = d < 6 || (d < 13 && !n.guest && amazed(this.w, n.name)) ? Math.atan2(p.x - g.position.x, p.z - g.position.z) : n.yaw;
      g.rotation.y = dampAngle(g.rotation.y, want, 3, dt);
      n.figure.distant = d > 45;
      const o = n.figure.target;
      o.set(P.STAND[n.id] ?? P.RELAX);
      breathe(o, time + n.yaw * 3, 1);
      if (n.id === 'kuzhu') sweeping(o, time);
      o[P.at.headX] += Math.sin(time * 0.9 + n.yaw * 3) * 0.05;
      // Whoever has a hand free greets a guest, once each visit.
      n.met = d > 9 ? -1 : n.met < 0 ? (d < 4.5 ? 0 : -1) : n.met + dt;
      // Someone who has come up a tier is seen from farther off, and is bowed to for longer.
      const awe = d < 13 && !n.guest && !OUTFITS[n.id].weapon && amazed(this.w, n.name);
      const greets = awe || (n.met >= 0.35 && n.met < 1.7 && !OUTFITS[n.id].weapon);
      if (greets) o.set(P.SALUTE);
      if (awe) {
        // Down over the joined hands, and slowly up again.
        const k = 0.5 + 0.5 * Math.sin(time * 1.5 + n.yaw * 3);
        o[P.at.chestX] += 0.25 + k * 0.4;
        o[P.at.headX] += 0.15 + k * 0.2;
      }
      n.figure.update(dt, time, greets ? 'salute' : 'stand', 0.3, true);
    }
  }
}

export const heightOf = (e: Enemy) => ENEMIES[e.kind].height;
