import { describe, expect, it } from 'vitest';
import { BUILDINGS } from '../src/sim/level';
import { roofHeight, toLocal } from '../src/sim/terrain';
import { TICK } from '../src/sim/tuning';
import { idleInput } from '../src/sim/types';
import { World } from '../src/sim/world';
import { ChaseCamera } from '../src/view/camera';

/** Whether a house stands between two points, leaving out the last bit in front of the second. */
function hidden(eye: { x: number; y: number; z: number }, x: number, y: number, z: number) {
  for (let i = 1; i < 34; i++) {
    const q = i / 40;
    const [px, py, pz] = [eye.x + (x - eye.x) * q, eye.y + (y - eye.y) * q, eye.z + (z - eye.z) * q];
    for (const b of BUILDINGS) {
      const [lx, lz] = toLocal(b, px, pz);
      if (Math.abs(lx) < b.w / 2 + 0.12 && Math.abs(lz) < b.d / 2 + 0.12 && py < roofHeight(b, lz) + 0.15) return true;
    }
  }
  return false;
}

describe('the camera', () => {
  it('keeps the hero in sight on a run along any house', () => {
    let frames = 0;
    let longest = 0;
    for (const b of BUILDINGS) for (let k = 0; k < 24; k += 2) for (const slant of [-0.66, -0.42, 0.42, 0.66]) {
      const w = new World(1, { version: 1, realm: 2, essence: 0, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0 });
      const p = w.player;
      const a = (k / 24) * Math.PI * 2;
      const [x, z] = [b.x + Math.sin(a) * 13, b.z + Math.cos(a) * 13];
      if (w.blocked(x, z, w.terrain.height(x, z), 1.7)) continue;
      const yaw = a + Math.PI + slant;
      Object.assign(p, { x, z, y: w.floor(x, z, 60), grounded: true, yaw });
      const view = new ChaseCamera(w);
      view.snap(x, p.y, z, yaw);
      let run = 0;
      for (let i = 0; i < 180; i++) {
        w.enemies = [];
        w.step({ ...idleInput(), mx: Math.sin(yaw), mz: Math.cos(yaw), sprint: true, jump: i === 45 || i === 63 });
        view.update(TICK, p.x, p.y, p.z, 0, i * TICK, false);
        if (p.state !== 'wall') { run = 0; continue; }
        frames++;
        run = hidden(view.camera.position, p.x, p.y + 1.1, p.z) ? run + 1 : 0;
        longest = Math.max(longest, run);
      }
    }
    expect(frames).toBeGreaterThan(1000);
    expect(longest).toBeLessThan(12);
  }, 30000);
});
