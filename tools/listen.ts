/**
 * Renders the game's sound to WAV files, faster than real time, so that it can be measured or played back:
 * tsx tools/listen.ts [folder] [part of a scene's name]
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import type { Sound } from '../src/audio';
import type { GameEvent } from '../src/sim/types';
import type { World } from '../src/sim/world';

const folder = process.argv[2] ?? 'shots/sound';
const only = process.argv[3] ?? '';
const RATE = 44100;

interface Scene {
  name: string;
  seconds: number;
  /** Realm to start in. */
  realm?: number;
  shrine?: number;
  region?: 'valley' | 'farbank';
  /** Seconds of play to skip before recording. */
  skip?: number;
  /** Plays the game when set. Otherwise the world stands still and only `each` changes it. */
  bot?: string;
  /** Leaves out music and nature, so that only the events are heard. */
  dry?: boolean;
  /** Runs on every tick inside the page, so it can use nothing from this file. */
  each?: (w: World, t: number, first: boolean) => GameEvent[] | void;
}

const at = (x: number, z: number) => `(w) => { const p = w.player; p.x = ${x}; p.z = ${z}; p.y = w.floor(${x}, ${z}, 200); w.enemies = []; }`;
const still = (x: number, z: number) => at(x, z) as unknown as Scene['each'];

/** One of everything, 2.5 seconds apart. Printed with its number, to find it in the file. */
const SHEET: string[] = [
  `{type:'swing',combo:0}`, `{type:'swing',combo:1}`, `{type:'swing',combo:2}`,
  `{type:'hit',enemy:1,heavy:false,killed:false,x:0,y:0,z:0,damage:10}`, `{type:'hit',enemy:1,heavy:true,killed:false,x:0,y:0,z:0,damage:20}`,
  `{type:'hit',enemy:1,heavy:true,killed:true,x:0,y:0,z:0,damage:20}`, `{type:'hurt',damage:12}`, `{type:'block'}`, `{type:'deflect',x:0,y:0,z:0}`,
  `{type:'jump',second:false}`, `{type:'jump',second:true}`, `{type:'land',speed:14}`, `{type:'dodge'}`, `{type:'plunge'}`, `{type:'splash',x:0,z:0}`, `{type:'sink'}`,
  `{type:'cast',technique:1}`, `{type:'cast',technique:2}`, `{type:'ripple',x:0,y:0,z:0}`, `{type:'cast',technique:3}`, `{type:'shoot',kind:'sword'}`,
  `{type:'heal'}`, `{type:'noQi'}`, `{type:'herb',id:1}`, `{type:'lotus',id:1}`, `{type:'essence',amount:6}`, `{type:'full'}`,
  `{type:'alert',enemy:1}`, `{type:'windup',enemy:1,name:'slash'}`, `{type:'windup',enemy:1,name:'slam'}`, `{type:'shoot',kind:'arrow'}`, `{type:'shoot',kind:'orb'}`,
  `{type:'strike',strike:{shape:'arc',kind:'blade',owner:1}}`, `{type:'strike',strike:{shape:'circle',kind:'blade',owner:1,heavy:true}}`, `{type:'strike',strike:{shape:'circle',kind:'lightning',owner:0}}`,
  `{type:'stagger',enemy:1}`, `{type:'rest',shrine:0}`, `{type:'tribulation'}`, `{type:'tribulationFailed'}`, `{type:'breakthrough',realm:1}`,
  `{type:'fly',on:true}`, `{type:'fly',on:false}`, `{type:'bossStart'}`, `{type:'bossPhase',phase:1}`, `{type:'bossDown'}`, `{type:'talk',name:'',lines:[]}`, `{type:'notice',text:''}`, `{type:'died'}`, `{type:'respawn'}`, `{type:'travel',region:'farbank'}`,
];
const sheet = `(w, t, first) => {
  const list = [${SHEET.join(',')}];
  const p = w.player;
  if (first) { w.enemies.splice(1); window.sheetNext = 0; }
  const foe = w.enemies[0];
  foe.id = 1; foe.x = p.x + 2; foe.z = p.z; foe.y = p.y;
  if (t < window.sheetNext * 2.5 + 0.3 || window.sheetNext >= list.length) return [];
  const e = list[window.sheetNext++];
  if (e.type === 'strike') Object.assign(e.strike, { x: p.x + 1, y: p.y, z: p.z, size: 3 });
  if (e.type === 'hit') { e.x = p.x + 2; e.z = p.z; }
  return [e];
}` as unknown as Scene['each'];

const boss = (phase: number) => `(w) => {
  const p = w.player; p.x = 28; p.z = -145; p.y = 118;
  if (!w.boss) { w.enemies = []; const enemy = w.spawn('abbot', 28, -158, 120); enemy.alert = true; w.boss = { enemy, phase: ${phase}, floor: 31 }; }
}` as unknown as Scene['each'];

const SCENES: Scene[] = [
  { name: 'events', seconds: SHEET.length * 2.5 + 3, dry: true, each: sheet },
  { name: 'village', seconds: 90, each: still(0, 170) },
  { name: 'forest', seconds: 90, each: still(-90, 58) },
  { name: 'stairs', seconds: 90, realm: 1, each: still(-63, -85) },
  { name: 'lake', seconds: 90, realm: 2, each: still(122, 45) },
  { name: 'waterfall', seconds: 20, realm: 2, each: still(150, 33) },
  {
    name: 'fight', seconds: 60,
    // Calm, then a fight from 8 to 45 seconds, then calm again.
    each: ((w, t, first) => {
      if (first) { w.enemies.splice(3); w.player.x = -20; w.player.z = 118; w.player.y = w.floor(-20, 118, 200); }
      for (const e of w.enemies) { e.x = w.player.x + 5; e.z = w.player.z + 3; e.alert = t > 8 && t < 45; }
    }) as Scene['each'],
  },
  { name: 'storm', seconds: 24, each: ((w, t) => { w.enemies = []; w.tribulation = t < 20 ? { t, dur: 20, next: 99, shrine: 0, count: 0 } : null; }) as Scene['each'] },
  { name: 'boss1', seconds: 50, realm: 3, each: boss(0) },
  { name: 'boss2', seconds: 50, realm: 3, each: boss(1) },
  { name: 'boss3', seconds: 50, realm: 3, each: boss(2) },
  { name: 'gorge-town', seconds: 90, region: 'farbank', each: still(-30, -58) },
  { name: 'gorge-landing', seconds: 60, region: 'farbank', each: still(-200, -36) },
  { name: 'gorge-terraces', seconds: 60, region: 'farbank', each: still(104, -52) },
  { name: 'gorge-bell', seconds: 60, region: 'farbank', each: still(6, 96) },
  { name: 'gorge-tower', seconds: 60, region: 'farbank', each: still(180, -138) },
  {
    name: 'gorge-bridge', seconds: 50, region: 'farbank',
    // Walks over the long bridge, stops in the middle, and runs on.
    each: ((w, t) => {
      const p = w.player;
      const speed = t < 14 ? 4.6 : t < 22 ? 0 : 8;
      p.z = -114 + (t < 14 ? t * 4.6 : t < 22 ? 64.4 : 64.4 + (t - 22) * 8);
      p.x = -64; p.y = w.floor(-64, p.z, 60); p.vx = 0; p.vz = speed; p.yaw = 0; p.grounded = true; p.state = 'move';
      if (p.z > 60) p.vz = 0;
    }) as Scene['each'],
  },
  {
    name: 'gorge-beacons', seconds: 75, realm: 3, region: 'farbank',
    // Lights all five from one place, 12 seconds apart, and then flies.
    each: ((w, t) => {
      const p = w.player;
      const b = w.region.beacons![1];
      p.x = b.x - 3; p.z = b.z; p.y = w.terrain.height(p.x, p.z);
      if (t > 66) p.state = 'fly';
      const n = Math.floor(t / 12);
      if (n > 4 || t < n * 12 + 1 || w.litBeacons.size > n) return [];
      w.litBeacons.add([1, 0, 2, 3, 4][n]);
      const lit: GameEvent = { type: 'beacon', id: b.id, x: b.x, y: p.y + 4, z: b.z };
      // The third beacon also makes the realm full.
      return n === 2 ? [lit, { type: 'full' }] : [lit];
    }) as Scene['each'],
  },
  {
    name: 'gorge-powers', seconds: 60, realm: 5, region: 'farbank',
    // Steps between two lamps six times, paints a bridge and waits on it, then breaks through twice.
    each: ((w, t, first) => {
      const p = w.player;
      const state = window as unknown as { done: number };
      if (first) {
        state.done = 0;
        Object.assign(p, { x: 6, z: 104, y: w.floor(6, 104, 60) });
      }
      const due = (n: number, at: number) => state.done === n && t >= at && ++state.done > 0;
      for (let i = 0; i < 6; i++) {
        const side = i % 2 ? -30 : 30;
        if (due(i * 2, 2 + i * 1.4)) return [{ type: 'echo', x: p.x, y: p.y, z: p.z, toX: p.x + side, toY: p.y + 6, toZ: p.z }];
        if (due(i * 2 + 1, 2.4 + i * 1.4)) return [{ type: 'echoed' }];
      }
      w.events = [];
      if (due(12, 14)) w.paint(0, 0);
      for (const b of w.painted) if ((b.t += 1 / 60) > 8) {
        w.painted = [];
        return [{ type: 'faded', bridge: b }];
      }
      if (due(13, 28)) return [{ type: 'breakthrough', realm: 4 }];
      if (due(14, 40)) return [{ type: 'breakthrough', realm: 5 }];
      return w.events;
    }) as Scene['each'],
  },
  {
    name: 'gorge-travel', seconds: 45, realm: 3,
    // Ten seconds of the village, the crossing, and the landing.
    each: ((w, t, first) => {
      w.events = [];
      if (first) w.crossing = null;
      if (t < 10 || w.region.id === 'farbank') return [];
      if (!w.crossing) {
        w.crossing = { to: 'farbank', left: 2.2 };
        return [{ type: 'depart', to: 'farbank' }];
      }
      if (t < 12.2) return [];
      w.travel('farbank');
      return w.events;
    }) as Scene['each'],
  },
  { name: 'play-start', seconds: 120, bot: 'steady' },
  { name: 'play-stairs', seconds: 90, realm: 1, shrine: 0, bot: 'steady' },
  { name: 'play-boss', seconds: 120, realm: 3, shrine: 2, bot: 'steady' },
];

const server = await createServer({ server: { port: 0 }, logLevel: 'error' });
await server.listen();
const base = `http://localhost:${(server.httpServer!.address() as { port: number }).port}`;
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
mkdirSync(folder, { recursive: true });
if ('events'.includes(only)) writeFileSync(`${folder}/events.txt`, SHEET.map((s, i) => `${(i * 2.5 + 0.3).toFixed(1)} ${s.replace(/type:|[{}']/g, '')}`).join('\n'));

async function render(s: Scene) {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  // tsx leaves calls to __name in the functions it hands over.
  await page.route('**/listen', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><script>var __name = (f) => f</script>' }));
  await page.goto(`${base}/listen`);
  const each = s.each ? String(s.each) : 'null';
  const data = (await page.evaluate(`(${record})(${JSON.stringify({ ...s, each: undefined })}, ${each}, ${RATE})`)) as { wav: string; note: string };
  writeFileSync(`${folder}/${s.name}.wav`, Buffer.from(data.wav, 'base64'));
  console.log(`${s.name}: ${s.seconds}s ${data.note}`);
  await page.close();
}

// Longest first, three at a time.
const queue = SCENES.filter((s) => s.name.includes(only)).sort((a, b) => b.seconds - a.seconds);
await Promise.all([0, 1, 2].map(async () => {
  for (let s = queue.shift(); s; s = queue.shift()) await render(s);
}));
await browser.close();
await server.close();

/** Runs in the page. The game's sound is given an offline context in place of the speakers. */
async function record(s: Scene, each: Scene['each'] | null, rate: number) {
  const load = (path: string) => import(/* @vite-ignore */ path);
  const { Sound } = await load('/src/audio.ts');
  const { World } = await load('/src/sim/world.ts');
  const { Bot, SKILLS } = await load('/src/sim/bot.ts');
  // The same dice on every run, so that two versions can be compared.
  let seed = 7;
  Math.random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const ctx = new OfflineAudioContext(2, rate * s.seconds, rate);
  Object.defineProperty(ctx, 'state', { get: () => 'running' });
  Object.assign(window, { AudioContext: function () { return ctx; } });
  const w: World = new World(3, { version: 1, realm: s.realm ?? 0, essence: 0, herbs: 5, shrine: s.shrine ?? -1, lotuses: [], bossDown: false, met: true, time: 0, region: s.region });
  const bot = s.bot ? new Bot(w, SKILLS[s.bot]) : null;
  const sound: Sound = new Sound();
  sound.start();
  let ticks = 0;
  let spent = 0;
  let worst = 0;
  const heard: Record<string, number> = {};
  const tick = () => {
    if (bot) w.step(bot.think());
    const events = each?.(w, ctx.currentTime, !ticks) ?? (bot ? w.events : []);
    for (const e of events) heard[e.type] = (heard[e.type] ?? 0) + 1;
    const t0 = performance.now();
    sound.play(events, w);
    if (!s.dry) sound.update(w, w.player.yaw);
    const took = performance.now() - t0;
    spent += took;
    // The first two seconds make the instruments, a little on each tick.
    if (ctx.currentTime > 2) worst = Math.max(worst, took);
    ticks++;
    const next = ctx.currentTime + 1 / 60;
    if (next < s.seconds - 0.02) void ctx.suspend(next).then(tick);
    if (ticks > 1) void ctx.resume();
  };
  tick();
  const out = await ctx.startRendering();
  const n = out.length;
  const bytes = new DataView(new ArrayBuffer(44 + n * 8));
  const text = (o: number, v: string) => [...v].forEach((c, i) => bytes.setUint8(o + i, c.charCodeAt(0)));
  text(0, 'RIFF'); bytes.setUint32(4, 36 + n * 8, true); text(8, 'WAVEfmt ');
  bytes.setUint32(16, 16, true); bytes.setUint16(20, 3, true); bytes.setUint16(22, 2, true);
  bytes.setUint32(24, rate, true); bytes.setUint32(28, rate * 8, true); bytes.setUint16(32, 8, true); bytes.setUint16(34, 32, true);
  text(36, 'data'); bytes.setUint32(40, n * 8, true);
  const [l, r] = [out.getChannelData(0), out.getChannelData(1)];
  for (let i = 0; i < n; i++) {
    bytes.setFloat32(44 + i * 8, l[i], true);
    bytes.setFloat32(48 + i * 8, r[i], true);
  }
  const url = await new Promise<string>((done) => {
    const f = new FileReader();
    f.onload = () => done(f.result as string);
    f.readAsDataURL(new Blob([bytes.buffer]));
  });
  const list = Object.entries(heard).map(([k, v]) => `${k} ${v}`).join(', ');
  return { wav: url.slice(url.indexOf(',') + 1), note: `| script ${(spent / ticks).toFixed(2)} ms a tick, worst ${worst.toFixed(0)} ms | ${list}` };
}
