import * as THREE from 'three';
import type { World } from '../sim/world';
import { inkMaterial } from './ink';
import { box, join, paint } from './shapes';

/** Red banners in pairs down a slope that is to be ridden, and brush strokes on the snow that point to the edge. */
export class Banners {
  readonly group = new THREE.Group();
  private readonly cloths: THREE.Mesh[] = [];

  constructor(w: World) {
    const { run } = w.region;
    if (!run) return;
    const yaw = Math.atan2(-run.dx, -run.dz);
    const ground = (x: number, z: number) => w.terrain.height(x, z);
    const pole = join([paint(new THREE.CylinderGeometry(0.06, 0.09, 6.4, 6).translate(0, 3.2, 0), '#2b2422'), paint(box(1.5, 0.07, 0.07, 0.6, 6.1, 0), '#2b2422')]);
    const cloth = paint(new THREE.PlaneGeometry(1.15, 4.4, 1, 8).translate(0.72, -2.2, 0), '#c02a1a', (_x, y) => 0.82 + 0.18 * Math.cos(y * 2.2));
    const wood = inkMaterial({ vertexColors: true });
    const silk = inkMaterial({ vertexColors: true, side: THREE.DoubleSide, emissive: '#5a0f08' });
    for (const down of [0, 15, 30, run.long - 1]) {
      for (const side of [-1, 1]) {
        const wide = down === 0 ? 5 : 6.5;
        const x = run.x - run.dx * down + run.dz * side * wide;
        const z = run.z - run.dz * down - run.dx * side * wide;
        const stand = new THREE.Group();
        stand.position.set(x, ground(x, z) - 0.2, z);
        stand.rotation.y = yaw + (side < 0 ? Math.PI : 0);
        const flag = new THREE.Mesh(cloth, silk);
        flag.position.y = 6.1;
        flag.castShadow = true;
        this.cloths.push(flag);
        stand.add(new THREE.Mesh(pole, wood), flag);
        this.group.add(stand);
      }
    }
    // Each stroke is a chevron that lies on the snow.
    const at: number[] = [];
    const put = (down: number, side: number) => {
      const x = run.x - run.dx * down + run.dz * side;
      const z = run.z - run.dz * down - run.dx * side;
      at.push(x, ground(x, z) + 0.14, z);
    };
    for (let down = 5; down < run.long - 4; down += 6) {
      for (const side of [-1, 1]) {
        for (let k = 0; k < 6; k++) {
          const [a, b] = [k / 6, (k + 1) / 6].map((q) => ({ s: side * q * 2.4, d: down + 1.9 - q * 2.1, w: 0.95 - q * 0.55 }));
          for (const [q, back] of [[a, 0], [b, 0], [a, 1], [b, 0], [b, 1], [a, 1]] as const) put(q.d - back * q.w, q.s);
        }
      }
    }
    const strokes = new THREE.BufferGeometry();
    strokes.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    const mark = new THREE.Mesh(strokes, new THREE.MeshBasicMaterial({ color: '#b32d1c', transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    mark.renderOrder = 1;
    this.group.add(mark);
  }

  update(time: number) {
    this.cloths.forEach((c, i) => {
      c.rotation.x = 0.16 + Math.sin(time * 2.1 + i * 1.3) * 0.13;
      c.rotation.y = Math.sin(time * 1.4 + i) * 0.16;
    });
  }
}
