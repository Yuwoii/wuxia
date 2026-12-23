import * as THREE from 'three';
import { angleDelta, clamp, smooth } from '../sim/math';
import { inkMaterial } from './ink';
import { charcoalMaterial } from './inkfolk';
import { bend, goal, joint, lowerQ, pole, start, Strand, upperQ, worldTurn } from './limbs';
import { dress, type Outfit } from './outfit';
import { at, COUNT, RELAX } from './poses';
import { BONES, hemRest, LENGTH, PANELS, PARENT, REST, type Bone } from './skeleton';

export { OUTFITS, swordGeometry, tasselGeometry, type Outfit } from './outfit';

/** A jointed person. Poses say where hands, blade and feet are, and the joints follow from that. */

const DOWN = new THREE.Vector3(0, -1, 0);
const v1 = new THREE.Vector3();
const v2 = new THREE.Vector3();
const v3 = new THREE.Vector3();
const xAxis = new THREE.Vector3();
const yAxis = new THREE.Vector3();
const zAxis = new THREE.Vector3();
const m1 = new THREE.Matrix4();
const q1 = new THREE.Quaternion();
const euler = new THREE.Euler(0, 0, 0, 'YXZ');
const hipsAt = new THREE.Vector3();
const chestAt = new THREE.Vector3();
const hipsQ = new THREE.Quaternion();
const chestQ = new THREE.Quaternion();
const endQ = new THREE.Quaternion();
const aim = new THREE.Vector3();
const rightHand = new THREE.Vector3();
const rightAim = new THREE.Vector3();
const headQ = new THREE.Quaternion();
const back = new THREE.Vector3();
const hipBack = new THREE.Vector3();
const behind = new THREE.Vector3();
const from = new THREE.Vector3();
const leg = new THREE.Vector3();

const change = new THREE.Vector3();
/** A faster change of speed than this, in m/s, takes the cloth along instead of throwing it about. */
const JOLT = 9;

const point = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]);
/** Height about which a somersault turns. */
const MIDDLE = 1.0;

export class Figure {
  readonly group = new THREE.Group();
  readonly bones = {} as Record<Bone, THREE.Bone>;
  readonly target = RELAX.slice();
  readonly pose = RELAX.slice();
  readonly mesh: THREE.SkinnedMesh;
  readonly material: THREE.MeshToonMaterial;
  /** Extra turn of the whole body, for somersaults. */
  flip = 0;
  /** Turn about the long axis of the body, however the body is tipped. */
  spin = 0;
  /** The weapon lies on the ground, and stays there. */
  laid = false;
  private down = 0;
  private readonly place = new THREE.Matrix4();
  /** 0..1, how close the elbows are held to the ribs. */
  tuck = 0;
  /** Too far away for anyone to see cloth move. */
  distant = false;
  /** 0..1, how far a bow is drawn. Negative hides the arrow. */
  draw = -1;
  /** 0..1, how far a sketched figure is filled in. */
  readonly solid = { value: 0 };
  private action = '';
  /** Carries a long pole with something hanging from its end. */
  readonly hangs: boolean;
  private readonly was = new THREE.Vector3();
  private readonly speed = new THREE.Vector3();
  private readonly offset = new Float32Array(COUNT);
  private fade = 1;
  private readonly hair: Strand | null;
  private readonly sash: Strand | null;
  private readonly sleeves: Strand[] = [];
  private readonly skirt: { strand: Strand; angle: number; side: 'R' | 'L'; rest: THREE.Vector3[]; hang: THREE.Vector3[] }[] = [];

  constructor(key: string, private readonly outfit: Outfit, readonly scale = 1) {
    this.hangs = ['lamp', 'coldlamp', 'snuffer'].includes(outfit.weapon ?? '');
    this.material = outfit.sketch ? charcoalMaterial(this.solid) : inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.14 });
    this.mesh = new THREE.SkinnedMesh(dress(key, outfit), this.material);
    const list = BONES.map((name) => {
      const bone = new THREE.Bone();
      this.bones[name] = bone;
      const parent = PARENT[name];
      const [x, y, z] = REST[name];
      if (parent) {
        const [px, py, pz] = REST[parent];
        bone.position.set(x - px, y - py, z - pz);
        this.bones[parent].add(bone);
      }
      return bone;
    });
    this.mesh.add(this.bones.root);
    this.mesh.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(list));
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    // Wide enough for lunges, leaps and long weapons.
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 2.8);
    this.group.scale.setScalar(scale);
    this.group.add(this.mesh);
    const b = this.bones;
    const cloth = !outfit.stone;
    const long = outfit.hairStyle === 'knot' || outfit.hairStyle === 'long';
    this.hair = cloth && long ? new Strand([b.hair0, b.hair1, b.hair2], [point(REST.hair0), point(REST.hair1), point(REST.hair2), new THREE.Vector3(0, 1.12, -0.155)], 2.6, 1.8, 7, 2.2) : null;
    this.sash = cloth ? new Strand([b.sash0, b.sash1, b.sash2], [point(REST.sash0), point(REST.sash1), point(REST.sash2), new THREE.Vector3(0.08, 0.34, -0.27)], 1.8, 1.5, 7, 2.6) : null;
    if (cloth && (outfit.sleeve ?? 0.5) > 0.1) {
      for (const side of ['R', 'L'] as const) {
        const from = point(REST[`sleeve${side}`]);
        this.sleeves.push(new Strand([b[`sleeve${side}`]], [from, from.clone().add(new THREE.Vector3(0, -0.03, -0.2))], 2, 2.4, 9, 1.2));
      }
    }
    if (cloth) {
      for (const p of PANELS) {
        const points = [point(REST[`${p.name}0`]), point(REST[`${p.name}1`]), point(hemRest(p.angle))];
        this.skirt.push({
          strand: new Strand([b[`${p.name}0`], b[`${p.name}1`]], points, 15, 5, 5, 1.8), angle: p.angle, side: p.angle < 0 ? 'R' : 'L',
          rest: [points[1].clone().sub(points[0]).normalize(), points[2].clone().sub(points[1]).normalize()], hang: [new THREE.Vector3(), new THREE.Vector3()],
        });
      }
    }
  }

  /**
   * Shows the target pose at once, except just after `action` changes. The difference between the
   * two poses then fades over `blend` seconds, so that quick moves keep their timing.
   */
  update(dt: number, time: number, action: string, blend: number, planted: boolean) {
    const p = this.pose;
    if (action !== this.action) {
      this.action = action;
      for (let i = 0; i < COUNT; i++) this.offset[i] = p[i] - this.target[i];
      // A finished spin equals no spin.
      this.offset[at.turn] = angleDelta(this.target[at.turn], p[at.turn]);
      this.fade = 0;
    }
    this.fade = Math.min(1, this.fade + dt / blend);
    const left = 1 - smooth(0, 1, this.fade);
    for (let i = 0; i < COUNT; i++) p[i] = this.target[i] + this.offset[i] * left;
    this.solve(planted);
    this.group.updateMatrixWorld(true);
    if (this.laid || this.down > 0) this.putDown(dt);
    if (this.skirt.length && !this.distant) this.sway(dt, time);
  }

  /** Flat on the ground before the knees, from where the hand let it go. */
  private putDown(dt: number) {
    const bow = this.outfit.weapon === 'bow';
    const held = this.bones[bow ? 'heldL' : 'heldR'];
    if (this.down === 0) {
      xAxis.set(0, 1, 0);
      zAxis.set(1, 0, 0.14).normalize();
      yAxis.crossVectors(zAxis, xAxis);
      this.place.makeBasis(xAxis, yAxis, zAxis).setPosition(bow ? 0.06 : -0.4, 0.04, 0.62).premultiply(this.group.matrixWorld);
    }
    this.down = this.laid ? Math.min(1, this.down + dt * 9) : Math.max(0, this.down - dt * 5);
    m1.copy(held.parent!.matrixWorld).invert().multiply(this.place).decompose(v1, q1, v2);
    const k = smooth(0, 1, this.down);
    held.position.copy(v1).multiplyScalar(k);
    held.quaternion.identity().slerp(q1, k);
    held.updateMatrixWorld(true);
  }

  private solve(planted: boolean) {
    const b = this.bones;
    const p = this.pose;
    const turn = (bone: THREE.Bone, world: THREE.Quaternion, parent: THREE.Quaternion) => bone.quaternion.copy(q1.copy(parent).invert()).multiply(world);

    b.root.quaternion.setFromEuler(euler.set(p[at.pitch] + this.flip, p[at.turn], p[at.roll]));
    if (this.spin) b.root.quaternion.multiply(q1.setFromAxisAngle(v1.set(0, 1, 0), this.spin));
    v1.set(0, MIDDLE, 0);
    b.root.position.set(0, p[at.up], 0);
    if (p[at.mid]) b.root.position.addScaledVector(v1, p[at.mid]).sub(v2.copy(v1).applyQuaternion(b.root.quaternion).multiplyScalar(p[at.mid]));
    else if (this.flip) b.root.position.add(v1).sub(v2.copy(v1).applyAxisAngle(v3.set(1, 0, 0), this.flip));

    // The feet come first, since they say how low the hips must be.
    const feet = [['R', at.rfx, -1], ['L', at.lfx, 1]] as const;
    hipsQ.setFromEuler(euler.set(p[at.hipX], p[at.hipY], p[at.hipZ]));
    hipsAt.set(p[at.x], REST.hips[1] + p[at.y], p[at.z]);
    const ankle = (i: number, side: number) => {
      const toe = side * p[i + 3];
      const lift = p[i + 4];
      euler.set(lift, toe, 0);
      endQ.setFromEuler(euler);
      // Up on the ball of the foot, or back on the heel.
      const pivot = lift > 0 ? 0.1 : -0.05;
      goal.set(0, REST.footR[1], -pivot).applyQuaternion(endQ);
      goal.x += p[i] + Math.sin(toe) * pivot;
      goal.y += p[i + 1];
      goal.z += p[i + 2] + Math.cos(toe) * pivot;
    };
    if (planted) {
      const reach = LENGTH.thigh + LENGTH.shin - 0.012;
      for (const [, i, side] of feet) {
        ankle(i, side);
        start.set(side * REST.thighL[0], REST.thighL[1] - REST.hips[1], 0).applyQuaternion(hipsQ);
        const flat = Math.hypot(goal.x - start.x - hipsAt.x, goal.z - start.z - hipsAt.z);
        const high = goal.y + Math.sqrt(Math.max(0.05, reach * reach - flat * flat)) - start.y;
        if (hipsAt.y > high) hipsAt.y = high;
      }
    }
    b.hips.position.copy(hipsAt);
    b.hips.quaternion.copy(hipsQ);
    for (const [name, i, side] of feet) {
      ankle(i, side);
      start.set(side * REST.thighL[0], REST.thighL[1] - REST.hips[1], 0).applyQuaternion(hipsQ).add(hipsAt);
      const toe = side * p[i + 3];
      pole.set(Math.sin(toe) + side * 0.12, 0, Math.cos(toe)).addScaledVector(v3.set(0, 0, 1).applyQuaternion(hipsQ), 0.6);
      bend(LENGTH.thigh, LENGTH.shin, -1);
      turn(b[`thigh${name}`], upperQ, hipsQ);
      turn(b[`shin${name}`], lowerQ, upperQ);
      turn(b[`foot${name}`], endQ, lowerQ);
    }

    chestQ.setFromEuler(euler.set(p[at.chestX], p[at.chestY], p[at.chestZ]));
    turn(b.spine, chestQ, hipsQ);
    chestAt.set(0, REST.spine[1] - REST.hips[1], 0).applyQuaternion(hipsQ).add(hipsAt);
    // The gaze holds still while the shoulders turn, as far as the neck allows.
    endQ.setFromEuler(euler.set(p[at.headX], p[at.headY], p[at.headZ])).slerp(chestQ, 0.15);
    turn(b.head, endQ, chestQ);

    for (const [name, i, side] of [['R', at.rx, -1], ['L', at.lx, 1]] as const) {
      goal.set(p[i], p[i + 1], p[i + 2]);
      aim.set(p[i + 3], p[i + 4], p[i + 5]).normalize();
      if (side < 0) {
        rightHand.copy(goal);
        rightAim.copy(aim);
      } else if (p[at.two] > 0) {
        // Both hands on one hilt.
        goal.lerp(v1.copy(rightHand).addScaledVector(rightAim, p[at.grip]), p[at.two]);
        aim.lerp(rightAim, p[at.two]).normalize();
      }
      start.set(side * REST.armL[0], REST.armL[1] - REST.spine[1], 0).applyQuaternion(chestQ).add(chestAt);
      pole.set(side * (0.7 - this.tuck * 0.5), -0.55, -0.6).applyQuaternion(chestQ);
      bend(LENGTH.upper, LENGTH.fore, 1);
      turn(b[`arm${name}`], upperQ, chestQ);
      turn(b[`fore${name}`], lowerQ, upperQ);
      // The hand lines its grip up with the blade, and the wrist follows the forearm.
      zAxis.copy(aim);
      yAxis.subVectors(joint, goal).normalize().addScaledVector(v1.set(0, 0.3, 0).applyQuaternion(chestQ), 1);
      // A tray stays level, whatever the arm does.
      if (this.outfit.weapon === 'tray') yAxis.set(0, 1, 0);
      // What hangs from a pole hangs down, or to the front when the pole is upright.
      else if (side < 0 && this.hangs) yAxis.set(0, 1, -0.6);
      yAxis.addScaledVector(zAxis, -yAxis.dot(zAxis));
      if (yAxis.lengthSq() < 1e-4) yAxis.set(1, 0, 0);
      yAxis.normalize();
      xAxis.crossVectors(yAxis, zAxis);
      endQ.setFromRotationMatrix(m1.makeBasis(xAxis, yAxis, zAxis));
      turn(b[`hand${name}`], endQ, lowerQ);
      if (side < 0) rightHand.copy(goal);
    }

    if (this.outfit.weapon === 'bow') {
      const pulled = Math.max(0, this.draw);
      // The string runs from its rest to the right hand.
      v1.subVectors(rightHand, goal).applyQuaternion(q1.copy(endQ).invert());
      b.nock.position.set(0, 0.15, 0).lerp(v1, pulled);
      b.arrow.scale.setScalar(this.draw < 0 ? 0.001 : 1);
      b.arrow.quaternion.setFromUnitVectors(DOWN, v2.copy(v1).lerp(v3.set(0, 0.15, 0), 1 - pulled).normalize().negate());
    }
  }

  private sway(dt: number, time: number) {
    const b = this.bones;
    const steps = clamp(Math.round(dt * 60), 1, 3);
    const h = Math.min(dt, 0.05) / steps;
    const s = this.scale;
    // From here on these are turns in the world.
    worldTurn(b.hips, hipsQ);
    worldTurn(b.head, headQ);
    worldTurn(b.spine, chestQ);
    chestAt.setFromMatrixPosition(b.spine.matrixWorld);
    back.set(0, 0, -1).applyQuaternion(chestQ);
    hipBack.set(0, 0, -1).applyQuaternion(hipsQ);
    behind.set(0, 0, -1).applyQuaternion(headQ);
    this.steady(dt, h);

    for (const panel of this.skirt) {
      const { strand, angle, side, hang } = panel;
      strand.out.set(Math.sin(angle), 0, Math.cos(angle)).applyQuaternion(hipsQ);
      from.setFromMatrixPosition(strand.bones[0].matrixWorld);
      for (const [i, name] of (['thigh', 'shin'] as const).entries()) {
        // Cloth hangs from the hips, but a leg that swings its way carries it along.
        const free = hang[i].copy(panel.rest[i]).applyQuaternion(hipsQ).lerp(DOWN, i ? 0.6 : 0.25).normalize();
        if (!this.outfit.legless) {
          leg.copy(DOWN).applyQuaternion(worldTurn(b[`${name}${side}`], q1)).addScaledVector(strand.out, i ? 0.08 : 0.2).normalize();
          const ahead = leg.dot(strand.out) - free.dot(strand.out);
          if (ahead > 0) free.lerp(leg, smooth(0, 0.25, ahead) * 0.88).normalize();
        }
        strand.wall[i].copy(from).addScaledVector(free, (i ? 0.4 : 0.36) * s);
        from.copy(strand.wall[i]);
      }
      strand.walled = true;
      // The cloth may lag a little into the leg before it is pushed out.
      for (const w of strand.wall) w.addScaledVector(strand.out, -0.04 * s);
      for (let k = 0; k < steps; k++) strand.step(h, time, s, (i, out) => out.copy(hang[i]));
      strand.apply();
    }
    if (this.sash) {
      const k = this.sash;
      k.out.copy(hipBack);
      k.walled = true;
      const panel = this.skirt[3].strand.bones[1].matrixWorld;
      k.wall[0].setFromMatrixPosition(panel).addScaledVector(hipBack, 0.03 * s);
      k.wall[1].copy(k.wall[0]);
      k.wall[2].copy(k.wall[0]);
      for (let n = 0; n < steps; n++) k.step(h, time, s, (_i, out) => out.copy(DOWN).addScaledVector(hipBack, 0.22));
      k.apply();
    }
    if (this.hair) {
      const k = this.hair;
      k.out.copy(back);
      k.walled = true;
      for (const w of k.wall) w.copy(chestAt).addScaledVector(back, 0.15 * s);
      for (let n = 0; n < steps; n++) k.step(h, time, s, (_i, out) => out.copy(DOWN).addScaledVector(behind, 0.12));
      k.apply();
    }
    for (const k of this.sleeves) {
      for (let n = 0; n < steps; n++) k.step(h, time, s, (_i, out) => out.copy(DOWN));
      k.apply();
    }
  }

  private steady(dt: number, h: number) {
    const at = this.group.position;
    const moved = change.subVectors(at, this.was).length();
    this.was.copy(at);
    // Put somewhere else, not moved there.
    if (moved > 3.5 * this.scale || dt <= 0) return;
    change.divideScalar(dt);
    const jolt = v1.subVectors(change, this.speed).length();
    this.speed.copy(change);
    if (jolt <= JOLT) return;
    v1.multiplyScalar((1 - JOLT / jolt) * h);
    for (const { strand } of this.skirt) strand.push(v1);
    for (const k of this.sleeves) k.push(v1);
    this.sash?.push(v1);
    this.hair?.push(v1);
  }

  dispose() {
    this.material.dispose();
    this.mesh.skeleton.dispose();
  }
}
