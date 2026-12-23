import type { Starter } from './forms';

/**
 * What a beast meets on the way, beside its forms: the calendar of the twenty tiers, what grows on it between two evolutions, its own version of what the chapters give,
 * and its way past the eight kinds of obstacle. docs/BEASTS.md says why.
 */

/** Names of the tiers for a beast. Drafts, for the lore thread to check. */
export const BEAST_TIERS: { han: string; title: string; brings: string }[] = [
  { han: '伏草', title: 'Low to the Ground', brings: 'The crate. Marks, and the book of forms' },
  { han: '初蛻', title: 'First Shedding', brings: 'Evolution: viper, python or grass snake. The old form\'s trait comes along. The old skin takes one bolt in each storm. The first two trails: Mantis and Toad' },
  { han: '留跡', title: 'Tracks', brings: 'Evolution: the first colours. Coat patterns: 20 marks of one kind among the last 50 close a rule' },
  { han: '識途', title: 'Knows the Way', brings: 'First growth. Trust: a dog shows how far a region has it. People kneel from tier 2, as for the swordsman. The Carp' },
  { han: '成紋', title: 'Patterned', brings: 'Evolution, and the first great forms. Then the paper. The Crane' },
  { han: '立影', title: 'Standing Shadow', brings: 'Second growth. Human form, for whoever asks somebody who trusts them. The Quill Boar' },
  { han: '聽夜', title: 'Hears the Night', brings: 'Evolution. The soot. The Moth' },
  { han: '脫殼', title: 'Leaves the Shell', brings: 'Third growth. The Cicada' },
  { han: '驚林', title: 'Startles the Wood', brings: 'Evolution, the body for the ending. A rival who has followed your tracks since tier 5. The inkstone. The Ant' },
  { han: '開一目', title: 'One Eye Open', brings: 'One eye is dotted, and it sees the word on the peak. The ending' },
  { han: '入山', title: 'Into the Hills', brings: 'A trait of your own choice. Two finished trails can cross in a new skill, one more with each tier up to 16. Every grade paints a mark from here on' },
  { han: '守壑', title: 'Keeps a Valley', brings: 'Evolution. Two twists at once in a repainted region' },
  { han: '有名', title: 'Has a Name', brings: 'The cicada change: once in a fight, step out of one skin into another. Hunters come for the form you wear most, and bring something against it' },
  { han: '三關', title: 'Three Gates', brings: 'Three bosses in a row, a skin for each' },
  { han: '大蛻', title: 'Great Shedding', brings: 'Evolution' },
  { han: '遠水', title: 'Far Water', brings: 'A new region, crossed the beast\'s way' },
  { han: '一搏', title: 'One Blow', brings: 'Duels that end with the first clean blow' },
  { han: '真形', title: 'True Size', brings: 'The last evolution, and the only legends. The finisher shows the form at the size it has in the old books' },
  { han: '踰垣', title: 'Over the Wall', brings: 'Paint the last fight: three rules, one boss, one place' },
  { han: '點睛', title: 'The Second Eye', brings: 'Dotted by a friend, or by yourself over still water. Then leave the scroll, or stay' },
];

/** What grows between the evolutions at tiers 5 and 10, whatever the form. Each is one rule on the move that the starter is about, and one thing to see on the body. */
export const GROWTHS: { id: string; starter: Starter; tier: 4 | 6 | 8; title: string; look: string; rule: string }[] = [
  { id: 'snake4', starter: 'snake', tier: 4, title: 'Loose Skin', look: 'A pale ring behind the head', rule: 'Whoever breaks your loops is left holding a ring of skin, and stumbles over it' },
  { id: 'snake6', starter: 'snake', tier: 6, title: 'Warm Pits', look: 'Two small dark hollows under the eyes', rule: 'The foe who will strike next glows, also behind you and through walls' },
  { id: 'snake8', starter: 'snake', tier: 8, title: 'Two at Once', look: 'A darker band at the middle of the body', rule: 'Your loops may lie round two foes. Squeeze, and they are slammed together' },
  { id: 'fox4', starter: 'fox', tier: 4, title: 'Second Voice', look: 'A white throat', rule: 'Struck, the false fox yelps, and the foe nearest to it turns as well' },
  { id: 'fox6', starter: 'fox', tier: 6, title: 'Soot Mask', look: 'Black round the eyes', rule: 'While a foe strikes at your lie, nobody sees you until your next bite' },
  { id: 'fox8', starter: 'fox', tier: 8, title: 'Same Story', look: 'Two rings on the tail', rule: 'Foes who believe the same lie share what they lose in balance' },
  { id: 'tiger4', starter: 'tiger', tier: 4, title: 'Ruff', look: 'A thick white ruff', rule: 'Rise from the grass with a full brow, and common foes step back a pace' },
  { id: 'tiger6', starter: 'tiger', tier: 6, title: 'Lit Eye', look: 'One eye that shines by night', rule: 'What each foe sees is drawn on the ground even while you stand' },
  { id: 'tiger8', starter: 'tiger', tier: 8, title: 'Carry', look: 'Heavier jaw and shoulders', rule: 'Leap off a pinned foe and he comes along, and is thrown at the next' },
  { id: 'spider4', starter: 'spider', tier: 4, title: 'Glue Foot', look: 'White tips on the front legs', rule: 'A line that ends on wall, tree or post holds until it is used' },
  { id: 'spider6', starter: 'spider', tier: 6, title: 'Hum', look: 'Fine long hairs on the legs', rule: 'Whoever touches a line is seen through everything for four seconds, and the line hums before he strikes' },
  { id: 'spider8', starter: 'spider', tier: 8, title: 'Two on a Line', look: 'A second pair of spinnerets, like two brush tips', rule: 'Pull with two foes wound, and they are dragged into each other' },
  { id: 'bird4', starter: 'bird', tier: 4, title: 'Crest', look: 'A crest that lifts when it lands', rule: 'A perch startles the foe under it: he cannot raise his weapon against you for two seconds' },
  { id: 'bird6', starter: 'bird', tier: 6, title: 'Night Feathers', look: 'Dark fringed wing edges', rule: 'The first fall after two seconds of gliding is never seen coming' },
  { id: 'bird8', starter: 'bird', tier: 8, title: 'Trailing Thread', look: 'A long thread caught round one leg', rule: 'Fly close past a foe, and the thread drags him after you for two seconds' },
];

/** The chapters between tiers 3 and 10 give every hero a move to keep (docs/JOURNEY.md). It hangs on something every beast has, and here on the snake. `why`: what a beast wants there. */
export const KEPT: { id: string; tier: number; chapter: string; person: string; hook: string; beast: string; snake: string; why: string }[] = [
  { id: 'charge', tier: 3, chapter: 'Two Names on a Door', person: 'Shoulder Charge', hook: 'A strike out of a sprint', beast: 'Bowls over light foes and turns a shield aside', snake: 'It goes off like a rope let go: head first, and the tail sweeps what the head missed', why: 'The beam is too heavy for either family, and neither will ask the other' },
  { id: 'breaker', tier: 4, chapter: 'High Water', person: 'Breaker', hook: 'A blow from above', beast: 'Throws the light ones up round you, and you rise with them', snake: 'The body lands in a ring. Whoever flies up can be wound in the air', why: 'On the pier sits somebody else whom nobody counted' },
  { id: 'blank', tier: 5, chapter: 'The Sweepers', person: 'Leave It Blank', hook: 'A dodge in the last moment', beast: 'Wipes every mark off the ground round you', snake: 'The mark is wiped wherever any part of the body lies', why: 'The monks sweep tracks. Yours' },
  { id: 'seal', tier: 6, chapter: 'Nine Seals', person: 'The Seal', hook: 'A finishing blow', beast: 'Leaves your print on the ground, and the next foe who steps on it stands still', snake: 'The print is a ring, and whoever stands still in it is already wound once', why: 'A collector has put his seal on your hide' },
  { id: 'lightless', tier: 7, chapter: 'A Dark Night', person: 'Lightless Step', hook: 'A dodge in the last moment', beast: 'Nobody sees you for a breath', snake: 'A bite from there winds by itself', why: 'The forgotten want their names. You never had one, so they talk to you' },
  { id: 'cord', tier: 8, chapter: 'The House That Holds', person: 'The Cord', hook: 'What binds, fools, pins, winds or carries a foe', beast: 'Tie two foes together for eight seconds. What shakes one shakes both', snake: 'Let go of two foes, and the tie stays between them for eight seconds without you', why: 'There is an old order here, with your kind on it' },
  { id: 'ownline', tier: 9, chapter: 'His Own Line', person: 'Your Own Line', hook: 'The plain chain', beast: 'Put its strokes in any order you like', snake: 'Bite, bite, sweep in any order, and one of them may be a loop', why: 'Mo Lin wants to draw one animal that is alive' },
];

/** The obstacles, in the order of the eight human realms and at the same ranks. A way belongs to the starter and never to a form, or a form would be a key. */
export const OBSTACLES = ['Open ground', 'Great leaps, roofs', 'Deep water', 'Flight over the peak', 'A lit lamp in sight, 52 m at most', 'A gap of 24 m with nothing in it', 'Snow at speed, and the crack', 'Stairs that are only sketched'];
export const CROSSINGS: Record<Starter, string[]> = {
  snake: ['Crawls, and its body follows its own path', 'Springs from the pile, then pushes off its own falling coils', 'Swims with its head up', 'Swims the mist', 'Strikes at the lamp\'s warmth, and is reeled in after its own head', 'Strikes across and crawls out of its skin, which hangs there as a bridge for 8 s', 'Lies stiff as an arrow and steers with the tail', 'Lies along the drawn line and is its colour for 13 s'],
  fox: ['Trots, and slips under things', 'Pushes off its own tail', 'Lays a plate of thin ice under each paw', 'Gallops on foxfires', 'Dives into its own flame, and the lamp sneezes out a fox', 'Throws the false fox across, and then that one was the real one', 'Dives in and runs under the snow', 'Walks up as if the stairs were real'],
  tiger: ['Runs, and cannot stop', 'One heave to the eaves, and the claws catch', 'Swims well, and shakes itself dry', 'Gallops on gusts of wind', 'Lights one eye, and leaps along the gleam', 'Lends its stripes as planks, and they climb back on', 'Full gallop, the tail as rudder', 'Each paw print fills in the step'],
  spider: ['Any direction at once, and low walls', 'A line goes up to the eaves and hoists it', 'Walks on it, and sinks if it stands', 'Lets silk into the warm air and is gone', 'A line to the lamp, and along it', 'Lets a line out into the wind until it catches', 'Folds its legs and becomes a wheel', 'An outline is already a thread, and it walks out on it'],
  bird: ['Flutters: two beats and a short glide', 'Four beats, and a breath on every ledge', 'Its feathers stay dry over the lake', 'Real flight', 'Falls towards the lamp, upwards', 'Calls seven birds of wet ink, and hops from back to back before they dry', 'Skims the snow', 'Hops up the line, and each claw mark inks it'],
};
