import { MASTERS } from '../src/lore/masters';
import { Bot, SKILLS } from '../src/sim/bot';
import { CHAPTERS } from '../src/sim/regions';
import { TICK } from '../src/sim/tuning';
import { idleInput } from '../src/sim/types';
import { World } from '../src/sim/world';

/** Bots cross swords with the hidden masters: npx tsx tools/duel.ts [runs] */
const runs = Number(process.argv[2] ?? 8);
for (const m of MASTERS) {
  const realms = m.region === 'valley' ? [0, 2] : m.region === 'farbank' ? [3, 4] : [5, 7];
  for (const realm of realms) {
    const row: string[] = [];
    for (const skill of ['novice', 'steady', 'master']) {
      let won = 0;
      let time = 0;
      let left = 0;
      for (let k = 0; k < runs; k++) {
        const w = new World(k + 1, { ...CHAPTERS.find((c) => c.region === m.region)!, realm, met: true });
        const npc = w.masters.find((n) => n.id === m.id)!;
        const p = w.player;
        Object.assign(p, { x: npc.x, z: npc.z - 2, y: w.floor(npc.x, npc.z - 2, 60), herbs: 3 });
        w.step({ ...idleInput(), interact: true });
        w.step({ ...idleInput(), interact: true });
        const bot = new Bot(w, SKILLS[skill], k + 9);
        let t = 0;
        while (w.duel && w.duel.won < 0 && t < 240) {
          w.step(bot.think());
          t += TICK;
        }
        time += t;
        if (w.duel?.won !== undefined && w.duel.won >= 0) {
          won++;
          left += p.hp / w.realm.hp;
        }
      }
      row.push(`${skill} ${won}/${runs} ${(time / runs).toFixed(0)}s ${won ? Math.round((left / won) * 100) : 0}% left`);
    }
    console.log(m.id.padEnd(10), `realm ${realm} |`, row.join(' | '));
  }
}
