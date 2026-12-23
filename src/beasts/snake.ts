import type { Form, Grade, Way } from './forms';

/**
 * The snake's forms. Four ways of fighting, and a form deepens the one it stands on. Its rule says only what is new.
 * docs/BEASTS.md, "The snake", says why. Small steps: a dragon is the ninth body, never the third.
 */

/** Metres from nose to tail at each stage. Length is a look, reach is a number: see BODY. */
export const LENGTH = [6, 10, 10.5, 11, 12, 13.5, 15, 16.5, 18];

/** What keeps a long snake playable. Metres. A coil lies on the enemy's body with his arms pinned: `coilRadius` plus half the thickness of the snake, so three coils of a python need 9.2 m. */
export const BODY = { bones: 64, headRadius: 0.35, mostDrawnInFight: 10, coilRadius: 0.24, mostDrawnIndoors: 6, mostThick: 0.6, camera: 6.4, cameraPerMetre: 0.2, cameraMost: 8.5, cameraIndoors: 5, doorsAtLeast: 2, boneStretchWhileHolding: 1.33 };

/** What holds for every form, beside its own rule. */
export const FORM_RULES = [
  { id: 'keeps', rule: 'A form has its own rule and the rule of the form it grew from. The rule before that is lost, but its trait stays. Only the weakness of the form you wear counts' },
  { id: 'counts', rule: 'Progress on a condition is kept when you die, rest or change form, and nothing lowers it. From the third body on, only enemies at most one tier below the gate count' },
  { id: 'later', rule: 'You can meet a condition at any time after its gate. At a shrine you can put on an old form and evolve again from there, several bodies in a row if you meet their conditions' },
  { id: 'lone', rule: 'Some rules need a fallen enemy. Against a single enemy or a boss, each quarter of his health counts as one fallen enemy' },
  { id: 'calm', rule: 'Forms and skills together can stop, turn or trick a boss once every 10 seconds' },
  { id: 'boss', rule: 'Every snake can put 1 coil round a boss, for 3 seconds at most. He struggles once in that time' },
];

/** What every form of a way does, in one sentence that only ever grows. */
export const WAYS: Record<Way, { title: string; says: string; grows: string }> = {
  venom: { title: 'Venom', says: 'Bite enemies and let the venom hurt them whenever they attack', grows: 'More actions trigger venom, and it spreads to other enemies' },
  coil: { title: 'Coil', says: 'Hold an enemy and grow stronger when he struggles', grows: 'You hold heavier enemies, and more of them' },
  shadow: { title: 'Shadow', says: 'Strike enemies who cannot see you, and coil round them at once', grows: 'You find more ways to vanish in a fight' },
  water: { title: 'Water', says: 'Fight in water, where your body is longer', grows: 'You make pools and rain, and strike from them' },
};

type Row = [id: string, han: string, title: string, from: string, ways: string, grade: Grade, body: Form['body'], deed: string, look: string, rule: string, trait: string, price: string, line: string];

const STAGES: Row[][] = [
  [['hatchling', '虺', 'Hatchling Snake', '', 'coil', 'common', 'skin', 'You begin as this', 'Thin and olive green, with a head a little too big',
    'You coil round an enemy and hold on while he struggles. Hold Strike to coil, up to 2 coils. Each bite adds 1 stack of venom, which hurts the enemy when he attacks', 'Quick Coil: your first coil takes 0.3 seconds instead of 0.45', 'You can hold only 2 coils', 'A snake too young to have a name. Old books say it needs five hundred years to become a flood dragon.']],
  // Tier 2
  [
    ['viper', '蝮', 'Pit Viper', 'hatchling', 'venom', 'common', 'skin', 'Kill 3 enemies with venom while you are more than 5 metres away', 'Short and thick, with an arrow-shaped head',
      'You strike out of your coiled guard and sink both fangs in. The bite adds 3 stacks of venom that trigger on the enemy\'s next move', 'First Fang: your first bite on each enemy always adds venom, even in a form that has none', 'You are 2 metres shorter than other snakes', 'It lies beside mountain paths and does not move for days. Woodcutters carry a cord to tie off the leg.'],
    ['python', '蟒', 'Python', 'hatchling', 'coil', 'common', 'skin', 'Squeeze an enemy 5 times while he struggles', 'Heavy and blunt, with a bronze net pattern',
      'You tighten your body whenever the enemy struggles. Each struggle adds 1 coil, up to 3, and costs him balance', 'Crushing Grip: an enemy who struggles in your coils loses 15 balance', 'Your dodge is a third shorter', 'The king of snakes in the oldest dictionaries. A grown one can hold a buffalo until it stops breathing.'],
    ['grass', '草蛇', 'Grass Snake', 'hatchling', 'shadow', 'common', 'skin', 'Defeat 1 enemy who never saw you', 'Green and brown, slim and quick',
      'You sink into the grass and vanish. Lie still in grass or shadow for half a second and enemies lose sight of you, even in a fight. Your next strike adds 1 coil by itself', 'Hidden in Grass: enemies more than 6 metres away need longer to notice you', 'Your bites carry no venom', 'The most common snake in the fields. Farmers let it live because it keeps the rats away.'],
  ],
  // Tier 3
  [
    ['fivepace', '五步蛇', 'Five-Step Viper', 'viper', 'venom', 'common', 'skin', 'Trigger 20 stacks of venom', 'Brown triangles like dead leaves and an upturned nose',
      'You bite an enemy\'s ankle and let him walk. Every 5 steps he takes trigger 1 stack of his venom', 'Heavy Legs: poisoned enemies walk slower', 'Enemies who stand still take little damage from your venom', 'People in the southern hills say that whoever is bitten falls before the fifth step.'],
    ['bamboo', '竹葉青', 'Green Bamboo Viper', 'viper grass', 'venom shadow', 'rare', 'skin', 'Strike 5 enemies from a bamboo or a post before they see you', 'Leaf green, with a red tail',
      'You drop from the bamboo, bite, and spring back up. From any stem or post your strike reaches 2 metres further and adds 2 stacks of venom that trigger on the enemy\'s next move. Enemies killed this way make no sound', 'Spring Back: after a strike from above you can leap back up', 'Your bites are weak on open ground', 'It has the colour of a bamboo leaf and hangs without moving among the stems. Tea pickers in the south beat the bushes with a stick before they reach in.'],
    ['blackpython', '玄鐵蟒', 'Black Iron Python', 'python', 'coil', 'common', 'skin', 'Hold enemies in your coils for 60 seconds in total', 'Broad and black, with scales like forged iron',
      'You lock 3 coils round an enemy and drag him across the field. With 3 coils on him he cannot struggle. You can drag him for up to 6 seconds at half your speed. Anyone he is dragged into loses balance', 'Iron Weight: an enemy you throw knocks down whoever he hits', 'You sprint slowly', 'It feeds on ore in the mountains of the north, and its scales turn a blade. A smith who finds a shed skin can hammer it into armour.'],
    ['whitepython', '白玉蟒', 'White Jade Python', 'python', 'coil', 'rare', 'skin', 'Swing the enemy you hold into another enemy\'s blow and then squeeze, 5 times', 'White as jade, with dark eyes and a faint gold net',
      'You take the blows of other enemies on your scales while you hold one of them. Up to 3 blows are stored. Your next squeeze releases them at everyone near and heals you a little', 'Jade Calm: in each fight, the first heavy blow you take while holding does not throw you off', 'Enemies see you from much further away', 'A white python is said to guard a mountain\'s spirit veins. Hunters who wound one find no game for three years.'],
    ['watersnake', '碧水蛇', 'Azure Water Snake', 'python grass', 'water', 'common', 'skin', 'Strike 10 enemies while you touch water', 'Blue-grey and smooth, with a yellow belly',
      'You spit a stream of water that leaves a pool on the ground. While you touch water you are 2 metres longer and can hold 1 more coil', 'Water Born: water never slows you', 'On dry ground you hold 1 coil fewer', 'It lives where a river is deepest. A ferryman on the Xiang once caught one with his anchor, and his boat was dragged upstream for half a day.'],
    ['shadowsnake', '影蛇', 'Shadow Snake', 'grass', 'shadow', 'common', 'skin', 'Strike 10 enemies from behind', 'Long and grey, with a tail as black as ink',
      'You slide into an enemy\'s shadow and follow his steps. Within 2 metres behind him nobody sees you until you strike', 'Thin Shadow: the first arrow shot at you in each fight misses', 'You have a fifth less health', 'It is said to live in the shadows of men and to feed on their warmth. A general of Liang carried one for a whole winter and blamed the cold on his old wounds.'],
  ],
  // Tier 5
  [
    ['yongzhou', '銀環蛇', 'Silver-Banded Snake', 'fivepace bamboo', 'venom', 'common', 'skin', 'Block or deflect 15 blows from poisoned enemies', 'Black, with silver-white bands',
      'You let venom seep out between your scales. Anyone who hits you, is held by you or crosses your trail gets 1 stack of venom', 'Silver Bands: deflecting a blow adds 1 stack of venom', 'Herbs heal you a third less', 'Grass dies where it has crawled. In Yongzhou families once caught it to pay their taxes, and many died doing so.'],
    ['barrel', '千斤蟒', 'Thousand-Pound Python', 'blackpython whitepython', 'coil', 'common', 'skin', 'Squeeze 15 enemies with 3 coils round them', 'As thick as a barrel, with a blunt head',
      'You hold one enemy in your coils and keep biting. You can bite him or any other enemy within reach', 'Crushing Bite: every squeeze also bites', 'You cannot dodge while you hold an enemy', 'When it crosses a road it leaves a ditch. After rain the ditch fills and becomes a stream.'],
    ['bowshadow', '幻影蛇', 'Phantom Snake', 'shadowsnake bamboo', 'shadow', 'common', 'skin', 'Bite back within 2 seconds of a dodge, 15 times', 'Flat and dark, curved like a bow',
      'You slip aside and leave a phantom of yourself behind. Press Guard to make it. An enemy who strikes it loses sight of you', 'First Phantom: the first blow aimed at you in each fight hits a phantom', 'You cannot block', 'A guest once saw a snake in his wine and fell ill with fear. It was only the shadow of a bow on the wall, but people have looked twice into their cups since then.'],
    ['hooktail', '鉤蛇', 'Iron Hook Snake', 'blackpython watersnake', 'coil water', 'common', 'parts', 'Throw 5 enemies into water or off an edge', 'A tail that ends in two iron-grey hooks',
      'You lash out your tail and hook an enemy up to 7 metres away. The hook replaces your tail sweep. Light enemies are pulled into your first coil. Against heavy enemies you pull yourself to them', 'Barbed Tail: enemies you release are dragged 3 metres', 'A hook that misses leaves you stuck for about 1 second', 'It waits in mountain rivers and pulls men and oxen off the bank with its forked tail.'],
    ['mistwinder', '騰蛇', 'Soaring Serpent', 'shadowsnake bamboo watersnake', 'shadow water', 'rare', 'parts', 'Swing between bamboos 3 times without touching the ground', 'Flat as a ribbon, floating just above the ground',
      'You leap up and leave a ring of mist hanging in the air. For 4 seconds you can coil round it, hang from it, strike down from it or swing off it', 'Cloud Rider: you can strike 5 times in the air instead of 3', 'After 3 rings you must wait 4 seconds', 'A serpent without wings that rides on clouds and mist. When the mist is gone it falls to the earth like any worm.'],
    ['blackli', '黑蜧', 'Black Rain Serpent', 'watersnake shadowsnake', 'water shadow', 'rare', 'skin', 'Defeat 8 enemies while you are in water, or drag them into it', 'Black as an eel, with pale eyes',
      'You strike and dark water spills from your scales. Every third strike leaves a pool. Enemies cannot see you while you lie in one', 'Undertow: enemies standing in water lose balance faster', 'Fire and lightning hurt you more', 'It sleeps in the deepest pools and can call the rain. In dry years villages used to send offerings down to it.'],
    ['assassin', '夜行蝮', 'Assassin Viper', 'fivepace bamboo shadowsnake', 'venom shadow', 'great', 'skin', 'In one fight, defeat 3 enemies before any of them attacks you', 'Matt black, with one red line along the back',
      'You dodge past an enemy and bite him from behind. The dodge makes him lose sight of you for a moment. A bite in the back adds 3 stacks of venom that trigger on his next move, and it kills common enemies who are below half health', 'Killing Intent: enemies you can kill with one bite are marked in red', 'You do a quarter less damage from the front', 'Its victims are found sitting upright, with two small marks on the neck. The killers of the old courts took their name from it.'],
    ['twoheads', '兩頭蛇', 'Two-Headed Snake', 'whitepython shadowsnake', 'coil shadow', 'great', 'parts', 'In one fight, deflect blows from 2 enemies within 3 seconds, 3 times', 'A head at each end, both raised',
      'You turn, and your tail becomes your head. Dodge without a direction to switch ends wherever your tail lies. When one head deflects a blow, the other bites', 'Second Head: after a deflect your tail strikes too', 'Both necks can be hit for full damage', 'It has a head at each end. People once believed that whoever saw one would die, so few would admit to it.'],
  ],
  // Tier 7
  [
    ['king', '過山峰', 'King Cobra', 'yongzhou assassin', 'venom', 'common', 'parts', 'Kill 25 enemies with venom', 'A wide hood, as tall as a man when it rises',
      'You rise and spread your hood over the fallen. When a poisoned enemy dies, his remaining venom jumps to the nearest enemy', 'Royal Hood: common enemies in front of you hesitate once in each fight', 'Your raised neck is easy to hit', 'It feeds on other snakes. When it crosses the mountains even tigers leave the path.'],
    ['oxbinder', '鐵索蟒', 'Iron Chain Python', 'barrel hooktail', 'coil', 'common', 'skin', 'Hold heavy enemies for 90 seconds in total', 'Ridges of muscle like the links of a chain',
      'You throw your coils round a heavy enemy like an iron chain. You can hold heavy enemies, and their heavy blows add 1 coil. Their next blow comes later', 'Unbroken Chain: heavy enemies break only 1 coil at a time', 'Wide sweeping blows hit you for full damage', 'It is strong enough to hold a war boat against the current. Old river forts are said to have kept one in place of a chain.'],
    ['nightsnake', '子夜蛇', 'Midnight Snake', 'bowshadow mistwinder blackli assassin', 'shadow', 'common', 'skin', 'Strike 30 enemies who have lost sight of you', 'Blue-black, without any shine',
      'You wait in the dark and gather your strength. Each second unseen adds 1 coil or 1 stack of venom to your next strike, up to 3. This also works on bosses', 'Night Hunter: enemies notice you later between dusk and dawn', 'Lamplight reveals you', 'It leaves its hole at the third watch and is back before the first cock crows. Night watchmen walk in pairs because of it.'],
    ['river', '水虺', 'River Serpent', 'blackli hooktail mistwinder', 'water', 'rare', 'skin', 'Defeat a whole band without leaving the water, 3 times', 'Grey-green, with a wet mane and two bumps on the brow',
      'You let a blow wash you aside and coil round the attacker. While you are wet this happens by itself, once every 10 seconds, and you take no damage', 'River Guard: after you touch water, 1 blow does no damage', 'On dry ground you are 2 metres shorter', 'After five hundred years in the water a snake begins to grow a mane. The next flood may carry it to the sea.'],
    ['house', '護宅蛇', 'House Guardian Snake', 'yongzhou twoheads', 'coil venom', 'common', 'skin', 'Block 10 arrows with your coiled guard', 'Plain brown and well fed',
      'You lie down in a ring, and after a moment the ring moves with you for 8 seconds. It stops missiles, and enemies who step inside get 1 coil', 'Guarded Door: your coiled guard stops missiles for allies behind you', 'Your bites do 15% less damage outside the ring', 'It lives under the threshold and keeps thieves and spirits out. A family that kills it loses its fortune.'],
    ['feet', '四足蟒', 'Four-Legged Python', 'barrel twoheads', 'coil', 'rare', 'parts', 'Throw 5 different kinds of enemy against a wall or a post', 'A great python with four short, clawed legs',
      'You seize an enemy and run straight up a wall with him. Let go at the top, and the fall hurts him more than a squeeze', 'Clawed Kick: your combo has a fourth strike, a kick, and you can dodge out of it', 'Each of your coils takes 0.8 seconds to close', 'A snake that grows legs is close to becoming a flood dragon. When its clawed tracks appear on a river bank, the villages upstream begin to raise their dykes.'],
    ['sleeve', '赤線蛇', 'Red Thread Snake', 'bowshadow assassin', 'shadow', 'great', 'skin', 'Defeat 3 bands in a row without any enemy seeing another fall', 'Thin as a cord, ash grey with a red thread',
      'You dart into an enemy\'s sleeve and hide there for 2 seconds. Dodge into him to do it. You can come out behind anyone he passes', 'Through the Sleeve: dodging through an enemy leaves you behind him', 'While you hide, blows that hit him hit you too', 'Assassins raise it on their own blood and carry it in the sleeve. It is thin enough to pass through the eye of a coin.'],
  ],
  // Tier 9
  [
    ['needle', '銀針蛇', 'Silver Needle Snake', 'king nightsnake sleeve', 'shadow venom', 'common', 'skin', 'Open 25 fights with a strike from hiding or from your coiled guard', 'Straight and thin, with a silver back',
      'You shoot forward and pierce one enemy after another. A strike from hiding or from your coiled guard passes through up to 3 enemies and poisons each of them. A lone enemy is hit twice', 'Piercing Fang: a strike from hiding also hits the enemy behind your target', 'Afterwards every enemy can see you', 'Its bite is as fine as a needle prick. Physicians have mistaken it for the work of a hidden weapon.'],
    ['castskin', '千蛻蟒', 'Thousand-Skin Python', 'oxbinder river house feet', 'coil water', 'common', 'skin', 'Throw 25 enemies you hold into other enemies', 'Torn old skins hanging from its body',
      'You slip out of your skin, and the skin keeps its grip on the enemy for 4 seconds. Let go of him to do it. When you squeeze, the skin squeezes too, however far away you are. If you squeeze the same enemy, both count', 'Empty Skin: the first heavy blow that hits you in each fight hits an empty skin', 'You take more damage until the skin is gone', 'It sheds with every full moon and hangs the old skins in the trees round its den. Medicine sellers pay in silver for a single piece.'],
    ['lampeater', '吞燈蛇', 'Lamp-Devouring Serpent', 'nightsnake sleeve', 'shadow', 'rare', 'skin', 'Put out 12 lamps, and defeat an enemy in the dark each time', 'A faint glow that moves down its throat',
      'You swallow the light round a dying enemy. For 3 seconds everyone within 7 metres of him stands in the dark and cannot see you', 'Snuffed Flame: your leap puts out small flames', 'You glow for a while after you eat a lamp', 'It came from the tombs of old kings, where it drank the oil of the eternal lamps. When it reaches a town, the lanterns go out one street after another.'],
    ['swallower', '巴蛇', 'Elephant-Devouring Python', 'oxbinder feet', 'coil water', 'rare', 'parts', 'Kill 5 enemies as large as a seal bearer while you hold them', 'A jaw like a gate and a belly that bulges',
      'You open your jaws and swallow a kneeling enemy whole. Your Last Stroke swallows a common enemy for up to 12 seconds. You can spit him at the others', 'Devoured Life: a Last Stroke restores 8% of your health', 'While your belly is full you are a quarter slower and cannot jump', 'The old books say it swallows an elephant and spits out the bones after three years. Those bones cure a sick heart.'],
    ['flood', '蛟', 'Flood Dragon', 'river', 'water coil', 'rare', 'parts', 'Swim the gorge river from end to end, under every bridge, without leaving the water', 'Four short legs, a white throat and a mane of water',
      'You raise an arm of water out of a pool and wrap it round an enemy. It reaches 4 metres further than your body and holds him for you', 'High Water: your pools are twice as wide', 'On dry ground you are 3 metres shorter', 'A snake that has cultivated for five hundred years. When it swims to the sea it brings floods, so villages hang a sword under their bridges.'],
    ['nineheads', '九頭蛇', 'Nine-Headed Serpent', 'king house', 'venom coil', 'great', 'own', 'Defeat 3 poisoned enemies within 3 seconds', 'Nine necks rising from one body',
      'You strike with several heads at once. One bite hits 3 enemies, and one hold takes 4, with 1 coil each. Venom jumps between all of them', 'Many Heads: every third bite strikes twice', 'You can never hold more than 1 coil on any enemy', 'It comes and goes like the wind and swallows men to feed its heart. The songs of the south warn travellers of it.'],
  ],
  // Tier 12
  [
    ['blackserpent', '玄蛇', 'Mystic Black Serpent', 'needle lampeater nineheads', 'venom shadow', 'common', 'skin', 'Strike 40 poisoned enemies', 'Huge, and black from head to tail',
      'You cloud an enemy\'s eyes with venom. At 3 stacks his next blow goes to the place where you stood a moment ago. Then all 3 stacks trigger together', 'Clouded Eyes: poisoned enemies strike slightly beside you', 'The clouded enemy attacks at once', 'It lives beyond the southern wilds and feeds on great deer. Those who breathe near it see two moons.'],
    ['hillgirdle', '纏山蟒', 'Mountain-Coiling Python', 'castskin swallower flood', 'coil', 'common', 'skin', 'Hold 2 enemies at once, 20 times', 'Moss and small trees growing on its back',
      'You bind an enemy to a post or a wall and leave him there. You can bind up to 3 enemies while you fight the others', 'Anchored Coils: your coils hold twice as long beside a post', 'If one binding is cut, all of them break', 'It has slept round the mountain for so long that temples stand on it. When it turns over, people speak of an earthquake.'],
    ['horned', '虯', 'Horned Flood Dragon', 'flood castskin', 'water', 'rare', 'parts', 'Leap out of the water, seize an enemy and drag him back in, 10 times', 'Two short horns, still covered in velvet',
      'You leap from one pool to another, as far as you can see. An enemy you hold comes with you', 'Horn Charge: your sprint ends with a blow of the horns', 'Without a pool in sight your dodge is short', 'Its first horns come after a thousand years. Fishermen find them on the bank, worth more than a boat.'],
    ['marsh', '毒澤蛇', 'Poison Marsh Serpent', 'nineheads swallower', 'venom water', 'rare', 'skin', 'Defeat 15 enemies who stand in your pools', 'Wet and green, dripping with mud',
      'You turn the ground under a dying enemy into a poison marsh. This works when a poisoned enemy dies. The marsh slows everyone in it and adds 1 stack of venom', 'Lasting Mire: your pools stay twice as long', 'You cannot heal in any way on dry ground', 'It carries the blood of Xiangliu. Where that serpent died the soil was filled in three times, and three times it sank.'],
    ['moonless', '無月蝮', 'Moonless Viper', 'needle lampeater', 'shadow venom', 'great', 'skin', 'Clear 5 camps without resting and without being seen', 'So black that only its outline shows',
      'You kill one enemy and step out of the shadows behind the next. After an unseen kill you can appear behind another enemy within 12 metres. Against a lone enemy a last-moment dodge does the same, once every 10 seconds', 'New Moon Step: after an unseen kill your next step makes no sound', 'Once enemies see you, you do a third less damage until you hide again', 'It hunts on the last night of the month, when the moon is gone. The Third Army once lost a whole camp to it, and every sword was still in its sheath.'],
  ],
  // Tier 15
  [
    ['longserpent', '長蛇', 'Thousand-Foot Serpent', 'hillgirdle horned marsh', 'coil water', 'common', 'skin', 'Coil round 30 enemies who try to climb over your body', 'Bristles like a boar and a body without end',
      'You lay your body across the field like a wall. Enemies who climb over it get 1 coil', 'Serpent Wall: enemies walk round your body', 'You need a moment to turn round', 'It has bristles like a boar and a voice like a watchman\'s clapper. Travellers have mistaken it for a city wall.'],
    ['ashline', '灰線蛇', 'Ashen Serpent', 'blackserpent moonless', 'shadow venom', 'common', 'skin', 'Trip 30 enemies who chase you across your own trail', 'As small as a hatchling, and pale as ash',
      'You leave a line of ash wherever you crawl, and pull it tight. The line lasts 10 seconds and cuts every enemy it crosses', 'Tripping Line: your last dodge leaves a line that trips enemies', 'You are only 6 metres long', 'After a thousand years some serpents grow small again and draw all their strength inward. One no longer than a boat is said to have cut a river fort in two.'],
    ['dusk', '赤瞳蛇', 'Crimson Eye Serpent', 'blackserpent moonless marsh', 'venom shadow', 'rare', 'skin', 'Defeat the Last Lamplighter again with every lamp put out', 'Dark red, with heavy lids over its eyes',
      'You shut your eyes, and night falls. Hold Guard to do it. Enemies hardly see you, and each attack by a poisoned enemy triggers twice as much venom', 'Moment of Night: a last-moment dodge brings 2 seconds of night', 'While your eyes are shut you see only enemies who move', 'The blood of the Torch Dragon has woken in it. When it sleeps, the sun rises late over its valley.'],
    ['hornless', '螭', 'Hornless Dragon', 'horned hillgirdle', 'water coil', 'great', 'parts', 'In one storm, deflect 3 lightning bolts without leaving the water', 'Yellow, with a broad head and no horns',
      'You swim upward through the falling rain. Rain counts as water, so you can swim as high as it falls', 'Rain Caller: your first jump in each fight brings 12 seconds of rain', 'Without rain, or under a roof, you cannot fly', 'Its image is carved on temple steps and the handles of seals. The old dictionaries call it a yellow dragon without horns. It hides in rain clouds until its last tribulation.'],
  ],
  // Tier 18
  [
    ['nameless', '百變蛇', 'Hundred-Form Serpent', 'longserpent ashline dusk hornless', 'coil venom shadow water', 'common', 'skin', 'Win 1 fight in each of 6 old skins', 'A plain snake whose colour changes when you look away',
      'You take on the strength of an old skin before the fight begins. Choose the rule of any common or rare form you have been. It replaces one of your two rules', 'Any Skin: at a shrine you can choose the trait of any form', 'Its own body adds no strength', 'It has worn a hundred skins and can put on any of them again. Beast tamers list it under a hundred different names and have never caught one.'],
    ['moundcoiler', '盤地蟒', 'Earth-Coiling Python', 'longserpent', 'coil', 'rare', 'skin', 'In one boss fight, squeeze during 5 struggles and land the last blow while you hold the boss', 'A ring of coils as high as a city wall',
      'You close your body round the whole field. Each time an enemy struggles, the ring grows smaller. Whoever touches the edge gets 1 coil', 'No Escape: enemies cannot flee from you', 'You cannot leave the ring either', 'Four of these serpents guard the square hill of the Yellow Emperor. No archer dares to shoot towards the west.'],
    ['torch', '燭龍', 'Torch Dragon', 'dusk ashline', 'venom shadow', 'legend', 'parts', 'Defeat 3 bosses in a row without using herbs', 'Vast and red, with a man\'s face and upright eyes',
      'You shut your eyes to bring the night and open them to bring the day. Night hides you. When day breaks, all venom on the field triggers at once and heals you', 'Blinding Dawn: enemies who have just lost sight of you are blinded when you strike', 'You can never use herbs', 'When it opens its eyes it is day, and when it shuts them it is night. Its breath is the wind of summer and winter.'],
    ['dragon', '真龍', 'True Dragon', 'hornless', 'water coil', 'legend', 'own', 'In one storm, deflect 5 lightning bolts from the gorge river, then leap its highest fall while holding an enemy', 'Antlers, whiskers and golden scales, always in the air',
      'You fly through the enemy ranks in a storm of your own making. Hold Strike to pass through everyone in your way, then pull to coil round all of them at once', 'Riding the Clouds: hold Jump to fall slowly', 'After each pass the reverse scale on your throat is exposed for about 1 second', 'A thousand years after the flood dragon comes the true dragon. It rules rain and rivers, and nobody who touches its reverse scale lives.'],
  ],
];

export const SNAKE: Form[] = STAGES.flatMap((rows, i) => rows.map(([id, han, title, from, ways, grade, body, deed, look, rule, trait, price, line]): Form => {
  const cut = trait.indexOf(': ');
  return { id, starter: 'snake', stage: i + 1, han, title, from: from ? from.split(' ') : [], ways: ways.split(' ') as Way[], grade, deed, look, rule, trait: trait.slice(0, cut), traitRule: trait.slice(cut + 2), price, body, line };
}));
