import { YONG } from './lore/yong';
import { FORMS, MOVES, REALM_LORE, TECHNIQUE_HAN } from './lore/names';
import { ALL_STONES, STONES, type Stone } from './lore/stones';
import { MASTERS } from './lore/masters';
import type { ManualId } from './sim/duels';
import { PLACES } from './lore/names';
import { REGIONS } from './sim/regions';
import { ECHO, INTENT, LINE, PAINT, REALMS, RIDE, RISE, TECHNIQUES, TREAD, WALL } from './sim/tuning';
import type { World } from './sim/world';
import { GIFTS } from './lore/ending';
import { TREASURE_TEXT } from './sim/ending';

/** What the player reads: a card for one inscription, and the journal in the pause menu. */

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

  // The four treasures, once the three bosses have been met.
  const gifts = el('div', 'books');
  if (w.fallen.size >= 3) for (const g of GIFTS) {
    const mine = w.player.treasures.includes(g.id);
    const row = el('div', mine ? 'mine' : '');
    row.append(el('span', 'zh', mine ? g.han : '？'), el('span', '', mine ? `${g.name}, from ${g.from}. ${TREASURE_TEXT[g.id]}.` : `${g.from}: ${g.after}.`));
    gifts.append(row);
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
  root.replaceChildren(art, el('h3', '', 'Forms'), list, el('h3', '', 'Manuals'), books, ...(gifts.childElementCount ? [el('h3', '', 'Treasures'), gifts] : []), el('h3', '', `Inscriptions, ${w.read.size} of ${ALL_STONES.length}`), found);
}
