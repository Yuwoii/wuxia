import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BRUSH } from '../src/lore/brush';
import { GIFTS, OLD_SELVES, STROKES } from '../src/lore/ending';
import { FOES, GATES, PEOPLE, REALM_LORE } from '../src/lore/names';
import { TIERS } from '../src/lore/ranks';
import { FLAGS, HOUSES } from '../src/lore/signs';
import { ALL_STONES, STONES } from '../src/lore/stones';
import type { Region } from '../src/sim/level';
import { dist2 } from '../src/sim/math';
import { REGIONS } from '../src/sim/regions';
import { Land } from '../src/sim/terrain';
import { ENEMIES, REALMS } from '../src/sim/tuning';
import { idleInput } from '../src/sim/types';
import { World } from '../src/sim/world';

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(join(dir, f.name)) : f.name.endsWith('.ts') ? [join(dir, f.name)] : []));
const ids = Object.keys(REGIONS) as Region['id'][];

describe('Chinese in the game', () => {
  it('has a brush letter for every character, or tools/font.py must be run again', () => {
    const have = new Set(BRUSH.flatMap((b) => [...b.chars]));
    // The beast path is only data for the Unreal game. The browser game never draws its names.
    const used = files('src').filter((f) => !f.endsWith('brush.ts') && !/[\\/]beasts[\\/]/.test(f)).flatMap((f) => readFileSync(f, 'utf8').match(/[\u3400-\u9fff]/g) ?? []);
    expect([...new Set(used)].filter((c) => !have.has(c)).join('')).toBe('');
  });

  it('is in traditional characters', () => {
    // The commonest simplified forms, any of which would be a slip.
    const slips = /[剑书画云东门马鸟龙风飞无万灯钟笔纸砚阁个们来时为这说话国见长开关电车张学习写读觉头发见气满还过进远运难双对欢]/;
    for (const f of files('src').filter((x) => !x.endsWith('brush.ts'))) expect(readFileSync(f, 'utf8').match(slips)?.[0], f).toBeUndefined();
  });

  it('stays in the world and off the screens', () => {
    for (const f of ['src/ui.ts', 'src/cultivation.ts', 'src/scroll.ts', 'src/style.css', 'src/lore/mercy.ts', 'index.html']) expect(readFileSync(f, 'utf8').match(/[\u3400-\u9fff]/)?.[0], f).toBeUndefined();
    // The names from src/lore must not come in by the back door. Only the title picture has one.
    for (const f of ['src/ui.ts', 'src/cultivation.ts']) expect(readFileSync(f, 'utf8').replace('TITLE.han', '').match(/\.\w*[hH]an\b/)?.[0], f).toBeUndefined();
  });

  it('names every realm, person and foe', () => {
    expect(REALM_LORE.length).toBe(REALMS.length);
    for (const k of Object.keys(ENEMIES)) expect(FOES[k as keyof typeof FOES], k).toBeTruthy();
    for (const r of Object.values(REGIONS)) for (const n of r.npcs) expect(PEOPLE[n.id], n.id).toBeTruthy();
  });

  it('pairs couplets line for line', () => {
    const pairs = [...Object.values(HOUSES).flat().map((h) => h.couplet), ...Object.values(GATES).map((g) => ('couplet' in g ? g.couplet : undefined))];
    for (const p of pairs) if (p) expect(p[0].length, p.join(' / ')).toBe(p[1].length);
    for (const id of ids) expect(HOUSES[id].length, id).toBe(REGIONS[id].buildings.length);
  });
});

describe('the ending', () => {
  it('has a line for every stroke and an old self for every boss', () => {
    expect(STROKES.length).toBe(REALM_LORE.length);
    expect(OLD_SELVES.map((o) => o.boss)).toEqual(ids.map((id) => REGIONS[id].arena!.boss));
  });
  it('gives its treasures in order, the last with the Martial Saint', () => {
    const tiers = GIFTS.map((g) => g.tier);
    expect(tiers).toEqual([...tiers].sort((a, b) => a - b));
    expect(tiers.map((t) => TIERS[t - 1].han)).toEqual(['結丹', '大宗師', '武王', '武聖']);
  });
});

describe('inscriptions', () => {
  it('have ids of their own', () => expect(new Set(ALL_STONES.map((s) => s.id)).size).toBe(ALL_STONES.length));

  it.each(ids)('stand free and can be read in %s', (id) => {
    const land = Land.of(REGIONS[id]);
    const w = new World(1, { version: 1, realm: 3, essence: 0, herbs: 0, shrine: -1, lotuses: [], bossDown: true, met: true, time: 0, region: id });
    for (const s of [...STONES[id], ...FLAGS[id].map((f) => ({ ...f, id: f.text }))]) {
      const { region } = land;
      for (const b of region.buildings) {
        const [dx, dz] = [s.x - b.x, s.z - b.z];
        const inside = Math.abs(dx * Math.cos(b.yaw) - dz * Math.sin(b.yaw)) < b.w / 2 + 0.6 && Math.abs(dx * Math.sin(b.yaw) + dz * Math.cos(b.yaw)) < b.d / 2 + 0.6;
        expect(inside, `${s.id} is inside a house`).toBe(false);
      }
      for (const p of [...region.props.filter((q) => q.r), ...region.npcs]) expect(dist2(s.x, s.z, p.x, p.z), `${s.id} is too near something`).toBeGreaterThan(1.8);
      for (const q of region.shrines) expect(dist2(s.x, s.z, q.x, q.z), `${s.id} is too near a shrine`).toBeGreaterThan(5.2);
    }
    for (const f of FLAGS[id]) expect(land.terrain.height(f.x, f.z), `${f.text} stands on dry ground`).toBeGreaterThan(0.3);
    for (const s of STONES[id]) {
      const y = land.stoneBase(s);
      expect(y, `${s.id} is dry`).toBeGreaterThan(0.3);
      w.enemies.length = 0;
      const p = w.player;
      p.x = s.x + Math.sin(s.yaw) * 2;
      p.z = s.z + Math.cos(s.yaw) * 2;
      p.y = w.floor(p.x, p.z, y + 1.5);
      p.state = 'move';
      expect(Math.abs(p.y - y), `${s.id} can be stood in front of`).toBeLessThan(1.7);
      w.step({ ...idleInput(), interact: true });
      expect(w.events.some((e) => e.type === 'read' && e.id === s.id), s.id).toBe(true);
    }
    expect(w.read.size).toBe(STONES[id].length);
    const again = new World(1, w.toSave());
    expect(again.read.size).toBe(w.read.size);
  });
});
