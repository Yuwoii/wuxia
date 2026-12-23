import type { Vec } from './loft';

export const BONES = [
  'root', 'hips', 'spine', 'head',
  'armR', 'foreR', 'handR', 'armL', 'foreL', 'handL',
  'thighR', 'shinR', 'footR', 'thighL', 'shinL', 'footL',
  // Cloth and hair, moved by the wind and not by poses.
  'hair0', 'hair1', 'hair2', 'sash0', 'sash1', 'sash2', 'sleeveR', 'sleeveL',
  'frontR0', 'frontR1', 'sideR0', 'sideR1', 'backR0', 'backR1', 'backL0', 'backL1', 'sideL0', 'sideL1', 'frontL0', 'frontL1',
  // What the hands hold, which can be put down.
  'heldR', 'heldL',
  // The nock of a bow string, and the arrow on it.
  'nock', 'arrow',
] as const;
export type Bone = (typeof BONES)[number];
export const ID = Object.fromEntries(BONES.map((b, i) => [b, i])) as Record<Bone, number>;

export const WAIST = 1.0;
/** Skirt panels by the angle at which they hang: 0 is the front and positive is the left. */
export const PANELS = [
  { name: 'frontR', angle: -0.42 }, { name: 'sideR', angle: -1.5 }, { name: 'backR', angle: -2.62 },
  { name: 'backL', angle: 2.62 }, { name: 'sideL', angle: 1.5 }, { name: 'frontL', angle: 0.42 },
] as const;
const panel = (angle: number, r: number, y: number): Vec => [Math.sin(angle) * r, y, Math.cos(angle) * r * 0.8];

export const PARENT: Record<Bone, Bone | null> = {
  root: null, hips: 'root', spine: 'hips', head: 'spine',
  armR: 'spine', foreR: 'armR', handR: 'foreR', armL: 'spine', foreL: 'armL', handL: 'foreL',
  thighR: 'hips', shinR: 'thighR', footR: 'shinR', thighL: 'hips', shinL: 'thighL', footL: 'shinL',
  hair0: 'head', hair1: 'hair0', hair2: 'hair1', sash0: 'hips', sash1: 'sash0', sash2: 'sash1',
  sleeveR: 'foreR', sleeveL: 'foreL',
  frontR0: 'hips', frontR1: 'frontR0', sideR0: 'hips', sideR1: 'sideR0', backR0: 'hips', backR1: 'backR0',
  backL0: 'hips', backL1: 'backL0', sideL0: 'hips', sideL1: 'sideL0', frontL0: 'hips', frontL1: 'frontL0',
  heldR: 'handR', heldL: 'handL',
  nock: 'heldL', arrow: 'nock',
};

/** Rest positions in the model. The figure faces +z, so the right side is -x. */
export const REST = {
  root: [0, 0, 0], hips: [0, 0.98, 0], spine: [0, 1.06, 0], head: [0, 1.53, 0.005],
  armR: [-0.175, 1.42, 0], foreR: [-0.185, 1.14, 0], handR: [-0.185, 0.87, 0],
  armL: [0.175, 1.42, 0], foreL: [0.185, 1.14, 0], handL: [0.185, 0.87, 0],
  thighR: [-0.09, 0.95, 0], shinR: [-0.09, 0.51, 0], footR: [-0.09, 0.075, 0],
  thighL: [0.09, 0.95, 0], shinL: [0.09, 0.51, 0], footL: [0.09, 0.075, 0],
  hair0: [0, 1.74, -0.115], hair1: [0, 1.54, -0.14], hair2: [0, 1.34, -0.15],
  sash0: [0.05, 1.0, -0.15], sash1: [0.06, 0.78, -0.2], sash2: [0.07, 0.56, -0.24],
  sleeveR: [-0.185, 0.93, -0.04], sleeveL: [0.185, 0.93, -0.04],
  heldR: [-0.185, 0.87, 0], heldL: [0.185, 0.87, 0],
  nock: [0.185, 1.02, 0], arrow: [0.185, 1.02, 0],
} as Record<Bone, Vec>;
for (const p of PANELS) {
  REST[`${p.name}0`] = panel(p.angle, 0.15, WAIST - 0.02);
  REST[`${p.name}1`] = panel(p.angle, 0.225, WAIST - 0.36);
}
/** The hem, which has no bone of its own. */
export const hemRest = (angle: number): Vec => panel(angle, 0.29, WAIST - 0.74);

export const LENGTH = { upper: 0.28, fore: 0.27, thigh: 0.44, shin: 0.435 };
