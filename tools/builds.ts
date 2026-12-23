/**
 * Compares builds: tsx tools/builds.ts [seeds]
 * Every way is fought by a bot that tries to make use of it, against its two sisters and against none, from the same seeds.
 * Bots cannot say how a way feels. They only show one that is far too strong or does nothing. At the end come players that must not win.
 */
import { SKILLS } from '../src/sim/bot';
import { InkBot } from '../src/sim/inkbot';
import { dist2 } from '../src/sim/math';
import { CHAPTERS } from '../src/sim/regions';
import { type Enemy, idleInput, type Input } from '../src/sim/types';
import { SWORDS } from '../src/sim/gear';
import { WAYS } from '../src/sim/ways';
import { World } from '../src/sim/world';

const seeds = Number(process.argv[2] ?? 12);
type Drive = (w: World, i: Input, step: number) => void;

function fight(scene: 'boss' | 'wave', seed: number, ways: number[], drive: Drive, vessels = Array(8).fill(12), circuit: number[] = [], sword = 'pole') {
  const w = new World(seed, { ...CHAPTERS[2], realm: 7, shrine: 1, fallen: ['valley', 'farbank', 'inkstone'], rank: 299, depth: 99, ways, vessels, circuit, sword, earned: SWORDS.map((g) => g.id) });
  const { arena } = w.region;
  const p = w.player;
  w.enemies = [];
  Object.assign(p, { x: arena!.x, z: arena!.z + 8, y: arena!.top, herbs: 4, hp: w.realm.hp, qi: w.realm.qi });
  if (scene === 'wave') {
    // The boss stays away, so the terrace is only a floor.
    (w as unknown as { rematch: boolean }).rematch = false;
    for (let i = 0; i < 6; i++) w.spawn((['draft', 'blot', 'sealer', 'draft', 'draft', 'blot'] as const)[i], arena!.x + Math.sin(i) * 7, arena!.z + Math.cos(i) * 7).alert = true;
  }
  const bot = new InkBot(w, SKILLS.steady, seed * 31);
  // Without a boss the bot would walk off to explore, so here it is only told whom to fight.
  const brawl = bot as unknown as { fight(i: Input, foe: Enemy): Input };
  let [t, kneeling, slow, hurt] = [0, 0, 0, 0];
  for (let k = 0; k < 180 * 70; k++) {
    const foe = scene === 'wave' && near(w);
    const i = foe && p.state !== 'dead' ? brawl.fight(idleInput(), foe) : bot.think();
    drive(w, i, k);
    w.step(i);
    t++;
    if (w.boss?.enemy.state === 'stagger') kneeling++;
    if (w.slow > 0) slow++;
    for (const e of w.events) if (e.type === 'hurt') hurt += e.damage / w.realm.hp;
    if (p.state === 'dead') return { won: false, time: t / 60, kneeling: kneeling / t, slow: slow / t, hurt };
    if (scene === 'boss' ? w.events.some((e) => e.type === 'bossDown') : w.enemies.every((e) => e.state === 'dead')) return { won: true, time: t / 60, kneeling: kneeling / t, slow: slow / t, hurt };
  }
  return { won: false, time: t / 60, kneeling: kneeling / t, slow: slow / t, hurt };
}

/** A habit for each way, laid over what the bot does anyway. */
const near = (w: World) => w.enemies.filter((e) => e.state !== 'dead').sort((a, b) => dist2(a.x, a.z, w.player.x, w.player.z) - dist2(b.x, b.z, w.player.x, w.player.z))[0];
const HABITS: Drive[] = [
  (w, i) => {
    if (w.player.state === 'attack' && w.player.combo === 4) i.attackHeld = !w.threat(w.player.x, w.player.y, w.player.z, 0.3);
  },
  (w, i) => {
    if (w.player.flash > 0) i.attack = true;
  },
  (w, i) => {
    const e = near(w);
    if (e && w.player.state === 'move' && w.player.qi > 30 && dist2(e.x, e.z, w.player.x, w.player.z) < 11) i.technique = 1;
  },
  (w, i, k) => {
    if (w.player.quick > 0) i.attack = k % 3 === 0;
  },
];

type Result = ReturnType<typeof fight>;
const middle = (r: Result[]) => r.map((x) => x.time).sort((a, b) => a - b)[Math.floor(r.length / 2)];
const mean = (r: Result[], f: (x: Result) => number) => r.reduce((a, x) => a + f(x), 0) / r.length;
const line = (name: string, r: Result[]) => console.log(`  ${name.padEnd(18)} won ${r.filter((x) => x.won).length}/${r.length}  ${middle(r).toFixed(0).padStart(3)} s  health lost ${(mean(r, (x) => x.hurt) * 100).toFixed(0).padStart(3)}%  kneeling ${(mean(r, (x) => x.kneeling) * 100).toFixed(0).padStart(2)}%  slow ${(mean(r, (x) => x.slow) * 100).toFixed(0).padStart(2)}%`);
const run = (f: (seed: number) => Result) => Array.from({ length: seeds }, (_, s) => f(s + 1));

for (const scene of ['boss', 'wave'] as const) {
  console.log(scene === 'boss' ? '\nThe Copyist, equal rank' : '\nSix of the Inkstone at once');
  WAYS.forEach((way, i) => {
    console.log(` ${way.move}`);
    [-1, 0, 1, 2].forEach((n) => line(n < 0 ? 'none' : way.options[n].name, run((s) => fight(scene, s, WAYS.map((_, k) => (k === i ? n : -1)), HABITS[i]))));
  });
}
for (const scene of ['boss', 'wave'] as const) {
  console.log(`\nSwords, ${scene}`);
  for (const g of SWORDS) line(g.name, run((s) => fight(scene, s, [-1, -1, -1, -1], () => {}, undefined, undefined, g.id)));
}
console.log('\nPlayers that must not win against the Copyist');
line('taps guard', run((s) => fight('boss', s, [-1, -1, -1, 2], (w, i, k) => {
  const e = near(w);
  Object.assign(i, { mx: 0, mz: 0, dodge: false, heal: false, technique: 0, interact: false, attack: e?.state === 'stagger' && k % 6 === 0, guard: e?.state !== 'stagger' && k % 11 < 9 });
})));
line('only strikes', run((s) => fight('boss', s, [0, 0, 0, 0], (_, i, k) => Object.assign(i, { dodge: false, guard: false, heal: false, technique: 0, attack: k % 6 === 0 }))));
