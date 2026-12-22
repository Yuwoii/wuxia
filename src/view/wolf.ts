import * as THREE from 'three';
import { damp } from '../sim/math';
import type { Enemy } from '../sim/types';
import { inkMaterial } from './ink';
import { boulder, join, limb, paint } from './shapes';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const FUR = '#2b2a31';

function parts() {
  const body = join([
    paint(boulder(2, 3, 0.25).scale(0.24, 0.3, 0.38).translate(0, 0, 0.26), FUR),
    paint(boulder(2, 5, 0.2).scale(0.19, 0.24, 0.42).translate(0, -0.01, -0.22), FUR),
    ...[0, 1, 2, 3, 4].map((i) => paint(new THREE.ConeGeometry(0.075, 0.3, 4).rotateX(-1.05).translate((i % 2 ? 1 : -1) * 0.03, 0.22 - i * 0.012, 0.4 - i * 0.17), '#1c1b20')),
  ]);
  const head = join([
    paint(limb(V(0, 0, -0.1), V(0, 0.16, 0.2), 0.17, 0.12, 7), FUR),
    paint(boulder(2, 8, 0.15).scale(0.13, 0.15, 0.17).translate(0, 0.2, 0.26), FUR),
    paint(limb(V(0, 0.17, 0.34), V(0, 0.13, 0.58), 0.085, 0.045, 6), FUR),
    ...[-1, 1].map((s) => paint(new THREE.ConeGeometry(0.05, 0.17, 4).translate(s * 0.08, 0.36, 0.19), '#1c1b20')),
    ...[-1, 1].map((s) => paint(new THREE.OctahedronGeometry(0.022).translate(s * 0.068, 0.235, 0.385), '#ff5a2a')),
  ]);
  const tail = join([paint(limb(V(0, 0, 0), V(0, -0.1, -0.3), 0.05, 0.085, 6), FUR), paint(limb(V(0, -0.1, -0.3), V(0, -0.14, -0.62), 0.085, 0.01, 6), '#1c1b20')]);
  const upper = paint(limb(V(0, 0.05, 0), V(0, -0.3, 0), 0.085, 0.05, 6), FUR);
  const lower = join([paint(limb(V(0, 0, 0), V(0, -0.33, 0), 0.045, 0.032, 5), FUR), paint(new THREE.SphereGeometry(0.05, 6, 4).scale(0.9, 0.6, 1.4).translate(0, -0.33, 0.03), '#1c1b20')]);
  return { body, head, tail, upper: join([upper]), lower };
}
let shared: ReturnType<typeof parts> | undefined;

export class Wolf {
  readonly group = new THREE.Group();
  readonly material = inkMaterial({ vertexColors: true, wash: 0.3 });
  private readonly body: THREE.Mesh;
  private readonly head: THREE.Mesh;
  private readonly tail: THREE.Mesh;
  private readonly legs: { hip: THREE.Mesh; knee: THREE.Mesh; phase: number }[] = [];
  private phase = Math.random() * 6;
  private crouch = 0;

  constructor() {
    shared ??= parts();
    const mesh = (g: THREE.BufferGeometry) => {
      const m = new THREE.Mesh(g, this.material);
      m.castShadow = true;
      return m;
    };
    this.body = mesh(shared.body);
    this.body.position.y = 0.72;
    this.head = mesh(shared.head);
    this.head.position.set(0, 0.12, 0.55);
    this.tail = mesh(shared.tail);
    this.tail.position.set(0, 0.1, -0.58);
    this.body.add(this.head, this.tail);
    for (const [x, z, phase] of [[-0.14, 0.4, 0], [0.14, 0.4, 0.5], [-0.12, -0.44, 3.4], [0.12, -0.44, 3.9]]) {
      const hip = mesh(shared.upper);
      const knee = mesh(shared.lower);
      hip.position.set(x, -0.08, z);
      knee.position.y = -0.29;
      hip.add(knee);
      this.body.add(hip);
      this.legs.push({ hip, knee, phase });
    }
    this.group.add(this.body);
    this.group.scale.setScalar(1.25);
  }

  update(e: Enemy, dt: number, time: number) {
    const speed = Math.hypot(e.vx, e.vz);
    this.phase += dt * (2 + speed * 1.55);
    const run = Math.min(1, speed / 6);
    const wind = e.state === 'windup' ? 1 : 0;
    const leap = e.dash > 0 ? 1 : 0;
    this.crouch = damp(this.crouch, wind, 9, dt);
    this.body.position.y = 0.72 - this.crouch * 0.2 + Math.sin(this.phase * 2) * 0.03 * run + leap * 0.35;
    this.body.rotation.x = damp(this.body.rotation.x, this.crouch * 0.18 - leap * 0.25 + Math.sin(this.phase) * 0.09 * run, 14, dt);
    this.body.rotation.z = e.state === 'dead' ? Math.min(1.5, e.t * 6) : e.state === 'stagger' ? 0.4 : 0;
    this.head.rotation.x = -this.crouch * 0.25 + (e.alert ? 0.12 : Math.sin(time) * 0.1);
    this.tail.rotation.x = 0.5 - run * 0.7;
    this.tail.rotation.y = Math.sin(time * 3 + e.id) * 0.3;
    for (const l of this.legs) {
      const s = Math.sin(this.phase + l.phase);
      const front = l.phase < 1;
      l.hip.rotation.x = leap ? (front ? -1.2 : 1.1) : -s * 0.85 * run - this.crouch * (front ? 0.5 : -0.4);
      l.knee.rotation.x = leap ? 0.2 : (front ? 1 : -1) * -0.25 + Math.max(0, Math.cos(this.phase + l.phase)) * run * 1.1 + this.crouch * (front ? 0.9 : -0.9);
    }
  }

  dispose() {
    this.material.dispose();
  }
}
