/** Replays a bot and reports the places where it stays put for a long time. */
import { Bot, SKILLS } from '../src/sim/bot';
import { SOLIDS } from '../src/sim/terrain';
import { World } from '../src/sim/world';

const [skill = 'master', seeds = '1,2,3'] = process.argv.slice(2);
for (const seed of seeds.split(',').map(Number)) {
  const w = new World(seed);
  const bot = new Bot(w, SKILLS[skill], seed * 31);
  let mark = { x: 0, z: 0, t: 0 };
  while (w.time < 1500 && !w.bossDown) {
    w.step(bot.think());
    const p = w.player;
    if (Math.hypot(p.x - mark.x, p.z - mark.z) > 12) mark = { x: p.x, z: p.z, t: w.time };
    if (w.time - mark.t > 100) {
      const [sx, sz] = w.terrain.slope(p.x, p.z);
      const near = SOLIDS.filter((s) => Math.hypot(s.x - p.x, s.z - p.z) < s.reach + 4).map((s) => `(${s.x.toFixed(0)},${s.z.toFixed(0)} r${s.reach.toFixed(0)})`);
      console.log(`${skill} #${seed} ${w.time.toFixed(0)}s ${bot.task} [${p.state}] at ${p.x.toFixed(1)},${p.y.toFixed(1)},${p.z.toFixed(1)} ground ${w.terrain.height(p.x, p.z).toFixed(1)} slope ${Math.hypot(sx, sz).toFixed(2)} by ${near.join(' ')}`);
      break;
    }
  }
}
