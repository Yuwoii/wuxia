import * as THREE from 'three';
import { makeRng } from '../sim/math';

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
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorld;\nvarying vec3 vWorldNormal;\nuniform sampler2D uNoise;\n${MIST_GLSL}`)
      .replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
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
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `ink${wind}|${strokes}|${wash}|${o.dabs ?? false}|${o.snow ?? false}`;
  return m;
}

const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

/** Draws the scene to a buffer, then adds brush lines and paper. */
export class InkPass {
  private readonly target: THREE.WebGLRenderTarget;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  readonly uniforms;

  constructor(private readonly renderer: THREE.WebGLRenderer, samples: number) {
    this.target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples });
    this.target.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.uniforms = {
      tColor: { value: this.target.texture },
      tDepth: { value: this.target.depthTexture },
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
    };
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: this.uniforms, vertexShader: quadVertex, depthTest: false, depthWrite: false,
        fragmentShader: /* glsl */ `
          varying vec2 vUv;
          uniform sampler2D tColor, tDepth, uNoise;
          uniform vec2 uSize;
          uniform float uNear, uFar, uLine, uTime, uHurt, uBlank, uFlash;
          uniform vec3 uMargin;
          float depthAt(vec2 uv) {
            float z = texture2D(tDepth, uv).x * 2.0 - 1.0;
            return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear));
          }
          void main() {
            vec2 px = 1.0 / uSize;
            float aspect = uSize.x / uSize.y;
            vec2 sheet = vec2(vUv.x * aspect, vUv.y);
            // A brush is never quite straight.
            vec2 wobble = (texture2D(uNoise, sheet * 2.3).rg - 0.5) * 2.4 * uLine;
            vec2 at = vUv + wobble * px;
            float w = uLine * (0.75 + texture2D(uNoise, sheet * 1.1).a * 1.1);
            float c = depthAt(at);
            float l = depthAt(at + vec2(-px.x, 0.0) * w), r = depthAt(at + vec2(px.x, 0.0) * w);
            float u = depthAt(at + vec2(0.0, px.y) * w), d = depthAt(at + vec2(0.0, -px.y) * w);
            // The second difference ignores surfaces that merely slope away.
            float bend = (abs(l + r - 2.0 * c) + abs(u + d - 2.0 * c)) / c;
            float edge = smoothstep(0.018, 0.085, bend) * exp(-c * 0.0085);
            edge *= step(c, uFar * 0.9);
            vec3 color = texture2D(tColor, vUv).rgb;
            float dry = smoothstep(0.2, 0.42, texture2D(uNoise, sheet * 3.7).g);
            color = mix(color, vec3(0.012, 0.011, 0.016), edge * (0.55 + 0.4 * dry));
            // Paper grain, and a sheet that is lighter towards its margin.
            float grain = texture2D(uNoise, sheet * 5.0).b - 0.5;
            float fibre = texture2D(uNoise, sheet * vec2(1.3, 9.0)).g - 0.5;
            color *= 1.0 + grain * 0.10 + fibre * 0.05;
            vec2 m = abs(vUv - 0.5) * 2.0;
            float margin = pow(max(m.x, m.y), 5.0) * 0.6 + pow(length(m) * 0.72, 5.0) * 0.6;
            float torn = texture2D(uNoise, sheet * 0.9).r;
            vec3 paper = vec3(0.855, 0.79, 0.665) * (1.0 + grain * 0.08);
            color = mix(color, paper * uMargin, clamp(margin * (0.25 + torn * 0.55), 0.0, 0.62));
            color = mix(color, vec3(0.58, 0.035, 0.012), clamp(uHurt * margin * 1.5, 0.0, 0.8));
            color = mix(color, vec3(1.0, 0.98, 0.92), uFlash);
            float soak = texture2D(uNoise, sheet * 0.55).r * 0.75 + texture2D(uNoise, sheet * 2.1).g * 0.25;
            float bare = smoothstep(soak - 0.06, soak + 0.06, uBlank * 1.3 - 0.12);
            color = mix(color, paper, bare);
            gl_FragColor = vec4(color, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    );
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  resize(width: number, height: number, scale: number) {
    const w = Math.max(2, Math.round(width * scale));
    const h = Math.max(2, Math.round(height * scale));
    this.target.setSize(w, h);
    this.uniforms.uSize.value.set(w, h);
    this.uniforms.uLine.value = Math.max(0.75, h / 820);
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.uniforms.uNear.value = camera.near;
    this.uniforms.uFar.value = camera.far;
    this.renderer.setRenderTarget(this.target);
    this.renderer.render(scene, camera);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.scene, this.camera);
  }
}
