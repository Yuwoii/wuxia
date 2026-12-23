import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { FATE_FOLDER, fateTables } from '../tools/fatedata';

it('has the tables of birth and karma for the rebuild up to date', () => {
  for (const [name, text] of Object.entries(fateTables)) expect(readFileSync(new URL(name, FATE_FOLDER), 'utf8'), `${name}: run npx tsx tools/fatedata.ts`).toBe(text);
});
