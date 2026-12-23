import { SNAKE } from './snake';

/**
 * Every beast and every form it can take. Plain data: names in English for the screen, Chinese apart for the few places that show it.
 * docs/BEASTS.md explains the terms. The longer papers behind each starter are named there.
 */
export const STARTERS = ['snake', 'fox', 'tiger', 'spider', 'bird'] as const;
export type Starter = (typeof STARTERS)[number];

/** What a form costs to draw: the starter's body in another skin and size, that body with parts added, or a body of its own. */
export type Body = 'skin' | 'parts' | 'own';

/** Harder to get, and stronger for it. Only the worn form counts, and it counts the same whenever it was reached. */
export const GRADES = {
  /** `whole`: how a whole fight goes, against the plain swordsman. `move`: about how much more the form's own move does. */
  common: { title: 'Common', whole: 1, move: 1, asks: 'You meet the condition by fighting in that style' },
  rare: { title: 'Rare', whole: 1.05, move: 1.2, asks: 'You show a skill several times, or make a journey' },
  great: { title: 'Great', whole: 1.1, move: 1.4, asks: 'You do it in one fight, one storm, or without resting' },
  legend: { title: 'Legend', whole: 1.15, move: 1.6, asks: 'A great feat, at the last gate only' },
} as const;
export type Grade = keyof typeof GRADES;
export type Way = 'venom' | 'coil' | 'shadow' | 'water';

/** The tiers at whose gate a starter takes its next body. The others keep five bodies until their turn comes, and will get the snake's steps then. */
export const GATES: Record<Starter, number[]> = { snake: [1, 2, 3, 5, 7, 9, 12, 15, 18], fox: [1, 2, 5, 9, 15], tiger: [1, 2, 5, 9, 15], spider: [1, 2, 5, 9, 15], bird: [1, 2, 5, 9, 15] };

export interface Form {
  id: string;
  starter: Starter;
  /** Which body in a row it is. GATES says at which tier. */
  stage: number;
  han: string;
  title: string;
  from: string[];
  /** How strong it is, and so how hard to get. */
  grade: Grade;
  /** Which ways of fighting it deepens. Only the snake has them so far. */
  ways?: Way[];
  /** The one thing to do for it, in a sentence that can be counted. */
  deed: string;
  look: string;
  /** What is different in the hand. */
  rule: string;
  trait: string;
  traitRule: string;
  price: string;
  body: Body;
  line: string;
}

type Row = [id: string, han: string, title: string, from: string, body: Body, deed: string, look: string, rule: string, trait: string, price: string, line: string];

const grow = (starter: Starter, stages: Row[][]): Form[] => stages.flatMap((rows, i) => rows.map(([id, han, title, from, body, deed, look, rule, trait, price, line]): Form => {
  const cut = trait.indexOf(': ');
  return { id, starter, stage: i + 1, han, title, from: from ? from.split(' ') : [], grade: 'common', deed, look, rule, trait: trait.slice(0, cut), traitRule: trait.slice(cut + 2), price, body, line };
}));

const FOX = grow('fox', [
  [['wildfox', '野狐', 'Wild Fox', '', 'skin', 'You begin in this form', 'A thin fox with big ears and a tail as long as its body',
    'Press Guard to Dash 3.2 m and leave a Decoy at your spot for 6 s. Attacks on it deal 90% damage to other enemies in the way', 'Light Sleeper: Enemies outside your view are marked 1 s before they attack', 'You have 85% health, and 3 hits can kill you', 'A common fox of the graveyards and fields. Country people say that one in a hundred learns to pray to the moon and begins to cultivate.']],
  [
    ['motley', '斑狐', 'Spotted Fox', 'wildfox', 'parts', 'Make 1 enemy hit another', 'A patched coat and two thin tails',
      'Leave up to 2 Decoys. Each runs on in your direction at 9 m/s, and enemies chase it. Attacks on it deal 120% damage to other enemies', 'Running Illusion: Your first Decoy in each fight runs for 3 s', 'A running Decoy lasts only 3 s', 'A spotted fox lived for a thousand years in the tomb of a king of Yan. It took the shape of a young scholar and defeated the minister Zhang Hua in debate.'],
    ['purple', '紫狐', 'Purple Fox', 'wildfox', 'skin', 'Hit 3 enemies with foxfire in one fight', 'A purple tail held upright, with a spark at the tip',
      'Bite 4 times to throw foxfire 12 m: 3.7x damage, 3x balance damage and Burn. During Burn, 1 other enemy attacks the target instead of you', 'Tinder Tail: Hits from behind cause Burn for 6 s', 'Enemies ignore Decoys within 3 m of your foxfire', 'The purple fox beats its tail on the ground at night and fire comes out. Travellers who follow the light are found in the marsh at dawn.'],
    ['black', '玄狐', 'Black Fox', 'wildfox', 'skin', 'Make 1 stone guardian Kneel', 'Heavy shoulders and one enormous black tail',
      'Hold Guard to block 1.8 m wide in front, then strike with your tail for 3.6x damage and 3x balance damage. Tap Guard to leave a Decoy', 'Heavy Tail: Your Leap attack hits a 2.2 m radius instead of 1.2 m', 'No block and no Decoy for 6 s after a tail strike', 'On Mount Youdu in the northern sea, every beast is black. The black fox of that mountain has a tail as thick as its body.'],
  ],
  [
    ['skull', '髑髏狐', 'Skull Fox', 'motley purple', 'parts', 'Bow north above Lantern Town, then reach the quay without being hit', 'A fox wearing a human skull on its head',
      'Take the shape of a defeated common enemy and use 1 of its attacks as Skill 2: 4.6x damage, 5x balance damage. Enemies within 3 m take 40%', 'Stolen Face: Your stolen shape lasts until your 2nd bite', '1 hit drops the stolen shape until you pick it up', 'A fox that wants human form sets a skull on its head and bows to the Northern Dipper. If the skull does not fall, the fox can walk into the village as a man.'],
    ['pearl', '火珠狐', 'Fire Pearl Fox', 'purple black', 'skin', 'Light 1 beacon of the gorge with your foxfire', 'A slim fox with a glowing pearl floating before its mouth',
      'Send a pearl 12 m: 1.2x damage per second within 2.5 m. Recast to return it: 4x damage and 3x balance damage to the first enemy hit, 50% to others', 'Held Breath: After 1 s without attacking, your next skill has 2x width', 'Attacks that hit the pearl also deal their damage to you', 'On clear nights the fox breathes its inner core up toward the moon and swallows it again. A man who steals the pearl can heal the sick, and the fox will follow him until he gives it back.'],
    ['usher', '虎影狐', 'Tiger Shadow Fox', 'motley black', 'parts', 'Lead 1 stone guardian into a group of 3 enemies', 'A small upright fox with the outline of a tiger behind it',
      'Walk forward to cause Fear in common enemies within 5 m in front of you. Enemy attacks deal 110% damage to them. Elites: Delay 0.5 s', 'Borrowed Might: Enemies in front get Delay 1 s while an elite is behind you', 'You cannot cause Fear for 8 s after each hit taken', 'A fox once told a tiger that Heaven had made it king of the beasts, and asked the tiger to walk behind it and see. All the animals fled, and the tiger believed the fox.'],
    ['icefox', '冰河狐', 'Ice River Fox', 'black purple motley', 'skin', 'Reach the valley lake island on your own ice without breaking it', 'Head turned, one ear to the ground, one paw lifted',
      'Dodge toward an enemy when its attack note peaks, 0.25 s before the hit, to Leap onto its weapon for 1.5 s: 1.3x damage, 2.2x balance damage', 'Lifted Paw: After standing still for 0.4 s, your next dodge is Invincible 0.08 s longer', 'Decoys work only 0.25 s before a hit. Bosses: 6 s cooldown', 'When the Yellow River freezes, the fox puts its ear to the ice and listens for running water. No carter drives across before he has seen fox tracks on the far bank.'],
  ],
  [
    ['unseen', '無影狐', 'Shadowless Fox', 'skull usher', 'skin', 'Defeat a group of 3 enemies while each chases a Decoy or sound', 'Only footprints and bent grass, with no body to be seen',
      'Stay Unseen even when you strike. Enemies attack where you last bit or landed. Attacks there deal 60% damage to other enemies and 2x balance damage to the attacker', 'Silent Entrance: You are Unseen for the first 2 s of a fight', 'You have no Decoys. 1 hit makes you visible for 5 s', 'Fourth Master Hu was a fox who drank and talked with a scholar for a year. The scholar saw the cups rise and empty, but never the host.'],
    ['drought', '獙獙', 'Winged Drought Fox', 'pearl icefox', 'parts', 'Hit 3 enemies in one Leap before you land', 'A red-brown fox with the wings of a wild goose',
      'Leap and fly for 3 s. Your shadow is a Decoy, and attacks on it deal 90% damage to other enemies. Dive: 2.9x damage, 3x balance damage', 'Hot Wind: You can dodge 1 more time in the air', 'On the ground, you take 110% damage. Herbs heal 67%', 'The Bibi has the shape of a fox, but it has wings and cries like a wild goose. When it is seen on Mount Gufeng, the wells of the whole land run dry.'],
    ['steed', '乘黃', 'Horned Yellow Steed', 'usher icefox', 'own', 'Carry Young Tao\'s load to the Bamboo Shrine without being hit', 'A fox-faced yellow horse with two horns on its back',
      'Dash 6 m through enemies: 2.5x damage, 4x balance damage and Knockdown. Others hit take 50%. Recast to Dash back. Attacks from behind miss you, except attacks on all sides', 'Steady Back: After running for 1 s, you are Unstoppable against the first hit', 'You cannot become Unseen and need 6 m to turn', 'The Chenghuang lives beyond the western sea and carries two horns on its back. Whoever rides it will live for two thousand years.'],
    ['mound', '首丘狐', 'Grey Hill Fox', 'skull pearl usher icefox', 'skin', 'Sleep once at the milestone where the road began', 'A plain fox, grey at the muzzle, with one good tail',
      'Tap Guard to set a mound. Tap Guard again within 20 m to Blink to it and leave a Decoy at your spot', 'Return to the Hill: When you die, you wake at your last mound, not the shrine', 'You have only 1 Decoy. A mound moves only after 5 s', 'A dying fox turns its head toward the hill where it was born. The old books of rites praise it for this.'],
  ],
  [
    ['ninetail', '九尾狐', 'Nine-Tailed Fox', 'drought steed', 'parts', 'Trick 9 different kinds of enemy with Decoys', 'Nine tails spread in a wheel 3 metres across',
      'Bite 1 enemy to hit up to 9 others within 3 m with your tails: 80% damage, 1 tail each. Each kill returns 1 lost tail', 'Dread Name: Common enemies 1 tier below you Kneel when they see you', 'Decoys work only 0.25 s before a hit. Hits cost 1 tail', 'The nine-tailed fox of Qingqiu cries like an infant and eats those who come to look. Some dynasties called it a good omen, and others blamed it for their fall.'],
    ['heavenfox', '天狐', 'Celestial Fox', 'unseen drought mound', 'skin', 'Stand behind 1 fox painted by the Copyist until he cuts it', 'A gold line along the spine and nine tails folded into one',
      'Point at a lamp, rock or enemy within 22 m to make it a Decoy for 1 enemy. Attacks on it deal 4x balance damage to the attacker', 'Thousand Mile Sight: You see the name of each enemy\'s next attack', 'Tricks only 1 enemy at a time, without a Dash', 'A fox that has cultivated for a thousand years becomes a celestial fox and serves in the palaces of the sun and moon. It knows what happens a thousand miles away.'],
    ['mangy', '無尾狐', 'Tailless Fox', 'mound steed unseen', 'skin', 'Make 1 boss miss you 5 times in one fight without Decoys', 'Patchy fur, one bent ear and no tail',
      'Sit still for 0.5 s in front of an enemy. Its next attack hits 2 m behind you. Answer with 1.8x damage and 2.6x balance damage', 'Deaf to Thunder: Shouts and roars do not slow you', 'No Decoys. Attacks on all sides still hit you. 5 s cooldown per enemy', 'An old fox covered in mange once walked onto the polo ground at Caizhou. The prefect set his hounds on it, and they did not dare go near.'],
  ],
]);

const TIGER = grow('tiger', [
  [['cub', '於菟', 'Tiger Cub', '', 'skin', 'You begin in this form', 'Large paws, a large head and a tail held straight up',
    'Keep Guard pressed to stalk. Gain 1 Stroke per 0.6 s outside enemies\' view (max 3). Strike to pounce: Leap 6 m, 3.1x damage and 2.7x balance damage per Stroke', 'Cub\'s Luck: Your first missed pounce in each fight costs no Strokes', 'You cannot block and need 2.5 m to stop running', 'In the land of Chu a tigress nursed an abandoned child, and he grew up to be chief minister. The people of Chu called the tiger Wutu.']],
  [
    ['third', '彪', 'Third-Born Tiger', 'cub', 'skin', 'Defeat 3 ink wolves without resting', 'A lean tiger with high shoulders and half an ear missing',
      'Kill with a pounce to act again at once and gain 1 Stroke. With 3 Strokes: 7.6x damage, 8x balance damage, 20% to others within 3 m', 'First Blood: Your pounce on an enemy with 100% health has 1 extra Stroke', '2 misses in a row: 50% Stroke gain for 6 s', 'When a tigress bears three cubs, one of them is a Biao, and it will eat the other two. She never leaves it alone with them, even to cross a river.'],
    ['climber', '貙', 'Bamboo Leopard', 'cub', 'skin', 'Pounce on 1 enemy from a bamboo stem', 'A small, long leopard that lies flat along the stem',
      'Cling to stems, walls and eaves for 4 s. Gain 1 Stroke per 0.6 s above an enemy, even in view. Pounce with 3 Strokes: 8.7x damage, 8x balance damage', 'Hanging Claws: You can cling to a wall for 2 s', 'Sprinting removes all 3 Strokes', 'In the rivers and hills of the south lives a leopard that can take the shape of a man. Hunters know it by its feet, which have no heels.'],
    ['bigbug', '鐵尾大蟲', 'Iron-Tailed Tiger', 'cub', 'skin', 'Walk through the gate of Ferry Village', 'A broad tiger with a thick neck and a tail like an iron bar',
      'Use pounce, hip throw and tail strike in turn within 4 s. Each hits with all Strokes and spends 1. With 3 Strokes: 8.3x damage, 8.4x balance damage', 'Tail Shear: Your tail strike can spend 1 Stroke to add 2.5x balance damage', 'The same move 2 times in a row spends all Strokes', 'Hunters call it the Great Worm, because they fear to say the word tiger in the hills. The one on Jingyang Ridge killed some thirty men before Wu Song came.'],
  ],
  [
    ['general', '倀將軍', 'Ghost General Tiger', 'third climber', 'skin', 'Defeat 1 White Sleeve Gang bandit and stay beside it for 5 s', 'A thick ruff at the neck, and pale figures walking ahead with a lantern',
      'Kill a common human with a pounce to raise its ghost (max 3). Send a ghost 14 m ahead as a Decoy for 3 s. Pounce: 2.2x damage per Stroke', 'Ghost Herald: You can keep 1 ghost as a Decoy', 'Each ghost takes 1 of your 3 Strokes', 'A man eaten by a tiger becomes its ghost servant and springs the hunters\' traps before it comes. The ghosts call the tiger their general.'],
    ['notadog', '狗面虎', 'Dog-Faced Tiger', 'third climber bigbug', 'skin', 'Stand 5 s facing 1 enemy without being hit, then pounce on it', 'A yellow dog with one ear up and faint stripes on its back',
      'Sit in front of enemies. They ignore you until you strike. Gain 1 Stroke per 0.6 s in their view. Pounce with 3 Strokes: 6.3x damage, 6.2x balance damage', 'Harmless Look: Enemies notice you 2 s later', 'Your roar causes no Fear, and your pounce is 4 m shorter', 'General Ma Yuan warned that a man who paints a tiger badly ends up with a dog. Villagers tell of a yellow dog with stripes that comes to the fire and leaves with a man.'],
    ['warden', '虞吏', 'Mountain Warden Tiger', 'climber bigbug', 'skin', 'Leave claw marks at 3 shrines', 'A long, narrow tiger that sits very straight',
      'Claw a tree or post to claim territory within 14 m. Inside, gain 1 Stroke per 0.45 s and Leap back to the mark. Pounce: 2.7x damage per Stroke', 'Claw Mark: You can claim territory within 6 m of a mark', 'Outside your territory, you have at most 2 Strokes', 'On a tiger day a stranger in the hills may call himself the Warden. Daoists who go up for herbs learn this name, because he is a tiger in human form.'],
    ['son', '義虎', 'Righteous Tiger', 'bigbug third', 'skin', 'Carry 1 defeated ink wolf to Aunt Qiu\'s doorstep', 'A heavy tiger with its head low and a deer across its shoulders',
      'Press Guard on a pounced enemy to spare it: it leaves the fight. Once per fight, a spared enemy takes a fatal hit for you. Pounce: 2.3x damage per Stroke', 'Sheathed Claws: After you release a boss, its next attack deals 50% damage', 'You cannot bite for 1 s after a pounce hits', 'A tiger of Zhaocheng ate a widow\'s only son, and the magistrate ordered it to take his place. It left deer at her door until she died, and roared at her grave.'],
  ],
  [
    ['contrary', '窮奇', 'Winged Fiend Tiger', 'general notadog', 'parts', 'Defeat 1 boss after dropping below 33% health in the same fight', 'A tiger with great wings folded against its sides',
      'Pounce on an enemy with more health % than you to add 1 Stroke. With 3 Strokes: 9.2x damage, 8x balance damage, 30% to others within 3 m', 'Sow Discord: 2 enemies hit by one roar attack each other for 3 s', 'At most 2 Strokes against enemies with less health % than you', 'The Qiongqi is one of the four fiends. It listens to a quarrel, eats the man who is in the right and brings game to the wicked.'],
    ['unteachable', '檮杌', 'Iron Tusk Tiger', 'notadog warden', 'parts', 'Pounce on 1 attacking stone guardian 3 times in one fight', 'Boar\'s tusks and a tail longer than the rest of its body',
      'Pounce through walls, trees and enemies. You are Unstoppable, and each one broken adds 1 Stroke to the next pounce. With 3 Strokes: 10.5x damage, 10x balance damage', 'Unbroken Charge: You are Unstoppable for the 0.45 s of your pounce', 'You cannot aim your landing. Stalking gives no Strokes', 'The Taowu of the western wilds has the tusks of a boar and a tail eighteen feet long. It fights to the death and cannot be tamed.'],
    ['bane', '酋耳', 'Tiger-Slaying Beast', 'warden son general', 'skin', 'Defeat 1 stone guardian before touching any weaker enemy near it', 'A huge tiger with a brow like a cliff, always walking upright',
      'Walk toward the strongest enemy while it looks at you to gain 1 Stroke per 2 m. Pounce with 3 Strokes: 8.1x damage, 8x balance damage', 'Kingly Bearing: Only 1 weaker enemy attacks you at a time', 'Touching a weaker enemy costs all 3 Strokes. Each dodge costs 1', 'The Qiu\'er appears when tigers and leopards have killed too many people. It hunts them down one by one, and does not harm the villagers.'],
    ['whitebrow', '白額虎', 'White-Browed Tiger', 'general notadog warden son', 'skin', 'Win 1 duel against a hidden master with at most 1 missed pounce', 'A gaunt old tiger with loose skin and a white brow',
      'Lie in front of 1 enemy: it cannot attack for 3 s while neither moves. Its next attack hits that spot. Pounce: 2.3x damage per Stroke. Bosses: 1.5 s', 'Old Patience: Strokes do not fade when an enemy sees you', 'Works on only 1 enemy at a time. 8 s cooldown', 'A tiger that lives five hundred years turns white, beginning at the brow. Hunters who meet its eyes forget the spear in their hands.'],
  ],
  [
    ['hilllord', '山君', 'Mountain Lord Tiger', 'unteachable bane whitebrow', 'skin', 'Make 10 attacks miss you in one fight without stalking', 'A very large tiger, without any other mark',
      'Gain 1 Stroke for each attack within 12 m that misses you, even while you stand still. Pounce with 3 Strokes: 9.7x damage, 8x balance damage', 'Seated King: Sitting for 2 s gives 1 Stroke', 'Stalking gives no Strokes. Only missed enemy attacks do', 'The tiger is lord of all beasts in the mountains, and bears the word king on its brow. Woodcutters burn incense to the Mountain Lord before they cut the first tree.'],
    ['ninefold', '開明獸', 'Nine-Headed Tiger', 'contrary bane', 'parts', 'Survive 1 storm without leaving a 7 m ring', 'A body as big as a gatehouse, with nine human faces',
      'Stalk to set a 7 m ring. Inside it, attack and deflect in 360°. Each enemy crossing its edge gives 1 Stroke. Pounce: 2.4x damage per Stroke', 'Eight Gates: Your deflect works in 360°, also behind you', 'You are never Unseen. Leaving the ring costs all 3 Strokes', 'The Kaiming beast guards the nine gates of Mount Kunlun. It has the body of a great tiger and nine human faces, and nobody has passed it without the leave of the gods.'],
    ['boneless', '沒骨虎', 'Boneless Ink Tiger', 'contrary unteachable whitebrow', 'own', 'Dodge through 3 straight attacks in one fight', 'Black stripes, a brow and an eye moving together without a body',
      'Stalk to be Invincible against straight attacks. Each pounce leaves a stripe, up to 7. The next can start from any. Pounce with 3 Strokes: 7.4x damage, 8x balance damage', 'Empty Stripes: Straight attacks miss you for the full 0.36 s of your dodge', 'Each stripe left costs 14% health until you touch it', 'An old proverb says that a painter can draw a tiger\'s skin but not its bones. On moonless nights people have seen stripes cross a wall and leave wet ink behind.'],
  ],
]);

const SPIDER = grow('spider', [
  [['happyspider', '蟢子', 'Joy Spider', '', 'skin', 'You begin in this form', 'A small black spider on eight long thin legs',
    'Dodge: Dash 6 m and leave a thread. Each enemy it touches gets 1 Coil, up to 5. Keep Strike pressed to Squeeze: up to 5.4x damage and 4.6x balance damage', 'Joyful Omen: Your first thread in a fight adds 2 Coil', '2.4 m reach. Heavy attacks cut all threads, fire in 1 s', 'When this spider settles on a sleeve, a dear guest is on the way. Village women count it a good omen and never brush it off.']],
  [
    ['weaver', '網公', 'Great Net Spider', 'happyspider', 'skin', 'Climb onto 1 of the fishing nets by the ferry', 'A round-backed spider with its legs in four even pairs',
      'Cross 2 threads to tie a knot. An enemy on a knot gets 2 Coil. Keep 8 threads. Squeeze: up to 6x damage, 4.6x balance damage', 'Eight Spoke Web: You can keep 2 more threads', 'Your dodge is Dash 5 m instead of 6 m', 'The people of Qi gave this spider the name Duke of Nets. Its web hangs across whole paths, and hunters who find one at dusk take another road.'],
    ['flytiger', '蠅虎', 'Leaping Tiger Spider', 'happyspider', 'skin', 'Defeat 1 archer before it shoots 2 arrows', 'A low, square spider with short legs and two great eyes',
      'Hold Jump to Leap 11 m onto an enemy: 2.4x damage, 1 Coil. Dodge within 1 s to Leap back. Squeeze: up to 5.4x damage, 4x balance damage', 'Returning Thread: Once after any Leap, dodge within 1 s to Leap back', '1 thread only. Dodge leaves none. Up to 3 Coil', 'It spins no web and hunts on foot, like a tiger among the flies. It creeps up on its prey for an hour and kills in one leap.'],
    ['doorkeeper', '顛當', 'Earth Gate Spider', 'happyspider', 'skin', 'Withstand 1 stone guardian slam without being moved, then strike before it recovers', 'A flat, round spider like a shield, with claws at the rim',
      'Keep Guard pressed to crawl underground for 2 s. Light attacks miss. Come up under an enemy: 2.8x damage, 2 Coil. Squeeze: up to 4.8x damage, 4.6x balance damage', 'Sealed Gate: Every 12 s, block 1 attack from behind', 'Heavy attacks hit you underground for 1.5x damage', 'It lives in a burrow under a lid that nobody can tell from the ground. Children in Chang\'an sang to it to guard its gate well, because the wasp was coming.'],
  ],
  [
    ['cloth', '白練山蛛', 'White Silk Mountain Spider', 'weaver doorkeeper', 'skin', 'Win 1 fight after a heavy attack has cut your threads', 'A long-legged spider trailing a banner of white silk',
      'Dodge to hang a silk sheet 1.2 m high. It stops arrows and light enemies. Run through it to heal 6% health. Squeeze: up to 6x damage, 4.6x balance damage', 'Wound Binding Silk: Each stack you Squeeze heals 1.5% health', 'Up to 3 sheets. Healing uses up 1. They hide enemies', 'General Pei Min met one in the mountains, with silk hanging down like a bolt of cloth. He shot it and cut the silk into patches, and they closed his soldiers\' wounds at once.'],
    ['oilfoot', '踏水蛛', 'Water Walking Spider', 'weaver flytiger', 'skin', 'Defeat 1 lake wraith while standing on water', 'A thin spider with a skater\'s legs and a silver air bubble behind it',
      'Dodge to leave slick threads that Redirect an enemy\'s Dash into walls or enemies. An enemy hit takes 70% of its damage. Squeeze: up to 4.8x damage, 4.6x balance damage', 'Silver Bubble: The bubble blocks 1 attack. Step on water to refill it', 'Threads that Redirect nobody add only 50% of a Coil stack', 'An old recipe feeds this spider on lard for a hundred days and grinds it into an oil. Whoever rubs the oil on his feet can cross a river without a bridge.'],
    ['cinnabar', '丹蠅虎', 'Cinnabar Tiger Spider', 'flytiger doorkeeper', 'skin', 'Hit 3 enemies with 3 Leaps in a row', 'A slim red spider with one foreleg raised',
      'Leap 11 m from enemy to enemy, up to 5 times. Each hit leaves a double. Squeeze: all doubles Leap for 8.2x damage, 5x balance damage. Others nearby take 60%', 'Five Troop Step: The third Leap in a row has no cooldown', 'After 5 Leaps or 1 miss, you cannot act for 0.8 s', 'A craftsman at the Tang court fed these spiders cinnabar until they turned red. Some two hundred of them performed to the tune of Liangzhou before the emperor, in five troops.'],
    ['coin', '壁錢', 'White Coin Spider', 'doorkeeper weaver flytiger', 'skin', 'Hang under Uncle Dao\'s bridge for 10 s while he counts the planks', 'A completely flat spider, no thicker than a seal print',
      'Dodge to leave a coin on the ground, a wall or an enemy, up to 3. Dodge toward one to Blink there. Squeeze: up to 3.8x damage, 4.6x balance damage', 'Golden Cicada Escape: Below 20% health, a coin appears at your last safe spot', 'Your dodges leave coins and no threads', 'Its nest is a white disc on old walls, as round as a copper coin. Physicians scrape it off and lay it on cuts that will not stop bleeding.'],
  ],
  [
    ['seaspider', '縛虎海蛛', 'Tiger Binding Sea Spider', 'cloth oilfoot', 'skin', 'Defeat 1 seal bearer within 8 m of where it woke', 'A spider as tall as a man, with legs like tent poles',
      'Keep Strike pressed to Squeeze: up to 6x damage, 7x balance damage and Pull 4 m toward the other end of the thread. Elites: same Pull', 'Mooring Rope: A boss with 3 Coil gets Tether 10 m to you', '2.6 m tall: no dodging under enemies. Fire spreads along all threads', 'It lives on islands in the southern sea, and its silk is as thick as ship\'s rope. Tigers that walk into the web never leave it, and sailors go ashore only with torches.'],
    ['zither', '七弦蛛', 'Seven-String Spider', 'cinnabar coin cloth', 'skin', 'Win 1 duel against Zither Ghost Liu Wuxian', 'A long, narrow spider with seven lines from tail to feet',
      'Pluck a thread with Strike: 1x damage, 4 m cut if short, 10 m wave if long. Pluck 3 different lengths to Squeeze: 6.5x damage, 4.6x balance damage', 'Lingering Note: Each Squeeze strikes a second time for 33% damage', 'Keeping Strike pressed does not Squeeze. You need 3 different thread lengths', 'This spider nests in the hollow of old zithers and grows as long as the strings. Musicians who hear an empty room playing at night burn incense and leave the instrument where it is.'],
    ['oxtail', '劍絲蛛', 'Sword Silk Spider', 'cinnabar oilfoot', 'skin', 'Defeat 1 diving paper moth with a thread', 'A thin, thorny spider, all sharp angles',
      'Dodge to leave a sharp thread. An enemy running through it takes 0.2x damage per 1 m/s of its speed. Squeeze: up to 3.3x damage, 4.6x balance damage', 'Silk Shears: Your threads destroy all missiles that cross them', 'Each touch of your own threads costs you 4 health', 'A spider of the deep grass, known from the old books of medicine. When its silk catches on the tail of an ox, the tail is cut through, and herdsmen keep away from its meadows.'],
    ['guest', '親客', 'Grey Guest Spider', 'cloth oilfoot cinnabar coin', 'skin', 'Spare 5 kneeling enemies', 'A grey-kneed spider the size of a dog, shaped like the Joy Spider',
      'Dodge to leave 1 uncuttable thread. An enemy that crosses it gets 2 Coil. Light enemies Kneel at 33% health. Squeeze: up to 4.8x damage, 4.6x balance damage', 'Open Net: Your newest thread cannot be cut', 'You can keep only 1 thread instead of 5', 'In Youzhou this is the name of an old Joy Spider, for it brings kinsmen home. People say it leaves one side of its web open, as King Tang did when he let the birds go free.'],
  ],
  [
    ['slingshot', '鬥龍蛛', 'Dragon Fighting Spider', 'seaspider oxtail', 'skin', 'Deflect 3 lightning bolts in 1 storm', 'A huge star-shaped spider hanging between two long threads',
      'Hang on 2 threads. Draw back up to 1.1 s, then Leap at an enemy: 7.1x damage, 4.6x balance damage, 2 Coil. Threads in your path come along', 'Drawn Bow Leap: Leap from a thread goes 2x as far', 'With fewer than 2 threads, you move at 50% ground speed', 'In the Ming dynasty a giant spider fought a dragon in a storm over Mount Pan and lost. Its brood is said to wait between the peaks for the next storm.'],
    ['teacher', '八卦蛛', 'Eight Trigram Spider', 'seaspider zither guest', 'skin', 'Walk all 7 sketched lines up to the ink stick', 'A spider whose legs are the broken and whole strokes of the trigrams',
      'Surround enemies with 3 threads to close a ring. Up to 3 enemies inside get the highest Coil among them. Squeeze: up to 5.3x damage, 4.6x balance damage', 'Closed Formation: Each Squeeze also hits 1 more enemy for 80% damage', 'Your threads no longer stop enemies on their own', 'When Fuxi ruled the world, he watched this spider at its web and learned to knot nets from it. Fishermen and hunters have honoured it as a teacher ever since.'],
    ['joy', '百喜蛛', 'Hundred Joys Spider', 'guest zither oxtail', 'skin', 'Return to Aunt Qiu\'s stall after the end of the story', 'A spider the size of a coin on a long thread',
      'Leap onto an enemy\'s hat, shoulder or sleeve and cling. Press Strike as it attacks to Interrupt. Elites: Delay 0.25 s. Squeeze: up to 3.7x damage, 4.6x balance damage', 'Robe Clinging: After a Squeeze, ride the enemy for 1 s', '1 hit takes 50% of your health', 'The scholar Lu Jia said that when spiders gather, a hundred things turn to joy. Families leave its web in the corner even when they sweep the house for New Year.'],
  ],
]);

const BIRD = grow('bird', [
  [['sparrow', '瓦雀', 'Tile Sparrow', '', 'skin', 'You begin in this form', 'A round little sparrow with a short tail',
    'Climb with 2 wing-beats. Strike to dive: 1x damage plus 0.6x per metre fallen, up to 5x and 3x balance damage. Press Jump on hit to regain 60% height', 'Quick Breath: A perch restores all wing-beats at once', 'Only 2 wing-beats. Strikes on the ground deal 0.8x damage', 'It nests under roof tiles from the capital to the smallest ferry. The sparrow is small, the saying goes, but it has all five organs.']],
  [
    ['harrier', '鐵爪鷂', 'Iron Claw Harrier', 'sparrow', 'skin', 'Defeat 1 archer with a dive from above', 'A barred hawk with broad wings and long yellow legs',
      'Dive on a light enemy to lift it with you. Let go to drop it: 3.7x damage, 3.4x balance damage. Enemies under it take 35%', 'Hawk Claw Grip: Carry a kneeling light enemy for up to 2 s', 'Climbing with an enemy costs 2x wing-beats', 'Emperor Taizong of Tang loved his harrier so much that he hid it in his robe when his strictest minister came in. In the wild it takes doves out of the air and hares off the field.'],
    ['swallow', '玄鳥', 'Black Swallow', 'sparrow', 'skin', 'Fly under the high gorge bridge, then hit 1 enemy without touching anything', 'A slim black swallow with a forked tail',
      'Fly past an enemy to cut it: 1x damage plus 0.25x per 1 m/s above 8 m/s, up to 3.2x damage and 2.4x balance damage', 'Forked Tail Turn: Dodging in the air costs no height', 'You cannot hover. You walk at 2 m/s', 'Heaven sent the Black Swallow down, and a woman who swallowed its egg bore the ancestor of the kings of Shang. Since then nobody drives a swallow from under his roof.'],
    ['dove', '喚雨鳩', 'Rain Calling Dove', 'sparrow', 'skin', 'Sing from the roof of the Wild Ferry inn', 'A full-breasted dove with a small head',
      'Keep Strike pressed to call twice: first mark enemies within 7 m, then Interrupt attacks landing within 0.25 s for 2.6x balance damage. Dive: up to 3.6x damage, 3x balance damage', 'Second Call: Your call can Interrupt attacks landing within 0.25 s', 'Your call turns all enemies within 7 m toward you', 'Farmers listen for it before they sow. It drives its mate from the nest when rain is coming, and calls her home when the sky clears.'],
  ],
  [
    ['owl', '鴟鵂', 'Ghost Owl', 'harrier swallow', 'skin', 'Defeat 5 enemies who have not seen you', 'A great round head on wide wings, with no neck to be seen',
      'Call to reveal all enemies within 9 m. An enemy who turns his head cannot guard against your dive. Dive: up to 5.2x damage, 3x balance damage', 'Soundless Feathers: Enemies do not hear your first wing-beat after a landing', 'An enemy ignores your call after hearing it 3 times', 'By night it can pick up a flea, and by day it cannot see a mountain. People say it reads a man\'s fate from his nail clippings, so they bury them under the door.'],
    ['clam', '雀蛤', 'Sparrow Clam', 'swallow dove', 'own', 'Fall from the high bridge into the gorge\'s river and sink', 'A ribbed shell in sparrow brown, with two wing-tips sticking out',
      'Rise on a bubble, then press Guard to dive in your shell: 4.2x damage, 3x balance damage. Invincible until qi runs out. Opening deals 3x damage within 2 m', 'Iron Hinge: Once per flight, a missed Jump on hit makes you Invincible for 1 s', 'You move at 2 m/s on the ground', 'In late autumn the sparrows dive into the great water and turn into clams. The old calendar gives the day, and fishermen find shells with the pattern of feathers.'],
    ['magpie', '星橋鵲', 'Star Bridge Magpie', 'dove swallow harrier', 'skin', 'Cross the gorge on the backs of your ink birds', 'A black and white magpie with a very long tail',
      'Hold Jump for 0.5 s in the air to build a nest, up to 2. Each nest is a perch. Dive: up to 5.2x damage, 3x balance damage', 'Twig Nest: You can build 1 nest per fight', 'Hits do not restore wing-beats', 'On the seventh night of the seventh month the magpies build a bridge across the River of Heaven, so that the Weaver Girl can meet the Cowherd. The next morning their heads are bald where the lovers stepped.'],
    ['bifang', '畢方', 'One-Legged Bifang', 'harrier dove', 'own', 'Fly through the fires of 3 beacons', 'A tall blue bird on one leg, with red marks and a white beak',
      'Fly through a flame. For 12 s, each wing-beat drops a fire that lasts 3 s and causes Burn. Dive: up to 2.9x damage, 3x balance damage', 'Ember Feather: Your first dive after touching a flame leaves a fire for 3 s', 'Hop once every 0.6 s on the ground. Water removes your fire', 'A bird like a crane, with a single leg, from the Classic of Mountains and Seas. Wherever it is seen, fires break out that nobody has lit.'],
  ],
  [
    ['paired', '比翼鳥', 'Paired Wing Bird', 'owl magpie', 'skin', 'Defeat 2 enemies in 1 pass', 'One half of a bird, with the other half on the far side of the enemy',
      'Dive on an enemy while your other half dives from the opposite side. He can guard against only 1 of you. Together: up to 5.2x damage, 4x balance damage', 'Shared Wing: After a perfect dodge, your other half strikes once', 'A hit on either half hurts you', 'Each bird has one eye and one wing, and only a pair can fly. Lovers swear by them, but river villages dread them, because a great flood follows their visit.'],
    ['jingwei', '精衛', 'White-Beaked Jingwei', 'magpie clam', 'skin', 'Drop 1 pebble into the black lake', 'A small bird with a white beak and red feet, carrying a stone',
      'Drop a stone with Strike: 0.8x damage plus 0.4x per metre, up to 3.5x and 3x balance damage. Stones on the ground Stun 0.5 s. 7 stones make a perch', 'First Pebble: Your first Strike in a fight drops 1 stone', 'Without a stone, your dive deals only 40% damage', 'The youngest daughter of the Flame Emperor drowned in the Eastern Sea and became this bird. Every day she carries twigs and stones from the western hills to fill the sea.'],
    ['mirage', '蜃', 'Mirage Clam', 'clam bifang', 'own', 'Fall into the black lake of the Inkstone', 'A great shell with pheasant plumes and a pavilion of mist above it',
      'Breathe a 10 s mist pavilion, floors at 3 m and 6 m. Enemies inside attack a Decoy, hitting others for 70%. Dive: up to 4.6x damage, 3x balance damage', 'Mist Shadow: The first perch you leave holds a Decoy for 2 s', 'You move at only 6 m/s in a fight', 'In early winter the pheasant enters the great water and becomes this clam. Its breath builds towers and city walls above the sea, and ships that steer for them are lost.'],
    ['doubleeye', '重明鳥', 'Double-Pupil Rooster', 'bifang owl magpie clam', 'own', 'Make 1 guardian Kneel from the front', 'An upright fighting cock with two pupils in each eye',
      'Shoot all your feathers in a 7 m fan: 3x damage, 3x balance damage. For 10 s you cannot glide, run 10 m/s and your ground combo deals 6x damage', 'Second Pupil: You see an enemy guard 0.4 s before he does', 'You take 1.3x damage for the 10 s without feathers', 'A distant country sent this bird to Emperor Yao. It drives off wolves, tigers and evil spirits, and people set its image over the door at New Year.'],
  ],
  [
    ['quail', '斥鴳', 'Marsh Quail', 'jingwei doubleeye', 'skin', 'Wear your first skin and defeat 1 boss of your own rank', 'A round brown quail, a little fatter than a sparrow',
      'Fly between enemies without spending wing-beats, up to 3 m high. Enemies that attack you hit each other for 60% damage. Dive: up to 2.9x damage, 2.2x balance damage', 'Marsh Leap: The first 3 m of any climb cost no wing-beats', 'Dive deals at most 2.9x damage. You cannot fly above 3 m', 'Zhuangzi tells how it laughed at the Great Peng. It hops up a few fathoms, comes down among the weeds and calls that the best flying there is.'],
    ['peng', '大鵬', 'Great Peng', 'mirage paired', 'own', 'Glide from the ink stick to the southern landing without a wing-beat', 'A giant bird with wings 9 metres across',
      'Use a wing-beat to hit all enemies up to 5 m below you: 1.8x damage, 1.6x balance damage, every 0.55 s. No dive needed', 'Heavy Wind Wings: The first wing-beat of each flight causes Knockdown 1.5 s below you', 'Attacks reach you at any height. Takeoff needs a 3 s run', 'The fish Kun of the Northern Darkness turns into this bird. Its back is as broad as Mount Tai, and it climbs ninety thousand li on the wind before it turns south.'],
    ['phoenix', '五采鳳', 'Five-Coloured Phoenix', 'doubleeye paired jingwei mirage', 'parts', 'Sing beside each of the 3 who were spared', 'A phoenix with five long tail plumes, each in its own colour',
      'Use Strike, dodge, Guard, call and perch to light 5 plumes. Then sing within 12 m: 10.7x damage, 9x balance damage and Interrupt. Others take 70%', 'Plume of Virtue: 3 different moves in a row restore 1 wing-beat', 'A move whose plume is already lit deals 50% damage', 'The king of birds, with the words for virtue, duty, courtesy, kindness and trust in its feathers. It appears only when the realm is at peace, and emperors have waited their whole lives to see it.'],
  ],
]);

export const FORMS: Form[] = [...SNAKE, ...FOX, ...TIGER, ...SPIDER, ...BIRD];
export const formOf = (id: string) => FORMS.find((f) => f.id === id)!;
export const firstOf = (s: Starter) => FORMS.find((f) => f.starter === s && f.stage === 1)!;
export const childrenOf = (id: string) => FORMS.filter((f) => f.from.includes(id));
export const tierOf = (f: Form) => GATES[f.starter][f.stage - 1];
