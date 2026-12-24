/**
 * Writes the bloodlines and legacies as tables for another engine: npm run export, into docs/data/blood/.
 * The sources are bloodlines.json and legacies.json in that folder, written by hand. docs/BLOODLINES.md says why, docs/data/blood/README.md what each table means.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export type Numbers = Record<string, number>;
export interface Awakening {
  level: number; kind: 'awakening'; title: string; han: string; does: string; hits: string; area: string; damage: number; balance: number; numbers: Numbers;
  /** The small scene that opens the level: what you find, what it does to you, what turns it into the trait. Level 1 has none. */
  sight?: string; burden?: string; deed?: string;
}
export interface Option { title: string; han: string; does: string; numbers: Numbers }
export interface Refinement { level: number; kind: 'refinement'; options: [Option, Option]; deed: string }
export interface Bloodline {
  id: string; title: string; han: string; wave: number; standard: boolean; asks: string; about: string; price: string; look: [string, string, string]; levels: (Awakening | Refinement)[];
}
export interface Legacy {
  id: string; kind: string; tier: number; minutes: number; ground: string; who: string; who_han: string; where: string; where_han: string; clue: string; scene: string; trial: string;
  take: string; karma_take: number; learn: string; keepsake: { title: string; does: string; numbers: Numbers }; rest: string; karma_rest: number;
}

export const BLOOD_FOLDER = new URL('../docs/data/blood/', import.meta.url);
const read = (file: string) => JSON.parse(readFileSync(new URL(file, BLOOD_FOLDER), 'utf8'));
export const { stages: STAGES, bloodlines: BLOODLINES } = read('bloodlines.json') as { stages: { level: number; title: string; tier: number }[]; bloodlines: Bloodline[] };
export const LEGACIES = read('legacies.json') as Legacy[];

type Row = { Name: string } & Record<string, string | number | boolean>;
function csv(rows: Row[]) {
  const columns = Object.keys(rows[0]);
  if (rows.some((r) => Object.keys(r).join() !== columns.join())) throw new Error('rows with other columns');
  if (new Set(rows.map((r) => r.Name)).size !== rows.length) throw new Error('a name twice');
  const cell = (v: string | number | boolean) => (typeof v === 'string' ? `"${v.replaceAll('"', '""')}"` : String(v));
  return `${[columns.join(','), ...rows.map((r) => columns.map((c) => cell(r[c])).join(','))].join('\n')}\n`;
}

export function bloodTables(): Record<string, string> {
  const traits: Row[] = [], numbers: Row[] = [], awakenings: Row[] = [];
  const count = (trait: string, n: Numbers) => { for (const [key, value] of Object.entries(n)) numbers.push({ Name: `${trait}_${key}`, Trait: trait, Key: key, Value: value }); };
  for (const b of BLOODLINES) for (const l of b.levels) {
    const row = (o: Option | Awakening, letter: '' | 'a' | 'b') => {
      const id = `${b.id}_${l.level}${letter}`, whole = 'hits' in o;
      traits.push({
        Name: id, Bloodline: b.id, Level: l.level, Option: letter.toUpperCase(), Kind: l.kind, Han: o.han, Title: o.title, Does: o.does,
        Hits: whole ? o.hits : '', Area: whole ? o.area : '', Damage: whole ? o.damage : 0, Balance: whole ? o.balance : 0, Cooldown: o.numbers.again_s ?? 0,
      });
      count(id, o.numbers);
    };
    if (l.kind === 'awakening') row(l, ''); else { row(l.options[0], 'a'); row(l.options[1], 'b'); }
    if (l.level > 1) awakenings.push({ Name: `${b.id}_${l.level}`, Bloodline: b.id, Level: l.level, Kind: l.kind, Sight: 'sight' in l ? l.sight! : '', Burden: 'burden' in l ? l.burden! : '', Deed: l.deed! });
  }
  for (const l of LEGACIES) count(`keepsake_${l.id}`, l.keepsake.numbers);
  return {
    'stages.csv': csv(STAGES.map((s) => ({ Name: `level_${s.level}`, Level: s.level, Title: s.title, OpensAtTier: s.tier }))),
    'bloodlines.csv': csv(BLOODLINES.map((b) => ({ Name: b.id, Han: b.han, Title: b.title, Standard: b.standard, Wave: b.wave, Asks: b.asks, About: b.about, Drawback: b.price, Look1: b.look[0], Look5: b.look[1], Look9: b.look[2] }))),
    'traits.csv': csv(traits),
    'awakenings.csv': csv(awakenings),
    'numbers.csv': csv(numbers),
    'legacies.csv': csv(LEGACIES.map((l) => ({
      Name: l.id, Kind: l.kind, Bloodline: BLOODLINES.some((b) => b.id === l.id) ? l.id : '', Tier: l.tier, Minutes: l.minutes, Ground: l.ground, Person: l.who, PersonHan: l.who_han, Place: l.where, PlaceHan: l.where_han,
      Clue: l.clue, Scene: l.scene, Trial: l.trial, Take: l.take, KarmaTake: l.karma_take, Learn: l.learn, Keepsake: l.keepsake.title, KeepsakeDoes: l.keepsake.does, Rest: l.rest, KarmaRest: l.karma_rest,
    }))),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) for (const [name, text] of Object.entries(bloodTables())) writeFileSync(new URL(name, BLOOD_FOLDER), text);
