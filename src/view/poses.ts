/**
 * A pose is a short list of joint angles in radians.
 * For every joint, pitch > 0 swings forward, and `out` > 0 opens away from the body.
 */
export const CHANNELS = [
  // Body: height offset, whole-body pitch, turn, roll.
  'y', 'pitch', 'turn', 'roll',
  'hipX', 'hipY', 'hipZ',
  'spineX', 'spineY', 'spineZ',
  'headX', 'headY', 'headZ',
  // Arms: shoulder pitch, twist, out, elbow bend, wrist.
  'rA', 'rT', 'rO', 'rE', 'rW',
  'lA', 'lT', 'lO', 'lE', 'lW',
  // Legs: thigh pitch, twist, out, knee bend, foot.
  'rL', 'rLT', 'rLO', 'rK', 'rF',
  'lL', 'lLT', 'lLO', 'lK', 'lF',
] as const;
export type Channel = (typeof CHANNELS)[number];
export type Pose = Partial<Record<Channel, number>>;
export const COUNT = CHANNELS.length;
export const at = Object.fromEntries(CHANNELS.map((c, i) => [c, i])) as Record<Channel, number>;

export function pack(p: Pose, base?: Float32Array) {
  const out = base ? base.slice() : new Float32Array(COUNT);
  for (const k of Object.keys(p) as Channel[]) out[at[k]] = p[k]!;
  return out;
}

const relaxed: Pose = { rA: -0.05, rO: 0.16, rE: 0.35, rW: 0.75, lA: 0.05, lO: 0.16, lE: 0.35, rL: 0.05, rLO: 0.08, rK: 0.08, lL: -0.02, lLO: 0.08, lK: 0.06, spineX: 0.02 };
export const IDLE = pack(relaxed);
const from = (p: Pose) => pack(p, IDLE);

/** A keyed action: poses at shares of its length. */
export type Clip = [number, Float32Array][];

const stance: Pose = { y: -0.14, hipY: -0.35, rL: -0.5, rK: 0.45, rLO: 0.22, lL: 0.62, lK: 0.62, lLO: 0.12 };

export const CLIPS: Record<string, Clip> = {
  // Cut one: from the right shoulder down across to the left.
  cut0: [
    [0, from({ ...stance, spineY: -0.7, rA: 1.9, rO: 1.2, rE: 1.3, rW: 0.5, lA: 0.7, lO: 0.5, lE: 0.9 })],
    [0.24, from({ ...stance, spineY: -0.95, spineX: -0.05, rA: 2.1, rO: 1.4, rE: 1.2, rW: 0.4, lA: 0.9, lO: 0.4, lE: 1 })],
    [0.42, from({ ...stance, y: -0.24, hipY: 0.2, spineY: 0.75, spineX: 0.28, rA: 1.35, rO: -0.55, rE: 0.12, rW: 1.35, lA: -0.7, lO: 0.7, lE: 0.7, lL: 0.85, lK: 0.8 })],
    [0.7, from({ ...stance, y: -0.24, hipY: 0.3, spineY: 0.95, spineX: 0.3, rA: 1, rO: -0.85, rE: 0.3, rW: 1.4, lA: -0.8, lO: 0.8, lE: 0.7, lL: 0.85, lK: 0.8 })],
    [1, from({ ...stance, spineY: 0.5, rA: 0.8, rO: -0.6, rE: 0.7, rW: 1.1, lA: -0.3, lO: 0.5, lE: 0.6 })],
  ],
  // Cut two: back up from the left.
  cut1: [
    [0, from({ ...stance, spineY: 0.85, spineX: 0.2, rA: 0.9, rO: -0.85, rE: 0.5, rW: 1.3, lA: -0.5, lO: 0.6, lE: 0.7 })],
    [0.22, from({ ...stance, y: -0.28, spineY: 1.05, spineX: 0.25, rA: 0.8, rO: -1, rE: 0.7, rW: 1.3, lA: -0.4, lO: 0.5, lE: 0.9 })],
    [0.42, from({ ...stance, hipY: -0.6, rL: 0.55, rK: 0.6, lL: -0.55, lK: 0.3, spineY: -0.75, spineX: 0.02, rA: 1.7, rO: 1.15, rE: 0.1, rW: 1.35, lA: 0.5, lO: 0.3, lE: 1.4 })],
    [0.7, from({ ...stance, hipY: -0.6, rL: 0.55, rK: 0.6, lL: -0.55, lK: 0.3, spineY: -1, rA: 1.9, rO: 1.4, rE: 0.25, rW: 1.3, lA: 0.6, lO: 0.2, lE: 1.5 })],
    [1, from({ ...stance, spineY: -0.5, rA: 1.6, rO: 1, rE: 0.8, rW: 0.9, lA: 0.5, lO: 0.3, lE: 1 })],
  ],
  // Cut three: a full turn that ends in a deep lunge.
  cut2: [
    [0, from({ ...stance, turn: 0, spineY: -0.6, rA: 1.6, rO: 1.2, rE: 0.6, rW: 1, lA: 0.9, lO: 0.6, lE: 0.6 })],
    [0.18, from({ y: 0.12, turn: -2.6, spineY: -0.7, rA: 1.6, rO: 1.4, rE: 0.2, rW: 1.3, lA: 1.2, lO: 1.1, lE: 0.3, rL: 0.8, rK: 1.3, lL: -0.2, lK: 0.4 })],
    [0.38, from({ y: -0.42, turn: -6.283, spineY: 0.7, spineX: 0.45, rA: 1.5, rO: -0.35, rE: 0.05, rW: 1.45, lA: -1.1, lO: 0.9, lE: 0.2, rL: -0.95, rK: 0.3, lL: 1.15, lK: 1.2, lF: 0 })],
    [0.72, from({ y: -0.44, turn: -6.283, spineY: 0.9, spineX: 0.48, rA: 1.3, rO: -0.6, rE: 0.1, rW: 1.45, lA: -1.2, lO: 0.9, lE: 0.2, rL: -0.95, rK: 0.3, lL: 1.15, lK: 1.2 })],
    [1, from({ ...stance, turn: -6.283, spineY: 0.4, rA: 0.8, rO: -0.3, rE: 0.6, rW: 1.1, lA: -0.4, lO: 0.5, lE: 0.6 })],
  ],
  cast1: [
    [0, from({ ...stance, spineY: 0.8, rA: 1, rO: -0.9, rE: 0.9, rW: 1.2, lA: 1.1, lO: 0.1, lE: 0.9 })],
    [0.38, from({ ...stance, spineY: -0.9, spineX: 0.15, rA: 1.6, rO: 1.2, rE: 0, rW: 1.45, lA: 1.5, lO: 0.2, lE: 0.1 })],
    [1, from({ ...stance, spineY: -0.4, rA: 1.2, rO: 0.8, rE: 0.5, rW: 1.2, lA: 0.8, lO: 0.3, lE: 0.8 })],
  ],
  cast2: [
    [0, from({ y: 0.05, rA: 2.8, rO: 0.3, rE: 0.4, rW: 1.2, lA: 2.8, lO: 0.3, lE: 0.4, spineX: -0.25, rL: 0.3, rK: 0.6 })],
    [0.42, from({ y: -0.62, spineX: 0.55, headX: -0.3, rA: 0.75, rO: 0.7, rE: 0.1, rW: 0.6, lA: 0.75, lO: 0.7, lE: 0.1, rL: -0.4, rK: 1.7, lL: 1.35, lK: 1.6 })],
    [1, from({ y: -0.3, spineX: 0.2, rA: 0.4, rO: 0.6, rE: 0.4, lA: 0.4, lO: 0.6, lE: 0.4, rL: -0.3, rK: 0.9, lL: 0.8, lK: 0.9 })],
  ],
  cast3: [
    [0, from({ ...stance, lA: 0.4, lE: 1.9, rA: 0.4, rE: 1.6 })],
    [0.43, from({ y: 0.06, spineX: -0.18, headX: -0.35, rA: 2.95, rO: 0.12, rE: 0, rW: 1.5, lA: 0.7, lO: 0.1, lE: 1.9, rL: 0.75, rK: 1.3 })],
    [0.75, from({ y: 0.02, spineX: 0.1, rA: 1.4, rO: 0.1, rE: 0, rW: 1.5, lA: 0.7, lO: 0.1, lE: 1.9, rL: 0.4, rK: 0.8 })],
    [1, from({ rA: 0.8, rE: 0.6 })],
  ],
  heal: [
    [0, IDLE],
    [0.4, from({ lA: 1.5, lO: -0.25, lE: 2.1, headX: -0.25, spineX: -0.08 })],
    [0.8, from({ lA: 1.5, lO: -0.25, lE: 2.1, headX: -0.3, spineX: -0.1 })],
    [1, IDLE],
  ],
  hurt: [
    [0, from({ spineX: -0.45, headX: -0.4, spineY: 0.4, rA: 0.5, rO: 0.9, lA: 0.7, lO: 0.9, rL: -0.3, rK: 0.5, lL: 0.4, lK: 0.3 })],
    [1, from({ y: -0.1, spineX: 0.2, rA: 0.2, rO: 0.4, lO: 0.4 })],
  ],
  dead: [
    [0, from({ spineX: -0.4, headX: -0.4, rO: 0.8, lO: 0.8 })],
    [0.3, from({ y: -0.5, spineX: 0.3, rK: 1.6, lK: 1.6, rL: 0.2, lL: 0.2, headX: 0.4 })],
    [1, from({ y: -0.78, pitch: 1.5, rA: 2.2, rO: 0.5, rE: 0.4, lA: 1.2, lO: 0.7, lE: 0.8, rL: -0.1, rK: 0.3, lL: 0.25, lK: 0.6, headY: 0.7 })],
  ],
  // Enemy strikes hold a clear pose through the warning.
  raise: [
    [0, from(stance)],
    [0.45, from({ ...stance, spineY: -0.85, spineX: -0.15, rA: 2.5, rO: 0.7, rE: 1.2, rW: 0.5, lA: 0.8, lO: 0.5, lE: 0.8 })],
    [1, from({ ...stance, y: -0.2, spineY: -1, spineX: -0.2, rA: 2.7, rO: 0.8, rE: 1.3, rW: 0.4, lA: 1, lO: 0.5, lE: 0.8 })],
  ],
  chop: [
    [0, from({ ...stance, y: -0.3, spineY: 0.7, spineX: 0.4, rA: 1, rO: -0.5, rE: 0.1, rW: 1.35, lA: -0.8, lO: 0.8, lL: 0.9, lK: 0.9 })],
    [0.6, from({ ...stance, y: -0.3, spineY: 0.8, spineX: 0.42, rA: 0.8, rO: -0.7, rE: 0.2, rW: 1.35, lA: -0.8, lO: 0.8, lL: 0.9, lK: 0.9 })],
    [1, from(stance)],
  ],
  coil: [
    [0, from(stance)],
    [0.5, from({ ...stance, y: -0.36, spineY: -1, spineX: 0.3, rA: -0.7, rO: 0.5, rE: 1.6, rW: 0.1, lA: 1.4, lO: 0.1, lE: 0.3, lL: 1, lK: 1.1, rL: -0.6, rK: 0.8 })],
    [1, from({ ...stance, y: -0.42, spineY: -1.15, spineX: 0.35, rA: -0.8, rO: 0.5, rE: 1.7, rW: 0.1, lA: 1.5, lO: 0.1, lE: 0.2, lL: 1.05, lK: 1.2, rL: -0.6, rK: 0.9 })],
  ],
  stab: [
    [0, from({ y: -0.35, spineY: 0.8, spineX: 0.35, rA: 1.5, rO: -0.1, rE: 0, rW: 1.5, lA: -1, lO: 0.6, lE: 0.2, lL: -0.9, lK: 0.3, rL: 1.1, rK: 1 })],
    [0.55, from({ y: -0.35, spineY: 0.8, spineX: 0.35, rA: 1.5, rO: -0.1, rE: 0.1, rW: 1.5, lA: -1, lO: 0.6, lE: 0.2, lL: -0.9, lK: 0.3, rL: 1.1, rK: 1 })],
    [1, from(stance)],
  ],
  draw: [
    [0, from({ ...stance, lA: 1.2, rA: 1.1, rE: 1 })],
    [0.35, from({ ...stance, spineY: -1.1, lA: 1.55, lO: 0.35, lE: 0, lW: 1.5, rA: 1.5, rO: 0.6, rE: 1.6, headY: 0.9 })],
    [1, from({ ...stance, spineY: -1.25, lA: 1.57, lO: 0.4, lE: 0, lW: 1.5, rA: 1.5, rO: 1.1, rE: 2.3, headY: 1.05 })],
  ],
  loose: [
    [0, from({ ...stance, spineY: -1.25, lA: 1.57, lO: 0.4, lE: 0, lW: 1.5, rA: 1.3, rO: 1.6, rE: 0.8, headY: 1.05 })],
    [1, from({ ...stance, lA: 0.6, lE: 0.5 })],
  ],
  heave: [
    [0, from(stance)],
    [0.5, from({ y: 0.02, spineX: -0.35, headX: 0.1, rA: 2.9, rO: 0.25, rE: 0.5, rW: 0.9, lA: 2.9, lO: 0.25, lE: 0.5, rLO: 0.3, lLO: 0.3 })],
    [1, from({ y: 0.06, spineX: -0.5, headX: 0.15, rA: 3.05, rO: 0.25, rE: 0.7, rW: 0.8, lA: 3.05, lO: 0.25, lE: 0.7, rLO: 0.3, lLO: 0.3 })],
  ],
  crash: [
    [0, from({ y: -0.45, spineX: 0.95, headX: -0.4, rA: 1, rO: 0.1, rE: 0.1, rW: 1, lA: 1, lO: 0.1, lE: 0.1, rL: 0.7, rK: 1.3, lL: 0.7, lK: 1.3, rLO: 0.35, lLO: 0.35 })],
    [0.6, from({ y: -0.45, spineX: 0.95, headX: -0.4, rA: 0.9, rO: 0.1, rE: 0.2, rW: 1, lA: 0.9, lO: 0.1, lE: 0.2, rL: 0.7, rK: 1.3, lL: 0.7, lK: 1.3, rLO: 0.35, lLO: 0.35 })],
    [1, from({ y: -0.1, spineX: 0.2 })],
  ],
  reel: [
    [0, from({ spineX: -0.5, headX: -0.5, spineY: 0.5, rA: 0.6, rO: 1.2, lA: 0.4, lO: 1.2, rL: -0.4, rK: 0.6, lL: 0.5, lK: 0.2 })],
    [0.35, from({ y: -0.35, spineX: 0.5, headX: 0.5, rA: 0.5, rO: 0.2, rE: 0.2, lA: 0.5, lO: 0.2, rL: 0.3, rK: 1.1, lL: 0.6, lK: 1 })],
    [1, from({ y: -0.3, spineX: 0.45, headX: 0.45, rA: 0.5, rO: 0.2, rE: 0.2, lA: 0.5, lO: 0.2, rL: 0.3, rK: 1, lL: 0.55, lK: 0.9 })],
  ],
};

export const RISE = from({ spineX: 0.12, headX: -0.15, rA: -0.5, rO: 0.7, rE: 0.4, rW: 0.9, lA: -0.5, lO: 0.9, lE: 0.3, lL: 1.35, lK: 1.6, rL: -0.25, rK: 0.35, rF: -0.6, lF: -0.5 });
export const FALL = from({ spineX: 0.2, headX: 0.15, rA: 0.5, rO: 1.25, rE: 0.35, rW: 0.8, lA: 0.6, lO: 1.35, lE: 0.35, lL: 0.7, lK: 0.9, rL: -0.1, rK: 0.7, rF: -0.4, lF: -0.4 });
export const DODGE_POSE = from({ y: -0.32, spineX: 0.65, headX: -0.35, rA: -1.1, rO: 0.45, rE: 0.3, rW: 0.4, lA: -1.1, lO: 0.55, lE: 0.2, lL: 1.1, lK: 1.15, rL: -0.95, rK: 0.35 });
export const GUARD_POSE = pack({ ...stance, spineY: -0.35, rA: 1.35, rO: -0.35, rE: 0.95, rT: 0.7, rW: 0.2, lA: 1.15, lO: -0.1, lE: 1.5, headY: 0.25 }, IDLE);
export const PLUNGE_POSE = from({ spineX: 0.25, headX: 0.35, rA: 1.0, rO: 0.05, rE: 0.5, rW: 2.7, lA: 1.0, lO: 0.05, lE: 0.6, lL: 1.3, lK: 2, rL: 0.3, rK: 1.4, rF: -0.6, lF: -0.6 });
export const LAND_POSE = from({ y: -0.6, spineX: 0.6, headX: -0.3, rA: 0.75, rO: 0.1, rE: 0.2, rW: 1.6, lA: -0.8, lO: 0.9, lE: 0.2, lL: 1.35, lK: 1.7, rL: -0.15, rK: 1.7 });
export const LOTUS_POSE = from({ y: -0.62, rA: 0.35, rO: 0.42, rE: 0.75, rW: 0, lA: 0.35, lO: 0.42, lE: 0.75, rL: 1.45, rLO: 0.85, rK: 2.25, lL: 1.45, lLO: 0.85, lK: 2.25, spineX: 0, headX: 0.12 });
export const FLY_POSE = from({ y: -0.06, turn: -0.75, spineY: 0.35, headY: 0.4, spineX: 0.08, rA: -0.55, rO: 0.2, rE: 0.9, rT: -0.5, lA: -0.55, lO: 0.2, lE: 0.9, lT: 0.5, lL: 0.42, lK: 0.32, lLO: 0.1, rL: -0.42, rK: 0.24, rLO: 0.1 });
export const SINK_POSE = from({ rA: 2.7, rO: 0.7, rE: 0.4, lA: 2.7, lO: 0.7, lE: 0.4, headX: -0.5, rL: 0.4, rK: 0.9, lL: -0.1, lK: 0.7 });

/** One moment of a walk or run. `pace` is 0 for a walk and 1 for a sprint. */
export function gait(out: Float32Array, phase: number, pace: number, armed: boolean) {
  out.set(IDLE);
  const s = Math.sin(phase);
  const c = Math.cos(phase);
  const mix = (a: number, b: number) => a + (b - a) * pace;
  const swing = mix(0.5, 1.02);
  const leg = (k: number, sn: number, cs: number, side: 'r' | 'l') => {
    out[at[`${side}L`]] = sn * swing + mix(0.04, 0.22);
    // The knee folds while the leg comes forward.
    out[at[`${side}K`]] = mix(0.16, 0.32) + Math.max(0, cs) * mix(0.85, 1.65) + k;
    out[at[`${side}F`]] = -Math.max(0, -sn) * mix(0.3, 0.7);
    out[at[`${side}LO`]] = 0.05;
  };
  leg(0, s, c, 'r');
  leg(0, -s, -c, 'l');
  out[at.y] = mix(-0.02, -0.08) + Math.abs(c) * mix(0.035, 0.09);
  out[at.hipY] = -s * mix(0.12, 0.2);
  out[at.spineY] = s * mix(0.2, 0.3);
  out[at.spineX] = mix(0.05, 0.42);
  out[at.headX] = mix(0, -0.28);
  out[at.roll] = c * mix(0.015, 0.03);
  const arm = mix(0.42, 0.25);
  out[at.lA] = s * arm + mix(0, -0.95);
  out[at.lE] = mix(0.35, 0.25);
  out[at.lO] = mix(0.14, 0.38);
  // The sword arm trails so that the blade streams behind.
  out[at.rA] = -s * arm * (armed ? 0.6 : 1) + mix(-0.05, -0.95);
  out[at.rE] = mix(0.35, 0.2);
  out[at.rO] = mix(0.18, 0.42);
  out[at.rW] = armed ? mix(0.55, 1.2) : 0;
}

export function sample(out: Float32Array, clip: Clip, t: number) {
  if (t <= clip[0][0]) return out.set(clip[0][1]);
  for (let i = 1; i < clip.length; i++) {
    if (t > clip[i][0]) continue;
    const [t0, a] = clip[i - 1];
    const [t1, b] = clip[i];
    const k = (t - t0) / (t1 - t0);
    const e = k * k * (3 - 2 * k);
    for (let c = 0; c < COUNT; c++) out[c] = a[c] + (b[c] - a[c]) * e;
    return;
  }
  out.set(clip[clip.length - 1][1]);
}
