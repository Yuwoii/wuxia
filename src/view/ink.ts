import * as THREE from 'three';
import { makeRng } from '../sim/math';
import { Air } from './air';

/** The painted look: shared colours, the washed material and the line pass. */

export const PAPER = new THREE.Color('#efe7d6');
export const MIST = new THREE.Color('#e3dfd2');
export const INK = new THREE.Color('#1c1b20');
export const VERMILION = new THREE.Color('#c9341f');
export const GOLD = new THREE.Color('#d9a441');

function tilingNoise(size: number, cells: number, octaves: number, seed: number) {
  const out = new Float32Array(size * size);
  let amp = 1;
  let total = 0;
  for (let o = 0; o < octaves; o++) {
    const n = cells << o;
    const rng = makeRng(seed + o * 101);
    const grid = Float32Array.from({ length: n * n }, () => rng());
    for (let y = 0; y < size; y++) {
      const gy = (y / size) * n;
      const y0 = Math.floor(gy);
      const fy = gy - y0;
      const v = fy * fy * (3 - 2 * fy);
      for (let x = 0; x < size; x++) {
        const gx = (x / size) * n;
        const x0 = Math.floor(gx);
        const fx = gx - x0;
        const u = fx * fx * (3 - 2 * fx);
        const a = grid[(y0 % n) * n + (x0 % n)];
        const b = grid[(y0 % n) * n + ((x0 + 1) % n)];
        const c = grid[((y0 + 1) % n) * n + (x0 % n)];
        const d = grid[((y0 + 1) % n) * n + ((x0 + 1) % n)];
        out[y * size + x] += amp * (a + (b - a) * u + (c + (d - c) * u - a - (b - a) * u) * v);
      }
    }
    total += amp;
    amp *= 0.55;
  }
  return out.map((v) => v / total);
}

function makeNoiseTexture() {
  const size = 256;
  const channels = [tilingNoise(size, 4, 5, 1), tilingNoise(size, 8, 5, 2), tilingNoise(size, 32, 3, 3), tilingNoise(size, 6, 2, 4)];
  const data = new Uint8Array(size * size * 4);
  channels.forEach((c, k) => c.forEach((v, i) => (data[i * 4 + k] = Math.max(0, Math.min(255, (v - 0.5) * 380 + 128)))));
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export const noiseTexture = makeNoiseTexture();

/** Uniforms every painted surface shares. */
export const shared = {
  uTime: { value: 0 },
  uNoise: { value: noiseTexture },
  uMist: { value: MIST.clone() },
  uHaze: { value: 0.0052 },
  uStorm: { value: 0 },
  /** 0..1, how hard it rains. */
  uRain: { value: 0 },
  /** The painting is erased beyond this distance from the peak while the boss fight lasts. */
  uPlayer: { value: new THREE.Vector3() },
};

export const MIST_GLSL = /* glsl */ `
  uniform vec3 uMist;
  uniform float uHaze;
  uniform float uStorm;
  vec3 mistOver(vec3 color, vec3 world, vec3 eye) {
    float d = distance(world, eye);
    float low = exp(-max(world.y - 2.0, 0.0) * 0.055);
    float amount = 1.0 - exp(-pow(d * uHaze * (0.75 + low * 0.9), 1.35));
    vec3 mist = mix(uMist, uMist * vec3(0.42, 0.44, 0.5), uStorm);
    return mix(color, mist, clamp(amount, 0.0, 0.97));
  }
`;

const gradient = (() => {
  const t = new THREE.DataTexture(new Uint8Array([118, 118, 190, 255]), 4, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

export interface InkOptions {
  color?: THREE.ColorRepresentation;
  vertexColors?: boolean;
  /** Metres of sway at the top of the mesh. */
  wind?: number;
  side?: THREE.Side;
  /** Vertical brush strokes on rock faces, 0..1. */
  strokes?: number;
  /** How uneven the wash is. */
  wash?: number;
  /** Little upright touches of the brush on level ground, for grass seen from afar. */
  dabs?: boolean;
  /** Snow lies on whatever faces up. */
  snow?: boolean;
  emissive?: THREE.ColorRepresentation;
  /** Too thin for a brush line round it, such as grass. */
  bare?: boolean;
  /** Opens where it would hide the player from the camera. */
  parts?: boolean;
}

export function inkMaterial(o: InkOptions = {}) {
  const m = new THREE.MeshToonMaterial({
    color: o.color ?? '#ffffff', vertexColors: o.vertexColors ?? false, gradientMap: gradient, side: o.side ?? THREE.FrontSide,
    emissive: o.emissive ?? '#000000',
  });
  m.fog = false;
  const wind = o.wind ?? 0;
  const strokes = o.strokes ?? 0;
  const wash = o.wash ?? 0.32;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorld;\nvarying vec3 vWorldNormal;\nuniform float uTime;`)
      .replace('#include <project_vertex>', /* glsl */ `
        vec4 worldAt = vec4(transformed, 1.0);
        vec3 worldN = objectNormal;
        #ifdef USE_INSTANCING
          worldAt = instanceMatrix * worldAt;
          worldN = mat3(instanceMatrix) * worldN;
        #endif
        worldAt = modelMatrix * worldAt;
        ${wind ? `{
          float bend = max(position.y, 0.0);
          bend = bend * bend * ${(wind / 100).toFixed(5)};
          float gust = sin(uTime * 1.1 + worldAt.x * 0.09 + worldAt.z * 0.07) + 0.5 * sin(uTime * 2.7 + worldAt.x * 0.31);
          worldAt.x += gust * bend;
          worldAt.z += gust * bend * 0.6;
        }` : ''}
        vWorld = worldAt.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * worldN);
        vec4 mvPosition = viewMatrix * worldAt;
        gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorld;\nvarying vec3 vWorldNormal;\nuniform sampler2D uNoise;\nuniform vec3 uPlayer;\n${MIST_GLSL}`)
      .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
        ${o.parts ? `{
          vec3 chest = uPlayer + vec3(0.0, 1.0, 0.0) - cameraPosition, off = vWorld - cameraPosition;
          float far = length(chest), along = dot(off, chest) / far;
          float torn = texture2D(uNoise, vWorld.xy * 0.9 + vWorld.z * 0.7).g - 0.5;
          // A cone from the eye to the player, and a little room right in front of the eye.
          float aside = length(off - chest / far * along) / max(along, 0.01) * far;
          if (far < 40.0 && ((along < far - 0.8 && aside < 1.4 + torn * 0.12) || length(off) < 1.5 + torn * 0.12)) discard;
        }` : ''}
        ${o.snow ? `{
          float drift = texture2D(uNoise, vWorld.xz * 0.11 + vWorld.y * 0.05).g - 0.5;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.78, 0.88), smoothstep(0.42, 0.62, normalize(vWorldNormal).y + drift * 0.5));
        }` : ''}`)
      .replace('#include <opaque_fragment>', /* glsl */ `
        vec3 n = normalize(vWorldNormal);
        float flatness = clamp(n.y, 0.0, 1.0);
        vec2 wallUv = vec2(vWorld.x * abs(n.z) + vWorld.z * abs(n.x), vWorld.y);
        float pool = mix(texture2D(uNoise, wallUv * 0.045).r, texture2D(uNoise, vWorld.xz * 0.045).r, step(0.6, flatness));
        float fine = mix(texture2D(uNoise, wallUv * 0.21).g, texture2D(uNoise, vWorld.xz * 0.19).g, step(0.6, flatness));
        outgoingLight *= 1.0 + (pool - 0.5) * ${wash.toFixed(3)} * 1.5 + (fine - 0.5) * ${wash.toFixed(3)};
        ${strokes ? `{
          // Short slanting cuts of a dry brush.
          vec2 slant = vec2(wallUv.x + wallUv.y * 0.22, wallUv.y);
          float run = texture2D(uNoise, slant * vec2(0.34, 0.045)).b;
          float run2 = texture2D(uNoise, slant * vec2(0.11, 0.024) + 0.4).g;
          float gap = smoothstep(0.38, 0.6, texture2D(uNoise, wallUv * 0.06).a);
          float cun = smoothstep(0.55, 0.85, run) * gap * 0.9 + smoothstep(0.52, 0.8, run2) * 0.4;
          outgoingLight *= 1.0 - cun * ${strokes.toFixed(2)} * (1.0 - smoothstep(0.45, 0.8, flatness));
        }` : ''}
        ${o.dabs ? `{
          float near = distance(vWorld, cameraPosition);
          float grassy = smoothstep(0.02, 0.1, diffuseColor.g - diffuseColor.r + 0.055) * smoothstep(0.75, 0.9, flatness);
          float clump = smoothstep(0.42, 0.6, texture2D(uNoise, vWorld.xz * 0.028 + 0.2).g);
          float dab = smoothstep(0.66, 0.84, texture2D(uNoise, vWorld.xz * vec2(0.42, 0.13)).b);
          outgoingLight *= 1.0 - dab * clump * grassy * 0.42 * smoothstep(75.0, 25.0, near);
        }` : ''}
        outgoingLight = mistOver(outgoingLight, vWorld, cameraPosition);
        #include <opaque_fragment>
        ${o.bare ? 'gl_FragColor.a = 0.0; // The line pass reads this.' : ''}`);
  };
  m.customProgramCacheKey = () => `ink${wind}|${strokes}|${wash}|${o.dabs ?? false}|${o.snow ?? false}|${o.bare ?? false}|${o.parts ?? false}`;
  return m;
}

/**
 * Light and smoke laid over the scene must leave its alpha alone, because the line pass reads there where grass is.
 * Otherwise every blade under a pool of lamplight gets a black root.
 */
export function keepMask(root: THREE.Object3D) {
  root.traverse((o) => {
    for (const m of [(o as THREE.Mesh).material ?? []].flat()) {
      if (!m.transparent || m.depthWrite || (m.blending !== THREE.AdditiveBlending && m.blending !== THREE.NormalBlending)) continue;
      m.blendSrc = THREE.SrcAlphaFactor;
      m.blendDst = m.blending === THREE.AdditiveBlending ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor;
      m.blendSrcAlpha = THREE.ZeroFactor;
      m.blendDstAlpha = THREE.OneFactor;
      m.blending = THREE.CustomBlending;
    }
  });
}

const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

/** Draws the scene to a buffer, then adds brush lines and paper. With samples it also adds mist, glow and smooth edges. */
export class InkPass {
  private readonly target: THREE.WebGLRenderTarget;
  private readonly sheet: THREE.Mesh;
  private readonly screen = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly air: Air | null;
  private readonly smooth: { target: THREE.WebGLRenderTarget; mat: THREE.ShaderMaterial } | null = null;
  readonly uniforms;

  constructor(private readonly renderer: THREE.WebGLRenderer, samples: number) {
    const fine = samples > 0;
    this.target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples });
    this.target.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.air = fine ? new Air(this.target, shared) : null;
    this.uniforms = {
      tColor: { value: this.target.texture },
      tDepth: { value: this.target.depthTexture },
      tVeil: { value: this.air?.veil.texture ?? null },
      tGlow: { value: this.air?.glow.texture ?? null },
      uNoise: shared.uNoise,
      uTime: shared.uTime,
      uSize: { value: new THREE.Vector2(4, 4) },
      uNear: { value: 0.1 },
      uFar: { value: 1000 },
      uLine: { value: 1 },
      /** 0..1 red at the frame when hurt. */
      uHurt: { value: 0 },
      /** 1 is an empty sheet, 0 is the full picture. */
      uBlank: { value: 1 },
      uFlash: { value: 0 },
      /** Tone of the margin, which is dimmer in the evening. */
      uMargin: { value: new THREE.Color(1, 1, 1) },
      uGlow: { value: 1.5 },
      /** Slowed time drains every colour but red. */
      uSlow: { value: 0 },
      /** The night that the great art brings. */
      uDark: { value: 0 },
      /** From 1 to 0 after a finishing cut, which splits the picture itself. */
      uSlash: { value: 0 },
    };
    this.sheet = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: this.uniforms, vertexShader: quadVertex, depthTest: false, depthWrite: false, defines: fine ? { FINE: 1 } : {},
        fragmentShader: `varying vec2 vUv; vec2 cutUv;
` + /* glsl */ `
          uniform sampler2D tColor, tDepth, uNoise, tVeil, tGlow;
          uniform vec2 uSize;
          uniform float uNear, uFar, uLine, uTime, uHurt, uBlank, uFlash, uGlow, uSlow, uDark, uSlash;
          uniform vec3 uMargin;
          float depthAt(vec2 uv) {
            float z = texture2D(tDepth, uv).x * 2.0 - 1.0;
            return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear));
          }
          #ifdef FINE
          /** Ink pools where two surfaces meet: where both neighbours lie nearer than the point between them. */
          float pooling(vec2 uv, float c, float tilt) {
            float sum = 0.0;
            float reach = clamp(0.42 * uSize.y / c, 3.0, 60.0);
            for (int i = 0; i < 8; i++) {
              float a = (float(i) + tilt) * 0.3927;
              float r = reach * (0.15 + 0.85 * fract(tilt * 7.3 + float(i) * 0.618));
              vec2 o = vec2(cos(a), sin(a)) * r / uSize;
              // A thing far in front of the point is not a corner.
              vec2 rise = c - vec2(depthAt(uv + o), depthAt(uv - o));
              sum += smoothstep(0.006, 0.09, min(rise.x, rise.y)) * (1.0 - smoothstep(0.3, 0.75, max(rise.x, rise.y)));
            }
            return sum / 8.0;
          }
          /** The mist is small, so take only the parts of it that lie at the same depth. */
          vec4 veilAt(vec2 uv, float c) {
            vec2 px = 4.0 / uSize;
            vec4 sum = vec4(0.0); float total = 0.0;
            for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
              vec2 at = uv + vec2(x, y) * px;
              float w = 1.0 / (0.02 + abs(depthAt(at) - c) / c);
              sum += texture2D(tVeil, at) * w; total += w;
            }
            return sum / total;
          }
          #endif
          void main() {
            // A finishing cut runs across the sheet, and the two halves slip along it.
            vec2 blade = normalize(vec2(1.0, 0.42));
            float off = dot(vUv - vec2(0.5, 0.5), vec2(-blade.y, blade.x) * vec2(1.0, uSize.y / uSize.x));
            float slip = uSlash * uSlash;
            cutUv = vUv + blade * sign(off) * slip * 0.022;
            float gap = uSlash > 0.0 ? smoothstep(1.0, 0.55, abs(off) / (0.0005 + slip * 0.011 * (0.55 + 0.9 * texture2D(uNoise, vUv * vec2(3.0, 0.4)).g))) : 0.0;
            vec2 px = 1.0 / uSize;
            float aspect = uSize.x / uSize.y;
            vec2 sheet = vec2(cutUv.x * aspect, cutUv.y);
            // A brush is never quite straight.
            vec2 wobble = (texture2D(uNoise, sheet * 2.3).rg - 0.5) * 2.4 * uLine;
            vec2 at = cutUv + wobble * px;
            float w = uLine * (0.75 + texture2D(uNoise, sheet * 1.1).a * 1.1);
            float c = depthAt(at);
            float l = depthAt(at + vec2(-px.x, 0.0) * w), r = depthAt(at + vec2(px.x, 0.0) * w);
            float u = depthAt(at + vec2(0.0, px.y) * w), d = depthAt(at + vec2(0.0, -px.y) * w);
            // The second difference ignores surfaces that merely slope away.
            float bend = (abs(l + r - 2.0 * c) + abs(u + d - 2.0 * c)) / c;
            float edge = smoothstep(0.018, 0.085, bend) * exp(-c * 0.0085);
            edge *= step(c, uFar * 0.9);
            vec4 painted = texture2D(tColor, cutUv);
            vec3 color = painted.rgb;
            float dry = smoothstep(0.2, 0.42, texture2D(uNoise, sheet * 3.7).g);
            #ifdef FINE
              float here = depthAt(cutUv);
              // Grass has no alpha, and asks for no lines.
              vec2 o = px * w;
              float firm = min(min(painted.a, texture2D(tColor, at).a), min(min(texture2D(tColor, at + vec2(o.x, 0.0)).a, texture2D(tColor, at - vec2(o.x, 0.0)).a), min(texture2D(tColor, at + vec2(0.0, o.y)).a, texture2D(tColor, at - vec2(0.0, o.y)).a)));
              edge *= smoothstep(0.7, 1.0, firm);
              float pool = pooling(cutUv, here, fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))))) * (0.25 + 0.75 * painted.a) * exp(-here * 0.014) * step(here, uFar * 0.9);
              color *= mix(vec3(1.0), vec3(0.3, 0.32, 0.38), clamp(pool * (0.9 + 0.4 * dry), 0.0, 0.7));
            #endif
            color = mix(color, vec3(0.012, 0.011, 0.016), edge * (0.55 + 0.4 * dry));
            #ifdef FINE
              vec4 veil = veilAt(cutUv, here);
              color = color * veil.a + veil.rgb;
              color += texture2D(tGlow, cutUv).rgb * uGlow;
            #endif
            // Paper grain, and a sheet that is lighter towards its margin.
            float grain = texture2D(uNoise, sheet * 5.0).b - 0.5;
            float fibre = texture2D(uNoise, sheet * vec2(1.3, 9.0)).g - 0.5;
            color *= 1.0 + grain * 0.10 + fibre * 0.05;
            vec2 m = abs(cutUv - 0.5) * 2.0;
            float margin = pow(max(m.x, m.y), 5.0) * 0.6 + pow(length(m) * 0.72, 5.0) * 0.6;
            float torn = texture2D(uNoise, sheet * 0.9).r;
            vec3 paper = vec3(0.855, 0.79, 0.665) * (1.0 + grain * 0.08);
            #ifdef FINE
              // Deeper darks and purer colours, and a narrower margin.
              float lum = dot(color, vec3(0.3, 0.59, 0.11));
              color = mix(vec3(lum), color, 1.14);
              color = max(color, 0.0) * mix(0.86, 1.04, smoothstep(0.02, 0.45, lum));
              margin *= 0.62;
            #endif
            color = mix(color, paper * uMargin, clamp(margin * (0.25 + torn * 0.55), 0.0, 0.62));
            color = mix(color, vec3(0.58, 0.035, 0.012), clamp(uHurt * margin * 1.5, 0.0, 0.8));
            float gray = dot(color, vec3(0.3, 0.59, 0.11));
            float red = smoothstep(0.05, 0.2, color.r - max(color.g, color.b) * 1.5);
            color = mix(color, mix(vec3(gray) * vec3(0.94, 0.97, 1.04), color * 1.25, red), uSlow);
            color *= 1.0 - uSlow * 0.5 * smoothstep(0.35, 0.95, length((vUv - 0.5) * vec2(1.25, 1.1)) + (torn - 0.5) * 0.3);
            // In the dark only what shines by itself keeps its light.
            float lit = smoothstep(0.42, 0.8, color.r) * smoothstep(0.0, 0.22, color.r - color.b);
            color = mix(color, mix(color * vec3(0.16, 0.19, 0.3), color * 1.15, lit), uDark);
            color = mix(color, vec3(0.008, 0.008, 0.012), gap);
            color = mix(color, vec3(1.0, 0.98, 0.92), uFlash);
            float soak = texture2D(uNoise, sheet * 0.55).r * 0.75 + texture2D(uNoise, sheet * 2.1).g * 0.25;
            float bare = smoothstep(soak - 0.06, soak + 0.06, uBlank * 1.3 - 0.12);
            color = mix(color, paper, bare);
            gl_FragColor = vec4(color, 1.0);
            #ifdef FINE
              gl_FragColor.rgb = pow(clamp(gl_FragColor.rgb, 0.0, 1.0), vec3(1.0 / 2.2));
            #else
              #include <colorspace_fragment>
            #endif
          }`,
      }),
    );
    this.sheet.frustumCulled = false;
    this.screen.add(this.sheet);
    if (fine) {
      const target = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
      const mat = new THREE.ShaderMaterial({
        uniforms: { tDone: { value: target.texture }, uSize: this.uniforms.uSize }, vertexShader: quadVertex, depthTest: false, depthWrite: false,
        // Smooths along edges of brightness (after FXAA by Timothy Lottes), so that the brush lines have no steps.
        fragmentShader: /* glsl */ `
          varying vec2 vUv; uniform sampler2D tDone; uniform vec2 uSize;
          float light(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
          void main() {
            vec2 px = 1.0 / uSize;
            vec3 m = texture2D(tDone, vUv).rgb;
            float nw = light(texture2D(tDone, vUv + vec2(-1.0, 1.0) * px * 0.5).rgb), ne = light(texture2D(tDone, vUv + px * 0.5).rgb);
            float sw = light(texture2D(tDone, vUv - px * 0.5).rgb), se = light(texture2D(tDone, vUv + vec2(1.0, -1.0) * px * 0.5).rgb);
            float c = light(m), lo = min(c, min(min(nw, ne), min(sw, se))), hi = max(c, max(max(nw, ne), max(sw, se)));
            if (hi - lo < max(0.03, hi * 0.09)) { gl_FragColor = vec4(m, 1.0); return; }
            vec2 way = vec2(sw + se - nw - ne, nw + sw - ne - se);
            way *= 1.0 / (min(abs(way.x), abs(way.y)) + max((nw + ne + sw + se) * 0.03125, 0.0078));
            way = clamp(way, -8.0, 8.0) * px;
            vec3 a = 0.5 * (texture2D(tDone, vUv - way * 0.1667).rgb + texture2D(tDone, vUv + way * 0.1667).rgb);
            vec3 b = a * 0.5 + 0.25 * (texture2D(tDone, vUv - way * 0.5).rgb + texture2D(tDone, vUv + way * 0.5).rgb);
            float lb = light(b);
            gl_FragColor = vec4(lb < lo || lb > hi ? a : b, 1.0);
          }`,
      });
      this.smooth = { target, mat };
    }
  }

  resize(width: number, height: number, scale: number) {
    const w = Math.max(2, Math.round(width * scale));
    const h = Math.max(2, Math.round(height * scale));
    this.target.setSize(w, h);
    this.air?.resize(w, h);
    this.smooth?.target.setSize(w, h);
    this.uniforms.uSize.value.set(w, h);
    this.uniforms.uLine.value = Math.max(0.75, h / 820);
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    const { renderer, sheet } = this;
    this.uniforms.uNear.value = camera.near;
    this.uniforms.uFar.value = camera.far;
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);
    this.air?.render(renderer, camera);
    if (this.smooth) {
      renderer.setRenderTarget(this.smooth.target);
      renderer.render(this.screen, this.camera);
      const inked = sheet.material;
      sheet.material = this.smooth.mat;
      renderer.setRenderTarget(null);
      renderer.render(this.screen, this.camera);
      sheet.material = inked;
    } else {
      renderer.setRenderTarget(null);
      renderer.render(this.screen, this.camera);
    }
  }
}
