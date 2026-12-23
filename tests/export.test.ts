import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { FOLDER, tables } from '../tools/export';

const files = Object.entries(tables());

it.each(files)('docs/data/%s is what the game says. If not: npm run export', (name, text) => {
  expect(readFileSync(new URL(name, FOLDER), 'utf8') === text).toBe(true);
});

it('gives every row a name of its own, and every number a value', () => {
  for (const [name, text] of files) {
    expect(text).not.toMatch(/NaN|Infinity|undefined|\[object/);
    if (!name.endsWith('.csv')) continue;
    const names = [...text.matchAll(/^"(\w+)",/gm)].map((m) => m[1]);
    expect(new Set(names).size, name).toBe(names.length);
  }
});
