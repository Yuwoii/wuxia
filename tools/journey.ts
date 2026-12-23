/**
 * Does the way from tier 3 to tier 10 hold enough? Plays the chapters of docs/data/journey.csv against the price of the ladder.
 * Minutes and lessons in that file are guesses until a chapter exists. `npx tsx tools/journey.ts`, with a number for a person's lessons a minute,
 * walking and dying included.
 */
import { readFileSync } from 'node:fs';
import { effort, place, RANKS } from '../src/sim/cultivation';

const [head, ...lines] = readFileSync(new URL('../docs/data/journey.csv', import.meta.url), 'utf8').trim().split('\n');
const cells = (line: string) => [...line.matchAll(/(?:^|,)(?:"([^"]*)"|([^,]*))/g)].map((m) => m[1] ?? m[2]);
const names = cells(head);
const chapters = lines.map((line) => Object.fromEntries(cells(line).map((x, i) => [names[i], x])));

const PACE = Number(process.argv[2]) || 110;
/** Insight that waits at a gate is worth about half in the tier behind it, because worth jumps there. */
const KEPT = 0.5;
const today = (tier: number) => Array.from({ length: RANKS }, (_, r) => r).filter((r) => place(r).tier === tier - 1).reduce((sum, r) => sum + effort(r), 0);
/** docs/JOURNEY.md, "Prices". Joins today's tier 2, and ends where today's tier 20 ends. */
const proposed = (tier: number) => (tier <= 2 ? today(tier) : 3040 + 60 * (tier - 9) + 143 * Math.max(0, tier - 9) ** 2);

function climb(label: string, price: (tier: number) => number, when: 'Tier' | 'OpensAt', list = chapters) {
  const have = new Set<string>();
  const done = new Set<string>();
  let all = 0, free = 0, story = 0, spare = 0, longest = 0;
  const row: string[] = [];
  for (let tier = 3; tier <= 9; tier++) {
    let paid = spare;
    for (let found = true; found; ) {
      found = false;
      for (const c of list) {
        if (done.has(c.Name) || Number(c[when]) > tier || (c.Needs && !c.Needs.split(';').every((x) => have.has(x)))) continue;
        done.add(c.Name); have.add(c.Gives); found = true;
        // A climax pays one level, a tenth of the tier.
        paid += Number(c.Lessons) + price(tier) / 10;
        story += Number(c.Minutes);
      }
    }
    const missing = Math.max(0, price(tier) - paid);
    spare = Math.max(0, paid - price(tier)) * KEPT;
    all += price(tier); free += missing; longest = Math.max(longest, missing);
    row.push(missing.toFixed(0).padStart(5));
  }
  const missed = list.filter((c) => !done.has(c.Name)).map((c) => c.Name);
  console.log(`${label.padEnd(38)} ${row.join('')}   ${(100 * (1 - free / all)).toFixed(0)}% from chapters, ${((story + free / PACE) / 60).toFixed(1)} h${missed.length ? `, never open: ${missed}` : ''}`);
}

console.log(`Lessons left for free choice in tiers 3 to 9, at ${PACE} a minute\n`);
climb('today\'s prices, one chapter a tier', today, 'Tier');
climb('proposed, one chapter a tier', proposed, 'Tier');
climb('proposed, each as soon as it opens', proposed, 'OpensAt');
climb('proposed, only what must be built', proposed, 'Tier', chapters.filter((c) => c.Build === 'must'));
const sum = (f: (t: number) => number, a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => f(a + i)).reduce((x, y) => x + y, 0);
for (const [name, f] of [['today', today], ['proposed', proposed]] as const)
  console.log(`${name}: tiers 3 to 9 cost ${sum(f, 3, 9).toFixed(0)}, ${(sum(f, 3, 9) / PACE / 60).toFixed(1)} h of fighting alone. Tiers 10 to 20: ${sum(f, 10, 20).toFixed(0)}`);
