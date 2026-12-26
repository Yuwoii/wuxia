/** What a form takes to build besides its body, and what foes must be able to do for it. Judged by reading, not by building. */
export type Work = 'data' | 'clips' | 'system';

/** Everything not named here is numbers and effects, once its starter's base exists. */
const MORE: Record<Exclude<Work, 'data'>, string[]> = {
  /** Movement or strikes of its own. */
  clips: ['black', 'climber', 'seaspider', 'slingshot', 'quail', 'king', 'horned', 'barrel', 'molten', 'needle', 'ninetail', 'ninefold', 'unteachable', 'steed', 'boneless', 'doubleeye'],
  /** A second body, a thing in the world, being under ground or on a foe, or foes who do something new. */
  system: ['motley', 'usher', 'skull', 'icefox', 'unseen', 'drought', 'heavenfox', 'general', 'son', 'contrary', 'whitebrow', 'doorkeeper', 'cloth', 'cinnabar', 'coin', 'teacher', 'joy', 'harrier', 'clam', 'magpie', 'bifang', 'paired', 'jingwei', 'mirage', 'peng', 'grass', 'bowshadow', 'mistwinder', 'river', 'house', 'sleeve', 'castskin', 'lampeater', 'swallower', 'flood', 'nineheads', 'hillgirdle', 'marsh', 'longserpent', 'ashline', 'dusk', 'hornless', 'moundcoiler', 'dragon', 'twoheads', 'feet', 'blackpython', 'bamboo', 'watersnake', 'yongzhou', 'bladeeater', 'nameless', 'torch'],
};
export const workOf = (id: string): Work => (MORE.system.includes(id) ? 'system' : MORE.clips.includes(id) ? 'clips' : 'data');
export const NAMED = [...MORE.clips, ...MORE.system];

/** The small set of things that every foe has to answer, so that no beast reaches into a foe's own code. `first`: needed by the first bandit already. */
export const VERBS: { id: string; first: boolean; what: string; who: string }[] = [
  { id: 'Perceive', first: true, what: 'Where a foe thinks its target is, where it looks, how awake it is, and how well lit its target is', who: 'Tiger, grass snake, every hiding form' },
  { id: 'Aim', first: true, what: 'A foe strikes at a point it believes in and never at the hero itself. SetBelief moves that point for some seconds', who: 'Fox, mirage' },
  { id: 'Forget', first: false, what: 'A foe loses its target, or finds it again', who: 'Grass snake, Fourth Master' },
  { id: 'Intent', first: true, what: 'An event as a blow begins: shape, target, time until it lands, heavy or not', who: 'Everybody' },
  { id: 'Interrupt', first: true, what: 'A blow is delayed or broken off', who: 'Dove, tiger, hundred glad things' },
  { id: 'Seize', first: true, what: 'Held by somebody at an anchor: wound, pinned, gripped, ridden, swallowed. Accepted, resisted or refused, and it strains, escapes, is let go', who: 'Snake, tiger, harrier' },
  { id: 'Displace', first: true, what: 'Pushed or pulled along a way, with an answer for wall, edge and deep water', who: 'Horned Flood Dragon, usher, sea spider' },
  { id: 'Hit', first: true, what: 'Damage and balance from anybody, another foe included', who: 'Fox, contrary, quail' },
  { id: 'Status', first: false, what: 'What everybody can see on a foe: Venom, Burn, Bleed, Fear, and the others of the arts of people, under the same names (docs/WRITING.md, Fixed terms). Coil is ours: how often body or thread is wrapped around him, 0 to 5, counted apart from Root and Tether. Players read "wrapped around him 2 times"', who: 'Viper, purple fox, spider' },
  { id: 'Nature', first: true, what: 'Light, heavy or boss; which skeleton; whether it can kneel or be fooled; anchors for feet, waist, shoulder and weapon', who: 'Everybody' },
  { id: 'Missile', first: false, what: 'Whatever flies has an owner, and can be caught, turned, slowed or drawn to somebody', who: 'Toad, moth, clam, house snake' },
  { id: 'Witness', first: false, what: 'A foe sees or hears another fall, and what it does then', who: 'Assassin, sleeve, moonless' },
  { id: 'Travel', first: false, what: 'Steps taken, where a foe wants to go, and ground it avoids', who: 'Five-pace viper, marsh, long serpent, a hedge of quills' },
  { id: 'Leave', first: true, what: 'Why it is gone: dead, spared, fled, swallowed, changed sides', who: 'Trust, swallower, ghosts\' general' },
];
