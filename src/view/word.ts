import * as THREE from 'three';
import { YONG } from '../lore/yong';
import { ENDING, penAt, STROKE_PATHS, strokeLength } from '../sim/ending';
import { PEAK } from '../sim/level';
import type { World } from '../sim/world';
import { MIST_GLSL, shared } from './ink';

/** 永 on the floor of the peak: a pencil line where the next stroke goes, and wet ink behind the hero. */

/** One stroke's outline as a flat shape on the ground, north up. */
function shapeOf(d: string) {
  const shape = new THREE.Shape();
  for (const [, op, rest] of d.matchAll(/([MLQ])([^MLQZ]*)/g)) {
    const n = rest.trim().split(/[\s,]+/).map((v, i) => (i % 2 ? 50 - Number(v) : Number(v) - 50) * ENDING.scale);
    if (op === 'M') shape.moveTo(n[0], n[1]);
    else if (op === 'L') for (let i = 0; i < n.length; i += 2) shape.lineTo(n[i], n[i + 1]);
    else for (let i = 0; i < n.length; i += 4) shape.quadraticCurveTo(n[i], n[i + 1], n[i + 2], n[i + 3]);
  }
  return new THREE.ShapeGeometry(shape, 8).rotateX(-Math.PI / 2);
}

export class Word {
  readonly group = new THREE.Group();
  private readonly strokes: THREE.ShaderMaterial[];
  private readonly mark: THREE.Mesh;
  private time = 0;

  constructor(private readonly w: World) {
    this.group.position.set(PEAK.x, PEAK.top + 0.06, PEAK.z);
    this.strokes = YONG.map((d, n) => {
      const path = STROKE_PATHS[n];
      const pts = [0, 1, 2].map((i) => new THREE.Vector2(path[Math.min(i, path.length - 1)].x, path[Math.min(i, path.length - 1)].z));
      const material = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
        uniforms: { ...shared, uPath: { value: pts }, uDone: { value: 0 }, uGuide: { value: 0 } },
        vertexShader: 'varying vec3 vWorld; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: /* glsl */ `
          varying vec3 vWorld; uniform sampler2D uNoise; uniform vec2 uPath[3]; uniform float uDone, uGuide; ${MIST_GLSL}
          void main() {
            // How far along the brush's way this spot is.
            vec2 p = vWorld.xz, a = uPath[1] - uPath[0], b = uPath[2] - uPath[1];
            float la = length(a), lb = length(b);
            float ta = dot(p - uPath[0], a) / la, tb = lb > 0.0 ? dot(p - uPath[1], b) / lb : 0.0;
            float da = distance(p, uPath[0] + a / la * clamp(ta, 0.0, la)), db = lb > 0.0 ? distance(p, uPath[1] + b / lb * clamp(tb, 0.0, lb)) : 1e3;
            float along = da <= db ? min(ta, la) : la + max(tb, 0.0);
            float n = texture2D(uNoise, p * 0.11).r, f = texture2D(uNoise, p * 0.4).g;
            float wet = smoothstep(0.5, -0.5, along - uDone + (f - 0.5) * 1.6) * step(0.01, uDone);
            float dry = 0.94 - smoothstep(0.62, 0.8, f) * 0.3 * smoothstep(0.4, 0.7, n);
            float alpha = max(wet * dry, uGuide * (0.24 + 0.12 * f));
            if (alpha < 0.01) discard;
            gl_FragColor = vec4(mistOver(mix(vec3(0.2, 0.2, 0.23), vec3(0.035, 0.035, 0.045), wet), vWorld, cameraPosition), alpha);
          }`,
      });
      const mesh = new THREE.Mesh(shapeOf(d), material);
      mesh.renderOrder = 1;
      this.group.add(mesh);
      return material;
    });
    this.mark = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.15, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#c4281a', transparent: true, depthWrite: false }));
    this.mark.renderOrder = 2;
    this.group.add(this.mark);
  }

  update(dt: number) {
    const { w } = this;
    const { writing } = w;
    this.time += dt;
    const written = w.finished ? 8 : w.written;
    this.group.visible = !!writing || written > 0;
    if (!this.group.visible) return;
    this.strokes.forEach(({ uniforms: u }, n) => {
      u.uDone.value = n < written ? 99 : writing?.stroke === n ? writing.along : 0;
      const want = writing?.stroke === n ? 1 : writing && n > writing.stroke ? 0.3 : 0;
      u.uGuide.value += (want - u.uGuide.value) * Math.min(1, dt * 4);
    });
    this.mark.visible = !!writing && !writing.self;
    if (!writing) return;
    const pen = penAt(writing.stroke, Math.min(strokeLength(writing.stroke), writing.along + 0.6));
    this.mark.position.set(pen.x - PEAK.x, 0.03, pen.z - PEAK.z);
    this.mark.scale.setScalar(1 + Math.sin(this.time * 5) * 0.14);
  }
}
