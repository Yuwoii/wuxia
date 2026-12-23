/** Draws pose sheets to shots/: tsx tools/studio/sheets.ts [name ...] */
import { mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';
import { openPage } from '../shots';
import type { Shot } from './studio';

const times = (base: Shot, list: number[]): Shot[] => list.map((t) => ({ ...base, t }));
const cast = ['player', 'bandit', 'archer', 'wraith', 'shade', 'abbot', 'guardian', 'elder', 'ferryman', 'healer'];
const cut = [0.03, 0.07, 0.1, 0.13, 0.17, 0.22, 0.3, 0.4];

const SHEETS: Record<string, [columns: number, shots: Shot[], size?: number]> = {
  cast: [5, cast.flatMap((who) => [{ who, t: 0.5 }]).concat(cast.map((who) => ({ who, t: 0.5, view: Math.PI - 0.5 }))), 400],
  close: [4, [0, 0.8, 1.6, 3.14].map((view) => ({ who: 'player', view, t: 0.5 })).concat([0, 0.8, 1.6, 3.14].map((view) => ({ who: 'player', view, t: 0.5, zoom: 3, height: 1.5 })) as never), 480],
  gorge: [4, ['lamplighter', 'tea', 'bridgekeeper'].flatMap((who) => [
    { who, t: 0.5, region: 'farbank' as const, zoom: 0.85 }, { who, t: 0.5, view: 2.5, region: 'farbank' as const, zoom: 0.85 }, { who, t: 0.5, view: 0.3, zoom: 2.6, height: 1.5, region: 'farbank' as const }, { who, t: 0.5 },
  ]), 400],
  gorgefoes: [6, [
    ...['snuffer', 'lastlamp', 'moth', 'husk'].flatMap((who): Shot[] => [{ who, state: 'idle', t: 0.5 }, { who, state: 'idle', t: 0.5, view: 2.6 }, { who, fight: true, t: 0.5 }, { who, speed: 3, t: 0.5, view: 1.4 }, { who, state: 'stagger', t: 0.3 }, { who, state: 'dead', t: 1.3 }]),
  ].map((s) => ({ ...s, zoom: 0.6, region: 'farbank' as const })), 300],
  gorgeblows: [6, ([['snuffer', 'hook'], ['snuffer', 'reap'], ['snuffer', 'douse'], ['lastlamp', 'sweep'], ['lastlamp', 'lance'], ['lastlamp', 'wheel'], ['lastlamp', 'toll'], ['lastlamp', 'lamps'], ['moth', 'dive'], ['moth', 'dust'], ['husk', 'gaze'], ['husk', 'flare']] as const)
    .flatMap(([who, what]): Shot[] => [...times({ who, state: 'windup', what }, [0.3, 0.6]), ...times({ who, state: 'recover', what }, [0.02, 0.08, 0.2, 0.45])]).map((s) => ({ ...s, zoom: 0.72, view: 0.9, region: 'farbank' as const })), 260],
  inkfoes: [6, [
    ...['draft', 'blot', 'droplet', 'sealer', 'copyist'].flatMap((who): Shot[] => [{ who, state: 'idle', t: 0.5 }, { who, state: 'idle', t: 0.5, view: 2.6 }, { who, fight: true, t: 0.5 }, { who, speed: 3, t: 0.5, view: 1.4 }, { who, state: 'stagger', t: 0.3 }, { who, state: 'dead', t: who === 'copyist' ? 2 : 1 }]),
  ].map((s) => ({ ...s, zoom: 0.8, region: 'inkstone' as const })), 300],
  inkclose: [4, ([{ who: 'draft', fight: true, t: 0.5 }, { who: 'draft', state: 'windup', what: 'slash', t: 0.45 }, { who: 'blot', fight: true, t: 0.5 }, { who: 'blot', state: 'dead', t: 0.8 }, { who: 'sealer', fight: true, t: 0.5 }, { who: 'copyist', fight: true, t: 0.5 }, { who: 'copyist', state: 'windup', what: 'stroke', t: 0.6 }, { who: 'copyist', state: 'dead', t: 2.2 }] as Shot[]).map((s) => ({ ...s, zoom: 1.5, region: 'inkstone' as const })), 450],
  inkblows: [6, ([['draft', 'slash'], ['draft', 'lunge'], ['blot', 'leap'], ['blot', 'spit'], ['sealer', 'stamp'], ['sealer', 'shove'], ['copyist', 'cut'], ['copyist', 'crescent'], ['copyist', 'ripple'], ['copyist', 'rain'], ['copyist', 'echo'], ['copyist', 'stroke']] as const)
    .flatMap(([who, what]): Shot[] => [...times({ who, state: 'windup', what }, [0.3, 0.6]), ...times({ who, state: 'recover', what }, [0.02, 0.08, 0.2, 0.45])]).map((s) => ({ ...s, zoom: 0.72, view: 0.9, region: 'inkstone' as const })), 260],
  masters: [6, ['leisandan', 'kuzhu', 'yanjiu', 'liuwuxian', 'lubushu'].flatMap((who): Shot[] => [{ who, state: 'idle', t: 0.5 }, { who, state: 'idle', t: 0.5, view: 2.6 }, { who, state: 'idle', t: 0.5, view: 0.3, zoom: 2.6, height: 1.45 }, { who, fight: true, t: 0.5 }, { who, fight: true, speed: 3, t: 0.5, view: 1.4 }, { who, state: 'stagger', t: 0.3 }]), 300],
  masterblows: [8, ([['leisandan', 'sweep'], ['leisandan', 'load'], ['leisandan', 'drop'], ['kuzhu', 'brush'], ['kuzhu', 'brush2'], ['kuzhu', 'gust'], ['kuzhu', 'leaves'], ['yanjiu', 'slash'], ['yanjiu', 'slash2'], ['yanjiu', 'leap'], ['yanjiu', 'cord'], ['liuwuxian', 'note'], ['liuwuxian', 'draw'], ['liuwuxian', 'hush'], ['lubushu', 'heng'], ['lubushu', 'pie'], ['lubushu', 'na'], ['lubushu', 'leap']] as const)
    .flatMap(([who, what]): Shot[] => [...times({ who, state: 'windup', what }, [0.2, 0.4, 0.6]), ...times({ who, state: 'recover', what }, [0.02, 0.08, 0.16, 0.28, 0.45])]).map((s) => ({ ...s, zoom: 0.62, view: 0.8 })), 240],
  yields: [8, ['leisandan', 'kuzhu', 'yanjiu', 'liuwuxian', 'lubushu'].flatMap((who) => times({ who, state: 'dead' }, [0.2, 0.5, 0.8, 1.1, 1.4, 1.7, 2, 2.4])).map((s) => ({ ...s, zoom: 0.8, view: 0.5 })), 240],
  light: [8, [
    ...[1.4, Math.PI - 0.3].flatMap((view) => times({ who: 'player', speed: 14, what: 'swift', view }, [0.5, 0.58, 0.66, 0.74, 0.82, 0.9, 0.98, 1.06])),
    ...times({ who: 'player', speed: 13, vy: 6, lift: 1, what: 'flung', view: 1.4 }, [0.04, 0.1, 0.18, 0.26, 0.34, 0.42, 0.5, 0.65]),
  ], 260],
  mercy: [8, ['bandit', 'archer'].flatMap((who) => times({ who, state: 'yield' }, [0.2, 0.4, 0.55, 0.65, 0.8, 1, 1.5, 2.8])).map((s) => ({ ...s, view: 0.5 })), 260],
  cuts: [8, [0, 1].flatMap((what) => [0.7, Math.PI - 0.35].flatMap((view) => times({ who: 'player', state: 'attack', what, view, zoom: 0.75 }, cut)))],
  spin: [8, [0.7, Math.PI - 0.35].flatMap((view) => times({ who: 'player', state: 'attack', what: 2, view, zoom: 0.75 }, [0.04, 0.09, 0.14, 0.19, 0.24, 0.32, 0.45, 0.62]))],
  twist: [8, [0.7, Math.PI - 0.35].flatMap((view) => times({ who: 'player', state: 'attack', what: 3, view, zoom: 0.7 }, [0.05, 0.11, 0.17, 0.23, 0.29, 0.36, 0.45, 0.6]))],
  point: [8, [1.2, Math.PI - 0.35].flatMap((view) => times({ who: 'player', state: 'attack', what: 4, view, zoom: 0.7 }, [0.05, 0.13, 0.25, 0.31, 0.36, 0.45, 0.6, 0.8]))],
  folk: [6, ['bandit', 'archer', 'elder', 'ferryman', 'healer', 'cook', 'weaver', 'porter', 'lastlamp', 'watchman', 'tea', 'player'].flatMap((who): Shot[] => [{ who, t: 0.5, zoom: 1.1 }, { who, t: 0.5, zoom: 1.1, view: 2.7 }]), 320],
  secrets: [8, [
    ...times({ who: 'player', state: 'flash', view: 1.3 }, [0.03, 0.07, 0.11, 0.15, 0.18, 0.22, 0.28, 0.33]),
    ...times({ who: 'player', state: 'finish', view: 0.9 }, [0.15, 0.4, 0.5, 0.56, 0.7, 0.93, 1.02, 1.24]),
    ...times({ who: 'player', state: 'rise', view: 0.9, lift: 0.6 }, [0.04, 0.08, 0.13, 0.17, 0.22, 0.28, 0.36, 0.48]),
    ...[0, 1, 2].flatMap((what) => times({ who: 'player', state: 'air', what, view: 0.9, lift: 1 }, what === 2 ? [0.06, 0.13, 0.18, 0.3] : [0.05, 0.1, 0.16, 0.22, 0.3, 0.33])),
    ...times({ who: 'player', state: 'art', view: 0.6 }, [0.2, 0.45, 0.7, 0.84, 0.98, 1.1, 1.3, 1.6, 1.85, 1.95, 2.05, 2.3]),
    ...[-1, 1, 0].flatMap((what) => times({ who: 'player', state: 'wall', what, speed: 9, lift: 1, view: what ? 0.3 : 1.4 }, [0.3, 0.4])), { who: 'player', state: 'wall', what: 1, speed: 9, lift: 1, view: 2.8, t: 0.35 },
    ...['bandit', 'wolf', 'sealer'].map((who): Shot => ({ who, state: 'lifted', lift: 1, t: 0.5, zoom: 0.6 })),
  ].map((s) => ({ zoom: 0.7, ...s })), 240],
  flourish: [8, [
    ...times({ who: 'player', state: 'dodge', view: 0.8 }, [0.04, 0.1, 0.15, 0.2, 0.25, 0.3, 0.36, 0.41]),
    ...times({ who: 'player', what: 'flower', view: 0.6 }, [0.06, 0.14, 0.22, 0.3, 0.4, 0.5, 0.65, 0.95]),
    ...times({ who: 'player', what: 'whirl', lift: 1, vy: 5, view: 0.6 }, [0.04, 0.1, 0.16, 0.22, 0.28, 0.34, 0.4, 0.48]),
  ]],
  casts: [6, [1, 2, 3].flatMap((what) => times({ who: 'player', state: 'cast', what, zoom: 0.75 }, [0.06, 0.12, 0.18, 0.26, 0.36, 0.5]))],
  moves: [6, [
    { who: 'player', t: 0.6, label: 'idle' }, { who: 'player', fight: true, t: 0.6, label: 'ready' }, { who: 'player', state: 'guard', t: 0.3 },
    { who: 'player', state: 'dodge', t: 0.08 }, { who: 'player', state: 'dodge', t: 0.2 }, { who: 'player', state: 'dodge', t: 0.36 },
    { who: 'player', lift: 1, vy: 8, t: 0.2, label: 'rise' }, { who: 'player', lift: 1, vy: 8, speed: 8, what: 'flip', t: 0.2, label: 'flip' }, { who: 'player', lift: 1, vy: -8, t: 0.4, label: 'fall' },
    { who: 'player', state: 'plunge', lift: 1, t: 0.2 }, { who: 'player', state: 'land', t: 0.1 }, { who: 'player', state: 'hurt', t: 0.08 },
    { who: 'player', state: 'meditate', t: 1.5 }, { who: 'player', state: 'fly', lift: 1, speed: 20, t: 1.5 }, { who: 'player', state: 'heal', t: 0.35 },
    { who: 'player', state: 'dead', t: 0.3 }, { who: 'player', state: 'dead', t: 0.9 }, { who: 'player', state: 'sink', t: 0.4 },
  ]],
  gifts: [6, [
    ...[0, 40, 75, -30].flatMap((what) => times({ who: 'player', state: 'echo', what, view: 1.4, zoom: 0.7 }, [0.03, 0.07, 0.14, 0.3, 0.42, 0.6])),
    ...[1.2, Math.PI - 0.35].flatMap((view) => times({ who: 'player', state: 'paint', view, zoom: 0.75 }, [0.05, 0.12, 0.18, 0.26, 0.36, 0.55])),
    ...times({ who: 'player', state: 'paint', speed: 8, view: 1.2, zoom: 0.75 }, [0.05, 0.12, 0.18, 0.26, 0.36, 0.55]),
  ]],
  run: [8, [5, 10].flatMap((speed) => [1.4, Math.PI - 0.3].flatMap((view) => times({ who: 'player', speed, view, zoom: 1.15 }, [0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85])))],
  foes: [6, ([['bandit', 'slash'], ['bandit', 'lunge'], ['archer', 'shoot'], ['guardian', 'sweep'], ['guardian', 'slam'], ['wraith', 'spit'], ['wraith', 'swirl'], ['shade', 'slash'], ['abbot', 'sweep'], ['abbot', 'thrust'], ['abbot', 'slam'], ['abbot', 'cross']] as const)
    .flatMap(([who, what]) => [...times({ who, state: 'windup', what, zoom: 0.7 }, [0.25, 0.55]), ...times({ who, state: 'recover', what, zoom: 0.7 }, [0.02, 0.07, 0.15, 0.35])]), 240],
  wolf: [6, [
    { who: 'wolf', state: 'idle', t: 0.5, view: 1.4 }, { who: 'wolf', state: 'idle', t: 0.5 }, { who: 'wolf', state: 'idle', t: 0.5, view: 2.6 }, { who: 'wolf', fight: true, t: 0.5, view: 0 }, { who: 'wolf', state: 'stagger', t: 0.2 }, { who: 'wolf', state: 'dead', t: 0.6 },
    ...times({ who: 'wolf', speed: 3, view: 1.4 }, [0.5, 0.58, 0.66, 0.74, 0.82, 0.9]), ...times({ who: 'wolf', speed: 7.4, view: 1.4 }, [0.5, 0.55, 0.6, 0.65, 0.7, 0.75]),
    ...times({ who: 'wolf', state: 'windup', what: 'pounce', view: 1.4 }, [0.15, 0.45]), ...times({ who: 'wolf', state: 'recover', what: 'pounce', view: 1.4 }, [0.06, 0.16, 0.3, 0.5]),
  ]],
};

const server = await createServer({ root: process.cwd(), configFile: false, server: { port: 5199 }, logLevel: 'error' });
await server.listen();
const { browser, page } = await openPage('http://localhost:5199/tools/studio/index.html', 400, 300);
mkdirSync('shots', { recursive: true });
for (const name of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(SHEETS)) {
  const [columns, shots, size] = SHEETS[name];
  if (name === 'wolf') for (const s of shots) s.zoom = 0.45;
  const data = (await page.evaluate(`studio.sheet(${JSON.stringify(shots)}, ${columns}, ${size ?? 260})`)) as string;
  writeFileSync(`shots/${name}.jpg`, Buffer.from(data.split(',')[1], 'base64'));
}
console.log(await page.evaluate(`Object.fromEntries(${JSON.stringify([...cast, 'wolf'])}.map((w) => [w, studio.triangles(w)]))`));
await browser.close();
await server.close();
