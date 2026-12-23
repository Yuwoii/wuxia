/**
 * Does the way from tier 3 to tier 10 hold enough? Adds up the chapters of docs/data/journey.csv against the price of the ladder.
 * Minutes and lessons in that file are guesses until a chapter exists. `npx tsx tools/journey.ts`, with a number for a person's lessons a minute.
 */
import { readFileSync } from 'node:fs';
import { effort, place, RANKS } from '../src/sim/cultivation';

const [head, ...lines] = readFileSync(new URL('../docs/data/journey.csv', import.meta.url), 'utf8').trim().split('\n');
const cells = (line: string) => [...line.matchAll(/(?:^|,)(?:"([^"]*)"|([^,]*))/g)].map((m) => m[1] ?? m[2]);
const names = cells(head);
const chapters = lines.map((line) => Object.fromEntries(cells(line).map((x, i) => [names[i], x])));

const PACE = Number(process.argv[2]) || 110;
/** Of the time spent on doings and free fights, how much is fighting. */
const SHARE = 0.65;
const today = (tier: number) => Array.from({ length: RANKS }, (_, r) => r).filter((r) => place(r).tier === tier - 1).reduce((sum, r) => sum + effort(r), 0);
const proposed = (tier: number) => 2680 + 60 * (tier - 3);

for (const [name, price] of [['Prices today', today], ['Prices proposed', proposed]] as const) {
  console.log(`\n${name}, at ${PACE} lessons a minute`);
  let all = 0, left = 0, story = 0, more = 0, spare = 0;
  for (let tier = 3; tier <= 9; tier++) {
    const here = chapters.filter((c) => Number(c.Tier) === tier);
    // A climax pays a level, which is a tenth of a tier. What is left over goes on into the next tier.
    const pays = here.reduce((sum, c) => sum + Number(c.Lessons) + price(tier) / 10, 0);
    const minutes = here.reduce((sum, c) => sum + Number(c.Minutes), 0);
    const missing = Math.max(0, price(tier) - pays - spare);
    spare = Math.max(0, pays + spare - price(tier));
    const free = missing / PACE / SHARE;
    all += price(tier); left += missing; story += minutes; more += free;
    console.log(`tier ${tier}: costs ${price(tier).toFixed(0).padStart(5)}, chapters pay ${pays.toFixed(0).padStart(5)} in ${String(minutes).padStart(3)} min, chosen freely ${missing.toFixed(0).padStart(5)} in ${free.toFixed(0).padStart(3)} min`);
  }
  console.log(`together ${all.toFixed(0)}: ${(100 * (1 - left / all)).toFixed(0)}% from chapters. ${((story + more) / 60).toFixed(1)} hours, of them ${(story / 60).toFixed(1)} in chapters. Fighting only: ${(all / PACE / 60).toFixed(1)} hours`);
}
