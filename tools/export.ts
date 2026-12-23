/**
 * Writes the rules of the climb as tables that another engine can load: npm run export, into docs/data/.
 * docs/data/README.md says what each table means. The game stays the source: change a number there, run this again, and a test compares the two.
 * Words that belong to the painted scroll are replaced by tools/world.ts, since the world of the Unreal game is real.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { GIFTS } from '../src/lore/ending';
import { FOES, REALM_LORE } from '../src/lore/names';
import { GRADES, LEVEL_HAN, STAGES, TIERS, VESSELS } from '../src/lore/ranks';
import { SPINES } from '../src/lore/yong';
import { edge, effort, LADDER, lesson, levelEffort, need, place, RANKS, shown, spell, stepInto, worth } from '../src/sim/cultivation';
import { ENDING, GATE_OF_THE_NAME, strokeLength, TREASURE_TEXT, treasureGifts } from '../src/sim/ending';
import { GEAR, ROBES, SWORDS } from '../src/sim/gear';
import { type Bonus, bonus, CIRCUIT, combine, GIFT_LIMIT, KNOTS, noVessels, pointsAt, VESSEL_MAX, VESSEL_TEXT } from '../src/sim/meridians';
import { BITE, HOT, TRIALS } from '../src/sim/trials';
import * as tuning from '../src/sim/tuning';
import * as twists from '../src/sim/twists';
import type { Player } from '../src/sim/types';
import { WAY, WAYS } from '../src/sim/ways';
import { beastTables } from './beastdata';
import { inWorld } from './world';

type Cell = string | number | boolean | undefined;
type Row = { Name: string } & Record<string, Cell>;

/** One table. Every row has the same columns, and text is always quoted, since it holds commas. */
function csv(rows: Row[]) {
  const columns = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  // An empty cell is no number to an importer, so what a row does not have is 0, false or nothing at all, by its column.
  const none = Object.fromEntries(columns.map((c) => [c, { number: 0, boolean: false, string: '' }[typeof rows.find((r) => r[c] !== undefined)![c] as 'number' | 'boolean' | 'string']]));
  const cell = (v: Cell) => ( typeof v === 'string' ? `"${v.replaceAll('"', '""')}"` : String(v));
  return `${[columns.join(','), ...rows.map((r) => columns.map((c) => cell(r[c] ?? none[c])).join(','))].join('\n')}\n`;
}
const json = (v: unknown) => `${JSON.stringify(v, null, 1)}\n`;
const plain = bonus(noVessels());
const changes = (b: Partial<Bonus>) => Object.entries(b).filter(([k, v]) => v !== plain[k as keyof Bonus]).map(([k, v]) => `${k}=${v}`).join(' ');

const pieces = (list: { id: string; han: string; name: string; trait: string; deed: string; gives?: Partial<Bonus> }[]) => list.map((g): Row => {
  const { time = 1, range = 1, ground = 1, air = 1 } = g as { time?: number; range?: number; ground?: number; air?: number };
  return { Name: g.id, Han: g.han, Title: g.name, Trait: g.trait, Deed: g.deed, CutTime: time, Reach: range, GroundDamage: ground, AirDamage: air, Gives: changes(g.gives ?? {}) };
});

/** Numbers that a rebuild has to reach, to nine digits. */
function checks() {
  const full = noVessels().map((_, i) => (i === 1 || i === 5 ? VESSEL_MAX : 10));
  const pairs = [[0, 0], [1, 0], [3, 2], [30, 29], [30, 0], [0, 30], [283, 270], [270, 283], [599, 0], [599, 598]];
  return {
    place: [0, 29, 30, 283, 569, 599].map((rank) => ({ rank, ...place(rank) })),
    edge: pairs.map(([a, b]) => ({ a, b, is: edge(a, b) })),
    lesson: pairs.map(([foe, own]) => ({ foe, own, is: lesson(foe, own) })),
    need: [0, 29, 30, 299, 569, 598].map((rank) => ({ rank, is: need(rank) })),
    levelEffort: [0, 299, 598].map((rank) => ({ rank, is: levelEffort(rank) })),
    spelled: [100, 9999, 10000, 34200, 1e8, 2.5e13, 1e20].map((n) => ({ n, is: spell(n) })),
    points: [0, 2, 3, 599].map((rank) => ({ rank, is: pointsAt(rank) })),
    bonus: [{ vessels: full, circuit: [] as number[] }, { vessels: full, circuit: [1, 5] }].map((v) => ({ ...v, is: bonus(v.vessels, v.circuit) })),
    gifts: [[{ hp: 1.2 }, { hp: 1.3 }], [{ hp: 1.5 }, { hp: 1.5 }], [{ blade: 0.5 }, { blade: 0.6 }], [{ insight: 3 }], [{ deflect: 0.04 }, { deflect: 0.03 }]].map((gifts) => ({ gifts, changes: changes(combine(plain, ...gifts)) })),
  };
}

export function tables(): Record<string, string> {
  return {
    'ranks.csv': csv(Array.from({ length: RANKS }, (_, rank) => {
      const { tier, level, grade } = place(rank);
      return {
        Name: `Rank${rank}`, Rank: rank, Tier: tier + 1, Level: level + 1, Grade: grade + 1, Title: `${TIERS[tier].name} ${level + 1}, ${GRADES[grade].name}`,
        Han: `${TIERS[tier].han}${LEVEL_HAN[level]}層${GRADES[grade].han}`, Step: stepInto(rank), LogMight: Math.log(edge(rank, 0)), Shown: shown(rank), Worth: worth(rank), Effort: rank < RANKS - 1 ? effort(rank) : 0,
        // The last rank leads nowhere, which a table can only say with a number that no sum reaches.
        Need: rank < RANKS - 1 ? need(rank) : -1, Points: pointsAt(rank),
      };
    })),
    'tiers.csv': csv(inWorld('tiers', TIERS.map((t, i) => ({ Name: `Tier${i + 1}`, Tier: i + 1, Han: t.han, Title: t.name, Says: t.says, Stage: STAGES[Math.floor(i / 5)].name, FirstRank: i * 30, CircuitPlaces: CIRCUIT.filter((c) => i >= c).length })))),
    'realms.csv': csv(tuning.REALMS.map((r, i) => ({ Name: `Realm${i + 1}`, Realm: i + 1, Han: REALM_LORE[i].han, Title: r.name, Seal: r.seal, FromRank: tuning.RANKING.realm[i], Health: r.hp, Qi: r.qi, Power: r.power, Walk: r.walk, Run: r.run }))),
    'vessels.csv': csv(VESSELS.map((v, i) => {
      const at = (n: number, on: boolean) => changes(bonus(noVessels().map((_, k) => (k === i ? n : 0)), on ? [i] : []));
      return { Name: `Vessel${i + 1}`, Han: v.han, Title: v.name, OpensWithRealm: i + 1, EachPoint: VESSEL_TEXT[i].each, AtTen: VESSEL_TEXT[i].ten, AtFull: VESSEL_TEXT[i].full, GivesOne: at(1, false), GivesTen: at(KNOTS[0], false), GivesFull: at(VESSEL_MAX, false), GivesFullOnCircuit: at(VESSEL_MAX, true) };
    })),
    'ways.csv': csv(WAYS.flatMap((w) => w.options.map((o, i) => ({ Name: o.id, Move: w.move, MoveHan: w.han, OpensAtTier: w.tier + 1, Option: i + 1, Han: o.han, Title: o.name, Rule: o.rule })))),
    'trials.csv': csv(TRIALS.map((t, i) => ({ Name: `Gate${i + 2}`, IntoTier: i + 2, Han: t.han, Title: t.name, Hint: t.hint, Shapes: t.shapes.join(' '), InTurns: !!t.turns, GapStart: t.gap[0], GapEnd: t.gap[1], Hot: !!t.hot, ShrinksTo: t.shrink ?? 1, BoltShare: Number((BITE[0] + BITE[1] * i).toFixed(4)) }))),
    'twists.csv': csv(inWorld('twists', twists.TWISTS.map((t) => ({ Name: t.id, Han: t.han, Title: t.name, Rule: t.rule, OpensAtTier: t.tier + 1, Teaches: t.teach })))),
    'swords.csv': csv(pieces(SWORDS)),
    'robes.csv': csv(pieces(ROBES).map(({ CutTime: _t, Reach: _r, GroundDamage: _g, AirDamage: _a, ...r }) => r as Row)),
    'treasures.csv': csv(inWorld('treasures', GIFTS.map((g) => ({ Name: g.id, Han: g.han, Title: g.name, From: g.from, FromHan: g.fromHan, Tier: g.tier, After: g.after, Gives: changes(combine(plain, treasureGifts({ treasures: [g.id] } as Player))), Text: TREASURE_TEXT[g.id], Lines: g.lines.join('\n') })))),
    'foes.csv': csv(inWorld('foes', Object.entries(tuning.ENEMIES).map(([kind, e]) => ({ Name: kind, Han: FOES[kind as keyof typeof FOES], Title: e.name, NativeRealm: kind in twists.NATIVE ? twists.NATIVE[kind as keyof typeof twists.NATIVE]! + 1 : undefined, Health: e.hp, Speed: e.speed, Radius: e.radius, Height: e.height, Teaches: e.essence, Poise: e.poise, Sight: e.sight, Keep: e.keep, RestLeast: e.rest[0], RestMost: e.rest[1], KneelsFor: tuning.REEL[kind as keyof typeof tuning.REEL] ?? 0.9 })))),
    'attacks.csv': csv(Object.entries(tuning.ENEMIES).flatMap(([kind, e]) => e.attacks.map((a) => ({ Name: `${kind}_${a.name}`, Foe: kind, ...Object.fromEntries(Object.entries(a).map(([k, v]) => [k === 'name' ? 'Attack' : k[0].toUpperCase() + k.slice(1), v])) })))),
    'rules.json': json({
      ladder: LADDER, vessels: { max: VESSEL_MAX, knots: KNOTS, circuitFromTier: CIRCUIT.map((t) => t + 1), giftLimit: GIFT_LIMIT, plain }, ways: WAY, gear: { swordsFromTier: GEAR.swords + 1, robesFromTier: GEAR.robes + 1, intentForQi: GEAR.intent },
      trials: { hot: HOT }, twists: { fresh: twists.FRESH, guests: twists.GUESTS, thunder: twists.THUNDER, edgeless: twists.EDGELESS, breath: twists.BREATH, night: twists.NIGHT },
      ending: { ...ENDING, tier: ENDING.tier + 1, lockedRank: GATE_OF_THE_NAME, strokes: SPINES.map((points, i) => ({ points, metres: strokeLength(i) })) },
      // Everything else that has a number, by its name in src/sim/tuning.ts.
      tuning: Object.fromEntries(Object.entries(tuning).filter(([k, v]) => typeof v !== 'function' && !['ENEMIES', 'REALMS', 'REEL'].includes(k)).sort(([a], [b]) => (a < b ? -1 : 1))),
    }),
    'checks.json': json(checks()),
    ...beastTables(csv, json),
  };
}

export const FOLDER = new URL('../docs/data/', import.meta.url);
if (process.argv[1]?.endsWith('export.ts')) {
  mkdirSync(new URL('beasts/', FOLDER), { recursive: true });
  for (const [name, text] of Object.entries(tables())) writeFileSync(new URL(name, FOLDER), text);
}
