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
  region?: 'valley' | 'farbank' | 'inkstone';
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
  `{type:'fly',on:true}`, `{type:'fly',on:false}`, `{type:'bossStart'}`, `{type:'bossPhase',phase:1}`, `{type:'bossDown'}`, `{type:'talk',name:'',han:'',lines:[]}`, `{type:'notice',text:''}`, `{type:'died'}`, `{type:'respawn'}`, `{type:'travel',region:'farbank'}`,
];
/** The same for the gorge. `by` says whose attack it is. */
const windup = (by: string, name: string, wait: number, heavy = false) => `{type:'windup',enemy:1,name:'${name}',by:'${by}',wait:${wait},heavy:${heavy}}`;
const blow = (by: string, shape: string, size: number, heavy = false) => `{type:'strike',by:'${by}',strike:{shape:'${shape}',kind:'blade',owner:1,size:${size},heavy:${heavy}}}`;
const GORGE_SHEET: string[] = [
  ...['snuffer', 'moth', 'husk'].map((by) => `{type:'alert',enemy:1,by:'${by}'}`),
  windup('snuffer', 'hook', 0.85), blow('snuffer', 'line', 6), windup('snuffer', 'douse', 1.1, true), blow('snuffer', 'circle', 4.4, true),
  windup('moth', 'dive', 0.65), blow('moth', 'line', 8), windup('moth', 'dust', 0.8), blow('moth', 'circle', 3.6),
  windup('husk', 'gaze', 0.95), `{type:'shoot',kind:'orb',by:'husk'}`, windup('husk', 'flare', 1, true), blow('husk', 'circle', 4.2, true),
  ...['snuffer', 'moth', 'husk'].map((by) => `{type:'hit',by:'${by}',enemy:1,heavy:false,killed:true,x:0,y:0,z:0,damage:10}`),
  windup('lastlamp', 'sweep', 0.62), blow('lastlamp', 'arc', 5.4), windup('lastlamp', 'lance', 0.75), blow('lastlamp', 'line', 12), windup('lastlamp', 'wheel', 0.8), blow('lastlamp', 'circle', 5.6),
  windup('lastlamp', 'toll', 1.05, true), blow('lastlamp', 'circle', 7.5, true), windup('lastlamp', 'lamps', 0.9), blow('lastlamp', 'circle', 2.3),
  `{type:'bossStart'}`, `{type:'bossPhase',phase:1}`, `{type:'bossPhase',phase:2}`,
];
const INK_SHEET: string[] = [
  ...['draft', 'blot', 'droplet', 'sealer'].map((by) => `{type:'alert',enemy:1,by:'${by}'}`),
  windup('draft', 'slash', 0.62), blow('draft', 'arc', 3), `{type:'pass',by:'draft',enemy:1}`,
  windup('blot', 'leap', 1), blow('blot', 'circle', 3.4), windup('blot', 'spit', 0.8), `{type:'shoot',kind:'orb',by:'blot'}`, windup('droplet', 'leap', 0.85), blow('droplet', 'circle', 2.3),
  windup('sealer', 'stamp', 1.15, true), blow('sealer', 'circle', 5, true), windup('sealer', 'shove', 0.85), blow('sealer', 'arc', 4.8),
  ...['draft', 'blot', 'droplet', 'sealer'].map((by) => `{type:'hit',by:'${by}',enemy:1,heavy:false,killed:true,x:0,y:0,z:0,damage:10}`),
  ...([['cut', 0.6], ['cut1', 0.42], ['cut2', 0.6]] as const).flatMap(([name, wait]) => [windup('copyist', name, wait), blow('copyist', 'arc', 4.8)]),
  windup('copyist', 'crescent', 0.75), `{type:'shoot',kind:'crescent',by:'copyist'}`, windup('copyist', 'ripple', 1, true), blow('copyist', 'circle', 7.5, true),
  windup('copyist', 'rain', 0.9), blow('copyist', 'circle', 2.6), windup('copyist', 'echo', 0.8), blow('copyist', 'line', 17), windup('copyist', 'stroke', 1.35, true), blow('copyist', 'line', 44, true),
  `{type:'ride',on:true}`, `{type:'launch',speed:14}`, `{type:'launch',speed:42}`, `{type:'ride',on:false}`,
  `{type:'bossStart'}`, `{type:'bossPhase',phase:1}`, `{type:'bossPhase',phase:2}`, `{type:'breakthrough',realm:7}`,
];
/** The moves of a master, and all five cuts. */
const MOVES_SHEET: string[] = [
  ...[0, 1, 2, 3, 4].map((n) => `{type:'swing',combo:${n}}`), `{type:'shadow',x:0,y:0,z:0,yaw:0,enemy:1}`, `{type:'flash',x:0,y:0,z:0,toX:0,toY:0,toZ:0}`,
  `{type:'rise'}`, `{type:'lifted',enemy:1}`, ...[0, 1, 2].map((n) => `{type:'air',combo:${n}}`), `{type:'tread',enemy:1}`, `{type:'intentFull'}`,
  `{type:'stem',stem:0}`, `{type:'fling',stem:0}`, `{type:'swift'}`, `{type:'yield',by:'bandit',enemy:1,text:''}`, `{type:'yield',by:'wolf',enemy:1,text:''}`, `{type:'spared',by:'bandit',enemy:1,text:''}`, `{type:'essence',amount:6}`, `{type:'insight',amount:6}`,
  `{type:'talk',name:'Rong, night watchman',han:'',lines:[]}`, `{type:'read',id:'',first:false}`, `{type:'read',id:'',first:true}`,
  `{type:'finish',enemy:1}`, `{type:'finished',enemy:1,x:0,y:0,z:0}`, `{type:'art'}`, ...[0, 5].map((n) => `{type:'artWave',n:${n}}`), `{type:'artEnd'}`, `{type:'bossDown'}`,
];
const DUEL_SHEET: string[] = [
  windup('leisandan', 'sweep', 0.7), blow('leisandan', 'arc', 4.4), windup('leisandan', 'load', 0.85), blow('leisandan', 'line', 7), windup('leisandan', 'drop', 1.1, true), blow('leisandan', 'circle', 4.6, true),
  windup('kuzhu', 'brush', 0.5), blow('kuzhu', 'arc', 3.8), windup('kuzhu', 'gust', 0.85), blow('kuzhu', 'line', 14), windup('kuzhu', 'leaves', 0.95), blow('kuzhu', 'circle', 5),
  windup('yanjiu', 'slash', 0.45), blow('yanjiu', 'arc', 3), windup('yanjiu', 'leap', 0.8), blow('yanjiu', 'circle', 2.8), windup('yanjiu', 'cord', 0.65), blow('yanjiu', 'line', 9.5),
  windup('liuwuxian', 'note', 0.5), blow('liuwuxian', 'arc', 3.6), windup('liuwuxian', 'draw', 1.1), blow('liuwuxian', 'line', 12), windup('liuwuxian', 'hush', 1.15, true), blow('liuwuxian', 'circle', 5.5, true),
  windup('lubushu', 'heng', 0.85), blow('lubushu', 'line', 15), windup('lubushu', 'pie', 0.65), blow('lubushu', 'arc', 4.8), windup('lubushu', 'leap', 0.95), blow('lubushu', 'circle', 3.4),
  ...['Iron Shoulder Lei Shan', 'Abbess Kuzhu', 'Night Swallow Yan Jiu', 'Zither Ghost Liu Wuxian', 'Iron Brush Lu Bushu'].map((name) => `{type:'talk',name:'${name}',han:'',lines:[]}`),
  `{type:'hit',by:'kuzhu',enemy:1,heavy:true,killed:true,x:0,y:0,z:0,damage:20}`, `{type:'sweep'}`, `{type:'leaves',x:0,z:0,yaw:0}`, `{type:'duel',id:'kuzhu'}`, `{type:'duelWon',id:'kuzhu',first:false}`, `{type:'duelLost',id:'kuzhu'}`,
];
const sheet = (list: string[]) => `(w, t, first) => {
  const list = [${list.join(',')}];
  const p = w.player;
  if (first) { w.enemies.splice(1); window.sheetNext = 0; }
  const foe = w.enemies[0];
  foe.id = 1; foe.x = p.x + 2; foe.z = p.z; foe.y = p.y;
  if (t < window.sheetNext * 2.5 + 0.3 || window.sheetNext >= list.length) return [];
  const e = list[window.sheetNext++];
  if (e.by) Object.assign(foe, { kind: e.by, windup: e.wait, attack: { name: e.name ?? foe.attack?.name, heavy: e.heavy } });
  if (e.type === 'strike') e.strike = { size: 3, ...e.strike, x: p.x + 1, y: p.y, z: p.z };
  if (e.type === 'hit' || e.type === 'leaves') { e.x = p.x + 2; e.z = p.z; }
  return [e];
}` as unknown as Scene['each'];

const boss = (phase: number) => `(w) => {
  const p = w.player; p.x = 28; p.z = -145; p.y = 118;
  if (!w.boss) { w.enemies = []; const enemy = w.spawn('abbot', 28, -158, 120); enemy.alert = true; w.boss = { enemy, phase: ${phase}, floor: 31 }; }
}` as unknown as Scene['each'];

const lamplighter = (phase: number) => `(w) => {
  const p = w.player; p.x = 180; p.z = -136; p.y = 67;
  if (!w.boss) { w.enemies = []; const enemy = w.spawn('lastlamp', 184, -148, 70); enemy.alert = true; w.boss = { enemy, phase: ${phase}, floor: 13 }; }
}` as unknown as Scene['each'];

const copyist = (phase: number) => `(w) => {
  const p = w.player; p.x = 0; p.z = -4; p.y = 84;
  if (!w.boss) { w.enemies = []; const enemy = w.spawn('copyist', 2, -17, 86); enemy.alert = true; w.boss = { enemy, phase: ${phase}, floor: 13 }; }
}` as unknown as Scene['each'];

/** A master stands before the player: at ease, in earnest from 30 seconds, beaten at 46, and the book at 48.6. */
const duel = (name: string, id: string) => `(w, t, first) => {
  const p = w.player; const m = w.masters.find((o) => o.id === '${id}');
  if (first) { window.done = 0; w.enemies = []; p.x = m.x + 3; p.z = m.z; p.y = w.floor(p.x, p.z, 200); w.talked.set('${id}', 1); return []; }
  if (t > 4 && !window.done) { window.done = 1; w.events = []; w.interact(); if (!w.duel) console.error('no duel ${name}'); return w.events; }
  if (!w.duel) return [];
  const { enemy } = w.duel;
  if (t > 30) enemy.hp = enemy.maxHp / 4;
  if (t > 46 && window.done === 1) { window.done = 2; w.duel.won = 0; return []; }
  if (t > 48.6) { w.duel = null; w.enemies = []; return [{ type: 'duelWon', id: '${id}', first: true }]; }
  return [];
}` as unknown as Scene['each'];

const SCENES: Scene[] = [
  { name: 'duel-events', seconds: DUEL_SHEET.length * 2.5 + 5, dry: true, each: sheet(DUEL_SHEET) },
  { name: 'duel-lei', seconds: 58, each: duel('lei', 'leisandan') },
  { name: 'duel-kuzhu', seconds: 58, each: duel('kuzhu', 'kuzhu') },
  { name: 'duel-yan', seconds: 58, region: 'farbank', each: duel('yan', 'yanjiu') },
  { name: 'duel-liu', seconds: 58, region: 'farbank', each: duel('liu', 'liuwuxian') },
  { name: 'duel-lu', seconds: 58, region: 'inkstone', each: duel('lu', 'lubushu') },
  { name: 'events', seconds: SHEET.length * 2.5 + 3, dry: true, each: sheet(SHEET) },
  { name: 'gorge-events', seconds: GORGE_SHEET.length * 2.5 + 3, dry: true, region: 'farbank', each: sheet(GORGE_SHEET) },
  { name: 'ink-events', seconds: INK_SHEET.length * 2.5 + 3, dry: true, region: 'inkstone', each: sheet(INK_SHEET) },
  {
    name: 'moves-wall', seconds: 14,
    // A run along a wall on the left, one straight up, and a kick away from each.
    each: ((w, t, first) => {
      const p = w.player;
      const state = window as unknown as { done: number };
      if (first) state.done = 0;
      const due = (n: number, at: number) => state.done === n && t >= at && ++state.done > 0;
      w.enemies = [];
      if (due(0, 3)) {
        Object.assign(p, { state: 'wall', side: 1 });
        return [{ type: 'wall', side: 1 }];
      }
      if (due(2, 8)) {
        Object.assign(p, { state: 'wall', side: 0 });
        return [{ type: 'wall', side: 0 }];
      }
      if (due(1, 3.95) || due(3, 8.5)) {
        p.state = 'move';
        p.grounded = false;
        return [{ type: 'jump', second: true }];
      }
    }) as Scene['each'],
  },
  {
    name: 'moves-bamboo', seconds: 24, realm: 1,
    // A swift run, then a flight from stem to stem with the leap held down.
    each: ((w, t, first) => {
      const p = w.player;
      if (first) Object.assign(p, { x: -90, z: 80, y: w.floor(-90, 80, 200), yaw: Math.PI });
      w.enemies = [];
      const input = { mx: 0, mz: t > 3 ? -1 : 0, yaw: 0, pitch: 0, sprint: t > 3, swift: t > 3, guard: false, jumpHeld: false, jump: false, attack: false, attackHeld: false, dodge: false, heal: false, interact: false, fly: false, echo: false, paint: false, art: false, technique: 0 };
      if (t > 6) {
        input.jump = p.state === 'move' && (p.grounded || w.stemNear(p.x, p.z, 1.9, p.stem) !== null);
        input.jumpHeld = p.state !== 'stem' || p.t < 0.55;
      }
      w.step(input as unknown as Parameters<World['step']>[0]);
      return w.events;
    }) as Scene['each'],
  },
  { name: 'moves-events', seconds: MOVES_SHEET.length * 2.5 + 5, dry: true, each: sheet(MOVES_SHEET) },
  {
    name: 'moves-duel', seconds: 45, realm: 3,
    // Real moves at their real pace, against bandits who do not die: Ink Shadow and flash, five forms, Rising Dragon, the finisher, and the great art.
    each: ((w, t, first) => {
      const p = w.player;
      const state = window as unknown as { done: number };
      if (first) {
        state.done = 0;
        Object.assign(p, { x: -20, z: 118, y: w.floor(-20, 118, 200), yaw: 0 });
        w.enemies.splice(0);
        for (const x of [-20, -17]) w.spawn('bandit', x, 121, w.floor(x, 121, 200)).alert = true;
      }
      const [foe] = w.enemies;
      for (const e of w.enemies) e.hp = e.maxHp = 9999;
      p.hp = 9999;
      p.qi = 0;
      const input = { mx: 0, mz: 0, yaw: 0, pitch: 0, sprint: false, guard: false, jumpHeld: false, jump: false, attack: false, attackHeld: false, dodge: false, heal: false, interact: false, fly: false, echo: false, paint: false, art: false, technique: 0 };
      const due = (n: number, at: number) => state.done === n && t >= at && ++state.done > 0;
      const back = () => {
        w.enemies.forEach((e, i) => Object.assign(e, { state: 'chase', t: 0, poise: 0, rest: 1, x: -20 + i * 3, z: 121, y: w.floor(-20 + i * 3, 121, 200) }));
        Object.assign(p, { x: -20, z: 118, yaw: 0 });
      };
      // Tries until one of the dodges is late enough.
      if (state.done === 0 && t > 8) {
        if (w.slow > 0) state.done = 1;
        else if (p.state === 'move') input.dodge = w.enemies.some((e) => e.state === 'windup' && e.windup - e.t < 0.1 && Math.hypot(e.x - p.x, e.z - p.z) < 3);
      }
      if (w.slow > 0 && w.slow < 0.7 && p.flash > 0) input.attack = true;
      if (t > 14 && t < 17.4) input.attack = Math.floor(t * 60) % 6 === 0;
      if (due(1, 14)) back();
      if (due(2, 19)) {
        back();
        input.attack = true;
      }
      if (t > 19 && t < 19.5) input.attackHeld = true;
      if (t > 19.7 && t < 21) input.attack = Math.floor(t * 60) % 6 === 0;
      if (due(3, 25)) {
        back();
        w.stagger(foe);
      }
      if (due(4, 25.4)) input.attack = true;
      if (due(5, 31)) w.gainIntent(100);
      if (due(6, 33)) {
        back();
        input.art = true;
      }
      w.step(input as unknown as Parameters<World['step']>[0]);
      return w.events;
    }) as Scene['each'],
  },
  {
    name: 'moves-slow', seconds: 30,
    // Only the music of a fight, while time slows for 1.2 seconds, five times over.
    each: ((w, t, first) => {
      if (first) { w.enemies.splice(3); w.player.x = -20; w.player.z = 118; w.player.y = w.floor(-20, 118, 200); }
      for (const e of w.enemies) { e.x = w.player.x + 5; e.z = w.player.z + 3; e.alert = true; }
      w.slow = t > 10 && t < 30 ? 1.2 - (t % 4) : 0;
    }) as Scene['each'],
  },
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
  { name: 'storm', seconds: 24, each: ((w, t) => { w.enemies = []; w.tribulation = t < 20 ? { t, dur: 20, next: 99, shrine: 0, count: 0, gate: false, trial: 0, trail: [] } : null; }) as Scene['each'] },
  { name: 'boss1', seconds: 50, realm: 3, each: boss(0) },
  { name: 'boss2', seconds: 50, realm: 3, each: boss(1) },
  { name: 'boss3', seconds: 50, realm: 3, each: boss(2) },
  { name: 'gorge-town', seconds: 90, region: 'farbank', each: still(-30, -58) },
  { name: 'gorge-landing', seconds: 60, region: 'farbank', each: still(-200, -36) },
  { name: 'gorge-terraces', seconds: 60, region: 'farbank', each: still(104, -52) },
  { name: 'gorge-bell', seconds: 60, region: 'farbank', each: still(6, 96) },
  { name: 'gorge-tower', seconds: 60, region: 'farbank', each: still(180, -138) },
  {
    name: 'gorge-fight', seconds: 60, region: 'farbank',
    // As in the valley: calm, a fight from 8 to 45 seconds, and calm.
    each: ((w, t, first) => {
      const p = w.player;
      if (first) { w.enemies.splice(3); p.x = 98; p.z = -52; p.y = w.floor(98, -52, 60); }
      for (const e of w.enemies) { e.x = p.x + 5; e.z = p.z + 3; e.alert = t > 8 && t < 45; }
    }) as Scene['each'],
  },
  { name: 'gorge-boss1', seconds: 50, realm: 5, region: 'farbank', each: lamplighter(0) },
  { name: 'gorge-boss2', seconds: 50, realm: 5, region: 'farbank', each: lamplighter(1) },
  { name: 'gorge-boss3', seconds: 50, realm: 5, region: 'farbank', each: lamplighter(2) },
  {
    name: 'gorge-play-boss', seconds: 150, realm: 5, region: 'farbank', bot: 'steady',
    // The whole fight, from the first gong to the lit tower. She is weakened, so that it fits.
    each: ((w, _t, first) => {
      const p = w.player;
      if (first) {
        for (const b of w.region.beacons!) w.litBeacons.add(b.id);
        w.enemies = [];
        p.x = 178; p.z = -134; p.y = w.floor(178, -134, 80);
      }
      if (w.boss) {
        const { enemy } = w.boss;
        if (enemy.maxHp > 4000) enemy.hp = enemy.maxHp = 4000;
        p.hp = Math.max(p.hp, 60);
      }
      return w.events;
    }) as Scene['each'],
  },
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
  { name: 'ink-wayhouse', seconds: 60, region: 'inkstone', each: still(-22, 146) },
  { name: 'ink-shore', seconds: 60, region: 'inkstone', each: still(20, 76) },
  { name: 'ink-slope', seconds: 60, region: 'inkstone', each: still(178, 30) },
  { name: 'ink-studio', seconds: 60, region: 'inkstone', each: still(-18, -160) },
  { name: 'ink-stick', seconds: 60, region: 'inkstone', each: still(0, -2) },
  {
    name: 'ink-ride', seconds: 40, realm: 6, region: 'inkstone',
    // Down the long slope from the shoulder, really ridden: towards the lake, with a leap on the way.
    each: ((w, t, first) => {
      const p = w.player;
      if (first) Object.assign(p, { x: 178, z: -58, y: w.floor(178, -58, 200), yaw: -1.4 });
      w.enemies = [];
      const input = { mx: t < 3 ? 0 : -0.97, mz: t < 3 ? 0 : 0.24, sprint: false, jump: t > 6 && t < 6.03, attack: false, dodge: false, guard: t > 16, fly: t > 3 && t < 3.01 && p.state !== 'ride', heal: false, interact: false, lockOn: false, technique: 0, echo: false, paint: false, yaw: -1.4 };
      w.step(input as unknown as Parameters<World['step']>[0]);
      return w.events;
    }) as Scene['each'],
  },
  {
    name: 'ink-fight', seconds: 60, region: 'inkstone',
    each: ((w, t, first) => {
      const p = w.player;
      if (first) { w.enemies.splice(3); p.x = 150; p.z = 66; p.y = w.floor(150, 66, 100); }
      for (const e of w.enemies) { e.x = p.x + 5; e.z = p.z + 3; e.alert = t > 8 && t < 45; }
    }) as Scene['each'],
  },
  { name: 'ink-boss1', seconds: 50, realm: 7, region: 'inkstone', each: copyist(0) },
  { name: 'ink-boss2', seconds: 50, realm: 7, region: 'inkstone', each: copyist(1) },
  { name: 'ink-boss3', seconds: 50, realm: 7, region: 'inkstone', each: copyist(2) },
  {
    name: 'ink-play-boss', seconds: 150, realm: 7, region: 'inkstone', bot: 'steady',
    // The whole fight and what follows it. He is weakened, so that it fits.
    each: ((w, _t, first) => {
      const p = w.player;
      if (first) {
        w.enemies = [];
        p.x = 0; p.z = 0; p.y = w.floor(0, 0, 100);
      }
      if (w.boss) {
        const { enemy } = w.boss;
        if (enemy.maxHp > 7000) enemy.hp = enemy.maxHp = 7000;
        p.hp = Math.max(p.hp, 100);
      }
      return w.events;
    }) as Scene['each'],
  },
  {
    name: 'play-duel', seconds: 100, realm: 2, bot: 'steady',
    // A whole duel with Iron Shoulder Lei Shan, fought out by a bot, and the book if it wins.
    each: ((w, _t, first) => {
      if (first) {
        const m = w.masters.find((o) => o.id === 'leisandan')!;
        Object.assign(w.player, { x: m.x, z: m.z - 2, y: w.floor(m.x, m.z - 2, 60) });
        w.talked.set('leisandan', 1);
        w.interact();
      }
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
for (const [name, list] of [['events', SHEET], ['gorge-events', GORGE_SHEET], ['ink-events', INK_SHEET], ['moves-events', MOVES_SHEET], ['duel-events', DUEL_SHEET]] as const)
  if (name.includes(only)) writeFileSync(`${folder}/${name}.txt`, list.map((s, i) => `${(i * 2.5 + 0.3).toFixed(1)} ${s.replace(/type:|[{}']/g, '')}`).join('\n'));

async function render(s: Scene) {
  const page = await browser.newPage();
  page.on('console', (m) => m.type() === 'error' && console.log('error', m.text()));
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
  const { GorgeBot } = await load('/src/sim/gorgebot.ts');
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
  const bot = s.bot ? new (s.region === 'farbank' ? GorgeBot : Bot)(w, SKILLS[s.bot]) : null;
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
    for (const e of events) if (/^boss/.test(e.type)) heard[`${e.type} at ${ctx.currentTime.toFixed(0)}s`] = 1;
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
