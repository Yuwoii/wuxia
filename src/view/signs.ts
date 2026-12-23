import * as THREE from 'three';
import { FLAGS, HOUSES } from '../lore/signs';
import { STONES, type Stone } from '../lore/stones';
import type { Building } from '../sim/level';
import type { World } from '../sim/world';
import { STACK, withBrush } from './brush';
import { inkMaterial } from './ink';
import { boulder, box, join, paint } from './shapes';

/** Everything written in the world: shop boards, cloths, papers on doors, and the stones by the road. */

const INK = '#1c1b20';
const GOLD = '#d9ad58';
const RED = '#a92c1c';
const CLOTH = '#e6dabd';
const WOOD = '#4b3328';
const SHEET = 1024;

interface Look {
  /** Colour of the letters. */
  color: string;
  /** Colour behind them, or none for letters cut straight into what is already there. */
  back?: string;
  /** Line just inside the edge. */
  edge?: string;
  /** Set along one line from right to left, in place of columns from the right. */
  across?: boolean;
  /** Turned to stand on a corner. */
  diamond?: boolean;
}

/** One picture that holds every written surface of a region, so that all of them cost a single draw. */
class Sheet {
  readonly canvas = document.createElement('canvas');
  readonly texture: THREE.CanvasTexture;
  private readonly g: CanvasRenderingContext2D;
  private readonly draws: (() => void)[] = [];
  private readonly known = new Map<string, [number, number, number, number]>();
  private readonly planes: { geometry: THREE.BufferGeometry; at: [number, number, number, number] }[] = [];
  private x = 0;
  private y = 0;
  private row = 0;

  constructor() {
    this.canvas.width = SHEET;
    this.g = this.canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
  }

  /** A place on the sheet for this text. The same text in the same look is drawn once. */
  private place(columns: string[], w: number, h: number, look: Look) {
    const key = JSON.stringify([columns, w, h, look]);
    const old = this.known.get(key);
    if (old) return old;
    if (this.x + w > SHEET) {
      this.x = 0;
      this.y += this.row + 4;
      this.row = 0;
    }
    const at: [number, number, number, number] = [this.x, this.y, w, h];
    this.x += w + 4;
    this.row = Math.max(this.row, h);
    this.known.set(key, at);
    this.draws.push(() => this.write(columns, at, look));
    return at;
  }

  private write(columns: string[], [x, y, w, h]: [number, number, number, number], look: Look) {
    const { g } = this;
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
    if (look.back) {
      g.fillStyle = look.back;
      if (look.diamond) {
        g.beginPath();
        g.moveTo(x + w / 2, y);
        g.lineTo(x + w, y + h / 2);
        g.lineTo(x + w / 2, y + h);
        g.lineTo(x, y + h / 2);
        g.fill();
      } else g.fillRect(x, y, w, h);
    }
    if (look.edge) {
      g.strokeStyle = look.edge;
      g.lineWidth = Math.max(2, Math.min(w, h) * 0.035);
      const d = g.lineWidth * 2;
      g.strokeRect(x + d, y + d, w - d * 2, h - d * 2);
    }
    g.fillStyle = look.color;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const inner = look.edge ? 0.8 : 0.92;
    if (look.across) {
      const letters = [...columns[0]];
      const size = Math.min(h * inner, (w * 0.92) / letters.length);
      g.font = `${size}px ${STACK}`;
      const step = (w * (look.edge ? 0.9 : 0.96)) / letters.length;
      letters.forEach((c, i) => g.fillText(c, x + w / 2 + ((letters.length - 1) / 2 - i) * step, y + h * 0.52));
    } else {
      const most = Math.max(...columns.map((c) => c.length));
      const wide = (w * inner) / columns.length;
      const step = (h * (look.edge ? 0.88 : 0.95)) / most;
      const size = Math.min(wide * 0.96, step) * (look.diamond ? 0.62 : 1);
      g.font = `${size}px ${STACK}`;
      columns.forEach((column, k) => {
        const cx = x + w / 2 + ((columns.length - 1) / 2 - k) * wide;
        [...column].forEach((c, i) => g.fillText(c, cx, y + h / 2 + (i - (most - 1) / 2) * step + size * 0.02));
      });
    }
    g.restore();
  }

  /** A written plane of w by h metres that faces +z, to be moved into place by the caller. */
  plane(columns: string[], w: number, h: number, look: Look, detail = 150) {
    // Never larger than the sheet, and even, so that neighbours do not bleed.
    const k = Math.min(detail, (SHEET - 4) / w, (SHEET - 4) / h);
    const at = this.place(columns, Math.round(w * k), Math.round(h * k), look);
    const geometry = new THREE.PlaneGeometry(w, h);
    this.planes.push({ geometry, at });
    return geometry;
  }

  /** Draws the sheet and gives back everything on it as one shape. */
  finish() {
    const height = Math.max(4, this.y + this.row);
    this.canvas.height = height;
    withBrush(() => {
      this.g.clearRect(0, 0, SHEET, height);
      for (const d of this.draws) d();
      this.texture.needsUpdate = true;
    });
    const position: number[] = [];
    const normal: number[] = [];
    const uv: number[] = [];
    for (const { geometry, at: [x, y, w, h] } of this.planes) {
      const g = geometry.toNonIndexed();
      position.push(...g.attributes.position.array);
      normal.push(...g.attributes.normal.array);
      const from = g.attributes.uv;
      for (let i = 0; i < from.count; i++) uv.push((x + 0.5 + from.getX(i) * (w - 1)) / SHEET, 1 - (y + 0.5 + (1 - from.getY(i)) * (h - 1)) / height);
    }
    const all = new THREE.BufferGeometry();
    all.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    all.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
    all.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    return all;
  }
}

export class Signs {
  readonly group = new THREE.Group();
  private readonly sheet = new Sheet();
  private readonly solid: THREE.BufferGeometry[] = [];

  constructor(w: World) {
    const { region } = w;
    region.buildings.forEach((b, i) => this.house(b, HOUSES[region.id][i] ?? {}));
    for (const f of FLAGS[region.id]) this.flag(f.text, f.x, w.terrain.height(f.x, f.z), f.z, f.yaw);
    for (const s of STONES[region.id]) this.stone(s, w.land.stoneBase(s));
    const snow = region.id === 'inkstone';
    const text = inkMaterial({ side: THREE.DoubleSide, wash: 0.16 });
    text.map = this.sheet.texture;
    text.alphaTest = 0.4;
    // Writing stays legible in the shade and at night.
    text.emissive.set('#ffffff');
    text.emissiveMap = this.sheet.texture;
    text.emissiveIntensity = region.id === 'valley' ? 0.5 : 0.36;
    const letters = new THREE.Mesh(this.sheet.finish(), text);
    letters.receiveShadow = true;
    this.group.add(letters);
    if (this.solid.length) {
      const frame = new THREE.Mesh(join(this.solid), inkMaterial({ vertexColors: true, wash: 0.3, snow }));
      frame.castShadow = frame.receiveShadow = true;
      this.group.add(frame);
    }
  }

  dispose() {
    this.sheet.texture.dispose();
  }

  /** Adds shapes made at the origin and facing +z. */
  private put(shapes: { solid?: THREE.BufferGeometry[]; text?: THREE.BufferGeometry[] }, x: number, y: number, z: number, yaw: number) {
    for (const g of [...(shapes.solid ?? []), ...(shapes.text ?? [])]) g.rotateY(yaw).translate(x, y, z);
    this.solid.push(...(shapes.solid ?? []));
  }

  private house(b: Building, s: (typeof HOUSES)['valley'][number]) {
    // The same measures as the walls and the door in scenery.ts.
    const w = b.w - 1.5;
    const front = (b.d - 1.6) / 2;
    const posts = Math.max(3, Math.round(w / 2.6));
    const door = -w / 2 + ((Math.floor(posts / 2) + 0.5) / posts) * w;
    const solid: THREE.BufferGeometry[] = [];
    const text: THREE.BufferGeometry[] = [];
    const paper: Look = { color: INK, back: '#e2452a' };
    if (s.fu) text.push(this.sheet.plane(['福'], 0.78, 0.78, { ...paper, diamond: true }, 128).translate(door, 1.65, front + 0.13));
    if (s.couplet) s.couplet.forEach((line, i) => text.push(this.sheet.plane([line], 0.32, 1.95, paper).translate(door + (i ? -1 : 1) * 0.89, 1.6, front + 0.05)));
    if (s.over) text.push(this.sheet.plane([s.over], 1.3, 0.34, { ...paper, across: true }).translate(door, 2.73, front + 0.07));
    if (s.board) {
      const long = Math.min(3, 0.62 * s.board.length + 0.3);
      const inn = b.kind === 'inn';
      const y = inn ? 3.95 : b.eave + 0.05;
      const z = inn ? front + 0.42 : b.d / 2 + 0.08;
      const lean = 0.14;
      solid.push(paint(box(long + 0.14, 0.8, 0.1), WOOD).rotateX(lean).translate(door, y, z));
      text.push(this.sheet.plane([s.board], long, 0.68, { color: GOLD, back: '#231c1a', edge: '#8a6a34', across: true }).translate(0, 0, 0.055).rotateX(lean).translate(door, y, z));
    }
    if (s.cloth) {
      const x = w / 2 - 0.15;
      const z = front + 0.95;
      solid.push(paint(box(0.07, 0.07, 1.5, x, 3, front + 0.75), WOOD));
      text.push(this.sheet.plane([s.cloth], 0.95, 1.15, { color: INK, back: CLOTH, edge: RED }, 128).rotateY(Math.PI / 2).translate(x, 2.38, z));
      // Letters read rightly from both sides only with a cloth for each.
      text.push(this.sheet.plane([s.cloth], 0.95, 1.15, { color: INK, back: CLOTH, edge: RED }, 128).rotateY(-Math.PI / 2).translate(x - 0.03, 2.38, z));
    }
    this.put({ solid, text }, b.x, b.base, b.z, b.yaw);
  }

  private flag(letter: string, x: number, y: number, z: number, yaw: number) {
    const look: Look = { color: INK, back: CLOTH, edge: RED };
    this.put({
      solid: [paint(box(0.09, 4.3, 0.09, 0, 2.15, 0), WOOD), paint(box(1.3, 0.06, 0.06, 0.55, 4.1, 0), WOOD)],
      text: [this.sheet.plane([letter], 0.95, 1.15, look, 128).translate(0.62, 3.48, 0.015), this.sheet.plane([letter], 0.95, 1.15, look, 128).rotateY(Math.PI).translate(0.62, 3.48, -0.015)],
    }, x, y, z, yaw);
  }

  private stone(s: Stone, y: number) {
    const solid: THREE.BufferGeometry[] = [];
    const text: THREE.BufferGeometry[] = [];
    if (s.kind === 'board') {
      // A notice board with a little roof, and papers on it.
      for (const side of [-1, 1]) solid.push(paint(box(0.13, 2.5, 0.13, side * 0.98, 1.25, 0), WOOD));
      solid.push(paint(box(1.9, 1.35, 0.07, 0, 1.45, 0), '#7a5b42'), paint(box(2.5, 0.08, 0.5, 0, 0, 0).rotateX(0.5).translate(0, 2.55, 0.2), '#4d5157'), paint(box(2.5, 0.08, 0.5, 0, 0, 0).rotateX(-0.5).translate(0, 2.55, -0.2), '#4d5157'));
      text.push(this.sheet.plane([s.head], 0.36, 1.15, { color: '#f0e4c8', back: RED }).translate(0.68, 1.45, 0.045), this.sheet.plane(s.han, 1.22, 1.15, { color: INK, back: '#e8dcc0' }).translate(-0.18, 1.45, 0.045));
    } else if (s.kind === 'cliff') {
      const rock = boulder(3, s.id.length * 7 + 3, 0.3);
      const p = rock.attributes.position;
      for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 1.7, p.getY(i) * 2.1 + 1.25, Math.min(p.getZ(i), 0.5) * 1.1);
      rock.computeVertexNormals();
      solid.push(paint(rock, '#85827a'));
      text.push(this.sheet.plane([s.head], 0.62, 0.62 * s.head.length, { color: '#b03220' }).translate(0.72, 1.5, 0.63), this.sheet.plane(s.han, 0.36 * s.han.length, 1.6, { color: '#2c2a2a' }).translate(-0.25, 1.45, 0.63));
    } else {
      // A slab on a plinth, its crown cut round.
      const slab = new THREE.Shape().moveTo(-0.62, 0).lineTo(-0.62, 1.95).quadraticCurveTo(-0.6, 2.4, 0, 2.42).quadraticCurveTo(0.6, 2.4, 0.62, 1.95).lineTo(0.62, 0);
      const g = new THREE.ExtrudeGeometry(slab, { depth: 0.26, bevelEnabled: false, curveSegments: 5 }).translate(0, 0.35, -0.13);
      solid.push(paint(g, '#8f8b81', (_x, h) => 0.84 + h * 0.07), paint(box(1.6, 0.42, 0.72, 0, 0.18, 0), '#7c786f'));
      const high = s.head.length > 2 ? 0.34 : 0.44;
      text.push(this.sheet.plane([s.head], Math.min(1.05, high * s.head.length), high, { color: '#b03220', across: true }).translate(0, 2.32, 0.14));
      text.push(this.sheet.plane(s.han, Math.min(1.08, 0.42 * s.han.length), 1.45, { color: '#2c2a2a' }).translate(0, 1.3, 0.14));
    }
    this.put({ solid, text }, s.x, y, s.z, s.yaw);
  }
}
