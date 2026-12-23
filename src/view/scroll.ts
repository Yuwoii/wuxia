import * as THREE from 'three';
import { makeRng, type Rng } from '../sim/math';

/** Landscapes painted on a canvas in the manner of a hanging scroll: karst peaks that stand in mist, with small signs of people. */

/** Colour for an amount of ink from 0 (bare) to 1 (black), as "r,g,b". */
type Tone = (ink: number) => string;
interface Brush { g: CanvasRenderingContext2D; tone: Tone; lamp: string; fine: boolean }

function line({ g }: Brush, points: [number, number][], from: number, to: number, style: string) {
  g.strokeStyle = style;
  g.lineCap = 'round';
  for (let i = 1; i < points.length; i++) {
    g.lineWidth = from + ((to - from) * i) / points.length;
    g.beginPath();
    g.moveTo(...points[i - 1]);
    g.lineTo(...points[i]);
    g.stroke();
  }
}

/** A roof with lifted corners, `w` wide, standing on `y`. */
function roof({ g, tone }: Brush, x: number, y: number, w: number, h: number) {
  g.fillStyle = `rgb(${tone(0.95)})`;
  g.beginPath();
  g.moveTo(x - w / 2 - w * 0.1, y - h * 0.32);
  g.quadraticCurveTo(x - w * 0.3, y - h * 0.1, x - w * 0.22, y - h);
  g.lineTo(x + w * 0.22, y - h);
  g.quadraticCurveTo(x + w * 0.3, y - h * 0.1, x + w / 2 + w * 0.1, y - h * 0.32);
  g.quadraticCurveTo(x, y + h * 0.12, x - w / 2 - w * 0.1, y - h * 0.32);
  g.fill();
}

function pagoda(b: Brush, x: number, y: number, s: number) {
  const { g, tone, lamp } = b;
  let w = s * 0.34;
  let at = y;
  for (let i = 0; i < 5; i++) {
    const h = s * (0.13 - i * 0.008);
    g.fillStyle = `rgb(${tone(0.45)})`;
    g.fillRect(x - w * 0.32, at - h, w * 0.64, h);
    g.fillStyle = lamp;
    g.fillRect(x - w * 0.09, at - h * 0.8, w * 0.18, h * 0.55);
    roof(b, x, at - h * 0.75, w, h * 0.7);
    at -= h * 1.22;
    w *= 0.86;
  }
  line(b, [[x, at], [x, at - s * 0.16]], s * 0.02, s * 0.006, `rgb(${tone(0.95)})`);
}

function hall(b: Brush, x: number, y: number, s: number) {
  const { g, tone, lamp } = b;
  g.fillStyle = `rgb(${tone(0.32)})`;
  g.fillRect(x - s * 0.38, y - s * 0.3, s * 0.76, s * 0.3);
  g.fillStyle = `rgb(${tone(0.9)})`;
  for (let i = 0; i < 4; i++) g.fillRect(x - s * 0.38 + (i * s * 0.73) / 3, y - s * 0.3, s * 0.03, s * 0.3);
  g.fillStyle = lamp;
  g.fillRect(x - s * 0.08, y - s * 0.22, s * 0.16, s * 0.2);
  roof(b, x, y - s * 0.24, s, s * 0.3);
}

function pine(b: Brush, x: number, y: number, s: number, rng: Rng) {
  const lean = (rng() - 0.5) * s * 0.7;
  const dark = `rgb(${b.tone(1)})`;
  line(b, [[x, y + s * 0.1], [x + lean * 0.3, y - s * 0.45], [x + lean, y - s]], s * 0.1, s * 0.04, dark);
  b.g.fillStyle = `rgba(${b.tone(1)},0.85)`;
  for (let i = 0; i < 4; i++) {
    const k = 0.5 + i * 0.17;
    b.g.beginPath();
    b.g.ellipse(x + lean * k + (rng() - 0.5) * s * 0.5, y - s * k - s * 0.05, s * (0.36 - i * 0.05), s * 0.085, 0, 0, 6.3);
    b.g.fill();
  }
}

/** One peak, `w` wide and `h` high, whose foot is lost in mist. `sign` says what people have built or what falls there. */
export function paintPeak(b: Brush, x: number, foot: number, w: number, h: number, seed: number, sign: '' | 'pagoda' | 'hall' | 'fall') {
  const { g, tone, fine } = b;
  const rng = makeRng(seed);
  const blunt = 1.5 + rng() * 5;
  const lean = (rng() - 0.5) * w * 0.6;
  const steps = 26;
  const wobble = [0, 1].map(() => {
    let v = 0;
    return Array.from({ length: steps + 1 }, () => (v = v * 0.55 + (rng() - 0.5) * 0.17));
  });
  const half = (t: number, s: 0 | 1) => (w / 2) * (Math.pow(Math.max(0, 1 - Math.pow(t, blunt)), 0.62) * (1 - t * 0.34) + (t < 1 ? wobble[s][Math.round(t * steps)] * (1 - t * 0.4) : 0));
  const mid = (t: number) => x + lean * t * t;
  const side = (s: 0 | 1) => Array.from({ length: steps + 1 }, (_, i): [number, number] => [mid(i / steps) + (s ? 1 : -1) * half(i / steps, s), foot - (i / steps) * h]);
  const left = side(0);
  const right = side(1);

  g.save();
  g.beginPath();
  g.moveTo(...left[0]);
  for (const p of left) g.lineTo(...p);
  for (const p of [...right].reverse()) g.lineTo(...p);
  g.closePath();
  const wash = g.createLinearGradient(0, foot - h, 0, foot);
  wash.addColorStop(0, `rgba(${tone(0.62)},1)`);
  wash.addColorStop(0.3, `rgba(${tone(0.36)},1)`);
  wash.addColorStop(0.62, `rgba(${tone(0.05)},1)`);
  wash.addColorStop(0.8, `rgba(${tone(0)},0.75)`);
  wash.addColorStop(1, `rgba(${tone(0)},0)`);
  g.fillStyle = wash;
  g.fill();
  g.clip();
  // Shade gathers on one side.
  const shade = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  shade.addColorStop(0.35, `rgba(${tone(0.8)},0)`);
  shade.addColorStop(1, `rgba(${tone(0.8)},0.3)`);
  g.fillStyle = shade;
  g.fillRect(x - w, foot - h, w * 2, h * 0.5);
  // Creases run down from the top and fork.
  const inside = (t: number, k: number) => mid(t) + (k < 0 ? k * half(t, 0) : k * half(t, 1));
  const creases = 5 + Math.floor(w / 45);
  for (let i = 0; i < creases; i++) {
    let k = (i / (creases - 1)) * 1.7 - 0.85 + (rng() - 0.5) * 0.25;
    const path: [number, number][] = [];
    let t = 0.97 - rng() * 0.15;
    const end = 0.3 + rng() * 0.3;
    while (t > end) {
      path.push([inside(t, k), foot - t * h]);
      k += (rng() - 0.5) * 0.16;
      t -= 0.03;
    }
    for (let j = 1; j < path.length; j++) line(b, [path[j - 1], path[j]], 3.2, 2 * (1 - j / path.length) + 0.5, `rgba(${tone(1)},${(0.62 * (1 - j / path.length)).toFixed(3)})`);
  }
  // Short strokes that give the rock its grain.
  const grain = Math.round((w * h) / (fine ? 85 : 420));
  for (let i = 0; i < grain; i++) {
    const t = 1 - rng() * 0.72;
    const k = rng() * 2 - 1;
    const px = inside(t, k);
    const py = foot - t * h;
    const long = 5 + rng() * 15;
    const ink = (0.07 + rng() * 0.25) * (0.75 + k * 0.35) * Math.min(1, (t - 0.24) * 2.2);
    if (ink > 0.02) line(b, [[px, py], [px + (k * 0.4 + 0.12) * long, py + long]], 0.8 + rng() * 1.8, 0.6, `rgba(${tone(1)},${ink.toFixed(3)})`);
  }
  if (sign === 'fall') {
    const k = (rng() - 0.5) * 0.7;
    const path: [number, number][] = [];
    for (let i = 0; i <= 12; i++) path.push([inside(0.74, k) + (i > 4 ? w * 0.03 : 0) + (rng() - 0.5) * 2, foot - (0.74 - i * 0.036) * h]);
    line(b, path.map(([px, py]) => [px - w * 0.02, py]), w * 0.035, w * 0.05, `rgba(${tone(0.9)},0.4)`);
    line(b, path, w * 0.022, w * 0.04, `rgba(${tone(0)},0.95)`);
  }
  // A cloud across the waist.
  for (let i = 0; i < 3; i++) {
    const cy = foot - h * (0.3 + rng() * 0.32);
    const cx = x + (rng() - 0.5) * w;
    const r = w * (0.3 + rng() * 0.35);
    g.save();
    g.translate(cx, cy);
    g.scale(1, 0.13);
    const cloud = g.createRadialGradient(0, 0, 0, 0, 0, r);
    cloud.addColorStop(0, `rgba(${tone(0)},0.8)`);
    cloud.addColorStop(1, `rgba(${tone(0)},0)`);
    g.fillStyle = cloud;
    g.fillRect(-r, -r, r * 2, r * 2);
    g.restore();
  }
  g.restore();

  // The outline presses hard near the top and lifts off below.
  for (const s of [left, right]) for (let i = Math.round(steps * 0.36); i < steps; i++) line(b, [s[i], s[i + 1]], 2.6, 2.6, `rgba(${tone(1)},${(0.12 + 0.68 * (i / steps - 0.36)).toFixed(3)})`);
  // Moss dots and pines hold on along the crest.
  g.fillStyle = `rgba(${tone(1)},0.7)`;
  for (let i = 0; i < w / 5; i++) {
    const s = rng() < 0.5 ? left : right;
    const p = s[Math.round(steps * (0.55 + rng() * 0.45))];
    g.beginPath();
    g.ellipse(p[0] + (rng() - 0.5) * 9, p[1] - rng() * 3, 1.4 + rng() * 2.6, 1 + rng() * 1.5, 0, 0, 6.3);
    g.fill();
  }
  const size = Math.max(9, w * 0.09);
  for (let i = 0; i < 2 + rng() * 4; i++) {
    const p = (rng() < 0.5 ? left : right)[Math.round(steps * (0.72 + rng() * 0.27))];
    pine(b, p[0], p[1], size * (0.7 + rng() * 0.6), rng);
  }
  const crest = foot - h + 3;
  if (sign === 'pagoda') pagoda(b, mid(1), crest + 3, Math.max(34, w * 0.36));
  if (sign === 'hall') {
    const t = 0.66;
    const s = Math.max(17, w * 0.17);
    const px = mid(t) - half(t, 0) * 0.62;
    hall(b, px, foot - t * h, s);
    hall(b, px + s * 1.05, foot - t * h - s * 0.42, s * 0.8);
    line(b, [[px - s * 0.6, foot - t * h + 1], [px + s * 1.5, foot - t * h + 2]], 2, 2, `rgba(${tone(1)},0.8)`);
  }
}

const RANGES = [
  { seed: 3, count: 17, w: [190, 560], h: [0.2, 0.62], signs: ['', 'fall', '', 'hall', '', '', 'pagoda', '', 'fall', '', 'hall'] },
  { seed: 11, count: 23, w: [150, 470], h: [0.3, 0.82], signs: ['', '', 'pagoda', '', 'fall', '', '', 'hall', '', '', 'fall', '', '', 'pagoda', ''] },
  { seed: 23, count: 25, w: [130, 430], h: [0.4, 0.96], signs: ['', '', '', 'fall', '', '', '', '', 'pagoda', '', '', '', ''] },
] as const;
const kept = new Map<string, THREE.Texture>();

/**
 * One of three ranges, near to far, that joins up with itself left and right.
 * Red holds the ink, green the lit windows, and alpha how much of what lies behind is hidden.
 */
export function rangeTexture(layer: number, fine: boolean) {
  const key = `${layer}${fine}`;
  const had = kept.get(key);
  if (had) return had;
  const W = 4096;
  const H = 768;
  const k = fine ? 1 : 0.5;
  const canvas = document.createElement('canvas');
  canvas.width = W * k;
  canvas.height = H * k;
  const g = canvas.getContext('2d')!;
  g.scale(k, k);
  const brush: Brush = { g, fine, tone: (ink) => `${Math.round(ink * 255)},0,0`, lamp: 'rgb(150,255,0)' };
  const r = RANGES[layer];
  const rng = makeRng(r.seed);
  const peaks = Array.from({ length: r.count }, (_, i) => ({
    x: ((i + 0.2 + rng() * 0.6) / r.count) * W, w: r.w[0] + rng() * (r.w[1] - r.w[0]), h: (r.h[0] + Math.pow(rng(), 1.4) * (r.h[1] - r.h[0])) * H, seed: r.seed * 100 + i, sign: r.signs[i % r.signs.length],
  })).sort((a, b) => b.h - a.h);
  for (const p of peaks) for (const shift of [0, -W, W]) if (p.x + shift > -p.w && p.x + shift < W + p.w) paintPeak(brush, p.x + shift, H - 4, p.w, p.h, p.seed, p.sign);
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 4;
  kept.set(key, t);
  return t;
}

/** A hanging scroll with a landscape in real ink and a little colour, on silk. */
export function scrollTexture(seed: number) {
  const W = 420;
  const H = 1000;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d')!;
  const rng = makeRng(seed);
  const paper = [232, 222, 198];
  const ink = [30, 33, 40];
  g.fillStyle = `rgb(${paper})`;
  g.fillRect(0, 0, W, H);
  const brush: Brush = { g, fine: true, tone: (k) => paper.map((p, i) => Math.round(p + (ink[i] - p) * k)).join(','), lamp: 'rgb(196,70,40)' };
  g.fillStyle = 'rgb(190,62,40)';
  g.beginPath();
  g.arc(W * (0.25 + rng() * 0.5), 150, 34, 0, 6.3);
  g.fill();
  const signs = ['pagoda', 'fall', 'hall', '', 'fall'] as const;
  for (let i = 0; i < 6; i++) paintPeak(brush, W * (0.1 + rng() * 0.8), 520 + i * 95, 170 + rng() * 130, 330 + rng() * 170 - i * 22, seed * 31 + i, signs[(i + seed) % 5]);
  // A boat on open water at the foot.
  const x = W * (0.3 + rng() * 0.4);
  line(brush, [[x - 30, 960], [x - 12, 967], [x + 14, 967], [x + 32, 958]], 5, 3, `rgb(${brush.tone(0.9)})`);
  line(brush, [[x + 4, 964], [x + 6, 938]], 4, 3, `rgb(${brush.tone(0.95)})`);
  g.fillStyle = 'rgb(186,44,28)';
  g.fillRect(W - 58, 930, 30, 30);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
