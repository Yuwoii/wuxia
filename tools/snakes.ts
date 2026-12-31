/**
 * The snake book: npm run snakes [-- table from the game]. Writes docs/SNAKES.md and docs/data/snakes/snakes.json, which the website reads.
 * Keys, names, prices and texts come from docs/data/snakes/skills.csv. That file is written by the game: tools/offline/snake_book.sh in yuwoii/wuxia-unreal.
 * By hand is only what stands here. No text names a gender for a snake: "the snake" or "you", never "he" or "she".
 */
import { readFileSync, writeFileSync } from 'node:fs';

const FOLDER = new URL('../docs/', import.meta.url);

/** chapter: in the first chapter of the game. stage: built, with all keys, and so far on the test stage only. aside: built, but no longer part of the plan. */
export type State = 'chapter' | 'stage' | 'aside';
interface Snake { id: string; title: string; state: State; look: string; plays: string; always?: string }

export const SNAKES: Snake[] = [
  { id: 'firstsnake', title: 'White Snake', state: 'chapter', look: 'Small and plain white.', plays: 'The snake you begin with. It poisons from afar and turns the enemies\' own swings against them.', always: 'Grows longer with each level. You can always change back to it.' },
  { id: 'blackpython', title: 'Black Iron Python', state: 'chapter', look: 'Black iron plates, a pale steel head with horns and a line of copper down the back.', plays: 'Goes straight through a crowd and takes the blows.', always: 'Drags the enemy it holds into the others. During its skills it takes 0.35x damage, and nothing interrupts them.' },
  { id: 'whitepython', title: 'White Jade Python', state: 'chapter', look: 'White as jade, with pale green bands and a narrow head.', plays: 'Is never where the blow lands, and gives it back.', always: 'Each time it holds an enemy it catches 1 blow. The next squeeze gives that blow back to all enemies around.' },
  { id: 'shadowsnake', title: 'Shadow Snake', state: 'chapter', look: 'Black, and nothing on it shines.', plays: 'Attacks through shadows, its own and those of its enemies.', always: 'After each kill no enemy can see it for 2.5 s. Squeezing an enemy heals it.' },
  { id: 'spiritsnake', title: 'Spirit Snake', state: 'chapter', look: 'The white snake again, with swords that float around it.', plays: 'Fences like a master, and nobody holds the swords.', always: 'Strike is a combo of 6 sword moves. After each Deflect a sword stabs back. While the snake holds an enemy, a sword catches 1 blow.' },
  { id: 'bambooviper', title: 'Green Bamboo Viper', state: 'stage', look: 'Thin and bright green.', plays: 'Lets bamboo grow, strikes from the stems and is gone again.', always: 'Beside a stem, Strike comes from above.' },
  { id: 'assassinviper', title: 'Assassin Viper', state: 'stage', look: 'Black with dark blotches, amber eyes, a broad head and a thin neck.', plays: 'Kills one enemy and is already behind the next.', always: 'If Shadow Fang kills, it runs on to the next enemy, up to 5 times.' },
  { id: 'twinhead', title: 'Two-Headed Snake', state: 'stage', look: 'A white and a black snake grown together: two necks in front, one tail behind.', plays: 'Two snakes in one body. With one key they are two.', always: 'The black head bites by itself.' },
  { id: 'bladepython', title: 'Blade-Devouring Python', state: 'stage', look: 'Dark gunmetal, with the enemies\' sabres standing in its back.', plays: 'Eats weapons and gives them back point first.', always: 'A Blade grows in its back every 5 s, 6 at most.' },
  { id: 'moltenpython', title: 'Molten Iron Python', state: 'stage', look: 'A black crust like cooled lava, with fire in the rifts.', plays: 'Turns enemies into iron statues and breaks them.', always: 'The ground burns where it crawls. Kills, holds and blows make it hotter, and Molten Breath stronger.' },
  { id: 'devourer', title: 'Mountain-Devouring Serpent', state: 'stage', look: 'Coal-black, with scales as large as a hand. The thickest of all.', plays: 'Swallows the fight and gives back the bones.', always: 'Swallows common enemies below 30% health. Each heals it 3%. You see them as bulges in its body.' },
  { id: 'midnightsnake', title: 'Midnight Snake', state: 'stage', look: 'Blue-black and slim, with the phases of the moon along its back.', plays: 'Brings the night with it.', always: 'After each kill no enemy can see it for a moment. Squeezing an enemy heals it.' },
  { id: 'lampserpent', title: 'Lamp-Devouring Serpent', state: 'stage', look: 'Soot black with old gold. Its flanks are a row of lantern windows.', plays: 'Takes the flames of living enemies and burns the others with them.', always: 'Enemies who die near it give it their flame, up to 5. Each flame lights a window. Squeezing an enemy heals it.' },
  { id: 'kingcobra', title: 'King Cobra', state: 'stage', look: 'Black with worn gold, a wide hood and a crown.', plays: 'Stands over its enemies and bites from above.', always: 'An enemy who dies passes his Venom on to the living.' },
  { id: 'riverserpent', title: 'River Serpent', state: 'stage', look: 'Grey-green with dark saddles, a flat head and two feelers.', plays: 'A water mage that swims in the water it calls.' },
  { id: 'holysnake', title: 'Golden Flower Snake', state: 'stage', look: 'Black lacquer with flowers of gold leaf.', plays: 'A temple guardian that fights with spears, light and thunder.', always: 'Gold Mends: a clean Deflect heals it, and gold closes its scars.' },
  { id: 'silverneedle', title: 'Silver Dagger Snake', state: 'stage', look: 'Old silver, with long engraved horns.', plays: 'Stays still while its daggers do the work. The first snake that strikes from afar.', always: 'Silver Fangs, the normal attack, shoots daggers from up to 14 m. A dagger that sticks sinks in, and then the enemy falls.' },
  { id: 'crimsoneye', title: 'Crimson Eye Serpent', state: 'stage', look: 'Deep red, with nine eyes on its back.', plays: 'Whoever it looks at burns or turns to stone, and stone breaks.' },
  { id: 'nineheads', title: 'Nine-Headed Serpent', state: 'stage', look: 'Nine necks out of one thick trunk.', plays: 'Nine heads that never move as one, until they all strike together.', always: 'Several heads bite at once. The third bite lifts an enemy up and throws him at the others.' },
  { id: 'fogsnake', title: 'Fog Snake', state: 'stage', look: 'Black, in a silk top hat, with a crystal on a silver chain.', plays: 'Judges its enemies above a grey fog.', always: 'At low health eyes open between its scales. It changes nothing in the fight.' },
  { id: 'houseguard', title: 'House Guardian Snake', state: 'aside', look: 'Two heads, a black one and a red one, like the two generals painted on a temple gate.', plays: 'An old house that is a snake.' },
];

/** Being built, and still changing. Nothing about their skills is final. */
export const WORK: [title: string, idea: string][] = [
  ['Arcane Serpent', 'An archmage\'s pet that learned magic'],
  ['Bone Snake', 'A dead snake that builds its bones into other beasts'],
];

/** Approved as ideas. Skills are designed together with phish, one snake at a time, and none is begun. */
export const PLANNED: [title: string, idea: string][] = [
  ['Frost Jade Serpent', 'All ice, no snow'], ['Silver Ring Serpent', 'Boxes with two spirit hands and iron rings'], ['Hundred Poisons Viper', 'One bite runs through a whole camp'], ['Thunder Python', 'Swallows lightning'],
  ['Nether Serpent', 'Red spider lilies, the flowers of the dead'], ['Blood Serpent', 'Calls back all the blood on the ground'], ['Ten Thousand Swords Snake', 'A bored king on a hoard of swords'], ['White and Green', 'Two snakes who fight as one'],
  ['Horned Viper', 'Rough scales like armour'], ['Azure Titan Python', 'Turquoise, with a coil as high as a hill'], ['Flood Dragon', 'Horns, and a charge that nothing stops'], ['Heaven-Devouring Serpent', 'Swallows the whole field'], ['True Dragon', 'The last body'],
];

const SHEET = new URL('data/snakes/skills.csv', FOLDER);
const cells = (text: string) => text.trim().split('\n').slice(1).map((line) => [...line.matchAll(/"((?:[^"]|"")*)"|([^,]+)/g)].map((m) => m[1]?.replaceAll('""', '"') ?? m[2]));
const given = process.argv[1]?.endsWith('snakes.ts') ? process.argv[2] : undefined;
if (given) {
  // The table of the game: Snake, Title, Length, Key, Skill, Text, Qi, Does. "2.0x" becomes "2x".
  const rows = readFileSync(given, 'utf8').trim().split('\n').slice(1).map((line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,"]*))/g)].map((m) => m[1] ?? m[2]));
  writeFileSync(SHEET, ['"Name","Snake","Length","Key","Title","Qi","Text"', ...rows.map(([snake, , length, key, title, , qi, does]) => `"${snake}_${key}","${snake}",${Number(length)},"${key}","${title}",${qi},"${does.replaceAll('.0x', 'x')}"`)].join('\n') + '\n');
}
export const SKILLS = cells(readFileSync(SHEET, 'utf8')).map(([, snake, length, key, title, qi, text]) => ({ snake, length: Number(length), key, title, qi: Number(qi), text }));

/** Decided by phish on 31 December 2026 and being built. Take these lines out once the table comes from a game that has them. */
const CHANGED: Record<string, { title: string; text?: string }> = {
  silverneedle_1: { title: 'Queen\'s Domination', text: 'Up to 6 enemies within 9 m kneel: Stun 2 s. No damage' },
  silverneedle_2: { title: 'Spiral Fang' },
  silverneedle_T: { title: 'Off With Their Heads', text: '2 long daggers hunt all enemies within 16 m by themselves. Each hit deals its damage at once. Invincible' },
};
const keysOf = (id: string) => SKILLS.filter((k) => k.snake === id).map((k) => ({ ...k, ...CHANGED[`${id}_${k.key}`] }));
const price = (k: { key: string; title: string; qi: number }) => (k.key === 'E' ? 'free' : k.qi ? `${k.qi} qi` : 'a full bar');

export function json() {
  return JSON.stringify({
    about: 'The snakes of Jiansheng: Path of the Snake that are built. Written by npm run snakes in yuwoii/wuxia, from the game itself. Don\'t edit by hand.',
    status: { chapter: 'In the first chapter', stage: 'Built, comes later in the game' },
    keys: { 1: 'skill', 2: 'skill', 3: 'skill', T: 'finisher', E: 'heavy attack' },
    snakes: SNAKES.filter((s) => s.state !== 'aside').map(({ id, title, state, look, plays, always }) => ({
      id, name: title, status: state, look, plays, ...(always ? { always } : {}), skills: keysOf(id).map((k) => ({ key: k.key, name: k.title, cost: price(k), text: k.text })),
    })),
    inTheWorks: WORK.map(([name]) => name),
  }, null, 1) + '\n';
}

export function page() {
  const book = (s: Snake) => `### ${s.title}\n\n${s.look} ${s.plays}\n${s.always ? `\n**Always:** ${s.always}\n` : ''}\n| Key | Skill | Costs | What it does |\n|---|---|---|---|\n${keysOf(s.id).map((k) => `| ${k.key} | ${k.title} | ${price(k)} | ${k.text} |`).join('\n')}\n`;
  const of = (state: State) => SNAKES.filter((s) => s.state === state);
  const ideas = (rows: [string, string][]) => `| Snake | Idea |\n|---|---|\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n`;
  return `# The snake book

Every snake of the Unreal game and what its keys do. **This page beats all older lists of snakes here,** also the 44 forms in [BEASTS](BEASTS.md).

Written by \`npm run snakes\`, don't edit it by hand. Keys, names, costs and texts come out of the game itself (\`tools/offline/snake_book.sh\` in \`yuwoii/wuxia-unreal\`), the rest stands in \`tools/snakes.ts\`. The website reads [\`snakes.json\`](data/snakes/snakes.json), which holds only the snakes that are built.

1, 2 and 3 are skills, T is the finisher, E the heavy attack. 1x damage takes 10 health. Numbers still change when we balance the game.

| | Snakes |
|---|---|
| In the first chapter | ${of('chapter').map((s) => s.title).join(', ')} |
| Built with all keys, on the test stage so far | ${of('stage').map((s) => s.title).join(', ')} |
| Being built, still changing | ${WORK.map((w) => w[0]).join(', ')} |
| Ideas only | ${PLANNED.map((w) => w[0]).join(', ')} |

## In the first chapter

${of('chapter').map(book).join('\n')}
## Built, on the test stage so far

${of('stage').map(book).join('\n')}
## Being built

Their skills still change. Don't describe them as finished.

${ideas(WORK)}
## Ideas only

Nothing is built, and new snakes are parked for now. Not for the website.

${ideas(PLANNED)}
## Set aside

Built, but no longer part of the plan. The Frost Jade Serpent takes its place. Not for the website.

${of('aside').map(book).join('\n')}`;
}

if (process.argv[1]?.endsWith('snakes.ts')) {
  writeFileSync(new URL('SNAKES.md', FOLDER), page());
  writeFileSync(new URL('data/snakes/snakes.json', FOLDER), json());
}
