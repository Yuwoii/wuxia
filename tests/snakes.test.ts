import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { json, page, PLANNED, SKILLS, SNAKES, WORK } from '../tools/snakes';

const read = (name: string) => readFileSync(new URL(`../docs/${name}`, import.meta.url), 'utf8');

it('the snake book is up to date. If not: npm run snakes', () => {
  expect(read('SNAKES.md') === page()).toBe(true);
  expect(read('data/snakes/snakes.json') === json()).toBe(true);
});

it('knows every snake of the game, each with five keys', () => {
  expect(new Set(SKILLS.map((k) => k.snake))).toEqual(new Set(SNAKES.map((s) => s.id)));
  for (const s of SNAKES) expect(SKILLS.filter((k) => k.snake === s.id).map((k) => k.key).join(''), s.id).toBe('123TE');
  for (const k of SKILLS) expect(k.title && k.text, `${k.snake} ${k.key}`).toBeTruthy();
});

it('names no gender for a snake', () => {
  // "He" and "his" are enemies in the texts of the skills, so there only the female words are looked for.
  expect(page() + json()).not.toMatch(/\b(she|her|hers|herself)\b/i);
  expect([...SNAKES.flatMap((s) => [s.look, s.plays]), ...WORK.flat(), ...PLANNED.flat()].join(' ')).not.toMatch(/\b(he|him|his|himself)\b/i);
});
