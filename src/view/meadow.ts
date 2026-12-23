import * as THREE from 'three';
import { clamp, dist2, fbm, makeRng, smooth } from '../sim/math';
import { CELLS, type Land, WORLD_SIZE } from '../sim/terrain';
import { inkMaterial, shared } from './ink';
import type { Mood } from './mood';

/** Side of the square of grass that travels with the player, in metres. */
const SIDE = 84;
const BLADES = 190000;
const MASK = 448;

/** Where grass may stand, from 0 to 255, on a finer grid than the ground has, and how high the flat rocks are there. */
function maskTextures(land: Land, town: { x: number; z: number }) {
  const { terrain: t, solids, region } = land;
  const data = new Uint8Array(MASK * MASK);
  const tops = new Float32Array(MASK * MASK).fill(-1000);
  const near = solids.filter((s) => s.bottom < 0 || s.bottom === -Infinity);
  for (let j = 0; j < MASK; j++) {
    for (let i = 0; i < MASK; i++) {
      const x = ((i + 0.5) / MASK - 0.5) * WORLD_SIZE;
      const z = ((j + 0.5) / MASK - 0.5) * WORLD_SIZE;
      const y = t.height(x, z);
      const rock = region.mesas.find((m) => m.top > y && m.top < 100 && dist2(x, z, m.x, m.z) < m.r + 1);
      if (rock) {
        tops[j * MASK + i] = rock.top;
        let k = smooth(rock.r * 0.96, rock.r * 0.8, dist2(x, z, rock.x, rock.z)) * (0.3 + 0.7 * smooth(0.36, 0.54, fbm(x / 11, z / 11, 2)));
        for (const s of region.shrines) k *= smooth(4, 7, dist2(x, z, s.x, s.z));
        if (region.arena) k *= smooth(region.arena.r, region.arena.r + 2, dist2(x, z, region.arena.x, region.arena.z));
        data[j * MASK + i] = Math.round(clamp(k, 0, 1) * 200);
        continue;
      }
      if (y < 0.7) continue;
      const [sx, sz] = t.slope(x, z);
      let k = smooth(0.95, 0.6, Math.hypot(sx, sz)) * smooth(0.7, 1.7, y);
      if (!k) continue;
      k *= smooth(1.6, 4.2, land.pathDistance(x, z));
      k *= 0.3 + 0.7 * smooth(0.36, 0.54, fbm(x / 17, z / 17, 2));
      k *= 0.08 + 0.92 * smooth(26, 50, dist2(x, z, town.x, town.z));
      for (const s of region.shrines) k *= smooth(4, 8, dist2(x, z, s.x, s.z));
      k *= smooth(0.05, 0.16, k);
      if (k > 0.02 && near.some((s) => dist2(x, z, s.x, s.z) < s.reach + 1.5 && s.topAt(x, z) !== undefined)) k = 0;
      data[j * MASK + i] = Math.round(clamp(k, 0, 1) * 255);
    }
  }
  const tex = new THREE.DataTexture(data, MASK, MASK, THREE.RedFormat);
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  const high = new THREE.DataTexture(tops, MASK, MASK, THREE.RedFormat, THREE.FloatType);
  high.needsUpdate = true;
  return [tex, high];
}

/** Grass that leans with the gusts and parts around the player. The card places every blade, so moving costs nothing. */
export class Meadow {
  readonly mesh: THREE.Mesh;
  private readonly geometry = new THREE.InstancedBufferGeometry();
  private readonly u;

  /** `ground` holds the colour of each corner of the terrain grid. */
  constructor(land: Land, town: { x: number; z: number }, ground: THREE.BufferAttribute, mood: Mood) {
    const n = CELLS + 1;
    const heights = new THREE.DataTexture(land.terrain.heights, n, n, THREE.RedFormat, THREE.FloatType);
    heights.needsUpdate = true;
    const tint = new Uint8Array(n * n * 4);
    for (let i = 0; i < n * n; i++) {
      // The square root keeps the dark tones apart in eight bits.
      for (let c = 0; c < 3; c++) tint[i * 4 + c] = Math.round(Math.sqrt(clamp(ground.array[i * 3 + c], 0, 1)) * 255);
      tint[i * 4 + 3] = 255;
    }
    const colors = new THREE.DataTexture(tint, n, n);
    colors.minFilter = colors.magFilter = THREE.LinearFilter;
    colors.needsUpdate = true;
    const [mask, tops] = maskTextures(land, town);
    this.u = {
      uHeights: { value: heights }, uTint: { value: colors }, uMask: { value: mask }, uTops: { value: tops }, uCap: { value: new THREE.Color(mood.cap).multiplyScalar(0.7) }, uPlayer: shared.uPlayer,
      uMiddle: { value: new THREE.Vector2() }, uAccent: { value: new THREE.Color(mood.tufts[0]) }, uDry: { value: new THREE.Color(mood.tufts[1]) },
    };

    const g = this.geometry;
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -0.92, 0.3, 0, 0.92, 0.3, 0, -0.74, 0.56, 0, 0.74, 0.56, 0, -0.45, 0.8, 0, 0.45, 0.8, 0, 0, 1, 0], 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(9).fill([0, 1, 0]).flat(), 3));
    g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6, 6, 5, 7, 6, 7, 8]);
    const rng = makeRng(77);
    const seeds = new Float32Array(BLADES * 4);
    for (let i = 0; i < seeds.length; i++) seeds[i] = rng();
    g.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 4));
    g.instanceCount = BLADES;

    const m = inkMaterial({ vertexColors: true, side: THREE.DoubleSide, wash: 0.36, bare: true });
    const base = m.onBeforeCompile;
    m.onBeforeCompile = (s, r) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', /* glsl */ `#include <common>
          attribute vec4 seed;
          uniform highp sampler2D uHeights, uTops; uniform sampler2D uTint, uMask, uNoise; uniform vec3 uPlayer, uAccent, uDry, uCap; uniform vec2 uMiddle;
          /** The same triangles as the ground, so that no blade floats. */
          float groundAt(vec2 p) {
            float rock = texelFetch(uTops, ivec2(clamp((p / ${WORLD_SIZE.toFixed(1)} + 0.5) * ${MASK.toFixed(1)}, 0.0, ${(MASK - 1).toFixed(1)})), 0).r;
            if (rock > -900.0) return rock;
            vec2 g = clamp((p / ${WORLD_SIZE.toFixed(1)} + 0.5) * ${CELLS.toFixed(1)}, 0.0, ${(CELLS - 0.01).toFixed(2)});
            ivec2 i = ivec2(g); vec2 f = g - vec2(i);
            float b = texelFetch(uHeights, i + ivec2(1, 0), 0).r, c = texelFetch(uHeights, i + ivec2(0, 1), 0).r;
            float a = texelFetch(uHeights, i, 0).r, d = texelFetch(uHeights, i + ivec2(1, 1), 0).r;
            return f.x + f.y <= 1.0 ? a + (b - a) * f.x + (c - a) * f.y : d + (c - d) * (1.0 - f.x) + (b - d) * (1.0 - f.y);
          }`)
        .replace('#include <color_vertex>', /* glsl */ `
          vec2 root = uMiddle + mod(seed.xy * ${SIDE.toFixed(1)} - uMiddle, ${SIDE.toFixed(1)}) - ${(SIDE / 2).toFixed(1)};
          float out_ = distance(root, uMiddle) / ${(SIDE / 2).toFixed(1)};
          float here = texture2D(uMask, root / ${WORLD_SIZE.toFixed(1)} + 0.5).r * (1.0 - smoothstep(0.62, 1.0, out_));
          float grow = smoothstep(0.0, 0.25, here - seed.z * 0.9);
          vec3 blade = vec3(0.0, -500.0, 0.0);
          vColor = vec4(1.0);
          if (grow > 0.0) {
            float v = position.y;
            float clump = texture2D(uNoise, root * 0.045).g;
            float tall = (0.16 + 0.34 * seed.w * seed.w + 0.42 * smoothstep(0.42, 0.75, clump)) * (0.35 + 0.65 * grow) * (0.45 + 0.55 * here);
            float eye = distance(vec3(root.x, uPlayer.y, root.y), cameraPosition);
            // Blades get broader as they get far, or they would flicker.
            float wide = (0.009 + 0.007 * fract(seed.w * 7.3)) * (1.0 + eye * 0.055);
            float turn = seed.z * 40.0 + seed.w * 6.28;
            vec2 face = vec2(cos(turn), sin(turn));
            // Gusts are seen running over the field.
            float gust = texture2D(uNoise, root * 0.011 - uTime * vec2(0.045, 0.027)).r;
            float flick = sin(uTime * 3.1 + seed.z * 30.0 + root.x * 0.7) * 0.06;
            vec2 lean = vec2(0.86, 0.5) * (smoothstep(0.4, 0.85, gust) * 0.95 + flick) + face.yx * (seed.w - 0.4) * 0.45;
            vec2 off = root - uPlayer.xz;
            float at = groundAt(root);
            float press = smoothstep(1.15, 0.15, length(off)) * step(abs(at - uPlayer.y), 1.0);
            lean += off / max(length(off), 0.05) * press * 1.5;
            float bow = min(length(lean), 1.5);
            blade = vec3(root.x, at - 0.03, root.y);
            blade.xz += face * position.x * wide + lean * tall * v * v * 0.8;
            blade.y += tall * (v - 0.34 * bow * v * v) * (1.0 - press * 0.45);
            vec3 soil = texture2D(uTint, (root / ${WORLD_SIZE.toFixed(1)} + 0.5) * ${(CELLS / (CELLS + 1)).toFixed(6)} + ${(0.5 / (CELLS + 1)).toFixed(6)}).rgb;
            soil *= soil;
            if (texelFetch(uTops, ivec2((root / ${WORLD_SIZE.toFixed(1)} + 0.5) * ${MASK.toFixed(1)}), 0).r > -900.0) soil = uCap;
            float kind = fract(seed.w * 13.7 + seed.z * 3.1);
            vec3 tip = soil * (1.12 + 0.5 * smoothstep(0.4, 0.85, gust));
            tip = mix(tip, kind < 0.16 ? uAccent * 0.62 : uDry * 1.05, kind < 0.16 ? 0.75 : kind > 0.84 ? 0.4 : 0.0);
            vColor.rgb = mix(soil * 0.62, tip, smoothstep(0.0, 0.85, v));
            // Far away the field melts into the wash of the ground.
            vColor.rgb = mix(vColor.rgb, soil, smoothstep(0.5, 0.95, out_) * 0.8);
          }`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
        .replace('#include <begin_vertex>', 'vec3 transformed = blade;');
      base.call(m, s, r);
      // Both faces of a blade take the light of the ground under it.
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
    };
    m.customProgramCacheKey = () => 'meadow';
    this.mesh = new THREE.Mesh(g, m);
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
  }

  /** `effort` from 0 to 1 thins the field on a card that cannot keep up. */
  update(eye: THREE.Vector3, effort: number) {
    const p = shared.uPlayer.value;
    const dx = p.x - eye.x;
    const dz = p.z - eye.z;
    const d = Math.hypot(dx, dz) || 1;
    this.u.uMiddle.value.set(p.x + (dx / d) * SIDE * 0.22, p.z + (dz / d) * SIDE * 0.22);
    this.geometry.instanceCount = Math.round(BLADES * effort);
  }

  dispose() {
    for (const k of ['uHeights', 'uTint', 'uMask', 'uTops'] as const) this.u[k].value.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}
