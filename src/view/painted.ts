import * as THREE from 'three';
import { PAINT } from '../sim/tuning';
import type { Painted } from '../sim/types';
import type { World } from '../sim/world';
import { MIST_GLSL, shared } from './ink';

/** Bridges painted by the player: one stroke of a wet brush, which runs when its time is up. */
export class PaintedBridges {
  readonly group = new THREE.Group();
  private readonly strokes: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial; bridge: Painted | null }[] = [];

  constructor(private readonly w: World) {
    // Runs from 0 to 1 along z, and across from -1 to 1.
    const g = new THREE.PlaneGeometry(2, 1, 10, 40).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
    for (let i = 0; i < Math.max(PAINT.most, w.region.sketch?.length ?? 0) + 1; i++) {
      const mat = new THREE.ShaderMaterial({
        transparent: true, side: THREE.DoubleSide,
        uniforms: { ...shared, uDrawn: { value: 0 }, uGone: { value: 0 }, uLength: { value: 1 }, uSeed: { value: 0 } },
        vertexShader: /* glsl */ `
          uniform float uGone, uLength, uSeed; varying vec2 vAt; varying vec3 vWorld;
          void main() {
            vAt = vec2(position.x, position.z * uLength);
            vec3 p = position;
            float edge = abs(p.x);
            p.y += -0.05 - edge * edge * 0.12 + sin(vAt.y * 0.7 + uSeed) * 0.03;
            p.y -= uGone * uGone * (1.5 + 2.0 * sin(vAt.y * 2.3 + p.x * 3.0 + uSeed));
            vec4 at = modelMatrix * vec4(p, 1.0);
            vWorld = at.xyz;
            gl_Position = projectionMatrix * viewMatrix * at;
          }`,
        fragmentShader: /* glsl */ `
          uniform sampler2D uNoise; uniform float uDrawn, uGone, uLength, uSeed; varying vec2 vAt; varying vec3 vWorld;
          ${MIST_GLSL}
          void main() {
            float along = vAt.y / uLength;
            if (along > uDrawn) discard;
            // Bristles leave long dry streaks, more of them near the end of the stroke and at the sides.
            float hair = texture2D(uNoise, vec2(vAt.x * 1.9 + uSeed, vAt.y * 0.012)).r;
            float blot = texture2D(uNoise, vec2(vAt.x * 0.2, vAt.y * 0.1) + uSeed).g;
            float side = abs(vAt.x);
            float dry = smoothstep(0.82, 1.0, side + (hair - 0.5) * 0.35) + smoothstep(0.66, 0.84, hair + along * 0.08) * 0.6;
            float run = smoothstep(uGone * 1.3 - 0.25, uGone * 1.3, blot + 0.02);
            float a = (1.0 - clamp(dry, 0.0, 1.0)) * mix(1.0, run, step(0.001, uGone));
            if (a < 0.06) discard;
            vec3 ink = mix(vec3(0.004, 0.004, 0.008), vec3(0.035, 0.032, 0.042), smoothstep(0.35, 0.75, blot));
            // A wet, lamplit rim keeps the edge readable in the dusk.
            ink += vec3(0.75, 0.3, 0.07) * smoothstep(0.66, 0.8, side) * (0.4 + 0.6 * hair) * (1.0 - uGone);
            ink += vec3(1.0, 0.65, 0.3) * smoothstep(0.06, 0.0, uDrawn - along) * step(uDrawn, 0.999);
            gl_FragColor = vec4(ink, a * 0.97);
          }`,
      });
      const mesh = new THREE.Mesh(g, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = 2;
      this.group.add(mesh);
      this.strokes.push({ mesh, mat, bridge: null });
    }
  }

  update() {
    const live = this.w.painted;
    for (const s of this.strokes) {
      if (s.bridge && !live.includes(s.bridge)) {
        s.bridge = null;
        s.mesh.visible = false;
      }
    }
    for (const b of live) {
      let s = this.strokes.find((x) => x.bridge === b);
      if (!s) {
        s = this.strokes.find((x) => !x.bridge);
        if (!s) continue;
        s.bridge = b;
        s.mesh.visible = true;
        s.mesh.position.set(b.ax, b.ay, b.az);
        s.mesh.rotation.set(-Math.atan2(b.by - b.ay, b.length), Math.atan2(b.bx - b.ax, b.bz - b.az), 0, 'YXZ');
        s.mesh.scale.set(PAINT.width / 2, 1, Math.hypot(b.length, b.by - b.ay));
        s.mat.uniforms.uLength.value = b.length;
        s.mat.uniforms.uSeed.value = (b.id * 0.37) % 1;
      }
      s.mat.uniforms.uDrawn.value = this.w.drawn(b);
      // The last second and a half is a warning.
      s.mat.uniforms.uGone.value = Math.max(0, (b.t - (b.life ?? PAINT.life) + 1.5) / 1.5) * 0.8;
    }
  }
}
