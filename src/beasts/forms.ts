import type { Ask } from './marks';

/**
 * Every beast and every form it can take. Plain data: names in English for the screen, Chinese apart for the few places that show it.
 * docs/BEASTS.md explains the terms. The longer papers behind each starter are named there.
 */
export const STARTERS = ['snake', 'fox', 'tiger', 'spider', 'bird'] as const;
export type Starter = (typeof STARTERS)[number];

/** What a form costs to draw: the starter's body in another skin and size, that body with parts added, or a body of its own. */
export type Body = 'skin' | 'parts' | 'own';

export interface Form {
  id: string;
  starter: Starter;
  stage: 1 | 2 | 3 | 4 | 5;
  han: string;
  title: string;
  from: string[];
  /** The kind of mark it asks for, how many comes from the stage. */
  marks: Ask;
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

type Row = [id: string, han: string, title: string, from: string, marks: Ask, body: Body, deed: string, look: string, rule: string, trait: string, price: string, line: string];

const grow = (starter: Starter, stages: Row[][]): Form[] => stages.flatMap((rows, i) => rows.map(([id, han, title, from, marks, body, deed, look, rule, trait, price, line]): Form => {
  const cut = trait.indexOf(': ');
  return { id, starter, stage: (i + 1) as Form['stage'], han, title, from: from ? from.split(' ') : [], marks, deed, look, rule, trait: trait.slice(0, cut), traitRule: trait.slice(cut + 2), price, body, line };
}));

const SNAKE = grow('snake', [
  [['hatchling', '虺', 'Hatchling', '', null, 'skin', 'You begin as this', 'Slim, with a head a little too big',
    'Hold Strike to wind round a foe and answer its struggle. Every bite leaves a drop of venom that hurts it when it next strikes', 'Slight: the first loop takes 0.3 s instead of 0.45', 'Two loops at most', 'The old book gives it five hundred years. Nobody has told it.']],
  [
    ['viper', '蝮', 'Viper', 'hatchling', 'fang', 'skin', 'Let three foes fall to venom while you are more than 5 m away', 'Short, thick, with an arrow head',
      'A strike out of the pile leaves three drops that are ripe at once, so the foe\'s very next move hurts it', 'Early: the first bite on a fresh foe carries venom', 'Two metres shorter', 'It bites once, and then has all day.'],
    ['python', '蟒', 'Python', 'hatchling', 'hide', 'skin', 'Squeeze a foe while it struggles, five times', 'Heavy and blunt, net pattern, wet shine',
      'A struggle tightens your grip: you gain a loop, three at most, and the foe loses balance', 'Struggle: a wound foe that strains loses 15 balance', 'The dodge is a third shorter', 'What fights you, holds you.'],
    ['grass', '草蛇', 'Grass Snake', 'hatchling', null, 'skin', 'Take one foe that never saw you', 'An ordinary snake',
      'Lie still for half a second in grass or shadow, and foes lose you, even in a fight. A strike from there winds by itself', 'Into the Grass: foes further than 6 m need longer to notice you', 'No venom', 'Beat the grass and it is startled. Do not, and you are.'],
  ],
  [
    ['yongzhou', '異蛇', 'Banded Snake', 'viper grass', 'breath', 'skin', 'Read the stone of the House of Yong', 'Black with white bands, like gaps in a brush stroke',
      'The poison is in the skin: whoever hits you, or is wound by you, takes venom, and so does whoever crosses your trail', 'White Bands: a blow thrown back leaves venom', 'Herbs heal you a third less', 'It was worth a year of taxes. It has not forgiven the tax.'],
    ['hooktail', '鉤蛇', 'Hooktail', 'viper python', 'fang', 'parts', 'Throw a foe into deep water', 'The tail ends in a fork like an anchor',
      'The tail sweep becomes a hook of 7 m. It fetches light foes, and pulls you to heavy ones', 'Barb: a foe that you let go is dragged 3 m along', 'A missed hook sticks for 0.9 s', 'It fishes. We are on the bank.'],
    ['twoheads', '率然', 'Both-Ends', 'python grass', 'hide', 'parts', 'Throw back blows of two different foes within 3 s', 'Head and tail both raised, a drawn U',
      'Dodge without a direction, and you are at your other end, wherever it lies. When one end throws back a blow, the other bites', 'The Tail Arrives: a blow thrown back brings a small tail stroke', 'Two necks can be hurt in full, and a turn about needs 2 s of rest', 'A general wanted an army like this. The snake was not asked.'],
    ['mistwinder', '騰蛇', 'Mistwinder', 'grass viper', 'roam', 'parts', 'Swing from bamboo to bamboo three times without touching the ground', 'Ribbon-flat, always half off the ground',
      'A jump leaves a ring of mist for 4 s. It is a post in the air: wind it, hang from it, strike down, sling off', 'Last of the Mist: five strikes in the air instead of three', 'After three rings the mist is gone for 4 s', 'When the mist clears, says the same page, it is an earthworm.'],
  ],
  [
    ['swallower', '巴蛇', 'Swallower', 'hooktail twoheads yongzhou', 'fang', 'parts', 'Finish a seal bearer, or any foe as large', 'A jaw like a gate, and a bulge that travels',
      'A Last Stroke on a common foe swallows it for 12 s. Then spit it at the others, each in its own manner', 'Kept Bones: a Last Stroke gives back 8% of your health', 'While full you are a quarter slower and cannot jump', 'The elephant took three years. Bandits are smaller.'],
    ['flood', '蛟', 'Flood Snake', 'hooktail mistwinder', 'roam', 'parts', 'Ride the gorge river from end to end, under every bridge, without leaving the water', 'One stub of horn, a mane of water',
      'Every third blow leaves a pool. From a pool you draw a sleeve of water: 4 m more to wind with, and the next blow washes you aside instead of hurting', 'Dripping: after touching water, one blow is taken by water', 'Dry, it is 3 m shorter than it should be', 'People hang a sword under the bridge for this. It ducks.'],
    ['feet', '添足', 'Painted Feet', 'mistwinder twoheads', 'even', 'parts', 'Carry a wound foe ten metres without letting go', 'A fine snake with four bad feet in somebody else\'s hand',
      'It walks while wound, at full speed, up walls too, with the foe in its arms', 'One Thing Too Many: the chain has a fourth stroke, a kick, and you may dodge out of it', 'The feet are in the way: a loop takes 0.8 s', 'He lost the wine. The feet turned out well.'],
    ['house', '家蛇', 'House Snake', 'yongzhou twoheads hooktail mistwinder', null, 'skin', 'Lie in a ring until three arrows have broken on you, in one fight', 'Plain, plump, dusty',
      'Lie in a ring for a moment, and for 8 s it moves with you: missiles stop at it, and whoever steps in is wound once', 'Doorsill: your pile stops missiles for whoever is behind it', 'Outside its ring its bites do 15% less', 'The family feeds it, and mentions it to no one.'],
  ],
  [
    ['dragon', '龍', 'Dragon', 'flood feet swallower', 'roam', 'own', 'Swim the gorge upstream and leap from the water at its western end', 'Antlers, whiskers, never on the ground',
      'It fights in flight. Hold Strike to pass 12 m through everything in the way, and it brings its own rain', 'Clouds Follow: hold Jump to fall slowly', 'It can no longer wind. After each pass the scale at its throat lies open for 0.8 s', 'Everyone congratulates it. It misses holding things.'],
    ['torch', '燭陰', 'Torch-Shade', 'swallower flood house', 'breath', 'parts', 'Beat the Last Lamplighter again without a herb', 'Red and vast, one lidded eye on each side',
      'Guard shuts its eyes and it is night: foes hardly see, and venom ripens. Open them, and every drop of venom on the field bites at once and feeds you', 'One Blink: a dodge in the last moment brings 2 s of night', 'No herbs, ever', 'It does not eat, drink or breathe. When it does breathe, that is the wind.'],
    ['ashline', '灰線', 'Ash Line', 'house feet', 'shadow', 'skin', 'Go back to where you hatched, and lie down', 'The hatchling again, one shade paler',
      'Wherever your body has been in the last 10 s a line of ash stays. Pull, and it goes taut through every foe it crosses', 'Foreshadowing: your last dodge leaves a tripping line', 'Six metres and one loop, for good', 'Fifteen tiers, and the ferryman still says: mind the little snake.'],
  ],
]);

const FOX = grow('fox', [
  [['wildfox', '野狐', 'Wild Fox', '', null, 'skin', 'You begin as this', 'Thin, big ears, a tail as long as itself',
    'Guard leaves your tail behind as a false fox. Foes strike at it, and their blows really hit each other', 'Light Sleeper: a foe about to strike from outside the picture is shown at its edge', 'Three clean hits and it is over', 'The wash was still wet, and someone\'s sleeve went through it.']],
  [
    ['motley', '斑狐', 'Motley Fox', 'wildfox', 'shadow', 'parts', 'Make one foe strike another', 'Patched coat, two thin tails',
      'The false fox runs on the way you were running, and foes run after it. Two tails, so two lies', 'Legs of Its Own: your first lie in a fight runs', 'A running lie breaks after 3 s', 'It could argue with a minister. It should have stopped at winning.'],
    ['purple', '紫狐', 'Purple Fox', 'wildfox', 'breath', 'skin', 'Set foxfire on three foes in one fight', 'The tail stands up like a brush, with a spark at the tip',
      'Every fourth bite throws a foxfire. A foe that burns is taken for you by one of the others', 'Tinder: a foe hit from behind catches foxfire', 'A lie left close to your own fire is not believed', 'Hikers report a lamp that is always one hill further.'],
    ['black', '玄狐', 'Black Fox', 'wildfox', null, 'skin', 'Bring a stone guardian to its knees', 'Heavy shoulders, one enormous tail',
      'The tail is a limb: hold Guard for a true block, let go for a swat. A tap still leaves a lie', 'Heavy Tail: the leaping strike is almost twice as wide', 'The tail needs 6 s to come back, and until then you have neither shield nor lie', 'From the mountain where everything is black. It thinks other foxes overdressed.'],
  ],
  [
    ['skull', '髑髏狐', 'Skull-Wearer', 'motley purple', 'shadow', 'parts', 'Bow to the north on the height over Lantern Town, and reach the quay without being struck', 'A skull worn like a hat, slightly too large',
      'Take the face of a common foe who is down, and one of its blows with it, as your second technique', 'One Good Impression: a borrowed face outlasts its first bite', 'A hit knocks the mask off, and you must pick it up', 'The Dipper has seen this done well twice.'],
    ['pearl', '吐丹狐', 'Pearl-Breather', 'purple black', 'breath', 'skin', 'Give your fire to a beacon of the gorge', 'Chin always lifted, one bright bead before the mouth',
      'Breathe out your pearl. It hangs where you aim and burns, and when you call it back it cuts through everything between', 'Held Breath: a second without striking makes the next technique twice as wide, with the same damage', 'A blow that hits the pearl hurts you', 'Breathe it out, breathe it in. The moon has never once kept it.'],
    ['usher', '假威狐', 'Tiger\'s Usher', 'motley black', 'hide', 'parts', 'Lead a stone guardian into a band of three', 'A small upright fox, and behind it the outline of a tiger',
      'They believe what is behind you: common foes hesitate and give ground, so you herd them, off ledges or into a slam', 'Good Company: foes hesitate when a strong foe stands behind you', 'One hit and the tiger is gone for 8 s. Bosses only blink', 'The tiger was told that everyone ran from the fox. He checked.'],
    ['icefox', '聽冰狐', 'Ice-Listener', 'black purple motley', 'fang', 'skin', 'Lay your own ice across the valley lake to the island without once breaking it', 'Head turned, one ear to the ground, one paw lifted',
      'Every windup is a rising note. Dodge towards the foe at its height and you land on the weapon, and run up his arm', 'The Lifted Paw: after a moment of stillness your dodge is safe a little longer', 'Only a lie left at the last moment is believed. A boss lets you climb him once in 6 s', 'The carts wait until it has crossed. It charges nothing, and is sorry about that.'],
  ],
  [
    ['unseen', '胡四相公', 'Fourth Master', 'skull usher', 'shadow', 'skin', 'Bring down a band of three, each of them while it chases a false fox or a sound', 'Nothing: footprints, a dent in the grass, a cup that lifts itself',
      'Foes know you only by sound. Every bite and landing leaves a ring, and they strike at the last ring they heard', 'Good Manners: for the first 2 s of a fight nobody sees you', 'No false foxes, and one hit makes you visible for 5 s', 'A most generous host. The guest asked to see him once.'],
    ['drought', '獙獙', 'Drought Fox', 'pearl icefox', 'roam', 'parts', 'Strike three foes between leaving the ground and touching it', 'A fox with wings, surprised by them, and the voice of a goose',
      'In the air your shadow is the false fox: steer it across a foe, and the others strike him', 'Hot Wind: one more dodge in the air', 'Herbs heal you a third less, and on the ground it is the weakest fox', 'Where it is seen, great drought. It only came to look at the river.'],
    ['steed', '乘黃', 'Horned Steed', 'usher icefox', 'hide', 'own', 'Carry Young Tao\'s load to the Bamboo Shrine without being struck', 'Tall as a horse, two horns on its back',
      'They aim at a rider who is not there, so blows from behind pass over you. Run through a foe to ram it down, wheel, and again. Blows that hit all round still catch you', 'Sure Back: after a full second of running the first hit only staggers', 'It cannot hide, and needs 6 m to turn', 'Whoever rides it lives two thousand years. It has begun to choose its riders for conversation.'],
    ['mound', '首丘狐', 'Fox of the Mound', 'skull pearl usher icefox', null, 'skin', 'Sleep beside the milestone where the road began', 'Plain, grey at the muzzle, one good tail',
      'Tap Guard: this is home. Tap again within 20 m: you are at home, and what stands where you were is the false one', 'Home: when you die, you wake at your last mound instead of the shrine', 'One tail and nothing else. A mound rests 5 s before it can move', 'A fox dies with its head towards its hill. It has not planned on dying.'],
  ],
  [
    ['ninetail', '九尾狐', 'Nine-Tail', 'drought steed', 'even', 'parts', 'Fool nine different kinds of foe', 'A wheel of tails, 3 m across',
      'Too famous to lie: foes begin wary. The tails are limbs, and each strikes another foe after your bites', 'A Name: weaker foes kneel at the sight of you', 'Each hit costs a tail until a kill gives it back', 'Everybody knows what a fox with nine tails wants. It wanted soup.'],
    ['heavenfox', '天狐', 'Heaven\'s Fox', 'unseen drought mound', 'breath', 'skin', 'When the Copyist draws a fox of his own, stand behind it so that his next stroke cuts it', 'A gilt line on the spine, nine tails folded into one',
      'Point, and that is the fox: the chosen foe takes a lamp, a rock or another foe for you', 'A Thousand Li: the next blow of each foe is named above its head', 'One foe at a time, and you stay where you stood', 'At a thousand years it was called to the palaces of sun and moon. It carries the tea.'],
    ['mangy', '疥狐', 'Mangy Fox', 'mound steed unseen', 'hide', 'skin', 'Make a boss miss you five times in one fight without leaving a false fox', 'No tail, patchy, one ear bent, scratching',
      'It has stopped lying, and nobody believes it. Stand still, and foes strike past the real fox at where a clever one would be', 'Not Impressed: shouts and roars do not slow you', 'Circles do not care what anyone believes', 'They set six hounds on it. The hounds would not go, and the fox did not run.'],
  ],
]);

const TIGER = grow('tiger', [
  [['cub', '於菟', 'Cub', '', null, 'skin', 'You begin as this', 'All paws and head, tail straight up',
    'Lie low where a foe is not looking, and three strokes appear on your brow. The pounce spends them all', 'Puppy Fat: the first missed pounce of a fight costs nothing', 'It cannot stop, and has no way to stand and take a blow', 'A minister was once named after the tiger that suckled him.']],
  [
    ['third', '彪', 'Third Cub', 'cub', 'fang', 'skin', 'Bring down three ink wolves without resting', 'Lean, high shoulders, half an ear gone',
      'A pounce that kills frees your paws at once and leaves one stroke, so you leap from fall to fall', 'First at the Bowl: a pounce on an unhurt foe counts one stroke more', 'Two misses in a row and it loses heart', 'The mother takes it over the river first, last, and on every trip between.'],
    ['climber', '貙', 'Leopard Cat', 'cub', 'shadow', 'skin', 'Pounce from a stem of bamboo', 'Small, long, flat as a dropped scarf',
      'It clings to stems, walls and eaves. While it hangs above a foe the strokes come, even if he looks up', 'Hang: you can cling to a wall for 2 s', 'Sprinting wipes the strokes away', 'A hunter found one in his tiger trap, in an official\'s red cap. It had its summons along.'],
    ['bigbug', '大蟲', 'Big Bug', 'cub', null, 'skin', 'Walk through the gate of Ferry Village', 'A tiger. Square, thick neck, tail like an iron bar',
      'Pounce, heave and tail one after the other: each uses all the strokes and spends only one', 'Shear: the tail may spend one stroke for more balance', 'The same move twice spends everything', 'It is what people say when they would rather not say it. It thinks the word means "sir".'],
  ],
  [
    ['general', '倀將軍', 'Ghosts\' General', 'third climber', 'shadow', 'skin', 'Bring down a White Sleeve and do not leave him for five seconds', 'A ruff like a collar, and thin figures ahead with a lantern',
      'A human foe who dies under you gets up and walks ahead. Send the ghosts, and foes look at them', 'One Who Walks Ahead: a single ghost', 'Each ghost holds one stroke of your brow. With three you are a general, and no tiger', 'They had not known that the general was a tiger.'],
    ['notadog', '類狗', 'Meant to Be a Tiger', 'third climber bigbug', 'even', 'skin', 'Stand in front of a foe for five seconds without being hit, then pounce on it', 'A dog, one ear up. In some lights, stripes',
      'Nobody counts it. Foes ignore it until it strikes, and the strokes come while it stands before them, wagging', 'Hardly Worth It: foes notice you 2 s later', 'The roar is a bark, and the pounce is 4 m shorter', 'The painter was tired that day, or it was raining.'],
    ['warden', '虞吏', 'Warden of the Hill', 'climber bigbug', 'roam', 'skin', 'Leave a scratch at three shrines', 'Long and narrow, sits like somebody behind a desk',
      'Scratch a tree or a post, and 14 m round it are your district. There the strokes come faster, and you can leap back to the scratch', 'Scratch: a small district of 6 m', 'Outside it your brow holds two strokes', 'It says it is from the forestry office. It has a point about the firewood.'],
    ['son', '趙城虎', 'Tiger of Zhaocheng', 'bigbug third', 'hide', 'skin', 'Carry a fallen ink wolf to Aunt Qiu\'s doorstep', 'Heavy, head low, a deer across the shoulders',
      'It lets go. A pinned foe that you release is out of the fight, and once, when you would fall, one of them steps in', 'Let Go: a boss that you release strikes his next blow at half', 'It cannot bite what it has pinned', 'The magistrate asked if it would be her son instead, and it nodded.'],
  ],
  [
    ['contrary', '窮奇', 'Contrary', 'general notadog', 'breath', 'parts', 'Beat any boss after falling below a third of your health', 'Wings too large, folded like a badly closed umbrella',
      'It eats whoever is winning: against a foe in better health than you the pounce counts one stroke more', 'Stir: two foes caught in one roar fight each other for 3 s', 'Against a foe worse off than you the brow holds two strokes', 'It hears a quarrel and eats the honest one. It believes this is called balance.'],
    ['unteachable', '檮杌', 'Unteachable', 'notadog warden', 'fang', 'parts', 'Hit a guardian with a pounce while it is striking at you, three times in one fight', 'Boar\'s tusks, and a tail longer than all the rest',
      'Your pounce cannot be stopped or steered, and every wall, tree or foe that you crash through adds a stroke to the next one', 'Never Learns: blows do not break off a pounce', 'It never lands where it meant to, and lying low draws nothing', 'The book gives it two more names, Arrogant and Hard to Teach. It answers to neither.'],
    ['bane', '酋耳', 'Tyrant\'s Bane', 'warden son general', 'hide', 'skin', 'Beat a guardian before touching any lesser foe near it', 'Enormous, forehead like a cliff, never slinks',
      'It walks upright at the strongest foe, in his full gaze, and that draws the strokes', 'It Does Not Eat: at most one lesser foe attacks you at a time', 'Touching a lesser foe empties the brow, and a dodge costs a stroke', 'It came at noon, followed a tiger into somebody\'s house, and did not eat.'],
    ['whitebrow', '白額', 'Old White-Brow', 'general notadog warden son', null, 'skin', 'Win a duel with a hidden master, missing one pounce at most', 'Gaunt, loose skin, white brow',
      'The stare: lie still before a foe and he cannot begin, until one of you moves. His next blow lands where you lay', 'In No Hurry: half-drawn strokes never fade', 'One foe only. The others are delighted', 'It used to know fourteen ways to begin. Now it knows that the other one will.'],
  ],
  [
    ['hilllord', '山君', 'Lord of the Hill', 'unteachable bane whitebrow', null, 'skin', 'Let ten blows miss you in one fight without lying low', 'A tiger. Larger. That is all',
      'It no longer hides. Every blow near you that does not touch you draws a stroke, whether you were low, standing, or washing a paw', 'Sit: sitting for 2 s draws one stroke', 'There is no other way to get them. If nobody attacks, there is no tiger', 'Everybody asked what it had become. It had stopped becoming.'],
    ['ninefold', '開明獸', 'Gate of Nine Faces', 'contrary bane', 'hide', 'parts', 'Pass a storm without leaving a ring of 7 m', 'A body like a gatehouse, nine faces',
      'It plants its feet and draws a threshold. Inside, it strikes and heaves in every direction, and whoever crosses the line draws a stroke', 'Eight Ways: the heave works behind you', 'It is never unseen, and leaving the ring empties the brow', 'Nine heads, and all of them look east. Nothing has ever been reported from the other sides.'],
    ['boneless', '沒骨虎', 'Boneless Tiger', 'contrary unteachable whitebrow', 'shadow', 'own', 'Slip through three straight blows in one fight', 'No body: stripes, a brow and an eye, moving together',
      'Low, straight blows pass through you. Each pounce leaves a stripe standing, and the next pounce may start from any of them', 'Blank Between: straight blows pass you during the whole dodge', 'Each standing stripe is a seventh of your health until you brush past it', 'You can paint a tiger\'s skin, says the proverb, but not its bones. This one saw no difficulty.'],
  ],
]);

const SPIDER = grow('spider', [
  [['happyspider', '蟢子', 'Happy Spider', '', null, 'skin', 'You begin as this', 'A small drop on eight long thin legs',
    'Every dodge draws a thread. Threads that touch a foe wind round it, five turns at most. Hold Strike to pull. A heavy blow cuts them all', 'Good Omen: your first thread in a fight counts two turns', 'Short reach, and fire burns its threads', 'Lands on a sleeve, and a guest is coming. It has never said whether the guest is welcome.']],
  [
    ['weaver', '網公', 'Old Man Net', 'happyspider', null, 'skin', 'Stand on the fishing nets by the ferry', 'Round back, legs in four even pairs',
      'Lines that cross tie a knot, and a foe on a knot takes two turns. Eight lines may stand', 'Eight Spokes: two more threads may stand', 'The dodge is 5 m, not 6', 'Repairs the ferryman\'s nets at night. The ferryman blames the fish.'],
    ['flytiger', '蠅虎', 'Fly-Tiger', 'happyspider', 'fang', 'skin', 'Bring down an archer before his second arrow', 'Low and square, short legs, two great eyes',
      'Its dodge leaves no line. Instead it pounces 11 m on a single thread, and can snap back to where it left', 'Way Back: after any leap you can snap back once', 'One thread, so three turns at most', 'Makes no web. Says it is a matter of character.'],
    ['doorkeeper', '顛當', 'Doorkeeper', 'happyspider', 'hide', 'skin', 'Stand your ground against a stone guardian\'s slam, and strike before it recovers', 'A flat round shield with claws at the rim',
      'Hold Guard and go under a lid. Crawl there for 2 s and come up beneath a foe', 'Shut Door: every 12 s a lid closes on one blow from behind', 'Heavy blows find you underground, and hurt half as much again', 'Children sang at it to keep the door shut. It was already shut.'],
  ],
  [
    ['cloth', '山蜘蛛', 'Bolt of Cloth', 'weaver doorkeeper', 'hide', 'skin', 'Win a fight that a heavy blow has cut your threads in', 'High-legged, trailing a white banner',
      'Threads are walls of cloth that stop arrows and small foes. Run through your own, and it dresses your wounds', 'Bandage: each turn you pull gives back a little health', 'Three lines, and they hide foes from you too', 'The finest sword of his age shot at one. The story remembers the bandage.'],
    ['oilfoot', '塗足', 'Oiled Foot', 'weaver flytiger', 'roam', 'skin', 'Beat a lake wraith while standing on water', 'A skater\'s legs, a silver bubble behind',
      'Foes slide along your threads: a rush that meets one is turned down it, into a wall or another foe', 'Bubble: it swallows one blow, and only water fills it again', 'Ordinary turns count half', 'The recipe takes a jar, a hundred days and a spider. The spider gets fat first.'],
    ['cinnabar', '丹蠅虎', 'Cinnabar Dancer', 'flytiger doorkeeper', 'fang', 'skin', 'Hit three foes in three leaps', 'Thin-waisted, red, one foreleg raised',
      'A pounce that lands frees the next, five in a row. Each leaves a red double. Pull, and all of them leap again together', 'In Time: the third leap in a row has no wait', 'After the fifth, or a miss, 0.8 s without breath', 'They danced for the emperor, and withdrew in order of rank. No minister had managed it.'],
    ['coin', '壁錢', 'Wall Coin', 'doorkeeper weaver flytiger', 'shadow', 'skin', 'Hang under Uncle Dao\'s bridge until he has counted past you', 'Utterly flat, almost a seal print',
      'Every dodge leaves a white coin on ground, wall or foe, three at most. Dodge towards one and you come out of it', 'Withdraw: in great danger you find one coin where you last stood safe', 'No long threads, so nothing trips over you', 'A hundred and six planks, and once, for ten breaths, a hundred and seven.'],
  ],
  [
    ['seaspider', '海蜘蛛', 'Sea Spider', 'cloth oilfoot', 'hide', 'skin', 'Bring down a seal bearer within 8 m of where it woke', 'As tall as a man, legs like tent poles',
      'Ropes instead of threads: pull, and even a boss is dragged 4 m towards the other end', 'Mooring: at three turns a boss cannot get further than 10 m away', 'Too tall to pass under legs, and fire runs along its ropes', 'Shoes of its skin are said to cross the sea. Nobody writes how the first pair was tried.'],
    ['zither', '絲桐', 'Silk and Wood', 'cinnabar coin cloth', 'breath', 'skin', 'Win the duel with Liu No-String', 'Long and narrow, seven lines from tail to feet',
      'Do not pull, play. Short lines cut sharp and near, long ones send a slow wave. Three lengths in a row is a chord, and ends every turn at once', 'Echo: a pull sounds twice, the second time softly', 'No pull, so lines must be drawn in different lengths', 'He took his strings off one at a time, to be sure. They went somewhere.'],
    ['oxtail', '斷牛尾', 'Ox-Tail Cutter', 'cinnabar oilfoot', 'fang', 'skin', 'Bring down a diving paper moth with a line', 'Thin and thorned, like dropped scissors',
      'Threads are edges. A foe that rushes across one is hurt by its own speed', 'Shears: missiles that cross your lines are cut in two', 'Your own lines cut you too', 'The book records the tail. It does not record what the ox said.'],
    ['guest', '親客', 'The Guest Arrives', 'cloth oilfoot cinnabar coin', null, 'skin', 'Spare five who kneel', 'The first shape again, the size of a dog, grey at the knees',
      'One thread, always there, that nothing cuts. A foe that crosses it takes two turns, and small foes give up sooner', 'Open Side: your newest line cannot be cut', 'One line', 'A king took down three sides of a hunter\'s net and is praised to this day. It works less well with flies.'],
  ],
  [
    ['slingshot', '鬥龍', 'Who Fought the Dragon', 'seaspider oxtail', 'fang', 'skin', 'Throw back three bolts in one storm', 'A starburst, hung on two long lines',
      'You are the bullet. Hang on two lines, draw back, let go, and the lines you pass come with you', 'Drawn Bow: leaps from a thread go twice as far', 'On flat ground without two lines it is a slow animal', 'One book has the dragon win, one has it back away. The spider has read both.'],
    ['teacher', '羲師', 'The Old King\'s Teacher', 'seaspider zither guest', 'even', 'skin', 'Walk all seven sketched lines to the ink stick', 'Broken and whole strokes for legs',
      'Close a ring with your lines, three sides are enough, and up to three foes inside share the turns of the one who has most', 'Enclose: a pull reaches one more foe', 'Threads no longer trip or bind anybody', 'He took the net, and the credit. In fairness, the book does mention the spider.'],
    ['joy', '集喜', 'A Hundred Glad Things', 'guest zither oxtail', 'shadow', 'skin', 'After the ending, come back to Aunt Qiu\'s stall', 'As small as a coin, on a long line',
      'You live on the foe, at hat, shoulder or sleeve, and stitch down the arm that is about to strike', 'Well Dressed: after a pull you may ride the foe for 1 s', 'One slap is half your health', 'For ten thousand li it grew. Then someone\'s sleeve was the right size.'],
  ],
]);

const BIRD = grow('bird', [
  [['sparrow', '瓦雀', 'Tile Sparrow', '', null, 'skin', 'You begin as this', 'A ball with a short tail',
    'Height is ammunition: the further you fall on a foe, the harder it lands. Press Jump as you strike to win most of the height back', 'All Five Organs: a perch gives your wing-beats back at once', 'Few wing-beats, and it hates the ground', 'Aunt Qiu knows it stole from the counter. She has put the counter nearer to the window.']],
  [
    ['harrier', '鷂', 'Harrier', 'sparrow', 'fang', 'skin', 'Strike down an archer from above', 'Barred, broad wings, long yellow legs',
      'A fall on a light foe grips it. Carry it up, let go, and its fall is the blow', 'Hook: you can carry small kneeling foes for 2 s', 'Carrying costs double wing-beats', 'The chickens have asked for a meeting.'],
    ['swallow', '燕', 'Swallow', 'sparrow', 'shadow', 'skin', 'Fly under the high bridge of the gorge, and strike a foe without touching anything in between', 'A sickle with a forked tail',
      'Speed counts as height. It never has to climb, only to keep moving', 'Fork: a dodge in the air costs no height', 'It cannot hang in the air', 'It nests under the same beam each year and has opinions on the beam.'],
    ['dove', '鳩', 'Dove', 'sparrow', null, 'skin', 'Sing from the roof of the Wild Ferry inn', 'A round chest and a small nodding head',
      'Two notes: the first marks everyone near, the second breaks any blow that is just about to land', 'Second Note: your call also breaks a blow that is just about to land', 'Whoever hears you looks at you', 'It calls for rain. When the rain comes, it complains.'],
  ],
  [
    ['owl', '鴟鵂', 'Owl', 'harrier swallow', 'shadow', 'skin', 'Fell five foes that never saw you', 'A head with wings, no neck',
      'Your call shows every foe who turns his head to listen, and a fall on a turned head cannot be braced against', 'Soft Edge: the first beat after a landing is not heard', 'Whoever has heard the call three times stops listening', 'People say it brings bad luck. It has only ever brought mice.'],
    ['clam', '雀蛤', 'Clam', 'swallow dove', 'hide', 'own', 'Fall into the gorge\'s river from the high bridge, and let yourself sink', 'A ribbed shell in a sparrow\'s brown, two wing-tips showing',
      'It goes up on a bubble and comes down shut. Shut, it endures anything while its breath lasts, and it snaps when it opens', 'Hinge: once in each flight a failed rebound ends safely shut', 'On the ground it walks at 2 m/s', 'The almanac says it happens every year. It does not say how the sparrow feels.'],
    ['magpie', '鵲', 'Magpie', 'dove swallow harrier', 'roam', 'skin', 'Cross the gorge on the backs of your ink birds', 'Black and white, the tail longer than the rest',
      'It builds its own perches: a nest hangs in the air where you hold Jump, two at a time', 'Twig: one nest in each fight', 'Hits give no wing-beats back', 'It lines the nest with nails, mostly other people\'s.'],
    ['bifang', '畢方', 'One-Leg', 'harrier dove', 'breath', 'own', 'Fly through the fires of three beacons', 'A tall bird on one leg',
      'It carries fire: fly through a flame and every wing-beat drops a burning feather. You draw where foes may stand', 'Ember: the first fall after touching a flame leaves a burning spot', 'It cannot walk, only bounce, and water puts it out', 'It arrives with the fire. It says it was passing.'],
  ],
  [
    ['paired', '比翼', 'Paired Bird', 'owl magpie', 'shadow', 'skin', 'Fell two foes with one pass', 'Half a bird. The other half is beyond the foe',
      'Your second half mirrors you across the foe. Both fall together, and he can brace to one side only', 'Other Wing: after an exact dodge your reflection strikes once', 'What hits either half hits you', 'Neither half has ever admitted to being the left one.'],
    ['jingwei', '精衛', 'Pebble-Bearer', 'magpie clam', 'roam', 'skin', 'Drop a pebble into the black lake', 'Small, white beak, red feet, always carrying something',
      'What it drops stays. Stones pile up in the fight, foes stumble over them, and seven make a perch', 'Pebble: the first strike of a fight is a dropped stone', 'Without a stone its falls are worth less than half', 'The sea is not full yet. She has not said when.'],
    ['mirage', '蜃', 'Mirage', 'clam bifang', 'breath', 'own', 'Fall into the black lake of the Inkstone', 'A great shell with plumes, and a pavilion of breath over it',
      'It breathes a house of mist. For you its floors are solid. Foes inside strike at whatever looks like you', 'Haze: the first perch you leave keeps your shape for 2 s', 'The slowest bird in a fight', 'Three men have paid rent on it.'],
    ['doubleeye', '重明', 'Double-Eyed Rooster', 'bifang owl magpie clam', null, 'own', 'Break a guardian\'s balance from the front', 'A fighting cock, upright, two pupils in each eye',
      'The moult: all feathers go in one fan. For 10 s it is bare, and the only bird that wants the ground', 'Second Pupil: you see a brace before it comes', 'Bare, it takes a third more from every blow', 'Every New Year people paint it on the door. It has never been paid.'],
  ],
  [
    ['quail', '斥鴳', 'Quail of the Marsh', 'jingwei doubleeye', null, 'skin', 'Put on your first skin, and beat any boss as an equal in it', 'A sparrow\'s shape, somewhat rounder',
      'It never rises over 3 m, and its wing-beats never run out. It fights between legs, and foes who strike at it strike each other', 'Marsh: the first 3 m of any climb are free', 'No fall ever does much, and there is never a rest', 'It heard about the south. It has been told it is very large.'],
    ['peng', '鵬', 'Peng', 'mirage paired', 'roam', 'own', 'Glide from the ink stick to the southern landing without one wing-beat', 'Nine metres of wing. In a fight you see mainly its shadow',
      'It does not come down. Each wing-beat presses whatever lies in its shadow', 'Deep Wind: the first wing-beat of each flight pushes down whoever is below', 'Every blow reaches it, and once down it needs a run of 3 s to rise', 'It has been on its way south for as long as anyone can see up.'],
    ['phoenix', '鳳', 'Phoenix', 'doubleeye paired jingwei mirage', 'even', 'parts', 'Sing beside each of the three who were spared', 'Five long plumes, each in another colour',
      'Five colours, and never the same one twice: every different move lights a plume, and with all five it sings', 'Plume: three different moves in a row give a wing-beat', 'A move of a colour already lit does half', 'Peace comes when it appears, they say. It is always asked to appear first.'],
  ],
]);

export const FORMS: Form[] = [...SNAKE, ...FOX, ...TIGER, ...SPIDER, ...BIRD];
export const formOf = (id: string) => FORMS.find((f) => f.id === id)!;
export const firstOf = (s: Starter) => FORMS.find((f) => f.starter === s && f.stage === 1)!;
export const childrenOf = (id: string) => FORMS.filter((f) => f.from.includes(id));
