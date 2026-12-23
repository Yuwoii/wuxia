import * as THREE from 'three';
import { moodUniforms } from './mood';

const quad = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const LEVELS = 5;

/** What hangs in the air of the fine picture: drifting mist with sunlight in it, and the glow of bright things. */
export class Air {
  /** Mist colour, and in alpha how much of the picture still shows through. */
  readonly veil = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
  readonly glow: THREE.WebGLRenderTarget;
  private readonly steps: THREE.WebGLRenderTarget[] = [];
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly mesh: THREE.Mesh;
  private readonly fog: THREE.ShaderMaterial;
  private readonly down: THREE.ShaderMaterial;
  private readonly up: THREE.ShaderMaterial;
  private readonly sun = new THREE.Vector3();

  constructor(private readonly from: THREE.WebGLRenderTarget, shared: Record<string, THREE.IUniform>) {
    for (let i = 0; i < LEVELS; i++) this.steps.push(new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }));
    this.glow = this.steps[0];
    const make = (uniforms: Record<string, THREE.IUniform>, fragmentShader: string, more: THREE.ShaderMaterialParameters = {}) =>
      new THREE.ShaderMaterial({ uniforms, vertexShader: quad, fragmentShader, depthTest: false, depthWrite: false, ...more });
    this.fog = make({
      ...shared, tColor: { value: from.texture }, tDepth: { value: from.depthTexture }, uUnproject: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() },
      uSunAt: moodUniforms.uSunAt, uSunGlow: moodUniforms.uSunGlow, uThick: moodUniforms.uThick, uShafts: moodUniforms.uShafts, uSunUv: { value: new THREE.Vector3() }, uSeed: { value: 0 },
    }, /* glsl */ `
      varying vec2 vUv; uniform sampler2D tColor, tDepth, uNoise; uniform mat4 uUnproject;
      uniform vec3 uEye, uMist, uSunAt, uSunGlow, uSunUv; uniform float uTime, uStorm, uThick, uShafts;
      /** Banks that lie in the hollows, and a belt round the waist of the peaks. */
      float bank(vec3 p) {
        vec2 drift = uTime * vec2(0.0021, 0.0012);
        float a = texture2D(uNoise, p.xz * 0.0046 + drift + p.y * 0.0009).r;
        float b = texture2D(uNoise, p.xz * 0.0151 - drift * 1.7 + vec2(p.y * 0.006, 0.0)).g;
        float shape = a * 0.66 + b * 0.34;
        float low = exp(-max(p.y - 1.0, 0.0) * 0.16) * smoothstep(0.42, 0.72, shape);
        float belt = p.y - 27.0 - (a - 0.5) * 26.0;
        belt = exp(-belt * belt * 0.012) * smoothstep(0.44, 0.7, b * 0.6 + a * 0.4);
        return low * 0.8 + belt * 2.1;
      }
      void main() {
        float z = texture2D(tDepth, vUv).x;
        vec4 far = uUnproject * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
        vec3 ray = far.xyz / far.w - uEye;
        float len = length(ray); ray /= len;
        float end = min(len, 330.0), start = 14.0;
        float clear = 1.0;
        if (end > start) {
          float jitter = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
          float before = start;
          for (int i = 0; i < 22; i++) {
            // Short steps near the eye, long ones far away.
            float k = (float(i) + jitter) / 22.0;
            float at = start + (end - start) * k * k;
            float near = smoothstep(14.0, 46.0, at);
            clear *= exp(-bank(uEye + ray * at) * near * (at - before) * 0.0135 * uThick);
            before = at;
          }
        }
        float toSun = max(dot(ray, uSunAt), 0.0);
        vec3 mist = mix(uMist * 1.03, uMist * vec3(0.42, 0.44, 0.5), uStorm) + uSunGlow * pow(toSun, 6.0) * 0.8 * (1.0 - uStorm);
        // Light that finds a way past the peaks, seen as strokes across the picture.
        float shafts = 0.0;
        if (uSunUv.z > 0.0) {
          vec2 way = (uSunUv.xy - vUv) / 28.0;
          float jitter = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.0471, 0.0813))));
          vec2 at = vUv + way * jitter;
          for (int i = 0; i < 28; i++) { at += way; shafts += step(0.99999, texture2D(tDepth, clamp(at, 0.001, 0.999)).x); }
          shafts = pow(shafts / 28.0, 1.6) * uSunUv.z * smoothstep(1.15, 0.1, distance(vUv, uSunUv.xy)) * smoothstep(6.0, 60.0, len);
        }
        gl_FragColor = vec4(mist * (1.0 - clear) + (uSunGlow * 1.4 + uMist * 0.12) * shafts * uShafts * (1.0 - uStorm), clear);
      }`);
    this.down = make({ tFrom: { value: null }, uPx: { value: new THREE.Vector2() }, uCut: { value: 0 }, uLamps: moodUniforms.uLamps }, /* glsl */ `
      varying vec2 vUv; uniform sampler2D tFrom; uniform vec2 uPx; uniform float uCut, uLamps;
      vec3 take(vec2 o) {
        vec3 c = min(texture2D(tFrom, vUv + o * uPx).rgb, 12.0);
        if (uCut > 0.0) { float top = max(c.r, max(c.g, c.b)); c *= max(smoothstep(uCut, uCut * 1.7, top), uLamps * smoothstep(0.42, 0.75, c.r - c.g * 0.9)); }
        return c;
      }
      void main() {
        vec3 c = take(vec2(0.0)) * 4.0 + (take(vec2(-1.0)) + take(vec2(1.0)) + take(vec2(1.0, -1.0)) + take(vec2(-1.0, 1.0)));
        gl_FragColor = vec4(c / 8.0, 1.0);
      }`);
    this.up = make({ tFrom: { value: null }, uPx: { value: new THREE.Vector2() } }, /* glsl */ `
      varying vec2 vUv; uniform sampler2D tFrom; uniform vec2 uPx;
      void main() {
        vec3 c = vec3(0.0);
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += texture2D(tFrom, vUv + vec2(x, y) * uPx).rgb * float((2 - abs(x)) * (2 - abs(y)));
        gl_FragColor = vec4(c / 16.0 * 0.85, 1.0);
      }`, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.fog);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
  }

  resize(w: number, h: number) {
    this.veil.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
    this.steps.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
  }

  private pass(renderer: THREE.WebGLRenderer, m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget) {
    this.mesh.material = m;
    renderer.setRenderTarget(to);
    renderer.render(this.scene, this.camera);
  }

  render(renderer: THREE.WebGLRenderer, eye: THREE.PerspectiveCamera) {
    const f = this.fog.uniforms;
    f.uUnproject.value.copy(eye.matrixWorld).multiply(eye.projectionMatrixInverse);
    f.uEye.value.copy(eye.position);
    // Where the sun stands on the screen, and how far it is from leaving it.
    const s = this.sun.copy(moodUniforms.uSunAt.value).multiplyScalar(500).add(eye.position);
    const front = this.sun.clone().sub(eye.position).dot(eye.getWorldDirection(new THREE.Vector3())) > 0;
    s.project(eye);
    const off = Math.max(Math.abs(s.x), Math.abs(s.y));
    f.uSunUv.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5, front ? Math.max(0, Math.min(1, (1.6 - off) / 0.7)) : 0);
    this.pass(renderer, this.fog, this.veil);

    const auto = renderer.autoClear;
    let from: THREE.WebGLRenderTarget = this.from;
    for (const [i, to] of this.steps.entries()) {
      this.down.uniforms.tFrom.value = from.texture;
      this.down.uniforms.uPx.value.set(1 / from.width, 1 / from.height);
      this.down.uniforms.uCut.value = i ? 0 : moodUniforms.uCut.value;
      this.pass(renderer, this.down, to);
      from = to;
    }
    // Each size is added to the next larger one.
    renderer.autoClear = false;
    for (let i = LEVELS - 1; i > 0; i--) {
      const t = this.steps[i];
      this.up.uniforms.tFrom.value = t.texture;
      this.up.uniforms.uPx.value.set(1 / t.width, 1 / t.height);
      this.pass(renderer, this.up, this.steps[i - 1]);
    }
    renderer.autoClear = auto;
  }
}
