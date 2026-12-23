import * as THREE from 'three';
import { clamp } from '../sim/math';

/** Smooth surfaces for bodies and cloth, already coloured and tied to bones. */

export type Vec = [number, number, number];
/** Up to four bones with their shares. */
export type Tie = [bone: number, share: number][];

export interface Surface {
  rows: number;
  cols: number;
  /** The last column joins the first. */
  closed?: boolean;
  /** Place on the surface: v runs down the rows and u along the columns, both 0..1. */
  point(v: number, u: number): Vec;
  color: string | ((v: number, u: number) => THREE.Color);
  shade?(v: number, u: number, at: Vec): number;
  tie: number | ((v: number, u: number, at: Vec) => Tie);
}

/** Collects parts into one indexed, skinned geometry. */
export class Tailor {
  private readonly pos: number[] = [];
  private readonly normal: number[] = [];
  private readonly color: number[] = [];
  private readonly bone: number[] = [];
  private readonly share: number[] = [];
  private readonly index: number[] = [];

  private put(g: THREE.BufferGeometry, color: (i: number) => THREE.Color, shade: (i: number, at: Vec) => number, tie: (i: number, at: Vec) => Tie) {
    const start = this.pos.length / 3;
    const p = g.attributes.position;
    const n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const at: Vec = [p.getX(i), p.getY(i), p.getZ(i)];
      const c = color(i);
      const k = shade(i, at);
      this.pos.push(...at);
      this.normal.push(n.getX(i), n.getY(i), n.getZ(i));
      this.color.push(c.r * k, c.g * k, c.b * k);
      const t = tie(i, at);
      const total = t.reduce((sum, x) => sum + x[1], 0) || 1;
      for (let j = 0; j < 4; j++) {
        this.bone.push(t[j]?.[0] ?? 0);
        this.share.push((t[j]?.[1] ?? 0) / total);
      }
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.index.push(start + g.index.getX(i));
    else for (let i = 0; i < p.count; i++) this.index.push(start + i);
    g.dispose();
  }

  /** A finished shape tied to one bone. */
  solid(g: THREE.BufferGeometry, color: THREE.ColorRepresentation, bone: number, shade: (x: number, y: number, z: number) => number = () => 1) {
    const c = new THREE.Color(color);
    this.put(g, () => c, (_i, at) => shade(...at), () => [[bone, 1]]);
    return this;
  }

  sheet(s: Surface) {
    const { rows, cols, closed } = s;
    const wide = closed ? cols : cols + 1;
    const g = new THREE.BufferGeometry();
    const pos: number[] = [];
    const index: number[] = [];
    for (let j = 0; j <= rows; j++) for (let i = 0; i < wide; i++) pos.push(...s.point(j / rows, i / cols));
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = j * wide + i;
        const b = j * wide + ((i + 1) % wide);
        index.push(a, b, a + wide, b, b + wide, a + wide);
      }
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(index);
    // Faces must look outwards, or shadows fall on the wrong side: away from the middle of a tube, or from the body's axis.
    g.computeVertexNormals();
    let mx = 0;
    let mz = 0;
    if (closed) {
      for (let i = 0; i < pos.length; i += 3) {
        mx += (pos[i] * 3) / pos.length;
        mz += (pos[i + 2] * 3) / pos.length;
      }
    }
    const n = g.attributes.normal;
    let outward = 0;
    for (let i = 0; i < n.count; i++) outward += n.getX(i) * (pos[i * 3] - mx) + n.getZ(i) * (pos[i * 3 + 2] - mz);
    if (outward < 0) {
      g.setIndex(index.reverse());
      g.computeVertexNormals();
    }
    const flat = typeof s.color === 'string' ? new THREE.Color(s.color) : null;
    const v = (i: number) => Math.floor(i / wide) / rows;
    const u = (i: number) => (i % wide) / cols;
    const tie = s.tie;
    this.put(
      g,
      (i) => flat ?? (s.color as (v: number, u: number) => THREE.Color)(v(i), u(i)),
      (i, at) => s.shade?.(v(i), u(i), at) ?? 1,
      typeof tie === 'number' ? () => [[tie, 1]] : (i, at) => tie(v(i), u(i), at),
    );
    return this;
  }

  finish() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.normal, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.color, 3));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.bone, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.share, 4));
    g.setIndex(this.index);
    return g;
  }
}

/** Reads a table of [key, ...values] rows with smooth steps between them. */
export function table(rows: number[][]) {
  return (at: number) => {
    let i = 0;
    while (i < rows.length - 2 && at > rows[i + 1][0]) i++;
    const a = rows[i];
    const b = rows[i + 1];
    const before = rows[Math.max(0, i - 1)];
    const after = rows[Math.min(rows.length - 1, i + 2)];
    const span = b[0] - a[0];
    const k = clamp((at - a[0]) / span, 0, 1);
    return a.slice(1).map((_, c) => {
      const j = c + 1;
      const m0 = ((b[j] - before[j]) / (b[0] - before[0])) * span;
      const m1 = ((after[j] - a[j]) / (after[0] - a[0])) * span;
      const k2 = k * k;
      const k3 = k2 * k;
      return (2 * k3 - 3 * k2 + 1) * a[j] + (k3 - 2 * k2 + k) * m0 + (3 * k2 - 2 * k3) * b[j] + (k3 - k2) * m1;
    });
  };
}

/** A tube along a path. Each row of the table is [v, x, y, z, half width, half depth]. */
export function tube(rows: number[][], pinch = 0) {
  const read = table(rows);
  const t = new THREE.Vector3();
  const side = new THREE.Vector3();
  const front = new THREE.Vector3();
  return (v: number, u: number): Vec => {
    const [x, y, z, w, d] = read(v);
    const a = read(Math.max(0, v - 0.02));
    const b = read(Math.min(1, v + 0.02));
    t.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    front.set(0, 0, 1).addScaledVector(t, -t.z);
    if (front.lengthSq() < 0.05) front.set(0, 1, 0).addScaledVector(t, -t.y);
    front.normalize();
    side.crossVectors(front, t);
    const angle = u * Math.PI * 2;
    const s = Math.sin(angle);
    const c = Math.cos(angle);
    const k = 1 - pinch * s * s * c * c;
    return [
      x + (side.x * s * w + front.x * c * d) * k,
      y + (side.y * s * w + front.y * c * d) * k,
      z + (side.z * s * w + front.z * c * d) * k,
    ];
  };
}
