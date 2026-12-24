/**
 * The fixed words of skill texts, for every thread: docs/WRITING.md, "Fixed terms". One word has one meaning.
 * Texts are written plain with the term in capitals ("Dash 5 m"). `bold` marks the term with its number, for screens and tables.
 */
export interface Term { term: string; kind: 'Who it hits' | 'Numbers' | 'You move' | 'Enemy moves' | 'Enemy loses control' | 'Lasting effect' | 'Defence' | 'Input'; means: string }

export const TERMS: Term[] = [
  { term: 'Single target', kind: 'Who it hits', means: 'Hits 1 enemy' },
  { term: 'Multi-target', kind: 'Who it hits', means: 'Hits several enemies, up to the number named. Each takes the full damage' },
  { term: 'AoE', kind: 'Who it hits', means: 'Area of effect. Hits every enemy in the area, and each takes the full damage unless the skill says otherwise' },
  { term: 'Damage', kind: 'Numbers', means: 'Taken from health. 1x is one basic cut' },
  { term: 'Balance damage', kind: 'Numbers', means: "Taken from balance, the enemy's second bar. When it is empty, the enemy has to Kneel. 1x is one basic cut" },
  { term: 'Qi', kind: 'Numbers', means: 'What skills on 1, 2 and 3 cost' },
  { term: 'Intent', kind: 'Numbers', means: 'What finishers on T cost. A full bar is 100' },
  { term: 'Dash', kind: 'You move', means: 'Move fast along the ground. Walls stop you' },
  { term: 'Blink', kind: 'You move', means: 'Appear at another place at once. Nothing on the way matters' },
  { term: 'Leap', kind: 'You move', means: 'Move through the air and land' },
  { term: 'Knockback', kind: 'Enemy moves', means: 'Pushed away by this distance, or 3 m if the skill names none' },
  { term: 'Pull', kind: 'Enemy moves', means: 'Dragged toward you or the named point by this distance, or all the way if the skill names none' },
  { term: 'Launch', kind: 'Enemy moves', means: 'Thrown into the air. Cannot act until it lands' },
  { term: 'Stun', kind: 'Enemy loses control', means: 'Cannot move or act' },
  { term: 'Root', kind: 'Enemy loses control', means: 'Cannot move, can still attack' },
  { term: 'Tether', kind: 'Enemy loses control', means: 'Tied to you or to another enemy. Cannot go farther away than the bond is long' },
  { term: 'Knockdown', kind: 'Enemy loses control', means: 'Falls and cannot act for 1.5 s' },
  { term: 'Interrupt', kind: 'Enemy loses control', means: 'Its current attack is cancelled' },
  { term: 'Delay', kind: 'Enemy loses control', means: 'Its attack lands later by this time' },
  { term: 'Redirect', kind: 'Enemy loses control', means: 'Its attack goes where you send it and can hit other enemies' },
  { term: 'Disarm', kind: 'Enemy loses control', means: 'Has no weapon and cannot use weapon attacks' },
  { term: 'Taunt', kind: 'Enemy loses control', means: 'Has to attack you' },
  { term: 'Fear', kind: 'Enemy loses control', means: 'Backs away and does not attack. Common enemies only' },
  { term: 'Kneel', kind: 'Enemy loses control', means: 'Balance is empty. The enemy is helpless and takes 1.35x damage' },
  { term: 'Venom', kind: 'Lasting effect', means: 'Stacks up to 9. Each stack deals 0.5x damage and 0.4x balance damage every time the enemy attacks' },
  { term: 'Burn', kind: 'Lasting effect', means: '0.4x damage per second for 6 s. Spreads to enemies who touch' },
  { term: 'Bleed', kind: 'Lasting effect', means: 'Stacks up to 4. Each stack deals 0.3x damage per metre the enemy moves. Each metre uses 1 stack' },
  { term: 'Frost', kind: 'Lasting effect', means: 'Stacks up to 9. A Counter Cut shatters all stacks for 1.4x damage and 0.8x balance damage each' },
  { term: 'Charged', kind: 'Lasting effect', means: 'The next lightning nearby jumps to this enemy for 1.2x damage and 0.8x balance damage' },
  { term: 'Coil', kind: 'Lasting effect', means: 'Beasts only. Body or thread wound round the enemy. Snakes hold for as long as the key is pressed, 5 s at most, and stack up to 3: 1 stack slows by 30%, 2 stacks Root. Each struggle of the enemy, every 1.4 s, removes 1. Spiders stack up to 5, without Root' },
  { term: 'Squeeze', kind: 'Lasting effect', means: 'Beasts only. Damage to the enemy in your Coil. Snakes deal it every second while they hold: 1x with 1 stack, 1.8x with 2 and 3.6x with 3. Spiders spend all stacks for about 1x damage and 1x balance damage each, and the form gives the exact number' },
  { term: 'Decoy', kind: 'Defence', means: 'A copy of you. Enemies attack it instead of you' },
  { term: 'Unseen', kind: 'Defence', means: 'Enemies cannot see or target you until you strike' },
  { term: 'Invincible', kind: 'Defence', means: 'Nothing can hurt you' },
  { term: 'Unstoppable', kind: 'Defence', means: 'Hits still hurt, but cannot move or Interrupt you' },
  { term: 'Hold', kind: 'Input', means: 'Keep the key pressed. The skill goes off when you let go' },
  { term: 'Recast', kind: 'Input', means: 'Press the same key again' },
];

/** 1x is one basic cut: the first cut of the combo, 10 damage and 10 balance damage. */
export const BASIC_CUT = 10;
export const times = (n: number) => `${n >= 100 ? Math.round(n / BASIC_CUT) : Math.round(n) / BASIC_CUT}x`;

/** Words that belong to one style, explained in its rule. */
const OWN = ['Force', 'Bell Layers?', 'Waves?', 'Wounds?', 'Counter Cuts?'];
const N = '\\d+(?:\\.\\d+)?';
export const IMPORTANT = new RegExp([
  `\\b(?:${[...TERMS.filter((t) => t.kind !== 'Numbers').map((t) => t.term), ...OWN].join('|')})\\b(?:(?: up to)? ${N}(?: (?:m|s)\\b)?)?(?: damage\\b)?`,
  `\\b(?:up to )?${N}(?:x|%)(?: (?:AoE |balance )?damage\\b)?`,
  `\\b(?:up to )?${N} (?:m (?:radius|line|cone|range)|m|s|stacks?|enemies|qi|Intent|Coil|Venom|Burn|Bleed|Strokes?|wing-beats?|Decoys?|Force|Bell Layers?|Waves?|Wounds?)\\b`,
].join('|'), 'g');

/** Puts everything a player acts on in bold: fixed terms, and every number with its unit. "Dash 5 m back" becomes "**Dash 5 m** back". */
export const bold = (text: string) => text.replace(IMPORTANT, '**$&**');
