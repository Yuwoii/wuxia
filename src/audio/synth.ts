/** Every instrument and noise in the game, worked out from maths. No files. */

type Bake = (rate: number, v: number) => Float32Array;

const rnd = () => Math.random() * 2 - 1;

const blank = (rate: number, seconds: number) => new Float32Array(Math.ceil(rate * seconds));

/** Adds a tone that dies away to nothing in `fade` seconds. Costs two multiplications a sample. */
function ring(d: Float32Array, rate: number, freq: number, amp: number, fade: number, start = 0) {
  if (freq > rate * 0.45) return;
  const w = (Math.PI * 2 * freq) / rate;
  const r = Math.pow(0.001, 1 / (fade * rate));
  const a = 2 * Math.cos(w) * r;
  const b = r * r;
  let y1 = 0;
  let y0 = amp * Math.sin(w);
  const from = Math.floor(start * rate);
  const to = Math.min(d.length, from + Math.ceil(fade * 1.2 * rate));
  for (let i = from; i < to; i++) {
    d[i] += y1;
    const next = a * y0 - b * y1;
    y1 = y0;
    y0 = next;
  }
}

/** Adds a drum head's thump: a tone that drops from one pitch to another. */
function thump(d: Float32Array, rate: number, from: number, to: number, drop: number, amp: number, fade: number, start = 0) {
  let phase = 0;
  const s = Math.floor(start * rate);
  for (let i = s; i < d.length; i++) {
    const t = (i - s) / rate;
    if (t > fade * 1.2) break;
    phase += (Math.PI * 2 * (to + (from - to) * Math.exp(-t / drop))) / rate;
    d[i] += Math.sin(phase) * amp * Math.exp((-6.9 * t) / fade) * Math.min(1, t * 900);
  }
}

/** Adds noise through a filter that moves. `shape` gives loudness and `freq` the pitch, both over 0..1. */
function hiss(d: Float32Array, rate: number, seconds: number, amp: number, q: number, freq: (k: number) => number, shape: (k: number) => number, start = 0) {
  const from = Math.floor(start * rate);
  const n = Math.min(d.length - from, Math.floor(seconds * rate));
  let a = 0;
  let b = 0;
  let g = 0;
  let level = 0;
  const damp = 1 / q;
  for (let i = 0; i < n; i++) {
    if (i % 32 === 0) {
      g = Math.tan((Math.PI * Math.min(freq(i / n), rate * 0.42)) / rate);
      level = shape(i / n);
    }
    const x = rnd();
    const band = (g * (x - b) + a) / (1 + g * (g + damp));
    const low = b + g * band;
    a = 2 * band - a;
    b = 2 * low - b;
    d[from + i] += band * damp * amp * level;
  }
}

const decay = (speed: number) => (k: number) => Math.exp(-speed * k) * Math.min(1, k * 60) * (1 - k);
const swell = (peak: number, sharp = 2) => (k: number) => Math.pow(k < peak ? k / peak : (1 - k) / (1 - peak), sharp);
const slide = (from: number, to: number) => (k: number) => from * Math.pow(to / from, k);

/** A plucked string: a burst of noise that goes round a loop as long as one wave, and loses its edge as it goes. */
function string(rate: number, freq: number, seconds: number, fade: number, soft: number, pick: number, dull: number) {
  const d = blank(rate, seconds);
  const period = rate / freq;
  let size = Math.floor(period - soft);
  let part = period - soft - size;
  if (part < 0.2) {
    size--;
    part++;
  }
  // The leftover part of a sample keeps high strings in tune.
  const c = (1 - part) / (1 + part);
  const keep = Math.pow(0.001, period / rate / fade);
  const burst = new Float32Array(size);
  let last = 0;
  let mean = 0;
  for (let i = 0; i < size; i++) {
    last = last * dull + rnd() * (1 - dull);
    burst[i] = last;
    mean += last / size;
  }
  const gap = Math.max(1, Math.round(size * pick));
  const loop = burst.map((x, i) => x - mean - (burst[(i - gap + size) % size] - mean) * 0.9);
  let x1 = 0;
  let in1 = 0;
  let out1 = 0;
  for (let i = 0, k = 0; i < d.length; i++) {
    const x = loop[k];
    d[i] = x;
    const mix = (x * (1 - soft) + x1 * soft) * keep;
    x1 = x;
    out1 = c * mix + in1 - c * out1;
    in1 = mix;
    loop[k] = out1;
    if (++k === size) k = 0;
  }
  return d;
}

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

/** A big bronze sheet. High parts arrive late and leave early, which is what makes it bloom. */
function bronze(rate: number, seconds: number, low: number, count: number, spread: number) {
  const d = blank(rate, seconds);
  for (let i = 0; i < count; i++) {
    const f = low * Math.pow(spread, i / count) * (1 + rnd() * 0.05);
    const late = i / count;
    const fade = seconds * (1 - late * 0.72);
    const loud = 1 / (1 + late * 3.5);
    // A tone that rises and then fades is one long tone less a short one.
    ring(d, rate, f, loud, fade);
    ring(d, rate, f, -loud, 1 / (1 / fade + 1 / (6.9 * (0.004 + late * 0.22))));
  }
  hiss(d, rate, 0.12, 2, 0.6, slide(900, 300), decay(5));
  return d;
}

/** A metal disc whose pitch slides by the share `bend` just after the blow. */
function bent(rate: number, seconds: number, low: number, bend: number, parts: number[][]) {
  const d = blank(rate, seconds);
  for (const [k, a, fade] of parts) {
    let phase = 0;
    const n = Math.min(d.length, Math.floor(fade * 1.2 * rate));
    for (let i = 0; i < n; i++) {
      const t = i / rate;
      phase += (Math.PI * 2 * low * k * (1 + bend * Math.exp(-t / 0.16))) / rate;
      d[i] += Math.sin(phase) * a * Math.exp((-6.9 * t) / fade) * Math.min(1, t * 700);
    }
  }
  hiss(d, rate, 0.06, 1.8, 0.7, () => 2800, decay(4));
  return d;
}

function step(rate: number, body: number, bright: number, edge: number, seconds: number, grains: number) {
  const d = blank(rate, seconds + 0.03);
  thump(d, rate, body * 1.7, body, 0.015, 0.7, 0.07);
  for (let i = 0; i < grains; i++) {
    const at = Math.random() * seconds * 0.6;
    hiss(d, rate, seconds * (0.2 + Math.random() * 0.3), edge * (0.5 + Math.random()), 1.2, () => bright * (0.7 + Math.random() * 0.6), decay(4), at);
  }
  return d;
}

/** Names of baked sounds. `v` is the variation, or the note for tuned ones. */
const BAKES: Record<string, Bake> = {
  // Instruments
  zheng: (r, m) => string(r, hz(m), m < 58 ? 3.6 : 2.8, 6.5 - (m - 38) * 0.075, 0.2, 0.13, 0.25),
  lute: (r, m) => string(r, hz(m), 0.9, 1.1, 0.3, 0.22, 0.1),
  /** The pipa under fingernails: hard, bright, soon gone. */
  pipa: (r, m) => {
    const d = string(r, hz(m), 1.3, 1.5, 0.14, 0.09, 0.03);
    hiss(d, r, 0.008, 0.5, 0.7, () => 4300, decay(2));
    ring(d, r, 410, 0.12, 0.05);
    return d;
  },
  /** The qin: long silk strings over a lacquered board. */
  qin: (r, m) => {
    const d = string(r, hz(m), 4.2, 7, 0.42, 0.24, 0.55);
    thump(d, r, 150, 96, 0.02, 0.25, 0.09);
    hiss(d, r, 0.02, 0.12, 0.8, () => 1500, decay(3));
    return d;
  },
  /** Its harmonics, touched and not pressed. */
  float: (r, m) => {
    const d = blank(r, 2.6);
    for (const [k, a, f] of [[1, 1, 2.5], [2, 0.32, 1.5], [3, 0.16, 0.9], [4, 0.06, 0.5]]) ring(d, r, hz(m) * k, a, f);
    hiss(d, r, 0.01, 0.25, 0.8, () => 1900, decay(3));
    return d;
  },
  /** A tuned bronze bell with an oval mouth. It holds two notes, and the second one, a third higher, always sounds a little. */
  zhong: (r, m) => {
    const d = blank(r, 2.8);
    for (const [k, a, f] of [[1, 1, 2.6], [1.19, 0.2, 1.8], [2.02, 0.42, 1.3], [2.9, 0.26, 0.8], [4.17, 0.16, 0.45], [5.6, 0.1, 0.25]]) ring(d, r, hz(m) * k, a, f);
    hiss(d, r, 0.02, 0.8, 0.7, () => 2600, decay(4));
    return d;
  },
  /** The great gong of the opera, which falls in pitch as it is struck, and the small one, which rises. */
  daluo: (r) => bent(r, 1.7, 236, 0.16, [[1, 1, 1.5], [1.48, 0.5, 0.9], [1.98, 0.5, 0.8], [2.71, 0.45, 0.6], [3.62, 0.36, 0.45], [5.05, 0.28, 0.3], [6.9, 0.18, 0.2]]),
  xiaoluo: (r) => bent(r, 0.8, 690, -0.13, [[1, 1, 0.7], [1.5, 0.4, 0.4], [2.04, 0.5, 0.35], [2.8, 0.35, 0.25], [4.1, 0.25, 0.15]]),
  /** A pair of cymbals clapped shut. */
  naobo: (r) => {
    const d = blank(r, 0.3);
    for (let i = 0; i < 16; i++) ring(d, r, 1500 * Math.pow(4.6, i / 16) * (1 + rnd() * 0.05), 0.3 + Math.random() * 0.4, 0.1 + Math.random() * 0.14);
    hiss(d, r, 0.16, 2.6, 0.6, () => 5600, decay(5));
    return d;
  },
  /** A temple's wooden fish. */
  muyu: (r) => {
    const d = blank(r, 0.3);
    thump(d, r, 520, 430, 0.02, 1, 0.16);
    ring(d, r, 1010, 0.25, 0.06);
    return d;
  },
  /** Two strings of the pipa wound round each other and beaten: the clash of weapons in the old battle pieces. */
  twist: (r) => {
    const d = blank(r, 0.62);
    for (let i = 0; i < 9; i++) {
      const at = i * 0.058;
      for (let k = 0; k < 4; k++) ring(d, r, 620 + Math.random() * 2300, 0.4 * (1 - i / 14), 0.07, at);
      hiss(d, r, 0.03, 1, 1, () => 2600 + Math.random() * 1500, decay(4), at);
    }
    return d;
  },
  drum: (r) => {
    const d = blank(r, 1.1);
    thump(d, r, 150, 72, 0.035, 1, 0.9);
    for (const [k, a, f] of [[1.59, 0.42, 0.42], [2.14, 0.34, 0.3], [2.65, 0.26, 0.24], [3.6, 0.2, 0.16]]) ring(d, r, 74 * k, a, f);
    thump(d, r, 420, 260, 0.02, 0.4, 0.12);
    hiss(d, r, 0.05, 1.3, 0.7, slide(2400, 900), decay(4));
    return d;
  },
  tom: (r) => {
    const d = blank(r, 0.5);
    thump(d, r, 330, 176, 0.03, 1, 0.34);
    ring(d, r, 292, 0.4, 0.2);
    ring(d, r, 402, 0.24, 0.13);
    hiss(d, r, 0.035, 1.3, 0.7, slide(3200, 1200), decay(4));
    return d;
  },
  block: (r) => {
    const d = blank(r, 0.16);
    ring(d, r, 1180, 1, 0.09);
    ring(d, r, 1890, 0.5, 0.06);
    ring(d, r, 2960, 0.25, 0.035);
    hiss(d, r, 0.01, 1, 0.7, () => 4000, decay(2));
    return d;
  },
  cymbal: (r) => {
    const d = blank(r, 1);
    for (let i = 0; i < 26; i++) ring(d, r, 1900 * Math.pow(4.4, i / 26) * (1 + rnd() * 0.04), 0.3 + Math.random() * 0.4, 0.35 + Math.random() * 0.5);
    hiss(d, r, 0.3, 3, 0.6, () => 7000, decay(6));
    return d;
  },
  gong: (r) => bronze(r, 4.2, 66, 34, 34),
  /** The small opera gong. Players bend its pitch as they start it. */
  bright: (r) => {
    const d = blank(r, 1.3);
    for (const [k, a, f] of [[1, 1, 1.2], [1.52, 0.5, 0.7], [2.03, 0.55, 0.6], [2.74, 0.4, 0.45], [3.6, 0.3, 0.3], [5.1, 0.2, 0.2]]) ring(d, r, 540 * k, a, f);
    hiss(d, r, 0.05, 1.5, 0.7, () => 3200, decay(4));
    return d;
  },
  bell: (r) => {
    const d = blank(r, 5);
    for (const [k, a, f] of [[0.5, 0.35, 5], [1, 1, 4.6], [1.004, 0.5, 4.4], [1.19, 0.45, 3], [1.5, 0.3, 2.4], [2, 0.5, 2.2], [2.52, 0.28, 1.5], [3.01, 0.22, 1.1], [4.2, 0.16, 0.7], [5.4, 0.1, 0.4]]) ring(d, r, 293.66 * k, a, f);
    hiss(d, r, 0.03, 1, 0.7, () => 2200, decay(4));
    return d;
  },
  /** A temple bell as tall as a man. Its low hum is two tones that drift against each other, so it breathes as it dies. */
  temple: (r) => {
    const d = blank(r, 9);
    for (const [k, a, f] of [[0.5, 0.7, 9], [0.5055, 0.55, 8.5], [1, 0.8, 6], [1.007, 0.4, 5.5], [1.21, 0.4, 4], [1.52, 0.2, 3], [2.03, 0.35, 2.4], [2.68, 0.2, 1.4], [3.35, 0.14, 0.9], [4.6, 0.08, 0.5]]) ring(d, r, 146.83 * k, a, f);
    // A hanging log, not a hammer.
    thump(d, r, 190, 88, 0.04, 0.6, 0.3);
    hiss(d, r, 0.05, 0.7, 0.7, () => 700, decay(4));
    return d;
  },
  /** A bell stone (qing): clear, and dry at once. */
  qing: (r, m) => {
    const d = blank(r, 1.1);
    for (const [k, a, f] of [[1, 1, 0.95], [1.5, 0.42, 0.6], [2, 0.34, 0.42], [2.5, 0.2, 0.28], [3.02, 0.14, 0.2]]) ring(d, r, hz(m) * k, a, f);
    hiss(d, r, 0.008, 1, 0.7, () => 3400, decay(3));
    return d;
  },
  /** Bamboo struck: a tube with air in it. The night watch carries one, and in a wind the stems find each other. */
  culm: (r, v) => {
    const d = blank(r, 0.3);
    const f = 385 + v * 74;
    for (const [k, a, s] of [[1, 1, 0.13], [1.02, 0.4, 0.11], [2.74, 0.42, 0.05], [5.1, 0.2, 0.025]]) ring(d, r, f * k, a, s);
    hiss(d, r, 0.09, 0.6, 5, () => f * 1.02, decay(5));
    hiss(d, r, 0.008, 1, 0.7, () => 2900, decay(2));
    return d;
  },
  /** Bamboo leaves in one breath of wind. They are thin and dry, and brush rather than flutter. */
  rustle: (r, v) => {
    const d = blank(r, 2.8);
    hiss(d, r, 2.7, 0.7, 0.9, (k) => 4300 + v * 500 + 1700 * Math.sin(Math.PI * k), swell(0.42, 1.7));
    for (let i = 0; i < 70; i++) {
      const k = (Math.random() + Math.random()) / 2;
      hiss(d, r, 0.02 + Math.random() * 0.04, 0.9 * Math.sin(Math.PI * k), 1.8, () => 3200 + Math.random() * 4200, decay(3), k * 2.6);
    }
    return d;
  },
  /** A bamboo broom across a stone path, with what lies on it. */
  broom: (r, v) => {
    const d = blank(r, 0.62);
    hiss(d, r, 0.55, 1.2, 0.8, (k) => (1500 + v * 250) * (1 + 1.3 * Math.sin(Math.PI * k)), swell(0.3, 1.5));
    for (let i = 0; i < 34; i++) {
      const k = Math.random();
      hiss(d, r, 0.012 + Math.random() * 0.02, 1.3 * Math.sin(Math.PI * Math.min(1, k * 1.2)), 2, () => 1700 + Math.random() * 3300, decay(3), 0.02 + k * 0.5);
    }
    return d;
  },
  chime: (r, m) => {
    const d = blank(r, 1.6);
    const f = hz(m);
    for (const [k, a, s] of [[1, 1, 1.5], [1.003, 0.4, 1.3], [2.76, 0.4, 0.6], [5.4, 0.18, 0.25]]) ring(d, r, f * k, a, s);
    return d;
  },

  // Blades and blows
  swish: (r, v) => {
    const d = blank(r, 0.26);
    const top = [2600, 3100, 2200][v % 3];
    const f = (k: number) => top * (0.35 + 0.65 * Math.sin(Math.min(1, k * 1.25) * Math.PI * 0.75));
    hiss(d, r, 0.24, 1, 2.2, f, swell(0.42, 2.2));
    hiss(d, r, 0.2, 0.7, 14, (k) => f(k) * 1.6, swell(0.5, 3), 0.02);
    return d;
  },
  sweep: (r, v) => {
    const d = blank(r, 0.46);
    const f = (k: number) => (v ? 900 : 1700) * (0.3 + 0.7 * Math.sin(Math.min(1, k * 1.2) * Math.PI * 0.75));
    hiss(d, r, 0.44, 1.1, 1.5, f, swell(0.5, 2));
    hiss(d, r, 0.4, 0.8, 1, (k) => f(k) * 0.35, swell(0.55, 2), 0.02);
    hiss(d, r, 0.3, 0.5, 12, (k) => f(k) * 2, swell(0.6, 3), 0.08);
    return d;
  },
  cut: (r, v) => {
    const d = blank(r, 0.3);
    const f = 1 + (v % 3) * 0.12;
    hiss(d, r, 0.012, 1.8, 0.6, () => 5200, decay(2));
    hiss(d, r, 0.13, 1.9, 1.1, slide(3000 * f, 1100), decay(5), 0.003);
    hiss(d, r, 0.2, 1.8, 1.2, slide(900 * f, 340), decay(5), 0.006);
    thump(d, r, 260 * f, 92, 0.03, 0.95, 0.17);
    return d;
  },
  gash: (r, v) => {
    const d = blank(r, 0.55);
    hiss(d, r, 0.018, 2, 0.6, () => 4600, decay(2));
    hiss(d, r, 0.22, 2, 1, slide(2600 + v * 300, 700), decay(5), 0.003);
    hiss(d, r, 0.34, 2.3, 1.1, slide(760, 220), decay(5), 0.01);
    thump(d, r, 300, 64, 0.045, 1.2, 0.36);
    ring(d, r, 1870 + v * 90, 0.16, 0.3);
    return d;
  },
  /** Silk torn in one pull. The old poem hears it in four pipa strings struck together. */
  silk: (r, v) => {
    const d = blank(r, 0.7);
    hiss(d, r, 0.6, 1, 1.1, slide(5200 - v * 900, 1500), swell(0.12, 1.4));
    // Thread after thread lets go, too fast to count and slower at the end.
    for (let at = 0; at < 0.5; at += 0.0035 + at * 0.022) hiss(d, r, 0.006, 2.2 * (1 - at * 1.6), 1.6, () => 2400 + Math.random() * 3600, decay(3), at);
    return d;
  },
  /** A sword falling out of the sky: its whistle drops, and the point goes into the ground. */
  plummet: (r, v) => {
    const d = blank(r, 0.5);
    const top = 3300 + v * 420;
    hiss(d, r, 0.15, 1, 9, slide(top, top * 0.42), swell(0.85, 1.6));
    hiss(d, r, 0.14, 1.2, 1.2, slide(2600, 1100), swell(0.88, 2));
    thump(d, r, 260 - v * 22, 70, 0.03, 1.1, 0.2, 0.13);
    hiss(d, r, 0.08, 1.8, 0.8, slide(2600, 700), decay(4), 0.13);
    for (const [k, a, f] of [[1, 0.3, 0.32], [2.32, 0.24, 0.2], [3.9, 0.14, 0.12]]) ring(d, r, (1320 + v * 160) * k, a, f, 0.135);
    return d;
  },
  stone: (r, v) => {
    const d = blank(r, 0.35);
    for (const [k, a, f] of [[1, 0.8, 0.16], [1.83, 0.6, 0.12], [2.71, 0.5, 0.09], [4.4, 0.35, 0.06]]) ring(d, r, (430 + v * 45) * k, a, f);
    hiss(d, r, 0.03, 2, 0.6, () => 3600, decay(3));
    for (let i = 0; i < 6; i++) hiss(d, r, 0.03, 0.7, 2, () => 1800 + Math.random() * 2500, decay(4), 0.04 + Math.random() * 0.2);
    thump(d, r, 200, 80, 0.03, 0.8, 0.16);
    return d;
  },
  burst: (r) => {
    const d = blank(r, 0.8);
    hiss(d, r, 0.75, 1.6, 0.9, slide(1500, 170), decay(4));
    for (let i = 0; i < 9; i++) hiss(d, r, 0.04, 0.9, 5, slide(700 + Math.random() * 900, 400), decay(3), 0.08 + Math.random() * 0.45);
    thump(d, r, 180, 55, 0.06, 0.7, 0.4);
    return d;
  },
  hurt: (r) => {
    const d = blank(r, 0.5);
    thump(d, r, 340, 110, 0.05, 1, 0.26);
    ring(d, r, 233, 0.5, 0.3);
    ring(d, r, 247, 0.5, 0.3);
    ring(d, r, 494, 0.3, 0.2);
    hiss(d, r, 0.2, 2, 0.9, slide(1300, 380), decay(5));
    return d;
  },
  parry: (r) => {
    const d = blank(r, 0.35);
    for (const [k, a, f] of [[1, 0.8, 0.2], [1.47, 0.6, 0.16], [2.32, 0.5, 0.12], [3.9, 0.35, 0.08]]) ring(d, r, 640 * k, a, f);
    thump(d, r, 260, 120, 0.03, 0.7, 0.12);
    hiss(d, r, 0.04, 1.8, 0.6, () => 3800, decay(4));
    return d;
  },
  /** The sound of a perfect deflection. Nothing else in the game is as bright. */
  steel: (r, v) => {
    const d = blank(r, 1.9);
    const f = 1174.7 * (1 + v * 0.002);
    for (const [k, a, s] of [[1, 0.7, 1.8], [1.006, 0.5, 1.7], [2.32, 0.7, 1.3], [2.335, 0.4, 1.2], [3.86, 0.55, 0.8], [5.42, 0.4, 0.5], [7.1, 0.25, 0.3]]) ring(d, r, f * k, a, s);
    hiss(d, r, 0.05, 2.4, 0.6, () => 6200, decay(4));
    thump(d, r, 420, 160, 0.02, 0.8, 0.1);
    return d;
  },
  boom: (r) => {
    const d = blank(r, 1.1);
    thump(d, r, 210, 46, 0.07, 1.2, 0.8);
    thump(d, r, 480, 150, 0.04, 0.6, 0.22);
    hiss(d, r, 0.5, 2, 0.8, slide(900, 160), decay(5));
    hiss(d, r, 0.03, 1.6, 0.6, () => 2400, decay(3));
    for (let i = 0; i < 10; i++) hiss(d, r, 0.03, 0.5, 2, () => 900 + Math.random() * 2400, decay(4), 0.12 + Math.random() * 0.5);
    return d;
  },
  thunder: (r, v) => {
    const d = blank(r, 3);
    hiss(d, r, 0.05, 3, 0.5, () => 5200, decay(3));
    hiss(d, r, 0.3, 2.4, 0.6, slide(3200, 700), decay(6), 0.01);
    let at = 0.03;
    for (let i = 0; i < 6 + v * 2; i++) {
      hiss(d, r, 0.7, 2.6 / (1 + i * 0.5), 0.7, slide(420, 110), decay(5), at);
      at += 0.08 + Math.random() * 0.4;
    }
    thump(d, r, 130, 42, 0.12, 1, 1.4);
    return d;
  },
  /** Thunder from another valley. */
  rumble: (r) => {
    const d = blank(r, 4);
    for (let i = 0; i < 7; i++) hiss(d, r, 1.4, 1, 0.8, slide(260, 110), swell(0.25, 1.5), Math.random() * 2.4);
    return d;
  },
  bow: (r) => {
    const d = blank(r, 0.45);
    ring(d, r, 196, 0.8, 0.22);
    ring(d, r, 391, 0.5, 0.14);
    ring(d, r, 602, 0.35, 0.1);
    hiss(d, r, 0.02, 1.8, 0.7, () => 2600, decay(3));
    hiss(d, r, 0.36, 1.1, 5, slide(3600, 1700), swell(0.15, 1.6), 0.03);
    return d;
  },
  growl: (r) => {
    const d = blank(r, 0.55);
    let phase = 0;
    let low = 0;
    for (let i = 0; i < d.length; i++) {
      const k = i / d.length;
      phase = (phase + (78 + 34 * Math.sin(k * 3.1) + rnd() * 9) / r) % 1;
      const rough = (phase < 0.3 ? 1 - phase / 0.15 : 0) + rnd() * 0.25;
      low += (rough - low) * 0.2;
      d[i] = low * Math.sin(Math.min(1, k * 1.15) * Math.PI) * (0.7 + 0.3 * Math.sin((i / r) * 180));
    }
    ring(d, r, 520, 0.02, 0.4);
    return d;
  },

  // Movement
  grass: (r) => step(r, 95, 2300, 0.55, 0.13, 4),
  earth: (r) => step(r, 105, 1200, 0.6, 0.08, 2),
  rock: (r) => step(r, 150, 2900, 0.7, 0.05, 2),
  wood: (r) => {
    const d = step(r, 170, 900, 0.5, 0.06, 1);
    ring(d, r, 310, 0.35, 0.07);
    return d;
  },
  /** A plank with a gorge under it. */
  plank: (r, v) => {
    const d = step(r, 125 + v * 9, 700, 0.5, 0.07, 1);
    ring(d, r, 196 + v * 17, 0.6, 0.1);
    ring(d, r, 437 + v * 31, 0.4, 0.06);
    ring(d, r, 905, 0.18, 0.03);
    return d;
  },
  /** Rope and wood under load: a string of tiny slips that speed up and slow down. */
  creak: (r, v) => {
    const d = blank(r, 0.7);
    let at = 0.02;
    while (at < 0.56) {
      const k = at / 0.56;
      ring(d, r, (330 + v * 70) * (1 + 0.25 * Math.sin(k * 3)), 0.5 * Math.sin(Math.PI * k), 0.03, at);
      ring(d, r, 1240 + v * 160, 0.2 * Math.sin(Math.PI * k), 0.012, at);
      at += 0.011 + 0.014 * Math.abs(k - 0.45) + Math.random() * 0.003;
    }
    return d;
  },
  cloth: (r, v) => {
    const d = blank(r, 0.3);
    hiss(d, r, 0.28, 1, 1.1, (k) => (v ? 1400 : 900) * (1 + 1.4 * k), swell(0.3, 1.7));
    for (let i = 0; i < 3; i++) hiss(d, r, 0.05, 0.7, 1.5, () => 2600, swell(0.4), 0.04 + i * 0.06);
    return d;
  },
  splash: (r) => {
    const d = blank(r, 0.34);
    hiss(d, r, 0.26, 1, 0.8, slide(2600, 1100), decay(6));
    for (let i = 0; i < 4; i++) drop(d, r, 700 + Math.random() * 900, 0.03 + Math.random() * 0.2, 0.5);
    return d;
  },
  sink: (r) => {
    const d = blank(r, 1.1);
    hiss(d, r, 0.6, 1.6, 0.8, slide(1800, 300), decay(4));
    thump(d, r, 160, 70, 0.08, 0.8, 0.4);
    for (let i = 0; i < 12; i++) drop(d, r, 260 + Math.random() * 500, 0.25 + Math.random() * 0.7, 0.4);
    return d;
  },
  heart: (r) => {
    const d = blank(r, 0.5);
    for (const [at, a] of [[0, 1], [0.2, 0.7]]) {
      thump(d, r, 120, 58, 0.03, a, 0.16, at);
      thump(d, r, 330, 210, 0.02, a * 0.35, 0.06, at);
    }
    return d;
  },

  // Nature
  cricket: (r, v) => {
    const d = blank(r, 1.4);
    const f = 3900 + v * 420;
    for (let c = 0; c < 3 + (v % 2); c++) {
      for (let i = 0; i < 4; i++) {
        const from = Math.floor((0.02 + c * 0.3 + i * 0.034) * r);
        const n = Math.floor(0.024 * r);
        for (let j = 0; j < n; j++) d[from + j] += Math.sin((Math.PI * 2 * f * j) / r) * Math.sin((Math.PI * j) / n) * (0.6 + i * 0.13);
      }
    }
    return d;
  },
  frog: (r, v) => {
    const d = blank(r, 0.5);
    for (let i = 0; i < 9 + v * 3; i++) {
      ring(d, r, 520 + v * 130 + i * 6, 0.7, 0.035, 0.01 + i * 0.03);
      ring(d, r, 1450 + v * 190, 0.35, 0.02, 0.01 + i * 0.03);
    }
    return d;
  },
  owl: (r) => {
    const d = blank(r, 1.7);
    for (const [at, len, f] of [[0, 0.22, 392], [0.42, 0.75, 370]]) {
      let phase = 0;
      const from = Math.floor(at * r);
      const n = Math.floor(len * r);
      for (let i = 0; i < n; i++) {
        const k = i / n;
        phase += (Math.PI * 2 * f * (1 + 0.05 * Math.sin(Math.PI * k))) / r;
        d[from + i] = (Math.sin(phase) + 0.15 * Math.sin(phase * 2)) * Math.sin(Math.PI * k) ** 0.8;
      }
    }
    return d;
  },
  /** A wide wet brush drawn hard across paper. */
  brush: (r, v) => {
    const d = blank(r, 0.6);
    hiss(d, r, 0.5, 1.2, 0.9, (k) => (1500 + v * 250) * (0.6 + 0.8 * Math.sin(Math.PI * k)), swell(0.25, 1.1));
    hiss(d, r, 0.46, 0.8, 1.2, slide(420, 260), swell(0.35, 1.3));
    // The bristles let go of the paper one by one at the end.
    for (let i = 0; i < 22; i++) hiss(d, r, 0.018, 0.5, 2.5, () => 2200 + Math.random() * 2600, decay(3), 0.08 + 0.42 * Math.sqrt(Math.random()));
    thump(d, r, 210, 90, 0.03, 0.5, 0.12);
    return d;
  },
  drip: (r, v) => {
    const d = blank(r, 0.16);
    drop(d, r, 620 + v * 190, 0.004, 1);
    drop(d, r, 1100 + v * 260, 0.05, 0.35);
    return d;
  },
  /** A foot on wet ink. */
  ink: (r) => {
    const d = step(r, 120, 800, 0.5, 0.09, 2);
    drop(d, r, 480 + Math.random() * 200, 0.02, 0.35);
    return d;
  },
  /** Resin catching in a fire basket. */
  ember: (r, v) => {
    const d = blank(r, 0.5);
    for (let i = 0; i < 3 + v * 3; i++) {
      const at = Math.random() * 0.4;
      hiss(d, r, 0.012, 1 + Math.random(), 1.2, () => 1500 + Math.random() * 3000, decay(3), at);
      ring(d, r, 500 + Math.random() * 700, 0.25, 0.02, at);
    }
    return d;
  },
  /** A paper lamp stirring in the wind, with the small ticks of its wick. */
  lamp: (r, v) => {
    const d = blank(r, 0.7);
    for (let i = 0; i < 4; i++) hiss(d, r, 0.07 + Math.random() * 0.05, 0.6, 1.4, () => 900 + v * 250, swell(0.3, 1.5), 0.02 + i * 0.09 + Math.random() * 0.03);
    for (let i = 0; i < 5; i++) hiss(d, r, 0.008, 1.2, 1.5, () => 2600 + Math.random() * 2200, decay(3), Math.random() * 0.6);
    return d;
  },
  /** Paper wings. */
  flutter: (r, v) => {
    const d = blank(r, 0.5);
    for (let i = 0; i < 11; i++) {
      const k = i / 11;
      hiss(d, r, 0.034, (0.4 + 0.6 * Math.sin(Math.PI * k)) * (i % 2 ? 0.65 : 1), 1.3, slide(2700 + v * 500, 1200), swell(0.25, 1.4), 0.005 + i * (0.044 - 0.012 * k));
    }
    return d;
  },
  /** A wick pinched out between wet fingers. */
  snuff: (r) => {
    const d = blank(r, 0.55);
    hiss(d, r, 0.5, 1.3, 1.4, slide(6200, 1700), decay(5));
    for (let i = 0; i < 9; i++) hiss(d, r, 0.01, 1.1, 2, () => 3000 + Math.random() * 3000, decay(3), 0.01 + 0.4 * Math.random() ** 2);
    thump(d, r, 240, 110, 0.03, 0.4, 0.1);
    return d;
  },
  /** The hook on a lamplighter's pole. */
  iron: (r) => {
    const d = blank(r, 0.6);
    for (const [k, a, f] of [[1, 0.8, 0.5], [1.42, 0.55, 0.36], [2.27, 0.5, 0.26], [3.71, 0.35, 0.14]]) ring(d, r, 830 * k, a, f);
    hiss(d, r, 0.015, 1.4, 0.7, () => 4200, decay(3));
    return d;
  },
  /** Breath across the mouth of something empty. */
  hollow: (r) => {
    const d = blank(r, 0.9);
    hiss(d, r, 0.86, 1, 16, (k) => 330 * (1 - 0.16 * k), swell(0.3, 1.3));
    hiss(d, r, 0.8, 0.6, 20, (k) => 830 * (1 - 0.16 * k), swell(0.35, 1.5), 0.03);
    hiss(d, r, 0.86, 0.3, 0.8, () => 1500, swell(0.3, 1.3));
    return d;
  },
  /** A foot into cold dry snow: many small crystals breaking, a little after one another. */
  snow: (r, v) => {
    const d = blank(r, 0.26);
    thump(d, r, 130, 78, 0.02, 0.35, 0.09);
    for (let i = 0; i < 26; i++) {
      const at = 0.21 * (i / 26) + Math.random() * 0.01;
      hiss(d, r, 0.016, (0.5 + Math.random()) * Math.sin(Math.PI * Math.min(1, 0.2 + i / 26)), 2.4, () => 1300 + v * 160 + Math.random() * 1500, decay(3), at);
    }
    return d;
  },
  /** A lake settling under its ice. High sounds run through the sheet faster than low ones, so each crack falls. */
  ice: (r, v) => {
    const d = blank(r, 1.5);
    for (const [at, a] of [[0, 1], [0.21 + v * 0.09, 0.4]]) {
      let phase = 0;
      const from = Math.floor(at * r);
      for (let i = 0; i < 1.2 * r; i++) {
        const t = i / r;
        phase += (Math.PI * 2 * ((230 + v * 60) + 2900 * Math.exp(-t * 17) + 500 * Math.exp(-t * 4))) / r;
        d[from + i] += Math.sin(phase) * a * Math.min(1, t * 700) * Math.exp(-4.6 * t);
      }
    }
    return d;
  },
  /** An ink stick going round on a wet stone. */
  grind: (r, v) => {
    const d = blank(r, 1);
    hiss(d, r, 0.95, 1, 1.6, (k) => 760 + v * 90 + 420 * Math.sin(Math.PI * 2 * k), swell(0.45, 1));
    hiss(d, r, 0.95, 0.5, 5, (k) => 300 + 70 * Math.sin(Math.PI * 2 * k), swell(0.5, 1));
    return d;
  },
  /** A paper lamp falls and goes up in flame. */
  fall: (r, v) => {
    const d = blank(r, 0.5);
    thump(d, r, 260 - v * 25, 82, 0.03, 0.9, 0.18);
    hiss(d, r, 0.05, 1.7, 0.8, slide(3600, 1400), decay(3));
    hiss(d, r, 0.42, 1.3, 0.9, slide(700 + v * 120, 1900), swell(0.18, 1.8), 0.03);
    for (let i = 0; i < 6; i++) ring(d, r, 2300 + Math.random() * 2600, 0.14, 0.05, 0.01 + Math.random() * 0.14);
    return d;
  },
  bird: (r, v) => {
    const d = blank(r, 1.5);
    const songs = [
      [[0, 3400, 4300, 0.09], [0.14, 3500, 4400, 0.09], [0.28, 4600, 3100, 0.22]],
      [[0, 2700, 2650, 0.22], [0.34, 3250, 3180, 0.3]],
      [[0, 4100, 5200, 0.05], [0.09, 4100, 5200, 0.05], [0.18, 4100, 5200, 0.05], [0.27, 4100, 5200, 0.05], [0.36, 5000, 3600, 0.16]],
      [[0, 1900, 2350, 0.16], [0.24, 2350, 1850, 0.3], [0.7, 1900, 2350, 0.16], [0.94, 2350, 1850, 0.34]],
    ][v % 4];
    for (const [at, a, b, len] of songs) {
      let phase = 0;
      const from = Math.floor(at * r);
      const n = Math.floor(len * r);
      for (let i = 0; i < n; i++) {
        const k = i / n;
        phase += (Math.PI * 2 * (a + (b - a) * k + Math.sin(k * 40) * 40)) / r;
        d[from + i] += Math.sin(phase) * Math.sin(Math.PI * k) ** 1.5;
      }
    }
    return d;
  },
};

/** A water drop: a short tone that rises as the bubble closes. */
function drop(d: Float32Array, rate: number, freq: number, at: number, amp: number) {
  let phase = 0;
  const from = Math.floor(at * rate);
  const n = Math.min(d.length - from, Math.floor(0.06 * rate));
  for (let i = 0; i < n; i++) {
    const k = i / n;
    phase += (Math.PI * 2 * freq * (1 + k * 0.8)) / rate;
    d[from + i] += Math.sin(phase) * amp * (1 - k) ** 2 * Math.min(1, i / 40);
  }
}

/** Sounds with nothing high in them, made at half the rate for half the work. */
const DARK = new Set(['gong', 'bell', 'drum', 'boom', 'thunder', 'rumble', 'heart', 'sink', 'growl', 'owl', 'plank', 'daluo', 'qin', 'muyu', 'temple']);

export type Voice = 'flute' | 'xiao' | 'fiddle' | 'suona';

export interface ShotOptions {
  at?: number;
  gain?: number;
  rate?: number;
  /** Bends the pitch by this many semitones and back, as a pressed string does. */
  bend?: number;
  /** Slides the pitch by this many semitones as it starts, as an opera gong does. */
  glide?: number;
  /** -1 left to 1 right. */
  pan?: number;
  /** Share sent to the reverb. */
  wet?: number;
}

export interface Tone {
  /** Start in seconds after the line begins. */
  at: number;
  dur: number;
  midi: number;
}

/** A place in the mix that can be faded out as a whole, with everything already planned on it. */
export class Bus {
  readonly out: GainNode;
  readonly send: GainNode;
  readonly sources = new Set<AudioScheduledSourceNode>();

  constructor(readonly ctx: BaseAudioContext, readonly to: AudioNode, hall: AudioNode, wet: number) {
    this.out = ctx.createGain();
    this.send = ctx.createGain();
    this.send.gain.value = wet;
    this.out.connect(to);
    this.out.connect(this.send).connect(hall);
  }

  keep(s: AudioScheduledSourceNode) {
    this.sources.add(s);
    s.onended = () => this.sources.delete(s);
  }

  /** Fades away and drops what was still to come. */
  close(seconds: number) {
    const t = this.ctx.currentTime;
    this.out.gain.cancelScheduledValues(t);
    this.out.gain.setTargetAtTime(0, t, seconds / 4);
    for (const s of this.sources) s.stop(t + seconds * 1.5);
  }
}

/** A filter that recalculates once per block instead of on every sample, which phones feel. */
export function filter(ctx: BaseAudioContext, type: BiquadFilterType, freq: number, q = 0.7) {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.automationRate = 'k-rate';
  f.frequency.value = freq;
  f.Q.value = q;
  return f;
}

export class Synth {
  private readonly made = new Map<string, AudioBuffer>();
  private readonly wanted: [string, number][] = [];
  readonly hall: ConvolverNode;
  readonly noise: AudioBuffer;
  private readonly pipe: PeriodicWave;
  private readonly reed: PeriodicWave;

  constructor(readonly ctx: BaseAudioContext, out: AudioNode) {
    const rate = ctx.sampleRate;
    this.hall = ctx.createConvolver();
    this.hall.buffer = this.valley(rate);
    this.hall.connect(out);
    this.noise = ctx.createBuffer(2, rate * 4, rate);
    for (let c = 0; c < 2; c++) {
      const d = this.noise.getChannelData(c);
      for (let i = 0; i < d.length; i++) d[i] = rnd();
    }
    this.pipe = ctx.createPeriodicWave(new Float32Array(7), new Float32Array([0, 1, 0.34, 0.2, 0.06, 0.04, 0.015]));
    // The dizi has a skin of reed glued over one hole. It buzzes, and lifts everything above the note.
    this.reed = ctx.createPeriodicWave(new Float32Array(12), new Float32Array([0, 1, 0.5, 0.46, 0.34, 0.36, 0.2, 0.22, 0.13, 0.12, 0.07, 0.05]));
  }

  /** The echo of an open valley: a few early walls, then a tail that darkens as it fades. */
  private valley(rate: number) {
    const n = Math.floor(rate * 2);
    const ir = this.ctx.createBuffer(2, n, rate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      let low = 0;
      const start = Math.floor(rate * 0.018);
      for (let i = start; i < n; i++) {
        const k = (i - start) / (n - start);
        low += (rnd() - low) * (0.62 * (1 - k) ** 2 + 0.05);
        d[i] = low * Math.exp(-4.4 * k) * (1 - k);
      }
      for (let i = 0; i < 7; i++) d[Math.floor(rate * (0.012 + Math.random() * 0.09))] += rnd() * 0.9;
    }
    return ir;
  }

  buffer(name: string, v = 0) {
    const key = `${name}/${v}`;
    let b = this.made.get(key);
    if (!b) {
      const rate = DARK.has(name) ? this.ctx.sampleRate / 2 : this.ctx.sampleRate;
      const d = BAKES[name](rate, v);
      let peak = 0;
      for (const x of d) peak = Math.max(peak, Math.abs(x));
      const tail = Math.min(d.length, Math.floor(rate * 0.02));
      for (let i = 0; i < d.length; i++) d[i] *= (0.9 / peak) * Math.min(1, (d.length - i) / tail);
      b = this.ctx.createBuffer(1, d.length, rate);
      b.copyToChannel(d as Float32Array<ArrayBuffer>, 0);
      this.made.set(key, b);
    }
    return b;
  }

  /** Asks for sounds to be made ahead of time, a few at each call of `prepare`. */
  want(name: string, ...variants: number[]) {
    for (const v of variants.length ? variants : [0]) this.wanted.push([name, v]);
  }

  /** Makes sounds that will be needed, and stops after a few milliseconds so that no frame is late. */
  prepare(ms: number) {
    const end = performance.now() + ms;
    while (this.wanted.length && performance.now() < end) this.buffer(...this.wanted.shift()!);
  }

  shot(bus: Bus, name: string, v: number, o: ShotOptions = {}) {
    const { ctx } = this;
    const at = Math.max(o.at ?? 0, ctx.currentTime);
    const s = ctx.createBufferSource();
    s.buffer = this.buffer(name, v);
    const rate = o.rate ?? 1;
    s.playbackRate.value = rate;
    if (o.bend) {
      const up = rate * Math.pow(2, o.bend / 12);
      s.playbackRate.setValueAtTime(rate, at + 0.12);
      for (let i = 0; i < 3; i++) {
        s.playbackRate.linearRampToValueAtTime(up, at + 0.24 + i * 0.24);
        s.playbackRate.linearRampToValueAtTime(rate, at + 0.36 + i * 0.24);
      }
    }
    if (o.glide) {
      s.playbackRate.setValueAtTime(rate * Math.pow(2, -o.glide / 12), at);
      s.playbackRate.exponentialRampToValueAtTime(rate, at + 0.22);
    }
    const g = ctx.createGain();
    g.gain.value = o.gain ?? 1;
    let end: AudioNode = s.connect(g);
    if (o.pan) {
      const p = ctx.createStereoPanner();
      p.pan.value = o.pan;
      end = end.connect(p);
    }
    end.connect(bus.out);
    if (o.wet) {
      const w = ctx.createGain();
      w.gain.value = o.wet;
      end.connect(w).connect(this.hall);
    }
    s.start(at);
    bus.keep(s);
  }

  /** Noise that grows until the moment something lands, so that the ear can time it. */
  swell(bus: Bus, at: number, dur: number, from: number, to: number, q: number, gain: number, pan = 0) {
    const { ctx } = this;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    const f = filter(ctx, 'bandpass', from, q);
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(to, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain * 0.06, at);
    g.gain.exponentialRampToValueAtTime(gain, at + dur * 0.92);
    g.gain.linearRampToValueAtTime(0, at + dur + 0.02);
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    s.connect(f).connect(g).connect(p).connect(bus.out);
    s.start(at, Math.random() * 3);
    s.stop(at + dur + 0.05);
    bus.keep(s);
  }

  /** A tone that moves from one pitch to another. */
  tone(bus: Bus, at: number, dur: number, from: number, to: number, gain: number, type: OscillatorType = 'triangle', rise = 0.01, pan = 0) {
    const { ctx } = this;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, at);
    o.frequency.exponentialRampToValueAtTime(to, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain, at + rise);
    g.gain.setTargetAtTime(0, at + Math.max(rise, dur * 0.6), dur * 0.12);
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    o.connect(g).connect(p).connect(bus.out);
    o.start(at);
    o.stop(at + dur + 0.1);
    bus.keep(o);
  }

  /**
   * One breath of a flute (dizi, or the low soft xiao) or a shawm (suona), or one bow of a fiddle (erhu). The notes share an oscillator, so the pitch slides
   * from each to the next and only the first has a hard start.
   */
  line(bus: Bus, kind: Voice, at: number, notes: Tone[], gain: number, pan = 0) {
    if (!notes.length) return;
    const { ctx } = this;
    const flute = kind === 'flute' || kind === 'xiao';
    const loud = kind === 'suona';
    const last = notes[notes.length - 1];
    const end = at + last.at + last.dur;
    const o = ctx.createOscillator();
    if (flute) o.setPeriodicWave(kind === 'flute' ? this.reed : this.pipe);
    else o.type = 'sawtooth';
    const shake = ctx.createOscillator();
    shake.frequency.value = flute ? 4.9 : loud ? 6.3 : 5.7;
    // Cents, so that the shake is as wide on low notes as on high ones.
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0, at);
    shake.connect(depth).connect(o.detune);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    const slur = flute ? 0.035 : loud ? 0.05 : 0.07;
    notes.forEach((n, i) => {
      const t = at + n.at;
      const f = hz(n.midi);
      const before = notes[i - 1];
      const joined = before && before.at + before.dur > n.at - 0.02;
      if (joined) {
        o.frequency.setValueAtTime(hz(before.midi), t);
        o.frequency.exponentialRampToValueAtTime(f, t + slur);
        env.gain.setTargetAtTime(0.72, t, 0.012);
        env.gain.setTargetAtTime(1, t + 0.05, 0.05);
      } else {
        o.frequency.setValueAtTime(f * (flute ? 0.972 : loud ? 0.9 : 0.95), t);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
        env.gain.setTargetAtTime(1, t, flute ? 0.045 : loud ? 0.02 : 0.07);
      }
      depth.gain.setTargetAtTime(0, t, 0.03);
      if (n.dur > 0.5) depth.gain.setTargetAtTime(flute ? 16 : loud ? 34 : 26, t + 0.28, 0.25);
      if (n.dur > 1.2) env.gain.setTargetAtTime(0.7, t + n.dur * 0.6, n.dur * 0.2);
      const next = notes[i + 1];
      if (!next || next.at > n.at + n.dur + 0.02) env.gain.setTargetAtTime(0, t + n.dur - 0.06, 0.06);
    });
    const level = ctx.createGain();
    level.gain.value = gain;
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    level.connect(p).connect(bus.out);
    if (flute) {
      const air = ctx.createBufferSource();
      air.buffer = this.noise;
      air.loop = true;
      const f = filter(ctx, 'bandpass', hz(notes[0].midi) * 2, 2.5);
      for (const n of notes) f.frequency.setValueAtTime(hz(n.midi) * 2, at + n.at);
      const a = ctx.createGain();
      a.gain.value = kind === 'xiao' ? 0.3 : 0.16;
      air.connect(f).connect(a).connect(env);
      o.connect(env).connect(level);
      air.start(at, Math.random() * 3);
      air.stop(end + 0.5);
      bus.keep(air);
    } else {
      // The small snakeskin body of an erhu: a hollow middle and a nasal ridge. The suona's brass bell sits higher.
      const soft = filter(ctx, 'lowpass', loud ? 6500 : 3600);
      o.connect(soft);
      for (const [freq, q, a] of loud ? [[820, 1.4, 0.7], [1450, 2.5, 1], [3000, 3, 0.9]] : [[430, 1.6, 0.8], [980, 3, 1], [2500, 3, 0.55]]) {
        const f = filter(ctx, 'bandpass', freq, q);
        const g = ctx.createGain();
        g.gain.value = a;
        soft.connect(f).connect(g).connect(env);
      }
      env.connect(level);
    }
    for (const s of [o, shake]) {
      s.start(at);
      s.stop(end + 0.5);
      bus.keep(s);
    }
  }

  /** A mouth organ (sheng): free reeds that speak together, breathe in and breathe out. */
  reeds(bus: Bus, at: number, dur: number, notes: number[], gain: number) {
    const { ctx } = this;
    const f = filter(ctx, 'lowpass', 1500);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain * 0.7, at + 0.07);
    g.gain.linearRampToValueAtTime(gain, at + dur * 0.45);
    g.gain.linearRampToValueAtTime(gain * 0.5, at + dur * 0.92);
    g.gain.linearRampToValueAtTime(0, at + dur);
    f.connect(g).connect(bus.out);
    for (const [i, midi] of notes.entries()) {
      const o = ctx.createOscillator();
      o.type = i % 2 ? 'sawtooth' : 'square';
      o.frequency.value = hz(midi);
      o.detune.value = (i % 2 ? 4 : -3) + i;
      const a = ctx.createGain();
      a.gain.value = 1 / notes.length;
      o.connect(a).connect(f);
      o.start(at);
      o.stop(at + dur + 0.05);
      bus.keep(o);
    }
  }

  /** Low strings holding an open fifth. */
  drone(bus: Bus, at: number, dur: number, midi: number, gain: number, bright = 420) {
    const { ctx } = this;
    const f = filter(ctx, 'lowpass', bright * 0.5);
    f.frequency.setValueAtTime(bright * 0.5, at);
    f.frequency.linearRampToValueAtTime(bright, at + dur * 0.5);
    f.frequency.linearRampToValueAtTime(bright * 0.5, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain, at + dur * 0.35);
    g.gain.setValueAtTime(gain, at + dur * 0.65);
    g.gain.linearRampToValueAtTime(0, at + dur);
    f.connect(g).connect(bus.out);
    for (const [step, cents, a, side] of [[0, -5, 0.5, -0.5], [0, 6, 0.5, 0.5], [7, -3, 0.35, 0.3], [12, 4, 0.3, -0.3]]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = hz(midi + step);
      o.detune.value = cents;
      const v = ctx.createGain();
      v.gain.value = a;
      const p = ctx.createStereoPanner();
      p.pan.value = side;
      o.connect(v).connect(p).connect(f);
      o.start(at);
      o.stop(at + dur + 0.05);
      bus.keep(o);
    }
  }
}
