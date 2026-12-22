/** Bots play from a new game to the end and report how it went. */
import { Bot, SKILLS } from '../src/sim/bot';
import { REALMS } from '../src/sim/tuning';
import { World } from '../src/sim/world';

const runs = Number(process.argv[2] ?? 3);
const only = process.argv[3];
const verbose = process.argv.includes('-v');
const LIMIT = 3600;

for (const [name, skill] of Object.entries(SKILLS)) {
  if (only && only !== name && only !== '-v') continue;
  for (let seed = 1; seed <= runs; seed++) {
    const w = new World(seed);
    const bot = new Bot(w, skill, seed * 31);
    const marks: string[] = [];
    let deaths = 0;
    let bossDeaths = 0;
    let stormFails = 0;
    let kills = 0;
    let bossStart = 0;
    let fighting = false;
    let nextLog = 0;
    while (w.time < LIMIT && !w.bossDown) {
      fighting = !!w.boss;
      w.step(bot.think());
      for (const e of w.events) {
        if (e.type === 'died') fighting ? bossDeaths++ : deaths++;
        if (e.type === 'tribulationFailed') stormFails++;
        if (e.type === 'hit' && e.killed) kills++;
        if (e.type === 'breakthrough') marks.push(`${REALMS[e.realm].name} ${(w.time / 60).toFixed(1)}m`);
        if (e.type === 'bossStart') bossStart = w.time;
      }
      if (verbose && w.time > nextLog) {
        nextLog += 20;
        const p = w.player;
        console.log(`  ${w.time.toFixed(0)}s ${bot.task} [${p.state}] at ${p.x.toFixed(0)},${p.y.toFixed(0)},${p.z.toFixed(0)} hp ${p.hp.toFixed(0)} ess ${p.essence} realm ${p.realm} herbs ${p.herbs}`);
      }
    }
    const end = w.bossDown ? `won at ${(w.time / 60).toFixed(1)}m (last boss try ${(w.time - bossStart).toFixed(0)}s)` : `STOPPED while: ${bot.task}`;
    console.log(`${name} #${seed}: ${end} | ${marks.join(', ')} | kills ${kills}, deaths ${deaths}, storm fails ${stormFails}, boss deaths ${bossDeaths}`);
  }
}
