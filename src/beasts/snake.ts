import type { Form, Grade, Way } from './forms';

/**
 * The snake's forms. Four ways of fighting, and a form deepens the one it stands on. Its rule says only what is new.
 * docs/BEASTS.md, "The snake", says why. Small steps: a dragon is the ninth body, never the third.
 */

/** Metres from nose to tail at each stage. Length is a look, reach is a number: see BODY. */
export const LENGTH = [0.5, 3.6, 4, 5, 8, 10, 13, 16, 20];
/** Metres at the levels 1 to 10 of tier 1. The shedding of the first run is at level 6. */
export const YOUNG = [0.5, 0.7, 0.9, 1.2, 1.5, 2.2, 2.5, 2.8, 3.1, 3.4];

/** What keeps a long snake playable. Metres. A coil lies on the enemy's body with his arms pinned: `coilRadius` plus half the thickness of the snake, so three coils of a python need 9.2 m. */
export const BODY = { bones: 64, headRadius: 0.35, mostDrawnInFight: 11, coilRadius: 0.24, mostDrawnIndoors: 6, mostThick: 1.05, camera: 6.4, cameraPerMetre: 0.2, cameraMost: 8.5, cameraIndoors: 5, doorsAtLeast: 2, boneStretchWhileHolding: 1.33 };

/** What holds for every form, beside its own rule. */
export const FORM_RULES = [
  { id: 'keeps', rule: 'A form has its own rule, the rule of the form before it and the trait of the form before that. Only its own weakness counts' },
  { id: 'counts', rule: 'Progress on conditions is never lost. From the third body on, only enemies up to 1 tier below the gate count' },
  { id: 'later', rule: 'You can meet a condition any time after its gate. At a shrine you can evolve again from any old form' },
  { id: 'lone', rule: 'Rules that need a dead enemy: against a lone enemy or boss, each 25% of his health counts as 1' },
  { id: 'calm', rule: 'Bosses: Interrupt, Redirect, Stun and Decoy from forms and skills work once every 10 s' },
  { id: 'boss', rule: 'You can wrap around a boss 1 time (0.75x damage per second), for 3 s. He struggles once in that time' },
];

/** What every form of a way does, in one sentence that only ever grows. */
export const WAYS: Record<Way, { title: string; says: string; grows: string }> = {
  venom: { title: 'Venom', says: 'Apply Venom, which deals damage each time the enemy attacks', grows: 'More actions set off Venom, and it spreads' },
  coil: { title: 'Grip', says: 'Wrap around an enemy and Squeeze him with one long press. In most forms each struggle wraps you around him 1 more time', grows: 'You hold heavier enemies, and up to 4 at once' },
  shadow: { title: 'Shadow', says: 'Strike while Unseen to wrap around an enemy or apply Venom at once', grows: 'More ways to become Unseen in a fight' },
  water: { title: 'Water', says: 'While you touch water, gain 30% length and wrap around enemies 1 more time', grows: 'You make pools and rain yourself' },
};

type Row = [id: string, han: string, title: string, from: string, ways: string, grade: Grade, body: Form['body'], deed: string, look: string, rule: string, trait: string, price: string, line: string];

const STAGES: Row[][] = [
  [['hatchling', '虺', 'Hatchling Snake', '', 'coil', 'common', 'skin', 'You begin as this', 'Thin and olive green, with a head a little too big',
    'Keep Strike pressed to wrap around an enemy within 3.5 m. 1 time: 0.75x damage per second, 2 times: 1.2x. Your bite applies 1 Venom', 'Quick Grip: you wrap around an enemy in 0.3 s instead of 0.45 s', 'You can wrap around an enemy only 2 times', 'A snake too young to have a name. Old books say it needs five hundred years to become a flood dragon.']],
  // Tier 2
  [
    ['viper', '蝮', 'Pit Viper', 'hatchling', 'venom', 'common', 'skin', 'Kill 3 enemies with Venom from more than 5 m away', 'Short and thick, with an arrow-shaped head',
      'Bite out of your coiled guard to apply 3 Venom. The stacks go off at the target\'s next move', 'First Fang: your first bite on each enemy applies 1 Venom in every form', 'You are 30% shorter', 'It lies beside mountain paths and does not move for days. Woodcutters carry a cord to tie off the leg.'],
    ['python', '蟒', 'Python', 'hatchling', 'coil', 'common', 'skin', 'Squeeze 3 enemies to death', 'Heavy and blunt, with a bronze net pattern',
      'Each struggle wraps you around the enemy 1 more time, up to 3 times (2.2x damage per second). The third time shakes all enemies within 3 m', 'Crushing Grip: your Squeeze deals 1.5x damage to enemies below 30% health', 'Your dodge is 33% shorter', 'The king of snakes in the oldest dictionaries. A grown one can hold a buffalo until it stops breathing.'],
    ['grass', '草蛇', 'Grass Snake', 'hatchling', 'shadow', 'common', 'skin', 'Defeat 1 enemy who never saw you', 'Green and brown, slim and quick',
      'Lie still for 0.5 s in grass or shadow to become Unseen, even in a fight. Your strike then wraps around the enemy 1 time (0.75x damage per second)', 'Hidden in Grass: enemies more than 6 m away need 50% longer to notice you', 'Your bites apply no Venom', 'The most common snake in the fields. Farmers let it live because it keeps the rats away.'],
  ],
  // Tier 3
  [
    ['fivepace', '五步蛇', 'Five-Step Viper', 'viper', 'venom', 'common', 'skin', 'Trigger 20 stacks of Venom', 'Brown triangles like dead leaves and an upturned nose',
      'Enemies also trigger 1 Venom with every 5 steps they walk', 'Heavy Legs: enemies with Venom walk 20% slower', 'Your Venom deals 50% damage to enemies who stand still', 'People in the southern hills say that whoever is bitten falls before the fifth step.'],
    ['bamboo', '竹葉青', 'Green Bamboo Viper', 'viper grass', 'venom shadow', 'rare', 'skin', 'Strike 5 enemies from a bamboo or post before they see you', 'Leaf green, with a red tail',
      'Strike from a bamboo or post with 2 m more reach, apply 2 Venom, then Leap back up. Kills with this strike make no sound', 'Spring Back: after a strike from above, you can Leap back up once', 'Your bites deal 25% less damage on open ground', 'It has the colour of a bamboo leaf and hangs without moving among the stems. Tea pickers in the south beat the bushes with a stick before they reach in.'],
    ['blackpython', '玄鐵蟒', 'Black Iron Python', 'python', 'coil', 'common', 'skin', 'Stay wrapped around enemies for 30 s in total', 'Broad and black, with scales like forged iron',
      'Move at 4 m/s with the enemy you hold and run him into the others. He takes 50% damage from your Squeeze while you move', 'Iron Weight: an enemy you throw causes Knockdown on whoever he hits', 'You sprint 20% slower', 'It feeds on ore in the mountains of the north, and its scales turn a blade. A smith who finds a shed skin can hammer it into armour.'],
    ['whitepython', '白玉蟒', 'White Jade Python', 'python', 'coil', 'rare', 'skin', 'Let enemies hit the one you hold 5 times', 'White as jade, with dark eyes and a faint gold net',
      'Once per hold, catch an attack without taking damage and heal 2%. Your next Squeeze gives it back to all enemies within 3.5 m', 'Jade Calm: once per fight, a heavy attack does not break your grip', 'Enemies see you from 50% farther away', 'A white python is said to guard a mountain\'s spirit veins. Hunters who wound one find no game for three years.'],
    ['watersnake', '碧水蛇', 'Azure Water Snake', 'python grass', 'water', 'common', 'skin', 'Strike 10 enemies while you touch water', 'Blue-grey and smooth, with a yellow belly',
      'Spit a pool of water, 3 m wide. While you touch water, gain 30% length and wrap around enemies 1 more time', 'Water Born: water never slows you', 'On dry ground you wrap around enemies 1 time fewer', 'It lives where a river is deepest. A ferryman on the Xiang once caught one with his anchor, and his boat was dragged upstream for half a day.'],
    ['shadowsnake', '影蛇', 'Shadow Snake', 'grass', 'shadow', 'common', 'skin', 'Strike 10 enemies from behind', 'Long and grey, with a tail as black as ink',
      'When an enemy dies, the others lose sight of you for 2.5 s. Each pulse of your Squeeze applies 1 Venom', 'Thin Shadow: the first arrow in each fight misses you', 'You can wrap around an enemy only 2 times', 'It is said to live in the shadows of men and to feed on their warmth. A general of Liang carried one for a whole winter and blamed the cold on his old wounds.'],
  ],
  // Tier 5
  [
    ['yongzhou', '銀環蛇', 'Silver-Banded Snake', 'fivepace bamboo', 'venom', 'common', 'skin', 'Block or deflect 15 attacks from enemies with Venom', 'Black, with silver-white bands',
      'Apply 1 Venom to any enemy who hits you, whom you wrap around or who crosses your trail', 'Silver Bands: each deflect applies 1 Venom', 'Herbs heal you 33% less', 'Grass dies where it has crawled. In Yongzhou families once caught it to pay their taxes, and many died doing so.'],
    ['barrel', '千斤蟒', 'Thousand-Pound Python', 'blackpython whitepython', 'coil', 'common', 'skin', 'Squeeze 15 enemies to death while wrapped around them 3 times', 'As thick as a barrel, with a blunt head',
      'While you Squeeze an enemy, you also bite the nearest other enemy once per second', 'Crushing Bite: while you Squeeze, you also bite the enemy you hold every 2 s', 'You cannot dodge while you hold an enemy', 'When it crosses a road it leaves a ditch. After rain the ditch fills and becomes a stream.'],
    ['bowshadow', '幻影蛇', 'Phantom Snake', 'shadowsnake bamboo', 'shadow', 'common', 'skin', 'Bite back within 2 s of a dodge, 15 times', 'Flat and dark, curved like a bow',
      'Press Guard to leave a Decoy and become Unseen for 1.5 s. The Decoy lasts 3 s or 1 hit', 'First Phantom: the first attack in each fight hits a Decoy instead of you', 'You cannot block', 'A guest once saw a snake in his wine and fell ill with fear. It was only the shadow of a bow on the wall, but people have looked twice into their cups since then.'],
    ['bladeeater', '噬刃蟒', 'Blade-Devouring Python', 'blackpython', 'coil', 'common', 'parts', 'Hit 3 enemies with one Iron Tail Drop, 5 times', 'Blue-black, iron dust like fur on its scales, and sabres stuck in its back',
      'Take a weapon or kill an enemy to gain 1 Blade, up to 6. Hundred Blades Return throws them all', 'Lodestone Scales: arrows that hit you deal no damage and become Blades, up to 2 per fight', 'Without enemies who carry weapons you gain only 1 Blade every 5 s', 'The ore it has eaten has turned to lodestone. When it passes a camp at night, the knives leave their sheaths.'],
    ['mistwinder', '騰蛇', 'Soaring Serpent', 'shadowsnake bamboo watersnake', 'shadow water', 'rare', 'parts', 'Swing between bamboos 3 times without touching the ground', 'Flat as a ribbon, floating just above the ground',
      'Jump to leave a ring of mist in the air for 4 s. Wrap around it to hang, then strike down or Leap 8 m. Up to 3 rings', 'Cloud Rider: you can strike 5 times in the air instead of 3', 'After 3 rings, wait 4 s for the next', 'A serpent without wings that rides on clouds and mist. When the mist is gone it falls to the earth like any worm.'],
    ['blackli', '黑蜧', 'Black Rain Serpent', 'watersnake shadowsnake', 'water shadow', 'common', 'skin', 'Defeat 8 enemies while you are in water, or by dragging them in', 'Black as an eel, with pale eyes',
      'Every third strike leaves a pool, 3 m wide, for 6 s. You are Unseen while you lie in a pool', 'Undertow: enemies in water take 25% more balance damage', 'You take 25% more damage from fire and lightning', 'It sleeps in the deepest pools and can call the rain. In dry years villages used to send offerings down to it.'],
    ['assassin', '夜行蝮', 'Assassin Viper', 'fivepace bamboo shadowsnake', 'venom shadow', 'great', 'skin', 'In one fight, defeat 3 enemies before any of them attacks you', 'Matt black, with one red line along the back',
      'Dodge past an enemy to become Unseen for 1 s. A bite in the back applies 3 Venom and kills common enemies below 50% health', 'Killing Intent: enemies you can kill with 1 bite are marked in red', 'You deal 25% less damage from the front', 'Its victims are found sitting upright, with two small marks on the neck. The killers of the old courts took their name from it.'],
    ['twoheads', '兩頭蛇', 'Two-Headed Snake', 'whitepython shadowsnake', 'coil shadow', 'great', 'parts', 'In one fight, deflect 2 enemies within 3 s, 3 times', '2 necks and 2 heads in front, one white with gold eyes, one black with red eyes, and 1 tail',
      'Your second head bites enemies within 1.5 m of it by itself, also while you hold an enemy', 'Second Head: after each deflect it bites for 1x damage', 'Both heads take full damage', 'A white snake and a black one that have grown together. People once believed that whoever saw one would die, so few would admit to it.'],
  ],
  // Tier 7
  [
    ['king', '過山峰', 'King Cobra', 'yongzhou assassin', 'venom', 'common', 'parts', 'Kill 25 enemies with Venom', 'A wide hood, as tall as a man when it rises',
      'When an enemy with Venom dies, his remaining stacks move to the nearest enemy within 6 m', 'Royal Hood: common enemies in front of you take Fear for 1 s, once per fight', 'Your neck takes 25% more damage', 'It feeds on other snakes. When it crosses the mountains even tigers leave the path.'],
    ['molten', '熔鐵蟒', 'Molten Iron Python', 'barrel bladeeater', 'coil', 'common', 'skin', 'Kill 3 enemies with one Hundred Blades Return, 5 times', 'A black crust with glowing orange cracks, and a belly like an oven',
      'Wrap around heavy enemies as you do around light ones. They and enemies who stand on your trail take Burn', 'Furnace Blood: enemies who hit you from less than 3 m away take Burn', 'In water or rain your enemies take no Burn', 'So much iron lies in it that it began to glow. Snow melts where it sleeps, and smiths follow its trail to pick up what drips.'],
    ['nightsnake', '子夜蛇', 'Midnight Snake', 'bowshadow mistwinder blackli assassin', 'shadow', 'common', 'skin', 'Strike 30 enemies who have lost sight of you', 'Blue-black, without any shine',
      'For each second Unseen, your next strike applies 1 Venom or wraps around the enemy 1 more time, up to 3 times (2.2x damage per second). Also works on bosses', 'Night Hunter: enemies need 50% longer to notice you between dusk and dawn', 'You cannot be Unseen in lamplight', 'It leaves its hole at the third watch and is back before the first cock crows. Night watchmen walk in pairs because of it.'],
    ['river', '水虺', 'River Serpent', 'blackli mistwinder', 'water', 'rare', 'skin', 'Defeat a whole band without leaving the water, 3 times', 'Grey-green, with a wet mane and two bumps on the brow',
      'While you touch water, take no damage from 1 attack every 10 s and wrap around the attacker 1 time (0.75x damage per second)', 'River Guard: after you touch water, 1 attack deals no damage', 'On dry ground you are 30% shorter', 'After five hundred years in the water a snake begins to grow a mane. The next flood may carry it to the sea.'],
    ['house', '護宅蛇', 'House Guardian Snake', 'yongzhou twoheads', 'coil venom', 'common', 'skin', 'Block 10 arrows with your coiled guard', 'Plain brown and well fed',
      'Lie in a ring for 0.5 s. The ring moves with you for 8 s, stops missiles and wraps 1 time around enemies who enter (0.75x damage per second)', 'Guarded Door: your coiled guard also stops missiles for allies behind you', 'Your bites deal 15% less damage outside the ring', 'It lives under the threshold and keeps thieves and spirits out. A family that kills it loses its fortune.'],
    ['feet', '四足蟒', 'Four-Legged Python', 'barrel twoheads bladeeater', 'coil', 'rare', 'parts', 'Throw 5 different kinds of enemy against a wall or post', 'A great python with four short, clawed legs',
      'Run up walls while you hold an enemy, up to 8 m high. Let go to drop him: Knockdown', 'Clawed Kick: your combo gains a fourth strike, a kick for 1.2x damage', 'You need 0.8 s to wrap around an enemy instead of 0.45 s', 'A snake that grows legs is close to becoming a flood dragon. When its clawed tracks appear on a river bank, the villages upstream begin to raise their dykes.'],
    ['sleeve', '赤線蛇', 'Red Thread Snake', 'bowshadow assassin', 'shadow', 'great', 'skin', 'Defeat 3 bands in a row without any enemy seeing another fall', 'Thin as a cord, ash grey with a red thread',
      'Dodge into an enemy to hide in his sleeve, Unseen, for up to 2 s. Leave it behind any enemy he passes within 2 m', 'Through the Sleeve: when you dodge through an enemy, you end up behind him', 'While you hide, attacks that hit him also hit you', 'Assassins raise it on their own blood and carry it in the sleeve. It is thin enough to pass through the eye of a coin.'],
  ],
  // Tier 9
  [
    ['needle', '銀針蛇', 'Silver Needle Snake', 'king nightsnake sleeve', 'shadow venom', 'common', 'skin', 'Open 25 fights with a strike while Unseen or from your coiled guard', 'Straight and thin, with a silver back',
      'Strike while Unseen or from your coiled guard to pierce up to 3 enemies in a line and apply your Venom to each. A lone enemy is hit twice', 'Piercing Fang: strikes while Unseen also hit the enemy behind your target', 'After this strike you cannot be Unseen for 3 s', 'Its bite is as fine as a needle prick. Physicians have mistaken it for the work of a hidden weapon.'],
    ['castskin', '千蛻蟒', 'Thousand-Skin Python', 'molten river house feet', 'coil water', 'common', 'skin', 'Throw 25 enemies you hold into other enemies', 'Torn old skins hanging from its body',
      'Let go of an enemy to leave your skin wrapped around him. It goes on with your Squeeze for 4 s', 'Empty Skin: the first heavy attack in each fight deals no damage', 'You take 25% more damage until the skin is gone', 'It sheds with every full moon and hangs the old skins in the trees round its den. Medicine sellers pay in silver for a single piece.'],
    ['lampeater', '吞燈蛇', 'Lamp-Devouring Serpent', 'nightsnake sleeve', 'shadow', 'rare', 'skin', 'Put out 12 lamps and defeat an enemy in each dark place', 'A faint glow that moves down its throat',
      'When an enemy dies, darkness covers 7 m around him for 3 s. You are Unseen inside it', 'Snuffed Flame: your Leap puts out flames within 3 m', 'You cannot be Unseen for 5 s after eating a lamp', 'It came from the tombs of old kings, where it drank the oil of the eternal lamps. When it reaches a town, the lanterns go out one street after another.'],
    ['swallower', '吞山巴蛇', 'Mountain-Devouring Serpent', 'molten feet', 'coil water', 'rare', 'parts', 'Shatter 4 iron statues with one Iron Tail Drop, 5 times', 'Coal black with a blue-green head, and a bulge that travels down its body',
      'Swallow common enemies below 30% health while you hold them, up to 5. Heal 3% for each. Spit out their bones to empty your belly', 'Devoured Life: a Last Stroke heals you 8%', 'Each enemy in your belly makes you 10% slower', 'The old books say it swallows an elephant and gives back the bones after three years. Those bones cure a sick heart.'],
    ['flood', '蛟', 'Flood Dragon', 'river', 'water coil', 'rare', 'parts', 'Swim the gorge river from end to end without leaving the water', 'Four short legs, a white throat and a mane of water',
      'While you stand in a pool, you wrap around enemies from 4 m farther away, and an arm of water holds 1 more enemy for 4 s', 'High Water: your pools are 2x as wide', 'On dry ground you are 30% shorter', 'A snake that has cultivated for five hundred years. When it swims to the sea it brings floods, so villages hang a sword under their bridges.'],
    ['nineheads', '九頭蛇', 'Nine-Headed Serpent', 'king house', 'venom coil', 'great', 'own', 'Defeat 3 enemies with Venom within 3 s', 'Nine necks rising from one body',
      'Bite 3 enemies at once. Wrap around 4 enemies at once. Venom spreads between all enemies you hold', 'Many Heads: every third bite strikes 2x', 'You can wrap around each enemy only 1 time', 'It comes and goes like the wind and swallows men to feed its heart. The songs of the south warn travellers of it.'],
  ],
  // Tier 12
  [
    ['blackserpent', '玄蛇', 'Mystic Black Serpent', 'needle lampeater nineheads', 'venom shadow', 'common', 'skin', 'Strike 40 enemies who have Venom', 'Huge, and black from head to tail',
      'At 3 Venom, Redirect the enemy\'s next attack to where you stood 1 s ago. Then all 3 stacks go off at once', 'Clouded Eyes: enemies with Venom miss 10% of their attacks', 'The enemy at 3 Venom attacks at once', 'It lives beyond the southern wilds and feeds on great deer. Those who breathe near it see two moons.'],
    ['hillgirdle', '纏山蟒', 'Mountain-Coiling Python', 'castskin swallower flood', 'coil', 'common', 'skin', 'Hold 2 enemies at once, 20 times', 'Moss and small trees growing on its back',
      'Wrap around an enemy next to a post or wall to Root him there for 8 s without you. Up to 3 enemies at once', 'Anchored Grip: you stay wrapped around enemies 2x as long next to a post', 'If 1 enemy breaks free, all of them do', 'It has slept round the mountain for so long that temples stand on it. When it turns over, people speak of an earthquake.'],
    ['horned', '虯', 'Horned Flood Dragon', 'flood castskin', 'water', 'rare', 'parts', 'Leap out of water, seize an enemy and drag him back in, 10 times', 'Two short horns, still covered in velvet',
      'Leap from pool to pool, up to 25 m. An enemy you hold comes with you', 'Horn Charge: your sprint ends in a horn strike for 1.8x damage', 'Without a pool in sight your dodge is 50% shorter', 'Its first horns come after a thousand years. Fishermen find them on the bank, worth more than a boat.'],
    ['marsh', '毒澤蛇', 'Poison Marsh Serpent', 'nineheads swallower', 'venom water', 'rare', 'skin', 'Defeat 15 enemies who stand in your pools', 'Wet and green, dripping with mud',
      'When an enemy with Venom dies, a marsh 4 m wide appears for 6 s. Enemies in it are 30% slower and gain 1 Venom per second', 'Lasting Mire: your pools stay 2x as long', 'You cannot heal on dry ground', 'It carries the blood of Xiangliu. Where that serpent died the soil was filled in three times, and three times it sank.'],
    ['moonless', '無月蝮', 'Moonless Viper', 'needle lampeater', 'shadow venom', 'great', 'skin', 'Clear 5 camps without resting and without being seen', 'So black that only its outline shows',
      'After a kill while Unseen, Blink behind another enemy within 12 m. Lone enemy: a last-moment dodge does the same, once every 10 s', 'New Moon Step: after a kill while Unseen, your next 2 s make no sound', 'While enemies can see you, you deal 33% less damage', 'It hunts on the last night of the month, when the moon is gone. The Third Army once lost a whole camp to it, and every sword was still in its sheath.'],
  ],
  // Tier 15
  [
    ['longserpent', '長蛇', 'Ancient Long Serpent', 'hillgirdle horned marsh', 'coil water', 'common', 'skin', 'Wrap around 30 enemies who try to climb over your body', 'Bristles like a boar and a body without end',
      'Your body is a wall. It wraps 1 time around enemies who climb over it (0.75x damage per second)', 'Serpent Wall: enemies walk around your body instead of over it for 3 s', 'You need 0.6 s to turn around', 'It has bristles like a boar and a voice like a watchman\'s clapper. Travellers have mistaken it for a city wall.'],
    ['ashline', '灰線蛇', 'Ashen Serpent', 'blackserpent moonless', 'shadow venom', 'common', 'skin', 'Trip 30 enemies who chase you across your own trail', 'As small as a hatchling, and pale as ash',
      'Leave a line of ash for 10 s wherever you crawl. Enemies who cross it take Knockdown, each of them once', 'Tripping Line: your last dodge leaves a line that causes Knockdown, for 3 s', 'You are 50% shorter', 'After a thousand years some serpents grow small again and draw all their strength inward. One no longer than a boat is said to have cut a river fort in two.'],
    ['dusk', '赤瞳蛇', 'Crimson Eye Serpent', 'blackserpent moonless marsh', 'venom shadow', 'rare', 'skin', 'Defeat the Last Lamplighter again with every lamp put out', 'Dark red, with heavy lids over its eyes',
      'Keep Guard pressed to close your eyes: enemies see only 3 m far, and each attack by an enemy triggers 2x as much Venom', 'Moment of Night: a last-moment dodge makes you Unseen for 2 s', 'With closed eyes you see only enemies who move', 'The blood of the Torch Dragon has woken in it. When it sleeps, the sun rises late over its valley.'],
    ['hornless', '螭', 'Hornless Dragon', 'horned hillgirdle', 'water coil', 'great', 'parts', 'In one storm, deflect 3 lightning bolts without leaving the water', 'Yellow, with a broad head and no horns',
      'Rain counts as water. Swim through it, up to 30 m high', 'Rain Caller: your first jump in each fight brings 12 s of rain', 'Without rain, or under a roof, you cannot fly', 'Its image is carved on temple steps and the handles of seals. The old dictionaries call it a yellow dragon without horns. It hides in rain clouds until its last tribulation.'],
  ],
  // Tier 18
  [
    ['nameless', '千面蛇', 'Thousand-Faced Serpent', 'longserpent ashline dusk hornless', 'coil venom shadow water', 'common', 'skin', 'Win 1 fight in each of 6 old skins', 'A plain snake whose colour changes when you look away',
      'Before a fight, choose the rule of any common or rare form you have been. It replaces 1 of your 2 rules', 'Any Skin: at a shrine you can choose the trait of any form', 'This form adds no rule of its own', 'It has worn a hundred skins and can put on any of them again. Beast tamers list it under a hundred different names and have never caught one.'],
    ['moundcoiler', '盤地蟒', 'Earth-Coiling Python', 'longserpent', 'coil', 'rare', 'skin', 'In one boss fight, hold him through 5 struggles and finish him while you hold him', 'A ring of coils as high as a city wall',
      'Your body closes a ring 20 m wide around the fight. Each struggle shrinks it by 2 m. It wraps 1 time around whoever touches it (0.75x damage per second)', 'No Escape: enemies cannot flee from you', 'You cannot leave the ring either', 'Four of these serpents guard the square hill of the Yellow Emperor. No archer dares to shoot towards the west.'],
    ['torch', '燭龍', 'Torch Dragon', 'dusk ashline', 'venom shadow', 'legend', 'parts', 'Defeat 3 bosses in a row without using herbs', 'Vast and red, with a man\'s face and upright eyes',
      'Close your eyes to become Unseen for up to 4 s. Open them to set off all Venom within 20 m at once and heal 1% per stack', 'Blinding Dawn: strikes on enemies who just lost sight of you Stun 1 s', 'You can never use herbs', 'When it opens its eyes it is day, and when it shuts them it is night. Its breath is the wind of summer and winter.'],
    ['dragon', '真龍', 'True Dragon', 'hornless', 'water coil', 'legend', 'own', 'In one storm, deflect 5 lightning bolts, then leap the highest waterfall while holding an enemy', 'Antlers, whiskers and golden scales, always in the air',
      'Fly in rain that you bring yourself. Keep Strike pressed to Dash 15 m through all enemies and wrap around each 1 time (0.75x damage per second)', 'Riding the Clouds: keep Jump pressed to fall 70% slower', 'After each Dash your throat takes 2x damage for 0.8 s', 'A thousand years after the flood dragon comes the true dragon. It rules rain and rivers, and nobody who touches its reverse scale lives.'],
  ],
];

export const SNAKE: Form[] = STAGES.flatMap((rows, i) => rows.map(([id, han, title, from, ways, grade, body, deed, look, rule, trait, price, line]): Form => {
  const cut = trait.indexOf(': ');
  return { id, starter: 'snake', stage: i + 1, han, title, from: from ? from.split(' ') : [], ways: ways.split(' ') as Way[], grade, deed, look, rule, trait: trait.slice(0, cut), traitRule: trait.slice(cut + 2), price, body, line };
}));
