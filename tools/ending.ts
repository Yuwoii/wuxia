/** Has bots write the whole word on the peak: tsx tools/ending.ts [seeds]. Says how long it takes, and how often they fall. */
import { GIFTS } from '../src/lore/ending';
import { Bot, SKILLS } from '../src/sim/bot';
import { rankOf } from '../src/sim/cultivation';
import { PEAK } from '../src/sim/level';
import { CHAPTERS } from '../src/sim/regions';
import { idleInput } from '../src/sim/types';
import { World } from '../src/sim/world';

for (const skill of Object.keys(SKILLS)) for (let seed = 1; seed <= Number(process.argv[2] ?? 4); seed++) {
  const w = new World(seed, { ...CHAPTERS[2], region: 'valley', shrine: -1, realm: 7, bossDown: true, fallen: ['valley', 'farbank', 'inkstone'], rank: rankOf(9), treasures: GIFTS.map((g) => g.id), vessels: Array(8).fill(11) });
  Object.assign(w.player, { x: PEAK.x, y: PEAK.top, z: PEAK.z });
  w.interact();
  const bot = new Bot(w, SKILLS[skill], seed * 31);
  let [t, falls, back] = [0, 0, 0];
  const selves: number[] = [];
  for (; t < 60 * 1200 && !w.finished; t++) {
    w.step(w.writing ? bot.think() : idleInput());
    for (const e of w.events) {
      if (e.type === 'died') falls++;
      if (e.type === 'oldSelf') e.down ? selves.push(Math.round((t - back) / 60)) : (back = t);
    }
  }
  console.log(skill, seed, w.finished ? 'written' : 'NOT', `${Math.round(t / 60)} s, ${falls} falls, old selves ${selves.join(' ')} s`);
}
