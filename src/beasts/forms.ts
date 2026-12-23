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
  [['wildfox', '野狐', 'Wild Fox', '', 'skin', 'You begin as this', 'A thin fox with big ears and a tail as long as its body',
    'You slip away and leave an illusion of yourself where you stood. Press Guard to leave it. Enemies strike at the illusion, and their blows hurt any other enemy in the way', 'Light Sleeper: An enemy about to strike from outside your view is marked at the edge of the screen', 'You have little health, and 3 clean hits can kill you', 'A common fox of the graveyards and fields. Country people say that one in a hundred learns to pray to the moon and begins to cultivate.']],
  [
    ['motley', '斑狐', 'Spotted Fox', 'wildfox', 'parts', 'Make 1 enemy strike another', 'A patched coat and two thin tails',
      'You turn aside, and your illusion keeps running the way you were going. Enemies chase it. You can leave 2 illusions at a time', 'Running Illusion: Your first illusion in each fight runs', 'A running illusion vanishes after 3 seconds', 'A spotted fox lived for a thousand years in the tomb of a king of Yan. It took the shape of a young scholar and defeated the minister Zhang Hua in debate.'],
    ['purple', '紫狐', 'Purple Fox', 'wildfox', 'skin', 'Set foxfire on 3 enemies in one fight', 'A purple tail held upright, with a spark at the tip',
      'You strike sparks from your tail and throw foxfire with every fourth bite. While an enemy burns, one other enemy mistakes him for you and attacks him', 'Tinder Tail: An enemy you hit from behind catches foxfire', 'Enemies ignore an illusion that you leave close to your own foxfire', 'The purple fox beats its tail on the ground at night and fire comes out. Travellers who follow the light are found in the marsh at dawn.'],
    ['black', '玄狐', 'Black Fox', 'wildfox', 'skin', 'Make 1 stone guardian kneel', 'Heavy shoulders and one enormous black tail',
      'You sweep your great tail in front of you and catch the blow. Hold Guard to block with it and release to strike. Tap Guard to leave an illusion as before', 'Heavy Tail: Your leaping strike hits an area almost twice as wide', 'After you use the tail, you cannot block or leave an illusion for 6 seconds', 'On Mount Youdu in the northern sea, every beast is black. The black fox of that mountain has a tail as thick as its body.'],
  ],
  [
    ['skull', '髑髏狐', 'Skull Fox', 'motley purple', 'parts', 'Bow to the north on the height over Lantern Town, then reach the quay without being hit', 'A fox wearing a human skull on its head',
      'You press a fallen enemy\'s face over your own and rise in his shape. This gives you one of his attacks as your second skill. It works on common enemies only', 'Stolen Face: A borrowed face stays on after your first bite', 'Any hit knocks the mask off, and you must pick it up again', 'A fox that wants human form sets a skull on its head and bows to the Northern Dipper. If the skull does not fall, the fox can walk into the village as a man.'],
    ['pearl', '火珠狐', 'Fire Pearl Fox', 'purple black', 'skin', 'Give your fire to 1 beacon of the gorge', 'A slim fox with a glowing pearl floating before its mouth',
      'You breathe out your inner core as a burning pearl. It hangs where you aim and burns enemies near it. Call it back, and it cuts through everyone between you and it', 'Held Breath: After 1 second without striking, your next skill covers twice the width for the same damage', 'Any blow that hits the pearl also hurts you', 'On clear nights the fox breathes its inner core up toward the moon and swallows it again. A man who steals the pearl can heal the sick, and the fox will follow him until he gives it back.'],
    ['usher', '虎影狐', 'Tiger Shadow Fox', 'motley black', 'parts', 'Lead 1 stone guardian into a group of 3 enemies', 'A small upright fox with the outline of a tiger behind it',
      'You walk forward with the shadow of a tiger at your back. Common enemies hesitate and give ground, so you can drive them off ledges or into another enemy\'s blow', 'Borrowed Might: Enemies hesitate while a strong enemy stands behind you', 'One hit removes the tiger for 8 seconds, and bosses hesitate only for a moment', 'A fox once told a tiger that Heaven had made it king of the beasts, and asked the tiger to walk behind it and see. All the animals fled, and the tiger believed the fox.'],
    ['icefox', '冰河狐', 'Ice River Fox', 'black purple motley', 'skin', 'Cross the valley lake to the island on your own ice without breaking it', 'Head turned, one ear to the ground, one paw lifted',
      'You leap onto the enemy\'s weapon and run up his arm. Each attack makes a rising note as he draws back. Dodge toward him when the note is highest to land on the weapon', 'Lifted Paw: After you stand still for a moment, your next dodge protects you a little longer', 'Your illusions work only at the last moment before a blow, and you can climb a boss only once every 6 seconds', 'When the Yellow River freezes, the fox puts its ear to the ice and listens for running water. No carter drives across before he has seen fox tracks on the far bank.'],
  ],
  [
    ['unseen', '無影狐', 'Shadowless Fox', 'skull usher', 'skin', 'Defeat a group of 3 enemies, each while he chases an illusion or a sound', 'Only footprints and bent grass, with no body to be seen',
      'You vanish, and only your footprints show in the grass. Enemies must go by sound. Each bite or landing makes a noise, and they strike at the last place they heard you', 'Silent Entrance: You are invisible for the first 2 seconds of a fight', 'You cannot leave illusions, and one hit makes you visible for 5 seconds', 'Fourth Master Hu was a fox who drank and talked with a scholar for a year. The scholar saw the cups rise and empty, but never the host.'],
    ['drought', '獙獙', 'Winged Drought Fox', 'pearl icefox', 'parts', 'Strike 3 enemies in one leap, before you touch the ground', 'A red-brown fox with the wings of a wild goose',
      'You spread your wings and glide over the enemy. Your shadow on the ground acts as your illusion. Guide it across an enemy, and the others strike him', 'Hot Wind: You can dodge one more time in the air', 'Herbs heal you a third less, and you are weak on the ground', 'The Bibi has the shape of a fox, but it has wings and cries like a wild goose. When it is seen on Mount Gufeng, the wells of the whole land run dry.'],
    ['steed', '乘黃', 'Horned Yellow Steed', 'usher icefox', 'own', 'Carry Young Tao\'s load to the Bamboo Shrine without being hit', 'A fox-faced yellow horse with two horns on its back',
      'You charge through an enemy and knock him down, then wheel around and charge again. Enemies aim at a rider who is not there, so blows from behind pass over you. Attacks that strike all around you still hit', 'Steady Back: After you run for 1 full second, the first hit only makes you stagger', 'You cannot hide, and you need 6 metres to turn', 'The Chenghuang lives beyond the western sea and carries two horns on its back. Whoever rides it will live for two thousand years.'],
    ['mound', '首丘狐', 'Grey Hill Fox', 'skull pearl usher icefox', 'skin', 'Sleep once beside the milestone where the road began', 'A plain fox, grey at the muzzle, with one good tail',
      'You scratch up a small mound of earth and mark it as your home. Tap Guard to set it, and tap again within 20 metres to return to it at once. An illusion stays where you were', 'Return to the Hill: When you die, you wake at your last mound instead of at the shrine', 'You have only one tail, and a mound must stand for 5 seconds before you can move it', 'A dying fox turns its head toward the hill where it was born. The old books of rites praise it for this.'],
  ],
  [
    ['ninetail', '九尾狐', 'Nine-Tailed Fox', 'drought steed', 'parts', 'Trick 9 different kinds of enemy with illusions', 'Nine tails spread in a wheel 3 metres across',
      'You bite one enemy while your nine tails lash out at the others. Each tail strikes a different enemy after your bites', 'Dread Name: Weaker enemies kneel when they see you', 'Enemies start every fight on guard against illusions, and each hit costs you a tail until you kill an enemy', 'The nine-tailed fox of Qingqiu cries like an infant and eats those who come to look. Some dynasties called it a good omen, and others blamed it for their fall.'],
    ['heavenfox', '天狐', 'Celestial Fox', 'unseen drought mound', 'skin', 'Stand behind 1 fox drawn by the Copyist and let his next stroke cut it', 'A gold line along the spine and nine tails folded into one',
      'You lift a paw and point, and the enemy sees a fox where there is none. He attacks the lamp, rock or enemy you chose in place of you', 'Thousand Mile Sight: The name of each enemy\'s next attack appears above his head', 'You can fool only one enemy at a time, and you do not move when you do it', 'A fox that has cultivated for a thousand years becomes a celestial fox and serves in the palaces of the sun and moon. It knows what happens a thousand miles away.'],
    ['mangy', '無尾狐', 'Tailless Fox', 'mound steed unseen', 'skin', 'Make 1 boss miss you 5 times in one fight without leaving an illusion', 'Patchy fur, one bent ear and no tail',
      'You sit down in front of the enemy and do not move. He takes you for an illusion and strikes at the empty ground behind you', 'Deaf to Thunder: Shouts and roars do not slow you', 'You cannot leave illusions, and attacks that strike all around still hit you', 'An old fox covered in mange once walked onto the polo ground at Caizhou. The prefect set his hounds on it, and they did not dare go near.'],
  ],
]);

const TIGER = grow('tiger', [
  [['cub', '於菟', 'Tiger Cub', '', 'skin', 'You begin as this', 'Large paws, a large head and a tail held straight up',
    'You crouch in the grass, creep close and spring on the enemy. While you stalk outside an enemy\'s sight, up to 3 strokes appear on your brow. Your pounce spends them all and hits harder for each', 'Cub\'s Luck: The first pounce you miss in a fight costs no strokes', 'You need a long way to stop when you run, and you cannot block', 'In the land of Chu a tigress nursed an abandoned child, and he grew up to be chief minister. The people of Chu called the tiger Wutu.']],
  [
    ['third', '彪', 'Third-Born Tiger', 'cub', 'skin', 'Defeat 3 ink wolves without resting', 'A lean tiger with high shoulders and half an ear missing',
      'You tear down one enemy and spring straight at the next. A pounce that kills lets you move again at once and leaves 1 stroke on your brow', 'First Blood: A pounce on an unhurt enemy counts as 1 stroke more', 'After 2 misses in a row, you gain strokes more slowly for a while', 'When a tigress bears three cubs, one of them is a Biao, and it will eat the other two. She never leaves it alone with them, even to cross a river.'],
    ['climber', '貙', 'Bamboo Leopard', 'cub', 'skin', 'Pounce on 1 enemy from a bamboo stem', 'A small, long leopard that lies flat along the stem',
      'You climb the bamboo and hang above the enemy\'s head. You can cling to stems, walls and eaves. Strokes appear while you hang over an enemy, even if he looks up', 'Hanging Claws: You can cling to a wall for 2 seconds', 'Sprinting removes all your strokes', 'In the rivers and hills of the south lives a leopard that can take the shape of a man. Hunters know it by its feet, which have no heels.'],
    ['bigbug', '鐵尾大蟲', 'Iron-Tailed Tiger', 'cub', 'skin', 'Walk through the gate of Ferry Village', 'A broad tiger with a thick neck and a tail like an iron bar',
      'You pounce, heave the enemy off with your hips and lash him with your tail. Use the three moves in turn. Each one hits with all your strokes and spends only 1', 'Tail Shear: Your tail strike can spend 1 stroke to break more balance', 'The same move twice in a row spends all your strokes', 'Hunters call it the Great Worm, because they fear to say the word tiger in the hills. The one on Jingyang Ridge killed some thirty men before Wu Song came.'],
  ],
  [
    ['general', '倀將軍', 'Ghost General Tiger', 'third climber', 'skin', 'Defeat 1 bandit of the White Sleeve Gang and stay beside him for 5 seconds', 'A thick ruff at the neck, and pale figures walking ahead with a lantern',
      'You kill a man under your paws, and his ghost rises and walks before you. You can keep 3 ghosts. Send them ahead, and enemies look at them instead of you', 'Ghost Herald: You can keep 1 ghost to walk ahead of you', 'Each ghost takes up 1 of your 3 strokes', 'A man eaten by a tiger becomes its ghost servant and springs the hunters\' traps before it comes. The ghosts call the tiger their general.'],
    ['notadog', '狗面虎', 'Dog-Faced Tiger', 'third climber bigbug', 'skin', 'Stand in front of 1 enemy for 5 seconds without being hit, then pounce on him', 'A yellow dog with one ear up and faint stripes on its back',
      'You trot up to the enemy, sit down and wag your tail. Enemies take you for a dog and ignore you until you strike. Strokes appear while you stand in front of them', 'Harmless Look: Enemies notice you 2 seconds later', 'Your roar frightens nobody, and your pounce is 4 metres shorter', 'General Ma Yuan warned that a man who paints a tiger badly ends up with a dog. Villagers tell of a yellow dog with stripes that comes to the fire and leaves with a man.'],
    ['warden', '虞吏', 'Mountain Warden Tiger', 'climber bigbug', 'skin', 'Leave claw marks at 3 shrines', 'A long, narrow tiger that sits very straight',
      'You rake your claws down a tree or a post and claim the ground around it. Your territory reaches 14 metres from the mark. Strokes appear faster inside it, and you can leap back to the mark', 'Claw Mark: You can claim a small territory of 6 metres', 'Outside your territory you can hold only 2 strokes', 'On a tiger day a stranger in the hills may call himself the Warden. Daoists who go up for herbs learn this name, because he is a tiger in human form.'],
    ['son', '義虎', 'Righteous Tiger', 'bigbug third', 'skin', 'Carry 1 fallen ink wolf to Aunt Qiu\'s doorstep', 'A heavy tiger with its head low and a deer across its shoulders',
      'You pin the enemy, then lift your paw and let him go. A spared enemy leaves the fight. Once in each fight, when you would fall, one of them takes the blow for you', 'Sheathed Claws: After you release a boss, his next blow does half damage', 'You cannot bite an enemy while you pin him', 'A tiger of Zhaocheng ate a widow\'s only son, and the magistrate ordered it to take his place. It left deer at her door until she died, and roared at her grave.'],
  ],
  [
    ['contrary', '窮奇', 'Winged Fiend Tiger', 'general notadog', 'parts', 'Defeat 1 boss after falling below a third of your health in the same fight', 'A tiger with great wings folded against its sides',
      'You beat your great wings and throw yourself on the enemy. If the enemy has a larger share of his health left than you, your pounce counts as 1 stroke more', 'Sow Discord: Two enemies caught in one roar fight each other for 3 seconds', 'Against an enemy with less health than you, you can hold only 2 strokes', 'The Qiongqi is one of the four fiends. It listens to a quarrel, eats the man who is in the right and brings game to the wicked.'],
    ['unteachable', '檮杌', 'Iron Tusk Tiger', 'notadog warden', 'parts', 'Pounce on a stone guardian 3 times in one fight while it is striking at you', 'Boar\'s tusks and a tail longer than the rest of its body',
      'You charge with lowered tusks and break through whatever stands in the way. Nothing can stop or turn your pounce. Each wall, tree or enemy you crash through adds 1 stroke to the next one', 'Unbroken Charge: Blows do not interrupt your pounce', 'You cannot aim your landing, and you gain no strokes when you stalk', 'The Taowu of the western wilds has the tusks of a boar and a tail eighteen feet long. It fights to the death and cannot be tamed.'],
    ['bane', '酋耳', 'Tiger-Slaying Beast', 'warden son general', 'skin', 'Defeat 1 stone guardian before you touch any weaker enemy near it', 'A huge tiger with a brow like a cliff, always walking upright',
      'You walk straight at the strongest enemy and hold his gaze. Strokes appear with every step you take toward him while he looks at you', 'Kingly Bearing: Only 1 weaker enemy attacks you at a time', 'You lose all strokes if you touch a weaker enemy, and each dodge costs 1 stroke', 'The Qiu\'er appears when tigers and leopards have killed too many people. It hunts them down one by one, and does not harm the villagers.'],
    ['whitebrow', '白額虎', 'White-Browed Tiger', 'general notadog warden son', 'skin', 'Win 1 duel against a hidden master and miss no more than 1 pounce', 'A gaunt old tiger with loose skin and a white brow',
      'You lie down before the enemy and stare into his eyes. He cannot attack until one of you moves. His next blow then lands where you lay', 'Old Patience: Strokes that are half drawn do not fade', 'You can hold only one enemy with your stare, and the others attack freely', 'A tiger that lives five hundred years turns white, beginning at the brow. Hunters who meet its eyes forget the spear in their hands.'],
  ],
  [
    ['hilllord', '山君', 'Mountain Lord Tiger', 'unteachable bane whitebrow', 'skin', 'Make 10 blows miss you in one fight without stalking', 'A very large tiger, without any other mark',
      'You walk through the fight in full view while the blows pass by. Each blow near you that misses adds 1 stroke, whether you stand, walk or stalk', 'Seated King: Sitting for 2 seconds adds 1 stroke', 'You gain strokes in no other way, so an enemy who does not attack gives you none', 'The tiger is lord of all beasts in the mountains, and bears the word king on its brow. Woodcutters burn incense to the Mountain Lord before they cut the first tree.'],
    ['ninefold', '開明獸', 'Nine-Headed Tiger', 'contrary bane', 'parts', 'Survive 1 storm without leaving a ring of 7 metres', 'A body as big as a gatehouse, with nine human faces',
      'You plant your feet, and your nine heads watch every side. A ring appears on the ground around you. Inside it you can strike and heave in all directions, and each enemy who crosses the line adds 1 stroke', 'Eight Gates: You can heave an enemy who attacks from behind', 'You are never hidden, and you lose all strokes when you leave the ring', 'The Kaiming beast guards the nine gates of Mount Kunlun. It has the body of a great tiger and nine human faces, and nobody has passed it without the leave of the gods.'],
    ['boneless', '沒骨虎', 'Boneless Ink Tiger', 'contrary unteachable whitebrow', 'own', 'Slip through 3 straight blows in one fight', 'Black stripes, a brow and an eye moving together without a body',
      'You drop low, and the spear passes between your stripes. Straight blows do not hurt you while you stalk. Each pounce leaves a stripe standing, and your next pounce can start from any of them', 'Empty Stripes: Straight blows pass through you for the whole of your dodge', 'Each standing stripe holds a seventh of your health until you touch it again', 'An old proverb says that a painter can draw a tiger\'s skin but not its bones. On moonless nights people have seen stripes cross a wall and leave wet ink behind.'],
  ],
]);

const SPIDER = grow('spider', [
  [['happyspider', '蟢子', 'Joy Spider', '', 'skin', 'You begin in this form', 'A small black spider on eight long thin legs',
    'You dodge past an enemy and draw a thread behind you. A thread that touches an enemy winds one turn round it, up to 5 turns. Hold Strike to pull the threads: more turns do more damage, but a heavy blow cuts them all', 'Joyful Omen: Your first thread in a fight counts as 2 turns', 'Your reach is short, and fire burns your threads', 'When this spider settles on a sleeve, a dear guest is on the way. Village women count it a good omen and never brush it off.']],
  [
    ['weaver', '網公', 'Great Net Spider', 'happyspider', 'skin', 'Climb onto the fishing nets by the ferry', 'A round-backed spider with its legs in four even pairs',
      'You cross one thread over another and tie them into a knot. An enemy on a knot takes 2 turns instead of 1. Up to 8 threads can stand at once', 'Eight Spoke Web: 2 more threads can stand at once', 'You dodge 5 metres instead of 6', 'The people of Qi gave this spider the name Duke of Nets. Its web hangs across whole paths, and hunters who find one at dusk take another road.'],
    ['flytiger', '蠅虎', 'Leaping Tiger Spider', 'happyspider', 'skin', 'Defeat 1 archer before he shoots a second arrow', 'A low, square spider with short legs and two great eyes',
      'You leap 11 metres onto an enemy with a single thread tied behind you. After the leap you can pull yourself back to where you started. Your dodge leaves no thread', 'Returning Thread: After any leap you can pull yourself back to the start once', 'You have only one thread, so an enemy takes 3 turns at most', 'It spins no web and hunts on foot, like a tiger among the flies. It creeps up on its prey for an hour and kills in one leap.'],
    ['doorkeeper', '顛當', 'Earth Gate Spider', 'happyspider', 'skin', 'Withstand 1 slam of a stone guardian without giving ground, then strike before it recovers', 'A flat, round spider like a shield, with claws at the rim',
      'You drop into a hole and pull a lid of earth shut above you. Hold Guard to crawl underground for up to 2 seconds, then come up beneath an enemy', 'Sealed Gate: Every 12 seconds a lid blocks one blow from behind', 'Heavy blows reach you underground and do half as much damage again', 'It lives in a burrow under a lid that nobody can tell from the ground. Children in Chang\'an sang to it to guard its gate well, because the wasp was coming.'],
  ],
  [
    ['cloth', '白練山蛛', 'White Silk Mountain Spider', 'weaver doorkeeper', 'skin', 'Win 1 fight in which a heavy blow has cut your threads', 'A long-legged spider trailing a banner of white silk',
      'You hang sheets of white silk across the field, and arrows stick in them. The sheets also stop small enemies. Run through your own silk to recover health', 'Wound Binding Silk: Each turn you pull restores a little health', 'You can hang only 3 sheets, and they hide enemies from you too', 'General Pei Min met one in the mountains, with silk hanging down like a bolt of cloth. He shot it and cut the silk into patches, and they closed his soldiers\' wounds at once.'],
    ['oilfoot', '踏水蛛', 'Water Walking Spider', 'weaver flytiger', 'skin', 'Defeat 1 lake wraith while standing on water', 'A thin spider with a skater\'s legs and a silver air bubble behind it',
      'You stretch a slick thread across an enemy\'s path, and he slides along it. An enemy who rushes into it is thrown off course, into a wall or another enemy', 'Silver Bubble: The bubble takes 1 blow for you. Step on water to fill it again', 'Ordinary turns count only half', 'An old recipe feeds this spider on lard for a hundred days and grinds it into an oil. Whoever rubs the oil on his feet can cross a river without a bridge.'],
    ['cinnabar', '丹蠅虎', 'Cinnabar Tiger Spider', 'flytiger doorkeeper', 'skin', 'Hit 3 enemies with 3 leaps in a row', 'A slim red spider with one foreleg raised',
      'You leap from one enemy to the next, up to 5 times in a row. Each leap that hits lets you leap again at once and leaves a red double behind. Pull, and all the doubles leap together', 'Five Troop Step: The third leap in a row needs no wait', 'After the fifth leap, or after a miss, you cannot act for 0.8 seconds', 'A craftsman at the Tang court fed these spiders cinnabar until they turned red. Some two hundred of them performed to the tune of Liangzhou before the emperor, in five troops.'],
    ['coin', '壁錢', 'White Coin Spider', 'doorkeeper weaver flytiger', 'skin', 'Hang under the bridge until Uncle Dao has counted the planks past you', 'A completely flat spider, no thicker than a seal print',
      'You slip aside and leave a white coin of silk behind. Every dodge leaves one on the ground, a wall or an enemy, and 3 can stay at once. Dodge towards a coin to come out of it', 'Golden Cicada Escape: When you are close to death, a coin appears where you last stood in safety', 'You draw no long threads, so enemies no longer trip', 'Its nest is a white disc on old walls, as round as a copper coin. Physicians scrape it off and lay it on cuts that will not stop bleeding.'],
  ],
  [
    ['seaspider', '縛虎海蛛', 'Tiger Binding Sea Spider', 'cloth oilfoot', 'skin', 'Defeat 1 seal bearer within 8 metres of where it woke', 'A spider as tall as a man, with legs like tent poles',
      'You haul on a rope of silk and drag the enemy across the ground. Even a boss is dragged 4 metres towards the other end of the rope', 'Mooring Rope: A boss with 3 turns on it cannot move more than 10 metres away from you', 'You are too tall to pass under legs, and fire runs along your ropes', 'It lives on islands in the southern sea, and its silk is as thick as ship\'s rope. Tigers that walk into the web never leave it, and sailors go ashore only with torches.'],
    ['zither', '七弦蛛', 'Seven-String Spider', 'cinnabar coin cloth', 'skin', 'Win the duel against Zither Ghost Liu Wuxian', 'A long, narrow spider with seven lines from tail to feet',
      'You pluck your threads like the strings of a zither. A short thread cuts at close range, and a long thread sends out a slow wave. Pluck 3 different lengths in a row to set off all turns at once', 'Lingering Note: Each pull strikes a second time with less force', 'You cannot pull by holding Strike, so you need threads of different lengths', 'This spider nests in the hollow of old zithers and grows as long as the strings. Musicians who hear an empty room playing at night burn incense and leave the instrument where it is.'],
    ['oxtail', '劍絲蛛', 'Sword Silk Spider', 'cinnabar oilfoot', 'skin', 'Defeat 1 diving paper moth with a thread', 'A thin, thorny spider, all sharp angles',
      'You draw a thread as sharp as a sword across the enemy\'s path. An enemy who rushes through it is cut, and the faster he runs, the deeper the wound', 'Silk Shears: Arrows and other missiles that cross your threads are cut in two', 'Your own threads cut you too', 'A spider of the deep grass, known from the old books of medicine. When its silk catches on the tail of an ox, the tail is cut through, and herdsmen keep away from its meadows.'],
    ['guest', '親客', 'Grey Guest Spider', 'cloth oilfoot cinnabar coin', 'skin', 'Spare 5 kneeling enemies', 'A grey-kneed spider the size of a dog, shaped like the Joy Spider',
      'You trail a single thread that no blade can cut. An enemy who crosses it takes 2 turns. Small enemies surrender sooner', 'Open Net: Your newest thread cannot be cut', 'You have only 1 thread', 'In Youzhou this is the name of an old Joy Spider, for it brings kinsmen home. People say it leaves one side of its web open, as King Tang did when he let the birds go free.'],
  ],
  [
    ['slingshot', '鬥龍蛛', 'Dragon Fighting Spider', 'seaspider oxtail', 'skin', 'Throw back 3 lightning bolts in one storm', 'A huge star-shaped spider hanging between two long threads',
      'You hang between two threads, pull yourself back and shoot at the enemy like a stone from a sling. Every thread you pass on the way comes with you', 'Drawn Bow Leap: Leaps from a thread go twice as far', 'On flat ground you are slow until you have 2 threads to hang from', 'In the Ming dynasty a giant spider fought a dragon in a storm over Mount Pan and lost. Its brood is said to wait between the peaks for the next storm.'],
    ['teacher', '八卦蛛', 'Eight Trigram Spider', 'seaspider zither guest', 'skin', 'Walk all 7 sketched lines up to the ink stick', 'A spider whose legs are the broken and whole strokes of the trigrams',
      'You draw threads round your enemies until the ring closes. Three sides are enough. Up to 3 enemies inside all count as having the turns of the one who has most', 'Closed Formation: Each pull also strikes 1 more enemy', 'Your threads no longer trip or bind enemies', 'When Fuxi ruled the world, he watched this spider at its web and learned to knot nets from it. Fishermen and hunters have honoured it as a teacher ever since.'],
    ['joy', '百喜蛛', 'Hundred Joys Spider', 'guest zither oxtail', 'skin', 'Return to Aunt Qiu\'s stall after the end of the story', 'A spider the size of a coin on a long thread',
      'You jump onto the enemy and cling to his hat, shoulder or sleeve. When he raises an arm to strike, you stitch it to his robe and the blow fails', 'Robe Clinging: After a pull you can ride the enemy for 1 second', 'One slap takes half your health', 'The scholar Lu Jia said that when spiders gather, a hundred things turn to joy. Families leave its web in the corner even when they sweep the house for New Year.'],
  ],
]);

const BIRD = grow('bird', [
  [['sparrow', '瓦雀', 'Tile Sparrow', '', 'skin', 'You begin in this form', 'A round little sparrow with a short tail',
    'You fold your wings and dive on an enemy. The further you fall, the harder you hit. Press Jump as you strike to spring back up to most of your height', 'Quick Breath: A perch restores your wing-beats at once', 'You have few wing-beats, and you are weak on the ground', 'It nests under roof tiles from the capital to the smallest ferry. The sparrow is small, the saying goes, but it has all five organs.']],
  [
    ['harrier', '鐵爪鷂', 'Iron Claw Harrier', 'sparrow', 'skin', 'Defeat 1 archer with a dive from above', 'A barred hawk with broad wings and long yellow legs',
      'You dive on a light enemy, seize him in your claws and carry him into the air. Let go, and the fall does the damage', 'Hawk Claw Grip: You can carry a small kneeling enemy for 2 seconds', 'Carrying an enemy costs twice as many wing-beats', 'Emperor Taizong of Tang loved his harrier so much that he hid it in his robe when his strictest minister came in. In the wild it takes doves out of the air and hares off the field.'],
    ['swallow', '玄鳥', 'Black Swallow', 'sparrow', 'skin', 'Fly under the high bridge of the gorge, then hit 1 enemy without touching anything on the way', 'A slim black swallow with a forked tail',
      'You skim past an enemy and slash him with your wing. Your speed counts as height, so a fast pass hits as hard as a long dive', 'Forked Tail Turn: Dodging in the air costs you no height', 'You cannot hover', 'Heaven sent the Black Swallow down, and a woman who swallowed its egg bore the ancestor of the kings of Shang. Since then nobody drives a swallow from under his roof.'],
    ['dove', '喚雨鳩', 'Rain Calling Dove', 'sparrow', 'skin', 'Sing from the roof of the Wild Ferry inn', 'A full-breasted dove with a small head',
      'You puff out your chest and call twice. The first call marks every enemy nearby. The second breaks any blow that is about to land', 'Second Call: Your call also breaks a blow that is about to land', 'Every enemy who hears you turns towards you', 'Farmers listen for it before they sow. It drives its mate from the nest when rain is coming, and calls her home when the sky clears.'],
  ],
  [
    ['owl', '鴟鵂', 'Ghost Owl', 'harrier swallow', 'skin', 'Defeat 5 enemies who have not seen you', 'A great round head on wide wings, with no neck to be seen',
      'You hoot in the dark and dive on whoever turns his head. The call shows you every enemy who listens. An enemy with his head turned cannot brace against your dive', 'Soundless Feathers: Enemies do not hear your first wing-beat after a landing', 'An enemy who has heard your call 3 times ignores it', 'By night it can pick up a flea, and by day it cannot see a mountain. People say it reads a man\'s fate from his nail clippings, so they bury them under the door.'],
    ['clam', '雀蛤', 'Sparrow Clam', 'swallow dove', 'own', 'Fall from the high bridge into the gorge\'s river and let yourself sink', 'A ribbed shell in sparrow brown, with two wing-tips sticking out',
      'You rise on a bubble, clap your shell shut and drop. While your qi lasts, nothing can hurt you inside the shell. When it opens, it snaps at enemies close by', 'Iron Hinge: If you miss the timing of your rebound, your shell closes and protects you. This works once per flight', 'On the ground you move only 2 metres per second', 'In late autumn the sparrows dive into the great water and turn into clams. The old calendar gives the day, and fishermen find shells with the pattern of feathers.'],
    ['magpie', '星橋鵲', 'Star Bridge Magpie', 'dove swallow harrier', 'skin', 'Cross the gorge on the backs of your ink birds', 'A black and white magpie with a very long tail',
      'You weave a nest of twigs in the empty air and land on it. Hold Jump to build one. Up to 2 nests can hang at once, and each is a perch', 'Twig Nest: You can build 1 nest in each fight', 'Hitting an enemy gives you no wing-beats back', 'On the seventh night of the seventh month the magpies build a bridge across the River of Heaven, so that the Weaver Girl can meet the Cowherd. The next morning their heads are bald where the lovers stepped.'],
    ['bifang', '畢方', 'One-Legged Bifang', 'harrier dove', 'own', 'Fly through the fires of 3 beacons', 'A tall blue bird on one leg, with red marks and a white beak',
      'You fly through a flame and your wings catch fire. Each wing-beat drops a burning feather, and the ground burns where it lands', 'Ember Feather: Your first dive after touching a flame leaves a burning patch', 'You can only hop on the ground, and water puts your fire out', 'A bird like a crane, with a single leg, from the Classic of Mountains and Seas. Wherever it is seen, fires break out that nobody has lit.'],
  ],
  [
    ['paired', '比翼鳥', 'Paired Wing Bird', 'owl magpie', 'skin', 'Defeat 2 enemies in one pass', 'One half of a bird, with the other half on the far side of the enemy',
      'You dive from one side while your other half dives from the opposite side. Both hit at the same moment. The enemy can brace against only one of you', 'Shared Wing: After a perfectly timed dodge, your reflection strikes once', 'A blow that hits either half hurts you', 'Each bird has one eye and one wing, and only a pair can fly. Lovers swear by them, but river villages dread them, because a great flood follows their visit.'],
    ['jingwei', '精衛', 'White-Beaked Jingwei', 'magpie clam', 'skin', 'Drop 1 pebble into the black lake', 'A small bird with a white beak and red feet, carrying a stone',
      'You drop a stone on the enemy from the air. The stones stay on the ground, and enemies stumble over them. A heap of 7 stones makes a perch', 'First Pebble: Your first strike in a fight is a dropped stone', 'Without a stone your dives do less than half their damage', 'The youngest daughter of the Flame Emperor drowned in the Eastern Sea and became this bird. Every day she carries twigs and stones from the western hills to fill the sea.'],
    ['mirage', '蜃', 'Mirage Clam', 'clam bifang', 'own', 'Fall into the black lake of the Inkstone', 'A great shell with pheasant plumes and a pavilion of mist above it',
      'You breathe out a cloud, and it rises into a pavilion of mist. You can stand on its floors. Enemies inside strike at anything that looks like you', 'Mist Shadow: The first perch you leave keeps your shape for 2 seconds', 'You are the slowest bird in a fight', 'In early winter the pheasant enters the great water and becomes this clam. Its breath builds towers and city walls above the sea, and ships that steer for them are lost.'],
    ['doubleeye', '重明鳥', 'Double-Pupil Rooster', 'bifang owl magpie clam', 'own', 'Break a guardian\'s balance from the front', 'An upright fighting cock with two pupils in each eye',
      'You spread your wings and shoot out all your feathers in a fan. For the next 10 seconds you are bare and fight best on the ground', 'Second Pupil: You see an enemy brace before he does it', 'While you are bare, every blow does a third more damage to you', 'A distant country sent this bird to Emperor Yao. It drives off wolves, tigers and evil spirits, and people set its image over the door at New Year.'],
  ],
  [
    ['quail', '斥鴳', 'Marsh Quail', 'jingwei doubleeye', 'skin', 'Put on your first skin and defeat 1 boss of your own rank in it', 'A round brown quail, a little fatter than a sparrow',
      'You dart between the enemies\' legs, and they hit each other when they strike at you. Your wing-beats never run out, but you cannot rise above 3 metres', 'Marsh Leap: The first 3 metres of any climb cost nothing', 'Your dives are always weak, and you are never out of the enemies\' reach', 'Zhuangzi tells how it laughed at the Great Peng. It hops up a few fathoms, comes down among the weeds and calls that the best flying there is.'],
    ['peng', '大鵬', 'Great Peng', 'mirage paired', 'own', 'Glide from the ink stick to the southern landing without 1 wing-beat', 'A giant bird with wings 9 metres across',
      'You beat your wings high above the field and crush everything in your shadow. Each wing-beat presses down on all enemies below. You do not need to dive', 'Heavy Wind Wings: The first wing-beat of each flight pushes down any enemy below you', 'Every blow can reach you, and once you land you need a 3 second run to take off', 'The fish Kun of the Northern Darkness turns into this bird. Its back is as broad as Mount Tai, and it climbs ninety thousand li on the wind before it turns south.'],
    ['phoenix', '五采鳳', 'Five-Coloured Phoenix', 'doubleeye paired jingwei mirage', 'parts', 'Sing beside each of the 3 who were spared', 'A phoenix with five long tail plumes, each in its own colour',
      'You strike, dodge and call, and with each new move another tail plume lights up. When all 5 plumes are lit, you sing. A different move is needed for each plume', 'Plume of Virtue: 3 different moves in a row give you 1 wing-beat', 'A move whose plume is already lit does half damage', 'The king of birds, with the words for virtue, duty, courtesy, kindness and trust in its feathers. It appears only when the realm is at peace, and emperors have waited their whole lives to see it.'],
  ],
]);

export const FORMS: Form[] = [...SNAKE, ...FOX, ...TIGER, ...SPIDER, ...BIRD];
export const formOf = (id: string) => FORMS.find((f) => f.id === id)!;
export const firstOf = (s: Starter) => FORMS.find((f) => f.starter === s && f.stage === 1)!;
export const childrenOf = (id: string) => FORMS.filter((f) => f.from.includes(id));
export const tierOf = (f: Form) => GATES[f.starter][f.stage - 1];
