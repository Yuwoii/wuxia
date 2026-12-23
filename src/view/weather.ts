import * as THREE from 'three';
import type { Region } from '../sim/level';
import { makeRng, smooth } from '../sim/math';
import { MIST_GLSL, shared } from './ink';
import { join, paint } from './shapes';

/** What falls, drifts and rises in the air of each region. The card moves all of it, so it costs the script nothing. */

/** Quads in a box that travels with the camera. Each one wraps round to the other side when it leaves. */
function flurry(count: number, box: [number, number, number], vertex: string, fragment: string, uniforms: Record<string, THREE.IUniform>) {
  const g = new THREE.InstancedBufferGeometry();
  const quad = new THREE.PlaneGeometry(1, 1);
  g.index = quad.index;
  g.setAttribute('position', quad.attributes.position);
  g.setAttribute('uv', quad.attributes.uv);
  const rng = makeRng(count);
  g.setAttribute('seed', new THREE.InstancedBufferAttribute(Float32Array.from({ length: count * 4 }, rng), 4));
  g.instanceCount = count;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...shared, ...uniforms },
    vertexShader: /* glsl */ `
      attribute vec4 seed; varying vec2 vUv; varying vec4 vSeed; varying float vFade; varying vec3 vWorld;
      uniform float uTime, uPower; uniform sampler2D uNoise;
      const vec3 BOX = vec3(${box.map((b) => b.toFixed(1)).join(', ')});
      vec3 wrap(vec3 moved) { return cameraPosition + mod(seed.xyz * BOX + moved - cameraPosition, BOX) - BOX * 0.5; }
      void main() {
        vUv = uv; vSeed = seed; vec3 at = vec3(0.0); vec4 mv;
        ${vertex}
        vWorld = at;
        vec3 off = abs(at - cameraPosition) / (BOX * 0.5);
        vFade = smoothstep(1.0, 0.75, max(off.x, max(off.y, off.z))) * smoothstep(0.8, 2.0, -mv.z);
        // Those that are not needed now stay out of the picture.
        gl_Position = seed.w > uPower ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; varying vec4 vSeed; varying float vFade; varying vec3 vWorld; ${MIST_GLSL}
      void main() { ${fragment} }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  return mesh;
}

const RAIN: [string, string] = [/* glsl */ `
  vec3 fall = vec3(2.2, -19.0 - seed.w * 5.0, 1.1);
  at = wrap(fall * uTime);
  vec3 way = normalize(mat3(viewMatrix) * fall);
  mv = viewMatrix * vec4(at, 1.0);
  vec3 side = normalize(cross(way, mv.xyz));
  // A streak never gets thinner than the picture can show.
  mv.xyz += way * position.y * (0.55 + seed.w * 0.5) + side * position.x * (0.004 + 0.0011 * -mv.z);`, /* glsl */ `
  float a = smoothstep(0.0, 0.5, vUv.y) * smoothstep(1.0, 0.8, vUv.y) * vFade;
  gl_FragColor = vec4(mix(uMist * 1.1, vec3(0.2, 0.23, 0.27), step(0.45, vSeed.x)), a * 0.34);`];

const SNOW: [string, string] = [/* glsl */ `
  float gust = texture2D(uNoise, vec2(uTime * 0.013, 0.3)).r;
  vec3 moved = vec3(uTime * 2.6 + gust * 7.0, -uTime * (1.0 + seed.w * 0.9), uTime * 0.9);
  moved.xz += vec2(sin(uTime * 0.9 + seed.x * 40.0), cos(uTime * 0.7 + seed.z * 40.0)) * 0.5;
  at = wrap(moved);
  mv = viewMatrix * vec4(at, 1.0);
  mv.xy += position.xy * (0.022 + 0.034 * seed.w * seed.w + 0.0012 * -mv.z);`, /* glsl */ `
  float a = smoothstep(1.0, 0.35, length(vUv - 0.5) * 2.0) * vFade;
  gl_FragColor = vec4(mistOver(vec3(0.8, 0.86, 0.98), vWorld, cameraPosition), a * 0.85);`];

/** Leaves and petals turn over as they come down. */
const LEAF: [string, string] = [/* glsl */ `
  float gust = texture2D(uNoise, vec2(uTime * 0.011, 0.7)).r;
  vec3 moved = vec3(uTime * 1.1 + gust * 6.0, -uTime * (0.5 + seed.w * 0.45), uTime * 0.5);
  moved.xz += vec2(sin(uTime * 1.3 + seed.x * 40.0), cos(uTime * 1.1 + seed.z * 40.0)) * 0.8;
  at = wrap(moved);
  float a = uTime * (1.4 + seed.x * 1.8) + seed.z * 30.0, b = uTime * (0.9 + seed.z) + seed.x * 30.0;
  vec3 u = vec3(cos(b), 0.0, sin(b)), v = vec3(-sin(b) * sin(a), cos(a), cos(b) * sin(a));
  at += (u * position.x * uShape.x + v * position.y) * uShape.y * (0.7 + 0.6 * fract(seed.w * 9.0));
  mv = viewMatrix * vec4(at, 1.0);`, /* glsl */ `
  vec2 p = (vUv - 0.5) * 2.0;
  // Pointed at the tip, round at the stalk, with one vein.
  float wide = (1.0 - p.y * p.y) * (0.95 - 0.35 * p.y);
  float a = smoothstep(0.0, 0.14, wide - abs(p.x)) * vFade;
  if (a < 0.05) discard;
  float kind = fract(vSeed.w * 23.0);
  vec3 color = kind < 0.35 ? uOne : kind < 0.7 ? uTwo : uThree;
  gl_FragColor = vec4(mistOver(color * (0.8 + 0.3 * smoothstep(0.05, 0.1, abs(p.x))), vWorld, cameraPosition), a);`];

/** 孔明燈: paper lanterns that people let go from the town, each with a wish on it. */
function skyLanterns(count: number, from: { x: number; z: number }, uniforms: Record<string, THREE.IUniform>) {
  const profile = [[0.42, 0], [0.5, 0.25], [0.62, 0.75], [0.6, 1.05], [0.42, 1.3], [0.01, 1.4]].map(([r, y]) => new THREE.Vector2(r, y));
  const body = join([paint(new THREE.LatheGeometry(profile, 10), '#ffffff')]);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', body.attributes.position);
  const rng = makeRng(37);
  g.setAttribute('seed', new THREE.InstancedBufferAttribute(Float32Array.from({ length: count * 4 }, rng), 4));
  g.instanceCount = count;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { ...shared, ...uniforms },
    vertexShader: /* glsl */ `
      attribute vec4 seed; varying float vUp, vSeed; varying vec3 vWorld; uniform float uTime, uPower;
      void main() {
        float t = fract(seed.x + uTime * (0.0035 + seed.y * 0.0025));
        float a = seed.z * 6.283 + t * 1.6;
        float out_ = 14.0 + seed.w * 70.0 + t * 90.0;
        vec3 root = vec3(${from.x.toFixed(1)}, 9.0, ${from.z.toFixed(1)}) + vec3(cos(a) * out_, t * 165.0, sin(a) * out_ * 0.7);
        root.xz += vec2(sin(uTime * 0.21 + seed.x * 30.0), cos(uTime * 0.17 + seed.y * 30.0)) * 2.2;
        float size = 1.25 * smoothstep(0.0, 0.03, t) * smoothstep(1.0, 0.9, t) * step(seed.y, uPower);
        vec3 p = position * size;
        p.x += p.y * sin(uTime * 0.6 + seed.z * 20.0) * 0.12;
        vUp = position.y / 1.4; vSeed = seed.w; vWorld = root + p;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying float vUp, vSeed; varying vec3 vWorld; uniform float uTime; ${MIST_GLSL}
      void main() {
        float flame = 0.88 + 0.12 * sin(uTime * 7.0 + vSeed * 90.0);
        vec3 color = mix(vec3(1.9, 0.92, 0.3), vec3(0.85, 0.2, 0.07), smoothstep(0.0, 0.95, vUp)) * flame;
        gl_FragColor = vec4(mix(color, mistOver(color, vWorld, cameraPosition), 0.6), 1.0);
      }`,
  }));
  mesh.frustumCulled = false;
  return mesh;
}

const color = (c: string) => ({ value: new THREE.Color(c) });

export class Weather {
  readonly group = new THREE.Group();
  private readonly rain = { uPower: { value: 0 } };
  private readonly shower: THREE.Mesh;
  private readonly lanterns = { uPower: { value: 1 } };

  constructor(private readonly region: Region, detail: number, town: { x: number; z: number }, blossom: [string, string, string]) {
    const many = (n: number) => Math.round(n * (detail >= 1 ? 1 : 0.25));
    this.shower = flurry(many(3400), [30, 18, 30], ...RAIN, this.rain);
    const full = { uPower: { value: 1 } };
    if (region.id === 'inkstone') this.group.add(flurry(many(5200), [44, 22, 44], ...SNOW, full));
    else {
      this.group.add(this.shower);
      const valley = region.id === 'valley';
      const [one, two, three] = valley ? blossom : ['#b3361c', '#d8642a', '#e3ac2e'];
      const leaf: [string, string] = [`${LEAF[0]}`, LEAF[1]];
      const m = flurry(many(valley ? 150 : 420), [44, 18, 44], ...leaf, { ...full, uShape: { value: new THREE.Vector2(valley ? 0.8 : 0.62, valley ? 0.055 : 0.1) }, uOne: color(one), uTwo: color(two), uThree: color(three) });
      const mat = m.material as THREE.ShaderMaterial;
      mat.vertexShader = `uniform vec2 uShape;\n${mat.vertexShader}`;
      mat.fragmentShader = `uniform vec3 uOne, uTwo, uThree;\n${mat.fragmentShader}`;
      this.group.add(m);
      if (!valley) this.group.add(skyLanterns(many(230), town, this.lanterns));
    }
  }

  /** `storm` is the anger of heaven, `painted` how much of the sky has been brought back. Returns how hard it rains. */
  update(time: number, storm: number, painted: number) {
    if (this.region.id === 'inkstone') return 0;
    // A shower passes over the valley now and then. In the gorge it stays dry, for the sake of the lamps.
    const wave = Math.sin(time * 0.0173 + 0.6) * 0.6 + Math.sin(time * 0.0071) * 0.4;
    const rain = Math.max(storm, this.region.id === 'valley' ? smooth(0.45, 0.8, wave) : 0);
    this.rain.uPower.value = rain;
    this.shower.visible = rain > 0.01;
    this.lanterns.uPower.value = 0.25 + painted * 0.75;
    return rain;
  }
}
