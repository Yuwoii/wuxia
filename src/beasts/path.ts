import type { Starter } from './forms';

/**
 * What a beast meets on the way, beside its forms: the calendar of the twenty tiers, what grows on it between two evolutions, its own version of what the chapters give,
 * and its way past the eight kinds of obstacle. docs/BEASTS.md says why.
 */

/** Names of the tiers for a beast. Drafts, for the lore thread to check. */
export const BEAST_TIERS: { han: string; title: string; brings: string }[] = [
  { han: '凡獸', title: 'Mortal Beast', brings: 'You wake in the crate. You gain marks and the book of forms' },
  { han: '猛獸', title: 'Fierce Beast', brings: 'Evolution: viper, python or grass snake. You keep the trait of your old form. Your old skin takes 1 lightning bolt in each storm. First trails: Mantis Style and Golden Toad Style' },
  { han: '靈智獸', title: 'Awakened Beast', brings: 'Evolution: the first colours. Coat patterns: 20 marks of one kind among your last 50 complete a pattern' },
  { han: '靈獸', title: 'Spirit Beast', brings: 'First growth. Trust: a dog shows how much the people of a region trust you. People kneel to you from tier 2 on. Trail: Carp Style' },
  { han: '妖獸', title: 'Demon Beast', brings: 'Evolution, and the first great forms. The sleeping court on the peak opens. Trail: White Crane Style' },
  { han: '大妖', title: 'Great Demon', brings: 'Second growth. You can take human form if you ask someone who trusts you. Trail: Quill Boar Style' },
  { han: '妖將', title: 'Demon General', brings: 'Evolution. The Unlit Tower in Lantern Gorge opens. Trail: Moth Style' },
  { han: '妖尊', title: 'Demon Lord', brings: 'Third growth. Trail: Cicada Style' },
  { han: '妖王', title: 'Demon King', brings: 'Evolution: your body for the ending. You meet a rival who has followed your tracks since tier 5. The Black Rock in the lake opens. Trail: Ant Style' },
  { han: '妖聖', title: 'Demon Saint', brings: 'Your Heavenly Eye opens, and you can read the word on the peak. The ending' },
  { han: '仙獸', title: 'Immortal Beast', brings: 'You can wear 1 more trait of your choice. Two finished trails join in a new skill, and 1 more with each tier up to 16. From here every grade leaves a mark' },
  { han: '荒獸', title: 'Desolate Beast', brings: 'Evolution. Regions you return to have 2 changes at once' },
  { han: '天獸', title: 'Heavenly Beast', brings: 'Once in each fight you can change into another of your forms. Hunters come for the form you wear most and prepare against it' },
  { han: '仙獸王', title: 'Immortal Beast King', brings: 'Defeat 3 bosses in a row, each in a different form' },
  { han: '仙獸帝', title: 'Immortal Beast Emperor', brings: 'Evolution' },
  { han: '神獸', title: 'Divine Beast', brings: 'A new region, with crossings for beasts' },
  { han: '太古神獸', title: 'Primordial Beast', brings: 'Duels that end with the first clean strike' },
  { han: '神獸王', title: 'Divine Beast King', brings: 'The last evolution, and the only legends. Your finisher shows your form at its full size' },
  { han: '神獸帝', title: 'Divine Beast Emperor', brings: 'You choose your own last fight: 3 rules, 1 boss and 1 place' },
  { han: '永恆獸神', title: 'Eternal Beast God', brings: 'You leave your track on the stone of the peak, where people write a name' },
];

/** What grows between the evolutions at tiers 5 and 10, whatever the form. Each is one rule on the move that the starter is about, and one thing to see on the body. */
export const GROWTHS: { id: string; starter: Starter; tier: 4 | 6 | 8; title: string; look: string; rule: string }[] = [
  { id: 'snake4', starter: 'snake', tier: 4, title: 'Shed Skin Escape', look: 'A pale ring behind the head', rule: 'When an enemy breaks free of your grip, he takes Stun 1 s' },
  { id: 'snake6', starter: 'snake', tier: 6, title: 'Heat Sense', look: 'Two small pits under the eyes', rule: 'The next enemy to attack glows, also through walls, within 15 m' },
  { id: 'snake8', starter: 'snake', tier: 8, title: 'Double Grip', look: 'A darker band at the middle of the body', rule: 'Wrap around 2 enemies at once and Squeeze both. Each struggle slams them together for 1x damage' },
  { id: 'fox4', starter: 'fox', tier: 4, title: 'Second Voice', look: 'A white throat', rule: 'When your Decoy is hit, the nearest enemy within 5 m attacks it too' },
  { id: 'fox6', starter: 'fox', tier: 6, title: 'Soot Mask', look: 'Black fur round the eyes', rule: 'While an enemy attacks your Decoy, you are Unseen until your next bite' },
  { id: 'fox8', starter: 'fox', tier: 8, title: 'Shared Dream', look: 'Two rings on the tail', rule: 'Balance damage to 1 enemy who attacked a Decoy in the last 3 s also hits the others who did' },
  { id: 'tiger4', starter: 'tiger', tier: 4, title: 'White Ruff', look: 'A thick white ruff', rule: 'Attack out of a stalk with 3 Strokes to apply Fear for 1 s within 6 m' },
  { id: 'tiger6', starter: 'tiger', tier: 6, title: 'Night Eye', look: 'One eye that shines by night', rule: 'Always see where enemies look, within 15 m, even when you do not stalk' },
  { id: 'tiger8', starter: 'tiger', tier: 8, title: 'Tiger Haul', look: 'Heavier jaw and shoulders', rule: 'Leap off an enemy you pinned to throw him 6 m for 2x damage' },
  { id: 'spider4', starter: 'spider', tier: 4, title: 'Clinging Foot', look: 'White tips on the front legs', rule: 'Threads tied to a wall, tree or post stay until you use them' },
  { id: 'spider6', starter: 'spider', tier: 6, title: 'Trembling Thread', look: 'Long fine hairs on the legs', rule: 'Enemies who touch a thread are visible through walls for 4 s' },
  { id: 'spider8', starter: 'spider', tier: 8, title: 'Twin Threads', look: 'A second pair of spinnerets', rule: 'Squeeze with threads around 2 enemies to Pull them into each other for 1x more damage' },
  { id: 'bird4', starter: 'bird', tier: 4, title: 'Proud Crest', look: 'A crest that rises when it lands', rule: 'Land on a perch to keep enemies within 4 m from guarding against your dive for 2 s' },
  { id: 'bird6', starter: 'bird', tier: 6, title: 'Night Feathers', look: 'Dark fringes on the wings', rule: 'After gliding for 2 s, your first dive counts as Unseen' },
  { id: 'bird8', starter: 'bird', tier: 8, title: 'Silk Leash', look: 'A long thread caught round one leg', rule: 'Fly past an enemy within 2 m to Pull him behind you for 2 s' },
];

/** The chapters between tiers 3 and 10 give every hero a move to keep (docs/JOURNEY.md). It hangs on something every beast has, and here on the snake. `why`: what a beast wants there. */
export const KEPT: { id: string; tier: number; chapter: string; person: string; hook: string; beast: string; snake: string; why: string }[] = [
  { id: 'charge', tier: 3, chapter: 'Two Names on a Door', person: 'Iron Shoulder Charge', hook: 'A strike out of a sprint', beast: 'Strike out of a sprint for 1.8x damage. Light enemies: Knockdown. Shields are pushed aside', snake: 'Also sweep your tail for 1.8x damage within 4 m', why: 'A beam is too heavy for either of two families, and neither will ask the other for help' },
  { id: 'breaker', tier: 4, chapter: 'High Water', person: 'Wave Breaking Strike', hook: 'A strike from above', beast: 'Strike from above to Launch light enemies within 4 m. You Leap up with them', snake: 'You can wrap around enemies in the air', why: 'Somebody is sitting on the pier, forgotten by the village' },
  { id: 'blank', tier: 5, chapter: 'The Sweepers', person: 'Cleansing Shadow', hook: 'A last-moment dodge', beast: 'A last-moment dodge removes all attack marks on the ground within 4 m', snake: 'Works along your whole body', why: 'The monks sweep tracks out of the snow, and the tracks are yours' },
  { id: 'seal', tier: 6, chapter: 'Nine Seals', person: 'Binding Seal', hook: 'A Last Stroke', beast: 'A Last Stroke leaves a mark for 8 s. The next enemy who steps on it takes Root 2 s', snake: 'The mark also wraps around him 1 time (0.75x damage per second)', why: 'A collector has put his seal on your hide' },
  { id: 'lightless', tier: 7, chapter: 'A Dark Night', person: 'Lightless Step', hook: 'A last-moment dodge', beast: 'A last-moment dodge makes you Unseen for 1 s', snake: 'A bite during that time wraps around the enemy 1 time (0.75x damage per second)', why: 'The forgotten people want their names back. They speak to you, because you never had a name' },
  { id: 'cord', tier: 8, chapter: 'The House That Holds', person: 'Soul Binding Rope', hook: 'Any hold, illusion, pin, wrap, thread or lift', beast: 'Tether 2 enemies you control for 8 s. Balance damage to one also hits the other', snake: 'Works when you let go of 2 enemies you hold', why: 'The cook of the house ordered game for a feast sixty years ago, and is still waiting for it' },
  { id: 'ownline', tier: 9, chapter: 'His Own Line', person: 'Free Sword Form', hook: 'The three-strike combo', beast: 'Choose the order of your 3 combo strikes', snake: '1 of the 3 strikes can wrap around the enemy 1 time (0.75x damage per second)', why: 'Mo Lin wants to draw one living animal' },
];

/** The obstacles, in the order of the eight human realms and at the same ranks. A way belongs to the starter and never to a form, or a form would be a key. */
export const OBSTACLES = ['Open ground', 'Great leaps, roofs', 'Deep water', 'Flight over the peak', 'A lit lamp in sight, 52 m at most', 'A gap of 24 m with nothing in it', 'Snow at speed, and the crack', 'Threads of ice that hold for a moment'];
export const CROSSINGS: Record<Starter, string[]> = {
  snake: ['It crawls, and its body follows the path of its head', 'It springs out of its coiled guard, then pushes off its own falling coils', 'It swims with its head above the water', 'It swims through the mist', 'It strikes at the warmth of the lamp and pulls its body after', 'It strikes across the gap and sheds its skin, which hangs there as a bridge for 8 seconds', 'It goes stiff as an arrow and steers with its tail', 'It lies along the thread and spreads its weight for 13 seconds'],
  fox: ['It trots, and slips under low things', 'It pushes off with its own tail', 'It makes a plate of thin ice under each paw', 'It gallops on foxfires', 'It dives into its own foxfire and leaps out of the lamp', 'It throws its illusion across the gap and changes places with it', 'It dives in and runs under the snow', 'It walks up the ice threads as if they were stone'],
  tiger: ['It runs, and needs a long way to stop', 'It heaves itself up to the eaves with its claws', 'It swims well and shakes itself dry', 'It gallops on gusts of wind', 'It lights one eye and leaps along the beam', 'Its stripes become a bridge of planks and climb back onto its hide', 'It gallops and steers with its tail', 'Each paw print freezes into one step'],
  spider: ['It walks in any direction and over low walls', 'It shoots a thread to the eaves and climbs it', 'It runs across the water and sinks if it stops', 'It lets out silk and floats on the warm air', 'It shoots a thread to the lamp and runs along it', 'It lets a thread drift on the wind until it catches on the far side', 'It folds its legs and rolls like a wheel', 'It walks along the ice thread as if it were silk'],
  bird: ['It flutters: 2 wing-beats and a short glide', 'It rises with 4 wing-beats and rests on every ledge', 'It flies over the lake with dry feathers', 'It flies freely', 'It flies straight up into the light of the lamp', 'It calls 7 shadow birds and hops from back to back before they fade', 'It skims over the snow', 'It hops along the thread, and frost grows into steps under its claws'],
};
