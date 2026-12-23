import './style.css';
import * as THREE from 'three';
import { Sound } from './audio';
import { Controls } from './input';
import { findHost, pageRoad, tabRoad } from './net/roads';
import { Roster } from './net/roster';
import { goHome, Party, readPacket, visit } from './sim/party';
import { loadGame, loadSettings, saveGame, saveSettings } from './save';
import { Bot, SKILLS } from './sim/bot';
import { GorgeBot } from './sim/gorgebot';
import { InkBot } from './sim/inkbot';
import { angleDelta, damp, lerp } from './sim/math';
import { TICK } from './sim/tuning';
import { idleInput, type Save } from './sim/types';
import { World } from './sim/world';
import { Interface } from './ui';
import { Actors } from './view/actors';
import { ChaseCamera } from './view/camera';
import { Effects } from './view/fx';
import { InkPass, keepMask, shared } from './view/ink';
import { MOODS, nightOf, setMood, type Mood } from './view/mood';
import { Scenery } from './view/scenery';
import { Signs } from './view/signs';

const canvas = document.getElementById('view') as HTMLCanvasElement;
const root = document.getElementById('ui')!;
const query = new URLSearchParams(location.search);
const settings = loadSettings();
const controls = new Controls(canvas, root);
const sound = new Sound();

const phone = controls.touch;
const fine = query.has('low') ? false : settings.quality === 'high' || (settings.quality === 'auto' && !phone);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: query.has('test') });
renderer.info.autoReset = false;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const pass = new InkPass(renderer, fine ? 4 : 0);

/** How much of the costly detail to draw: all of it, unless the resolution has already had to come down. */
function effort() {
  return Math.min(1, Math.max(0, (scale - 0.5) / 0.4));
}

const STORM_LIGHT = new THREE.Color('#8a93a8');

/** One playthrough and everything that draws it. */
class Stage {
  readonly scene = new THREE.Scene();
  readonly scenery: Scenery;
  readonly signs: Signs;
  readonly actors: Actors;
  readonly effects: Effects;
  readonly view: ChaseCamera;
  readonly sun = new THREE.DirectionalLight();
  readonly sky = new THREE.HemisphereLight();
  readonly region;
  private mood!: Mood;
  private readonly calm = new THREE.Color();
  private readonly from = new THREE.Vector3();
  private readonly before = new THREE.Vector3();
  readonly at = new THREE.Vector3();
  storm = 0;

  constructor(readonly w: World) {
    this.region = w.region;
    this.light();
    this.scenery = new Scenery(w, fine ? 1 : 0.4);
    this.signs = new Signs(w);
    this.actors = new Actors(w);
    this.effects = new Effects(w, () => this.actors.player.figure.mesh);
    this.view = new ChaseCamera(w);
    const size = fine ? 2048 : 1024;
    const reach = fine ? 42 : 28;
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(size, size);
    this.sun.shadow.bias = -0.0008;
    this.sun.shadow.normalBias = 0.06;
    Object.assign(this.sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 260 });
    this.scene.add(this.sky, this.sun, this.sun.target, this.scenery.group, this.signs.group, this.actors.group, this.effects.group);
    if (fine) keepMask(this.scene);
    this.cut();
  }

  /** Sets the hour of the picture, which a repainting may change. */
  light() {
    const day = MOODS[this.region.id];
    const m = (this.mood = this.w.rule === 'night' ? nightOf(day) : day);
    setMood(m, shared.uMist.value);
    this.sun.color.set(m.sunLight);
    this.from.set(...m.sunFrom);
    this.calm.set(m.skyLight);
    pass.uniforms.uMargin.value.setRGB(...m.margin);
    this.sky.groundColor.set(m.groundLight);
    this.sky.intensity = m.skyPower;
  }

  /** Moves the camera at once, after a jump in place. */
  cut() {
    const p = this.w.player;
    this.before.set(p.x, p.y, p.z);
    this.at.copy(this.before);
    this.view.snap(p.x, p.y, p.z, p.yaw);
  }

  dispose() {
    this.scene.traverse((o) => {
      if (o instanceof THREE.InstancedMesh) o.dispose();
      if (o instanceof THREE.Mesh) o.geometry.dispose();
    });
    this.signs.dispose();
    this.sun.shadow.map?.dispose();
    this.scenery.meadow?.dispose();
    this.scenery.mirror?.target.dispose();
  }

  remember() {
    const p = this.w.player;
    this.before.set(p.x, p.y, p.z);
  }

  draw(dt: number, time: number, between: number) {
    const p = this.w.player;
    if (Math.hypot(p.x - this.before.x, p.y - this.before.y, p.z - this.before.z) > 3) this.before.set(p.x, p.y, p.z);
    this.at.set(lerp(this.before.x, p.x, between), lerp(this.before.y, p.y, between), lerp(this.before.z, p.z, between));
    const { x, y, z } = this.at;
    this.view.update(dt, x, y, z, this.effects.shake, time, controls.touch);
    this.actors.update(dt, time, x, y, z);
    this.effects.update(dt);
    const eye = this.view.camera.position;
    this.scenery.update(eye, time, fine ? 1 : 0.72, effort());
    this.storm = damp(this.storm, this.w.tribulation ? 1 : 0, 1.2, dt);
    shared.uTime.value = time;
    shared.uStorm.value = this.storm;
    shared.uPlayer.value.set(x, y, z);
    shared.uHaze.value = lerp(this.mood.haze[p.y > 60 ? 1 : 0] * (fine ? 0.74 : 1), 0.012, this.storm);
    this.sun.intensity = lerp(this.mood.sunPower, 0.5, this.storm) + this.effects.flash * 2;
    this.sky.color.lerpColors(this.calm, STORM_LIGHT, this.storm);
    // Move the shadow in whole steps, so that edges do not crawl.
    const step = 2;
    const f = this.view.yaw;
    const ahead = fine ? 16 : 9;
    this.sun.target.position.set(Math.round((x + Math.sin(f) * ahead) / step) * step, Math.round(y / step) * step, Math.round((z + Math.cos(f) * ahead) / step) * step);
    this.sun.position.copy(this.sun.target.position).add(this.from);
    pass.uniforms.uSlow.value = damp(pass.uniforms.uSlow.value, this.w.pace < 1 && p.state !== 'art' ? 1 : 0, this.w.pace < 1 ? 22 : 7, dt);
    pass.uniforms.uDark.value = this.effects.great.dark;
    pass.uniforms.uSlash.value = this.effects.slash;
    pass.uniforms.uFlash.value = Math.min(0.85, this.effects.flash * 0.6);
    const low = 1 - p.hp / this.w.realm.hp;
    pass.uniforms.uHurt.value = Math.max(0, low - 0.55) * 1.8 + (p.state === 'hurt' ? 0.35 : 0);
    renderer.info.reset();
    const { mirror, meadow, water } = this.scenery;
    if (mirror) {
      if (y < 70 && effort() > 0.6) mirror.render(renderer, this.scene, this.view.camera, [water, this.effects.group, ...(meadow ? [meadow.mesh] : [])]);
      else mirror.uniforms.uMirror.value = 0;
    }
    pass.render(this.scene, this.view.camera);
  }
}

const saved: Save | null = loadGame();
let stage = new Stage(new World(Date.now() & 0xffff, saved ?? undefined));
const ui = new Interface(root, controls, settings, stage.w, !!saved);

let mode: 'title' | 'play' | 'pause' = 'title';
let sheet = 1;
let sheetGoal = 0;
let scale = 1;
let time = 0;
let owed = 0;
let sinceSave = 0;
let bot: Bot | null = null;

function applySettings() {
  controls.sensitivity = settings.speed;
  controls.invert = settings.invert;
  controls.ease = settings.ease;
  sound.setVolume(settings.volume);
  saveSettings(settings);
  resize();
}

function resize() {
  const ratio = Math.min(devicePixelRatio, fine ? 1.75 : 1.25);
  const w = innerWidth;
  const h = innerHeight;
  renderer.setPixelRatio(ratio);
  renderer.setSize(w, h, false);
  stage.view.camera.aspect = w / h;
  stage.view.camera.updateProjectionMatrix();
  pass.resize(w * ratio, h * ratio, scale);
  stage.scenery.mirror?.resize(w * ratio * scale, h * ratio * scale);
}

const mark = () => {
  // A guest takes home only what is their own.
  saveGame(stage.w.guest ? goHome(saved, stage.w.toSave()) : stage.w.toSave());
  sinceSave = 0;
};

ui.onBegin = (fresh, from) => {
  sound.start();
  if (fresh) {
    stage.dispose();
    stage = new Stage(new World(Date.now() & 0xffff, from));
    ui.setWorld(stage.w);
    resize();
    sheet = 1;
  }
  stage.cut();
  mode = 'play';
  controls.release();
  controls.enabled = true;
  controls.capture();
  if (!stage.w.met) ui.arrived();
};
const pause = () => {
  if (mode !== 'play') return;
  mode = 'pause';
  controls.enabled = false;
  controls.release();
  document.exitPointerLock?.();
  sound.pause(true);
  ui.paused(true);
  mark();
};
ui.onPause = controls.onPause = pause;
controls.onLadder = () => {
  pause();
  if (mode === 'pause') ui.ladder(true);
};
ui.onRepaint = () => {
  // The new picture soaks through a blank sheet.
  sheet = 1;
  sheetGoal = 0;
  stage.light();
  stage.cut();
  ui.handleEvents();
  sound.play(stage.w.events, stage.w);
  mark();
};
ui.onResume = () => {
  mode = 'play';
  controls.enabled = true;
  sound.pause(false);
  ui.paused(false);
  controls.capture();
};
ui.onSettings = applySettings;
controls.onDevice = () => ui.device();
controls.onLock = () => stage.view.toggleLock();
addEventListener('resize', resize);
addEventListener('pagehide', () => mode !== 'title' && mark());
document.addEventListener('visibilitychange', () => document.hidden && pause());

/** Draws another region behind the blank sheet, and then lets it soak through. */
function arrive() {
  const { w } = stage;
  stage.dispose();
  stage = new Stage(w);
  ui.setWorld(w);
  ui.arrived();
  resize();
  sheet = 1;
  sheetGoal = 0;
  mark();
}

function tick() {
  const { w, view, effects } = stage;
  stage.remember();
  let input = bot ? bot.think() : controls.read(view.yaw, w.player.state === 'fly' ? view.pitch + 0.2 : view.pitch, w.player.state === 'fly');
  if (mode === 'pause') input = { ...idleInput(), yaw: view.yaw };
  if (ui.talking) {
    if (input.interact || input.attack || input.jump) ui.advance();
    input = { ...idleInput(), yaw: view.yaw };
  }
  // A locked enemy is what the next cut goes for.
  if (view.lock && !bot && (input.attack || input.technique) && Math.hypot(input.mx, input.mz) < 0.1) {
    const e = view.lock;
    const d = Math.hypot(e.x - w.player.x, e.z - w.player.z) || 1;
    input.mx = ((e.x - w.player.x) / d) * 0.06;
    input.mz = ((e.z - w.player.z) / d) * 0.06;
  }
  w.step(input);
  if (bot) view.yaw += angleDelta(view.yaw, w.player.yaw) * 0.03;
  effects.handleEvents(view.camera.position);
  ui.handleEvents();
  sound.play(w.events, w);
  for (const e of w.events) {
    if (e.type === 'duel') view.lock = stage.w.duel?.enemy ?? null;
    if (e.type === 'duelWon') mark();
    if (e.type === 'rest' || e.type === 'breakthrough' || (e.type === 'rankUp' && e.step !== 'grade') || e.type === 'lotus' || e.type === 'bossDown') mark();
    if (e.type === 'died') sheetGoal = 1;
    if (e.type === 'respawn') {
      stage.cut();
      sheetGoal = 0;
    }
    if (e.type === 'depart') sheetGoal = 1;
    if (e.type === 'travel') {
      arrive();
      return;
    }
    if (e.type === 'hurt') navigator.vibrate?.(40);
  }
}

function frame(dt: number) {
  // The world does not wait among friends.
  const live = mode === 'play' || (mode === 'pause' && !!stage.w.party);
  if (mode === 'pause' && !live) return;
  time += dt;
  if (live) {
    const [lx, ly] = controls.look();
    if (mode === 'play') stage.view.turn(lx, ly);
    owed = Math.min(owed + dt, 0.1);
    while (owed >= TICK) {
      tick();
      owed -= TICK;
    }
    sinceSave += dt;
    if (sinceSave > 25 && !stage.w.inCombat) mark();
    sound.update(stage.w, stage.view.yaw);
  } else {
    // Drift slowly over the village behind the title.
    stage.view.yaw = Math.PI + Math.sin(time * 0.06) * 0.35 - 0.12;
    stage.view.pitch = -0.02;
  }
  sheet = damp(sheet, sheetGoal, sheetGoal ? 1.5 : 1.7, dt);
  if (sheet < 0.004) sheet = 0;
  pass.uniforms.uBlank.value = sheet;
  stage.draw(dt, time, live ? owed / TICK : 1);
  if (mode === 'play') ui.update(dt, stage.view.camera, stage.view.lock, stage.view);
  roster.update(stage.w);
}

// Lower the resolution when frames run late, and raise it again when there is room.
let slow = 0;
let last = 0;
function adapt(dt: number) {
  if (settings.quality === 'high' || document.hidden) return;
  slow = slow * 0.96 + (dt > 1 / 47 ? 1 : dt < 1 / 57 ? -0.35 : 0) * 0.04;
  if (slow > 0.45 && scale > 0.55) scale -= 0.1;
  else if (slow < -0.3 && scale < 1) scale += 0.05;
  else return;
  slow = 0;
  resize();
}

function loop(now: number) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.1, (now - last) / 1000 || 0.016);
  last = now;
  adapt(dt);
  frame(dt);
}

// Friends. Rough for now: a page that was opened for it offers to host or to visit.
const roster = new Roster(root);
const choices = document.createElement('div');
choices.className = 'friends';
choices.innerHTML = '<input maxlength="16" aria-label="Your name" placeholder="Your name"><button class="host">Invite friends in</button><button class="visit">Visit a friend</button><small role="status"></small>';

async function together(host: boolean) {
  const says = (t: string) => (choices.querySelector('small')!.textContent = t);
  const name = choices.querySelector('input')!.value.trim() || (host ? 'Host' : 'Friend');
  choices.querySelectorAll('button').forEach((b) => (b.disabled = true));
  says(host ? 'Opening your painting' : 'Looking for a painting');
  sound.start();
  const link = query.has('tabs') ? tabRoad() : await pageRoad();
  const found = link && (host || (await findHost(link, 25)));
  const at = typeof found === 'string' ? readPacket(found)?.place : null;
  if (!link || (!host && !at)) {
    link?.close();
    choices.querySelectorAll('button').forEach((b) => (b.disabled = false));
    says(link ? 'Nobody has opened a painting here yet. Your friend has to press "Invite friends in" first.' : 'This page cannot reach anyone.');
    return;
  }
  const party = new Party(host ? 'host' : 'guest', host ? 1 : 2 + Math.floor(Math.random() * 900), name, link);
  if (at) {
    party.place = at;
    stage.dispose();
    stage = new Stage(new World(Date.now() & 0xffff, visit(saved, at)));
    ui.setWorld(stage.w);
    resize();
  }
  party.join(stage.w);
  ui.open();
  ui.onBegin(false);
}
if (query.has('tabs') || (window as { friendsTest?: boolean }).friendsTest) {
  root.querySelector('.title .choices')!.after(choices);
  choices.querySelector<HTMLElement>('.host')!.onclick = () => void together(true);
  choices.querySelector<HTMLElement>('.visit')!.onclick = () => void together(false);
}

applySettings();
if (query.has('test')) {
  // Tests and screenshots step the clock themselves.
  Object.assign(window, {
    game: {
      get w() { return stage.w; },
      get cost() { return { ...renderer.info.render }; },
      get stage() { return stage; },
      load(s: Partial<Save>) {
        stage = new Stage(new World(3, { version: 1, realm: 0, essence: 0, herbs: 5, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0, ...s }));
        ui.setWorld(stage.w);
        resize();
        root.querySelector('.title')!.classList.remove('on');
        root.querySelector('.hud')!.classList.remove('off');
        mode = 'play';
        controls.enabled = true;
        sheet = sheetGoal = 0;
      },
      together,
      play(skill: string) { bot = skill ? new { valley: Bot, farbank: GorgeBot, inkstone: InkBot }[stage.w.region.id](stage.w, SKILLS[skill]) : null; },
      /** Runs up to this many seconds without drawing, or until the check says stop. */
      skip(seconds: number, until?: (w: World) => boolean) {
        for (let i = 0; i < seconds / TICK; i++) {
          tick();
          time += TICK;
          if (i % 2) stage.effects.update(TICK * 2);
          if (until?.(stage.w)) break;
        }
        // Catch the picture up with where the rules have got to.
        const { w, view } = stage;
        const foe = w.boss?.enemy ?? w.enemies.find((e) => e.state === 'windup');
        stage.cut();
        if (foe) view.yaw = Math.atan2(foe.x - w.player.x, foe.z - w.player.z) + 0.35;
        stage.storm = w.tribulation ? 1 : 0;
        ui.update(6, view.camera, null, view);
        ui.update(6, view.camera, null, view);
      },
      frame,
    },
    ready: true,
  });
} else requestAnimationFrame(loop);
