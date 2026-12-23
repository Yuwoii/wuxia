/**
 * Writes birth, karma, ways, houses, storms and the heart demon as tables for another engine: npx tsx tools/fatedata.ts, into docs/data/fate/.
 * The form is that of `tools/export.ts`: one CSV for each DataTable, and checks.json for what a rebuild has to reach. docs/data/fate/README.md says what
 * each means. The game stays the source, and a test compares the two.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { BLOOD_LORE, BODY_LORE, DEEDS, DEMON, ENVY, FATE_PEOPLE, PHYSIQUE_LORE, PULSE, RIVALS, SECT_LORE, TALENT_LORE, TERMS, WAY_LORE } from '../src/lore/fate';
import { BOUT, type Habit, readHabits } from '../src/sim/bouts';
import { ARTS, BEGGAR, CHIME, DEMONS, ENVY_FOR, FATE, type Birth, type Deed, GIFTS, KARMA, PATH_OF, PATHS, RIVAL, STORM, STROKES, YIN } from '../src/sim/fate';
import { MERCY } from '../src/sim/mercy';
import { type Path, SECTS, type SectId } from '../src/sim/sects';
import { ENEMIES } from '../src/sim/tuning';
import { World } from '../src/sim/world';

type Row = { Name: string } & Record<string, string | number | boolean>;
const files: Record<string, string> = {};
/** One table. Every row has the same columns, and text is always quoted, since it holds commas. */
const write = (file: string, rows: Row[]) => {
  if (new Set(rows.map((r) => r.Name)).size !== rows.length) throw new Error(`${file} has a name twice`);
  const columns = Object.keys(rows[0]);
  if (rows.some((r) => Object.keys(r).join() !== columns.join())) throw new Error(`${file} has rows with other columns`);
  const cell = (v: string | number | boolean) => (typeof v === 'string' ? `"${v.replaceAll('"', '""')}"` : String(v));
  files[`${file}.csv`] = `${[columns.join(','), ...rows.map((r) => columns.map((c) => cell(r[c])).join(','))].join('\n')}\n`;
};

/** What every number is for. A number without a line here stops the export. */
const NOTES: Record<string, Record<string, string>> = {
  Fate: {
    birth: 'Tier from which a birth is offered', settled: 'Tier from which a birth is for good', envied: 'Tier from which heaven looks at a body that is not flawless',
    'purity.mortal': 'Purity at birth', 'purity.jade': 'Purity at birth', 'purity.flawless': 'Purity at birth',
    'gate.0': 'Purity for a tier whose storm struck you', 'gate.1': 'Purity for a tier whose storm never struck you', 'storm.0': 'Purity for a storm of envy that struck you', 'storm.1': 'Purity for one that never did',
    flaw: 'Purity that a flawless body loses for each bolt that lands', clear: 'Purity from which a bolt thrown back strikes the nearest foe', jade: 'Purity from which a deflection softens the next wound', whole: 'Purity from which sword intent grows faster',
    'way.of': 'So many of the last deeds are looked at', 'way.need': 'So many of them must be alike to make a way',
  },
  Karma: {
    kill: 'For killing one who kneels', take: 'For taking his purse', bribe: 'For a place that was bought', betray: 'For joining a house while in another', root: 'For each new tier with a sharp root', loan: 'For each technique of Borrowed Hand',
    spare: 'Paid off by sparing one', storm: 'Paid off by a storm that is over', 'purse.0': 'Least silver in a purse', 'purse.1': 'Most silver in a purse', drop: 'Silver from each human foe killed', most: 'Karma cannot be more',
  },
  Envy: {
    deflect: 'For each blow thrown back, not for bolts', shadow: 'For each perfect dodge', finished: 'For each finisher', clean: 'For a fight of more than 4 seconds without a wound',
    flawless: 'Multiplies all of these for a flawless body', jade: 'Multiplies them from purity 85', whole: 'Multiplies them at purity 100, instead of the line above',
  },
  Storm: {
    owner: 'Id of heaven as the owner of a strike, internal', bolts: 'Bolts without karma', per: 'One bolt more for so much karma', most: 'Most bolts', gap: 'Between bolts, when it broke by itself', calledGap: 'Between bolts, when it was called', warn: 'The mark on the ground is shown for so long',
    damage: 'Share of the full health', foes: 'Damage of a bolt to a foe', poise: 'Balance that it takes from a foe', wait: 'The cloud hangs for so long before it can break', chance: 'That it breaks in a fight that is worth it', gather: 'From the breaking to the first bolt',
    lead: 'Aims so many seconds ahead of the player', insight: 'Learned from a storm that is over',
  },
  Yin: {
    own: 'Own cold for each stroke that hits', foe: 'Cold in each foe that it hits', slow: 'Pace of a foe from half cold', slowFirm: 'The same for heavy foes', half: 'Cold from which a foe is slow', warm: 'Cold that a foe loses in a second', fade: 'Own cold that is lost in a second out of a fight',
    least: 'Less cold than this stays in', burst: 'Damage of the burst for each point of cold', great: 'Cold from which the burst is a great one', share: 'Multiplies the damage of a great one', reach: 'Of the burst', hurt: 'Share of health lost by freezing oneself', shake: 'Balance that a heavy foe loses instead of standing frozen',
  },
  Chime: { most: 'Notes', last: 'Notes sound for so long after the last', others: 'Share of the damage for all but the nearest', reach: 'Of the notes', poise: 'Balance for each note', 'play.0': 'Damage of 0 notes', 'play.1': 'Damage of 1 note', 'play.2': 'Damage of 2 notes', 'play.3': 'Damage of 3 notes', 'play.4': 'Damage of 4 notes', 'play.5': 'Damage of 5 notes' },
  Ways: {
    shake: 'Orthodox: balance that a foe loses more when thrown back', window: 'Unorthodox: added to the time for a deflection', splash: 'Unorthodox: damage of a dodged blow to others in its mark', splashPoise: 'Unorthodox: balance that it takes',
    wet: 'Demonic: wet ink for a kill or a finisher, as a share of health', wetMost: 'Demonic: most wet ink', dry: 'Demonic: ink that dries in a second, as a share of health', herbs: 'Demonic: share of its healing that a herb keeps',
  },
  Arts: {
    last: 'One Word: strokes are forgotten so long after the last', free: 'One Word: so many different strokes make a technique free', all: 'One Word: so many make everyone near kneel', reach: 'One Word: how near', shake: 'One Word: balance that heavy foes lose instead',
    load: 'Shift the Load: damage', loadPoise: 'Shift the Load: balance', loadReach: 'Shift the Load: how far the next foe may be', hand: 'Borrowed Hand: multiplies the technique',
  },
  Beggars: { herbs: 'Most herbs a beggar can carry' },
  Rivals: { rests: 'Rests after a bribe until somebody asks', price: 'Silver that makes them go' },
  Demon: { from: 'Tier of the first', every: 'Tiers until the next', deeds: 'Deeds before the first', habits: 'Dodges and deflections that it remembers' },
  Ring: {
    ring: 'Radius of the ring in a trial', demonRing: 'Radius of the ring with the demon', mercy: 'Share of health after a lost fight in a ring', bow: 'Seconds from the end to the result', demon: 'Health of the demon before the power of the realm', demonTier: 'More of it for each tier after the third',
    late: 'Seconds by which its last cut waits for someone who deflects', ahead: 'How far to the side it strikes at who dodges', breaks: 'Dodges against the habit until it loses its balance', again: 'Seconds until it reads the player again',
  },
  Kneeling: {
    gone: 'A runaway is gone at this distance', time: 'Or after so many seconds', alone: 'One on the knees gets up when nobody is this near', reach: 'From here he can be spared', rise: 'Seconds from the word of mercy to his first step',
    health: 'The last of a band kneels below this share of health', near: 'If others fell this near to him', lately: 'No more than so many seconds ago', stay: 'No press counts for so long after he kneels', patience: 'Seconds that he waits for an answer',
  },
};
const TABLES = { Fate: FATE, Karma: KARMA, Envy: ENVY_FOR, Storm: STORM, Yin: YIN, Chime: CHIME, Ways: PATHS, Arts: ARTS, Beggars: BEGGAR, Rivals: RIVAL, Demon: DEMONS, Ring: BOUT, Kneeling: MERCY };
const flat = (o: object, before = ''): [string, number][] => Object.entries(o).flatMap(([k, v]) => (typeof v === 'number' ? [[before + k, v] as [string, number]] : v && typeof v === 'object' ? flat(v, `${before}${k}.`) : []));
write('numbers', Object.entries(TABLES).flatMap(([group, table]) => flat(table).filter(([k]) => `${group}.${k}` !== 'Storm.owner').map(([k, value]) => {
  const note = NOTES[group][k];
  if (!note) throw new Error(`No note for ${group}.${k}`);
  // Tiers count from 1 in the tables, and from 0 in the game.
  const tier = ['Fate.birth', 'Fate.settled', 'Fate.envied', 'Demon.from'].includes(`${group}.${k}`);
  return { Name: `${group}.${k}`, Group: group, Value: tier ? value + 1 : value, Note: note };
})));

const LOTS = { Blood: BLOOD_LORE, Body: PHYSIQUE_LORE, Root: TALENT_LORE };
write('births', Object.entries(LOTS).flatMap(([slot, lots]) => Object.entries(lots).map(([id, l]) => ({ Name: `${slot}.${id}`, Slot: slot, Id: id, Han: l.han, Title: l.name, Says: l.says, Good: l.good, Bad: l.bad }))));

const gift = (source: string, g: object): Row[] => Object.entries(g).map(([stat, value]) => ({ Name: `${source}.${stat}`, Source: source, Stat: stat, Multiply: value as number }));
write('gifts', [
  ...Object.entries(GIFTS.root).flatMap(([id, g]) => gift(`Root.${id}`, g)), ...Object.entries(GIFTS.body).flatMap(([id, g]) => gift(`Body.${id}`, g)),
  ...gift('Purity.whole', GIFTS.whole), ...Object.entries(GIFTS.sect).flatMap(([id, g]) => gift(`Sect.${id}`, g)),
]);

write('purity', [...BODY_LORE].reverse().map((b) => ({ Name: `Purity.${b.from}`, From: b.from, Han: b.han, Title: b.name, Rule: b.rule })));
write('ways', Object.entries(WAY_LORE).map(([id, l]) => ({ Name: id, Deed: Object.entries(PATH_OF).find(([, way]) => way === id)![0], Han: l.han, Title: l.name, Brush: l.tip, Says: l.says, Good: l.good, Bad: l.bad })));
write('sects', Object.values(SECTS).map((s) => {
  const { rule, need, seconds, foes } = s.trial;
  // No limit is -1, so that every row has the same columns.
  return { Name: s.id, Region: s.region, Keeper: s.npc, Way: s.path ?? '', TrialRule: rule, TrialNeed: need, TrialSeconds: seconds, TrialFoes: foes.join(' '), Bribe: s.bribe, MostKarma: s.most ?? -1, MostKills: s.mercy ?? -1, Exposes: s.id !== 'beggars' };
}));
write('strokes', STROKES.map((s, i) => ({ Name: s, Order: i + 1 })));
write('demon_attacks', ENEMIES.demon.attacks.map((a) => ({
  Name: a.name, Shape: a.shape, Size: a.size, Spread: a.spread, Windup: a.windup, Recover: a.recover, Damage: a.damage, MinRange: a.min, MaxRange: a.max, Weight: a.weight, Dash: a.dash ?? 0, Shot: a.shot ?? 0, Next: a.next ?? '',
})));

const words = (from: string, o: object): Row[] => Object.entries(o).flatMap(([k, v]) => (typeof v === 'string' ? [{ Name: `${from}.${k}`, Text: v }] : words(`${from}.${k}`, v as object)));
write('texts', [...words('Pulse', PULSE), ...words('Envy', ENVY), ...words('Deeds', DEEDS), ...words('Rivals', RIVALS), ...words('Demon', DEMON), ...words('Terms', TERMS), ...words('People', FATE_PEOPLE), ...words('Sect', SECT_LORE)]);

/** What a rebuild has to reach. Every line is played in the real rules. */
const hero = (tier: number, birth: Birth | null, deeds: Deed[] = [], sect: SectId | null = null) => {
  const w = new World(1, { version: 1, realm: 2, herbs: 4, shrine: 0, lotuses: [], met: true, bossDown: false, time: 0, rank: (tier - 1) * 30 });
  if (birth) w.fate.be(birth);
  w.fate.sect = sect;
  for (const d of deeds) w.fate.deed(d);
  return w.fate;
};
const births: Birth[] = [{ blood: 'plain', body: 'mortal', root: 'middling' }, { blood: 'yin', body: 'jade', root: 'dull' }, { blood: 'chime', body: 'flawless', root: 'sharp' }];
const lives: { deeds: Deed[]; root: Birth['root']; sect: SectId | null }[] = [
  { deeds: ['spare', 'spare', 'spare'], root: 'middling', sect: null }, { deeds: ['kill', 'take', 'kill', 'spare', 'kill'], root: 'middling', sect: null },
  { deeds: ['kill', 'take', 'take', 'take'], root: 'dull', sect: null }, { deeds: ['kill', 'kill', 'take'], root: 'middling', sect: 'borrowed' }, { deeds: ['kill', 'kill'], root: 'middling', sect: 'yong' },
];
const minds: Habit[][] = [[], ['left', 'left', 'left', 'right'], ['right', 'right', 'right', 'left', 'deflect', 'deflect', 'deflect', 'deflect'], ['deflect', 'deflect', 'deflect', 'deflect', 'deflect']];
files['checks.json'] = `${JSON.stringify({
  gifts: births.flatMap((birth) => [null, ...Object.keys(SECTS) as SectId[]].map((sect) => ({ birth, sect, is: hero(3, birth, [], sect).gift() }))),
  deeds: lives.map(({ deeds, root, sect }) => {
    const f = hero(3, { blood: 'plain', body: 'mortal', root }, deeds, sect);
    return { deeds, root, sect, karma: f.karma, way: f.path as Path | null, stillIn: f.sect };
  }),
  bolts: [0, 9, 10, 45, 80, 200].map((karma) => ({ karma, is: Math.min(STORM.most, STORM.bolts + Math.floor(karma / STORM.per)) })),
  habits: minds.map((habits) => ({ habits, one: readHabits(habits, 1), two: readHabits(habits, 2) })),
}, null, 1)}\n`;

export const fateTables = files;
export const FATE_FOLDER = new URL('../docs/data/fate/', import.meta.url);
if (process.argv[1]?.endsWith('fatedata.ts')) {
  mkdirSync(FATE_FOLDER, { recursive: true });
  for (const [name, text] of Object.entries(files)) writeFileSync(new URL(name, FATE_FOLDER), text);
}
