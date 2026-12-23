import * as THREE from 'three';
import type { Region } from '../sim/level';

/** The time of day and the colours of the ground, for each region. */
export interface Mood {
  mist: string;
  /** Thickness of the mist near the ground and high above it. */
  haze: [number, number];
  /** Colour overhead, of the clouds and of the sun, as the shader wants them. */
  skyTop: [number, number, number];
  cloud: [number, number, number];
  sunInk: [number, number, number];
  /** Light around the sun. Without it, a warm share of the sun's own colour. */
  sunGlow?: [number, number, number];
  sunAt: [number, number, number];
  sunSize: number;
  sunLight: string;
  sunPower: number;
  /** Where the shadows come from. */
  sunFrom: [number, number, number];
  skyLight: string;
  groundLight: string;
  skyPower: number;
  grass: string;
  moss: string;
  dry: string;
  rock: string;
  earth: string;
  sand: string;
  cap: string;
  tufts: [string, string];
  needles: string;
  /** Deep, middle and pale touches of the blossom or the leaves. */
  blossom: [string, string, string];
  shallow: [number, number, number];
  deep: [number, number, number];
  /** Tone of the sheet's margin. */
  margin: [number, number, number];
  /** Lamps are lit. */
  dusk: boolean;
  /** Fine picture only: thickness of the drifting mist, strength of the sun's shafts, and how bright a thing must be to glow,
   *  and how much lamplight glows though it is not that bright. */
  air: [number, number, number, number];
}

export const MOODS: Record<Region['id'], Mood> = {
  valley: {
    mist: '#e3dfd2', haze: [0.0052, 0.0036], skyTop: [0.7, 0.665, 0.585], cloud: [0.52, 0.525, 0.53], sunInk: [0.62, 0.075, 0.035],
    sunAt: [-0.52, 0.36, -0.78], sunSize: 0.064, sunLight: '#fff1d8', sunPower: 2.3, sunFrom: [-70, 88, 26], skyLight: '#f2ecdf', groundLight: '#8d8f8a', skyPower: 1.55,
    grass: '#97a183', moss: '#6f8068', dry: '#c3b88f', rock: '#8d8a82', earth: '#cbbf9f', sand: '#cdc1a0', cap: '#c9d6b6', tufts: ['#76856a', '#b5a873'], needles: '#46574a',
    blossom: ['#c4452f', '#e0988c', '#efc3b8'], shallow: [0.53, 0.58, 0.52], deep: [0.24, 0.31, 0.33], margin: [1, 1, 1], dusk: false, air: [1, 0.55, 1.15, 0],
  },
  farbank: {
    mist: '#b8a294', haze: [0.0058, 0.0044], skyTop: [0.13, 0.17, 0.25], cloud: [0.42, 0.3, 0.27], sunInk: [0.85, 0.22, 0.05],
    sunAt: [0.95, 0.075, -0.2], sunSize: 0.085, sunLight: '#ffb98a', sunPower: 1.15, sunFrom: [92, 62, -42], skyLight: '#b4b0c6', groundLight: '#6d5a52', skyPower: 1.2,
    grass: '#a39463', moss: '#7d7a55', dry: '#c99a58', rock: '#8a807a', earth: '#b8a383', sand: '#b3a48c', cap: '#d8bd86', tufts: ['#9a8450', '#c78f4a'], needles: '#4b5247',
    blossom: ['#a32a18', '#d1542a', '#e5933f'], shallow: [0.36, 0.33, 0.33], deep: [0.075, 0.1, 0.145], margin: [0.42, 0.36, 0.35], dusk: true, air: [0.8, 0.9, 0.92, 1],
  },
  inkstone: {
    mist: '#53678c', haze: [0.0032, 0.0023], skyTop: [0.03, 0.045, 0.1], cloud: [0.14, 0.18, 0.27], sunInk: [0.93, 0.92, 0.84], sunGlow: [0.16, 0.2, 0.28],
    sunAt: [-0.5, 0.42, -0.76], sunSize: 0.07, sunLight: '#c6d8ff', sunPower: 2.1, sunFrom: [-66, 80, -56], skyLight: '#9db2d8', groundLight: '#3f4c6c', skyPower: 1.3,
    grass: '#d3dbe6', moss: '#bccadb', dry: '#e4e8ec', rock: '#5d6470', earth: '#a3adbd', sand: '#7f8a9c', cap: '#dde4ee', tufts: ['#77787a', '#a3947a'], needles: '#2f4146',
    blossom: ['#a3161c', '#cf3436', '#e8787a'], shallow: [0.05, 0.055, 0.075], deep: [0.006, 0.007, 0.012], margin: [0.3, 0.34, 0.44], dusk: true, air: [0.75, 0.45, 0.95, 1],
  },
};

/** The same place by night: the lake's sky and moon over it, and little light. The lake itself, which is always dark, loses most of its moon. */
export function nightOf(m: Mood): Mood {
  const { mist, haze, skyTop, cloud, sunInk, sunGlow, sunAt, sunSize, sunLight, sunPower, sunFrom, skyLight, groundLight, skyPower, shallow, deep, margin, air } = MOODS.inkstone;
  const dim = m === MOODS.inkstone ? 0.45 : 0.62;
  return { ...m, mist: m === MOODS.inkstone ? '#33415f' : mist, haze: [haze[0] * 2.2, haze[1] * 1.6], skyTop, cloud, sunInk, sunGlow, sunAt, sunSize, sunLight, sunPower: sunPower * dim, sunFrom, skyLight, groundLight, skyPower: skyPower * dim, shallow, deep, margin, air };
}

const vec = () => ({ value: new THREE.Vector3() });
/** What the sky and the water take from the mood. */
export const moodUniforms = {
  uSkyTop: vec(), uCloud: vec(), uSunInk: vec(), uSunGlow: vec(), uSunAt: vec(), uSunSize: { value: 0.064 }, uShallow: vec(), uDeep: vec(),
  /** 0..1, how much of the sky is painted. The rest is bare paper. */
  uPainted: { value: 1 },
  uThick: { value: 1 }, uShafts: { value: 1 }, uCut: { value: 1 }, uLamps: { value: 0 },
};

export function setMood(m: Mood, mist: THREE.Color) {
  mist.set(m.mist);
  moodUniforms.uSkyTop.value.set(...m.skyTop);
  moodUniforms.uCloud.value.set(...m.cloud);
  moodUniforms.uSunInk.value.set(...m.sunInk);
  moodUniforms.uSunGlow.value.set(...(m.sunGlow ?? ([m.sunInk[0] * 0.226, m.sunInk[1] * 0.667, m.sunInk[2] * 0.286] as const)));
  moodUniforms.uSunAt.value.set(...m.sunAt).normalize();
  moodUniforms.uSunSize.value = m.sunSize;
  [moodUniforms.uThick.value, moodUniforms.uShafts.value, moodUniforms.uCut.value, moodUniforms.uLamps.value] = m.air;
  moodUniforms.uShallow.value.set(...m.shallow);
  moodUniforms.uDeep.value.set(...m.deep);
}
