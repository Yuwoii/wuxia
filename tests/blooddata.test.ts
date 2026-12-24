import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { BLOODLINES, BLOOD_FOLDER, bloodTables, LEGACIES, STAGES } from '../tools/blooddata';

const awakenings = BLOODLINES.flatMap((b) => b.levels.flatMap((l) => (l.kind === 'awakening' ? [{ ...l, of: b.id }] : [])));
const traits = BLOODLINES.flatMap((b) => b.levels.flatMap((l) => (l.kind === 'awakening' ? [l] : l.options)));

test('the tables are those the sources give: npm run export', () => {
  for (const [name, text] of Object.entries(bloodTables())) expect(readFileSync(new URL(name, BLOOD_FOLDER), 'utf8'), name).toBe(text);
});

test('every bloodline has nine levels, awakenings on the odd ones and a choice of two on the even ones', () => {
  expect(STAGES.map((s) => s.level)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  STAGES.forEach((s, i) => i && expect(s.tier).toBeGreaterThan(STAGES[i - 1].tier));
  for (const b of BLOODLINES) {
    expect(b.levels.map((l) => l.level), b.id).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    for (const l of b.levels) {
      expect(l.kind, b.id).toBe(l.level % 2 ? 'awakening' : 'refinement');
      if (l.level > 1) expect(l.deed, `${b.id} ${l.level}`).toBeTruthy();
      if (l.kind === 'awakening' && l.level > 1) expect(l.sight && l.burden, `${b.id} ${l.level}`).toBeTruthy();
    }
  }
});

test('five standard bloodlines at the start, all others belong to a legacy', () => {
  expect(BLOODLINES.filter((b) => b.standard)).toHaveLength(5);
  for (const b of BLOODLINES) expect(LEGACIES.some((l) => l.id === b.id), b.id).toBe(!b.standard);
  for (const l of LEGACIES) expect(!!l.take, l.id).toBe(BLOODLINES.some((b) => b.id === l.id));
  // One find in a tier, so that no two finds compete.
  expect(new Set(LEGACIES.map((l) => l.tier)).size).toBe(LEGACIES.length);
});

test('texts follow docs/WRITING.md: short, no Chinese, names once', () => {
  for (const t of traits) expect(t.does.split(' ').length, t.does).toBeLessThanOrEqual(32);
  const titles = traits.map((t) => t.title);
  expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
  const shown = JSON.stringify([BLOODLINES, LEGACIES], (k, v) => (k.endsWith('han') ? undefined : v));
  expect(shown).not.toMatch(/[\u3400-\u9fff]|—|;/);
});

test('whatever deals damage says whom it hits', () => {
  for (const a of awakenings) if (a.damage || a.balance) expect(a.hits, `${a.of} ${a.level}`).toMatch(/^(Single target|Multi-target|AoE)$/);
});
