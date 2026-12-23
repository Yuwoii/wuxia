/**
 * How fast the ladder is climbed: tsx tools/pacing.ts [skill] [insight per minute]
 * First bots play the whole story and carry their rank from area to area. Then the rest of the ladder is worked out
 * from how much a person is thought to earn in a minute, in worth of foes of their own rank.
 */
import { GRADES, TIERS } from '../src/lore/ranks';
import { Bot, SKILLS } from '../src/sim/bot';
import { brief, effort, LEVELS, PER_TIER, place, RANKS, shown, TIER_COUNT, worth } from '../src/sim/cultivation';
import { GorgeBot } from '../src/sim/gorgebot';
import { InkBot } from '../src/sim/inkbot';
import { CHAPTERS } from '../src/sim/regions';
import { World } from '../src/sim/world';

const skill = process.argv[2] ?? 'steady';
const rate = Number(process.argv[3] ?? 100);

const name = (rank: number) => {
  const { tier, level, grade } = place(rank);
  return `${TIERS[tier].name} ${level + 1} ${GRADES[grade].name}`;
};

let carried: { rank: number; insight: number; vessels: number[] } | null = null;
CHAPTERS.forEach((chapter, i) => {
  const w: World = new World(7, { ...chapter, ...(carried ?? {}) });
  const bot = new [Bot, GorgeBot, InkBot][i](w, SKILLS[skill], 11);
  const { id } = w.region;
  const from = w.player.rank;
  let [base, steps, deaths, last, longest] = [0, 0, 0, 0, 0];
  while (w.time < 2400 && !w.fallen.has(id)) {
    w.step(bot.think());
    if (w.points) w.fillEvenly();
    // The bots do not know about gates, so theirs open by themselves.
    if (w.gateReady && !w.inCombat) w.player.rank++, (w.player.insight = 0);
    for (const e of w.events) {
      if (e.type === 'insight') base += e.amount / worth(w.player.rank);
      if (e.type === 'died') deaths++;
      if (e.type === 'rankUp') {
        steps++;
        longest = Math.max(longest, w.time - last);
        last = w.time;
      }
    }
  }
  const { rank, insight, vessels } = w.player;
  carried = { rank, insight, vessels };
  const minutes = w.time / 60;
  console.log(`${w.region.name}: ${minutes.toFixed(1)} min, ${name(from)} to ${name(rank)}, ${steps} steps, longest wait ${longest.toFixed(0)}s, ${(base / minutes).toFixed(0)} insight a minute, ${deaths} deaths${w.gateReady ? ', waits at a gate' : ''}`);
});

console.log('\nThe Inkstone repainted, for a player at Martial Saint 5, by how many levels deeper the foes are');
for (const off of [-10, -3, 0, 2, 4, 6, 10]) {
  const results: string[] = [];
  for (let seed = 1; seed <= 4; seed++) {
    const w: World = new World(seed, { ...CHAPTERS[2], realm: 7, shrine: 1, fallen: ['valley', 'farbank', 'inkstone'], rank: 283, depth: 94 + off, vessels: Array(8).fill(11) });
    const bot = new InkBot(w, SKILLS[skill], seed * 31);
    let [won, deaths, start, base] = [false, 0, 0, 0];
    while (w.time < 900 && !won && deaths < 8) {
      w.step(bot.think());
      for (const e of w.events) {
        if (e.type === 'bossStart') start = w.time;
        if (e.type === 'died') deaths++;
        if (e.type === 'insight') base += e.amount / worth(283);
        if (e.type === 'bossDown') won = true;
      }
    }
    results.push(`${won ? `won in ${(w.time - start).toFixed(0)}s` : 'lost'} after ${deaths} deaths, ${base.toFixed(0)} insight`);
  }
  console.log(`${off > 0 ? '+' : ''}${off}: ${results.join(' | ')}`);
}

console.log(`\nThe whole ladder at ${rate} insight a minute`);
let minutes = 0;
for (let t = 0; t < TIER_COUNT; t++) {
  const from = t * PER_TIER;
  const waits = Array.from({ length: PER_TIER }, (_, i) => effort(from + i) / rate);
  const all = waits.reduce((a, b) => a + b, 0);
  minutes += all;
  console.log(`${String(t + 1).padStart(2)} ${TIERS[t].name.padEnd(20)} might ${brief(shown(from)).padStart(7)} | step ${waits[0].toFixed(1)} to ${waits[PER_TIER - 1].toFixed(1)} min | level ${(all / LEVELS).toFixed(0)} min | done after ${(minutes / 60).toFixed(1)} h`);
}
console.log(`${RANKS} ranks`);
