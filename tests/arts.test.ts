import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ARTS_FOLDER, artsTables, floorOf, lessons, pace, STATES, stepsOf, STYLES, worth } from '../tools/artsdata';
import { bold, TERMS } from '../tools/terms';

const words = (s: string) => s.split(/\s+/).length;
const skills = STYLES.flatMap((s) => s.skills.map((k) => ({ ...k, style: s.id })));

describe('the martial arts', () => {
  it('has twelve styles of one shape, each behind a door of its own', () => {
    expect(STYLES.length).toBe(12);
    expect(new Set(STYLES.map((s) => s.door.tier)).size).toBe(12);
    for (const s of STYLES) {
      expect([s.skills.length, s.finishers.length, s.cuts.length, s.meetings.length], s.id).toEqual([6, 2, 2, 2]);
      expect(s.small.skills.every((id) => s.skills.some((k) => k.id === id)) && s.small.skills.length === 3, s.id).toBe(true);
      expect(s.finishers.some((f) => f.id === s.small.finisher), s.id).toBe(true);
      expect(s.skills.some((k) => k.id === s.air.skill), s.id).toBe(true);
      expect(stepsOf(s), s.id).toBe(19);
    }
  });

  it('has everything phish named open by tier 7', () => {
    for (const id of ['yong', 'wudang', 'drunken', 'fire', 'tang', 'blood']) expect(STYLES.find((s) => s.id === id)!.door.tier, id).toBeLessThanOrEqual(7);
  });

  it('gives no two things the same name, and no skill of a style the verb of its sister', () => {
    const names = STYLES.flatMap((s) => [s.title, ...s.skills.flatMap((k) => [k.title, ...k.turns.map((t) => t.title)]), ...s.finishers.map((f) => f.title), s.footwork.title, s.inner.title, s.whole.title]);
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
    for (const s of STYLES) expect(new Set(s.skills.map((k) => k.verb)).size, s.id).toBe(6);
  });

  it('can be read once and understood', () => {
    for (const s of STYLES) expect(words(s.rule), `${s.id}: ${s.rule}`).toBeLessThanOrEqual(30);
    for (const k of skills) {
      expect(words(k.title), k.title).toBeLessThanOrEqual(5);
      expect(words(k.does), k.title).toBeLessThanOrEqual(30);
    }
  });

  // phish, 2026-12-23: "be concise", "measureable things like 2x damage", "same words for similar things like dash".
  it('uses the fixed terms and digits in every rule', () => {
    const rules = STYLES.flatMap((s) => [s.answer, s.rule, s.price, ...s.cuts, s.air.does, s.footwork.does, s.inner.does, s.whole.does, ...s.meetings.map((m) => m.does), ...s.finishers.map((f) => f.does), ...s.skills.flatMap((k) => [k.does, k.home, k.turns[0].does, k.turns[1].does])]);
    for (const r of rules) {
      expect(r).not.toMatch(/\b(teleport|thr[eo]wn? back|hurl|fling|flung|numb|stagger|burning ground|bleeding|tied|topple|trip up|rush|lunges|provoke|lure|protected|breath|layers? of frost|metres|seconds|half|third of)\b(?! (enemy|hit|time))/i);
      expect(r).not.toMatch(/\b(two|three|four|five|six|seven|eight|nine|ten|twelve|twenty) \w/i);
    }
    expect(new Set(TERMS.map((t) => t.term)).size).toBe(TERMS.length);
  });

  it('marks a term together with its number', () => {
    expect(bold('Dash 5 m back. 2.6x damage and Knockback 3 m. Root 1.5 s.')).toBe('**Dash 5 m** back. **2.6x damage** and **Knockback 3 m**. **Root 1.5 s**.');
    expect(bold('Becomes AoE: 67% damage to enemies within 7.5 m.')).toBe('Becomes **AoE**: **67% damage** to enemies within **7.5 m**.');
  });

  // phish, 2026-12-24: "make sure aoe damage is mentioned aswell and everything properly labeled".
  it('says for every skill and finisher whom it hits and where', () => {
    for (const k of [...skills, ...STYLES.flatMap((s) => s.finishers)]) {
      expect(['Single target', 'Multi-target', 'AoE', 'Single target + AoE', 'Copy', 'No damage'], k.title).toContain(k.target);
      expect(k.area, k.title).not.toBe('');
      expect(k.damage === 0 && k.poise <= 10, k.title).toBe(k.target === 'No damage');
      expect(k.does, `${k.title}: damage stands in its own labelled line`).not.toMatch(/\dx (balance )?damage/);
    }
  });

  // phish, 2026-12-23: the first texts read like a machine's. docs/WRITING.md has the rules, this catches the commonest slips.
  it('says plainly what things do', () => {
    const look = (v: unknown, key: string): void => {
      if (['han', 'sources', 'silhouette', 'id', 'asks', 'work'].includes(key)) return;
      if (typeof v === 'string') expect(v).not.toMatch(/\bfoes?\b|—|\bnot (just|only|merely)\b|\bis only a\b/i);
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) look(x, k);
    };
    for (const s of STYLES) look(s, '');
  });

  // phish, 2026-12-24, after the snake's coil: no second click, "make it all a long click".
  it('asks for one press or one hold, never a second press', () => {
    for (const k of skills) expect(['tap', 'hold', 'direction'], k.title).toContain(k.use);
    for (const s of STYLES) expect(JSON.stringify(s), s.id).not.toMatch(/recast|\bpress (it |the same key |dodge )?again/i);
  });

  it('shows no Chinese characters on a screen', () => {
    const look = (v: unknown, key: string): void => {
      if (key === 'han' || key === 'sources') return;
      if (typeof v === 'string') expect(v).not.toMatch(/\p{Script=Han}/u);
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) look(x, k);
    };
    for (const s of STYLES) look(s, '');
  });

  it('keeps the purse: at most twenty animations of its own for a style', () => {
    for (const s of STYLES) expect(s.clips_own, s.id).toBeLessThanOrEqual(20);
  });

  it('uses only the shared states', () => {
    for (const k of skills) if (k.state) expect(STATES.map((s) => s.Title).concat('Shaken'), k.title).toContain(k.state);
  });

  // phish, 2026-12-24, after the first Wudang: "i dont get what skill 2 does".
  it('has one short line with a number for the screen', () => {
    for (const k of [...skills, ...STYLES.flatMap((s) => s.finishers)]) {
      expect(words(k.hint), k.title).toBeLessThanOrEqual(8);
      expect(k.hint, k.title).toMatch(/\d/);
    }
  });

  // The same evening: "him just standing still looks weird".
  it('has no skill that only makes enemies attack, and no finisher in which the hero stands still', () => {
    for (const k of [...skills, ...STYLES.flatMap((s) => s.finishers)]) expect(k.target, k.title).not.toBe('No damage');
    for (const f of STYLES.flatMap((s) => s.finishers)) expect(f.does, f.title).not.toMatch(/stand still/i);
  });

  it('gives a reason to press: skills bring a quarter more than free cuts, unless they pay in something else', () => {
    // These bring little damage on one enemy: they turn blows, charge others, move a debt, gather or strike from far away. Wudang's three have the numbers that were measured in Unreal.
    const other = ['toast', 'paste', 'reassign', 'fling', 'spill', 'gather', 'circle', 'pierce'];
    for (const k of skills) if (!other.includes(k.verb)) expect(worth(k), `${k.style} ${k.title}`).toBeGreaterThanOrEqual(floorOf(k) - 3.5);
  });

  it('stays within the limits on paper against one boss', () => {
    for (const s of STYLES) {
      expect(s.boss, s.id).toBeGreaterThanOrEqual(0.9);
      expect(s.boss, s.id).toBeLessThanOrEqual(1.2);
    }
  });
});

describe('learning them', () => {
  it('teaches the whole only after four skills, footwork, inner art and a finisher', () => {
    for (const s of STYLES) {
      const before = lessons(s).slice(0, lessons(s).findIndex((l) => l.kind === 'whole')).map((l) => l.kind);
      // The door gives the first skill.
      expect([before.filter((k) => k === 'skill').length + 1, before.includes('footwork'), before.includes('inner'), before.includes('finisher')], s.id).toEqual([4, true, true, true]);
    }
  });

  it('never leaves a player without something to learn for longer than two levels', () => {
    const { out } = pace();
    const at = out.filter((o) => !o.what.startsWith('door')).map((o) => (o.tier - 1) * 10 + o.level);
    expect(Math.max(...at.slice(1).map((n, i) => n - at[i]))).toBeLessThanOrEqual(2);
    expect(at.at(-1)).toBeGreaterThanOrEqual(198);
  });
});

it('has the tables of the martial arts up to date', () => {
  for (const [name, text] of Object.entries(artsTables())) expect(readFileSync(new URL(name, ARTS_FOLDER), 'utf8'), `${name}: npm run export`).toBe(text);
});
