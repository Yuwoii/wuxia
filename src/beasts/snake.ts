import type { Form, Grade, Way } from './forms';

/**
 * The snake's forms. Four ways of fighting, and a form deepens the one it stands on. Its rule says only what is new.
 * docs/BEASTS.md, "The snake", says why. Small steps: a dragon is the ninth body, never the third.
 */

/** Metres from nose to tail at each stage. Length is a look, reach is a number: see BODY. */
export const LENGTH = [6, 7, 7.5, 8.5, 10, 12, 14, 16, 18];

/** What keeps a long snake playable. Metres. */
export const BODY = { bones: 64, headRadius: 0.35, mostDrawnInFight: 8.5, mostDrawnIndoors: 6, mostThick: 0.6, camera: 6.4, cameraPerMetre: 0.2, cameraMost: 8.5, cameraIndoors: 5, doorsAtLeast: 2, boneStretchWhileHolding: 1.33 };

/** What holds for every form, beside its own rule. */
export const FORM_RULES = [
  { id: 'keeps', rule: 'A form has its own rule and the rule of the form it grew out of. The rule before that falls asleep, and leaves its trait. Only the price of the skin that is worn counts' },
  { id: 'counts', rule: 'Conditions count over deaths, rests and skins, and nothing ever takes a count back. From the third body on, only foes count that are at most one tier below the gate' },
  { id: 'later', rule: 'A condition can be met at any time after its gate. At a shrine an old skin can evolve again from where it stands, several bodies in a row if their conditions are met' },
  { id: 'lone', rule: 'Rules that need a fallen foe: against a lone foe or a boss, each quarter of its health counts as one' },
  { id: 'calm', rule: 'A boss is stopped, turned, fooled or made to miss by forms and skills together once in ten seconds' },
  { id: 'boss', rule: 'Anybody may put one loop round a boss, for 3 s at most. He strains once in that time' },
];

/** What every form of a way does, in one sentence that only ever grows. */
export const WAYS: Record<Way, { title: string; says: string; grows: string }> = {
  venom: { title: 'Venom', says: 'Each drop waits until he does something', grows: 'What wakes a drop, and where it goes next' },
  coil: { title: 'Coil', says: 'What he does tightens you', grows: 'What counts as doing something, and whom you can hold' },
  shadow: { title: 'Shadow', says: 'Whoever has not seen you is wound at once', grows: 'Ways of not being seen' },
  water: { title: 'Water', says: 'Wet, you are longer', grows: 'Where water comes from, and what the length does' },
};

type Row = [id: string, han: string, title: string, from: string, ways: string, grade: Grade, body: Form['body'], deed: string, look: string, rule: string, trait: string, price: string, line: string];

const STAGES: Row[][] = [
  [['hatchling', '虺', 'Hatchling', '', 'coil', 'common', 'skin', 'You begin as this', 'Thin and olive, with a head a little too big',
    'Hold Strike to wind round a foe and answer its struggle. Every bite leaves a drop of venom that hurts it when it next strikes', 'Slight: the first loop takes 0.3 s instead of 0.45', 'Two loops at most', 'The old book gives it five hundred years. Nobody has told it.']],
  // Tier 2
  [
    ['viper', '蝮', 'Viper', 'hatchling', 'venom', 'common', 'skin', 'Let three foes fall to venom while you are more than 5 m away', 'Short, thick, with an arrow head',
      'A strike out of the pile leaves three drops that are ripe at once, so the foe\'s very next move hurts it', 'Early: the first bite on a fresh foe carries venom', 'Two metres shorter than its brothers', 'It bites once, and then has all day.'],
    ['python', '蟒', 'Python', 'hatchling', 'coil', 'common', 'skin', 'Squeeze a foe while it struggles, five times', 'Heavy and blunt, bronze net pattern, wet shine',
      'A struggle tightens your grip: you gain a loop, three at most, and the foe loses balance', 'Struggle: a wound foe that strains loses 15 balance', 'The dodge is a third shorter', 'What fights you, holds you.'],
    ['grass', '草蛇', 'Grass Snake', 'hatchling', 'shadow', 'common', 'skin', 'Take one foe that never saw you', 'An ordinary snake, and quick',
      'Lie still for half a second in grass or shadow, and foes lose you, even in a fight. A strike from there winds by itself', 'Into the Grass: foes further than 6 m need longer to notice you', 'No venom', 'Beat the grass and it is startled. Do not, and you are.'],
  ],
  // Tier 3
  [
    ['fivepace', '五步蛇', 'Five-Pace Viper', 'viper', 'venom', 'common', 'skin', 'Make twenty drops of venom go off', 'Triangles like dead leaves, a nose turned up',
      'Walking wakes your venom too: one drop goes off every five steps he takes', 'Footsore: a foe with venom walks a little slower', 'Foes who stand still feel little of it', 'Nobody has ever counted to six.'],
    ['bamboo', '竹葉青', 'Bamboo Viper', 'viper grass', 'venom shadow', 'rare', 'skin', 'Strike five foes from a bamboo or a post before they see you', 'Leaf green, with a red tail',
      'From any stem or post you strike 2 m further, leave two ripe drops, and are back up before he turns. Whoever dies of that bite makes no sound', 'Up Again: a blow you strike from above lets you spring back', 'Weak bites on open ground', 'Count the leaves. One of them is counting you.'],
    ['blackpython', '烏蟒', 'Black Python', 'python', 'coil', 'common', 'skin', 'Hold foes wound for sixty seconds in all', 'Black as lacquer, and broad',
      'With three loops on him he stops straining, and you need not let go: drag him at half your pace for up to 6 s. Whoever he is dragged into loses balance too', 'Weight: a foe that you throw floors whoever he hits', 'It sprints slowly', 'It does not hurry. It has him already.'],
    ['whitepython', '白蟒', 'White Python', 'python', 'coil', 'rare', 'skin', 'Five times, swing the foe you hold into a friend\'s blow, and then squeeze', 'Ivory, dark eyes, a faint net of gold',
      'A friend\'s blow that falls while you hold is stored, three at most. Your squeeze gives each of them back to everybody near, and heals you a little', 'Calm: the first blow on you while you hold breaks no loop', 'It shines, and can hardly ever hide', 'It is not lucky. It is patient, which looks the same from outside.'],
    ['watersnake', '水蛇', 'Water Snake', 'python grass', 'water', 'common', 'skin', 'Strike ten foes while any part of you is in water', 'Slick slate with a yellow belly',
      'Your spit leaves a pool. While any part of you touches water, you are 2 m longer and have one loop more', 'Wet: water never slows you', 'Dry, it has one loop fewer', 'There is a pond in the painting for it. It thinks the pond is small.'],
    ['shadowsnake', '影蛇', 'Shadow Snake', 'grass', 'shadow', 'common', 'skin', 'Strike ten foes from behind', 'Long and grey, the tail dipped in ink',
      'No grass, no lying still: within 2 m behind a foe you are his shadow. You move as he moves, and nobody sees you until you strike', 'Thin: the first arrow at you in each fight misses', 'A fifth less health', 'It lies where your shadow lies. Look, it is a little too long.'],
  ],
  // Tier 5
  [
    ['yongzhou', '異蛇', 'Banded Snake', 'fivepace bamboo', 'venom', 'common', 'skin', 'Block or throw back fifteen blows from foes who carry your venom', 'Black with white bands, like gaps in a brush stroke',
      'Touching you is enough: whoever hits you, is wound by you or crosses your trail takes a drop', 'White Bands: a blow thrown back leaves venom', 'Herbs heal you a third less', 'It was worth a year of taxes. It has not forgiven the tax.'],
    ['barrel', '蚺', 'Barrel Python', 'blackpython whitepython', 'coil', 'common', 'skin', 'Squeeze fifteen foes with three loops round them', 'As thick as a barrel, and blunt',
      'You bite while you hold, at him or at his friends', 'Mouthful: a squeeze also bites', 'It cannot dodge while it holds', 'It has two hands\' worth of things to do, and no hands.'],
    ['bowshadow', '弓影', 'Bow-Shadow', 'shadowsnake bamboo', 'shadow', 'common', 'skin', 'Bite back within two seconds after fifteen dodged blows', 'Flat, and bent like the shadow of a bow',
      'Guard leaves a painted snake where you were. Whoever strikes it has lost you', 'In the Cup: the first blow at you in each fight hits a painted snake', 'No block at all', 'A guest saw it in his wine and was ill for days. It was never there.'],
    ['hooktail', '鉤蛇', 'Hooktail', 'blackpython watersnake', 'coil water', 'common', 'parts', 'Throw five foes into water or off an edge', 'The tail ends in a fork like an anchor',
      'The tail sweep becomes a hook of 7 m. It drags light foes straight into your first loop, and pulls you to heavy ones', 'Barb: a foe that you let go is dragged 3 m along', 'A missed hook sticks for 0.9 s', 'It fishes. We are on the bank.'],
    ['mistwinder', '騰蛇', 'Mistwinder', 'shadowsnake bamboo watersnake', 'shadow water', 'rare', 'parts', 'Swing from bamboo to bamboo three times without touching the ground', 'Ribbon-flat, always half off the ground',
      'A jump leaves a ring of mist for 4 s. It is a post in the air: wind it, hang from it, strike down, sling off', 'Last of the Mist: five strikes in the air instead of three', 'After three rings the mist is gone for 4 s', 'When the mist clears, says an old book, it is no better than a worm.'],
    ['blackli', '黑蜧', 'Rain-Caller', 'watersnake shadowsnake', 'water shadow', 'rare', 'skin', 'Fell eight foes while you lie in water, or drag them into it', 'Black as an eel, with pale eyes',
      'Every third blow leaves a pool, and in a pool nobody sees you', 'Undertow: a foe standing in water loses balance faster', 'Fire and lightning hurt it more', 'For the temple, a spotless ox. For rain, they ask this one.'],
    ['assassin', '夜行蝮', 'Assassin Viper', 'fivepace bamboo shadowsnake', 'venom shadow', 'great', 'skin', 'In one fight, fell three foes before any of them strikes at you', 'Matt as soot, one red line, edges that smoke',
      'A dodge makes him lose sight of you for a moment. A bite in the back then leaves three ripe drops, and on a common foe below half his health it is the end', 'Red Line: a foe whom one bite would end shows a thin red line', 'Head on it does a quarter less damage', 'He felt a cold draught, and looked for the open window.'],
    ['twoheads', '率然', 'Both-Ends', 'whitepython shadowsnake', 'coil shadow', 'great', 'parts', 'Throw back blows of two foes within three seconds, three times in one fight', 'Head and tail both raised, a drawn U',
      'Dodge without a direction, and you are at your other end, wherever it lies. When one end throws back a blow, the other bites', 'The Tail Arrives: a blow thrown back brings a small tail stroke', 'Two necks can be hurt in full', 'A general wanted an army like this. The snake was not asked.'],
  ],
  // Tier 7
  [
    ['king', '過山峰', 'King Cobra', 'yongzhou assassin', 'venom', 'common', 'parts', 'Let twenty-five foes fall to venom', 'A hood, and the height of a man when it rears',
      'Drops that are left over leap from a fallen foe to the next one', 'Hood: common foes in front of you hesitate once in each fight', 'Reared, its neck is easy to hit', 'It eats other snakes. It calls that reigning.'],
    ['oxbinder', '縛牛蟒', 'Ox-Binder', 'barrel hooktail', 'coil', 'common', 'skin', 'Stay wound round heavy foes for ninety seconds in all', 'Ridges of muscle, like rope',
      'Heavy foes can be held as well as light ones, and their heavy blows tighten you. The next one comes a beat late', 'Yoke: heavy foes break one loop at a time, never two', 'Wide sweeps hit it in full', 'The ox was asked afterwards. It said it had been held before, but never so well.'],
    ['nightsnake', '夜遊蛇', 'Night Snake', 'bowshadow mistwinder blackli assassin', 'shadow', 'common', 'skin', 'Strike thirty foes that had lost sight of you', 'Blue-black, without any shine',
      'Time in the dark is loops: each second unseen adds a loop or a drop to your next strike, three at most. Bosses feel it too', 'Dark Hours: between dusk and dawn foes notice you later', 'A lamp ends it', 'Most of the night is snake. The rest is owls.'],
    ['river', '水虺', 'River Snake', 'blackli hooktail mistwinder', 'water', 'rare', 'skin', 'Three times, fell a whole band without leaving the water', 'Green-grey, a wet mane, two bumps on the brow',
      'While you are wet, a blow washes you aside instead of hurting, once in ten seconds, and leaves you wound round whoever struck', 'Dripping: after touching water, one blow is taken by water', 'Dry, it is 2 m shorter', 'It has been a river for so long that it leans round corners.'],
    ['house', '家蛇', 'House Snake', 'yongzhou twoheads', 'coil venom', 'common', 'skin', 'Break ten arrows on your pile', 'Plain, plump, dusty',
      'Lie in a ring for a moment, and for 8 s it moves with you: missiles stop at it, and whoever steps in is wound once', 'Doorsill: your pile stops missiles for whoever is behind it', 'Outside its ring its bites do 15% less', 'The family feeds it, and mentions it to no one.'],
    ['feet', '添足蛇', 'Painted Feet', 'barrel twoheads', 'coil', 'rare', 'parts', 'Throw five different kinds of foe, each against a wall or a post', 'A fine snake with four bad feet in somebody else\'s hand',
      'You run up walls with the foe in your arms. Let go up there, and the fall does more than any squeeze', 'One Thing Too Many: the chain has a fourth stroke, a kick, and you may dodge out of it', 'The feet are in the way: a loop takes 0.8 s', 'He lost the wine. The feet turned out well.'],
    ['sleeve', '袖裡蛇', 'Sleeve Snake', 'bowshadow assassin', 'shadow', 'great', 'skin', 'Clear three bands in a row, and let nobody see another fall', 'Thin as a cord, ash and red',
      'Dodge into a foe and you are in his sleeve for two seconds. You come out behind anybody whom he passes', 'Up the Sleeve: a dodge through a foe leaves you behind him', 'A blow that hits him while you are inside hits you as well', 'He shook hands with everybody. That was the plan.'],
  ],
  // Tier 9
  [
    ['needle', '鐵線蛇', 'Threadneedle', 'king nightsnake sleeve', 'shadow venom', 'common', 'skin', 'Open twenty-five fights with one strike from hiding or out of the pile', 'Quite straight, with a silver spine',
      'A strike from hiding or out of the pile goes on through him to the next foe, three at most, and leaves its venom in each. With nobody behind him the needle comes back through him', 'Eye of the Needle: a strike from hiding also hits whoever stands behind him', 'Afterwards everybody sees it', 'It passed through once. The hole was very neat.'],
    ['castskin', '蛻蟒', 'Cast-Skin Python', 'oxbinder river house feet', 'coil water', 'common', 'skin', 'Throw twenty-five wound foes into others', 'The old skin hangs from it like torn sleeves',
      'Let go, and your skin holds him for 4 s. When you squeeze, it squeezes too, wherever you are, and on the same foe both count', 'Left Behind: the first heavy blow that hits you in a fight hits an empty skin', 'Until the skin is done, blows hurt it more', 'It has let go. He has not noticed yet.'],
    ['lampeater', '吞燈蛇', 'Lamp-Eater', 'nightsnake sleeve', 'shadow', 'rare', 'skin', 'Put out twelve lamps, and each time fell a foe in the dark', 'A glow that travels down its throat',
      'You make the dark yourself: whoever falls to you takes the light and the sight from 7 m round him for three seconds', 'Snuff: your leap puts out every small flame', 'It glows for a while after eating a lamp', 'The lamplighter counts them each evening, and does not say what he thinks.'],
    ['swallower', '巴蛇', 'Swallower', 'oxbinder feet', 'coil water', 'rare', 'parts', 'Finish five foes as large as a seal bearer while you are wound round them', 'A jaw like a gate, and a bulge that travels',
      'A Last Stroke on a common foe swallows it for 12 s. Then spit it at the others, each in its own manner', 'Kept Bones: a Last Stroke gives back 8% of your health', 'While full you are a quarter slower and cannot jump', 'The elephant took three years. Bandits are smaller.'],
    ['flood', '蛟', 'Flood Snake', 'river', 'water coil', 'rare', 'parts', 'Ride the gorge river from end to end, under every bridge, without leaving the water', 'Four short legs, a white throat, a mane of water',
      'From a pool you draw a sleeve of water: 4 m more to wind with, and it holds a foe for you', 'High Water: every pool you leave is twice as wide', 'Dry, it is 3 m shorter', 'People hang a sword under the bridge for this. It ducks.'],
    ['nineheads', '雄虺', 'Nine Heads', 'king house', 'venom coil', 'great', 'own', 'Fell three poisoned foes within three seconds', 'Nine necks out of one coil',
      'One press bites three foes. One hold winds four, a neck for each, and drops leap between all of them', 'Second Opinion: every third bite is two bites', 'Never more than one loop round anybody', 'It was here, and there, and here. That was one of it.'],
  ],
  // Tier 12
  [
    ['blackserpent', '玄蛇', 'Black Serpent', 'needle lampeater nineheads', 'venom shadow', 'common', 'skin', 'Strike forty foes who already carry your venom', 'Black all through, and very large',
      'At three drops his next blow goes where you were a moment ago. That uses up the drops, and they bite together', 'Clouded: a poisoned foe strikes a little beside you', 'He strikes at the wrong place, but he strikes at once', 'It used to eat deer. The deer have been rubbed out.'],
    ['hillgirdle', '纏山蟒', 'Hill-Girdle', 'castskin swallower flood', 'coil', 'common', 'skin', 'Hold two foes at once, twenty times', 'Moss on its back, small trees on the moss',
      'Posts and walls hold for you: wind a foe and a post together, and he stays there while you go on. Three at a time', 'Moored: your loops hold twice as long beside a post', 'Whoever cuts one binding cuts all of them', 'There is a path on it. People have complained that it moves.'],
    ['horned', '虯', 'Horned Snake', 'flood castskin', 'water', 'rare', 'parts', 'Ten times, leap out of water, wind a foe and take him back in', 'Two small horns, still in velvet',
      'Leap from pool to pool, as far as you can see one, and take whoever you hold along', 'Brow: a sprint ends in a push with the head', 'Without a pool in sight it cannot dodge far', 'The horns itch. It has rubbed them on every bridge.'],
    ['marsh', '相柳', 'Marsh-Maker', 'nineheads swallower', 'venom water', 'rare', 'skin', 'Fell fifteen foes who stand in your spit', 'Wet, green and never quite still',
      'Where a poisoned foe falls the ground turns to marsh. It gives a drop to whoever stands in it, and slows him', 'Seep: your spit stays twice as long', 'It heals nothing while it stands on dry ground', 'They filled the place in three times, and it sank three times.'],
    ['moonless', '月黑蝮', 'Moonless Viper', 'needle lampeater', 'shadow venom', 'great', 'skin', 'Clear five camps without resting and without being seen once', 'You see only where it is not',
      'After each foe felled unseen you may appear behind the next one at once, up to 12 m away. Against a lone foe a dodge in the last moment does the same, once in ten seconds', 'New Moon: after a foe falls unseen your next step makes no sound', 'Seen, it does a third less until it has hidden again', 'Ten men sat round the fire. The fire is well.'],
  ],
  // Tier 15
  [
    ['longserpent', '長蛇', 'Long Serpent', 'hillgirdle horned marsh', 'coil water', 'common', 'skin', 'Wind thirty foes who tried to climb over your body', 'Bristles like a boar, and so long that its tail arrives later',
      'Your lying body is a wall. Whoever climbs over it is wound', 'Lie Of the Land: foes walk round your body, not over it', 'It needs a moment to turn', 'At night it sounds like the watchman. The watchman has stopped going out.'],
    ['ashline', '灰線蛇', 'Ash Line', 'blackserpent moonless', 'shadow venom', 'common', 'skin', 'Trip thirty foes who chase you across your own trail', 'The hatchling again, one shade paler',
      'Wherever your body has been in the last 10 s a line of ash stays. Pull, and it goes taut through every foe it crosses', 'Foreshadowing: your last dodge leaves a tripping line', 'Six metres, for good', 'Fifteen tiers, and the ferryman still says: mind the little snake.'],
    ['dusk', '瞑蛇', 'Shut-Eye', 'blackserpent moonless marsh', 'venom shadow', 'rare', 'skin', 'Beat the Last Lamplighter again with every lamp put out', 'Dark red, with lids that a snake should not have',
      'Guard shuts your eyes, and it is night: foes hardly see you, and venom ripens twice as fast', 'One Blink: a dodge in the last moment brings 2 s of night', 'With its eyes shut it sees only who moves', 'It is not asleep. It is trying something.'],
    ['hornless', '螭', 'Hornless Dragon', 'horned hillgirdle', 'water coil', 'great', 'parts', 'In one storm, throw back three bolts without leaving the water', 'Yellow and broad of head, without a horn: it has shed them',
      'Rain counts as water. You swim in it, as high as it falls', 'Rainmaker: your first jump in a fight brings rain for 12 s', 'Between rains, and under a roof, it is a snake again', 'Close, everybody says. Nobody says to what.'],
  ],
  // Tier 18
  [
    ['nameless', '無名蛇', 'Nameless Snake', 'longserpent ashline dusk hornless', 'coil venom shadow water', 'common', 'skin', 'Win one fight in each of six old skins', 'An ordinary snake. Whoever looks longer looks away',
      'Before each fight, choose the rule of any common or rare form you have been. It takes the place of a rule of its own', 'Any Snake: at a shrine, wear the trait of any form', 'Its own body adds nothing', 'The book has no page for it. It turned the page itself.'],
    ['moundcoiler', '繞丘蛇', 'Mound-Coiler', 'longserpent', 'coil', 'rare', 'skin', 'In one fight with a boss, answer five struggles with a squeeze, and finish it while you are wound round it', 'Four slow coils round a square hill, and all four are you',
      'The ground you fight on lies inside your coil. Each struggle makes it smaller, and whoever touches the edge is wound', 'Edge Of the Map: nobody runs away from you', 'You cannot leave either', 'Nobody shoots towards the west any more. It might be listening.'],
    ['torch', '燭陰', 'Torch-Shade', 'dusk ashline', 'venom shadow', 'legend', 'parts', 'Beat three bosses in a row without a herb', 'Red and vast, with a man\'s face and two upright eyes',
      'Shut your eyes and it is night. Open them, and every drop of venom on the field bites at once and feeds you', 'Daybreak: a foe who has just lost sight of you is blinded when you strike', 'No herbs, ever', 'It does not eat, drink or breathe. When it does breathe, that is the wind.'],
    ['dragon', '龍', 'Dragon', 'hornless', 'water coil', 'legend', 'own', 'In one storm, throw back five bolts from the gorge river, then leap its highest fall with a foe in your coils', 'Antlers, whiskers, never on the ground',
      'It flies and brings its own rain. Hold Strike to pass through everything in the way, then pull, and all of them are wound together', 'Clouds Follow: hold Jump to fall slowly', 'After each pass the scale at its throat lies open for 0.8 s', 'Everyone congratulates it. It still likes holding things.'],
  ],
];

export const SNAKE: Form[] = STAGES.flatMap((rows, i) => rows.map(([id, han, title, from, ways, grade, body, deed, look, rule, trait, price, line]): Form => {
  const cut = trait.indexOf(': ');
  return { id, starter: 'snake', stage: i + 1, han, title, from: from ? from.split(' ') : [], ways: ways.split(' ') as Way[], grade, deed, look, rule, trait: trait.slice(0, cut), traitRule: trait.slice(cut + 2), price, body, line };
}));
