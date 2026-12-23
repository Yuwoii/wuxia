import type { Starter } from './forms';

/**
 * What a beast meets on the way, beside its forms: the calendar of the twenty tiers, what grows on it between two evolutions, its own version of what the chapters give,
 * and its way past the eight kinds of obstacle. docs/BEASTS.md says why.
 */

/** Names of the tiers for a beast. Drafts, for the lore thread to check. */
export const BEAST_TIERS: { han: string; title: string; brings: string }[] = [
  { han: '凡獸', title: 'Mortal Beast', brings: 'You wake in the crate. You gain marks and the book of forms' },
  { han: '初蛻', title: 'First Shedding', brings: 'Evolution: viper, python or grass snake. You keep the trait of your old form. Your old skin takes 1 lightning bolt in each storm. First trails: Mantis Style and Golden Toad Style' },
  { han: '開靈', title: 'Awakened Spirit', brings: 'Evolution: the first colours. Coat patterns: 20 marks of one kind among your last 50 complete a pattern' },
  { han: '靈獸', title: 'Spirit Beast', brings: 'First growth. Trust: a dog shows how much the people of a region trust you. People kneel to you from tier 2 on. Trail: Carp Style' },
  { han: '靈紋', title: 'Spirit Markings', brings: 'Evolution, and the first great forms. The blank sheet opens. Trail: White Crane Style' },
  { han: '化形', title: 'Human Form', brings: 'Second growth. You can take human form if you ask someone who trusts you. Trail: Quill Boar Style' },
  { han: '夜瞳', title: 'Night Eyes', brings: 'Evolution. The land of soot opens. Trail: Moth Style' },
  { han: '內丹', title: 'Inner Core', brings: 'Third growth. Trail: Cicada Style' },
  { han: '妖將', title: 'Demon General', brings: 'Evolution: your body for the ending. You meet a rival who has followed your tracks since tier 5. The inkstone opens. Trail: Ant Style' },
  { han: '天眼', title: 'Heavenly Eye', brings: 'Young Tao paints your first eye, and you can read the word on the peak. The ending' },
  { han: '覺醒', title: 'Bloodline Awakening', brings: 'You can wear 1 more trait of your choice. Two finished trails join in a new skill, and 1 more with each tier up to 16. From here every grade paints a mark' },
  { han: '鎮山', title: 'Mountain Guardian', brings: 'Evolution. Repainted regions have two changes at once' },
  { han: '妖王', title: 'Demon King', brings: 'Once in each fight you can change into another of your forms. Hunters come for the form you wear most and prepare against it' },
  { han: '三劫', title: 'Three Tribulations', brings: 'Defeat 3 bosses in a row, each in a different form' },
  { han: '大蛻', title: 'Great Shedding', brings: 'Evolution' },
  { han: '渡海', title: 'Sea Crossing', brings: 'A new region, with crossings for beasts' },
  { han: '妖皇', title: 'Demon Emperor', brings: 'Duels that end with the first clean strike' },
  { han: '真身', title: 'True Body', brings: 'The last evolution, and the only legends. Your finisher shows your form at its full size' },
  { han: '破界', title: 'Realm Breaking', brings: 'You paint your own last fight and choose 3 rules, 1 boss and 1 place' },
  { han: '神獸', title: 'Divine Beast', brings: 'A friend paints your second eye, or you do it yourself over still water. Then you leave the scroll or stay' },
];

/** What grows between the evolutions at tiers 5 and 10, whatever the form. Each is one rule on the move that the starter is about, and one thing to see on the body. */
export const GROWTHS: { id: string; starter: Starter; tier: 4 | 6 | 8; title: string; look: string; rule: string }[] = [
  { id: 'snake4', starter: 'snake', tier: 4, title: 'Shed Skin Escape', look: 'A pale ring behind the head', rule: 'An enemy who breaks your coils is left holding a ring of skin, and he staggers' },
  { id: 'snake6', starter: 'snake', tier: 6, title: 'Heat Sense', look: 'Two small pits under the eyes', rule: 'The enemy who will strike next glows, even behind you or behind a wall' },
  { id: 'snake8', starter: 'snake', tier: 8, title: 'Double Coil', look: 'A darker band at the middle of the body', rule: 'You can coil round 2 enemies at once. Squeeze, and they are slammed together' },
  { id: 'fox4', starter: 'fox', tier: 4, title: 'Second Voice', look: 'A white throat', rule: 'Your illusion cries out when it is struck, and the nearest enemy turns to it as well' },
  { id: 'fox6', starter: 'fox', tier: 6, title: 'Soot Mask', look: 'Black fur round the eyes', rule: 'While an enemy strikes at your illusion, nobody can see you until your next bite' },
  { id: 'fox8', starter: 'fox', tier: 8, title: 'Shared Dream', look: 'Two rings on the tail', rule: 'When one enemy tricked by an illusion loses balance, all enemies tricked by it lose the same' },
  { id: 'tiger4', starter: 'tiger', tier: 4, title: 'White Ruff', look: 'A thick white ruff', rule: 'When you rise from the grass with 3 strokes, common enemies step back' },
  { id: 'tiger6', starter: 'tiger', tier: 6, title: 'Night Eye', look: 'One eye that shines by night', rule: 'You always see on the ground where each enemy is looking, even when you do not stalk' },
  { id: 'tiger8', starter: 'tiger', tier: 8, title: 'Tiger Haul', look: 'Heavier jaw and shoulders', rule: 'When you leap off an enemy you have pinned, you throw him at the next one' },
  { id: 'spider4', starter: 'spider', tier: 4, title: 'Clinging Foot', look: 'White tips on the front legs', rule: 'A thread tied to a wall, tree or post stays until you use it' },
  { id: 'spider6', starter: 'spider', tier: 6, title: 'Trembling Thread', look: 'Long fine hairs on the legs', rule: 'You see any enemy who touches a thread for 4 seconds, even through walls. The thread hums before he strikes' },
  { id: 'spider8', starter: 'spider', tier: 8, title: 'Twin Threads', look: 'A second pair of spinnerets', rule: 'Pull while 2 enemies have turns of thread on them, and they are dragged into each other' },
  { id: 'bird4', starter: 'bird', tier: 4, title: 'Proud Crest', look: 'A crest that rises when it lands', rule: 'When you perch above an enemy, he cannot brace against your dive for 2 seconds' },
  { id: 'bird6', starter: 'bird', tier: 6, title: 'Night Feathers', look: 'Dark fringes on the wings', rule: 'After you glide for 2 seconds, no enemy notices your first dive' },
  { id: 'bird8', starter: 'bird', tier: 8, title: 'Silk Leash', look: 'A long thread caught round one leg', rule: 'Fly close past an enemy, and the thread drags him behind you for 2 seconds' },
];

/** The chapters between tiers 3 and 10 give every hero a move to keep (docs/JOURNEY.md). It hangs on something every beast has, and here on the snake. `why`: what a beast wants there. */
export const KEPT: { id: string; tier: number; chapter: string; person: string; hook: string; beast: string; snake: string; why: string }[] = [
  { id: 'charge', tier: 3, chapter: 'Two Names on a Door', person: 'Iron Shoulder Charge', hook: 'A strike out of a sprint', beast: 'You knock over light enemies and push shields aside', snake: 'You shoot forward head first, and your tail sweeps whoever your head missed', why: 'A beam is too heavy for either of two families, and neither will ask the other for help' },
  { id: 'breaker', tier: 4, chapter: 'High Water', person: 'Wave Breaking Strike', hook: 'A strike from above', beast: 'You throw light enemies into the air and rise with them', snake: 'Your body lands in a ring. You can coil round enemies who are thrown up', why: 'Somebody is sitting on the pier, forgotten by the village' },
  { id: 'blank', tier: 5, chapter: 'The Sweepers', person: 'Cleansing Shadow', hook: 'A last-moment dodge', beast: 'You wipe every attack mark off the ground around you', snake: 'You wipe the marks wherever any part of your body lies', why: 'The monks sweep tracks off the paper, and the tracks are yours' },
  { id: 'seal', tier: 6, chapter: 'Nine Seals', person: 'Binding Seal', hook: 'A Last Stroke', beast: 'You leave your print on the ground. The next enemy who steps on it cannot move for a moment', snake: 'Your print is a ring. An enemy caught in it already has 1 coil', why: 'A collector has put his seal on your hide' },
  { id: 'lightless', tier: 7, chapter: 'A Dark Night', person: 'Lightless Step', hook: 'A last-moment dodge', beast: 'Nobody can see you for about 1 second', snake: 'A bite during that time adds 1 coil', why: 'The forgotten people want their names back. They speak to you, because you never had a name' },
  { id: 'cord', tier: 8, chapter: 'The House That Holds', person: 'Soul Binding Rope', hook: 'Any hold, illusion, pin, coil, thread or lift', beast: 'You tie 2 enemies together for 8 seconds. Whatever staggers one staggers both', snake: 'Let go of 2 enemies, and the cord stays between them for 8 seconds', why: 'The house has an old order for glue, and your kind is written on it' },
  { id: 'ownline', tier: 9, chapter: 'His Own Line', person: 'Free Sword Form', hook: 'The three-strike combo', beast: 'You choose the order of the strikes', snake: 'You put bites and sweeps in any order, and one of them can be a coil', why: 'Mo Lin wants to draw one living animal' },
];

/** The obstacles, in the order of the eight human realms and at the same ranks. A way belongs to the starter and never to a form, or a form would be a key. */
export const OBSTACLES = ['Open ground', 'Great leaps, roofs', 'Deep water', 'Flight over the peak', 'A lit lamp in sight, 52 m at most', 'A gap of 24 m with nothing in it', 'Snow at speed, and the crack', 'Stairs that are only sketched'];
export const CROSSINGS: Record<Starter, string[]> = {
  snake: ['It crawls, and its body follows the path of its head', 'It springs out of its coiled guard, then pushes off its own falling coils', 'It swims with its head above the water', 'It swims through the mist', 'It strikes at the warmth of the lamp and pulls its body after', 'It strikes across the gap and sheds its skin, which hangs there as a bridge for 8 seconds', 'It goes stiff as an arrow and steers with its tail', 'It lies along the drawn line and takes its colour for 13 seconds'],
  fox: ['It trots, and slips under low things', 'It pushes off with its own tail', 'It makes a plate of thin ice under each paw', 'It gallops on foxfires', 'It dives into its own foxfire and leaps out of the lamp', 'It throws its illusion across the gap and changes places with it', 'It dives in and runs under the snow', 'It walks up the sketched stairs as if they were stone'],
  tiger: ['It runs, and needs a long way to stop', 'It heaves itself up to the eaves with its claws', 'It swims well and shakes itself dry', 'It gallops on gusts of wind', 'It lights one eye and leaps along the beam', 'Its stripes become a bridge of planks and climb back onto its hide', 'It gallops and steers with its tail', 'Each paw print fills in one step'],
  spider: ['It walks in any direction and over low walls', 'It shoots a thread to the eaves and climbs it', 'It runs across the water and sinks if it stops', 'It lets out silk and floats on the warm air', 'It shoots a thread to the lamp and runs along it', 'It lets a thread drift on the wind until it catches on the far side', 'It folds its legs and rolls like a wheel', 'It walks along the drawn line as if it were a thread'],
  bird: ['It flutters: 2 wing-beats and a short glide', 'It rises with 4 wing-beats and rests on every ledge', 'It flies over the lake with dry feathers', 'It flies freely', 'It flies straight up into the light of the lamp', 'It calls 7 birds of wet ink and hops from back to back before they dry', 'It skims over the snow', 'It hops along the line, and its claw marks draw the steps'],
};
