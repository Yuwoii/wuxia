import { GRADES, INKS, LEVEL_HAN, TIERS, TREASURES, VESSELS, WORDS } from './lore/ranks';
import { FOES } from './lore/names';
import { atGate, count, edge, LEVELS, need, place, PER_TIER, shown, spell, TOP } from './sim/cultivation';
import { CIRCUIT, circuitPlaces, KNOTS, spent, VESSEL_MAX, VESSEL_TEXT } from './sim/meridians';
import { REALMS } from './sim/tuning';
import { FRESH, TWISTS, type TwistId, twistOf } from './sim/twists';
import { WAYS, wayOpen } from './sim/ways';
import type { World } from './sim/world';
import { GEAR, type GearId, ROBES, robesOpen, SWORDS, swordsOpen } from './sim/gear';

/** The cultivation screen in the pause menu: where the player stands on the ladder, the vessels, and how deep the region is painted. */

export const rankName = (rank: number) => {
  const { tier, level, grade } = place(rank);
  return `${TIERS[tier].name} ${level + 1}, ${GRADES[grade].name}`;
};
export const rankHan = (rank: number) => {
  const { tier, level, grade } = place(rank);
  return `${TIERS[tier].han}${LEVEL_HAN[level]}${WORDS.level}${GRADES[grade].han}`;
};

const zh = (s: string) => `<span class="zh" lang="zh-Hant">${s}</span>`;
const levelName = (depth: number) => {
  const { tier, level } = place(depth * 3);
  return `${TIERS[tier].name} ${level + 1}`;
};

/** The depth that the player is choosing, by region, until the region is repainted. */
let choice: { region: string; depth: number; twist: TwistId | null } | null = null;

export function showLadder(root: HTMLElement, w: World, repainted: () => void) {
  const again = () => {
    // The panel is drawn anew after every tap, so the place in it is kept.
    const panel = root.closest('.panel')!;
    const [top, at] = [panel.scrollTop, (document.activeElement as HTMLElement | null)?.dataset.key];
    showLadder(root, w, repainted);
    panel.scrollTop = top;
    if (at) root.querySelector<HTMLElement>(`[data-key="${at}"]`)?.focus({ preventScroll: true });
  };
  const p = w.player;
  const { tier, level, grade } = place(p.rank);
  const treasure = Math.floor(tier / 5);
  const next = p.rank < TOP;
  const gate = atGate(p.rank);
  const what = !next ? 'There is nothing above this.' : w.sealed ? 'The last gate asks for a name. It opens once the picture is finished.' : w.gateReady ? `Sit at any shrine to break into ${TIERS[tier + 1].name}. What you gather until then is kept.` : `Next: ${rankName(p.rank + 1)}, ${gate ? `${edge(p.rank + 1, p.rank).toFixed(0)} times your might` : `+${((edge(p.rank + 1, p.rank) - 1) * 100).toFixed(1)}% might`}`;

  const chips = TREASURES.map((t, row) => `<div class="treasure"><b title="${t.name}">${zh(t.han)}</b>${TIERS.slice(row * 5, row * 5 + 5).map((x, i) => {
    const n = row * 5 + i;
    return `<div class="tier ${n < tier ? 'past' : n === tier ? 'here' : ''}" style="--ink:${i}">${zh(x.han)}<small>${x.name}</small></div>`;
  }).join('')}</div>`).join('');

  const pips = Array.from({ length: LEVELS }, (_, l) => `<i>${[0, 1, 2].map((g) => `<u class="${l * 3 + g < p.rank % PER_TIER ? 'on' : l === level && g === grade ? 'on now' : ''}"></u>`).join('')}</i>`).join('');

  const places = circuitPlaces(p.rank);
  const nextPlace = CIRCUIT[places];
  const ways = WAYS.map((way, i) => {
    if (!wayOpen(i, p.rank)) return `<div class="way shut">${zh(way.han)} ${way.move}<small>Opens with ${TIERS[way.tier].name}</small></div>`;
    const chosen = way.options[p.ways[i]];
    return `<div class="way"><div>${zh(way.han)} ${way.move}</div><div class="rules">${way.options.map((o, k) => `<button data-key="way${i}${k}" data-way="${i}" data-n="${k}" aria-pressed="${p.ways[i] === k}" ${w.inCombat ? 'disabled' : ''}>${zh(o.han)}<small>${o.name}</small></button>`).join('')}</div>
      ${chosen ? `<p>${chosen.rule}.</p>` : `<ul>${way.options.map((o) => `<li><b>${o.name}.</b> ${o.rule}.</li>`).join('')}</ul>`}</div>`;
  }).join('');

  const pieces = (list: { id: GearId; han: string; name: string; trait: string; deed: string }[], mine: GearId) => {
    const now = list.find((g) => g.id === mine)!;
    const waiting = list.filter((g) => !p.earned.includes(g.id));
    return `<div class="rules">${list.map((g) => `<button data-key="gear${g.id}" data-gear="${g.id}" aria-pressed="${g.id === mine}" ${w.inCombat || !p.earned.includes(g.id) ? 'disabled' : ''}>${zh(g.han)}<small>${g.name}</small></button>`).join('')}</div><p>${now.trait}.</p>${waiting.length ? `<ul>${waiting.map((g) => `<li><b>${g.name}</b>: ${g.deed}. ${g.trait}.</li>`).join('')}</ul>` : ''}`;
  };
  const gear = [
    [swordsOpen, 'Sword', '劍', SWORDS, p.sword, GEAR.swords] as const, [robesOpen, 'Robe', '衣', ROBES, p.robe, GEAR.robes] as const,
  ].map(([open, name, han, list, mine, from]) => (open(p.rank) ? `<div class="way"><div>${zh(han)} ${name}</div>${pieces([...list], mine)}</div>` : `<div class="way shut">${zh(han)} ${name}<small>A choice opens with ${TIERS[from].name}</small></div>`)).join('');

  const rows = VESSELS.map((v, i) => {
    const open = i < w.openVessels;
    const n = p.vessels[i];
    const t = VESSEL_TEXT[i];
    if (!open) return `<div class="vessel shut"><div>${zh(v.han)} ${v.name}<small>Opens with ${REALMS[i].name}</small></div></div>`;
    const on = p.circuit.includes(i);
    const knots = [t.ten, t.full].map((text, k) => `<li class="${n >= KNOTS[k] && (!k || on) ? 'on' : ''}">At ${KNOTS[k]}${k ? ', on the circuit' : ''}: ${text}</li>`).join('');
    const no = w.inCombat || !w.points || n >= VESSEL_MAX ? 'disabled' : '';
    return `<div class="vessel"><div>${zh(v.han)} ${v.name} <em>${n} of ${VESSEL_MAX}</em><small>${t.each} a point</small><div class="flow"><i style="transform:scaleX(${n / VESSEL_MAX})"></i></div><ul>${knots}</ul>${n >= VESSEL_MAX && places ? `<button class="link" data-key="link${i}" data-link="${i}" aria-pressed="${on}" ${w.inCombat ? 'disabled' : ''}>${on ? 'On the circuit' : 'Put on the circuit'}</button>` : ''}</div>
      <span class="add"><button data-key="one${i}" data-fill="${i}" data-n="1" ${no} aria-label="One point into ${v.name}">+1</button><button data-key="five${i}" data-fill="${i}" data-n="5" ${no} aria-label="Five points into ${v.name}">+5</button></span></div>`;
  }).join('');

  root.innerHTML = `
    <section class="stand"><div class="tierseal ink${tier % 5}">${zh(TIERS[tier].han)}</div><div>
      <h3>${rankName(p.rank)} ${zh(rankHan(p.rank))}</h3>
      <p>${TIERS[tier].says}</p>
      <p class="might">Might ${zh(WORDS.might)} <strong class="zh">${count(shown(p.rank))}</strong> ${shown(p.rank) >= 1e4 ? `<small>${spell(shown(p.rank))}</small>` : ''}</p></div></section>
    <div class="pips" role="img" aria-label="Level ${level + 1} of 10, ${GRADES[grade].name}">${pips}</div>
    <div class="flow big"><i style="transform:scaleX(${w.rankFill})"></i></div>
    <p class="next">${what}${next && !w.gateReady ? ` <small>Insight ${count(p.insight)} of ${count(need(p.rank))}</small>` : ''}</p>
    <h3>Twenty tiers ${zh('二十階')}</h3>
    <p>${TREASURES[treasure].says} This tier is ${INKS[tier % 5].name} ink ${zh(INKS[tier % 5].han)}. Every tier is ten times the might of the one below.</p>
    <div class="tiers">${chips}</div>
    <h3>Ways ${zh('道')}</h3>
    <p>One of three for each move. ${w.waysWaiting ? `<strong>${w.waysWaiting === 1 ? 'One waits' : `${w.waysWaiting} wait`} for your choice.</strong> ` : ''}Change them whenever no enemy is near.</p>
    <div class="ways">${ways}</div>
    <h3>Sword and robe ${zh('行裝')}</h3>
    <p>Each is earned once, by a deed. They grow with you, so none of them grows old.</p>
    <div class="ways">${gear}</div>
    <h3>Eight vessels ${zh(WORDS.vessels)}</h3>
    <p>Every level gives a point. <strong>${w.points} to spend.</strong> ${w.inCombat ? 'They are held fast while enemies are near.' : 'Taking them back is free.'}</p>
    <p>Circuit ${zh('周天')}: ${places ? `${p.circuit.length} of ${places} ${places === 1 ? 'place' : 'places'} taken. A full vessel shows its greatest gift only there.` : 'full vessels show their greatest gift there.'}${nextPlace === undefined ? '' : ` ${places ? 'Another' : 'The first'} place opens with ${TIERS[nextPlace].name}.`}</p>
    <div class="row small"><button class="second" data-key="even" data-even ${w.points && !w.inCombat ? '' : 'disabled'}>Spread evenly</button><button class="second" data-key="empty" data-empty ${spent(p.vessels) && !w.inCombat ? '' : 'disabled'}>Take all back</button></div>
    <div class="vessels">${rows}</div>
    <h3>Depth of the painting ${zh(WORDS.depth)}</h3><div class="depth"></div>`;

  root.querySelectorAll<HTMLElement>('[data-fill]').forEach((b) => (b.onclick = () => {
    w.fill(Number(b.dataset.fill), Number(b.dataset.n));
    again();
  }));
  root.querySelectorAll<HTMLElement>('[data-way]').forEach((b) => (b.onclick = () => {
    const [i, n] = [Number(b.dataset.way), Number(b.dataset.n)];
    w.chooseWay(i, p.ways[i] === n ? -1 : n);
    again();
  }));
  root.querySelectorAll<HTMLElement>('[data-gear]').forEach((b) => (b.onclick = () => {
    w.equip(b.dataset.gear as GearId);
    again();
  }));
  root.querySelectorAll<HTMLElement>('[data-link]').forEach((b) => (b.onclick = () => {
    w.link(Number(b.dataset.link));
    again();
  }));
  root.querySelector<HTMLElement>('[data-even]')!.onclick = () => {
    w.fillEvenly();
    again();
  };
  root.querySelector<HTMLElement>('[data-empty]')!.onclick = () => {
    w.empty();
    again();
  };
  depths(root.querySelector('.depth')!, w, again, repainted);
}

function depths(root: HTMLElement, w: World, again: () => void, repainted: () => void) {
  const { id, name, arena } = w.region;
  if (!w.fallen.has(id)) {
    root.innerHTML = `<p>Once the last fight of ${name} is won, you can have it repainted: stronger foes, more insight, and its boss again.</p>`;
    return;
  }
  const own = Math.floor(w.player.rank / 3);
  const most = w.deepestAllowed;
  if (choice?.region !== id) choice = { region: id, depth: w.deep ?? own, twist: w.twist };
  const c = choice;
  c.depth = Math.max(0, Math.min(most, c.depth));
  const apart = edge(c.depth * 3 + 1, w.player.rank);
  const feel = apart > 6 ? 'far beyond you' : apart > 2.2 ? 'much stronger than you' : apart > 1.15 ? 'stronger than you' : apart > 0.8 ? 'your equals' : apart > 0.25 ? 'weaker than you' : 'no match for you';
  const master = arena && edge(c.depth * 3 + 2, w.player.rank);
  const twist = twistOf(c.twist);
  const waiting = TWISTS.find((t) => !w.knows(t.id));
  const fresh = (t: TwistId | null) => !w.recent.includes(`${id} ${t ?? 'plain'}`);
  const rules = [null, ...TWISTS.filter((t) => w.knows(t.id))].map((t) => `<button data-key="twist${t?.id ?? ''}" data-twist="${t?.id ?? ''}" aria-pressed="${c.twist === (t?.id ?? null)}">${zh(t?.han ?? WORDS.repaint)}<small>${t?.name ?? 'Plain'}</small>${fresh(t?.id ?? null) ? '<i>fresh</i>' : ''}</button>`).join('');
  const best = w.deepest[id];
  const busy = w.inCombat;
  root.innerHTML = `<p>${name} is ${w.deep === null ? 'as the story left it' : `painted at ${levelName(w.deep)}${w.rule ? `, ${twistOf(w.rule)!.name}` : ''}`}. ${best === undefined ? `Beat ${arena?.name ?? 'the boss'} ${arena ? zh(FOES[arena.boss]) : ''} in a repainting for a lasting mark.` : `Deepest win: ${levelName(best)}.`}</p>
    <div class="dial"><button data-key="down10" data-by="-10" aria-label="A tier shallower">−10</button><button data-key="down1" data-by="-1" aria-label="A level shallower">−1</button>
      <div><strong>${levelName(c.depth)}</strong><small>Foes here would be ${feel}${master ? `, the last of them ${master >= 1 ? `${master.toFixed(master < 10 ? 1 : 0)} times your might` : `${Math.max(1, Math.round(master * 100))}% of your might`}` : ''}</small></div>
      <button data-key="up1" data-by="1" ${c.depth >= most ? 'disabled' : ''} aria-label="A level deeper">+1</button><button data-key="up10" data-by="10" ${c.depth >= most ? 'disabled' : ''} aria-label="A tier deeper">+10</button></div>
    <div class="rules">${rules}</div>
    <p>${twist ? `${twist.rule}. ${twist.teach > 1 ? `Foes teach ${Math.round((twist.teach - 1) * 100)}% more.` : ''}` : 'Stronger foes, and no other change.'} <small>A fresh painting teaches ${Math.round((FRESH.bonus - 1) * 100)}% more: one that is not among your last ${FRESH.kept}.${waiting ? ` Next way to paint: ${waiting.name}, with ${TIERS[waiting.tier].name}.` : ''}</small></p>
    <div class="row small"><button class="go" data-key="paint" data-paint ${busy ? 'disabled' : ''}>Repaint ${name}</button><button class="second" data-key="match" data-match>Match my level</button>${w.deep === null ? '' : `<button class="second" data-key="calm" data-calm ${busy ? 'disabled' : ''}>As the story left it</button>`}</div>
    <p><small>${busy ? 'Not while enemies are near.' : 'You wake at the last shrine you rested at.'}</small></p>`;
  root.querySelectorAll<HTMLElement>('[data-by]').forEach((b) => (b.onclick = () => {
    c.depth += Number(b.dataset.by);
    again();
  }));
  root.querySelectorAll<HTMLElement>('[data-twist]').forEach((b) => (b.onclick = () => {
    c.twist = (b.dataset.twist || null) as TwistId | null;
    again();
  }));
  root.querySelector<HTMLElement>('[data-match]')!.onclick = () => {
    c.depth = own;
    again();
  };
  const paint = (depth: number | null) => () => {
    if (w.repaint(depth, c.twist)) repainted();
    else again();
  };
  root.querySelector<HTMLElement>('[data-paint]')!.onclick = paint(c.depth);
  const calm = root.querySelector<HTMLElement>('[data-calm]');
  if (calm) calm.onclick = paint(null);
}
