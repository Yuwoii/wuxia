# The snake book

Every snake of the Unreal game and what its keys do. **This page beats all older lists of snakes here,** also the 44 forms in [BEASTS](BEASTS.md).

Written by `npm run snakes`, don't edit it by hand. Keys, names, costs and texts come out of the game itself (`tools/offline/snake_book.sh` in `yuwoii/wuxia-unreal`), the rest stands in `tools/snakes.ts`. The website reads [`snakes.json`](data/snakes/snakes.json), which holds only the snakes that are built.

1, 2 and 3 are skills, T is the finisher, E the heavy attack. 1x damage takes 10 health. Numbers still change when we balance the game.

| | Snakes |
|---|---|
| In the first chapter | White Snake, Black Iron Python, White Jade Python, Shadow Snake, Spirit Snake |
| Built with all keys, on the test stage so far | Green Bamboo Viper, Assassin Viper, Two-Headed Snake, Blade-Devouring Python, Molten Iron Python, Mountain-Devouring Serpent, Midnight Snake, Lamp-Devouring Serpent, King Cobra, River Serpent, Golden Flower Snake, Silver Dagger Snake, Crimson Eye Serpent, Nine-Headed Serpent, Fog Snake |
| Being built, still changing | Arcane Serpent, Bone Snake, Frost Jade Serpent |
| Ideas only | Silver Ring Serpent, Hundred Poisons Viper, Thunder Python, Nether Serpent, Blood Serpent, Ten Thousand Swords Snake, White and Green, Horned Viper, Azure Titan Python, Flood Dragon, Heaven-Devouring Serpent, True Dragon |

## In the first chapter

### White Snake

Small and plain white. The snake you begin with. It poisons from afar and turns the enemies' own swings against them.

**Always:** Grows longer with each level. You can always change back to it.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Venom Arrow | 12 qi | All enemies in a 12 m line: 1.4x damage and 2 Venom. An enemy takes 0.5x damage per Venom each time it attacks |
| 2 | Through the Grass | 16 qi | Blink behind the enemy with the most Venom within 10 m: 2x damage, and 0.8x for each Venom, which is used up |
| 3 | Borrowed Swing | 20 qi | An enemy within 5 m who attacks: Knockback 7 m, 2.8x damage. All enemies he hits take the same. If nobody attacks: the nearest enemy, half of it |
| T | Ten Thousand Snakes | a full bar | All enemies within 6 m, 3 times: 1x damage and 1 Venom. Then 3x damage and Knockback 5.5 m |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 1.4 m, 2.5x damage and Knockdown |

### Black Iron Python

Black iron plates, a pale steel head with horns and a line of copper down the back. Goes straight through a crowd and takes the blows.

**Always:** Drags the enemy it holds into the others. During its skills it takes 0.35x damage, and nothing interrupts them.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Iron Tail Drop | 12 qi | Strike all enemies in a 7.5 m line: 6x damage |
| 2 | Closing Ring | 16 qi | Circle all enemies within 4 m and press them into one heap: 2.4x damage |
| 3 | Mountain Plough | 12 qi | Push enemies along for 11 m, then throw them: 3.5x damage, or 5.5x against a wall |
| T | Mount Tai Falls | a full bar | Rises 5 m and falls on all enemies within 5.5 m: 12x damage |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 2.0 m, 2.5x damage and Knockdown |

### White Jade Python

White as jade, with pale green bands and a narrow head. Is never where the blow lands, and gives it back.

**Always:** Each time it holds an enemy it catches 1 blow. The next squeeze gives that blow back to all enemies around.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Silk Thread Strike | 12 qi | Dart through up to 4 enemies and pull them into one heap: 2.6x damage each |
| 2 | Jade Mirror Scales | 20 qi | Guard for 2.5 s. Whoever strikes you takes 2x his own damage. The guard bursts open after 2 blows or when you press any key |
| 3 | Golden Cicada Skin | 20 qi | Leave an empty skin that enemies strike for 2.6 s. Then golden cicadas burst out of it: 2x damage and Knockback to all enemies near it |
| T | White Jade Shatters | a full bar | Soar around up to 5 enemies: 1.6x damage each. Your shed skin holds them. Then it shatters: 3x damage and Knockback |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 2.0 m, 2.5x damage and Knockdown |

### Shadow Snake

Black, and nothing on it shines. Attacks through shadows, its own and those of its enemies.

**Always:** After each kill no enemy can see it for 2.5 s. Squeezing an enemy heals it.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Shadow-Shooting Sand | 12 qi | Spit black fangs through the shadows of 3 enemies within 10 m: 1.2x damage and Root for 1.8 s. They cannot attack. Elites: 1.2 s |
| 2 | Shadow Fang | 16 qi | Blink behind the enemy with the most Venom within 10 m: 2x damage, and 0.8x for each Venom, which is used up |
| 3 | The Dark Current Surges | 22 qi | Your shadow swims through the ground and bursts out under up to 4 enemies within 12 m: 2.2x damage, 3 Venom and Knockback each |
| T | Ten Thousand Snakes | a full bar | All enemies within 6 m, 3 times: 1x damage and 1 Venom. Then 3x damage and Knockback 5.5 m |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 2.0 m, 2.5x damage and Knockdown |

### Spirit Snake

The white snake again, with swords that float around it. Fences like a master, and nobody holds the swords.

**Always:** Strike is a combo of 6 sword moves. After each Deflect a sword stabs back. While the snake holds an enemy, a sword catches 1 blow.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | White Snake Flicks Its Tongue | 12 qi | Stab 9 m in a straight line: 5x damage and Knockback 4 m to the first enemy, 2.5x to all behind him. Cannot be blocked |
| 2 | Long Wind Breaks the Waves | 16 qi | Swing your swords as one blade within 3 m. Its wind rolls on for 10 m: 3x damage and Knockdown to all enemies |
| 3 | Meteor Strikes the Ground | 20 qi | Slash 1 enemy within 5 m: 1x damage and Stun. Then your tail smashes the sword into him: 8x damage. All enemies within 3 m: 1x damage and Knockback 2 m. Invincible in the air |
| T | Heaven's Execution | a full bar | A sword appears behind each enemy within 12 m. All strike at once: 10x damage. Enemies left below 30% health die. Bosses take 14x damage instead |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 2.3 m, 2.5x damage and Knockdown |

## Built, on the test stage so far

### Green Bamboo Viper

Thin and bright green. Lets bamboo grow, strikes from the stems and is gone again.

**Always:** Beside a stem, Strike comes from above.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Bamboo Shoots After Rain | 14 qi | Bamboo breaks out of the ground under up to 5 enemies within 8 m: 3x damage and Knockdown. Beside the stems, your Strike comes from above |
| 2 | Splitting Bamboo | 14 qi | Bend a stem to the ground and let it go. It hits all enemies within 6 m: 4x damage and Knockback 3 m. Then you bite the next one: 2x damage and 2 Venom. Uses up the stem |
| 3 | Flying Leaves | 16 qi | The leaves of your stems strike all enemies within 5 m of your target: 3x damage and 1 Venom |
| T | Sea of Bamboo | a full bar | A forest rises, 24 m wide. You pull one enemy after the other up into it: 10x damage and Knockdown. Bosses take 14x. Invincible |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 2.0 m, 2.5x damage and Knockdown |

### Assassin Viper

Black with dark blotches, amber eyes, a broad head and a thin neck. Kills one enemy and is already behind the next.

**Always:** If Shadow Fang kills, it runs on to the next enemy, up to 5 times.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Shadow-Shooting Sand | 12 qi | Spit black fangs through the shadows of 3 enemies within 10 m: 1.2x damage and Root for 1.8 s. They cannot attack. Elites: 1.2 s |
| 2 | Shadow Fang | 16 qi | Blink behind the enemy with the most Venom within 10 m: 2x damage, and 0.8x for each Venom, which is used up |
| 3 | The Dark Current Surges | 22 qi | Your shadow swims through the ground and bursts out under up to 4 enemies within 12 m: 2.2x damage, 3 Venom and Knockback each |
| T | A Thousand Miles Without a Trace | a full bar | Unseen and Invincible: 6 bites at the enemies within 13 m, 4.2x damage each |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 2.3 m, 2.5x damage and Knockdown |

### Two-Headed Snake

A white and a black snake grown together: two necks in front, one tail behind. Two snakes in one body. With one key they are two.

**Always:** The black head bites by itself.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Silk Thread Strike | 12 qi | Dart through up to 4 enemies and pull them into one heap: 2.6x damage each |
| 2 | Jade Mirror Scales | 20 qi | Guard for 2.5 s. Whoever strikes you takes 2x his own damage. The guard bursts open after 2 blows or when you press any key |
| 3 | Twin Body Art | 24 qi | Part into 2 snakes: 3x damage to all enemies within 4 m, and they are thrown. The second snake fights by itself for 6 s, then Dashes back to you: 2x damage to all enemies in its way |
| T | Two Dragons Seize the Pearl | a full bar | Both heads take the strongest enemy within 10 m into the air: 16x damage. All enemies within 4 m of where he falls: 4x |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 2.5 m, 2.5x damage and Knockdown |

### Blade-Devouring Python

Dark gunmetal, with the enemies' sabres standing in its back. Eats weapons and gives them back point first.

**Always:** A Blade grows in its back every 5 s, 6 at most.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Thousand-Tooth Saw | 12 qi | Bite your tail and roll 9 m through all enemies as a saw blade, then back: 2.5x damage each way |
| 2 | Snatch and Swallow | 16 qi | Leap at up to 5 enemies within 10 m and eat their weapons: 1x damage and 1 Blade each, and they stand unarmed for 3 s |
| 3 | Sword Rain | 14 qi | Spit all your Blades into the air. They rain on enemies within 4 m of the place you aim at, up to 10 m away: 2.4x damage and 1.2x more for each Blade, shared by all who stand there |
| T | Mountain of Blades | a full bar | A mountain of blades under the strongest enemy within 10 m: 15x damage. All enemies within 8 m of him: 9x |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 2.3 m, 2.5x damage and Knockdown |

### Molten Iron Python

A black crust like cooled lava, with fire in the rifts. Turns enemies into iron statues and breaks them.

**Always:** The ground burns where it crawls. Kills, holds and blows make it hotter, and Molten Breath stronger.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Iron Tail Drop | 12 qi | Strike all enemies in a 7.5 m line: 6x damage |
| 2 | Mountain Plough | 12 qi | Push enemies along for 11 m, then throw them: 3.5x damage, or 5.5x against a wall |
| 3 | Molten Breath | 16 qi | Pour molten iron over all enemies within 9 m: 3x damage, up to 5.4x while you are hot. Root for 3 s as iron statues. Iron Tail Drop deals 4x more to them |
| T | Nine Cauldrons Fall | a full bar | 9 cauldrons fall, the largest on the strongest enemy within 10 m: 14x damage, 5x to all others they hit. Then it boils over: 5x, and Root for 3 s as iron statues |
| E | Falling Tree | free | Fall on all enemies in a line of 3.8 m: 2.7x damage and Knockdown. Breaks a raised weapon. Swallows a bandit below 20% health whole, one every 10 s |

### Mountain-Devouring Serpent

Coal-black, with scales as large as a hand. The thickest of all. Swallows the fight and gives back the bones.

**Always:** Swallows common enemies below 30% health. Each heals it 3%. You see them as bulges in its body.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Siege Stone | 16 qi | Spit a boulder that rolls 16 m: 4x damage and Knockdown to all enemies in its way, 1x more for each you swallowed. Those beside it take 1.8x and are thrown aside. It breaks on a boss |
| 2 | White Bones Mail | 18 qi | Stand still and put on the bones of what you have eaten. For 12 s your bites and tail deal 1.5x damage and reach 1.4 m further. When the last bone sits: 1.5x damage to all enemies within 4 m |
| 3 | Bones After Three Years | 16 qi | Empty your belly. A ring of giant bones breaks out of the ground: 3x damage to all enemies within 6 m, 1.2x more for each you swallowed, Knockback 4 m. It stops arrows for 4 s |
| T | Swallow Mountains and Rivers | a full bar | The land rises as two jaws around the fight and shuts: 14x damage to all enemies within 12 m. Whoever dies in there, and all enemies below 30% health, are swallowed |
| E | Falling Tree | free | Fall on all enemies in a line of 4.8 m: 4.4x damage and Knockdown. Breaks a raised weapon. Swallows a bandit below 30% health whole |

### Midnight Snake

Blue-black and slim, with the phases of the moon along its back. Brings the night with it.

**Always:** After each kill no enemy can see it for a moment. Squeezing an enemy heals it.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Sickle Moon | 12 qi | Leap over the enemies, up to 11 m away, and come down through them with your whole body: 2x damage and Knockdown to everyone you hit |
| 2 | New Moon | 18 qi | Unseen, but for the moons on your back. Wind around up to 4 enemies within 11 m, then pull tight: 2.8x damage and Knockdown |
| 3 | Ring the Midnight Bell | 24 qi | A bell falls over the enemies: 1.2x damage. Climb it, out of reach, and ring it 3 times: from 0.8x damage and 1 Venom, stronger each time. The last stroke bursts it: 2.4x damage and Knockback 4.5 m. Dodge to leave early |
| T | The Moon Opens | a full bar | Night falls, the moon wanes, and opens as an eye. The serpent that is the night comes down: 10.5x damage and Knockback 6 m to everyone within 15 m. Invincible |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 3.8 m, 2.5x damage and Knockdown |

### Lamp-Devouring Serpent

Soot black with old gold. Its flanks are a row of lantern windows. Takes the flames of living enemies and burns the others with them.

**Always:** Enemies who die near it give it their flame, up to 5. Each flame lights a window. Squeezing an enemy heals it.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Drink Their Flames | 12 qi | Tear the flame out of up to 3 enemies within 6 m: 1.4x damage and Stagger. The Lamp-Devouring Serpent keeps each flame, up to 5. An enemy has no new flame for 4 s |
| 2 | Sky Lanterns | 18 qi | Shut up to 4 enemies within 10 m into paper lanterns that carry them 4.5 m up. They cannot attack. One after the other burns and drops him: 2.6x damage each |
| 3 | A Thousand Miles Without a Trace | a full bar | Unseen and Invincible: 6 bites at the enemies within 13 m, 4.2x damage each |
| T | The Fire Serpent | a full bar | Costs all flames, at least 2. A serpent of fire dives on an enemy: 3x damage within 4 m, and 0.8x more for each further flame. With all 5 it swallows everybody within 16 m: 11.5x damage, Invincible |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 4.8 m, 2.5x damage and Knockdown |

### King Cobra

Black with worn gold, a wide hood and a crown. Stands over its enemies and bites from above.

**Always:** An enemy who dies passes his Venom on to the living.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Down from the Heights | 12 qi | Rise over 1 enemy within 6 m and fall on him: 6x damage and Knockdown. Enemies around him take 2x damage |
| 2 | Souls Scatter | 16 qi | The souls of all enemies in front of you jump out, up to 8 m: Knockdown for 2 s. Then their souls come back: 3x damage. Bosses: Delay 1 s |
| 3 | Poison Against Poison | 14 qi | Bite 1 enemy within 6 m: 1x damage and 2 Venom. All his Venom bursts: 1x damage each. Then 2 Venom hits the next enemy within 8 m and bursts there too, up to 5 enemies |
| T | The King's Presence | a full bar | All enemies within 12 m must kneel. Then you strike: 14x damage. Bosses take 20x. Invincible |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 3.8 m, 2.5x damage and Knockdown |

### River Serpent

Grey-green with dark saddles, a flat head and two feelers. A water mage that swims in the water it calls.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | One Drop | 14 qi | Press a river into 1 drop and shoot it through 1 enemy within 20 m: 5x damage and Knockdown |
| 2 | Parted River | 18 qi | Two walls of water rise around the enemies. You shoot from one into the other: 2.5x damage to everyone in your way. Then the walls slam shut: 4x damage and Knockdown. Invincible |
| 3 | Whirlpool | 20 qi | The ground becomes a whirlpool, 18 m wide. It drags everyone in, then throws them out: 4.5x damage and Knockdown. Invincible |
| T | Waterfall | a full bar | Climb a waterfall and become a dragon. Burn the ground before it with a beam of light: 4x damage. Then come down with all of it: 10x damage and Knockdown. Bosses take 14x. Invincible |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 4.8 m, 2.5x damage and Knockdown. Swallows a bandit below 20% health whole, one every 10 s |

### Golden Flower Snake

Black lacquer with flowers of gold leaf. A temple guardian that fights with spears, light and thunder.

**Always:** Gold Mends: a clean Deflect heals it, and gold closes its scars.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Guardian's Spear | 14 qi | Throw a spear at an enemy within 22 m: 3.5x damage, and it nails him to the ground for 2 s. The spear stays for 20 s. At most 4 stand at a time |
| 2 | Buddha's Palm | 20 qi | A hand of light comes down on every enemy within 4.5 m, up to 10 m away: 3.5x damage, and it strikes them down. Then it presses once more: 6x balance damage |
| 3 | Eight Trigrams Array | 18 qi | Draw the eight trigrams in light around enemies up to 11 m away. They hold everyone within 8 m, then light lifts them off their feet: 3x damage |
| T | Five Thunders | a full bar | 4 spears stand round your enemies and shoot black lightning into the sky. A thunder takes it in and comes down on them: 12x damage to all enemies within 12 m and Knockdown. Invincible |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 4.3 m, 2.5x damage and Knockdown |

### Silver Dagger Snake

Old silver, with long engraved horns. Stays still while its daggers do the work. The first snake that strikes from afar.

**Always:** Silver Fangs, the normal attack, shoots daggers from up to 14 m. A dagger that sticks sinks in, and then the enemy falls.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Queen's Domination | 14 qi | Up to 6 enemies within 9 m kneel: Stun 2 s. No damage. Bosses do not kneel |
| 2 | Spiral Fang | 16 qi | 2 long daggers shoot 12 m ahead as one: 4x damage and Knockdown to all enemies in the way. Daggers in them burst: 2x damage each |
| 3 | Loyal Subject | 18 qi | Turns 1 common enemy within 10 m: he fights for you for 6 s at 2x damage, then falls. Bosses and elites take 2x damage and Stun for 1.5 s instead |
| T | Off With Their Heads | a full bar | 2 long daggers hunt all enemies within 16 m by themselves. Each hit deals its damage at once: 10x in all and Knockdown. Bosses take 14x. Invincible |
| E | Dagger Storm | free | Shoot 18 daggers at up to 5 enemies within 14 m: 0.4x damage each. The last one throws him back |

### Crimson Eye Serpent

Deep red, with nine eyes on its back. Whoever it looks at burns or turns to stone, and stone breaks.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Burning Glare | 20 qi | Open one eye for each enemy within 10 m, up to 9. Each sets one on fire: 1.6x damage, then 0.6x every 0.4 s for 2.6 s |
| 2 | Stone Gaze | 18 qi | All enemies in front of you turn to stone for 3 s, up to 9 m: 2x damage. Bosses: Root 2 s |
| 3 | Shattered Statues | 14 qi | Sweep your tail around you: 3x damage. Stone enemies within 10 m burst: 6x damage. The pieces hit others within 4 m: 2x damage and Knockback |
| T | The Demon Eye Opens | a full bar | A burning eye rises from the ground and draws in all enemies within 14 m: 10x damage. Weak ones are swallowed. Bosses take 14x. Invincible |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 4.8 m, 2.5x damage and Knockdown. Swallows a bandit below 20% health whole, one every 10 s |

### Nine-Headed Serpent

Nine necks out of one thick trunk. Nine heads that never move as one, until they all strike together.

**Always:** Several heads bite at once. The third bite lifts an enemy up and throws him at the others.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Nine Rivers | 16 qi | Stun up to 5 enemies within 10 m, then water bursts up under each: 4.2x damage and Launch. You are Invincible until then |
| 2 | Bronze Skin, Iron Bones | 14 qi | Your bites and blows do 30% more damage for 8 s. Your tail sweeps round once: 2.6x damage and Knockback to all enemies within 8.8 m |
| 3 | Thrice Filled, Thrice Sunk | 24 qi | The ground sinks 3 times under all enemies within 4.4 m: 1x damage each. Then 9 heads throw them out: 5x damage and Knockback 4 m. You are Invincible |
| T | Nine Return to One | a full bar | Pull enemies in front of you together, then fire a ray 24 m along the ground: 0.8x damage every 0.13 s, 6.5x and Knockback 6 m at the end. You are Invincible |
| E | Falling Tree | free | Fall on all enemies in a line of 5.0 m: 3.4x damage and Knockdown. Breaks a raised weapon. Swallows a bandit below 20% health whole, one every 10 s |

### Fog Snake

Black, in a silk top hat, with a crystal on a silver chain. Judges its enemies above a grey fog.

**Always:** At low health eyes open between its scales. It changes nothing in the fight.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Paper Double | 12 qi | For 1.2 s the next blow only tears a paper snake. The snake comes out of a flame behind whoever struck and bites: 3x damage. Without a blow: 1.8x damage to the nearest enemy within 12 m |
| 2 | Marionettes | 20 qi | Black threads hang up to 3 enemies within 10 m from the snake's tail for 8 s. Bite: they strike whoever stands beside them, 1.4x damage. Heavy attack: they are flung into each other, 2.4x damage. 2 again: the threads are cut, and they fall: 1.6x damage. Strong enemies tear loose after 2 s, bosses at once |
| 3 | The Hanged Man | 16 qi | A card hangs an enemy within 12 m upside down: 2x damage. For 3.4 s he takes 1.5x damage from every hit, then he falls: 2.5x damage. Bosses lose balance instead |
| T | Above the Grey Fog | a full bar | Seats up to 10 enemies within 16 m at a table above the fog. A card turns over before each of them, and they fall back to the ground: 6x damage. You are Invincible until then |
| E | Falling Tree | free | Grab an enemy within 4.2 m by the ankle, slam him twice and hurl him 6 m: 5x damage in all. Elites: fall on all in a line of 4.3 m, 2.5x damage and Knockdown. Swallows a bandit below 20% health whole, one every 10 s |

## Being built

Their skills still change. Don't describe them as finished.

| Snake | Idea |
|---|---|
| Arcane Serpent | An archmage's pet that learned magic |
| Bone Snake | A dead snake that builds its bones into other beasts |
| Frost Jade Serpent | All ice, no snow, and full of icicles |

## Ideas only

Nothing is built, and new snakes are parked for now. Not for the website.

| Snake | Idea |
|---|---|
| Silver Ring Serpent | Boxes with two spirit hands and iron rings |
| Hundred Poisons Viper | One bite runs through a whole camp |
| Thunder Python | Swallows lightning |
| Nether Serpent | Red spider lilies, the flowers of the dead |
| Blood Serpent | Calls back all the blood on the ground |
| Ten Thousand Swords Snake | A bored king on a hoard of swords |
| White and Green | Two snakes who fight as one |
| Horned Viper | Rough scales like armour |
| Azure Titan Python | Turquoise, with a coil as high as a hill |
| Flood Dragon | Horns, and a charge that nothing stops |
| Heaven-Devouring Serpent | Swallows the whole field |
| True Dragon | The last body |

## Set aside

Built, but no longer part of the plan. The Frost Jade Serpent takes its place. Not for the website.

### House Guardian Snake

Two heads, a black one and a red one, like the two generals painted on a temple gate. An old house that is a snake.

| Key | Skill | Costs | What it does |
|---|---|---|---|
| 1 | Shut the Door, Catch the Thief | 16 qi | A gate rises behind your enemies and slams shut on them: 1.4x damage. Then you ram it down on all enemies behind it: 4.5x damage and Knockdown. Attacks do nothing to you until then |
| 2 | Heng and Ha Guard the Gate | 22 qi | The ground rolls in from 9 m in front of you and brings all enemies with it. Then you roar and it throws them back: 5.5x damage, Knockback 6 m. Attacks and arrows do nothing to you until then |
| 3 | Twin Body Art | 24 qi | Part into 2 snakes: 3x damage to all enemies within 4 m, and they are thrown. The second snake fights by itself for 6 s, then Dashes back to you: 2x damage to all enemies in its way |
| T | Two Dragons Seize the Pearl | a full bar | Both heads take the strongest enemy within 10 m into the air: 16x damage. All enemies within 4 m of where he falls: 4x |
| E | Falling Tree | free | Fall on all enemies in a line of 3.8 m: 2.5x damage and Knockdown. Breaks a raised weapon. Swallows a bandit below 20% health whole, one every 10 s |
