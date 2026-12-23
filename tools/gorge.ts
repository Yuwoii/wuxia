/** Bots play a later area from the landing to its boss: tsx tools/gorge.ts [runs] [skill] [ink] [-v] */
import { SKILLS } from '../src/sim/bot';
import { GorgeBot } from '../src/sim/gorgebot';
import { InkBot } from '../src/sim/inkbot';
import { World } from '../src/sim/world';

const runs = Number(process.argv[2] ?? 2);
const only = process.argv[3];
const ink = process.argv.includes('ink');
const region = ink ? 'inkstone' : 'farbank';
const verbose = process.argv.includes('-v');
const LIMIT = 1500;

for (const [name, skill] of Object.entries(SKILLS)) {
  if (only && only !== name && only !== '-v' && only !== 'ink') continue;
  for (let seed = 1; seed <= runs; seed++) {
    const w = new World(seed, { version: 1, realm: ink ? 5 : 3, essence: 0, herbs: 4, shrine: -1, lotuses: [], bossDown: true, met: true, time: 0, region });
    const bot = new (ink ? InkBot : GorgeBot)(w, skill, seed * 31);
    const marks: string[] = [];
    const lost: Record<string, number> = {};
    const deaths: string[] = [];
    let [kills, tries, bossStart, nextLog, by] = [0, 0, 0, 0, ''];
    while (w.time < LIMIT && !w.fallen.has(region)) {
      by = w.tribulation ? 'storm' : w.boss ? 'boss' : bot.task;
      w.step(bot.think());
      for (const e of w.events) {
        const at = `${(w.time / 60).toFixed(1)}m`;
        if (e.type === 'died') deaths.push(by);
        if (e.type === 'hit' && e.killed) kills++;
        if (e.type === 'hurt') lost[by] = (lost[by] ?? 0) + Math.round(e.damage);
        if (e.type === 'beacon') marks.push(`beacon ${e.id} ${at}`);
        if (e.type === 'breakthrough') marks.push(`realm ${e.realm} ${at}`);
        if (e.type === 'bossStart') [bossStart, tries] = [w.time, tries + 1];
      }
      if (verbose && w.time > nextLog) {
        nextLog += 10;
        const p = w.player;
        console.log(`  ${w.time.toFixed(0)}s ${bot.task} [${p.state}] at ${p.x.toFixed(0)},${p.y.toFixed(0)},${p.z.toFixed(0)} hp ${p.hp.toFixed(0)} herbs ${p.herbs}`);
      }
    }
    const end = w.fallen.has(region) ? `won at ${(w.time / 60).toFixed(1)}m (boss ${tries} tries, last ${(w.time - bossStart).toFixed(0)}s)` : `STOPPED while: ${bot.task}`;
    console.log(`${name} #${seed}: ${end} | ${marks.join(', ')} | kills ${kills}, deaths: ${deaths.join(', ') || 'none'} | lost ${JSON.stringify(lost)}`);
  }
}
