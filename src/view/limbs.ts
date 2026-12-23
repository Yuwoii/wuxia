import * as THREE from 'three';
import { clamp } from '../sim/math';

/** What people and animals share: limbs that reach for a place, and loose strands that follow. */

const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const xAxis = new THREE.Vector3();
const yAxis = new THREE.Vector3();
const zAxis = new THREE.Vector3();
const m1 = new THREE.Matrix4();
const q1 = new THREE.Quaternion();
const q2 = new THREE.Quaternion();

/** What `bend` reads: where the limb starts, where it should end and which way its joint points. */
export const start = new THREE.Vector3();
export const goal = new THREE.Vector3();
export const pole = new THREE.Vector3();
/** What `bend` answers: the place of the joint and the turn of both bones. */
export const joint = new THREE.Vector3();
export const upperQ = new THREE.Quaternion();
export const lowerQ = new THREE.Quaternion();

/** Turn of a bone in the world, without its scale. */
export const worldTurn = (bone: THREE.Object3D, out: THREE.Quaternion) => out.setFromRotationMatrix(m1.extractRotation(bone.matrixWorld));

/** Bends a limb of two bones so that its end reaches `goal`, which moves nearer if it is too far. */
export function bend(a: number, b: number, hinge: number) {
  v1.subVectors(goal, start);
  const d = clamp(v1.length(), Math.abs(a - b) + 0.06, a + b - 0.003);
  v1.normalize();
  goal.copy(start).addScaledVector(v1, d);
  v2.copy(pole).addScaledVector(v1, -pole.dot(v1));
  if (v2.lengthSq() < 1e-5) v2.set(0, 0, 1).addScaledVector(v1, -v1.z);
  v2.normalize();
  const cos = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const sin = Math.sqrt(1 - cos * cos);
  joint.copy(start).addScaledVector(v1, a * cos).addScaledVector(v2, a * sin);
  xAxis.crossVectors(v1, v2).multiplyScalar(hinge);
  const point = (from: THREE.Vector3, to: THREE.Vector3, out: THREE.Quaternion) => {
    yAxis.subVectors(from, to).normalize();
    zAxis.crossVectors(xAxis, yAxis);
    out.setFromRotationMatrix(m1.makeBasis(xAxis, yAxis, zAxis));
  };
  point(start, joint, upperQ);
  point(joint, goal, lowerQ);
}

/** A strip of cloth or hair that lags behind its owner. */
export class Strand {
  private readonly now: THREE.Vector3[] = [];
  private readonly old: THREE.Vector3[] = [];
  private readonly rest: THREE.Vector3[];
  private readonly long: number[];
  /** Where each joint is held back from, set by the owner before every step. */
  readonly wall: THREE.Vector3[];
  readonly out = new THREE.Vector3();
  walled = false;

  constructor(
    readonly bones: THREE.Bone[], points: THREE.Vector3[],
    /** How strongly it returns to its hanging shape. */
    private readonly pull: number, private readonly drag: number, private readonly weight: number, private readonly wind: number,
  ) {
    this.rest = bones.map((_, i) => points[i + 1].clone().sub(points[i]));
    this.long = this.rest.map((r) => r.length());
    this.wall = this.rest.map(() => new THREE.Vector3());
  }

  /** Adds this much to how far the cloth moves in each step. */
  push(by: THREE.Vector3) {
    for (const p of this.old) p.sub(by);
  }

  /** `hang` gives the wanted direction of each part in world space. */
  step(dt: number, time: number, scale: number, hang: (i: number, out: THREE.Vector3) => void) {
    const e = this.bones[0].matrixWorld.elements;
    const { now, old } = this;
    if (!now.length || Math.abs(now[0].x - e[12]) + Math.abs(now[0].y - e[13]) + Math.abs(now[0].z - e[14]) > 3.5 * scale) {
      now.length = old.length = 0;
      now.push(new THREE.Vector3(e[12], e[13], e[14]));
      for (let i = 0; i < this.bones.length; i++) {
        hang(i, v1);
        now.push(now[i].clone().addScaledVector(v1.normalize(), this.long[i] * scale));
      }
      for (const p of now) old.push(p.clone());
    }
    now[0].set(e[12], e[13], e[14]);
    const keep = Math.exp(-this.drag * dt);
    const pull = 1 - Math.exp(-this.pull * dt);
    for (let i = 1; i < now.length; i++) {
      const p = now[i];
      const l = old[i];
      const len = this.long[i - 1] * scale;
      const gust = (Math.sin(time * 1.9 + p.x * 0.5 + p.z * 0.4 + i * 0.8) + Math.sin(time * 4.3 + p.z + i)) * this.wind * dt * dt * scale;
      const vx = (p.x - l.x) * keep;
      const vy = (p.y - l.y) * keep;
      const vz = (p.z - l.z) * keep;
      l.copy(p);
      p.x += vx + gust;
      p.y += vy - this.weight * dt * dt * scale;
      p.z += vz + gust * 0.7;
      hang(i - 1, v1);
      v1.normalize().multiplyScalar(len).add(now[i - 1]);
      p.lerp(v1, pull);
      if (this.walled) {
        const inside = v2.subVectors(this.wall[i - 1], p).dot(this.out);
        if (inside > 0) p.addScaledVector(this.out, inside);
      }
      v1.subVectors(p, now[i - 1]);
      p.copy(now[i - 1]).addScaledVector(v1, len / (v1.length() || 1));
    }
  }

  /** Turns the bones to follow the joints. */
  apply() {
    for (let i = 0; i < this.bones.length; i++) {
      const bone = this.bones[i];
      q1.setFromRotationMatrix(m1.extractRotation(bone.parent!.matrixWorld));
      v1.subVectors(this.now[i + 1], this.now[i]).normalize().applyQuaternion(q2.copy(q1).invert());
      bone.quaternion.setFromUnitVectors(v2.copy(this.rest[i]).normalize(), v1);
      bone.updateMatrix();
      bone.matrixWorld.multiplyMatrices(bone.parent!.matrixWorld, bone.matrix);
    }
  }
}
