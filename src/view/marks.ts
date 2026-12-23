import * as THREE from 'three';
import { STACK, withBrush } from './brush';

/** Small pictures drawn on a canvas and used as textures. */

/** Paints a character as a texture, as if with a dry brush. */
export function glyph(text: string, color: string) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  withBrush(() => {
    g.clearRect(0, 0, 128, 128);
    g.fillStyle = color;
    g.font = `112px ${STACK}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, 64, 68);
    t.needsUpdate = true;
  });
  return t;
}

let glow: THREE.Texture | undefined;
export function glowTexture() {
  if (glow) return glow;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,.9)');
  r.addColorStop(0.3, 'rgba(255,255,255,.3)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return (glow = new THREE.CanvasTexture(c));
}
