import { FORMS, MOVES, REALM_LORE, TECHNIQUE_HAN } from './lore/names';
import { ALL_STONES, STONES, type Stone } from './lore/stones';
import { MASTERS } from './lore/masters';
import type { ManualId } from './sim/duels';
import { PLACES } from './lore/names';
import { REGIONS } from './sim/regions';
import { ECHO, INTENT, LINE, PAINT, REALMS, RIDE, RISE, TECHNIQUES, TREAD, WALL } from './sim/tuning';
import type { World } from './sim/world';

/** What the player reads: a card for one inscription, and the journal in the pause menu. */

/** 永 in its eight strokes, in the order of writing, on a square of 100. */
const YONG = [
  'M43 5Q55 8 61 16Q64 22 59 25Q54 26 51 20Q48 12 43 5Z',
  'M33 33Q43 33 50 29Q55 26 60 31Q56 36 48 37Q40 39 36 40Q32 38 33 33Z',
  'M50 30Q57 27 61 32Q59 38 59 48L59 82Q58 89 52 90Q50 84 51 74L51 42Q51 35 50 30Z',
  'M58 80Q58 92 50 97Q46 90 34 84Q32 82 36 82Q46 85 51 83Z',
  'M8 51Q12 49 20 50Q30 48 38 44Q43 43 45 47Q42 51 34 53Q22 56 15 57Q9 56 8 51Z',
  'M40 44Q46 43 46 48Q39 66 25 77Q14 86 4 90Q3 88 6 86Q29 70 40 44Z',
  'M80 30Q88 32 86 37Q77 46 62 53Q59 53 61 50Q72 42 80 30Z',
  'M60 48Q65 60 76 69Q86 77 97 79Q99 81 95 83Q86 86 80 90Q76 91 72 86Q61 72 58 54Z',
];

export function yong(strokes: number) {
  return `<svg class="yong" viewBox="0 0 100 100" role="img" aria-label="The character yong, ${strokes} of 8 strokes written">${YONG.map((d, i) => `<path d="${d}" class="${i < strokes - 1 ? 'on' : i === strokes - 1 ? 'on now' : ''}"/>`).join('')}</svg>`;
}

const el = (tag: string, cls: string, text = '') => {
  const e = document.createElement(tag);
  e.className = cls;
  e.textContent = text;
  return e;
};

/** Fills a card with an inscription: the Chinese in columns from the right, then what it says and why it is there. */
export function showStone(card: HTMLElement, s: Stone, hint: string) {
  const han = el('div', 'han');
  han.lang = 'zh-Hant';
  han.append(el('b', '', s.head), ...s.han.map((line) => el('span', '', line)));
  const text = el('div', 'text');
  text.append(el('h3', '', s.title), el('p', 'english', s.english));
  if (s.by) text.append(el('p', 'by', s.by));
  text.append(el('p', 'note', s.note), el('small', '', hint));
  card.replaceChildren(han, text);
}

/** Every form of the sword known so far, with the realm that brings it. */
function forms(realm: number): { han: string; name: string }[] {
  const first = [MOVES.five, FORMS.swift, FORMS.stem, FORMS.dodge, MOVES.shadow, FORMS.guard, FORMS.deflect, MOVES.last];
  const later: [number, { han: string; name: string }][] = [
    [1, FORMS.plunge], [RISE.realm, MOVES.rising], [TREAD.realm, MOVES.dragonfly], [WALL.realm, MOVES.eaves], [INTENT.realm, MOVES.thousand],
    ...TECHNIQUES.map((t, i): [number, { han: string; name: string }] => [i + 1, { han: TECHNIQUE_HAN[i], name: t.name }]),
    [3, FORMS.fly], [ECHO.realm, FORMS.echo], [PAINT.realm, FORMS.paint], [RIDE.realm, FORMS.ride], [LINE.realm, FORMS.line],
  ];
  return [...first, ...later.filter(([r]) => realm >= r).map(([, f]) => f)];
}

export function showJournal(root: HTMLElement, w: World, open: (s: Stone) => void) {
  const { realm } = w.player;
  const lore = REALM_LORE[realm];
  const art = el('section', 'art');
  art.innerHTML = yong(realm + 1);
  const words = el('div', '');
  const title = el('h3', '', `${REALMS[realm].name} `);
  const han = el('span', 'zh', lore.han);
  han.lang = 'zh-Hant';
  title.append(han);
  words.append(title, el('p', '', `Stroke ${realm + 1} of 8: ${lore.stroke} ${lore.pinyin}. ${lore.says}`));
  art.append(words);

  const list = el('div', 'forms');
  for (const f of forms(realm)) {
    const row = el('div', '');
    row.append(el('span', 'zh', f.han), el('span', '', f.name));
    list.append(row);
  }

  // Manuals that were won, and what people say of the masters who still hold theirs.
  const books = el('div', 'books');
  for (const m of MASTERS) {
    const mine = w.manuals.has(m.id as ManualId);
    if (!mine && m.region !== w.region.id) continue;
    const row = el('div', mine ? 'mine' : '');
    row.append(el('span', 'zh', mine ? m.manualHan : '？'), el('span', '', mine ? `${m.manual}, from ${m.name}. ${m.twist}.` : `They say a master of the sword is at ${m.place.replace(/,? near \([^)]*\)/, '')}.`));
    books.append(row);
  }

  const found = el('div', 'found');
  for (const [id, stones] of Object.entries(STONES) as [keyof typeof STONES, Stone[]][]) {
    const read = stones.filter((s) => w.read.has(s.id));
    if (!read.length && id !== w.region.id) continue;
    const head = el('h3', '', `${REGIONS[id].name} `);
    head.append(el('span', 'zh', PLACES[id].han), el('i', '', ` ${read.length} of ${stones.length}`));
    const row = el('div', 'stones');
    for (const s of read) {
      const b = document.createElement('button');
      b.append(el('span', 'zh', s.head), el('span', '', s.title));
      b.onclick = () => open(s);
      row.append(b);
    }
    if (!read.length) row.append(el('p', '', 'Nothing read here yet. Look for stones by the road.'));
    found.append(head, row);
  }
  root.replaceChildren(art, el('h3', '', 'Forms'), list, el('h3', '', 'Manuals'), books, el('h3', '', `Inscriptions, ${w.read.size} of ${ALL_STONES.length}`), found);
}
