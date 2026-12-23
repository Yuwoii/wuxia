import { BLOOD_LORE, BODY_LORE, PHYSIQUE_LORE, SECT_LORE, TALENT_LORE, WAY_LORE } from './lore/fate';
import { FATE, KARMA, type Offer, type Option } from './sim/fate';
import { REGIONS } from './sim/regions';
import { type Path, type SectId, SECTS } from './sim/sects';
import type { World } from './sim/world';

/** The fate page of the pause menu, and the card on which people and heaven put their questions. */

/** Good and bad side by side, for whatever has both. */
const sides = (o: { good?: string; bad?: string }) => (o.good || o.bad ? `<ul class="sides">${o.good ? `<li class="good">${o.good}</li>` : ''}${o.bad ? `<li class="bad">${o.bad}</li>` : ''}</ul>` : '');

export function showOffer(root: HTMLElement, offer: Offer, choose: (id: string) => void) {
  const one = (o: Option) => `<button data-pick="${o.id}" ${o.shut ? 'disabled' : ''}><b>${o.name}</b>${o.note ? `<span>${o.note}</span>` : ''}${sides(o)}${o.shut ? `<em>${o.shut}</em>` : ''}</button>`;
  const lots = offer.options.some((o) => o.han);
  root.innerHTML = `<h2>${offer.name}</h2><p>${offer.text}</p><div class="picks ${lots ? 'lots' : ''}">${offer.options.map(one).join('')}</div>`;
  root.querySelectorAll<HTMLElement>('[data-pick]').forEach((b) => (b.onclick = () => choose(b.dataset.pick!)));
  root.scrollTop = 0;
}

/** Where the door of a house is, seen from the player. */
function wayTo(w: World, id: SectId) {
  const { region, npc } = SECTS[id];
  if (w.region.id !== region) return `In ${REGIONS[region].name}. The ferries go there.`;
  const { x, z } = w.region.npcs.find((n) => n.id === npc)!;
  const [dx, dz] = [x - w.player.x, z - w.player.z];
  const far = Math.round(Math.hypot(dx, dz) / 10) * 10;
  if (far < 20) return 'Right here.';
  const side = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(Math.atan2(dx, -dz) / (Math.PI / 4) + 8) % 8];
  return `${far} m to the ${side}.`;
}

const share = (n: number, of: number) => `<div class="flow"><i style="transform:scaleX(${Math.max(0, Math.min(1, n / of)).toFixed(3)})"></i></div>`;

export function showFate(root: HTMLElement, w: World, read: () => void) {
  const f = w.fate;
  const b = f.birth;
  const lots = b ? [BLOOD_LORE[b.blood], PHYSIQUE_LORE[b.body], TALENT_LORE[b.root]] : [];
  const body = BODY_LORE.find((x) => f.purity >= x.from)!;
  const next = [...BODY_LORE].reverse().find((x) => x.from > f.purity);
  const path = f.path && WAY_LORE[f.path];
  const count = (p: Path) => f.deeds.filter((d) => d === p).length;
  const house = f.sect && SECT_LORE[f.sect];
  const again = f.canBeRead ? `<div class="row small"><button class="second" data-read>${b ? 'Have your pulse read again' : 'Have your pulse read'}</button></div>` : '';
  root.innerHTML = `
    <h3>Birth</h3>
    ${b ? `<div class="lots">${lots.map((l) => `<div class="way">${l.name}${sides(l)}</div>`).join('')}</div>` : `<p>${f.tier < FATE.birth ? 'Nobody has asked yet. After the first gate somebody will.' : 'Blood, body and root. Nobody has told you yet which are yours.'}</p>`}
    ${again}${b && f.tier < f.settled ? `<p><small>Free to change until tier ${f.settled + 1}.</small></p>` : ''}
    ${b ? `<h3>Body</h3>
    <p>${body.name}, ${Math.round(f.purity)} of 100. ${body.rule}. ${next ? `<small>From ${next.from}, ${next.name}: ${next.rule}.</small>` : ''}</p>${share(f.purity, 100)}
    <h3>Envy</h3>
    <p>${f.cloud ? 'A cloud hangs over you. Sit at a shrine to call the storm, or walk on and let it choose.' : b.body !== 'flawless' && f.tier < FATE.envied ? 'Heaven has not noticed you yet.' : 'It grows when you fight well. A storm makes the body purer.'}</p>${share(f.cloud ? 100 : f.envy, 100)}` : ''}
    <h3>Way</h3>
    <p>${path ? `${path.name}. ${path.says}` : 'What you do to those who kneel decides it: three alike of the last five.'}</p>${path ? sides(path) : ''}
    <p class="tally">${(['right', 'crooked', 'dark'] as Path[]).map((p) => `<span>${WAY_LORE[p].name} ${count(p)}</span>`).join('')}</p>
    <h3>Karma</h3>
    ${f.debts.length ? `<ul class="debts">${f.debts.map((d) => `<li><span>${d.who}</span><span>${Math.max(1, Math.round(d.n))}</span></li>`).join('')}</ul><p><small>Every ten bring one more bolt. Sparing someone pays off ${KARMA.spare}, a storm ${KARMA.storm}.</small></p>` : '<p>You owe nobody anything.</p>'}
    <h3>House</h3>
    ${house ? `<p>${house.name}. ${f.sect === 'beggars' ? '' : `You have learned ${house.art}.`}</p>${sides(house)}` : ''}
    <p>${f.silver} silver</p>
    <ul class="rumours">${(Object.keys(SECT_LORE) as SectId[]).filter((id) => id !== f.sect).map((id) => `<li>${SECT_LORE[id].rumour} <small>${wayTo(w, id)}</small></li>`).join('')}</ul>`;
  const button = root.querySelector<HTMLElement>('[data-read]');
  if (button) button.onclick = read;
}
