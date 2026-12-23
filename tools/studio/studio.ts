import * as THREE from 'three';
import type { EnemyKind } from '../../src/sim/level';
import { ECHO, COMBO, ENEMIES, TECHNIQUES, TICK } from '../../src/sim/tuning';
import type { Enemy, Player } from '../../src/sim/types';
import type { World } from '../../src/sim/world';
import { PersonActor, PlayerActor, WolfActor } from '../../src/view/actors';
import { Figure, OUTFITS } from '../../src/view/figure';
import { at, gait, STAND, stride } from '../../src/view/poses';
import { FOES, Husk, Moth } from '../../src/view/gorgefolk';
import { InkPass, inkMaterial, PAPER, shared } from '../../src/view/ink';
import { MOODS, setMood } from '../../src/view/mood';

/** Draws characters alone on paper, stepping the real actors, so that poses can be judged on a sheet. */

const canvas = document.createElement('canvas');
const renderer = new THREE.WebGLRenderer({ canvas, preserveDrawingBuffer: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const pass = new InkPass(renderer, 4);
pass.uniforms.uBlank.value = 0;

const scene = new THREE.Scene();
scene.background = PAPER;
const sun = new THREE.DirectionalLight('#fff1d8', 2.3);
sun.position.set(-7, 10, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.normalBias = 0.03;
Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 30 });
const ground = new THREE.Mesh(new THREE.CircleGeometry(30, 40).rotateX(-Math.PI / 2), inkMaterial({ color: '#d8cfb8' }));
ground.receiveShadow = true;
const sky = new THREE.HemisphereLight();
scene.add(sun, sky, ground);

/** The light of one region. */
function light(region: 'valley' | 'farbank') {
  const m = MOODS[region];
  setMood(m, shared.uMist.value);
  sun.color.set(m.sunLight);
  sun.intensity = m.sunPower;
  sky.color.set(m.skyLight);
  sky.groundColor.set(m.groundLight);
  sky.intensity = m.skyPower;
  scene.background = region === 'valley' ? PAPER : new THREE.Color(m.mist);
  ground.material.color.set(region === 'valley' ? '#d8cfb8' : m.earth);
  pass.uniforms.uMargin.value.setRGB(...m.margin);
}

export interface Shot {
  who: string;
  state?: string;
  /** Combo step, technique number or attack name. */
  what?: number | string;
  /** Seconds to run before the picture. */
  t?: number;
  speed?: number;
  /** Camera turn around the figure, 0 looks at its face. */
  view?: number;
  zoom?: number;
  height?: number;
  lift?: number;
  vy?: number;
  fight?: boolean;
  region?: 'valley' | 'farbank';
  label?: string;
}

const player = (o: Partial<Player>): Player => ({
  x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, grounded: true, onWater: false, state: 'move', t: 0, hp: 100, qi: 0, realm: 0, essence: 0, herbs: 0,
  combo: 0, technique: 0, jumps: 0, guardAge: 0, sprinting: false, wantJump: 0, wantAttack: 0, wantDodge: 0, coyote: 0, float: 0, dodgeWait: 0, echoWait: 0, paintWait: 0, safeTime: 0, done: false, ...o,
});

function stage(s: Shot): { group: THREE.Object3D; tall: number } {
  const t = s.t ?? 0;
  const steps = Math.max(1, Math.round(t / TICK));
  const speed = s.speed ?? 0;
  if (s.who === 'player') {
    const a = new PlayerActor();
    const w = { inCombat: !!s.fight, realm: { hp: 100 }, painted: [], echo: null } as unknown as World;
    const p = player({ yaw: 0 });
    a.yaw = 0;
    const run = (n: number) => {
      for (let i = 0; i < n; i++) {
        clock += TICK;
        p.t += TICK;
        a.update(p, w, TICK, clock, 0, s.lift ?? 0, 0);
      }
    };
    let clock = 0;
    if (s.state === 'paint' && speed) p.vz = speed;
    run(40);
    const begin = (o: Partial<Player>) => Object.assign(p, { t: 0 }, o);
    if (s.state === 'attack') {
      // Play the cuts that come before, as the combo does.
      for (let c = 0; c < (s.what as number); c++) {
        begin({ state: 'attack', combo: c });
        run(Math.round((COMBO[c].time * 0.64) / TICK));
      }
      begin({ state: 'attack', combo: s.what as number });
    } else if (s.state === 'paint') w.painted = [{ id: 1 } as World['painted'][number]];
    else if (s.state === 'echo') {
      // `what` is how steep the way is, in degrees. The flight ends where the camera looks.
      const up = ((s.what as number) * Math.PI) / 180;
      const seconds = 0.35;
      const [y, z] = [Math.sin(up), Math.cos(up)].map((v) => v * ECHO.speed * seconds);
      w.echo = { x: 0, y: 0, z: 0, to: { x: 0, y, z }, seconds } as World['echo'];
      const start = Math.min(steps * TICK, seconds);
      const place = (at: number) => [(at / seconds) * y, (at / seconds) * z];
      const end = place(start);
      begin({ state: 'echo', grounded: false });
      for (let i = 0; i < steps; i++) {
        clock += TICK;
        p.t += TICK;
        if (p.t > seconds && p.state === 'echo') {
          w.echo = null;
          Object.assign(p, { state: 'move', vy: 5, vz: 7, jumps: 1 });
        }
        const at = place(Math.min(p.t, seconds));
        a.update(p, w, TICK, clock, 0, at[0] - end[0], at[1] - end[1]);
      }
      return { group: a.figure.group, tall: 1.8 };
    } else if (s.state === 'cast') begin({ state: 'cast', technique: s.what as number });
    else begin({ state: (s.state ?? 'move') as Player['state'], vz: speed, vy: s.vy ?? 0, grounded: !s.lift, jumps: s.what === 'flip' ? 2 : 0 });
    run(steps);
    return { group: a.figure.group, tall: 1.8 };
  }
  if (s.who === 'moth' || s.who === 'husk') {
    const c = s.who === 'moth' ? new Moth() : new Husk();
    c.group.position.y = 1.5;
    // Flown past the camera, so that whatever hangs from it trails.
    const long = 80 + steps;
    for (let i = 0; i < long; i++) {
      c.group.position.z = (i - long + 1) * TICK * speed;
      c.update(TICK, i * TICK, Math.min(1, speed / 5));
    }
    return { group: c.group, tall: 2.4 };
  }
  if (!(s.who in ENEMIES)) {
    const foe = FOES[s.who];
    const f = new Figure(s.who, foe?.outfit ?? OUTFITS[s.who], foe?.scale ?? 1);
    f.target.set(foe ? (s.fight ? foe.ready : foe.stand) : STAND[s.who]);
    if (speed) {
      for (let i = 0; i < 60 + steps; i++) {
        gait(f.target, ((i * TICK * speed) / f.scale / stride(speed / f.scale)) % 1, speed / f.scale, 'armed');
        if (foe) for (let c = at.chestX; c < at.rfx; c++) f.target[c] = foe.ready[c];
        f.group.position.z = (i - 59 - steps) * TICK * speed;
        f.update(TICK, i * TICK, 'walk', 0.1, true);
      }
      return { group: f.group, tall: 1.8 * f.scale };
    }
    for (let i = 0; i < 60; i++) f.update(TICK, i * TICK, 'stand', 0.2, true);
    return { group: f.group, tall: 1.8 * f.scale };
  }
  const kind = s.who as EnemyKind;
  const def = ENEMIES[kind];
  const a = kind === 'wolf' ? new WolfActor() : new PersonActor(kind);
  const e = { id: 1, kind, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: speed, yaw: 0, state: 'idle', t: 0, alert: !!s.fight, dash: 0, windup: 0, attack: null, strafe: 1 } as Enemy;
  let clock = 0;
  const run = (n: number) => {
    for (let i = 0; i < n; i++) {
      clock += TICK;
      e.t += TICK;
      e.dash = Math.max(0, e.dash - TICK);
      a.update(e, TICK, clock);
    }
  };
  run(30);
  const attack = def.attacks.find((x) => x.name === s.what) ?? null;
  if (attack) {
    Object.assign(e, { attack, windup: attack.windup, state: 'windup', t: 0 });
    if (s.state === 'recover') {
      run(Math.round(attack.windup / TICK));
      Object.assign(e, { state: 'recover', t: 0, dash: attack.dash ? (attack.size * 0.75) / attack.dash : 0 });
    }
  } else Object.assign(e, { state: s.state ?? 'chase', t: 0 });
  run(steps);
  return { group: a instanceof WolfActor ? a.wolf.group : a.figure.group, tall: def.height };
}

const camera = new THREE.PerspectiveCamera(24, 1, 0.3, 60);

/** Fills a page with one picture for each shot. */
function sheet(shots: Shot[], columns: number, size = 300) {
  renderer.setPixelRatio(1);
  renderer.setSize(size, size, false);
  pass.resize(size, size, 1);
  // As on a full screen, where lines are thicker than on so small a picture.
  pass.uniforms.uLine.value = 1;
  const out = document.createElement('canvas');
  out.width = columns * size;
  out.height = Math.ceil(shots.length / columns) * size;
  const c = out.getContext('2d')!;
  c.font = '14px sans-serif';
  c.fillStyle = '#222';
  shots.forEach((s, i) => {
    light(s.region ?? 'valley');
    const { group, tall } = stage(s);
    scene.add(group);
    const a = s.view ?? 0.6;
    const d = (tall * 3.5) / (s.zoom ?? 1);
    const y = (s.lift ?? 0) + (s.height ?? tall * 0.52);
    camera.position.set(Math.sin(a) * d, y + tall * 0.35 / (s.zoom ?? 1), Math.cos(a) * d);
    camera.lookAt(0, y, 0);
    camera.updateMatrixWorld();
    pass.render(scene, camera);
    scene.remove(group);
    const x = (i % columns) * size;
    const top = Math.floor(i / columns) * size;
    c.drawImage(canvas, x, top);
    c.fillText(s.label ?? [s.who, s.state, s.what, s.t].filter((v) => v !== undefined).join(' '), x + 6, top + 16);
  });
  return out.toDataURL('image/jpeg', 0.9);
}

const triangles = (who: string) => {
  let n = 0;
  stage({ who }).group.traverse((o) => { if (o instanceof THREE.Mesh) n += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3; });
  return n;
};

Object.assign(window, { studio: { sheet, triangles, TECHNIQUES }, ready: true });
