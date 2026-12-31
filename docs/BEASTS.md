# The beast path

> **For snakes, read [the snake book](SNAKES.md) first.** The 44 snake forms below are the first list. phish replaced it on 30 December 2026, and what is built has other names and keys. This page stays for its ideas: levelling, marks, and the four other beasts.

*Fourth draft, 2026-12-23: the snake now grows in small steps, and stronger forms are harder to get, as phish asked. All names and texts for the player were written again after [`WRITING.md`](WRITING.md). The papers still use the older names. For the Unreal game, solo first. Nothing of it is built or played: numbers come from arithmetic and bots.
**The snake has 44 forms, eight of them are promised first.** Fox, tiger, spider and bird still have the 15 of the draft before, all equally strong, and get the snake's steps when their turn comes. See [What it costs](#what-it-costs).
Everything is also in [`data/beasts`](data/beasts/README.md). The papers in [`beasts/papers`](beasts/papers) are older than this page. The snake for the proof: [`SNAKE_PROOF`](beasts/SNAKE_PROOF.md).*

phish: "a monster path where you can be a monster like a snake with a different leveling path where the monster evolves at certain levels and conditions with lots of evolution options and monster specific traits
and skills ... different beast option starters that could all evolve in different directions depending on the conditions met". And later: "evolution from base snake to smth like shadow snake assasin viper, different color python like black or white, and you ned to fulfill certain conditions for each evolution
and the stronger the evolution option the harder the condition is to obtain, some hidden evolutions too but that maybe in the future. steady evolution, not immediately python to dragon".

## The idea

People in the painting were drawn with an outline, and an outline fixes a shape. Beasts were laid down as wash without one. Chinese painters call that method "boneless". **So a beast can become something else, and a person cannot.**

> A swordsman climbs by learning. **A beast climbs by changing shape, and it becomes what it does.**

Three sentences a player needs, and no more:

1. **Every level paints a mark on your hide,** and which one depends on how you fought.
2. **At a gate you evolve, a small step each time,** into any form whose condition you have met. The harder the condition, the stronger the form.
3. **You keep every skin,** and can wear any of them again at a shrine.

## Who you are

You wake in a crate on a porter's back. The tag says *glue stock*. The order is sixty years old: the house that sent it has shut its gate, and nobody told the porters. Young Tao feels the crate breathing, and for the first time in his life puts down a load.
The human story begins with a man who picks one up. This one begins with **the load that was put down**. The nameless porter is about too, always one step behind you, and you meet at dinner.

**Why you climb.** Beasts have no outline, so the white rubbed them out first. The birds went before anybody noticed. Each region is silent until its boss falls. Then you hear them again, frogs, crows, wild geese, **and see none**. A voice is only one coat of ink. So you go on:
on the blank sheet (tier 5) they leave tracks, from the soot (7) they get shadows, with the glue (8) those shadows no longer fade at dawn, at the inkstone (9) they come to drink and have bodies. The word on the peak is a track that they can follow home.

**The ending.** Same peak, same word, no brush: this time nobody's hair is taken. Tao dots one eye with his thumb, the beast sees the strokes lying on the peak, runs them, and leaves the word as a **track**. Writing was first made from the tracks of birds and beasts. The second eye waits for tier 20.
There is no fox seductress and no White Snake.

**Why a beast is in each chapter** (tiers 3 to 9) stands in [`kept.csv`](data/beasts/kept.csv). For example: the monks who sweep the peak sweep *your* tracks, and a collector has put his seal on *your* hide.

## Levelling

**The same ladder:** 600 ranks, the same prices, the same might. Equals fight as equals, so beasts and people can share a world. A beast has no vessels, ways, swords, robes or manuals. It has this instead:

| Mark | Earned by | Each one in the coat | Twenty in the coat complete a pattern |
|---|---|---|---|
| **Fang** | Land strikes and make enemies kneel | +0.8% damage, but not for skills | Enemies kneel a third longer |
| **Hide** | Deflect and block, or take a blow without letting go of an enemy | -0.7% damage taken | Once between rests, you survive a fatal blow |
| **Shadow** | Dodge blows and strike enemies who have not seen you | +0.9% damage for 2 seconds after you dodge a blow | After a last-moment dodge you can dodge again at once |
| **Qi** | Use skills, venom, fire and song | +1% skill damage | Skills cost a quarter less qi |
| **Roam** | Find new ground, heights, waters and inscriptions, and hunt far from your last fight | +1.4% qi regained | Each kill restores 3% of your health |

- **A level paints the mark of what you did most.** Always, so the hide tells the truth. Each kind of deed has a weight ([`events.csv`](data/beasts/events.csv)), since a bite is quick and a new shore is rare.
- **The coat** is your last 50 marks, painted where you can see them. Older ones sink in: +0.5% health and +0.28% damage each, whatever their kind, up to 150 of them. Two patterns can be closed at once, never three. **That is the beast's build,** and it follows you when you change how you fight.
- **From tier 11 every grade paints a mark,** or changing your mind would take hours up there. At the very top each further level's worth of fighting still paints one.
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
- **Against one enemy,** rules that need a fallen enemy count each quarter of his health as one. A boss is fooled, turned or stopped once in ten seconds, by forms and skills together. Every snake can put 1 coil on a boss, for 3 seconds.

**Hidden forms, later.** The book keeps three blank pages. Rules for them: three clues in the world, each clearer; the condition is written out once it is half met; and a hidden form is strange, never the strongest, so nobody needs a wiki to be good. First ideas: a winged dragon that stores rain, a tiny crested snake whose bite nothing survives, a snake with one head and two bodies.

## Trails: what a beast learns

*Added when the climb became longer. Two critics, a player and a builder, took a first version apart. Nobody has played any of it.*

People learn the arts of the houses. No house takes a beast, and the animals who could teach it are gone. **But they left things behind:** an empty egg case, a scale under a bridge, the prints of one foot. Whoever follows such a trail to its end can do what that animal did.
Each trail is another answer to a blow, never the same skill in another colour.

| From tier | Trail | Its idea | Three skills, for keys 1, 2 and 3 | Finisher, on T | Habit |
|---|---|---|---|---|---|
| 2 | **Mantis Style** | Catch the enemy's weapon arm before he strikes | **Mantis Hook Hand** (throw) · **Twin Sickle Strike** (sweep) · **Swaying Branch Stance** (settle) | **Mantis Halts the Chariot** | Mantis Patience |
| 2 | **Golden Toad Style** | Swallow missiles and blows and spit them back | **Arrow Swallowing Breath** (settle) · **Quaking Toad Drop** (leap) · **Long Tongue Lash** (throw) | **Toad Swallows the Moon** | Iron Toad Hide |
| 4 | **Carp Style** | Dodge into the blow and come out behind it | **Upstream Dash** (leap) · **Whirlpool Sweep** (sweep) · **Seven Carp Formation** (throw) | **Leap over the Dragon Gate** | Upstream Heart |
| 5 | **White Crane Style** | Stand still, avoid the blow and strike one precise point | **Crane Beak Strike** (throw) · **White Wing Sweep** (sweep) · **Lone Crane Stance** (settle) | **Thousand Mile Crane Flight** | Crane Walks on Snow |
| 6 | **Quill Boar Style** | Make enemies pay for touching you | **Seven Quill Volley** (throw) · **Wall Breaking Charge** (leap) · **Mud Armour Roll** (settle) | **Ten Thousand Quills** | Iron Bristle Hide |
| 7 | **Moth Style** | Turn the enemy's eyes away from you | **Silver Dust Cloud** (throw) · **Ghost Eye Wings** (sweep) · **Lure of the Flame** (settle) | **Ten Thousand Wings** | Moth Shadow Step |
| 8 | **Cicada Style** | Stagger enemies with sound and slip out of your shell | **Cicada Song** (settle) · **Three Thunder Drum** (sweep) · **Falling Shell Strike** (leap) | **Ten Thousand Cicadas Cry** | Cicada Shell Body |
| 9 | **Ant Style** | Overcome one large enemy with many small bites | **Ant Swarm Bite** (throw) · **Rising Hill Stance** (settle) · **Mountain Lifting Throw** (sweep) | **Thousand Mile Dam Break** | Ant Colony Breathing |

What each one does, with two twists for each, is in [`trail_skills.csv`](data/beasts/trail_skills.csv). Where a trail begins and what it asks is in [`trails.csv`](data/beasts/trails.csv).

- **Steps.** From tier 2 on, every second level gives a step. A trail has ten: each piece is one, and each pair of twists is one. They come in an order in which something new to **do** is never more than two steps away. Steps never spoil, so whoever only fights loses nothing.
- **A real choice.** There is always more open than you have steps for. At the ending you have learned a little under half, and only near tier 20 nearly everything.
- **Wear** any three skills, one finisher and one habit from any trail or from your own beast, and change them at any shrine. Each starter has three skills and a finisher of its own from the start ([`own_skills.csv`](data/beasts/own_skills.csv)).
- **Your body makes them yours.** A leap counts as your dodge and a settle as your stillness. So a spider's leap leaves a thread, a tiger in a stance gains strokes, and a snake keeps its coils while it throws. The same Quaking Toad Drop is a different tool in five bodies.
- **T spends a full bar of intent,** filled as for people. The blow at a kneeling enemy is called Last Stroke for both, and is something else.
- **After the ending trails cross.** Two finished ones meet in a skill that neither holds: **Still Heart Counter** (Mantis and White Crane, tier 11), **River Overturning Torrent** (Golden Toad and Carp, tier 12), **Wave Treading Step** (Carp and White Crane, tier 13), **Three Strikes of Darkness** (Moth and Cicada, tier 14), **Moving Mountain Charge** (Quill Boar and Ant, tier 15), **Echoing Valley Stance** (Golden Toad and Cicada, tier 16).

**Limits** ([`rules.json`](data/beasts/rules.json)): skills can stop, turn or fool a boss once in ten seconds, and after that they only hurt. Saves count into the one save of ten seconds. Only the largest discount counts, and nothing costs less than half. Heavy blows go through every settle.

**Is that enough between tiers 5 and 10?** In some 14 hours come 25 steps, 3 evolutions, 2 growths, 5 gifts of the chapters and human form: about one new thing in 23 minutes, with a mark at every level in between. People get a step at every level, so a beast has fewer and leans on marks and forms for the rest. If that feels thin when played, let every level give a step and add trails.
**After tier 10 it is thinner:** about one new thing in 45 minutes, so the further climb needs its new regions, as for people. Ideas for later trails: thunder beast, pangolin, cormorant, tortoise. At tier 9, when animals have bodies again, those whose trails you finished could come to look at you.

## The five starters

| | Snake | Fox | Tiger | Spider | Bird |
|---|---|---|---|---|---|
| **You are** | One long line that gets round things | The one they believe in | The one they are not looking at | Someone who draws a room and fights in it | A purse full of height |
| **The heart** | Hold Strike to **coil** round an enemy. He struggles, you answer | Guard leaves a **false fox**. They strike at it, and really hit each other | Lie low outside an enemy's gaze: three **strokes** appear on your brow. The pounce spends them | Every dodge leaves a **thread**. Up to five turns round an enemy, then pull | The further you **fall** on an enemy, the harder. Jump at the moment of contact to win the height back |
| **Good at** | One enemy, held | Crowds | One great blow | Preparing the ground | Choosing the moment |
| **Bad at** | Packs and archers | A lone enemy, being caught | Hurry, many eyes | Fire, heavy blows cut the threads | The ground, archers |
| **Question it asks** | Hold on, or let go? | Where must I stand so that his blow goes through them? | When does he look away? | Pull now, or one turn more? | How high dare I go? |

Same buttons as the swordsman: strike, held strike, guard, dodge, jump, three skills, finisher.

### Snake

Its body follows the exact path of its head, so everything it does is a line round something. There are four ways of fighting, and a form deepens the way it stands on:

| Way | How it fights | What grows |
|---|---|---|
| **Venom** | Bite enemies and let the venom hurt them whenever they attack | More actions trigger venom, and it spreads to other enemies |
| **Coil** | Hold an enemy and grow stronger when he struggles | You hold heavier enemies, and more of them |
| **Shadow** | Strike enemies who cannot see you, and coil round them at once | You find more ways to vanish in a fight |
| **Water** | Fight in water, where your body is longer | You make pools and rain, and strike from them |

**Tier 2**, after about 15 minutes

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Pit Viper** | Hatchling Snake | common | Kill 3 enemies with venom while you are more than 5 metres away | You strike out of your coiled guard and sink both fangs in. The bite adds 3 stacks of venom that trigger on the enemy's next move | You are 2 metres shorter than other snakes |
| **Python** | Hatchling Snake | common | Squeeze an enemy 5 times while he struggles | You tighten your body whenever the enemy struggles. Each struggle adds 1 coil, up to 3, and costs him balance | Your dodge is a third shorter |
| **Grass Snake** | Hatchling Snake | common | Defeat 1 enemy who never saw you | You sink into the grass and vanish. Lie still in grass or shadow for half a second and enemies lose sight of you, even in a fight. Your next strike adds 1 coil by itself | Your bites carry no venom |

**Tier 3**, after about 55 minutes

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Five-Step Viper** | Pit Viper | common | Trigger 20 stacks of venom | You bite an enemy's ankle and let him walk. Every 5 steps he takes trigger 1 stack of his venom | Enemies who stand still take little damage from your venom |
| **Green Bamboo Viper** | Pit Viper, Grass Snake | rare | Strike 5 enemies from a bamboo or a post before they see you | You drop from the bamboo, bite, and spring back up. From any stem or post your strike reaches 2 metres further and adds 2 stacks of venom that trigger on the enemy's next move. Enemies killed this way make no sound | Your bites are weak on open ground |
| **Black Iron Python** | Python | common | Hold enemies in your coils for 60 seconds in total | You lock 3 coils round an enemy and drag him across the field. With 3 coils on him he cannot struggle. You can drag him for up to 6 seconds at half your speed. Anyone he is dragged into loses balance | You sprint slowly |
| **White Jade Python** | Python | rare | Swing the enemy you hold into another enemy's blow and then squeeze, 5 times | You take the blows of other enemies on your scales while you hold one of them. Up to 3 blows are stored. Your next squeeze releases them at everyone near and heals you a little | Enemies see you from much further away |
| **Azure Water Snake** | Python, Grass Snake | common | Strike 10 enemies while you touch water | You spit a stream of water that leaves a pool on the ground. While you touch water you are 2 metres longer and can hold 1 more coil | On dry ground you hold 1 coil fewer |
| **Shadow Snake** | Grass Snake | common | Strike 10 enemies from behind | You slide into an enemy's shadow and follow his steps. Within 2 metres behind him nobody sees you until you strike | You have a fifth less health |

**Tier 5**, after about 4 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Silver-Banded Snake** | Five-Step Viper, Green Bamboo Viper | common | Block or deflect 15 blows from poisoned enemies | You let venom seep out between your scales. Anyone who hits you, is held by you or crosses your trail gets 1 stack of venom | Herbs heal you a third less |
| **Thousand-Pound Python** | Black Iron Python, White Jade Python | common | Squeeze 15 enemies with 3 coils round them | You hold one enemy in your coils and keep biting. You can bite him or any other enemy within reach | You cannot dodge while you hold an enemy |
| **Phantom Snake** | Shadow Snake, Green Bamboo Viper | common | Bite back within 2 seconds of a dodge, 15 times | You slip aside and leave a phantom of yourself behind. Press Guard to make it. An enemy who strikes it loses sight of you | You cannot block |
| **Iron Hook Snake** | Black Iron Python, Azure Water Snake | common | Throw 5 enemies into water or off an edge | You lash out your tail and hook an enemy up to 7 metres away. The hook replaces your tail sweep. Light enemies are pulled into your first coil. Against heavy enemies you pull yourself to them | A hook that misses leaves you stuck for about 1 second |
| **Soaring Serpent** | Shadow Snake, Green Bamboo Viper, Azure Water Snake | rare | Swing between bamboos 3 times without touching the ground | You leap up and leave a ring of mist hanging in the air. For 4 seconds you can coil round it, hang from it, strike down from it or swing off it | After 3 rings you must wait 4 seconds |
| **Black Rain Serpent** | Azure Water Snake, Shadow Snake | rare | Defeat 8 enemies while you are in water, or drag them into it | You strike and dark water spills from your scales. Every third strike leaves a pool. Enemies cannot see you while you lie in one | Fire and lightning hurt you more |
| **Assassin Viper** | Five-Step Viper, Green Bamboo Viper, Shadow Snake | great | In one fight, defeat 3 enemies before any of them attacks you | You dodge past an enemy and bite him from behind. The dodge makes him lose sight of you for a moment. A bite in the back adds 3 stacks of venom that trigger on his next move, and it kills common enemies who are below half health | You do a quarter less damage from the front |
| **Two-Headed Snake** | White Jade Python, Shadow Snake | great | In one fight, deflect blows from 2 enemies within 3 seconds, 3 times | You turn, and your tail becomes your head. Dodge without a direction to switch ends wherever your tail lies. When one head deflects a blow, the other bites | Both necks can be hit for full damage |

**Tier 7**, after about 9 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **King Cobra** | Silver-Banded Snake, Assassin Viper | common | Kill 25 enemies with venom | You rise and spread your hood over the fallen. When a poisoned enemy dies, his remaining venom jumps to the nearest enemy | Your raised neck is easy to hit |
| **Iron Chain Python** | Thousand-Pound Python, Iron Hook Snake | common | Hold heavy enemies for 90 seconds in total | You throw your coils round a heavy enemy like an iron chain. You can hold heavy enemies, and their heavy blows add 1 coil. Their next blow comes later | Wide sweeping blows hit you for full damage |
| **Midnight Snake** | Phantom Snake, Soaring Serpent, Black Rain Serpent, Assassin Viper | common | Strike 30 enemies who have lost sight of you | You wait in the dark and gather your strength. Each second unseen adds 1 coil or 1 stack of venom to your next strike, up to 3. This also works on bosses | Lamplight reveals you |
| **River Serpent** | Black Rain Serpent, Iron Hook Snake, Soaring Serpent | rare | Defeat a whole band without leaving the water, 3 times | You let a blow wash you aside and coil round the attacker. While you are wet this happens by itself, once every 10 seconds, and you take no damage | On dry ground you are 2 metres shorter |
| **House Guardian Snake** | Silver-Banded Snake, Two-Headed Snake | common | Block 10 arrows with your coiled guard | You lie down in a ring, and after a moment the ring moves with you for 8 seconds. It stops missiles, and enemies who step inside get 1 coil | Your bites do 15% less damage outside the ring |
| **Four-Legged Python** | Thousand-Pound Python, Two-Headed Snake | rare | Throw 5 different kinds of enemy against a wall or a post | You seize an enemy and run straight up a wall with him. Let go at the top, and the fall hurts him more than a squeeze | Each of your coils takes 0.8 seconds to close |
| **Red Thread Snake** | Phantom Snake, Assassin Viper | great | Defeat 3 bands in a row without any enemy seeing another fall | You dart into an enemy's sleeve and hide there for 2 seconds. Dodge into him to do it. You can come out behind anyone he passes | While you hide, blows that hit him hit you too |

**Tier 9**, after about 15 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Silver Needle Snake** | King Cobra, Midnight Snake, Red Thread Snake | common | Open 25 fights with a strike from hiding or from your coiled guard | You shoot forward and pierce one enemy after another. A strike from hiding or from your coiled guard passes through up to 3 enemies and poisons each of them. A lone enemy is hit twice | Afterwards every enemy can see you |
| **Thousand-Skin Python** | Iron Chain Python, River Serpent, House Guardian Snake, Four-Legged Python | common | Throw 25 enemies you hold into other enemies | You slip out of your skin, and the skin keeps its grip on the enemy for 4 seconds. Let go of him to do it. When you squeeze, the skin squeezes too, however far away you are. If you squeeze the same enemy, both count | You take more damage until the skin is gone |
| **Lamp-Devouring Serpent** | Midnight Snake, Red Thread Snake | rare | Put out 12 lamps, and defeat an enemy in the dark each time | You swallow the light round a dying enemy. For 3 seconds everyone within 7 metres of him stands in the dark and cannot see you | You glow for a while after you eat a lamp |
| **Elephant-Devouring Python** | Iron Chain Python, Four-Legged Python | rare | Kill 5 enemies as large as a seal bearer while you hold them | You open your jaws and swallow a kneeling enemy whole. Your Last Stroke swallows a common enemy for up to 12 seconds. You can spit him at the others | While your belly is full you are a quarter slower and cannot jump |
| **Flood Dragon** | River Serpent | rare | Swim the gorge river from end to end, under every bridge, without leaving the water | You raise an arm of water out of a pool and wrap it round an enemy. It reaches 4 metres further than your body and holds him for you | On dry ground you are 3 metres shorter |
| **Nine-Headed Serpent** | King Cobra, House Guardian Snake | great | Defeat 3 poisoned enemies within 3 seconds | You strike with several heads at once. One bite hits 3 enemies, and one hold takes 4, with 1 coil each. Venom jumps between all of them | You can never hold more than 1 coil on any enemy |

**Tier 12**, after about 25 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Mystic Black Serpent** | Silver Needle Snake, Lamp-Devouring Serpent, Nine-Headed Serpent | common | Strike 40 poisoned enemies | You cloud an enemy's eyes with venom. At 3 stacks his next blow goes to the place where you stood a moment ago. Then all 3 stacks trigger together | The clouded enemy attacks at once |
| **Mountain-Coiling Python** | Thousand-Skin Python, Elephant-Devouring Python, Flood Dragon | common | Hold 2 enemies at once, 20 times | You bind an enemy to a post or a wall and leave him there. You can bind up to 3 enemies while you fight the others | If one binding is cut, all of them break |
| **Horned Flood Dragon** | Flood Dragon, Thousand-Skin Python | rare | Leap out of the water, seize an enemy and drag him back in, 10 times | You leap from one pool to another, as far as you can see. An enemy you hold comes with you | Without a pool in sight your dodge is short |
| **Poison Marsh Serpent** | Nine-Headed Serpent, Elephant-Devouring Python | rare | Defeat 15 enemies who stand in your pools | You turn the ground under a dying enemy into a poison marsh. This works when a poisoned enemy dies. The marsh slows everyone in it and adds 1 stack of venom | You cannot heal in any way on dry ground |
| **Moonless Viper** | Silver Needle Snake, Lamp-Devouring Serpent | great | Clear 5 camps without resting and without being seen | You kill one enemy and step out of the shadows behind the next. After an unseen kill you can appear behind another enemy within 12 metres. Against a lone enemy a last-moment dodge does the same, once every 10 seconds | Once enemies see you, you do a third less damage until you hide again |

**Tier 15**, after about 37 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Thousand-Foot Serpent** | Mountain-Coiling Python, Horned Flood Dragon, Poison Marsh Serpent | common | Coil round 30 enemies who try to climb over your body | You lay your body across the field like a wall. Enemies who climb over it get 1 coil | You need a moment to turn round |
| **Ashen Serpent** | Mystic Black Serpent, Moonless Viper | common | Trip 30 enemies who chase you across your own trail | You leave a line of ash wherever you crawl, and pull it tight. The line lasts 10 seconds and cuts every enemy it crosses | You are only 6 metres long |
| **Crimson Eye Serpent** | Mystic Black Serpent, Moonless Viper, Poison Marsh Serpent | rare | Defeat the Last Lamplighter again with every lamp put out | You shut your eyes, and night falls. Hold Guard to do it. Enemies hardly see you, and each attack by a poisoned enemy triggers twice as much venom | While your eyes are shut you see only enemies who move |
| **Hornless Dragon** | Horned Flood Dragon, Mountain-Coiling Python | great | In one storm, deflect 3 lightning bolts without leaving the water | You swim upward through the falling rain. Rain counts as water, so you can swim as high as it falls | Without rain, or under a roof, you cannot fly |

**Tier 18**, after about 51 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Hundred-Form Serpent** | Thousand-Foot Serpent, Ashen Serpent, Crimson Eye Serpent, Hornless Dragon | common | Win 1 fight in each of 6 old skins | You take on the strength of an old skin before the fight begins. Choose the rule of any common or rare form you have been. It replaces one of your two rules | Its own body adds no strength |
| **Earth-Coiling Python** | Thousand-Foot Serpent | rare | In one boss fight, squeeze during 5 struggles and land the last blow while you hold the boss | You close your body round the whole field. Each time an enemy struggles, the ring grows smaller. Whoever touches the edge gets 1 coil | You cannot leave the ring either |
| **Torch Dragon** | Crimson Eye Serpent, Ashen Serpent | legend | Defeat 3 bosses in a row without using herbs | You shut your eyes to bring the night and open them to bring the day. Night hides you. When day breaks, all venom on the field triggers at once and heals you | You can never use herbs |
| **True Dragon** | Hornless Dragon | legend | In one storm, deflect 5 lightning bolts from the gorge river, then leap its highest fall while holding an enemy | You fly through the enemy ranks in a storm of your own making. Hold Strike to pass through everyone in your way, then pull to coil round all of them at once | After each pass the reverse scale on your throat is exposed for about 1 second |

Five of 864 ways through:

- **The assassin:** Grass Snake → Shadow Snake → Assassin Viper → Red Thread Snake → Silver Needle Snake → Moonless Viper → Crimson Eye Serpent → Torch Dragon
- **The dragon:** Python → Azure Water Snake → Black Rain Serpent → River Serpent → Flood Dragon → Horned Flood Dragon → Hornless Dragon → True Dragon
- **The giant:** Python → Black Iron Python → Thousand-Pound Python → Iron Chain Python → Elephant-Devouring Python → Mountain-Coiling Python → Thousand-Foot Serpent → Earth-Coiling Python
- **The poisoner:** Pit Viper → Five-Step Viper → Silver-Banded Snake → King Cobra → Nine-Headed Serpent → Poison Marsh Serpent → Crimson Eye Serpent → Torch Dragon
- **The white one:** Python → White Jade Python → Two-Headed Snake → Four-Legged Python → Thousand-Skin Python → Horned Flood Dragon → Hornless Dragon → True Dragon

**A long body** ([`rules.json`](data/beasts/rules.json), `snakeBody`). It grows from 6 to 18 m, but length is a look and reach is a number: in a fight at most 10 m is drawn and the rest thins into ink. Full length is for travel, shrines and the shedding.

*The other four, as drafted before. Bodies II to V open at tiers 2, 5, 9 and 15.*

### Fox

Every enemy has one place where he believes you are, and a thin line shows it. The fox moves that place with an illusion. An illusion left at the last moment always works.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| II | **Spotted Fox** | Wild Fox | Make 1 enemy strike another | You turn aside, and your illusion keeps running the way you were going. Enemies chase it. You can leave 2 illusions at a time |
| II | **Purple Fox** | Wild Fox | Set foxfire on 3 enemies in one fight | You strike sparks from your tail and throw foxfire with every fourth bite. While an enemy burns, one other enemy mistakes him for you and attacks him |
| II | **Black Fox** | Wild Fox | Make 1 stone guardian kneel | You sweep your great tail in front of you and catch the blow. Hold Guard to block with it and release to strike. Tap Guard to leave an illusion as before |
| III | **Skull Fox** | Spotted Fox, Purple Fox | Bow to the north on the height over Lantern Town, then reach the quay without being hit | You press a fallen enemy's face over your own and rise in his shape. This gives you one of his attacks as your second skill. It works on common enemies only |
| III | **Fire Pearl Fox** | Purple Fox, Black Fox | Give your fire to 1 beacon of the gorge | You breathe out your inner core as a burning pearl. It hangs where you aim and burns enemies near it. Call it back, and it cuts through everyone between you and it |
| III | **Tiger Shadow Fox** | Spotted Fox, Black Fox | Lead 1 stone guardian into a group of 3 enemies | You walk forward with the shadow of a tiger at your back. Common enemies hesitate and give ground, so you can drive them off ledges or into another enemy's blow |
| III | **Ice River Fox** | Black Fox, Purple Fox, Spotted Fox | Cross the valley lake to the island on your own ice without breaking it | You leap onto the enemy's weapon and run up his arm. Each attack makes a rising note as he draws back. Dodge toward him when the note is highest to land on the weapon |
| IV | **Shadowless Fox** | Skull Fox, Tiger Shadow Fox | Defeat a group of 3 enemies, each while he chases an illusion or a sound | You vanish, and only your footprints show in the grass. Enemies must go by sound. Each bite or landing makes a noise, and they strike at the last place they heard you |
| IV | **Winged Drought Fox** | Fire Pearl Fox, Ice River Fox | Strike 3 enemies in one leap, before you touch the ground | You spread your wings and glide over the enemy. Your shadow on the ground acts as your illusion. Guide it across an enemy, and the others strike him |
| IV | **Horned Yellow Steed** | Tiger Shadow Fox, Ice River Fox | Carry Young Tao's load to the Bamboo Shrine without being hit | You charge through an enemy and knock him down, then wheel around and charge again. Enemies aim at a rider who is not there, so blows from behind pass over you. Attacks that strike all around you still hit |
| IV | **Grey Hill Fox** | Skull Fox, Fire Pearl Fox, Tiger Shadow Fox, Ice River Fox | Sleep once beside the milestone where the road began | You scratch up a small mound of earth and mark it as your home. Tap Guard to set it, and tap again within 20 metres to return to it at once. An illusion stays where you were |
| V | **Nine-Tailed Fox** | Winged Drought Fox, Horned Yellow Steed | Trick 9 different kinds of enemy with illusions | You bite one enemy while your nine tails lash out at the others. Each tail strikes a different enemy after your bites |
| V | **Celestial Fox** | Shadowless Fox, Winged Drought Fox, Grey Hill Fox | Stand behind 1 fox drawn by the Copyist and let his next stroke cut it | You lift a paw and point, and the enemy sees a fox where there is none. He attacks the lamp, rock or enemy you chose in place of you |
| V | **Tailless Fox** | Grey Hill Fox, Horned Yellow Steed, Shadowless Fox | Make 1 boss miss you 5 times in one fight without leaving an illusion | You sit down in front of the enemy and do not move. He takes you for an illusion and strikes at the empty ground behind you |

### Tiger

The strongest single blow in the game and the weakest claws. A gaze is a fan on the ground, shown while you stalk. Bosses look away too: while they strike, their eyes are fixed on where you were.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| II | **Third-Born Tiger** | Tiger Cub | Defeat 3 ink wolves without resting | You tear down one enemy and spring straight at the next. A pounce that kills lets you move again at once and leaves 1 stroke on your brow |
| II | **Bamboo Leopard** | Tiger Cub | Pounce on 1 enemy from a bamboo stem | You climb the bamboo and hang above the enemy's head. You can cling to stems, walls and eaves. Strokes appear while you hang over an enemy, even if he looks up |
| II | **Iron-Tailed Tiger** | Tiger Cub | Walk through the gate of Ferry Village | You pounce, heave the enemy off with your hips and lash him with your tail. Use the three moves in turn. Each one hits with all your strokes and spends only 1 |
| III | **Ghost General Tiger** | Third-Born Tiger, Bamboo Leopard | Defeat 1 bandit of the White Sleeve Gang and stay beside him for 5 seconds | You kill a man under your paws, and his ghost rises and walks before you. You can keep 3 ghosts. Send them ahead, and enemies look at them instead of you |
| III | **Dog-Faced Tiger** | Third-Born Tiger, Bamboo Leopard, Iron-Tailed Tiger | Stand in front of 1 enemy for 5 seconds without being hit, then pounce on him | You trot up to the enemy, sit down and wag your tail. Enemies take you for a dog and ignore you until you strike. Strokes appear while you stand in front of them |
| III | **Mountain Warden Tiger** | Bamboo Leopard, Iron-Tailed Tiger | Leave claw marks at 3 shrines | You rake your claws down a tree or a post and claim the ground around it. Your territory reaches 14 metres from the mark. Strokes appear faster inside it, and you can leap back to the mark |
| III | **Righteous Tiger** | Iron-Tailed Tiger, Third-Born Tiger | Carry 1 fallen ink wolf to Aunt Qiu's doorstep | You pin the enemy, then lift your paw and let him go. A spared enemy leaves the fight. Once in each fight, when you would fall, one of them takes the blow for you |
| IV | **Winged Fiend Tiger** | Ghost General Tiger, Dog-Faced Tiger | Defeat 1 boss after falling below a third of your health in the same fight | You beat your great wings and throw yourself on the enemy. If the enemy has a larger share of his health left than you, your pounce counts as 1 stroke more |
| IV | **Iron Tusk Tiger** | Dog-Faced Tiger, Mountain Warden Tiger | Pounce on a stone guardian 3 times in one fight while it is striking at you | You charge with lowered tusks and break through whatever stands in the way. Nothing can stop or turn your pounce. Each wall, tree or enemy you crash through adds 1 stroke to the next one |
| IV | **Tiger-Slaying Beast** | Mountain Warden Tiger, Righteous Tiger, Ghost General Tiger | Defeat 1 stone guardian before you touch any weaker enemy near it | You walk straight at the strongest enemy and hold his gaze. Strokes appear with every step you take toward him while he looks at you |
| IV | **White-Browed Tiger** | Ghost General Tiger, Dog-Faced Tiger, Mountain Warden Tiger, Righteous Tiger | Win 1 duel against a hidden master and miss no more than 1 pounce | You lie down before the enemy and stare into his eyes. He cannot attack until one of you moves. His next blow then lands where you lay |
| V | **Mountain Lord Tiger** | Iron Tusk Tiger, Tiger-Slaying Beast, White-Browed Tiger | Make 10 blows miss you in one fight without stalking | You walk through the fight in full view while the blows pass by. Each blow near you that misses adds 1 stroke, whether you stand, walk or stalk |
| V | **Nine-Headed Tiger** | Winged Fiend Tiger, Tiger-Slaying Beast | Survive 1 storm without leaving a ring of 7 metres | You plant your feet, and your nine heads watch every side. A ring appears on the ground around you. Inside it you can strike and heave in all directions, and each enemy who crosses the line adds 1 stroke |
| V | **Boneless Ink Tiger** | Winged Fiend Tiger, Iron Tusk Tiger, White-Browed Tiger | Slip through 3 straight blows in one fight | You drop low, and the spear passes between your stripes. Straight blows do not hurt you while you stalk. Each pounce leaves a stripe standing, and your next pounce can start from any of them |

### Spider

Threads need no aiming, their ends are where your body was. Turns show as bands round the enemy. A heavy blow cuts everything in its mark, so each one asks: pull now with 4 turns, or dodge past once more for a fifth? **For those who fear spiders** a round silk festival ball with ribbons replaces the body. It needs its own model and hop, so it is budgeted from the start or not promised.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| II | **Great Net Spider** | Joy Spider | Climb onto the fishing nets by the ferry | You cross one thread over another and tie them into a knot. An enemy on a knot takes 2 turns instead of 1. Up to 8 threads can stand at once |
| II | **Leaping Tiger Spider** | Joy Spider | Defeat 1 archer before he shoots a second arrow | You leap 11 metres onto an enemy with a single thread tied behind you. After the leap you can pull yourself back to where you started. Your dodge leaves no thread |
| II | **Earth Gate Spider** | Joy Spider | Withstand 1 slam of a stone guardian without giving ground, then strike before it recovers | You drop into a hole and pull a lid of earth shut above you. Hold Guard to crawl underground for up to 2 seconds, then come up beneath an enemy |
| III | **White Silk Mountain Spider** | Great Net Spider, Earth Gate Spider | Win 1 fight in which a heavy blow has cut your threads | You hang sheets of white silk across the field, and arrows stick in them. The sheets also stop small enemies. Run through your own silk to recover health |
| III | **Water Walking Spider** | Great Net Spider, Leaping Tiger Spider | Defeat 1 lake wraith while standing on water | You stretch a slick thread across an enemy's path, and he slides along it. An enemy who rushes into it is thrown off course, into a wall or another enemy |
| III | **Cinnabar Tiger Spider** | Leaping Tiger Spider, Earth Gate Spider | Hit 3 enemies with 3 leaps in a row | You leap from one enemy to the next, up to 5 times in a row. Each leap that hits lets you leap again at once and leaves a red double behind. Pull, and all the doubles leap together |
| III | **White Coin Spider** | Earth Gate Spider, Great Net Spider, Leaping Tiger Spider | Hang under the bridge until Uncle Dao has counted the planks past you | You slip aside and leave a white coin of silk behind. Every dodge leaves one on the ground, a wall or an enemy, and 3 can stay at once. Dodge towards a coin to come out of it |
| IV | **Tiger Binding Sea Spider** | White Silk Mountain Spider, Water Walking Spider | Defeat 1 seal bearer within 8 metres of where it woke | You haul on a rope of silk and drag the enemy across the ground. Even a boss is dragged 4 metres towards the other end of the rope |
| IV | **Seven-String Spider** | Cinnabar Tiger Spider, White Coin Spider, White Silk Mountain Spider | Win the duel against Zither Ghost Liu Wuxian | You pluck your threads like the strings of a zither. A short thread cuts at close range, and a long thread sends out a slow wave. Pluck 3 different lengths in a row to set off all turns at once |
| IV | **Sword Silk Spider** | Cinnabar Tiger Spider, Water Walking Spider | Defeat 1 diving paper moth with a thread | You draw a thread as sharp as a sword across the enemy's path. An enemy who rushes through it is cut, and the faster he runs, the deeper the wound |
| IV | **Grey Guest Spider** | White Silk Mountain Spider, Water Walking Spider, Cinnabar Tiger Spider, White Coin Spider | Spare 5 kneeling enemies | You trail a single thread that no blade can cut. An enemy who crosses it takes 2 turns. Small enemies surrender sooner |
| V | **Dragon Fighting Spider** | Tiger Binding Sea Spider, Sword Silk Spider | Throw back 3 lightning bolts in one storm | You hang between two threads, pull yourself back and shoot at the enemy like a stone from a sling. Every thread you pass on the way comes with you |
| V | **Eight Trigram Spider** | Tiger Binding Sea Spider, Seven-String Spider, Grey Guest Spider | Walk all 7 sketched lines up to the ink stick | You draw threads round your enemies until the ring closes. Three sides are enough. Up to 3 enemies inside all count as having the turns of the one who has most |
| V | **Hundred Joys Spider** | Grey Guest Spider, Seven-String Spider, Sword Silk Spider | Return to Aunt Qiu's stall after the end of the story | You jump onto the enemy and cling to his hat, shoulder or sleeve. When he raises an arm to strike, you stitch it to his robe and the blow fails |

### Bird

A few wing-beats, given back by any perch. Enemies who are looked down on for too long raise their weapon, so: climb, go round, then fall. A plumb line shows where you would land.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| II | **Iron Claw Harrier** | Tile Sparrow | Defeat 1 archer with a dive from above | You dive on a light enemy, seize him in your claws and carry him into the air. Let go, and the fall does the damage |
| II | **Black Swallow** | Tile Sparrow | Fly under the high bridge of the gorge, then hit 1 enemy without touching anything on the way | You skim past an enemy and slash him with your wing. Your speed counts as height, so a fast pass hits as hard as a long dive |
| II | **Rain Calling Dove** | Tile Sparrow | Sing from the roof of the Wild Ferry inn | You puff out your chest and call twice. The first call marks every enemy nearby. The second breaks any blow that is about to land |
| III | **Ghost Owl** | Iron Claw Harrier, Black Swallow | Defeat 5 enemies who have not seen you | You hoot in the dark and dive on whoever turns his head. The call shows you every enemy who listens. An enemy with his head turned cannot brace against your dive |
| III | **Sparrow Clam** | Black Swallow, Rain Calling Dove | Fall from the high bridge into the gorge's river and let yourself sink | You rise on a bubble, clap your shell shut and drop. While your qi lasts, nothing can hurt you inside the shell. When it opens, it snaps at enemies close by |
| III | **Star Bridge Magpie** | Rain Calling Dove, Black Swallow, Iron Claw Harrier | Cross the gorge on the backs of your ink birds | You weave a nest of twigs in the empty air and land on it. Hold Jump to build one. Up to 2 nests can hang at once, and each is a perch |
| III | **One-Legged Bifang** | Iron Claw Harrier, Rain Calling Dove | Fly through the fires of 3 beacons | You fly through a flame and your wings catch fire. Each wing-beat drops a burning feather, and the ground burns where it lands |
| IV | **Paired Wing Bird** | Ghost Owl, Star Bridge Magpie | Defeat 2 enemies in one pass | You dive from one side while your other half dives from the opposite side. Both hit at the same moment. The enemy can brace against only one of you |
| IV | **White-Beaked Jingwei** | Star Bridge Magpie, Sparrow Clam | Drop 1 pebble into the black lake | You drop a stone on the enemy from the air. The stones stay on the ground, and enemies stumble over them. A heap of 7 stones makes a perch |
| IV | **Mirage Clam** | Sparrow Clam, One-Legged Bifang | Fall into the black lake of the Inkstone | You breathe out a cloud, and it rises into a pavilion of mist. You can stand on its floors. Enemies inside strike at anything that looks like you |
| IV | **Double-Pupil Rooster** | One-Legged Bifang, Ghost Owl, Star Bridge Magpie, Sparrow Clam | Break a guardian's balance from the front | You spread your wings and shoot out all your feathers in a fan. For the next 10 seconds you are bare and fight best on the ground |
| V | **Marsh Quail** | White-Beaked Jingwei, Double-Pupil Rooster | Put on your first skin and defeat 1 boss of your own rank in it | You dart between the enemies' legs, and they hit each other when they strike at you. Your wing-beats never run out, but you cannot rise above 3 metres |
| V | **Great Peng** | Mirage Clam, Paired Wing Bird | Glide from the ink stick to the southern landing without 1 wing-beat | You beat your wings high above the field and crush everything in your shadow. Each wing-beat presses down on all enemies below. You do not need to dive |
| V | **Five-Coloured Phoenix** | Double-Pupil Rooster, Paired Wing Bird, White-Beaked Jingwei, Mirage Clam | Sing beside each of the 3 who were spared | You strike, dodge and call, and with each new move another tail plume lights up. When all 5 plumes are lit, you sing. A different move is needed for each plume |

**Look, trait, price and a line of lore for each are in [`forms.csv`](data/beasts/forms.csv).** The price matters: Torch Dragon, for example, can never use a herb.

## Tier by tier

| Tier | Name | New |
|---|---|---|
| 1 | Mortal Beast | You wake in the crate. You gain marks and the book of forms |
| 2 | First Shedding | Evolution: viper, python or grass snake. You keep the trait of your old form. Your old skin takes 1 lightning bolt in each storm. First trails: Mantis Style and Golden Toad Style |
| 3 | Awakened Spirit | Evolution: the first colours. Coat patterns: 20 marks of one kind among your last 50 complete a pattern |
| 4 | Spirit Beast | First growth. Trust: a dog shows how much the people of a region trust you. People kneel to you from tier 2 on. Trail: Carp Style |
| 5 | Spirit Markings | Evolution, and the first great forms. The blank sheet opens. Trail: White Crane Style |
| 6 | Human Form | Second growth. You can take human form if you ask someone who trusts you. Trail: Quill Boar Style |
| 7 | Night Eyes | Evolution. The land of soot opens. Trail: Moth Style |
| 8 | Inner Core | Third growth. Trail: Cicada Style |
| 9 | Demon General | Evolution: your body for the ending. You meet a rival who has followed your tracks since tier 5. The inkstone opens. Trail: Ant Style |
| 10 | Heavenly Eye | Young Tao paints your first eye, and you can read the word on the peak. The ending |
| 11 | Bloodline Awakening | You can wear 1 more trait of your choice. Two finished trails join in a new skill, and 1 more with each tier up to 16. From here every grade paints a mark |
| 12 | Mountain Guardian | Evolution. Repainted regions have two changes at once |
| 13 | Demon King | Once in each fight you can change into another of your forms. Hunters come for the form you wear most and prepare against it |
| 14 | Three Tribulations | Defeat 3 bosses in a row, each in a different form |
| 15 | Great Shedding | Evolution |
| 16 | Sea Crossing | A new region, with crossings for beasts |
| 17 | Demon Emperor | Duels that end with the first clean strike |
| 18 | True Body | The last evolution, and the only legends. Your finisher shows your form at its full size |
| 19 | Realm Breaking | You paint your own last fight and choose 3 rules, 1 boss and 1 place |
| 20 | Divine Beast | A friend paints your second eye, or you do it yourself over still water. Then you leave the scroll or stay |

The demon with your own bare outline comes when [`FATE.md`](FATE.md) sends it, as for people.

**Growths** fill the tiers between two evolutions. They come with the tier, change the starter's main move by one rule, and can be seen on the body. If a later form gives that move up, **the growth follows what replaced it**.

| | Tier 4 | Tier 6 | Tier 8 |
|---|---|---|---|
| Snake | **Shed Skin Escape:** An enemy who breaks your coils is left holding a ring of skin, and he staggers | **Heat Sense:** The enemy who will strike next glows, even behind you or behind a wall | **Double Coil:** You can coil round 2 enemies at once. Squeeze, and they are slammed together |
| Fox | **Second Voice:** Your illusion cries out when it is struck, and the nearest enemy turns to it as well | **Soot Mask:** While an enemy strikes at your illusion, nobody can see you until your next bite | **Shared Dream:** When one enemy tricked by an illusion loses balance, all enemies tricked by it lose the same |
| Tiger | **White Ruff:** When you rise from the grass with 3 strokes, common enemies step back | **Night Eye:** You always see on the ground where each enemy is looking, even when you do not stalk | **Tiger Haul:** When you leap off an enemy you have pinned, you throw him at the next one |
| Spider | **Clinging Foot:** A thread tied to a wall, tree or post stays until you use it | **Trembling Thread:** You see any enemy who touches a thread for 4 seconds, even through walls. The thread hums before he strikes | **Twin Threads:** Pull while 2 enemies have turns of thread on them, and they are dragged into each other |
| Bird | **Proud Crest:** When you perch above an enemy, he cannot brace against your dive for 2 seconds | **Night Feathers:** After you glide for 2 seconds, no enemy notices your first dive | **Silk Leash:** Fly close past an enemy, and the thread drags him behind you for 2 seconds |

**What the chapters give** ([`JOURNEY.md`](JOURNEY.md), tiers 3 to 9) hangs on moves that every beast has: a strike out of a sprint, a blow from above, a last-moment dodge, a Last Stroke, the plain chain. So each gift is one rule for all beasts, with one
line of its own for the snake: [`kept.csv`](data/beasts/kept.csv). In Round Hills the snake already **is** the cord, so there the tie learns to hold without it. *"You were expected. For lunch, sixty years ago."*

## Getting about

The gates open at the same ranks as for people, and each starter passes them in its own way: the snake swims the mist where the swordsman rides a sword, the spider lets silk into warm air, the tiger lends its stripes as planks. All forty are in
[`crossings.csv`](data/beasts/crossings.csv). **They belong to the starter and never to a form,** or a form would be a key and not a choice. All eight open within the first two tiers.

## People, heaven and human form

**Trust.** Every region is afraid of you until it has seen you do two good things: free it, let a kneeling enemy go, leave a herb on a doorstep. There is no meter. **There is a dog:** it barks, then watches, then sleeps against you. Fear changes where people stand, never what you can reach.
Killing somebody who has surrendered starts the count again. (An enemy who has only lost balance is an enemy.)

**Human form.** You cannot see your own outline, so somebody else has to draw it. From tier 6 you stand up in front of a person who trusts you and ask what they see. Tao sees a porter, Sister Lan an apprentice who has not slept. You look like whoever they took you for, and your shadow stays a beast's.

- It lets you sit at the table, walk among people and through human camps. **It opens nothing that stays shut otherwise,** and nobody ever demands it.
- There is no fighting in it. The first blow, given or taken, washes it off, with no bonus.
- Never asking is as good a life. The village puts a bowl on a stone for you, and it heals the same.
- *Somebody in this world took an outline and cannot get out.* That story is free to write.

**Sects.** No house of the sword takes a beast. The beggars take anybody, and it brings them only disadvantages, as always.

**Karma** is asked with the same three buttons. For the tiger, whoever it kills on his knees walks ahead of it and shouts that it is coming, so every camp is awake. Three herbs on his family's step send him home.

**Heaven.** The storms are the same, with two differences. A bolt or a mark strikes a small red ring under the body, the same size for all, so a long body is no worse off. And your old skin takes one bolt for you. Envy storms pass by whoever stands beside a person who trusts them: old stories tell of foxes hiding that way.
Heaven needs its own entry for beasts in the birth rules, since they choose no birth.

## Beasts and people together

**Last stage of the roadmap.** Until then keep only the cheap habits: marks, skins, traits and deeds belong to the hero, never to the world. Ideas that wait for it: a large beast carries a person, a small one lies round their neck, a friend answers the question of human form, a friend dots the eye.

## Balance

`npx tsx tools/beasts.ts`, with other seeds than those the forms were tuned on:

- **Forms** (`fight`). Every form is a budget of damage, balance, reach and risk ([`budgets.csv`](data/beasts/budgets.csv)), played against six kinds of fight by a novice, a steady and a master bot. A common form should equal the swordsman, a rare one do 5% better, and so on. **Measured against its grade every form ends within 7%.** In single fights nine in ten lie between 0.83 and 1.19, and that spread is the point of having forms.
  How often bosses are floored was set by the bots of the browser game.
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
| `Displace` | Pushed or pulled along a way, with an answer for wall, edge and deep water | Iron Hook Snake, usher, sea spider | yes |
| `Hit` | Damage and balance from anybody, another foe included | Fox, contrary, quail | yes |
| `Status` | What everybody can see on a foe: Venom, Burning, Bleeding, Afraid, and the others of the arts of people, under the same names. Wound is ours: turns of body or thread, 0 to 5, counted apart from Tied | Viper, purple fox, spider | later |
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

**The honest promise:** eight snakes first, then the snake to tier 5 with 18 forms, then on to the ending along the ways that are fun. Tiers 12 to 18, and the other starters beyond their first two bodies, are a store of ideas until then.
Fox and tiger may share a four-legged skeleton and its walking, not their attacks. The bird comes last: five own bodies, its own camera, and foes that answer it.
**Cut first:** Nine-Headed Serpent, Red Thread Snake, Four-Legged Python, Earth-Coiling Python, Hundred-Form Serpent, crossed trails, Crane, Quill Boar, Cicada and Ant, the cicada change, the trait of choice, late bodies of the later starters. **Never cut:** the questions after steps 3 and 4, the calls, conditions that are always shown, old skins.

## Open

1. Is coiling fun? Everything on the snake's side rests on it, and the proof answers it.
2. Marks, a coat, grades, traits, growths and trails: too much to keep in mind? The three sentences at the top must be enough to play well.
3. The weights of deeds are guesses. They are right when an ordinary player ends a level with about a fifth of each kind.
4. Is +5, +10 and +15% felt at all? If not, make a form's own move stronger, not the whole.
5. Is hiding strong enough against a boss, and too strong against camps? The shadow way has to be tested first.
6. Tier names and a few titles are drafts. No native reader has checked the Chinese, which stands only in the column `Han`.
7. The tail of the story for a beast that chooses to leave the scroll at tier 20.
8. Can a bot measure trails? The balance model does not know them yet. Until then each skill's worth follows from its price, about 2.2 times the qi in damage and half the balance, as for people.
9. Sources named in the papers, not found again by a second reader yet: Tiger Binding Sea Spider (《廣東通志》), Sword Silk Spider (《本草綱目》), Dragon Fighting Spider (《畿輔通志》 and 《仕隱齋涉筆》). Check them before anything is quoted.
10. The novel that phish named is very likely *Becoming the Doomsday Serpent*. We took its pace, small steps with a choice at each, and none of its forms or names: no white snake that grows horns, no crystal, no crown, no prince.
