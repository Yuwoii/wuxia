/**
 * Is there enough that is new for a climb of this length? Adds up the first times in docs/data/journey.csv (places and chapters) and docs/data/pace.csv
 * (everything else a typical player does in a tier) against the minutes each tier is meant to take. All minutes are guesses until people have played.
 * `npx tsx tools/journey.ts`
 */
import { readFileSync } from 'node:fs';

const cells = (line: string) => [...line.matchAll(/(?:^|,)(?:"([^"]*)"|([^,]*))/g)].map((m) => m[1] ?? m[2]);
function read(file: string) {
  const [head, ...lines] = readFileSync(new URL(`../docs/data/${file}`, import.meta.url), 'utf8').trim().split('\n').map(cells);
  return lines.map((line) => Object.fromEntries(line.map((x, i) => [head[i], x])));
}
/** Minutes for one of each, done for the first time. A style: find its door, pass its trial, first lessons in three skills, earn the finisher.
 *  The column says 0.7 at every tier with a door (docs/ARTS.md), because a typical player takes about two of three.
 *  Blood is already in minutes: 4 for an awakening, and 0.7 of the minutes of a find (docs/data/blood/legacies.csv), for the same reason.
 *  Up to tier 9 a find stands in place of a pocket, so 0.7 of a pocket is gone there. */
const EACH = { Styles: 56, Pockets: 8, Duels: 5, Storms: 4, Loads: 5, Road: 6, Scroll: 50, Fate: 10, Blood: 1 };
/** Lessons that plain fighting teaches a person in a minute. */
const PACE = 110;

const places = read('journey.csv');
// The ending has no row of its own in the table of chapters: Nine Turns, the word, dinner.
const story = new Map([[10, 40]]);
for (const p of places) {
  // The valley is walked over the first two tiers.
  const minutes = Number(p.Minutes);
  const parts: [number, number][] = p.Name === 'valley' ? [[1, 15], [2, minutes - 15]] : [[Number(p.Tier), minutes]];
  for (const [tier, m] of parts) story.set(tier, (story.get(tier) ?? 0) + m);
}

let spare = 0;
const sums = [0, 0, 0, 0];
console.log('tier  minutes  a level  a grade  lessons    places  the rest  first times');
for (const row of read('pace.csv')) {
  const tier = Number(row.Tier), minutes = Number(row.Minutes);
  const here = story.get(tier) ?? 0;
  const rest = Object.entries(EACH).reduce((sum, [name, each]) => sum + each * Number(row[name]), 0);
  // What did not fit into a tier is still there in the next.
  const fresh = Math.min(minutes, here + rest + spare);
  spare = Math.max(0, here + rest + spare - minutes);
  const at = tier <= 9 ? 0 : 2;
  sums[at] += minutes; sums[at + 1] += fresh;
  console.log(`${String(tier).padStart(4)}${String(minutes).padStart(9)}${(minutes / 10).toFixed(1).padStart(9)}${(minutes / 30).toFixed(1).padStart(9)}${String(minutes * PACE).padStart(9)}${String(here).padStart(10)}${rest.toFixed(0).padStart(10)}${`${((100 * fresh) / minutes).toFixed(0)}%`.padStart(13)}`);
}
const say = (label: string, all: number, fresh: number) => console.log(`${label}: ${(all / 60).toFixed(1)} hours, ${((100 * fresh) / all).toFixed(0)}% of them spent on something for the first time`);
say('\nTiers 1 to 9', sums[0], sums[1]);
say('Tiers 10 to 20', sums[2], sums[3]);
