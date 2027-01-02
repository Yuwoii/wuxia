# The beast path

> **For snakes, read [the snake book](SNAKES.md) first.** The 44 snake forms below are the first list. phish replaced it on 30 December 2026, and what is built has other names and keys. This page stays for its ideas: levelling, marks, and the four other beasts.

*Fourth draft, 2026-12-23: the snake now grows in small steps, and stronger forms are harder to get, as phish asked. All names and texts for the player were written again after [`WRITING.md`](WRITING.md). The papers still use the older names. For the Unreal game, solo first. Nothing of it is built or played: numbers come from arithmetic and bots.
**The snake has 44 forms, thirteen of them are worth building for the story.** Fox, tiger, spider and bird still have the 15 of the draft before, all equally strong, and get the snake's steps when their turn comes. See [What it costs](#what-it-costs).
Everything is also in [`data/beasts`](data/beasts/README.md). The papers in [`beasts/papers`](beasts/papers) are older than this page. The snake for the proof: [`SNAKE_PROOF`](beasts/SNAKE_PROOF.md). **What is built, and in which order: [`SNAKE_PATH`](beasts/SNAKE_PATH.md).** How long and thick each snake is: [`SIZES`](beasts/SIZES.md). The Iron line, made again on 2026-12-25: [`IRON_LINE`](beasts/IRON_LINE.md). Briefs for Unreal: [`SMALL_SNAKE`](beasts/SMALL_SNAKE.md), [`IRON_HOOK`](beasts/IRON_HOOK.md), [`TWO_HEADS`](beasts/TWO_HEADS.md), [`SNAKE_BLOOD`](beasts/SNAKE_BLOOD.md).*

phish: "a monster path where you can be a monster like a snake with a different leveling path where the monster evolves at certain levels and conditions with lots of evolution options and monster specific traits
and skills ... different beast option starters that could all evolve in different directions depending on the conditions met". And later: "evolution from base snake to smth like shadow snake assasin viper, different color python like black or white, and you ned to fulfill certain conditions for each evolution
and the stronger the evolution option the harder the condition is to obtain, some hidden evolutions too but that maybe in the future. steady evolution, not immediately python to dragon".

## The idea

A person who cultivates keeps their body. A beast grows by shedding its body, again and again, and each shedding brings it closer to a long life. **So a beast can become something else, and a person cannot.**

> A swordsman climbs by learning. **A beast climbs by changing shape, and it becomes what it does.**

Three sentences a player needs, and no more:

1. **Every level leaves a mark on your hide,** and which one depends on how you fought.
2. **At a gate you evolve, a small step each time,** into any form whose condition you have met. The harder the condition, the stronger the form.
3. **You keep every skin,** and can wear any of them again at a shrine.

## Who you are

The world and its story stand in [`LORE.md`](LORE.md) (a draft, phish has not judged it yet). Here is what it means for a beast.

**The snake** hatched from the last egg on the peak, which the White had kept cold for seven hundred years. A trapper sold the hatchling as soup, and you wake up in a crate on its way to the cook. Young Tao feels the crate breathing, and for the first time in his life puts down a load.
You are an ordinary little snake. Whose child you are gives **no bonus and no special form**, and nobody tells you before the ending. Some older snakes know a story and stop halfway.

The human story begins with a man who picks a load up. This one begins with **the load that was put down**. The nameless porter is about too, always one step behind you, and you meet at dinner.

**Why you climb.** The beasts stopped speaking to people long ago, and since the White came they are silent among each other too. Each region is quiet until its boss falls. Then some of the voices come back: frogs, crows, wild geese. Fox, tiger, spider and bird climb for the same reason. Their old ones knew the great snake of the peak, and remember what people have forgotten.

**The ending** (tier 10). The same way and the same gifts as for people. The scratches in the rock under the sword are a riddle to them and a track to you: the last thing that your parent wrote. The last blow strikes true, and the skin that it cuts is empty, because you have shed.
The dragon in the sky is **the old snake**, which finishes its own shedding. You do not become one there: the first dragon forms wait at tier 18.
The other four can read the track too, as the last words of the snake that their old ones knew. The last blow then hits the fox's illusion, the tiger's shed winter coat, the husk that the spider has moulted, or a cloud of the bird's old feathers.

There is no fox seductress and no White Snake of the lake.

**Why a beast is in each chapter** (tiers 3 to 9) stands in [`kept.csv`](data/beasts/kept.csv). For example: the monks who sweep the peak sweep *your* tracks, and a collector has put his seal on *your* hide.

## Levelling

**The same ladder:** 600 ranks, the same prices, the same might. Equals fight as equals, so beasts and people can share a world. A beast has no vessels, ways, swords, robes or manuals. It has this instead:

| Mark | Earned by | Each one in the coat | Twenty in the coat complete a pattern |
|---|---|---|---|
| **Fang** | Land strikes and make enemies kneel | +0.8% damage, but not for skills | Enemies Kneel 33% longer |
| **Hide** | Deflect and block, or take a hit without letting go of an enemy | -0.7% damage taken | Once between rests, you survive a fatal blow |
| **Shadow** | Dodge attacks and strike enemies who have not seen you | +0.9% damage for 2 s after you dodge an attack | After a last-moment dodge you can dodge again at once |
| **Qi** | Use skills, venom, fire and song | +1% skill damage | Skills cost 25% less qi |
| **Roam** | Find new ground, heights, waters and inscriptions, and hunt far from your last fight | +1.4% qi regained | Each kill restores 3% of your health |

- **A level leaves the mark of what you did most.** Always, so the hide tells the truth. Each kind of deed has a weight ([`events.csv`](data/beasts/events.csv)), since a bite is quick and a new shore is rare.
- **The coat** is your last 50 marks, shown where you can see them. Older ones sink in: +0.5% health and +0.28% damage each, whatever their kind, up to 150 of them. Two patterns can be closed at once, never three. **That is the beast's build,** and it follows you when you change how you fight.
- **From tier 11 every grade leaves a mark,** or changing your mind would take hours up there. At the very top each further level's worth of fighting still leaves one.
- **Marks build the coat and nothing else.** Forms ask for one thing you do, never for marks. So nobody plays badly to get a form.

## Evolution

**The snake evolves eight times,** at the gates into tiers 2, 3, 5, 7, 9, 12, 15 and 18: after 15 minutes, 55 minutes, 4 hours, 9, 15, 25, 37 and 51. Between two of them something grows (tiers 4, 6 and 8), and every condition that you fill **creeps over your hide as colour, from the head backwards**.
So the body changes all the time, and a dragon is the ninth body, never the third.

**Grades.** The harder, the stronger:

| Grade | The whole fight | Its own move | What it asks |
|---|---|---|---|
| **Common** | as strong as the swordsman | | Fills by itself for whoever fights that way |
| **Rare** | +5% | about +20% | A craft shown several times, or a journey |
| **Great** | +10% | about +40% | A feat in one go: one fight, one storm, or without a rest |
| **Legend** | +15% | about +60% | A great feat, at the last gate only. Two of 44 |

- **Only the worn form counts,** and it counts the same whenever you got it. Grades never add up. Together with coat and traits no build may pass 25% over the plainest, so the difference has to be felt in the form's own move.
- **The game is tuned for common forms.** After every form at least one common child is open to anybody. The hard road decides *when* you get something, never *whether*.
- **Conditions are one plain sentence with a count,** shown from the start. Counts survive deaths and skins, and nothing takes them back. For a feat in one go the best try stays marked. From the third body on, only enemies count that are at most one tier below the gate, so nobody farms wolves.
- **Nothing is ever lost.** Put on an old skin at a shrine and evolve again from there, several bodies in a row if you have what they ask. Whoever took the common road can come back for the Assassin Viper at tier 14.
- **What you loved stays for a while.** A form has its own rule and the rule of its parent. The one before that falls asleep and leaves its **trait**, a small memory of it. From tier 11 you wear one more trait of your choice.
- **Try it early.** Once its condition is met, a form can be worn at a shrine for one fight before its gate.
- **The moment itself:** eyes go milky, you look for a quiet place, the skin splits at the lips and you crawl out of it. A band made for the new form is waiting, and you cannot lose anything in that fight.
- **Against one enemy,** rules that need a fallen enemy count each quarter of his health as one. A boss is fooled, turned or stopped once in ten seconds, by forms and skills together. Every snake can wrap around a boss 1 time, for 3 seconds.

**Enemies instead of counts, 2026-12-26.** phish wants some skills and evolutions tied to beating certain enemies and beasts. [WHO_TEACHES](beasts/WHO_TEACHES.md) gives each of the bodies that are built or designed one great beast or master. phish said yes to the first valley. The later beasts are a sketch, so the conditions in the tables below stay until each one is designed.

**Hidden forms, later.** The book keeps three blank pages. Rules for them: three clues in the world, each clearer; the condition is written out once it is half met; and a hidden form is strange, never the strongest, so nobody needs a wiki to be good. First ideas: a winged dragon that stores rain, a tiny crested snake whose bite nothing survives, a snake with one head and two bodies.

## Trails: what a beast learns

*Added when the climb became longer. Two critics, a player and a builder, took a first version apart. Nobody has played any of it.*

People learn the arts of the houses. No house takes a beast, and the animals who could teach it are gone. **But they left things behind:** an empty egg case, a scale under a bridge, the prints of one foot. Whoever follows such a trail to its end can do what that animal did.
Each trail is another answer to a blow, never the same skill in another colour.

**A sketch of 2026-12-26 for later chapters:** the eight animals come back alive as great beasts, and she wins from the animal itself instead of a husk or a footprint: [WHO_TEACHES](beasts/WHO_TEACHES.md).

| From tier | Trail | Its idea | Three skills, for keys 1, 2 and 3 | Finisher, on T | Habit |
|---|---|---|---|---|---|
| 2 | **Mantis Style** | Catch the enemy's weapon arm before he strikes | **Mantis Hook Hand** (throw) · **Twin Sickle Strike** (sweep) · **Swaying Branch Stance** (settle) | **Mantis Halts the Chariot** | Mantis Patience |
| 2 | **Golden Toad Style** | Swallow missiles and attacks and spit them back | **Arrow Swallowing Breath** (settle) · **Quaking Toad Drop** (leap) · **Long Tongue Lash** (throw) | **Toad Swallows the Moon** | Iron Toad Hide |
| 4 | **Carp Style** | Dodge into the attack and come out behind it | **Upstream Dash** (leap) · **Whirlpool Sweep** (sweep) · **Seven Carp Formation** (throw) | **Leap over the Dragon Gate** | Upstream Heart |
| 5 | **White Crane Style** | Stand still, let the attack miss and strike 1 point | **Crane Beak Strike** (throw) · **White Wing Sweep** (sweep) · **Lone Crane Stance** (settle) | **Thousand Mile Crane Flight** | Crane Walks on Snow |
| 6 | **Quill Boar Style** | Make enemies pay for touching you | **Seven Quill Volley** (throw) · **Wall Breaking Charge** (leap) · **Mud Armour Roll** (settle) | **Ten Thousand Quills** | Iron Bristle Hide |
| 7 | **Moth Style** | Turn the enemy's eyes away from you | **Silver Dust Cloud** (throw) · **Ghost Eye Wings** (sweep) · **Lure of the Flame** (settle) | **Ten Thousand Wings** | Moth Shadow Step |
| 8 | **Cicada Style** | Delay enemies with sound and slip out of your shell | **Cicada Song** (settle) · **Three Thunder Drum** (sweep) · **Falling Shell Strike** (leap) | **Ten Thousand Cicadas Cry** | Cicada Shell Body |
| 9 | **Ant Style** | Overcome one large enemy with many small bites | **Ant Swarm Bite** (throw) · **Rising Hill Stance** (settle) · **Mountain Lifting Throw** (sweep) | **Thousand Mile Dam Break** | Ant Colony Breathing |

<!-- trail skills -->
| Skill | Trail | Labels | What it does | Two variants |
|---|---|---|---|---|
| **Venom Arrow** | Snake's own | **Multi-target**, 12 m line. **Damage 1.4x**. **Balance damage 1.2x**. **12 qi** | Spit venom at all enemies in a **12 m line**. Apply **2 Venom** to each | It leaves a pool, **2 m** wide, for **6 s**. Enemies who step in take **1 Venom**<br>Apply **3 Venom** instead of 2 |
| **Shadow Fang** | Snake's own | **Single target**, 10 m range. **Damage 2x**. **Balance damage 2x**. **16 qi** | **Blink** behind the enemy with the most **Venom** within **10 m** and bite. Each **Venom** on him adds **0.8x damage** and is used up | Enemies lose sight of you for **1 s**<br>If the bite kills, it costs no qi |
| **Miasma** | Snake's own | **AoE**, 3.5 m radius. **AoE damage 0.9x**. **Balance damage 0.6x** (per second). **24 qi** | Breathe a cloud for **6 s**. It applies **1 Venom** per second. For the first **3 s**, nobody sees you while you are inside | The cloud moves with you<br>The cloud reaches **5 m** |
| **Ten Thousand Snakes** | Snake's own | **AoE**, 6 m radius. **AoE damage 6x**. **Balance damage 7.2x** (3 waves of 2x). **Full Intent** | Call snakes of qi from the ground in 3 waves. Each wave applies **1 Venom** | Reaches **8 m**<br>A 4th wave follows |
| **Mantis Hook Hand** | Mantis Style | **Single target**, 3 m range. **Damage 1.4x**. **Balance damage 2x**. **14 qi** | Strike his weapon arm as he attacks: **Interrupt**. Heavy attacks: **Delay 0.5 s** instead | Deals **2x balance damage**<br>Also **Pull** the enemy **3 m** past you, so that he faces away |
| **Twin Sickle Strike** | Mantis Style | **Single target**, 3 m range. **Damage 3.4x**. **Balance damage 3.6x** (both strikes). **24 qi** | Strike twice. If the first strike is blocked, the second ignores guard | Each strike applies **Pull 1 m**<br>**Hold** to wait **up to 1.5 s** before the second strike |
| **Swaying Branch Stance** | Mantis Style | **Single target**, the attacker. **Damage 2x**. **Balance damage 2.6x**. **24 qi** | Sway for **2 s**. The first light attack on you misses. You **Dash 2 m** beside the attacker and strike | Also works on missiles<br>You can walk while you sway |
| **Mantis Halts the Chariot** | Mantis Style | **Single target**, the attacker. **Damage 22x**. **Balance damage 16x**. **Full Intent** | Rear up for **3 s**. The next enemy attack deals no damage to you and hits its owner instead | Adds **AoE**: common enemies within **5 m** take **50% damage**<br>If nobody attacks, strike the nearest enemy for **50%** |
| **Mantis Patience** | Mantis Style | Habit, always on | After **1 s** without striking, your next strike cannot be blocked | After **2 s** it also deals **2x balance damage**<br>A deflect also starts this effect |
| **Arrow Swallowing Breath** | Golden Toad Style | **Single target**, 15 m range. **Damage 0.9x**. **Balance damage 0.6x** (per missile, up to 3). **14 qi** | Keep the key pressed to swallow up to 3 missiles within **1 s**. Let go to spit them out | Becomes **AoE**: each missile explodes, **3 m radius**<br>Spit them as 1 missile with **3x damage** |
| **Quaking Toad Drop** | Golden Toad Style | **AoE**, 4 m radius. **AoE damage 3.2x**. **Balance damage 4.4x**. **24 qi** | **Leap 5 m** and slam the ground | Radius grows by **0.5 m** per metre you fall<br>Slam a second time for **50% AoE damage** |
| **Long Tongue Lash** | Golden Toad Style | **Single target**, 9 m range. **Damage 4x**. **Balance damage 5x**. **38 qi** | Strike the nearest enemy with your tongue. Light enemies: **Pull**. Heavy enemies: **Disarm** for **2 s** | Also catches missiles on the way<br>**Hold** to swing a light enemy in a circle with a radius of **4 m** |
| **Toad Swallows the Moon** | Golden Toad Style | **AoE**, 10 m radius. **AoE damage 20x**. **Balance damage 16x** (plus 2x per attack swallowed). **Full Intent** | Swallow all light attacks for **3 s**. Then release them all around you | Also swallow common enemies within **3 m** and spit them where you look<br>You can move during these **3 s** |
| **Iron Toad Hide** | Golden Toad Style | Habit, always on | Light attacks cannot **Interrupt** your skills | Each light attack you take during a skill restores **2 qi**<br>While you stand in water, you are **Unstoppable** during skills |
| **Crane Beak Strike** | White Crane Style | **Single target**, 3 m range. **Damage 1.6x**. **Balance damage 1.4x**. **14 qi** | Stab 1 point. **3x balance damage** while the enemy raises his weapon | **2x** range<br>Can be used inside your combo without breaking it |
| **White Wing Sweep** | White Crane Style | **AoE**, 4 m radius. **AoE damage 3x**. **Balance damage 4x**. **24 qi** | Spin once. Enemies you hit land on your other side | Enemies who collide take **1x** more damage<br>**Pull** enemies from **up to 7 m** into the spin |
| **Lone Crane Stance** | White Crane Style | **Single target**, 3 m range. **Damage 1.7x**. **Balance damage 1.8x** (per stored strike, up to 3). **38 qi** | Stand still for **up to 4 s**. Each attack that misses you stores 1 strike, up to 3. At the end you release them all | You can turn to choose the target<br>A hit costs you 1 stored strike instead of ending the stance |
| **Thousand Mile Crane Flight** | White Crane Style | **AoE**, 25 m line. **AoE damage 22x**. **Balance damage 15x**. **Full Intent** | **Dash 25 m** in a line through all enemies. They take the damage when you stop | **Dash** a second time across the first line for **50% damage**<br>The line stays for **3 s** and deals **4x AoE damage** to enemies who cross it |
| **Crane Walks on Snow** | White Crane Style | Habit, always on | If an attack misses you by less than **1 m**, your next skill costs **50%** qi | Also works when an attack passes under you<br>Also heals **30%** of the damage you took in the last **2 s** |
| **Upstream Dash** | Carp Style | **Single target**, 6 m range. **Damage 1.8x**. **Balance damage 2x**. **14 qi** | **Dash 6 m** through an enemy attack and strike from behind. You are **Invincible** for **0.3 s** | You come out **3 m** above the enemy<br>The enemy takes **Pull** and moves with you |
| **Whirlpool Sweep** | Carp Style | **AoE**, 4 m radius. **AoE damage 2.8x**. **Balance damage 3.4x**. **24 qi** | Sweep all around you. A whirlpool, **4 m radius**, stays for **5 s** and Redirects attacks inside it 90 degrees to the left | The whirlpool follows the last enemy you hit<br>Step into it to **Dash 8 m** where you look |
| **Seven Carp Formation** | Carp Style | **Single target**, the attacker. **Damage 0.9x**. **Balance damage 0.5x** (per carp, 7 carp). **38 qi** | Call 7 carp for **10 s**. Each time an enemy attacks you, 1 carp hits him | After **10 s**, all carp left strike 1 enemy<br>Each carp left after **10 s** restores **2 qi** |
| **Leap over the Dragon Gate** | Carp Style | **AoE**, 5 m radius. **AoE damage 18x**. **Balance damage 15x**. **Full Intent** | **Leap 12 m** through a gate of water. For **8 s** each skill also sends out a wave: **AoE**, **6 m line**, **2x damage** | The waves apply **Burn**<br>The gate falls on the enemy behind it for **4x damage** |
| **Upstream Heart** | Carp Style | Habit, always on | Dodge toward an enemy to restore **3 qi** | After 2 such dodges in a row, your next strike deals **2x damage**<br>Dodging sideways around him restores **1.5 qi** |
| **Seven Quill Volley** | Quill Boar Style | **AoE**, 10 m cone. **AoE damage 2x**. **Balance damage 2x** (all 7 quills). **14 qi** | Fire 7 quills that stick in enemies. The next heavy attack on an enemy sets his quills off for the balance damage | After **3 s** the quills fly back to you through all enemies for the same damage<br>Quills apply **2 Bleed** |
| **Wall Breaking Charge** | Quill Boar Style | **AoE**, 9 m line. **AoE damage 3x**. **Balance damage 4.2x**. **24 qi** | **Dash 9 m**. Light attacks cannot stop you. Enemies you push into a wall take **Knockdown** | You can turn once during the **Dash**<br>Let go of the key to stop. The enemy takes **Knockback 6 m** |
| **Mud Armour Roll** | Quill Boar Style | No damage. **24 qi** | Cover yourself in mud for **10 s**. The next 3 hits deal no damage | Each hit deals **1x AoE damage** back, **3 m radius**<br>Also removes **Burn** and **Venom** from you |
| **Ten Thousand Quills** | Quill Boar Style | **AoE**, 12 m radius. **AoE damage 22x**. **Balance damage 15x**. **Full Intent** | Fire quills in all directions. Quills already in enemies go off too | A ring of quills stays for **8 s**: **AoE**, **5 m radius**, **1x damage** per second<br>Each quill already in an enemy adds **1x damage** |
| **Iron Bristle Hide** | Quill Boar Style | Habit, always on | Enemies who hit you from within **3 m** take **0.5x damage** | Also works against attacks from behind<br>Also **Knockback 1 m** |
| **Silver Dust Cloud** | Moth Style | **AoE**, 2 m radius. No damage. **14 qi** | Throw a cloud that stays for **4 s**. **Redirect** the first attack of each enemy in it to where you stood **1 s** ago | The cloud follows you at **2 m** per second<br>Any flame ignites it: **Burn** to all enemies inside |
| **Ghost Eye Wings** | Moth Style | **AoE**, 6 m cone, behind you. **AoE damage 1.6x**. **Balance damage 3x**. **24 qi** | Open your wings to apply **Fear** for **2 s** to all enemies behind you | Enemies who back into an obstacle take **Knockdown**<br>Works to the front instead, on 1 enemy |
| **Lure of the Flame** | Moth Style | **Single target**, 15 m range. No damage. **24 qi** | Mark 1 enemy within **15 m** for **4 s**. All missiles and thrown things within **12 m** **Redirect** to him | Common enemies within **6 m** also take **Pull 3 m** toward him<br>He takes **Burn** if 3 or more things hit him |
| **Ten Thousand Wings** | Moth Style | **AoE**, 4 m radius. **AoE damage 21x**. **Balance damage 17x**. **Full Intent** | Become **Invincible** for **2 s**. Then **Blink** to an enemy within **12 m** and strike all around you | You choose the enemy<br>Heal **3%** per enemy hit |
| **Moth Shadow Step** | Moth Style | Habit, always on | Your first **Dash** after a skill passes through enemies | A strike within **1 s** after it counts as a strike from behind<br>Also works after the last strike of your combo |
| **Cicada Song** | Cicada Style | **AoE**, 8 m radius. No damage. **14 qi** | Keep the key pressed to sing for **6 qi** per second. Missiles around you are **50%** slower and attacks **25%** slower. Bosses: **10%** | You can move while you sing<br>Stop within **0.2 s** of an enemy attack to deal **3x balance damage** |
| **Three Thunder Drum** | Cicada Style | **AoE**, 3 m, 5 m and 7 m radius. **AoE damage 3.6x**. **Balance damage 3.4x** (all 3 beats). **24 qi** | Keep the key pressed to drum up to 3 times, each beat wider than the last | The third beat causes **Knockdown**<br>Combo strikes in time with the drum deal **1.5x damage** |
| **Falling Shell Strike** | Cicada Style | **AoE**, 2 m radius. **AoE damage 4.8x**. **Balance damage 6.6x**. **38 qi** | **Leap 8 m**. Your shell falls on the enemy | The shell falls a second time for **50% damage**<br>Strike in the air to land with the shell for **1x** more damage |
| **Ten Thousand Cicadas Cry** | Cicada Style | **AoE**, 15 m radius. **AoE damage 18x**. **Balance damage 19x**. **Full Intent** | Hit all enemies around you. For **4 s**, **Interrupt** the next attack of each | Each **Interrupt** restores **5 qi**<br>Enemies who do not attack in these **4 s** take **4x damage** |
| **Cicada Shell Body** | Cicada Style | Habit, always on | Once every **10 s**, a hit cannot **Interrupt** your skill | That skill ends **2x** as fast<br>You end that skill **2 m** behind the attacker |
| **Ant Swarm Bite** | Ant Style | **Single target**, 10 m range. **Damage 2.8x**. **Balance damage 2x**. **14 qi** | Send ants at 1 enemy. They deal their damage after **6 s**. Each attack he makes removes **20%** of them | Ants removed this way restore **1 qi** each time<br>Ants removed this way go to the next enemy within **4 m** |
| **Rising Hill Stance** | Ant Style | **AoE**, 2 m radius, within 10 m. **AoE damage 2x**. **Balance damage 4x**. **24 qi** | Raise a hill, **2 m** high, for **6 s**. Enemies on it take **Launch** | It collapses at the end: **Knockdown**<br>Leaps from the hill go **2x** as far |
| **Mountain Lifting Throw** | Ant Style | **AoE**, 3 m radius, within 12 m. **AoE damage 4.8x**. **Balance damage 6.8x**. **38 qi** | Lift the enemy, rock or bell in front of you and throw it **up to 12 m** | It rolls on for **6 m** and hits everything in its way<br>It breaks: **50% AoE damage**, **6 m radius** |
| **Thousand Mile Dam Break** | Ant Style | **AoE**, 20 m radius. **AoE damage 20x**. **Balance damage 18x**. **Full Intent** | Crack the ground to every enemy around you: **Knockdown** | **Knockdown** lasts **3 s**<br>All cracks go to 1 enemy for **1.5x damage** |
| **Ant Colony Breathing** | Ant Style | Habit, always on | Each different skill in a fight lowers the qi cost of the next by **5%**, **up to 25%** | A finisher counts as 2 skills<br>After 5 skills, restore **20 qi** and start again |
| **Still Heart Counter** | Mantis and White Crane | **Single target**, 4 m range. **Damage 5.6x**. **Balance damage 5.6x**. **38 qi** | Face 1 enemy for **up to 5 s**. If he attacks, or when you let go, you strike first | Each second of waiting adds **20% damage**<br>Other enemies who come within **3 m** are hit instead |
| **River Overturning Torrent** | Golden Toad and Carp | **AoE**, 14 m line. **AoE damage 4.4x**. **Balance damage 5.6x**. **38 qi** | Spit a river. Enemies and missiles take **Knockback** to its end | You **Dash** along the river<br>The river flows back: **Pull** to you |
| **Wave Treading Step** | Carp and White Crane | **Multi-target**, 8 m range, 5 enemies. **Damage 1.3x**. **Balance damage 0.8x** (per Leap, up to 5). **38 qi** | **Leap** from enemy to enemy, up to 5 times. Keep the key pressed to go on | A lone enemy is hit 3 times<br>The last **Leap** deals **2x damage** |
| **Three Strikes of Darkness** | Moth and Cicada | **Single target**, 4 m range. **Damage 5.6x**. **Balance damage 5x** (all 3 strikes). **38 qi** | Strike 3 times from sides you choose. You are **Unseen** in between | Enemies about to attack glow<br>If you choose no side, the third strike kills 1 common enemy |
| **Moving Mountain Charge** | Quill Boar and Ant | **AoE**, 12 m line. **AoE damage 4.4x**. **Balance damage 6x**. **38 qi** | Push a wall of earth **12 m**: **Knockback** to its end. Then it falls: **Knockdown** | Let go of the key to let it fall early<br>You run on top of the wall |
| **Echoing Valley Stance** | Golden Toad and Cicada | **Single target**, the same place. Copies your attack at 50% damage. **38 qi** | For **4 s** an echo repeats everything you do **1 s** later for **50% damage** from the same place | It repeats it in reverse order<br>Your last skin repeats it, with its own rule |
<!-- /trail skills -->

The same as data is in [`trail_skills.csv`](data/beasts/trail_skills.csv). Where a trail begins and what it asks is in [`trails.csv`](data/beasts/trails.csv).

- **Steps.** From tier 2 on, every second level gives a step. A trail has ten: each piece is one, and each pair of twists is one. They come in an order in which something new to **do** is never more than two steps away. Steps never spoil, so whoever only fights loses nothing.
- **A real choice.** There is always more open than you have steps for. At the ending you have learned a little under half, and only near tier 20 nearly everything.
- **Wear** any three skills, one finisher and one habit from any trail or from your own beast, and change them at any shrine. Each starter has three skills and a finisher of its own from the start ([`own_skills.csv`](data/beasts/own_skills.csv)).
- **Your body makes them yours.** A leap counts as your dodge and a settle as your stillness. So a spider's leap leaves a thread, a tiger in a stance gains strokes, and a snake keeps its coils while it throws. The same Quaking Toad Drop is a different tool in five bodies.
- **T spends a full bar of intent,** filled as for people. The blow at a kneeling enemy is called Last Stroke for both, and is something else.
- **After the ending trails cross.** Two finished ones meet in a skill that neither holds: **Still Heart Counter** (Mantis and White Crane, tier 11), **River Overturning Torrent** (Golden Toad and Carp, tier 12), **Wave Treading Step** (Carp and White Crane, tier 13), **Three Strikes of Darkness** (Moth and Cicada, tier 14), **Moving Mountain Charge** (Quill Boar and Ant, tier 15), **Echoing Valley Stance** (Golden Toad and Cicada, tier 16).

**Skills that come with a form.** The Black Iron and the White Jade Python have a set of their own, built in Unreal and not yet played by phish. Later forms take over the skills of the python they came from, so not every form needs a set. The four shared ones of the snake stay open to all.

<!-- form skills -->
| Form | Key | Skill | Labels | What it does |
|---|---|---|---|---|
| Black Iron Python | 1 | **Iron Tail Drop** | **AoE**, 7.5 m line, 3 m wide. **AoE damage 3.8x**. **Balance damage 4.4x**. **12 qi** | Raise your tail and drop it on all enemies in a line |
| Black Iron Python | 2 | **Closing Ring** | **AoE**, 4 m radius. **AoE damage 2.4x**. **Balance damage 2.6x**. **16 qi** | Run a ring around all enemies near you and **Pull** them into one heap, **1.5 m** wide |
| Black Iron Python | 3 | **Mountain Plough** | **AoE**, 11 m line. **AoE damage 2x** (4x if a wall is in the way). **12 qi** | **Dash 11 m**, take all enemies in your way along and end with **Knockback 5 m** |
| Black Iron Python | T | **Mount Tai Falls** | **AoE**, 5.5 m radius. **AoE damage 12x**. **Balance damage 16x**. **Full Intent** | Rise **5 m** and fall on all enemies around you. They move at **30%** speed while you rise |
| White Jade Python | 1 | **Silk Thread Strike** | **Multi-target**, 4 enemies. **Damage 2.6x** (a lone enemy is hit 2 times). **12 qi** | **Dash** through **up to 4 enemies** while **Invincible**, then pull tight |
| White Jade Python | 2 | **Jade Mirror Scales** | **Single target**, the attacker. **Balance damage 5.5x** (plus 2x the damage of his attack, 3 attacks). **12 qi** | For **5 s**, give back up to 3 attacks. Each heals you **2%** |
| White Jade Python | 3 | **Golden Cicada Skin** | **AoE**, 3 m radius. **AoE damage 2x** (when the skin bursts). **20 qi** | Slip away and leave a **Decoy** for **2.6 s** or 3 hits. Enemies within **12 m** attack it. Then it bursts |
| White Jade Python | T | **White Rainbow Pierces the Sun** | **Multi-target**, 5 enemies. **Damage 4.6x** (per enemy, half to those beside them. A lone enemy is hit 3 times). **Full Intent** | **Leap** onto **up to 5 enemies**, one after the other. The others move at **30%** speed |
<!-- /form skills -->

In the test fights white wins more easily than black against groups, by more than the 5% that its grade allows. It stays so until phish has played both.

**Numbers.** 1x is one basic cut, 10 damage. A skill deals about 2.2 times its qi, damage and half the balance damage added, and less if it does something else as well. All of them are starting values from paper: nobody has played one.

**Limits** ([`rules.json`](data/beasts/rules.json)): skills can stop, turn or fool a boss once in ten seconds, and after that they only hurt. Saves count into the one save of ten seconds. Only the largest discount counts, and nothing costs less than half. Heavy blows go through every settle.

**Is that enough between tiers 5 and 10?** In some 14 hours come 25 steps, 3 evolutions, 2 growths, 5 gifts of the chapters and human form: about one new thing in 23 minutes, with a mark at every level in between. People get a step at every level, so a beast has fewer and leans on marks and forms for the rest. If that feels thin when played, let every level give a step and add trails.
**After tier 10 it is thinner:** about one new thing in 45 minutes, so the further climb needs its new regions, as for people. Ideas for later trails: thunder beast, pangolin, cormorant, tortoise. At tier 9, when animals have bodies again, those whose trails you finished could come to look at you.

## The five starters

| | Snake | Fox | Tiger | Spider | Bird |
|---|---|---|---|---|---|
| **You are** | One long line that gets round things | The one they believe in | The one they are not looking at | Someone who draws a room and fights in it | A purse full of height |
| **The heart** | Hold Strike to **coil** round an enemy and squeeze him. His health runs out, he struggles, his friends come | Guard leaves a **false fox**. They strike at it, and really hit each other | Lie low outside an enemy's gaze: three **strokes** appear on your brow. The pounce spends them | Every dodge leaves a **thread**. Up to five turns round an enemy, then pull | The further you **fall** on an enemy, the harder. Keep Jump pressed to win the height back |
| **Good at** | One enemy, held | Crowds | One great blow | Preparing the ground | Choosing the moment |
| **Bad at** | Packs and archers | A lone enemy, being caught | Hurry, many eyes | Fire, heavy blows cut the threads | The ground, archers |
| **Question it asks** | Hold on, or let go? | Where must I stand so that his blow goes through them? | When does he look away? | Pull now, or one turn more? | How high dare I go? |

Same buttons as the swordsman: strike, held strike, guard, dodge, jump, three skills, finisher.

**One press, one move.** phish played the first snake on 2026-12-24 and turned down the second click for the squeeze: "make it all a long click and watch the hp bar drain". So no beast has to press the same key again, or in time, to finish a move. It is one tap, or one long press that ends when you let go.

### Snake

Its body follows the exact path of its head, so everything it does is a line round something. There are four ways of fighting, and a form deepens the way it stands on:

| Way | How it fights | What grows |
|---|---|---|
| **Venom** | Apply Venom, which deals damage each time the enemy attacks | More actions set off Venom, and it spreads |
| **Grip** | Wrap around an enemy and Squeeze him with one long press. In most forms each struggle wraps you around him 1 more time | You hold heavier enemies, and up to 4 at once |
| **Shadow** | Strike while Unseen to wrap around an enemy or apply Venom at once | More ways to become Unseen in a fight |
| **Water** | While you touch water, gain 30% length and wrap around enemies 1 more time | You make pools and rain yourself |

**Tier 2**, after about 15 minutes

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Pit Viper** | Hatchling Snake | common | Kill 3 enemies with Venom from more than 5 m away | Bite out of your coiled guard to apply **3 Venom**. The stacks go off at the target's next move<br>Bite: **Single target**, 3.2 m range. **Damage 0.8x**. **Balance damage 0.8x** | You are **30%** shorter |
| **Python** | Hatchling Snake | common | Squeeze 3 enemies to death | Each struggle **wraps you around the enemy 1 more time**, up to 3 times (**2.2x damage** per second). The third time shakes all enemies within **3 m**<br>Squeeze: **Single target**, the enemy you hold. **Damage 2.2x** (per second, wrapped around him 3 times). Third Wrap: **AoE**, 3 m radius. **Balance damage 2x** | Your dodge is **33%** shorter |
| **Grass Snake** | Hatchling Snake | common | Defeat 1 enemy who never saw you | Lie still for **0.5 s** in grass or shadow to become **Unseen**, even in a fight. Your strike then **wraps around the enemy 1 time** (**0.75x damage** per second) | Your bites apply no **Venom** |

**Tier 3**, after about 55 minutes

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Five-Step Viper** | Pit Viper | common | Trigger 20 stacks of Venom | Enemies also trigger **1 Venom** with every 5 steps they walk | Your **Venom** deals **50% damage** to enemies who stand still |
| **Green Bamboo Viper** | Pit Viper, Grass Snake | rare | Strike 5 enemies from a bamboo or post before they see you | Strike from a bamboo or post with **2 m** more reach, apply **2 Venom**, then **Leap** back up. Kills with this strike make no sound<br>Bite: **Single target**, 5.2 m range, from above. **Damage 0.8x**. **Balance damage 0.8x** | Your bites deal **25%** less damage on open ground |
| **Black Iron Python** | Python | common | Stay wrapped around enemies for 30 s in total | Move at **4 m**/s with the enemy you hold and run him into the others. He takes **50% damage** from your **Squeeze** while you move<br>Drag: **Multi-target**, enemies the held one hits. **Damage 0.6x**. **Balance damage 2.4x** | You sprint **20%** slower |
| **White Jade Python** | Python | rare | Let enemies hit the one you hold 5 times | Once per hold, catch an attack without taking damage and heal **2%**. Your next **Squeeze** gives it back to all enemies within **3.5 m**<br>Squeeze: **Single target**, the enemy you hold. **Damage 1.9x** (per second, wrapped around him 3 times). Returned Attack: **AoE**, 3.5 m radius. 50% of the damage of the attack you caught | Enemies see you from **50%** farther away |
| **Azure Water Snake** | Python, Grass Snake | common | Strike 10 enemies while you touch water | Spit a pool of water, **3 m** wide. While you touch water, gain **30%** length and **wrap around enemies 1 more time** | On dry ground you **wrap around enemies 1 time** fewer |
| **Shadow Snake** | Grass Snake | common | Strike 10 enemies from behind | When an enemy dies, the others lose sight of you for **2.5 s**. Each pulse of your **Squeeze** applies **1 Venom** | You can **wrap around an enemy only 2 times** |

**Tier 5**, after about 4 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Silver-Banded Snake** | Five-Step Viper, Green Bamboo Viper | common | Block or deflect 15 attacks from enemies with Venom | Apply **1 Venom** to any enemy who hits you, whom you **wrap** around or who crosses your trail | Herbs heal you **33%** less |
| **Thousand-Pound Python** | Black Iron Python, White Jade Python | common | Squeeze 15 enemies to death while wrapped around them 3 times | While you **Squeeze** an enemy, you also bite the nearest other enemy once per second<br>Bite: **Single target**, 3.2 m range. **Damage 0.8x**. **Balance damage 0.8x** (per second) | You cannot dodge while you hold an enemy |
| **Phantom Snake** | Shadow Snake, Green Bamboo Viper | common | Bite back within 2 s of a dodge, 15 times | Press Guard to leave a **Decoy** and become **Unseen** for **1.5 s**. The **Decoy** lasts **3 s** or 1 hit | You cannot block |
| **Blade-Devouring Python** | Black Iron Python | common | Hit 3 enemies with one Iron Tail Drop, 5 times | Take a weapon or kill an enemy to gain 1 Blade, up to 6. Hundred Blades Return throws them all<br>Hundred Blades Return: **Multi-target**, 12 m range. **Damage 1.2x**. **Balance damage 1x** (per Blade) | Without enemies who carry weapons you gain only 1 Blade every **5 s** |
| **Soaring Serpent** | Shadow Snake, Green Bamboo Viper, Azure Water Snake | rare | Swing between bamboos 3 times without touching the ground | Jump to leave a ring of mist in the air for **4 s**. **Wrap** around it to hang, then strike down or **Leap 8 m**. Up to 3 rings | After 3 rings, wait **4 s** for the next |
| **Black Rain Serpent** | Azure Water Snake, Shadow Snake | common | Defeat 8 enemies while you are in water, or by dragging them in | Every third strike leaves a pool, **3 m** wide, for **6 s**. You are **Unseen** while you lie in a pool | You take **25%** more damage from fire and lightning |
| **Assassin Viper** | Five-Step Viper, Green Bamboo Viper, Shadow Snake | great | In one fight, defeat 3 enemies before any of them attacks you | Dodge past an enemy to become **Unseen** for **1 s**. A bite in the back applies **3 Venom** and kills common enemies below **50%** health<br>Bite: **Single target**, 3.2 m range, from behind. **Damage 0.8x**. **Balance damage 0.8x** | You deal **25%** less damage from the front |
| **Two-Headed Snake** | White Jade Python, Shadow Snake | great | In one fight, deflect 2 enemies within 3 s, 3 times | Your second head bites enemies **within 1.5 m** of it by itself, also while you hold an enemy<br>Bite: **Single target**, 3.2 m range. **Damage 0.8x**. **Balance damage 0.8x**. Squeeze: **Single target**, the enemy you hold. **Damage 1.9x** (per second, wrapped around him 3 times) | Both heads take full damage |

**Tier 7**, after about 9 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **King Cobra** | Silver-Banded Snake, Assassin Viper | common | Kill 25 enemies with Venom | When an enemy with **Venom** dies, his remaining stacks move to the nearest enemy within **6 m**<br>Venom: **Single target**, 6 m range. Moves the remaining stacks | Your neck takes **25%** more damage |
| **Molten Iron Python** | Thousand-Pound Python, Blade-Devouring Python | common | Kill 3 enemies with one Hundred Blades Return, 5 times | **Wrap** around heavy enemies as you do around light ones. They and enemies who stand on your trail take **Burn**<br>Shattered Statue: **Single target**, 9 m line. **Damage 4x**. **Balance damage 5x** | In water or rain your enemies take no **Burn** |
| **Midnight Snake** | Phantom Snake, Soaring Serpent, Black Rain Serpent, Assassin Viper | common | Strike 30 enemies who have lost sight of you | For each second **Unseen**, your next strike applies **1 Venom** or **wraps around the enemy 1 more time**, up to 3 times (**2.2x damage** per second). Also works on bosses | You cannot be **Unseen** in lamplight |
| **River Serpent** | Black Rain Serpent, Soaring Serpent | rare | Defeat a whole band without leaving the water, 3 times | While you touch water, take no damage from 1 attack every **10 s** and **wrap around the attacker 1 time** (**0.75x damage** per second) | On dry ground you are **30%** shorter |
| **House Guardian Snake** | Silver-Banded Snake, Two-Headed Snake | common | Block 10 arrows with your coiled guard | Lie in a ring for **0.5 s**. The ring moves with you for **8 s**, stops missiles and **wraps 1 time** around enemies who enter (**0.75x damage** per second)<br>Ring: **AoE**, 3 m radius. Wraps around them 1 time: 0.75x damage per second | Your bites deal **15%** less damage outside the ring |
| **Four-Legged Python** | Thousand-Pound Python, Two-Headed Snake, Blade-Devouring Python | rare | Throw 5 different kinds of enemy against a wall or post | Run up walls while you hold an enemy, **up to 8 m** high. Let go to drop him: **Knockdown**<br>Drop: **Single target**, the enemy you hold. **Damage 0.6x**. **Balance damage 0.5x** (per metre, up to 8 m) | You need **0.8 s** to **wrap** around an enemy instead of **0.45 s** |
| **Red Thread Snake** | Phantom Snake, Assassin Viper | great | Defeat 3 bands in a row without any enemy seeing another fall | Dodge into an enemy to hide in his sleeve, **Unseen**, for **up to 2 s**. Leave it behind any enemy he passes within **2 m** | While you hide, attacks that hit him also hit you |

**Tier 9**, after about 15 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Silver Needle Snake** | King Cobra, Midnight Snake, Red Thread Snake | common | Open 25 fights with a strike while Unseen or from your coiled guard | Strike while **Unseen** or from your coiled guard to pierce **up to 3 enemies** in a line and apply your **Venom** to each. A lone enemy is hit twice<br>Bite: **Multi-target**, 6 m line, 3 enemies. **Damage 0.8x**. **Balance damage 0.8x** | After this strike you cannot be **Unseen** for **3 s** |
| **Thousand-Skin Python** | Molten Iron Python, River Serpent, House Guardian Snake, Four-Legged Python | common | Throw 25 enemies you hold into other enemies | Let go of an enemy to leave your skin **wrapped** around him. It goes on with your **Squeeze** for **4 s**<br>Squeeze: **Single target**, the enemy you hold. **Damage 1.2x** (per second, wrapped around him 2 times. 1 time: 0.75x) | You take **25%** more damage until the skin is gone |
| **Lamp-Devouring Serpent** | Midnight Snake, Red Thread Snake | rare | Put out 12 lamps and defeat an enemy in each dark place | When an enemy dies, darkness covers **7 m** around him for **3 s**. You are **Unseen** inside it<br>Darkness: **AoE**, 7 m radius. No damage | You cannot be **Unseen** for **5 s** after eating a lamp |
| **Mountain-Devouring Serpent** | Molten Iron Python, Four-Legged Python | rare | Shatter 4 iron statues with one Iron Tail Drop, 5 times | Swallow common enemies below **30%** health while you hold them, up to 5. Heal **3%** for each. Spit out their bones to empty your belly<br>Bones After Three Years: **AoE**, 5 m radius. **AoE damage 3x**. **Balance damage 5x** (and 1.2x more for each enemy swallowed) | Each enemy in your belly makes you **10%** slower |
| **Flood Dragon** | River Serpent | rare | Swim the gorge river from end to end without leaving the water | While you stand in a pool, you **wrap** around enemies from **4 m** farther away, and an arm of water holds 1 more enemy for **4 s** | On dry ground you are **30%** shorter |
| **Nine-Headed Serpent** | King Cobra, House Guardian Snake | great | Defeat 3 enemies with Venom within 3 s | Bite **3 enemies** at once. **Wrap** around **4 enemies** at once. **Venom** spreads between all enemies you hold<br>Bite: **Multi-target**, 3.2 m range, 3 enemies. **Damage 0.8x**. **Balance damage 0.8x** | You can **wrap around each enemy only 1 time** |

**Tier 12**, after about 25 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Mystic Black Serpent** | Silver Needle Snake, Lamp-Devouring Serpent, Nine-Headed Serpent | common | Strike 40 enemies who have Venom | At **3 Venom**, **Redirect** the enemy's next attack to where you stood **1 s** ago. Then all **3 stacks** go off at once | The enemy at **3 Venom** attacks at once |
| **Mountain-Coiling Python** | Thousand-Skin Python, Mountain-Devouring Serpent, Flood Dragon | common | Hold 2 enemies at once, 20 times | **Wrap** around an enemy next to a post or wall to **Root** him there for **8 s** without you. Up to **3 enemies** at once | If 1 enemy breaks free, all of them do |
| **Horned Flood Dragon** | Flood Dragon, Thousand-Skin Python | rare | Leap out of water, seize an enemy and drag him back in, 10 times | **Leap** from pool to pool, **up to 25 m**. An enemy you hold comes with you | Without a pool in sight your dodge is **50%** shorter |
| **Poison Marsh Serpent** | Nine-Headed Serpent, Mountain-Devouring Serpent | rare | Defeat 15 enemies who stand in your pools | When an enemy with **Venom** dies, a marsh **4 m** wide appears for **6 s**. Enemies in it are **30%** slower and gain **1 Venom** per second<br>Marsh: **AoE**, 2 m radius. 1 Venom per second | You cannot heal on dry ground |
| **Moonless Viper** | Silver Needle Snake, Lamp-Devouring Serpent | great | Clear 5 camps without resting and without being seen | After a kill while **Unseen**, **Blink** behind another enemy within **12 m**. Lone enemy: a last-moment dodge does the same, once every **10 s** | While enemies can see you, you deal **33%** less damage |

**Tier 15**, after about 37 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Ancient Long Serpent** | Mountain-Coiling Python, Horned Flood Dragon, Poison Marsh Serpent | common | Wrap around 30 enemies who try to climb over your body | Your body is a wall. It **wraps 1 time** around enemies who climb over it (**0.75x damage** per second) | You need **0.6 s** to turn around |
| **Ashen Serpent** | Mystic Black Serpent, Moonless Viper | common | Trip 30 enemies who chase you across your own trail | Leave a line of ash for **10 s** wherever you crawl. Enemies who cross it take **Knockdown**, each of them once<br>Ash Line: **AoE**, along the line. **AoE damage 1.4x**. **Balance damage 2x** | You are only **0.6 m** long |
| **Crimson Eye Serpent** | Mystic Black Serpent, Moonless Viper, Poison Marsh Serpent | rare | Defeat the Last Lamplighter again with every lamp put out | Keep Guard pressed to close your eyes: enemies see only **3 m** far, and each attack by an enemy triggers **2x** as much **Venom** | With closed eyes you see only enemies who move |
| **Hornless Dragon** | Horned Flood Dragon, Mountain-Coiling Python | great | In one storm, deflect 3 lightning bolts without leaving the water | Rain counts as water. Swim through it, **up to 30 m** high | Without rain, or under a roof, you cannot fly |

**Tier 18**, after about 51 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Thousand-Faced Serpent** | Ancient Long Serpent, Ashen Serpent, Crimson Eye Serpent, Hornless Dragon | common | Win 1 fight in each of 6 old skins | Before a fight, choose the rule of any common or rare form you have been. It replaces 1 of your 2 rules | This form adds no rule of its own |
| **Earth-Coiling Python** | Ancient Long Serpent | rare | In one boss fight, hold him through 5 struggles and finish him while you hold him | Your body grows into a ring **20 m** wide. Each struggle shrinks it by **2 m**. It **wraps 1 time** around whoever touches it (**0.75x damage** per second)<br>Ring: **AoE**, edge of the ring, 10 m radius. Wraps around them 1 time: 0.75x damage per second | You cannot leave the ring either |
| **Torch Dragon** | Crimson Eye Serpent, Ashen Serpent | legend | Defeat 3 bosses in a row without using herbs | Close your eyes to become **Unseen** for **up to 4 s**. Open them to set off all **Venom** within **20 m** at once and heal **1%** per stack<br>Daybreak: **AoE**, 20 m radius. Sets off all Venom | You can never use herbs |
| **True Dragon** | Hornless Dragon | legend | In one storm, deflect 5 lightning bolts, then leap the highest waterfall while holding an enemy | Fly in rain that you bring yourself. Keep Strike pressed to **Dash 15 m** through all enemies and **wrap around each 1 time** (**0.75x damage** per second)<br>Dragon Dash: **AoE**, 15 m line. **AoE damage 7x**. **Balance damage 3.4x** | After each **Dash** your throat takes **2x damage** for **0.8 s** |

Five of 864 ways through:

- **The assassin:** Grass Snake → Shadow Snake → Assassin Viper → Red Thread Snake → Silver Needle Snake → Moonless Viper → Crimson Eye Serpent → Torch Dragon
- **The dragon:** Python → Azure Water Snake → Black Rain Serpent → River Serpent → Flood Dragon → Horned Flood Dragon → Hornless Dragon → True Dragon
- **The giant:** Python → Black Iron Python → Blade-Devouring Python → Molten Iron Python → Mountain-Devouring Serpent → Mountain-Coiling Python → Ancient Long Serpent → Earth-Coiling Python
- **The poisoner:** Pit Viper → Five-Step Viper → Silver-Banded Snake → King Cobra → Nine-Headed Serpent → Poison Marsh Serpent → Crimson Eye Serpent → Torch Dragon
- **The white one:** Python → White Jade Python → Two-Headed Snake → Four-Legged Python → Thousand-Skin Python → Horned Flood Dragon → Hornless Dragon → True Dragon

**A long body** ([`rules.json`](data/beasts/rules.json), `snakeBody`). It grows from 0.5 to 20 m and passes 8 m at tier 7, but length is a look and reach is a number: in a fight at most 11 m is drawn and the rest fades out. Full length is for travel, shrines and the shedding.

*The other four, as drafted before. Bodies II to V open at tiers 2, 5, 9 and 15.*

### Fox

Every enemy has one place where he believes you are, and a thin line shows it. The fox moves that place with an illusion. An illusion left at the last moment always works.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| I | **Wild Fox** | the first form | You begin in this form | Press Guard to **Dash 3.2 m** and leave a **Decoy** at your spot for **6 s**. Attacks on it hit other enemies in the way at **90%** |
| II | **Spotted Fox** | Wild Fox | Make 1 enemy hit another | Leave **up to 2 Decoys**. Each runs on in your direction at **9 m**/s, and enemies chase it. Attacks on it hit other enemies at **120%** |
| II | **Purple Fox** | Wild Fox | Hit 3 enemies with foxfire in one fight | Bite 4 times to throw foxfire: **Burn**. While it lasts, 1 other enemy attacks the target instead of you<br>Foxfire: **Single target**, 12 m range. **Damage 3.7x**. **Balance damage 3x** |
| II | **Black Fox** | Wild Fox | Make 1 stone guardian Kneel | **Hold** Guard to block in front, then let go to strike with your tail. Tap Guard to leave a **Decoy**<br>Tail Strike: **AoE**, 1.8 m wide, in front. **AoE damage 3.6x**. **Balance damage 3x** |
| III | **Skull Fox** | Spotted Fox, Purple Fox | Bow north above Lantern Town, then reach the quay without being hit | Take the shape of a defeated common enemy and use 1 of his attacks as Skill 2<br>Stolen Attack: **Single target + AoE**, 3 m radius. **Damage 4.6x**. **AoE damage 1.8x**. **Balance damage 5x**. **AoE balance damage 2x** |
| III | **Fire Pearl Fox** | Purple Fox, Black Fox | Light 1 beacon of the gorge with your foxfire | Keep the key pressed to send out a pearl, **up to 12 m** away. Let go to call it back through all enemies in between<br>Pearl: **AoE**, 2.5 m radius. **AoE damage 1.2x** (per second). Return: **Single target + AoE**, 12 m line. **Damage 4x**. **AoE damage 2x**. **Balance damage 3x**. **AoE balance damage 1.5x** |
| III | **Phantom Tiger Fox** | Spotted Fox, Black Fox | Lead 1 stone guardian into a group of 3 enemies | Walk forward to apply **Fear** to common enemies within **5 m** in front of you. Enemy attacks hit them at **110%**. Elites: **Delay 0.5 s** |
| III | **Ice River Fox** | Black Fox, Purple Fox, Spotted Fox | Reach the valley lake island on your own ice without breaking it | Dodge toward an enemy when his attack note peaks, **0.25 s** before the hit, to **Leap** onto his weapon for **1.5 s** and strike<br>Weapon Run: **Single target**, the attacker. **Damage 1.3x**. **Balance damage 2.2x** |
| IV | **Shadowless Fox** | Skull Fox, Phantom Tiger Fox | Defeat a group of 3 enemies while each chases a Decoy or sound | Stay **Unseen** even when you strike. Enemies attack where you last bit or landed. These attacks hit other enemies at **60%** and cost the attacker balance<br>Miss: **Single target**, the attacker. **Balance damage 2x** |
| IV | **Crimson-Winged Fox** | Fire Pearl Fox, Ice River Fox | Hit 3 enemies in one Leap before you land | **Leap** and fly for **3 s**, then dive. Your shadow is a **Decoy**, and attacks on it hit other enemies at **90%**<br>Dive: **Single target + AoE**, 3 m radius. **Damage 2.9x**. **AoE damage 1.4x**. **Balance damage 3x**. **AoE balance damage 1.5x** |
| IV | **Golden Chenghuang** | Phantom Tiger Fox, Ice River Fox | Carry Young Tao's load to the Bamboo Shrine without being hit | **Dash 6 m** through enemies: **Knockdown**. Keep the key pressed to **Dash** back as well. Attacks from behind miss you, except attacks on all sides<br>Charge: **Single target + AoE**, 6 m line. **Damage 2.5x**. **AoE damage 1.2x**. **Balance damage 4x**. **AoE balance damage 2x** |
| IV | **Hundred-Year Grey Fox** | Skull Fox, Fire Pearl Fox, Phantom Tiger Fox, Ice River Fox | Sleep once at the milestone where the road began | Tap Guard to set a mound. Tap Guard again within **20 m** to **Blink** to it and leave a **Decoy** at your spot |
| V | **Nine-Tailed Fox** | Crimson-Winged Fox, Golden Chenghuang | Trick 9 different kinds of enemy with Decoys | Bite 1 enemy to hit up to 9 others with your tails, 1 tail each. Each kill returns 1 lost tail<br>Nine Tails: **Multi-target**, 3 m radius, 9 enemies. **Damage 0.6x**. **Balance damage 0.6x** (per tail) |
| V | **Celestial Fox** | Shadowless Fox, Crimson-Winged Fox, Hundred-Year Grey Fox | Stand behind 1 fox copied by Mo Lin until he cuts it | Point at a lamp, rock or enemy to make it a **Decoy** for 1 enemy. Attacking it costs him balance<br>False Fox: **Single target**, 22 m range. **Balance damage 4x** |
| V | **Tailless Demon Fox** | Hundred-Year Grey Fox, Golden Chenghuang, Shadowless Fox | Make 1 boss miss you 5 times in one fight without Decoys | Sit still for **0.5 s** in front of an enemy. His next attack hits **2 m** behind you, and you strike back<br>Answer: **Single target**, the attacker. **Damage 1.8x**. **Balance damage 2.6x** |

### Tiger

The strongest single blow in the game and the weakest claws. A gaze is a fan on the ground, shown while you stalk. Bosses look away too: while they strike, their eyes are fixed on where you were.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| I | **Tiger Cub** | the first form | You begin in this form | Keep Guard pressed to stalk. Gain **1 Stroke** per **0.6 s** outside enemies' view, up to 3. Strike to pounce: **Leap 6 m**. Each Stroke adds **33%** of full damage<br>Pounce: **Single target**, 6 m range. **Damage 9.3x**. **Balance damage 8x** (with 3 Strokes) |
| II | **Blood Fang Tiger** | Tiger Cub | Defeat 3 pale wolves without resting | Kill with a pounce to act again at once and gain **1 Stroke**<br>Pounce: **Single target + AoE**, 3 m radius. **Damage 7.6x**. **AoE damage 1.5x**. **Balance damage 8x**. **AoE balance damage 1.6x** (with 3 Strokes) |
| II | **Bamboo Leopard** | Tiger Cub | Pounce on 1 enemy from a bamboo stem | Cling to stems, walls and eaves for **4 s**. Gain **1 Stroke** per **0.6 s** above an enemy, even in his view<br>Pounce: **Single target**, 6 m range. **Damage 8.7x**. **Balance damage 8x** (with 3 Strokes) |
| II | **Iron-Tailed Tiger** | Tiger Cub | Walk through the gate of Ferry Village | Use pounce, hip throw and tail strike in turn within **4 s**. Each hits with all your Strokes and spends 1<br>Pounce: **Single target**, 6 m range. **Damage 8.3x**. **Balance damage 8.4x** (with 3 Strokes) |
| III | **Ghost General Tiger** | Blood Fang Tiger, Bamboo Leopard | Defeat 1 White Sleeve Gang bandit and stay beside it for 5 s | Kill a common human with a pounce to raise his ghost, up to 3. Send a ghost **14 m** ahead as a **Decoy** for **3 s**<br>Pounce: **Single target**, 6 m range. **Damage 6.6x**. **Balance damage 8x** (with 3 Strokes) |
| III | **Yellow Hound Tiger** | Blood Fang Tiger, Bamboo Leopard, Iron-Tailed Tiger | Stand 5 s facing 1 enemy without being hit, then pounce on it | Sit in front of enemies. They ignore you until you strike. Gain **1 Stroke** per **0.6 s** in their view<br>Pounce: **Single target**, 6 m range. **Damage 6.3x**. **Balance damage 6.2x** (with 3 Strokes) |
| III | **Mountain Warden Tiger** | Bamboo Leopard, Iron-Tailed Tiger | Leave claw marks at 3 shrines | Claw a tree or post to claim territory within **14 m**. Inside, gain **1 Stroke** per **0.45 s** and **Leap** back to the mark<br>Pounce: **Single target**, 6 m range. **Damage 8.1x**. **Balance damage 8x** (with 3 Strokes) |
| III | **Righteous Tiger** | Iron-Tailed Tiger, Blood Fang Tiger | Carry 1 defeated pale wolf to Aunt Qiu's doorstep | Press Guard on a pounced enemy to spare him: he leaves the fight. Once per fight, a spared enemy takes a fatal hit for you<br>Pounce: **Single target**, 6 m range. **Damage 6.9x**. **Balance damage 8x** (with 3 Strokes) |
| IV | **Winged Fiend Tiger** | Ghost General Tiger, Yellow Hound Tiger | Defeat 1 boss after dropping below 33% health in the same fight | Pounce on an enemy with more health % than you to add **1 Stroke**<br>Pounce: **Single target + AoE**, 3 m radius. **Damage 9.2x**. **AoE damage 2.7x**. **Balance damage 8x**. **AoE balance damage 2.4x** (with 3 Strokes) |
| IV | **Iron Tusk Tiger** | Yellow Hound Tiger, Mountain Warden Tiger | Pounce on 1 attacking stone guardian 3 times in one fight | Pounce through walls, trees and enemies. You are **Unstoppable**, and each one you break adds **1 Stroke** to the next pounce<br>Pounce: **Single target + AoE**, 3 m radius. **Damage 11x**. **AoE damage 3.2x**. **Balance damage 10x**. **AoE balance damage 3x** (with 3 Strokes) |
| IV | **Overlord Tiger** | Mountain Warden Tiger, Righteous Tiger, Ghost General Tiger | Defeat 1 stone guardian before touching any weaker enemy near it | Walk toward the strongest enemy while he looks at you to gain **1 Stroke** per **2 m**<br>Pounce: **Single target**, 6 m range. **Damage 8.1x**. **Balance damage 8x** (with 3 Strokes) |
| IV | **White-Browed Tiger** | Ghost General Tiger, Yellow Hound Tiger, Mountain Warden Tiger, Righteous Tiger | Win 1 duel against a hidden master with at most 1 missed pounce | Lie in front of 1 enemy. He cannot attack for **3 s** while neither of you moves. His next attack hits that spot. Bosses: **1.5 s**<br>Pounce: **Single target**, 6 m range. **Damage 6.9x**. **Balance damage 8x** (with 3 Strokes) |
| V | **Mountain Lord Tiger** | Iron Tusk Tiger, Overlord Tiger, White-Browed Tiger | Make 10 attacks miss you in one fight without stalking | Gain **1 Stroke** for each attack within **12 m** that misses you, even while you stand still<br>Pounce: **Single target**, 6 m range. **Damage 9.7x**. **Balance damage 8x** (with 3 Strokes) |
| V | **Nine-Headed Tiger** | Winged Fiend Tiger, Overlord Tiger | Survive 1 storm without leaving a 7 m ring | Stalk to set a ring of **7 m radius**. Inside it, attack and deflect in 360°. Each enemy who crosses its edge gives **1 Stroke**<br>Pounce: **Single target**, 6 m range. **Damage 7.2x**. **Balance damage 8x** (with 3 Strokes) |
| V | **Boneless Phantom Tiger** | Winged Fiend Tiger, Iron Tusk Tiger, White-Browed Tiger | Dodge through 3 straight attacks in one fight | Stalk to be **Invincible** against straight attacks. Each pounce leaves a stripe, up to 7. The next pounce can start from any of them<br>Pounce: **Single target**, 6 m range. **Damage 7.4x**. **Balance damage 8x** (with 3 Strokes) |

### Spider

Threads need no aiming, their ends are where your body was. Turns show as bands round the enemy. A heavy blow cuts everything in its mark, so each one asks: pull now with 4 turns, or dodge past once more for a fifth? **For those who fear spiders** a round silk festival ball with ribbons replaces the body. It needs its own model and hop, so it is budgeted from the start or not promised.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| I | **Black Silk Spider** | the first form | You begin in this form | Dodge: **Dash 6 m** and leave a thread. It **wraps 1 time** around each enemy it touches, up to 5 times. Keep Strike pressed to **Squeeze** them all at once<br>Squeeze: **Multi-target**, all enemies in your threads. **Damage 5.4x**. **Balance damage 4.6x** (wrapped 5 times) |
| II | **Great Net Spider** | Black Silk Spider | Climb onto 1 of the fishing nets by the ferry | Cross 2 threads to tie a knot. It **wraps 2 times** around an enemy on it. You can keep 8 threads<br>Squeeze: **Multi-target**, all enemies in your threads. **Damage 6x**. **Balance damage 4.6x** (wrapped 5 times) |
| II | **Leaping Tiger Spider** | Black Silk Spider | Defeat 1 archer before it shoots 2 arrows | **Hold** Jump to **Leap up to 11 m** onto an enemy, **wrap** 1 thread around him and **Leap** back<br>Leap: **Single target**, 11 m range. **Damage 2.4x**. **Balance damage 1x**. Squeeze: **Multi-target**, all enemies in your threads. **Damage 5.4x**. **Balance damage 4x** (wrapped 3 times) |
| II | **Earth Gate Spider** | Black Silk Spider | Withstand 1 stone guardian slam without being moved, then strike before it recovers | Keep Guard pressed to crawl underground for **2 s**. Light attacks miss you. Come up under an enemy to **wrap him 2 times**<br>Ambush: **Single target**, the enemy above you. **Damage 2.8x**. **Balance damage 2x**. Squeeze: **Multi-target**, all enemies in your threads. **Damage 4.8x**. **Balance damage 4.6x** (wrapped 5 times) |
| III | **White Silk Mountain Spider** | Great Net Spider, Earth Gate Spider | Win 1 fight after a heavy attack has cut your threads | Dodge to hang a silk sheet **1.2 m** high. It stops arrows and light enemies. Run through it to heal **6%** health<br>Squeeze: **Multi-target**, all enemies in your threads. **Damage 6x**. **Balance damage 4.6x** (wrapped 5 times) |
| III | **Water Walking Spider** | Great Net Spider, Leaping Tiger Spider | Defeat 1 lake wraith while standing on water | Dodge to leave slick threads that **Redirect** an enemy's **Dash** into walls or enemies. An enemy hit takes **70%** of the attack<br>Squeeze: **Multi-target**, all enemies in your threads. **Damage 4.8x**. **Balance damage 4.6x** (wrapped 5 times) |
| III | **Cinnabar Tiger Spider** | Leaping Tiger Spider, Earth Gate Spider | Hit 3 enemies with 3 Leaps in a row | **Leap 11 m** from enemy to enemy, up to 5 times. Each hit leaves a double. **Squeeze**: all doubles **Leap** at once<br>Squeeze: **Single target + AoE**, 3 m radius. **Damage 8.2x**. **AoE damage 4.9x**. **Balance damage 5x**. **AoE balance damage 3x** (wrapped 5 times) |
| III | **White Jade Spider** | Earth Gate Spider, Great Net Spider, Leaping Tiger Spider | Hang under Uncle Dao's bridge for 10 s while he counts the planks | Dodge to leave a coin on the ground, a wall or an enemy, up to 3. Dodge toward one to **Blink** there<br>Squeeze: **Multi-target**, all enemies in your threads. **Damage 3.8x**. **Balance damage 4.6x** (wrapped 5 times) |
| IV | **Tiger Binding Sea Spider** | White Silk Mountain Spider, Water Walking Spider | Defeat 1 seal bearer within 8 m of where it woke | Your **Squeeze** also applies **Pull 4 m** toward the other end of the thread. Bosses too<br>Squeeze: **Multi-target**, all enemies in your threads. **Damage 6x**. **Balance damage 7x** (wrapped 5 times) |
| IV | **Seven-String Spider** | Cinnabar Tiger Spider, White Jade Spider, White Silk Mountain Spider | Win 1 duel against Zither Ghost Liu Wuxian | Strike to pluck a thread: short threads cut, long threads send a wave. Pluck 3 different lengths in a row to **Squeeze**<br>Pluck, short thread: **AoE**, 4 m line. **AoE damage 1x**. **Balance damage 0.6x**. Pluck, long thread: **AoE**, 10 m line. **AoE damage 1x**. **Balance damage 0.6x**. Squeeze: **Single target + AoE**, 3 m radius. **Damage 6.5x**. **AoE damage 4.6x**. **Balance damage 4.6x**. **AoE balance damage 3.2x** (wrapped 5 times) |
| IV | **Sword Silk Spider** | Cinnabar Tiger Spider, Water Walking Spider | Defeat 1 diving lamp moth with a thread | Dodge to leave a sharp thread. The faster an enemy runs through it, the more damage he takes<br>Sharp Thread: **Multi-target**, enemies who cross it. **Damage 0.2x**. **Balance damage 0.1x** (per 1 m/s of their speed). Squeeze: **Single target + AoE**, 3 m radius. **Damage 3.3x**. **AoE damage 1.3x**. **Balance damage 4.6x**. **AoE balance damage 1.8x** (wrapped 5 times) |
| IV | **Grey Wolf Spider** | White Silk Mountain Spider, Water Walking Spider, Cinnabar Tiger Spider, White Jade Spider | Spare 5 kneeling enemies | Dodge to leave 1 thread that cannot be cut. It **wraps 2 times** around an enemy who crosses it. Light enemies **Kneel** at **33%** health<br>Squeeze: **Multi-target**, all enemies in your threads. **Damage 4.8x**. **Balance damage 4.6x** (wrapped 5 times) |
| V | **Dragon Fighting Spider** | Tiger Binding Sea Spider, Sword Silk Spider | Deflect 3 lightning bolts in 1 storm | Hang on 2 threads. Draw back for **up to 1.1 s**, then **Leap** at an enemy and **wrap him 2 times**. Threads in your path come along<br>Sling Leap: **Single target + AoE**, 3 m radius. **Damage 7.1x**. **AoE damage 2.8x**. **Balance damage 4.6x**. **AoE balance damage 1.8x** (at full draw) |
| V | **Eight Trigram Spider** | Tiger Binding Sea Spider, Seven-String Spider, Grey Wolf Spider | Walk all 7 ice threads up to the Black Rock | Surround enemies with 3 threads to close a ring. Up to **3 enemies** inside are **wrapped** as often as the one who is **wrapped** most<br>Squeeze: **Single target + AoE**, 3 m radius. **Damage 5.3x**. **AoE damage 4.2x**. **Balance damage 4.6x**. **AoE balance damage 3.7x** (wrapped 5 times) |
| V | **Heavenly Silk Spider** | Grey Wolf Spider, Seven-String Spider, Sword Silk Spider | Return to Aunt Qiu's stall after the end of the story | **Leap** onto an enemy's hat, shoulder or sleeve. Keep the key pressed to cling and **Interrupt** his next attack. Elites: **Delay 0.25 s**<br>Squeeze: **Multi-target**, all enemies in your threads. **Damage 3.7x**. **Balance damage 4.6x** (wrapped 5 times) |

### Bird

A few wing-beats, given back by any perch. Enemies who are looked down on for too long raise their weapon, so: climb, go round, then fall. A plumb line shows where you would land.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| I | **Grey Sparrow** | the first form | You begin in this form | Climb with **2 wing-beats**. Strike to dive: **1x damage** plus **0.6x** per metre fallen. Keep Jump pressed to bounce back to **60%** height<br>Dive: **Single target**, where you land. **Damage 5x**. **Balance damage 3x** (from full height) |
| II | **Iron Claw Harrier** | Grey Sparrow | Defeat 1 archer with a dive from above | Dive on a light enemy to lift him with you. Let go to drop him. Enemies under him are hit too<br>Drop: **Single target + AoE**, 3 m radius. **Damage 3.7x**. **AoE damage 1.3x**. **Balance damage 3.4x**. **AoE balance damage 1.2x** (from full height) |
| II | **Black Swallow** | Grey Sparrow | Fly under the high gorge bridge, then hit 1 enemy without touching anything | Fly past an enemy to cut him: **1x damage** plus **0.25x** per **1 m**/s above **8 m**/s<br>Wing Cut: **Multi-target**, enemies within 2 m of your path. **Damage 3.2x**. **Balance damage 2.4x** (at full speed) |
| II | **Rain Calling Dove** | Grey Sparrow | Sing from the roof of the Wild Ferry inn | Keep Strike pressed to call twice: mark enemies within **7 m**, then **Interrupt** attacks that would land within **0.25 s**<br>Second Call: **AoE**, 7 m radius. **Balance damage 2.6x**. Dive: **Single target**, where you land. **Damage 3.6x**. **Balance damage 3x** (from full height) |
| III | **Ghost Owl** | Iron Claw Harrier, Black Swallow | Defeat 5 enemies who have not seen you | Call to reveal all enemies within **9 m**. An enemy who turns his head cannot guard against your dive<br>Dive: **Single target**, where you land. **Damage 5.2x**. **Balance damage 3x** (from full height) |
| III | **Iron Shell Sparrow** | Black Swallow, Rain Calling Dove | Fall from the high bridge into the gorge's river and sink | Rise on a bubble, then press Guard to dive in your shell. You are **Invincible** until your qi runs out. Opening the shell hits enemies around you<br>Shell Snap: **AoE**, 2 m radius. **AoE damage 3x**. **Balance damage 2x**. Dive: **Single target**, where you land. **Damage 4.2x**. **Balance damage 3x** (from full height) |
| III | **Star Bridge Magpie** | Rain Calling Dove, Black Swallow, Iron Claw Harrier | Cross the gorge on the backs of your shadow birds | **Hold** Jump for **0.5 s** in the air to build a nest, up to 2. Each nest is a perch<br>Dive: **Single target**, where you land. **Damage 5.2x**. **Balance damage 3x** (from full height) |
| III | **Azure Flame Crane** | Iron Claw Harrier, Rain Calling Dove | Fly through the fires of 3 beacons | Fly through a flame. For **12 s**, each wing-beat drops a fire, **1 m radius**, that lasts **3 s** and causes **Burn**<br>Dive: **Single target + AoE**, 3 m radius. **Damage 2.9x**. **AoE damage 1.7x**. **Balance damage 3x**. **AoE balance damage 1.8x** (from full height) |
| IV | **Paired Wing Bird** | Ghost Owl, Star Bridge Magpie | Defeat 2 enemies in 1 pass | Dive on an enemy while your other half dives from the opposite side. He can guard against only 1 of you<br>Dive: **Single target**, where you land. **Damage 5.2x**. **Balance damage 4x** (from full height) |
| IV | **Vengeful Jingwei** | Star Bridge Magpie, Iron Shell Sparrow | Drop 1 pebble into the black lake | Strike in the air to drop a stone. Stones on the ground **Stun 0.5 s**. 7 stones make a perch<br>Stone Drop: **Single target + AoE**, 3 m radius. **Damage 3.5x**. **AoE damage 1x**. **Balance damage 3x**. **AoE balance damage 0.9x** (from full height) |
| IV | **Mirage Clam** | Iron Shell Sparrow, Azure Flame Crane | Fall into the black lake of the Inkstone | Breathe a pavilion of mist for **10 s**, with floors at **3 m** and **6 m**. Enemies inside attack a **Decoy** and hit others at **70%**<br>Dive: **Single target**, where you land. **Damage 4.6x**. **Balance damage 3x** (from full height) |
| IV | **Double-Pupil Rooster** | Azure Flame Crane, Ghost Owl, Star Bridge Magpie, Iron Shell Sparrow | Make 1 guardian Kneel from the front | Shoot all your feathers. For **10 s** you cannot glide, run **10 m**/s and your ground combo deals **2x damage**<br>Feather Fan: **AoE**, 7 m cone. **AoE damage 3x**. **Balance damage 3x** |
| V | **Carefree Quail** | Vengeful Jingwei, Double-Pupil Rooster | Wear your first skin and defeat 1 boss of your own rank | Fly between enemies without spending wing-beats, **up to 3 m** high. Enemies who attack you hit each other at **60%**<br>Dive: **Single target**, where you land. **Damage 2.9x**. **Balance damage 2.2x** (from full height) |
| V | **Great Peng** | Mirage Clam, Paired Wing Bird | Glide from the Black Rock to the southern landing without a wing-beat | Every wing-beat hits all enemies below you. You do not need to dive<br>Wing-beat: **AoE**, 5 m radius, below you. **AoE damage 1.8x**. **Balance damage 1.6x** (every 0.55 s) |
| V | **Five-Coloured Phoenix** | Double-Pupil Rooster, Paired Wing Bird, Vengeful Jingwei, Mirage Clam | Sing beside each of the 3 who were spared | Use Strike, dodge, Guard, call and perch to light 5 plumes. Then sing: **Interrupt**<br>Phoenix Song: **Single target + AoE**, 12 m radius. **Damage 11x**. **AoE damage 7.5x**. **Balance damage 9x**. **AoE balance damage 6.3x** (with 5 plumes) |

**Look, trait, price and a line of lore for each are in [`forms.csv`](data/beasts/forms.csv).** The price matters: Torch Dragon, for example, can never use a herb.

## Tier by tier

| Tier | Name | New |
|---|---|---|
| 1 | Mortal Beast | You wake in the crate. You gain marks and the book of forms |
| 2 | Fierce Beast | Evolution: viper, python or grass snake. You keep the trait of your old form. Your old skin takes 1 lightning bolt in each storm. First trails: Mantis Style and Golden Toad Style |
| 3 | Awakened Beast | Evolution: the first colours. Coat patterns: 20 marks of one kind among your last 50 complete a pattern |
| 4 | Spirit Beast | First growth. Trust: a dog shows how much the people of a region trust you. People kneel to you from tier 2 on. Trail: Carp Style |
| 5 | Demon Beast | Evolution, and the first great forms. The sleeping court on the peak opens. Trail: White Crane Style |
| 6 | Great Demon | Second growth. You can take human form if you ask someone who trusts you. Trail: Quill Boar Style |
| 7 | Demon General | Evolution. The Unlit Tower in Lantern Gorge opens. Trail: Moth Style |
| 8 | Demon Lord | Third growth. Trail: Cicada Style |
| 9 | Demon King | Evolution: your body for the ending. You meet a rival who has followed your tracks since tier 5. The Black Rock in the lake opens. Trail: Ant Style |
| 10 | Demon Saint | Your Heavenly Eye opens, and you can read the word on the peak. The ending |
| 11 | Immortal Beast | You can wear 1 more trait of your choice. Two finished trails join in a new skill, and 1 more with each tier up to 16. From here every grade leaves a mark |
| 12 | Desolate Beast | Evolution. Regions you return to have 2 changes at once |
| 13 | Heavenly Beast | Once in each fight you can change into another of your forms. Hunters come for the form you wear most and prepare against it |
| 14 | Immortal Beast King | Defeat 3 bosses in a row, each in a different form |
| 15 | Immortal Beast Emperor | Evolution |
| 16 | Divine Beast | A new region, with crossings for beasts |
| 17 | Primordial Beast | Duels that end with the first clean strike |
| 18 | Divine Beast King | The last evolution, and the only legends. Your finisher shows your form at its full size |
| 19 | Divine Beast Emperor | You choose your own last fight: 3 rules, 1 boss and 1 place |
| 20 | Eternal Beast God | You leave your track on the stone of the peak, where people write a name |

The demon in your own shape comes when [`FATE.md`](FATE.md) sends it, as for people.

**Growths** fill the tiers between two evolutions. They come with the tier, change the starter's main move by one rule, and can be seen on the body. If a later form gives that move up, **the growth follows what replaced it**.

| | Tier 4 | Tier 6 | Tier 8 |
|---|---|---|---|
| Snake | **Shed Skin Escape:** When an enemy breaks free of your grip, he takes **Stun 1 s** | **Heat Sense:** The next enemy to attack glows, also through walls, within **15 m** | **Double Grip:** **Wrap** around **2 enemies** at once and **Squeeze** both. Each struggle slams them together for **1x damage** |
| Fox | **Second Voice:** When your **Decoy** is hit, the nearest enemy within **5 m** attacks it too | **Soot Mask:** While an enemy attacks your **Decoy**, you are **Unseen** until your next bite | **Shared Dream:** Balance damage to 1 enemy who attacked a **Decoy** in the last **3 s** also hits the others who did |
| Tiger | **White Ruff:** Attack out of a stalk with **3 Strokes** to apply **Fear** for **1 s** within **6 m** | **Night Eye:** Always see where enemies look, within **15 m**, even when you do not stalk | **Tiger Haul:** **Leap** off an enemy you pinned to throw him **6 m** for **2x damage** |
| Spider | **Clinging Foot:** Threads tied to a wall, tree or post stay until you use them | **Trembling Thread:** Enemies who touch a thread are visible through walls for **4 s** | **Twin Threads:** **Squeeze** with threads around **2 enemies** to **Pull** them into each other for **1x** more damage |
| Bird | **Proud Crest:** Land on a perch to keep enemies within **4 m** from guarding against your dive for **2 s** | **Night Feathers:** After gliding for **2 s**, your first dive counts as **Unseen** | **Silk Leash:** Fly past an enemy within **2 m** to **Pull** him behind you for **2 s** |

**What the chapters give** ([`JOURNEY.md`](JOURNEY.md), tiers 3 to 9) hangs on moves that every beast has: a strike out of a sprint, a blow from above, a last-moment dodge, a Last Stroke, the plain chain. So each gift is one rule for all beasts, with one
line of its own for the snake: [`kept.csv`](data/beasts/kept.csv). In Round Hills the snake already **is** the cord, so there the tie learns to hold without it. *"The cook ordered a snake sixty years ago. You are late."*

## Getting about

The gates open at the same ranks as for people, and each starter passes them in its own way: the snake swims the mist where the swordsman rides a sword, the spider lets silk into warm air, the tiger lends its stripes as planks. All forty are in
[`crossings.csv`](data/beasts/crossings.csv). **They belong to the starter and never to a form,** or a form would be a key and not a choice. All eight open within the first two tiers.

## People, heaven and human form

**Trust.** Every region is afraid of you until it has seen you do two good things: free it, let a kneeling enemy go, leave a herb on a doorstep. There is no meter. **There is a dog:** it barks, then watches, then sleeps against you. Fear changes where people stand, never what you can reach.
Killing somebody who has surrendered starts the count again. (An enemy who has only lost balance is an enemy.)

**Human form** is one more skin. From tier 6 a beast that has shed often enough can put a human one on for a while and take it off again. First somebody has to trust you with a name. **One thing always gives you away:** your eyes, or your shadow, which stays a beast's.

- It lets you sit at the table, walk among people and through human camps. **It opens nothing that stays shut otherwise,** and nobody ever demands it.
- There is no fighting in it. The first blow, given or taken, tears it off, with no bonus.
- Never asking is as good a life. The village puts a bowl on a stone for you, and it heals the same.
- *Somebody in this world put on a human skin and cannot get out.* That story is free to write.

**Sects.** No house of the sword takes a beast. The beggars take anybody, and it brings them only disadvantages, as always.

**Karma** is asked with the same three buttons. For the tiger, whoever it kills on his knees walks ahead of it and shouts that it is coming, so every camp is awake. Three herbs on his family's step send him home.

**Heaven.** The storms are the same, with two differences. A bolt or a mark strikes a small red ring under the body, the same size for all, so a long body is no worse off. And your old skin takes one bolt for you. Envy storms pass by whoever stands beside a person who trusts them: old stories tell of foxes hiding that way.
Heaven needs its own entry for beasts in the birth rules, since they choose no birth.

## Beasts and people together

**Last stage of the roadmap.** Until then keep only the cheap habits: marks, skins, traits and deeds belong to the hero, never to the world. Ideas that wait for it: a large beast carries a person, a small one lies round their neck, a friend answers the question of human form.

## Balance

`npx tsx tools/beasts.ts`, with other seeds than those the forms were tuned on:

- **Forms** (`fight`). Every form is a budget of damage, balance, reach and risk ([`budgets.csv`](data/beasts/budgets.csv)), played against six kinds of fight by a novice, a steady and a master bot. A common form should equal the swordsman, a rare one do 5% better, and so on. **Measured against its grade every form ends within 9%.** In single fights nine in ten lie between 0.81 and 1.26, and that spread is the point of having forms.
  How often bosses are floored was set by the bots of the browser game.
- **The one long press** costs the snake strength, because a squeeze no longer takes balance. In this model a third of that balance came back as damage, and its forms still need about 14% more damage than before to equal the swordsman. That is already in the budgets, and not in the built snake: play it first.
- **Coats** (`coat`). Marks do less than before, to leave room for the grades: from the weakest coat to the strongest it is 9% at level 50 and 13% at level 200. A coat gives clearly less than well-placed vessels do. That room belongs to grades, traits, growths and the choice of skin.
- **Conditions are not measured.** No bot does deeds, so how long each takes is a guess. A player has to say whether *great* really feels hard and *common* really fills by itself.
- **What it cannot show:** the model has no space, no hands and no second phase of a boss. It finds numbers that are far off, not whether anything is fun. The budgets are starting values, to be tuned again for each form that is really built.
- *Known weak spot:* Torch Dragon, which can use no herbs, loses to the first boss in the hands of a beginner one time in four. It cannot be had before tier 18.

## What it costs

**Looks are the small part.** A form may only need a new skin and still need a second body, a thing in the world, or enemies who do something new. So each form in the table has two tags, `Body` and `Work`. Both were judged by reading, not by building, and for the snake a critic set them higher than the designers did.

| | Body: skin | parts | own | Work: numbers and effects | own clips | a new system |
|---|---|---|---|---|---|---|
| Snake | 32 | 10 | 2 | 11 | 5 | 28 |
| Fox | 9 | 5 | 1 | 5 | 3 | 7 |
| Tiger | 11 | 3 | 1 | 7 | 4 | 4 |
| Spider | 15 | 0 | 0 | 7 | 2 | 6 |
| Bird | 9 | 1 | 5 | 5 | 2 | 8 |
| **All** | 76 | 19 | 9 | 35 | 16 | 53 |

Most of the snake's systems share parts: pools, a trail, being unseen, light, a skin that holds without you, and a decoy, each built once.

**The largest hidden bill is foes.** In the browser game a foe can only see, chase and hurt the one player. Foxes need foes who hit each other, tigers need a gaze, snakes need foes who can be held. If each beast reached into each foe, 21 foes times five starters would never end. So every foe answers the same few calls:

| Call | What | For | In the first bandit? |
|---|---|---|---|
| `Perceive` | Where a foe thinks its target is, where it looks, how awake it is, and how well lit its target is | Tiger, grass snake, every hiding form | yes |
| `Aim` | A foe strikes at a point it believes in and never at the hero itself. SetBelief moves that point for some seconds | Fox, mirage | yes |
| `Forget` | A foe loses its target, or finds it again | Grass snake, Shadowless Fox | later |
| `Intent` | An event as a blow begins: shape, target, time until it lands, heavy or not | Everybody | yes |
| `Interrupt` | A blow is delayed or broken off | Dove, tiger, hundred glad things | yes |
| `Seize` | Held by somebody at an anchor: wound, pinned, gripped, ridden, swallowed. Accepted, resisted or refused, and it strains, escapes, is let go | Snake, tiger, harrier | yes |
| `Displace` | Pushed or pulled along a way, with an answer for wall, edge and deep water | Horned Flood Dragon, usher, sea spider | yes |
| `Hit` | Damage and balance from anybody, another foe included | Fox, contrary, quail | yes |
| `Status` | What everybody can see on a foe: Venom, Burn, Bleed, Fear, and the others of the arts of people, under the same names (docs/WRITING.md, Fixed terms). Coil is ours: how often body or thread is wrapped around him, 0 to 5, counted apart from Root and Tether. Players read "wrapped around him 2 times" | Viper, purple fox, spider | later |
| `Nature` | Light, heavy or boss; which skeleton; whether it can kneel or be fooled; anchors for feet, waist, shoulder and weapon | Everybody | yes |
| `Missile` | Whatever flies has an owner, and can be caught, turned, slowed or drawn to somebody | Toad, moth, clam, house snake | later |
| `Witness` | A foe sees or hears another fall, and what it does then | Assassin, sleeve, moonless | later |
| `Travel` | Steps taken, where a foe wants to go, and ground it avoids | Five-pace viper, marsh, long serpent, a hedge of quills | later |
| `Leave` | Why it is gone: dead, spared, fled, swallowed, changed sides | Trust, swallower, ghosts' general | yes |

With that, a hold needs three weights (light, heavy, boss) and one "held" pose for each skeleton, not one for each foe.

**Traps to avoid**
- One skeleton for each starter, with every bone that any later form needs, frozen **before** the second mesh: jaw, horns, four feet, a second head.
- Traits listen only to shared events (first hit, avoided, thrown back, kill, landed, main move begins and ends) and change numbers or start one listed effect. If a skin cannot use a trait, the book says "sleeps in this skin". A bot runs every pair.
- The cicada change comes last. Its skin is chosen and loaded at the shrine, it is refused while something is held, and one routine lets go of everything the old form had placed. Shrine swaps come long before it.
- The spider's silk ball, for those who fear spiders, is a second body. Promise it with the spider or not at all.
- Crossings: build only those that a region needs, on one shared move, "travel along a line", dressed differently.

**What trails cost.** Each starter needs four gestures, each cut into start, hold and end, and three great poses, once. After that a trail is rules and effects: some of it plain numbers, but across all eight trails some 20 small systems, by a rough count.
Seven of the skills name one in the column `NewSystem`, and the finishers, lures and lingering ground need more. Forms with a body of their own use one clip for all four gestures. For the first playable snake: its own four skills, then Mantis, which needs almost only calls that the first bandit already answers. Then Toad, the answer to archers, Carp and Moth.
Those four and the snake's own take 44 steps, and the ending comes after 40. Until more are built the choice is only the order, and what to wear.

**Order of making.** Each step can be played by phish.

| | Step | |
|---|---|---|
| 1 | The hatchling crawls round bamboo | the proof |
| 2 | Wind and struggle with one bandit, through the calls above | the proof |
| 3 | Three bandits, the throw, the Python. **Is coiling fun? If not, stop here and try another beast** | the proof |
| 4 | **White Jade Python** (blows stored while holding), then **Black Iron Python** (dragging). Same mesh, other skin. **Do these two play differently? If not, colours have failed, and there should be fewer, larger forms** | right after |
| 5 | Venom, then the Pit Viper | valley |
| 6 | Being unseen, then Grass Snake and **Shadow Snake** | valley |
| 7 | **Assassin Viper:** venom and being unseen together. That is phish's first wish whole: eight forms, three new systems | valley |
| 8 | Marks, book, conditions, shrine swaps, one trait. The coat as a plain list first, then on the hide. Until here forms open by their condition alone, without gates | valley |
| 9 | Wolf, archer, guardian and abbot through the same calls: the whole valley as a snake | valley |
| 10 | Five-Step Viper, Azure Water Snake, Thousand-Pound Python. From here on one trail beside each step: Mantis, Toad, Carp, Moth | |
| 11 | The rest of tier 5, trust, human form as talk only, the growths | |
| 12 | Tiers 7 and 9 along the two ways that are loved most, the small ending | |
| 13 | Fox to its second body, tiger to its second body. Then on with the one that plays better | |

**The honest promise** (older than [`SNAKE_PATH`](beasts/SNAKE_PATH.md), which counts): eight snakes first, then the snake to tier 5 with 18 forms, then on to the ending along the ways that are fun. Tiers 12 to 18, and the other starters beyond their first two bodies, are a store of ideas until then.
Fox and tiger may share a four-legged skeleton and its walking, not their attacks. The bird comes last: five own bodies, its own camera, and foes that answer it.
**Cut first:** Nine-Headed Serpent, Red Thread Snake, Four-Legged Python, Earth-Coiling Python, Thousand-Faced Serpent, crossed trails, Crane, Quill Boar, Cicada and Ant, the cicada change, the trait of choice, late bodies of the later starters. **Never cut:** the questions after steps 3 and 4, the calls, conditions that are always shown, old skins.

## Open

1. Is coiling fun? Everything on the snake's side rests on it, and the proof answers it.
2. Marks, a coat, grades, traits, growths and trails: too much to keep in mind? The three sentences at the top must be enough to play well.
3. The weights of deeds are guesses. They are right when an ordinary player ends a level with about a fifth of each kind.
4. Is +5, +10 and +15% felt at all? If not, make a form's own move stronger, not the whole.
5. Is hiding strong enough against a boss, and too strong against camps? The shadow way has to be tested first.
6. Tier names and a few titles are drafts. No native reader has checked the Chinese, which stands only in the column `Han`.
7. The scene at tier 20, when a beast leaves its track on the stone instead of a name.
8. Can a bot measure trails? The balance model does not know them yet. Until then each skill's worth follows from its price, about 2.2 times the qi in damage and half the balance, as for people.
9. Sources named in the papers, not found again by a second reader yet: Tiger Binding Sea Spider (《廣東通志》), Sword Silk Spider (《本草綱目》), Dragon Fighting Spider (《畿輔通志》 and 《仕隱齋涉筆》). Check them before anything is quoted.
10. The novel that phish named is very likely *Becoming the Doomsday Serpent*. We took its pace, small steps with a choice at each, and none of its forms or names: no white snake that grows horns, no crystal, no crown, no prince.
