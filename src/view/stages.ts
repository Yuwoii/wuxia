import * as THREE from 'three';
import { PAGODA } from '../sim/farbank';
import { makeRng } from '../sim/math';
import type { World } from '../sim/world';
import { withBrush } from './brush';
import { inkMaterial, MIST_GLSL, shared } from './ink';
import { glyph } from './marks';
import { scrollTexture } from './scroll';
import { join, limb, paint } from './shapes';

/** What stands round the three places where a boss fights. It all keeps outside the ring, or lies flat on its floor. */

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export interface BossStage { group: THREE.Object3D; update(dt: number, time: number): void }

/** The Pale Abbot: tall scrolls hang in the air round the summit, and he wipes them clean as he wipes out the floor. */
class Scrolls implements BossStage {
  readonly group = new THREE.Group();
  private readonly u = { ...shared, uGone: { value: 0.45 } };

  constructor(private readonly w: World, fine: boolean) {
    const a = w.region.arena!;
    const sheets = Array.from({ length: fine ? 4 : 2 }, (_, i) => scrollTexture(i + 5));
    const wide = 11;
    const high = 26;
    const rods = [high / 2 + 0.3, -high / 2 - 0.3].map((y, i) => paint(new THREE.CylinderGeometry(i ? 0.42 : 0.24, i ? 0.42 : 0.24, wide + 2, 10).rotateZ(Math.PI / 2).translate(0, y, 0), '#4a2a20'));
    for (const s of [-1, 1]) {
      rods.push(paint(new THREE.SphereGeometry(0.55, 10, 7).translate(s * (wide / 2 + 1.1), -high / 2 - 0.3, 0), '#b98d3e'));
      rods.push(paint(limb(v(s * wide * 0.3, high / 2 + 0.4, 0), v(0, high / 2 + 4, 0), 0.05, 0.05, 4), '#7c2f22'));
    }
    const rod = join(rods);
    const wood = inkMaterial({ vertexColors: true });
    const plane = new THREE.PlaneGeometry(wide, high, 8, 14);
    for (let i = 0; i < 9; i++) {
      const m = new THREE.ShaderMaterial({
        side: THREE.DoubleSide, uniforms: { ...this.u, tSheet: { value: sheets[i % sheets.length] }, uSeed: { value: i * 0.37 } },
        vertexShader: /* glsl */ `
          varying vec2 vUv; varying vec3 vWorld; uniform float uTime, uSeed;
          void main() {
            vUv = uv; vec3 p = position;
            // It bellies in the wind between its two rods.
            p.z += sin(uv.y * 3.1416) * (0.7 + 0.5 * sin(uTime * 0.8 + uSeed * 20.0)) + sin(uv.y * 9.0 - uTime * 1.7 + uSeed * 9.0) * 0.16 * sin(uv.y * 3.1416);
            vec4 at = modelMatrix * vec4(p, 1.0); vWorld = at.xyz;
            gl_Position = projectionMatrix * viewMatrix * at;
          }`,
        fragmentShader: /* glsl */ `
          varying vec2 vUv; varying vec3 vWorld; uniform sampler2D tSheet, uNoise; uniform float uGone, uSeed; ${MIST_GLSL}
          void main() {
            vec2 uv = vec2(gl_FrontFacing ? vUv.x : 1.0 - vUv.x, vUv.y);
            vec3 silk = vec3(0.60, 0.61, 0.52) * (0.92 + 0.16 * texture2D(uNoise, uv * vec2(3.0, 7.0)).b);
            vec2 q = (uv - vec2(0.5, 0.49)) / vec2(0.82, 0.84) + 0.5;
            vec3 paper = vec3(0.80, 0.735, 0.58);
            vec3 color = silk;
            if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) {
              float n = texture2D(uNoise, uv * vec2(0.5, 1.1) + uSeed).r, f = texture2D(uNoise, uv * vec2(1.4, 3.0) + uSeed).g;
              float edge = q.y + (n - 0.5) * 0.5 + (f - 0.5) * 0.16 - uGone * 1.3 + 0.12;
              color = mix(paper, texture2D(tSheet, q).rgb, smoothstep(0.0, 0.06, edge) * (gl_FrontFacing ? 1.0 : 0.3));
              color = mix(color, vec3(0.55, 0.12, 0.06), smoothstep(0.03, 0.0, abs(edge - 0.02)) * 0.35);
            }
            gl_FragColor = vec4(mistOver(color, vWorld, cameraPosition), 1.0);
          }`,
      });
      const at = (i / 9) * Math.PI * 2 + 0.35;
      const out = a.r + 17 + (i % 3) * 7;
      const one = new THREE.Group();
      one.add(new THREE.Mesh(plane, m), new THREE.Mesh(rod, wood));
      one.position.set(a.x + Math.sin(at) * out, a.top + high / 2 - 3 + (i % 2) * 5, a.z + Math.cos(at) * out);
      one.rotation.y = at + Math.PI;
      this.group.add(one);
    }
  }

  update(dt: number, time: number) {
    const { boss, bossDown, region } = this.w;
    const a = region.arena!;
    const want = bossDown ? 0 : boss ? 0.3 + 0.7 * Math.min(1, Math.max(0, (a.r - boss.floor) / (a.r - a.narrow))) : 0.3;
    this.u.uGone.value += (want - this.u.uGone.value) * Math.min(1, dt * 0.7);
    this.group.children.forEach((c, i) => (c.rotation.z = Math.sin(time * 0.35 + i * 2) * 0.03));
  }
}

/** A flat inlay of `r` metres, drawn by a shader body that has `p` in metres, `r` and `a`, and sets `color` and `alpha`. */
function inlay(r: number, body: string, uniforms: Record<string, THREE.IUniform>) {
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(r, 64).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { ...shared, ...uniforms },
    vertexShader: `varying vec2 vAt; varying vec3 vWorld; void main() { vAt = position.xz; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      varying vec2 vAt; varying vec3 vWorld; uniform sampler2D uNoise; uniform float uTime, uGlow; ${MIST_GLSL}
      const float PI = 3.14159265;
      float band(float x, float at, float half_) { return smoothstep(half_ + 0.05, half_ - 0.03, abs(x - at)); }
      void main() {
        vec2 p = vAt; float r = length(p), a = atan(p.x, p.y);
        float worn = texture2D(uNoise, p * 0.13).g, big = texture2D(uNoise, p * 0.037).r;
        vec3 color = vec3(0.0); float alpha = 0.0;
        ${body}
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(mistOver(color, vWorld, cameraPosition), alpha);
      }`,
  }));
  mesh.renderOrder = 1;
  return mesh;
}

/** The Last Lamplighter: a paved floor with the eight trigrams, and strings of lamps that nobody has lit for nine nights. */
class Lamps implements BossStage {
  readonly group = new THREE.Group();
  private readonly glow = { uGlow: { value: 0 } };
  private readonly bulbs: THREE.InstancedMesh;
  private readonly bright = inkMaterial({ vertexColors: true, wash: 0.05 });

  constructor(private readonly w: World) {
    const a = w.region.arena!;
    const floor = inlay(a.r + 1, /* glsl */ `
      // Flagstones laid in rings.
      float ring = floor(r / 1.7);
      float n = max(4.0, floor(ring * 5.0));
      float s = (a / (2.0 * PI) + 0.5) * n + mod(ring, 2.0) * 0.5;
      float id = fract(sin(ring * 91.7 + floor(s) * 47.3) * 4375.5);
      float joint = min(min(fract(r / 1.7), 1.0 - fract(r / 1.7)) * 1.7, min(fract(s), 1.0 - fract(s)) * 2.0 * PI * r / n);
      color = vec3(0.235, 0.215, 0.205) * (0.8 + id * 0.35) * (0.75 + worn * 0.5);
      color = mix(vec3(0.05, 0.045, 0.05), color, smoothstep(0.02, 0.09, joint));
      vec3 brass = mix(vec3(0.42, 0.27, 0.1), vec3(1.05, 0.52, 0.17), uGlow);
      // 太極 in the middle.
      float R = 4.2;
      if (r < R) {
        float up = length(p - vec2(0.0, R * 0.5)), down = length(p + vec2(0.0, R * 0.5));
        float dark = p.x > 0.0 ? 1.0 : 0.0;
        if (up < R * 0.5) dark = 1.0;
        if (down < R * 0.5) dark = 0.0;
        if (up < R * 0.14) dark = 0.0;
        if (down < R * 0.14) dark = 1.0;
        color = mix(vec3(0.5, 0.46, 0.4), vec3(0.045, 0.043, 0.052), dark) * (0.75 + worn * 0.5);
      }
      float metal = max(band(r, R + 0.15, 0.1), max(band(r, 9.2, 0.08), band(r, 13.6, 0.08)));
      metal = max(metal, band(r, 18.9, 0.16));
      // The trigrams of Fu Xi, read from the middle, with heaven at the far side.
      float k = floor(a / (PI / 4.0) + 0.5);
      float turn = a - k * PI / 4.0;
      float along = turn * r;
      int which = int(mod(k + 8.0, 8.0));
      int lines = which == 0 ? 0 : which == 1 ? 1 : which == 2 ? 2 : which == 3 ? 3 : which == 4 ? 7 : which == 5 ? 6 : which == 6 ? 5 : 4;
      for (int i = 0; i < 3; i++) {
        float bar = band(r, 10.2 + float(i) * 1.15, 0.33) * step(abs(along), 2.3);
        bool whole = ((lines >> (2 - i)) & 1) == 1;
        if (!whole) bar *= smoothstep(0.3, 0.38, abs(along));
        metal = max(metal, bar);
      }
      color = mix(color, brass * (0.7 + worn * 0.6), metal * (0.75 + 0.25 * step(0.3, worn)));
      alpha = smoothstep(${(a.r + 1).toFixed(1)}, ${(a.r + 0.2).toFixed(1)}, r + (big - 0.5) * 1.6);`, this.glow);
    floor.position.set(a.x, a.top + 0.03, a.z);
    floor.rotation.y = 0;
    this.group.add(floor);

    const posts: THREE.BufferGeometry[] = [];
    const hung: THREE.Vector3[] = [];
    const n = 12;
    // Far enough out that the camera seldom meets a post, and open where the pagoda stands.
    const ring = a.r + 7.5;
    const at = (i: number, y: number) => v(a.x + Math.sin((i / n) * Math.PI * 2) * ring, a.top + y, a.z + Math.cos((i / n) * Math.PI * 2) * ring);
    const free = (i: number) => Math.hypot(at(i, 0).x - PAGODA.x, at(i, 0).z - PAGODA.z) > PAGODA.r + 2.5;
    for (let i = 0; i < n; i++) {
      if (!free(i)) continue;
      posts.push(paint(limb(at(i, -0.5), at(i, 8.6), 0.2, 0.14, 8), '#6e2a20'), paint(new THREE.SphereGeometry(0.28, 8, 6).translate(...at(i, 8.8).toArray()), '#8a6a35'));
      if (free(i + 1)) for (const high of [8.4, 6.2]) {
        let before = at(i, high);
        for (let k = 1; k <= 8; k++) {
          const t = k / 8;
          const p = at(i, high).lerp(at(i + 1, high), t).add(v(0, -Math.sin(t * Math.PI) * 1.2, 0));
          posts.push(paint(limb(before, p, 0.03, 0.03, 3), '#2a2422'));
          if (k < 8 && (k % 2 || high > 7)) hung.push(p.clone().add(v(0, -0.5, 0)));
          before = p;
        }
      }
    }
    const frame = new THREE.Mesh(join(posts), inkMaterial({ vertexColors: true }));
    frame.castShadow = true;
    const lamp = join([
      paint(new THREE.SphereGeometry(0.36, 9, 7).scale(1, 1.15, 1), '#e0552c'),
      paint(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 8).translate(0, 0.41, 0), '#2a2422'),
      paint(limb(v(0, -0.4, 0), v(0, -0.85, 0), 0.035, 0.015, 4), '#8a6a35'),
    ]);
    this.bulbs = new THREE.InstancedMesh(lamp, this.bright, hung.length);
    const o = new THREE.Matrix4();
    hung.forEach((p, i) => this.bulbs.setMatrixAt(i, o.makeTranslation(p.x, p.y, p.z)));
    this.bulbs.frustumCulled = false;
    this.group.add(frame, this.bulbs);
  }

  update(dt: number) {
    const lit = this.w.fallen.has(this.w.region.id) ? 1 : 0;
    this.glow.uGlow.value += (lit - this.glow.uGlow.value) * Math.min(1, dt * 0.8);
    this.bright.color.setScalar(0.3 + this.glow.uGlow.value * 2.4);
  }
}

/** The Copyist: every sheet he has ever practised on blows round the stick of ink, and a dragon in gilt lies under his feet. */
class Sheets implements BossStage {
  readonly group = new THREE.Group();
  private readonly u = { ...shared, uTurn: { value: 0 }, uThere: { value: 1 } };
  private readonly glow = { uGlow: { value: 0 } };

  constructor(private readonly w: World, fine: boolean) {
    const a = w.region.arena!;
    const floor = inlay(a.r + 0.6, /* glsl */ `
      vec3 gold = vec3(0.62, 0.4, 0.13) * (0.7 + worn * 0.7) * (1.0 + uGlow * 1.6);
      float rub = smoothstep(0.24, 0.46, worn * 0.6 + big * 0.4);
      color = vec3(0.04, 0.042, 0.052) * (0.8 + worn * 0.6);
      // The dragon bites after its own tail: a body that winds as it goes round.
      float t = a / (2.0 * PI) + 0.5;
      float coil = 12.2 + sin(a * 5.0) * 1.5;
      float thick = 1.15 * smoothstep(0.0, 0.16, t) * smoothstep(1.0, 0.95, t) + 0.06;
      float off = r - coil;
      float metal = band(abs(off), thick, 0.07);
      // Scales, a belly, and fins along the back.
      vec2 s = vec2(t * 150.0, off * 1.9);
      s.x += mod(floor(s.y), 2.0) * 0.5;
      float scale = smoothstep(0.1, 0.0, abs(length(vec2(fract(s.x) - 0.5, fract(s.y))) - 0.5));
      if (abs(off) < thick) metal = max(metal, scale * 0.85);
      float fin = fract(t * 75.0);
      if (off > thick && t > 0.1) metal = max(metal, step(off - thick, 0.62 * (1.0 - fin)) * 0.9);
      // Its head, with two horns, whiskers, and an eye that stays blank until the fight is over: 畫龍點睛.
      float ha = (0.985 - 0.5) * 2.0 * PI;
      vec2 h = p - vec2(sin(ha), cos(ha)) * (12.2 + sin(ha * 5.0) * 1.5);
      vec2 q = vec2(dot(h, vec2(cos(ha), -sin(ha))), dot(h, vec2(sin(ha), cos(ha))));
      float head = length(q * vec2(0.62, 1.0)) - 1.3;
      if (head < 0.0) metal = max(smoothstep(-0.2, -0.05, head), max(band(length(q - vec2(0.2, 0.45)), 0.0, 0.2) * uGlow, band(q.y + 0.3 - q.x * 0.12, 0.0, 0.07)));
      metal = max(metal, band(q.y - 1.0 - (q.x + 0.4) * -0.5, 0.0, 0.1) * step(-3.2, q.x) * step(q.x, -0.4));
      metal = max(metal, band(q.y + 0.4 - sin(q.x * 1.6) * 0.5, 0.0, 0.05) * step(1.6, q.x) * step(q.x, 4.8));
      metal = max(metal, max(band(r, 18.7, 0.12), band(r, 19.4, 0.06)));
      // 回 fret between the rims of the middle.
      metal = max(metal, max(band(r, 6.4, 0.07), band(r, 7.7, 0.07)));
      vec2 m = vec2(fract((a / (2.0 * PI)) * 36.0), (r - 6.5) / 1.1);
      if (m.y > 0.0 && m.y < 1.0) {
        float d = max(abs(m.x - 0.5), abs(m.y - 0.5));
        metal = max(metal, max(smoothstep(0.05, 0.03, abs(d - 0.36)), smoothstep(0.05, 0.03, abs(d - 0.16))));
      }
      color = mix(color, gold, metal * (0.25 + 0.75 * rub));
      alpha = smoothstep(${(a.r + 0.6).toFixed(1)}, ${(a.r - 0.6).toFixed(1)}, r) * 0.96;`, this.glow);
    floor.position.set(a.x, a.top + 0.03, a.z);
    this.group.add(floor);

    // One canvas with the character he copies, in six moods.
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 192;
    const g = canvas.getContext('2d')!;
    const one = glyph('永', '#1c1b20');
    const map = new THREE.CanvasTexture(canvas);
    withBrush(() => {
      const rng = makeRng(61);
      g.fillStyle = '#e6dcc4';
      g.fillRect(0, 0, 768, 192);
      for (let i = 0; i < 6; i++) {
        g.strokeStyle = 'rgba(170,60,40,.6)';
        g.strokeRect(i * 128 + 10, 38, 108, 108);
        g.save();
        g.translate(i * 128 + 64, 92);
        g.rotate((rng() - 0.5) * 0.24);
        g.scale(0.7 + rng() * 0.16, 0.72 + rng() * 0.16);
        g.globalAlpha = 0.65 + rng() * 0.35;
        g.drawImage(one.image as HTMLCanvasElement, -64, -64);
        g.restore();
      }
      map.needsUpdate = true;
    });
    const rng = makeRng(62);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const count = fine ? 420 : 110;
    const leaf = new THREE.InstancedBufferGeometry();
    const plane = new THREE.PlaneGeometry(1.5, 2.2, 3, 4);
    leaf.index = plane.index;
    leaf.setAttribute('position', plane.attributes.position);
    leaf.setAttribute('uv', plane.attributes.uv);
    leaf.setAttribute('seed', new THREE.InstancedBufferAttribute(Float32Array.from({ length: count * 4 }, rng), 4));
    leaf.instanceCount = count;
    const pages = new THREE.Mesh(leaf, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, uniforms: { ...this.u, tPage: { value: map } },
      vertexShader: /* glsl */ `
        attribute vec4 seed; varying vec2 vUv, vPage; varying vec3 vWorld; uniform float uTime, uTurn, uThere;
        void main() {
          vUv = uv; vPage = vec2((uv.x + floor(seed.w * 6.0)) / 6.0, uv.y);
          float ring = ${(a.r + 7).toFixed(1)} + seed.x * seed.x * 34.0;
          float a = seed.y * 6.283 + uTurn * (1.25 - seed.x * 0.6);
          float high = -14.0 + seed.z * 40.0 + sin(uTime * 0.5 + seed.w * 40.0) * 1.5 + sin(a * 2.0) * 3.0;
          vec3 p = position;
          p.z += sin(p.y * 1.6 + uTime * 3.0 + seed.x * 20.0) * 0.16;
          float b = a + seed.w * 1.2 + sin(uTime * 0.7 + seed.z * 30.0) * 0.6, c = sin(uTime * 0.9 + seed.y * 40.0) * 0.8;
          p.yz = mat2(cos(c), sin(c), -sin(c), cos(c)) * p.yz;
          p.xz = mat2(cos(b), -sin(b), sin(b), cos(b)) * p.xz;
          vWorld = vec3(${a.x.toFixed(1)}, ${a.top.toFixed(1)}, ${a.z.toFixed(1)}) + vec3(sin(a) * ring, high, cos(a) * ring) + p * step(seed.w, uThere);
          gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        varying vec2 vUv, vPage; varying vec3 vWorld; uniform sampler2D tPage; ${MIST_GLSL}
        void main() {
          vec3 color = texture2D(tPage, vec2(gl_FrontFacing ? vPage.x : vPage.x, vPage.y)).rgb;
          color = (gl_FrontFacing ? color : mix(color, vec3(0.78, 0.71, 0.55), 0.75)) * vec3(0.62, 0.7, 0.86);
          gl_FragColor = vec4(mistOver(color, vWorld, cameraPosition), 1.0);
        }`,
    }));
    pages.frustumCulled = false;
    this.group.add(pages);
  }

  update(dt: number) {
    const { boss, fallen, region } = this.w;
    const over = fallen.has(region.id);
    this.u.uTurn.value += dt * (boss ? (boss.phase === 2 ? 0.34 : 0.17) : 0.05);
    this.u.uThere.value += ((over ? 0.12 : 1) - this.u.uThere.value) * Math.min(1, dt * 0.4);
    this.glow.uGlow.value += ((over ? 1 : 0) - this.glow.uGlow.value) * Math.min(1, dt * 0.8);
  }
}

export function bossStage(w: World, fine: boolean): BossStage | null {
  if (!w.region.arena) return null;
  return w.region.id === 'valley' ? new Scrolls(w, fine) : w.region.id === 'farbank' ? new Lamps(w) : new Sheets(w, fine);
}
