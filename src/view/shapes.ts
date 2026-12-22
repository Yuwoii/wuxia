import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { noise } from '../sim/math';

/** Small helpers for building coloured geometry in code. */

export function paint(g: THREE.BufferGeometry, color: THREE.ColorRepresentation, shade?: (x: number, y: number, z: number) => number) {
  const c = new THREE.Color(color);
  const p = g.attributes.position;
  const out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const k = shade ? shade(p.getX(i), p.getY(i), p.getZ(i)) : 1;
    out[i * 3] = c.r * k;
    out[i * 3 + 1] = c.g * k;
    out[i * 3 + 2] = c.b * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  return g;
}

export function join(parts: THREE.BufferGeometry[]) {
  const flat = parts.map((g) => {
    const f = g.index ? g.toNonIndexed() : g;
    for (const name of Object.keys(f.attributes)) if (!['position', 'normal', 'color', 'skinIndex', 'skinWeight'].includes(name)) f.deleteAttribute(name);
    return f;
  });
  const merged = mergeGeometries(flat);
  if (!merged) throw new Error('Parts do not share the same attributes');
  return merged;
}

export const box = (w: number, h: number, d: number, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);

/** A tapered bar between two points. */
export function limb(from: THREE.Vector3Like, to: THREE.Vector3Like, r0: number, r1: number, sides = 6) {
  const a = new THREE.Vector3().copy(from);
  const b = new THREE.Vector3().copy(to);
  const len = a.distanceTo(b);
  const g = new THREE.CylinderGeometry(r1, r0, len, sides, 1);
  g.translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()));
  return g.translate(a.x, a.y, a.z);
}

export function boulder(detail: number, seed: number, rough = 0.35) {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const k = 1 - rough / 2 + noise(x * 1.7 + seed, z * 1.7 + y * 2.3 + seed) * rough * 1.4;
    p.setXYZ(i, x * k, y * k * 0.8, z * k);
  }
  g.computeVertexNormals();
  return g;
}

/** A karst column. Its flat top matches the collider, and its creases are cut inwards from it. */
export function column(seed: number, radius: number, height: number, floating = false) {
  const sides = Math.round(16 + radius * 1.5);
  const rows = Math.max(5, Math.min(22, Math.round(height / 4)));
  const ring: THREE.Vector3[][] = [];
  for (let j = 0; j <= rows; j++) {
    const v = j / rows;
    const row: THREE.Vector3[] = [];
    // Broad shelves step the wall in and out.
    const shelf = Math.round(noise(seed + 9, v * height * 0.11) * 3) / 3 - 0.5;
    for (let i = 0; i < sides; i++) {
      const a = ((i + (j % 2) * 0.5 * (j < rows ? 1 : 0)) / sides) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const gully = Math.pow(Math.abs(noise(ca * 2.6 + seed * 3.1, sa * 2.6 + v * height * 0.012 + seed) - 0.5) * 2, 0.6);
      const chip = noise(ca * 5 + seed, sa * 5 + v * height * 0.2) - 0.5;
      let r = radius * (0.84 + gully * 0.24 + chip * 0.16 + shelf * 0.12 * (1 - v) + (1 - v) * 0.12);
      if (j === rows) r = radius * (0.97 + chip * 0.08);
      if (floating) r *= Math.pow(v, 0.6) * 0.95 + 0.05;
      row.push(new THREE.Vector3(ca * r, v * height - (j === rows ? 0 : noise(i * 0.7 + seed, j) * 1.6 * (j ? 1 : 0)), sa * r));
    }
    ring.push(row);
  }
  const pos: number[] = [];
  const col: number[] = [];
  const tri = (...points: THREE.Vector3[]) => {
    const shade = 0.86 + noise(points[0].x * 0.9 + seed, points[0].y * 0.35 + points[0].z * 0.9) * 0.3;
    for (const p of points) {
      pos.push(p.x, p.y, p.z);
      // Ink pools under the crown and thins out below.
      const k = shade * (1.12 - 0.42 * Math.pow(p.y / height, 3));
      col.push(k * 0.98, k, k * 1.01);
    }
  };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < sides; i++) {
      const n = (i + 1) % sides;
      const a = ring[j][i];
      const b = ring[j][n];
      const c = ring[j + 1][i];
      const d = ring[j + 1][n];
      if (j % 2) {
        tri(a, c, d);
        tri(a, d, b);
      } else {
        tri(a, c, b);
        tri(b, c, d);
      }
    }
  }
  const wall = new THREE.BufferGeometry();
  wall.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  wall.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  wall.computeVertexNormals();
  const top = ring[rows];
  const flat: number[] = [];
  for (let i = 0; i < sides; i++) {
    const a = top[i];
    const b = top[(i + 1) % sides];
    flat.push(0, height, 0, b.x, height, b.z, a.x, height, a.z);
  }
  const cap = new THREE.BufferGeometry();
  cap.setAttribute('position', new THREE.Float32BufferAttribute(flat, 3));
  cap.computeVertexNormals();
  return { wall, cap };
}
