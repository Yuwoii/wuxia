import * as THREE from 'three';
import { bentAt } from '../sim/bamboo';
import type { World } from '../sim/world';

/** One stem that is held or still swings, drawn on its own while its place in the forest is left empty. */
interface Bow {
  k: number;
  mesh: THREE.Mesh<THREE.BufferGeometry>;
  rest: Float32Array;
  x: number;
  z: number;
  /** Seconds since it was let go, or -1 while it is held. */
  free: number;
}

const GONE = new THREE.Matrix4().makeScale(0, 0, 0);
const SWING = { rate: 8.2, fade: 1.7, time: 2.8 };

export class Bows {
  readonly group = new THREE.Group();
  private readonly bows: Bow[] = [];

  constructor(
    private readonly w: World, private readonly shapes: THREE.BufferGeometry[], private readonly leaf: THREE.Material,
    private readonly place: (k: number) => { mesh: THREE.InstancedMesh; i: number; m: THREE.Matrix4 },
  ) {}

  private take(k: number): Bow {
    const old = this.bows.find((b) => b.k === k);
    if (old) return old;
    const { mesh, i, m } = this.place(k);
    mesh.setMatrixAt(i, GONE);
    mesh.instanceMatrix.needsUpdate = true;
    const shape = this.shapes[k % 3].clone();
    const own = new THREE.Mesh(shape, this.leaf);
    own.castShadow = mesh.castShadow;
    own.receiveShadow = mesh.receiveShadow;
    own.frustumCulled = false;
    own.applyMatrix4(m);
    this.group.add(own);
    const bow: Bow = { k, mesh: own, rest: (shape.getAttribute('position').array as Float32Array).slice(), x: 0, z: 0, free: -1 };
    this.bows.push(bow);
    return bow;
  }

  private give(b: Bow) {
    const { mesh, i, m } = this.place(b.k);
    mesh.setMatrixAt(i, m);
    mesh.instanceMatrix.needsUpdate = true;
    this.group.remove(b.mesh);
    b.mesh.geometry.dispose();
    this.bows.splice(this.bows.indexOf(b), 1);
  }

  update(dt: number) {
    const p = this.w.player;
    if (p.state === 'stem') Object.assign(this.take(p.stem), { x: p.bendX, z: p.bendZ, free: -1 });
    for (const b of [...this.bows]) {
      if (b.free < 0 && !(p.state === 'stem' && p.stem === b.k)) b.free = 0;
      if (b.free >= 0) b.free += dt;
      if (b.free > SWING.time) {
        this.give(b);
        continue;
      }
      const k = b.free < 0 ? 1 : Math.cos(b.free * SWING.rate) * Math.exp(-b.free * SWING.fade) * (1 - b.free / SWING.time);
      this.bend(b, b.x * k, b.z * k);
    }
  }

  private bend(b: Bow, x: number, z: number) {
    const s = this.w.bamboo[b.k];
    // From the world into the turned and stretched stem.
    const [c, n] = [Math.cos(s.turn), Math.sin(s.turn)];
    const at = b.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const out = at.array as Float32Array;
    for (let i = 0; i < out.length; i += 3) {
      const [dx, dy, dz] = bentAt(s, Math.max(0, b.rest[i + 1] * s.scale), x, z);
      out[i] = b.rest[i] + dx * c - dz * n;
      out[i + 1] = b.rest[i + 1] + dy / s.scale;
      out[i + 2] = b.rest[i + 2] + dx * n + dz * c;
    }
    at.needsUpdate = true;
  }
}
