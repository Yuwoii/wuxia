# The beast path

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
| **Fang** | Land strikes and make enemies kneel | +0.8% damage, but not for skills | Enemies Kneel 33% longer |
| **Hide** | Deflect and block, or take a hit without letting go of an enemy | -0.7% damage taken | Once between rests, you survive a fatal blow |
| **Shadow** | Dodge attacks and strike enemies who have not seen you | +0.9% damage for 2 s after you dodge an attack | After a last-moment dodge you can dodge again at once |
| **Qi** | Use skills, venom, fire and song | +1% skill damage | Skills cost 25% less qi |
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
| 2 | **Golden Toad Style** | Swallow missiles and attacks and spit them back | **Arrow Swallowing Breath** (settle) · **Quaking Toad Drop** (leap) · **Long Tongue Lash** (throw) | **Toad Swallows the Moon** | Iron Toad Hide |
| 4 | **Carp Style** | Dodge into the attack and come out behind it | **Upstream Dash** (leap) · **Whirlpool Sweep** (sweep) · **Seven Carp Formation** (throw) | **Leap over the Dragon Gate** | Upstream Heart |
| 5 | **White Crane Style** | Stand still, let the attack miss and strike 1 point | **Crane Beak Strike** (throw) · **White Wing Sweep** (sweep) · **Lone Crane Stance** (settle) | **Thousand Mile Crane Flight** | Crane Walks on Snow |
| 6 | **Quill Boar Style** | Make enemies pay for touching you | **Seven Quill Volley** (throw) · **Wall Breaking Charge** (leap) · **Mud Armour Roll** (settle) | **Ten Thousand Quills** | Iron Bristle Hide |
| 7 | **Moth Style** | Turn the enemy's eyes away from you | **Silver Dust Cloud** (throw) · **Ghost Eye Wings** (sweep) · **Lure of the Flame** (settle) | **Ten Thousand Wings** | Moth Shadow Step |
| 8 | **Cicada Style** | Delay enemies with sound and slip out of your shell | **Cicada Song** (settle) · **Three Thunder Drum** (sweep) · **Falling Shell Strike** (leap) | **Ten Thousand Cicadas Cry** | Cicada Shell Body |
| 9 | **Ant Style** | Overcome one large enemy with many small bites | **Ant Swarm Bite** (throw) · **Rising Hill Stance** (settle) · **Mountain Lifting Throw** (sweep) | **Thousand Mile Dam Break** | Ant Colony Breathing |

What each one does, with two twists for each, is in [`trail_skills.csv`](data/beasts/trail_skills.csv). Where a trail begins and what it asks is in [`trails.csv`](data/beasts/trails.csv).

- **Steps.** From tier 2 on, every second level gives a step. A trail has ten: each piece is one, and each pair of twists is one. They come in an order in which something new to **do** is never more than two steps away. Steps never spoil, so whoever only fights loses nothing.
- **A real choice.** There is always more open than you have steps for. At the ending you have learned a little under half, and only near tier 20 nearly everything.
- **Wear** any three skills, one finisher and one habit from any trail or from your own beast, and change them at any shrine. Each starter has three skills and a finisher of its own from the start ([`own_skills.csv`](data/beasts/own_skills.csv)).
- **Your body makes them yours.** A leap counts as your dodge and a settle as your stillness. So a spider's leap leaves a thread, a tiger in a stance gains strokes, and a snake keeps its coils while it throws. The same Quaking Toad Drop is a different tool in five bodies.
- **T spends a full bar of intent,** filled as for people. The blow at a kneeling enemy is called Last Stroke for both, and is something else.
- **After the ending trails cross.** Two finished ones meet in a skill that neither holds: **Still Heart Counter** (Mantis and White Crane, tier 11), **River Overturning Torrent** (Golden Toad and Carp, tier 12), **Wave Treading Step** (Carp and White Crane, tier 13), **Three Strikes of Darkness** (Moth and Cicada, tier 14), **Moving Mountain Charge** (Quill Boar and Ant, tier 15), **Echoing Valley Stance** (Golden Toad and Cicada, tier 16).

**Numbers.** 1x is one basic cut, 10 damage. A skill deals about 2.2 times its qi, damage and half the balance damage added, and less if it does something else as well. All of them are starting values from paper: nobody has played one.

**Numbers.** 1x is one basic cut, 10 damage. A skill deals about 2.2 times its qi, damage and half the balance damage added, and less if it does something else as well. All of them are starting values from paper: nobody has played one.

**Numbers.** 1x is one basic cut, 10 damage. A skill deals about 2.2 times its qi, damage and half the balance damage added, and less if it does something else as well. All of them are starting values from paper: nobody has played one.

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
| **Venom** | Apply Venom, which deals damage each time the enemy attacks | More actions set off Venom, and it spreads |
| **Coil** | Hold an enemy. In most forms each struggle adds 1 Coil | You hold heavier enemies, and up to 4 at once |
| **Shadow** | Strike while Unseen to apply Coil or Venom at once | More ways to become Unseen in a fight |
| **Water** | Gain 2 m of length and 1 Coil while you touch water | You make pools and rain yourself |

**Tier 2**, after about 15 minutes

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Pit Viper** | Hatchling Snake | common | Kill 3 enemies with Venom from more than 5 m away | Bite out of your coiled guard for 0.8x damage and 3 Venom. The stacks go off at the target's next move | You are 2 m shorter |
| **Python** | Hatchling Snake | common | Squeeze an enemy 5 times while he struggles | Each struggle of a Coiled enemy adds 1 Coil instead of removing 1, up to 3, and deals 1.5x balance damage to him | Your dodge is 33% shorter |
| **Grass Snake** | Hatchling Snake | common | Defeat 1 enemy who never saw you | Lie still for 0.5 s in grass or shadow to become Unseen, even in a fight. A strike while Unseen applies 1 Coil | Your bites apply no Venom |

**Tier 3**, after about 55 minutes

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Five-Step Viper** | Pit Viper | common | Trigger 20 stacks of Venom | Enemies also trigger 1 Venom with every 5 steps they walk | Your Venom deals 50% damage to enemies who stand still |
| **Green Bamboo Viper** | Pit Viper, Grass Snake | rare | Strike 5 enemies from a bamboo or post before they see you | Strike from a bamboo or post with 2 m more reach, apply 2 Venom, then Leap back up. Kills with this strike make no sound | Your bites deal 25% less damage on open ground |
| **Black Iron Python** | Python | common | Hold enemies in your Coil for 60 s in total | Move at 50% speed while holding an enemy with 3 Coil, for up to 6 s. He cannot struggle. Enemies he hits take 2x balance damage | You sprint 20% slower |
| **White Jade Python** | Python | rare | 5 times, let an enemy hit the one you hold, then Squeeze | Store attacks that land while you hold an enemy, up to 3. Your next Squeeze deals their damage to all enemies within 3 m and heals you 2% | Enemies see you from 50% farther away |
| **Azure Water Snake** | Python, Grass Snake | common | Strike 10 enemies while you touch water | Spit a pool of water, 3 m wide. While you touch water, gain 2 m of length and 1 extra Coil | On dry ground you can apply 1 Coil fewer |
| **Shadow Snake** | Grass Snake | common | Strike 10 enemies from behind | Stay within 2 m behind an enemy to become Unseen, without grass or standing still | You have 20% less health |

**Tier 5**, after about 4 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Silver-Banded Snake** | Five-Step Viper, Green Bamboo Viper | common | Block or deflect 15 attacks from enemies with Venom | Apply 1 Venom to any enemy who hits you, is Coiled by you or crosses your trail | Herbs heal you 33% less |
| **Thousand-Pound Python** | Black Iron Python, White Jade Python | common | Squeeze 15 enemies who have 3 Coil | Bite while you hold an enemy, at him or at others within 3.2 m, for 0.8x damage | You cannot dodge while you hold an enemy |
| **Phantom Snake** | Shadow Snake, Green Bamboo Viper | common | Bite back within 2 s of a dodge, 15 times | Press Guard to leave a Decoy and become Unseen for 1.5 s. The Decoy lasts 3 s or 1 hit | You cannot block |
| **Iron Hook Snake** | Black Iron Python, Azure Water Snake | common | Throw 5 enemies into water or off an edge | Your tail sweep becomes a hook with 7 m reach. Pull light enemies to you and apply 1 Coil. Heavy enemies: Dash to them instead | A missed hook leaves you unable to act for 0.9 s |
| **Soaring Serpent** | Shadow Snake, Green Bamboo Viper, Azure Water Snake | rare | Swing between bamboos 3 times without touching the ground | Jump to leave a ring of mist in the air for 4 s. Coil it to hang, then strike down or Leap 8 m. Up to 3 rings | After 3 rings, wait 4 s for the next |
| **Black Rain Serpent** | Azure Water Snake, Shadow Snake | rare | Defeat 8 enemies while you are in water, or by dragging them in | Every third strike leaves a pool, 3 m wide, for 6 s. You are Unseen while you lie in a pool | You take 25% more damage from fire and lightning |
| **Assassin Viper** | Five-Step Viper, Green Bamboo Viper, Shadow Snake | great | In one fight, defeat 3 enemies before any of them attacks you | Dodge past an enemy to become Unseen for 1 s. A bite in the back applies 3 Venom and kills common enemies below 50% health | You deal 25% less damage from the front |
| **Two-Headed Snake** | White Jade Python, Shadow Snake | great | In one fight, deflect 2 enemies within 3 s, 3 times | Dodge without a direction to Blink to your tail end, up to 10 m away. When you deflect at one end, the other bites for 0.8x damage | Both ends of your body take full damage |

**Tier 7**, after about 9 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **King Cobra** | Silver-Banded Snake, Assassin Viper | common | Kill 25 enemies with Venom | When an enemy with Venom dies, his remaining stacks move to the nearest enemy within 6 m | Your neck takes 25% more damage |
| **Iron Chain Python** | Thousand-Pound Python, Iron Hook Snake | common | Hold heavy enemies for 90 s in total | Coil heavy enemies like light ones. Each heavy attack of a Coiled enemy adds 1 Coil and Delays his next attack by 0.5 s | Wide sweeps deal full damage to your whole body |
| **Midnight Snake** | Phantom Snake, Soaring Serpent, Black Rain Serpent, Assassin Viper | common | Strike 30 enemies who have lost sight of you | Each second Unseen adds 1 Coil or 1 Venom to your next strike, up to 3. Also works on bosses | You cannot be Unseen in lamplight |
| **River Serpent** | Black Rain Serpent, Iron Hook Snake, Soaring Serpent | rare | Defeat a whole band without leaving the water, 3 times | While you touch water, take no damage from 1 attack every 10 s and apply 1 Coil to the attacker | On dry ground you are 2 m shorter |
| **House Guardian Snake** | Silver-Banded Snake, Two-Headed Snake | common | Block 10 arrows with your coiled guard | Lie in a ring for 0.5 s. The ring then moves with you for 8 s, stops missiles and applies 1 Coil to enemies who enter | Your bites deal 15% less damage outside the ring |
| **Four-Legged Python** | Thousand-Pound Python, Two-Headed Snake | rare | Throw 5 different kinds of enemy against a wall or post | Run up walls while you hold an enemy, up to 8 m high. Let go to drop him: 0.6x damage per metre and Knockdown | Each Coil takes 0.8 s instead of 0.45 s |
| **Red Thread Snake** | Phantom Snake, Assassin Viper | great | Defeat 3 bands in a row without any enemy seeing another fall | Dodge into an enemy to hide in his sleeve, Unseen, for up to 2 s. Leave it behind any enemy he passes within 2 m | While you hide, attacks that hit him also hit you |

**Tier 9**, after about 15 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Silver Needle Snake** | King Cobra, Midnight Snake, Red Thread Snake | common | Open 25 fights with a strike while Unseen or from your coiled guard | Strike while Unseen or from your coiled guard to pierce up to 3 enemies in a line and apply your Venom to each. A lone enemy is hit twice | After this strike you cannot be Unseen for 3 s |
| **Thousand-Skin Python** | Iron Chain Python, River Serpent, House Guardian Snake, Four-Legged Python | common | Throw 25 enemies you hold into other enemies | Let go of an enemy to leave your skin on him. It keeps your Coil for 4 s and repeats your Squeeze from any distance | You take 25% more damage until the skin is gone |
| **Lamp-Devouring Serpent** | Midnight Snake, Red Thread Snake | rare | Put out 12 lamps and defeat an enemy in each dark place | When an enemy dies, darkness covers 7 m around him for 3 s. You are Unseen inside it | You cannot be Unseen for 5 s after eating a lamp |
| **Elephant-Devouring Python** | Iron Chain Python, Four-Legged Python | rare | Kill 5 enemies as large as a seal bearer while you hold them | Your Last Stroke swallows a common enemy for up to 12 s. Recast to spit him out for 3x damage and Knockdown | While your belly is full you are 25% slower and cannot jump |
| **Flood Dragon** | River Serpent | rare | Swim the gorge river from end to end without leaving the water | While you stand in a pool, your Coil reaches 4 m farther, and an arm of water holds 1 more enemy for 4 s | On dry ground you are 3 m shorter |
| **Nine-Headed Serpent** | King Cobra, House Guardian Snake | great | Defeat 3 enemies with Venom within 3 s | Bite 3 enemies at once. Coil 4 enemies at once. Venom spreads between all enemies you hold | You can apply only 1 Coil to each enemy |

**Tier 12**, after about 25 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Mystic Black Serpent** | Silver Needle Snake, Lamp-Devouring Serpent, Nine-Headed Serpent | common | Strike 40 enemies who have Venom | At 3 Venom, Redirect the enemy's next attack to where you stood 1 s ago. Then all 3 stacks go off at once | The enemy at 3 Venom attacks at once |
| **Mountain-Coiling Python** | Thousand-Skin Python, Elephant-Devouring Python, Flood Dragon | common | Hold 2 enemies at once, 20 times | Coil an enemy next to a post or wall to Root him there for 8 s without you. Up to 3 enemies at once | If 1 enemy breaks free, all of them do |
| **Horned Flood Dragon** | Flood Dragon, Thousand-Skin Python | rare | Leap out of water, seize an enemy and drag him back in, 10 times | Leap from pool to pool, up to 25 m. An enemy you hold comes with you | Without a pool in sight your dodge is 50% shorter |
| **Poison Marsh Serpent** | Nine-Headed Serpent, Elephant-Devouring Python | rare | Defeat 15 enemies who stand in your pools | When an enemy with Venom dies, a marsh 4 m wide appears for 6 s. Enemies in it are 30% slower and gain 1 Venom per second | You cannot heal on dry ground |
| **Moonless Viper** | Silver Needle Snake, Lamp-Devouring Serpent | great | Clear 5 camps without resting and without being seen | After a kill while Unseen, Blink behind another enemy within 12 m. Lone enemy: a last-moment dodge does the same, once every 10 s | While enemies can see you, you deal 33% less damage |

**Tier 15**, after about 37 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Thousand-Foot Serpent** | Mountain-Coiling Python, Horned Flood Dragon, Poison Marsh Serpent | common | Coil 30 enemies who try to climb over your body | Your body is a wall. Enemies who climb over it take 1 Coil | You need 0.6 s to turn around |
| **Ashen Serpent** | Mystic Black Serpent, Moonless Viper | common | Trip 30 enemies who chase you across your own trail | Leave a line of ash for 10 s wherever you crawl. Recast to pull it tight: 1.4x damage and Knockdown to every enemy it crosses | You are only 6 m long |
| **Crimson Eye Serpent** | Mystic Black Serpent, Moonless Viper, Poison Marsh Serpent | rare | Defeat the Last Lamplighter again with every lamp put out | Keep Guard pressed to close your eyes: enemies see only 3 m far, and each attack by an enemy triggers 2x as much Venom | With closed eyes you see only enemies who move |
| **Hornless Dragon** | Horned Flood Dragon, Mountain-Coiling Python | great | In one storm, deflect 3 lightning bolts without leaving the water | Rain counts as water. Swim through it, up to 30 m high | Without rain, or under a roof, you cannot fly |

**Tier 18**, after about 51 hours

| Form | From | Grade | Condition | New in the hand | Weakness |
|---|---|---|---|---|---|
| **Hundred-Form Serpent** | Thousand-Foot Serpent, Ashen Serpent, Crimson Eye Serpent, Hornless Dragon | common | Win 1 fight in each of 6 old skins | Before a fight, choose the rule of any common or rare form you have been. It replaces 1 of your 2 rules | This form adds no rule of its own |
| **Earth-Coiling Python** | Thousand-Foot Serpent | rare | In one boss fight, Squeeze during 5 struggles and finish him while you hold him | Your body closes a ring 20 m wide around the fight. Each struggle shrinks it by 2 m. Enemies who touch the edge take 1 Coil | You cannot leave the ring either |
| **Torch Dragon** | Crimson Eye Serpent, Ashen Serpent | legend | Defeat 3 bosses in a row without using herbs | Close your eyes to become Unseen for up to 4 s. Open them to set off all Venom within 20 m at once and heal 1% per stack | You can never use herbs |
| **True Dragon** | Hornless Dragon | legend | In one storm, deflect 5 lightning bolts, then leap the highest waterfall while holding an enemy | Fly in rain that you bring yourself. Keep Strike pressed to Dash 15 m through all enemies for 7x damage. Recast to apply 1 Coil to each | After each Dash your throat takes 2x damage for 0.8 s |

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
| II | **Spotted Fox** | Wild Fox | Make 1 enemy hit another | Leave up to 2 Decoys. Each runs on in your direction at 9 m/s, and enemies chase it. Attacks on it deal 120% damage to other enemies |
| II | **Purple Fox** | Wild Fox | Hit 3 enemies with foxfire in one fight | Bite 4 times to throw foxfire 12 m: 3.7x damage, 3x balance damage and Burn. During Burn, 1 other enemy attacks the target instead of you |
| II | **Black Fox** | Wild Fox | Make 1 stone guardian Kneel | Hold Guard to block 1.8 m wide in front, then strike with your tail for 3.6x damage and 3x balance damage. Tap Guard to leave a Decoy |
| III | **Skull Fox** | Spotted Fox, Purple Fox | Bow north above Lantern Town, then reach the quay without being hit | Take the shape of a defeated common enemy and use 1 of its attacks as Skill 2: 4.6x damage, 5x balance damage. Enemies within 3 m take 40% |
| III | **Fire Pearl Fox** | Purple Fox, Black Fox | Light 1 beacon of the gorge with your foxfire | Send a pearl 12 m: 1.2x damage per second within 2.5 m. Recast to return it: 4x damage and 3x balance damage to the first enemy hit, 50% to others |
| III | **Tiger Shadow Fox** | Spotted Fox, Black Fox | Lead 1 stone guardian into a group of 3 enemies | Walk forward to cause Fear in common enemies within 5 m in front of you. Enemy attacks deal 110% damage to them. Elites: Delay 0.5 s |
| III | **Ice River Fox** | Black Fox, Purple Fox, Spotted Fox | Reach the valley lake island on your own ice without breaking it | Dodge toward an enemy when its attack note peaks, 0.25 s before the hit, to Leap onto its weapon for 1.5 s: 1.3x damage, 2.2x balance damage |
| IV | **Shadowless Fox** | Skull Fox, Tiger Shadow Fox | Defeat a group of 3 enemies while each chases a Decoy or sound | Stay Unseen even when you strike. Enemies attack where you last bit or landed. Attacks there deal 60% damage to other enemies and 2x balance damage to the attacker |
| IV | **Winged Drought Fox** | Fire Pearl Fox, Ice River Fox | Hit 3 enemies in one Leap before you land | Leap and fly for 3 s. Your shadow is a Decoy, and attacks on it deal 90% damage to other enemies. Dive: 2.9x damage, 3x balance damage |
| IV | **Horned Yellow Steed** | Tiger Shadow Fox, Ice River Fox | Carry Young Tao's load to the Bamboo Shrine without being hit | Dash 6 m through enemies: 2.5x damage, 4x balance damage and Knockdown. Others hit take 50%. Recast to Dash back. Attacks from behind miss you, except attacks on all sides |
| IV | **Grey Hill Fox** | Skull Fox, Fire Pearl Fox, Tiger Shadow Fox, Ice River Fox | Sleep once at the milestone where the road began | Tap Guard to set a mound. Tap Guard again within 20 m to Blink to it and leave a Decoy at your spot |
| V | **Nine-Tailed Fox** | Winged Drought Fox, Horned Yellow Steed | Trick 9 different kinds of enemy with Decoys | Bite 1 enemy to hit up to 9 others within 3 m with your tails: 80% damage, 1 tail each. Each kill returns 1 lost tail |
| V | **Celestial Fox** | Shadowless Fox, Winged Drought Fox, Grey Hill Fox | Stand behind 1 fox painted by the Copyist until he cuts it | Point at a lamp, rock or enemy within 22 m to make it a Decoy for 1 enemy. Attacks on it deal 4x balance damage to the attacker |
| V | **Tailless Fox** | Grey Hill Fox, Horned Yellow Steed, Shadowless Fox | Make 1 boss miss you 5 times in one fight without Decoys | Sit still for 0.5 s in front of an enemy. Its next attack hits 2 m behind you. Answer with 1.8x damage and 2.6x balance damage |

### Tiger

The strongest single blow in the game and the weakest claws. A gaze is a fan on the ground, shown while you stalk. Bosses look away too: while they strike, their eyes are fixed on where you were.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| II | **Third-Born Tiger** | Tiger Cub | Defeat 3 ink wolves without resting | Kill with a pounce to act again at once and gain 1 Stroke. With 3 Strokes: 7.6x damage, 8x balance damage, 20% to others within 3 m |
| II | **Bamboo Leopard** | Tiger Cub | Pounce on 1 enemy from a bamboo stem | Cling to stems, walls and eaves for 4 s. Gain 1 Stroke per 0.6 s above an enemy, even in view. Pounce with 3 Strokes: 8.7x damage, 8x balance damage |
| II | **Iron-Tailed Tiger** | Tiger Cub | Walk through the gate of Ferry Village | Use pounce, hip throw and tail strike in turn within 4 s. Each hits with all Strokes and spends 1. With 3 Strokes: 8.3x damage, 8.4x balance damage |
| III | **Ghost General Tiger** | Third-Born Tiger, Bamboo Leopard | Defeat 1 White Sleeve Gang bandit and stay beside it for 5 s | Kill a common human with a pounce to raise its ghost (max 3). Send a ghost 14 m ahead as a Decoy for 3 s. Pounce: 2.2x damage per Stroke |
| III | **Dog-Faced Tiger** | Third-Born Tiger, Bamboo Leopard, Iron-Tailed Tiger | Stand 5 s facing 1 enemy without being hit, then pounce on it | Sit in front of enemies. They ignore you until you strike. Gain 1 Stroke per 0.6 s in their view. Pounce with 3 Strokes: 6.3x damage, 6.2x balance damage |
| III | **Mountain Warden Tiger** | Bamboo Leopard, Iron-Tailed Tiger | Leave claw marks at 3 shrines | Claw a tree or post to claim territory within 14 m. Inside, gain 1 Stroke per 0.45 s and Leap back to the mark. Pounce: 2.7x damage per Stroke |
| III | **Righteous Tiger** | Iron-Tailed Tiger, Third-Born Tiger | Carry 1 defeated ink wolf to Aunt Qiu's doorstep | Press Guard on a pounced enemy to spare it: it leaves the fight. Once per fight, a spared enemy takes a fatal hit for you. Pounce: 2.3x damage per Stroke |
| IV | **Winged Fiend Tiger** | Ghost General Tiger, Dog-Faced Tiger | Defeat 1 boss after dropping below 33% health in the same fight | Pounce on an enemy with more health % than you to add 1 Stroke. With 3 Strokes: 9.2x damage, 8x balance damage, 30% to others within 3 m |
| IV | **Iron Tusk Tiger** | Dog-Faced Tiger, Mountain Warden Tiger | Pounce on 1 attacking stone guardian 3 times in one fight | Pounce through walls, trees and enemies. You are Unstoppable, and each one broken adds 1 Stroke to the next pounce. With 3 Strokes: 10.5x damage, 10x balance damage |
| IV | **Tiger-Slaying Beast** | Mountain Warden Tiger, Righteous Tiger, Ghost General Tiger | Defeat 1 stone guardian before touching any weaker enemy near it | Walk toward the strongest enemy while it looks at you to gain 1 Stroke per 2 m. Pounce with 3 Strokes: 8.1x damage, 8x balance damage |
| IV | **White-Browed Tiger** | Ghost General Tiger, Dog-Faced Tiger, Mountain Warden Tiger, Righteous Tiger | Win 1 duel against a hidden master with at most 1 missed pounce | Lie in front of 1 enemy: it cannot attack for 3 s while neither moves. Its next attack hits that spot. Pounce: 2.3x damage per Stroke. Bosses: 1.5 s |
| V | **Mountain Lord Tiger** | Iron Tusk Tiger, Tiger-Slaying Beast, White-Browed Tiger | Make 10 attacks miss you in one fight without stalking | Gain 1 Stroke for each attack within 12 m that misses you, even while you stand still. Pounce with 3 Strokes: 9.7x damage, 8x balance damage |
| V | **Nine-Headed Tiger** | Winged Fiend Tiger, Tiger-Slaying Beast | Survive 1 storm without leaving a 7 m ring | Stalk to set a 7 m ring. Inside it, attack and deflect in 360°. Each enemy crossing its edge gives 1 Stroke. Pounce: 2.4x damage per Stroke |
| V | **Boneless Ink Tiger** | Winged Fiend Tiger, Iron Tusk Tiger, White-Browed Tiger | Dodge through 3 straight attacks in one fight | Stalk to be Invincible against straight attacks. Each pounce leaves a stripe, up to 7. The next can start from any. Pounce with 3 Strokes: 7.4x damage, 8x balance damage |

### Spider

Threads need no aiming, their ends are where your body was. Turns show as bands round the enemy. A heavy blow cuts everything in its mark, so each one asks: pull now with 4 turns, or dodge past once more for a fifth? **For those who fear spiders** a round silk festival ball with ribbons replaces the body. It needs its own model and hop, so it is budgeted from the start or not promised.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| II | **Great Net Spider** | Joy Spider | Climb onto 1 of the fishing nets by the ferry | Cross 2 threads to tie a knot. An enemy on a knot gets 2 Coil. Keep 8 threads. Squeeze: up to 6x damage, 4.6x balance damage |
| II | **Leaping Tiger Spider** | Joy Spider | Defeat 1 archer before it shoots 2 arrows | Hold Jump to Leap 11 m onto an enemy: 2.4x damage, 1 Coil. Dodge within 1 s to Leap back. Squeeze: up to 5.4x damage, 4x balance damage |
| II | **Earth Gate Spider** | Joy Spider | Withstand 1 stone guardian slam without being moved, then strike before it recovers | Keep Guard pressed to crawl underground for 2 s. Light attacks miss. Come up under an enemy: 2.8x damage, 2 Coil. Squeeze: up to 4.8x damage, 4.6x balance damage |
| III | **White Silk Mountain Spider** | Great Net Spider, Earth Gate Spider | Win 1 fight after a heavy attack has cut your threads | Dodge to hang a silk sheet 1.2 m high. It stops arrows and light enemies. Run through it to heal 6% health. Squeeze: up to 6x damage, 4.6x balance damage |
| III | **Water Walking Spider** | Great Net Spider, Leaping Tiger Spider | Defeat 1 lake wraith while standing on water | Dodge to leave slick threads that Redirect an enemy's Dash into walls or enemies. An enemy hit takes 70% of its damage. Squeeze: up to 4.8x damage, 4.6x balance damage |
| III | **Cinnabar Tiger Spider** | Leaping Tiger Spider, Earth Gate Spider | Hit 3 enemies with 3 Leaps in a row | Leap 11 m from enemy to enemy, up to 5 times. Each hit leaves a double. Squeeze: all doubles Leap for 8.2x damage, 5x balance damage. Others nearby take 60% |
| III | **White Coin Spider** | Earth Gate Spider, Great Net Spider, Leaping Tiger Spider | Hang under Uncle Dao's bridge for 10 s while he counts the planks | Dodge to leave a coin on the ground, a wall or an enemy, up to 3. Dodge toward one to Blink there. Squeeze: up to 3.8x damage, 4.6x balance damage |
| IV | **Tiger Binding Sea Spider** | White Silk Mountain Spider, Water Walking Spider | Defeat 1 seal bearer within 8 m of where it woke | Keep Strike pressed to Squeeze: up to 6x damage, 7x balance damage and Pull 4 m toward the other end of the thread. Elites: same Pull |
| IV | **Seven-String Spider** | Cinnabar Tiger Spider, White Coin Spider, White Silk Mountain Spider | Win 1 duel against Zither Ghost Liu Wuxian | Pluck a thread with Strike: 1x damage, 4 m cut if short, 10 m wave if long. Pluck 3 different lengths to Squeeze: 6.5x damage, 4.6x balance damage |
| IV | **Sword Silk Spider** | Cinnabar Tiger Spider, Water Walking Spider | Defeat 1 diving paper moth with a thread | Dodge to leave a sharp thread. An enemy running through it takes 0.2x damage per 1 m/s of its speed. Squeeze: up to 3.3x damage, 4.6x balance damage |
| IV | **Grey Guest Spider** | White Silk Mountain Spider, Water Walking Spider, Cinnabar Tiger Spider, White Coin Spider | Spare 5 kneeling enemies | Dodge to leave 1 uncuttable thread. An enemy that crosses it gets 2 Coil. Light enemies Kneel at 33% health. Squeeze: up to 4.8x damage, 4.6x balance damage |
| V | **Dragon Fighting Spider** | Tiger Binding Sea Spider, Sword Silk Spider | Deflect 3 lightning bolts in 1 storm | Hang on 2 threads. Draw back up to 1.1 s, then Leap at an enemy: 7.1x damage, 4.6x balance damage, 2 Coil. Threads in your path come along |
| V | **Eight Trigram Spider** | Tiger Binding Sea Spider, Seven-String Spider, Grey Guest Spider | Walk all 7 sketched lines up to the ink stick | Surround enemies with 3 threads to close a ring. Up to 3 enemies inside get the highest Coil among them. Squeeze: up to 5.3x damage, 4.6x balance damage |
| V | **Hundred Joys Spider** | Grey Guest Spider, Seven-String Spider, Sword Silk Spider | Return to Aunt Qiu's stall after the end of the story | Leap onto an enemy's hat, shoulder or sleeve and cling. Press Strike as it attacks to Interrupt. Elites: Delay 0.25 s. Squeeze: up to 3.7x damage, 4.6x balance damage |

### Bird

A few wing-beats, given back by any perch. Enemies who are looked down on for too long raise their weapon, so: climb, go round, then fall. A plumb line shows where you would land.

| | Form | From | Condition | New in the hand |
|---|---|---|---|---|
| II | **Iron Claw Harrier** | Tile Sparrow | Defeat 1 archer with a dive from above | Dive on a light enemy to lift it with you. Let go to drop it: 3.7x damage, 3.4x balance damage. Enemies under it take 35% |
| II | **Black Swallow** | Tile Sparrow | Fly under the high gorge bridge, then hit 1 enemy without touching anything | Fly past an enemy to cut it: 1x damage plus 0.25x per 1 m/s above 8 m/s, up to 3.2x damage and 2.4x balance damage |
| II | **Rain Calling Dove** | Tile Sparrow | Sing from the roof of the Wild Ferry inn | Keep Strike pressed to call twice: mark enemies within 7 m, then Interrupt attacks landing within 0.25 s for 2.6x balance damage. Dive: up to 3.6x damage, 3x balance damage |
| III | **Ghost Owl** | Iron Claw Harrier, Black Swallow | Defeat 5 enemies who have not seen you | Call to reveal all enemies within 9 m. An enemy who turns his head cannot guard against your dive. Dive: up to 5.2x damage, 3x balance damage |
| III | **Sparrow Clam** | Black Swallow, Rain Calling Dove | Fall from the high bridge into the gorge's river and sink | Rise on a bubble, then press Guard to dive in your shell: 4.2x damage, 3x balance damage. Invincible until qi runs out. Opening deals 3x damage within 2 m |
| III | **Star Bridge Magpie** | Rain Calling Dove, Black Swallow, Iron Claw Harrier | Cross the gorge on the backs of your ink birds | Hold Jump for 0.5 s in the air to build a nest, up to 2. Each nest is a perch. Dive: up to 5.2x damage, 3x balance damage |
| III | **One-Legged Bifang** | Iron Claw Harrier, Rain Calling Dove | Fly through the fires of 3 beacons | Fly through a flame. For 12 s, each wing-beat drops a fire that lasts 3 s and causes Burn. Dive: up to 2.9x damage, 3x balance damage |
| IV | **Paired Wing Bird** | Ghost Owl, Star Bridge Magpie | Defeat 2 enemies in 1 pass | Dive on an enemy while your other half dives from the opposite side. He can guard against only 1 of you. Together: up to 5.2x damage, 4x balance damage |
| IV | **White-Beaked Jingwei** | Star Bridge Magpie, Sparrow Clam | Drop 1 pebble into the black lake | Drop a stone with Strike: 0.8x damage plus 0.4x per metre, up to 3.5x and 3x balance damage. Stones on the ground Stun 0.5 s. 7 stones make a perch |
| IV | **Mirage Clam** | Sparrow Clam, One-Legged Bifang | Fall into the black lake of the Inkstone | Breathe a 10 s mist pavilion, floors at 3 m and 6 m. Enemies inside attack a Decoy, hitting others for 70%. Dive: up to 4.6x damage, 3x balance damage |
| IV | **Double-Pupil Rooster** | One-Legged Bifang, Ghost Owl, Star Bridge Magpie, Sparrow Clam | Make 1 guardian Kneel from the front | Shoot all your feathers in a 7 m fan: 3x damage, 3x balance damage. For 10 s you cannot glide, run 10 m/s and your ground combo deals 6x damage |
| V | **Marsh Quail** | White-Beaked Jingwei, Double-Pupil Rooster | Wear your first skin and defeat 1 boss of your own rank | Fly between enemies without spending wing-beats, up to 3 m high. Enemies that attack you hit each other for 60% damage. Dive: up to 2.9x damage, 2.2x balance damage |
| V | **Great Peng** | Mirage Clam, Paired Wing Bird | Glide from the ink stick to the southern landing without a wing-beat | Use a wing-beat to hit all enemies up to 5 m below you: 1.8x damage, 1.6x balance damage, every 0.55 s. No dive needed |
| V | **Five-Coloured Phoenix** | Double-Pupil Rooster, Paired Wing Bird, White-Beaked Jingwei, Mirage Clam | Sing beside each of the 3 who were spared | Use Strike, dodge, Guard, call and perch to light 5 plumes. Then sing within 12 m: 10.7x damage, 9x balance damage and Interrupt. Others take 70% |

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
| 19 | World Breaking | You paint your own last fight and choose 3 rules, 1 boss and 1 place |
| 20 | Divine Beast | A friend paints your second eye, or you do it yourself over still water. Then you leave the scroll or stay |

The demon with your own bare outline comes when [`FATE.md`](FATE.md) sends it, as for people.

**Growths** fill the tiers between two evolutions. They come with the tier, change the starter's main move by one rule, and can be seen on the body. If a later form gives that move up, **the growth follows what replaced it**.

| | Tier 4 | Tier 6 | Tier 8 |
|---|---|---|---|
| Snake | **Shed Skin Escape:** When an enemy breaks your Coil, he takes Stun 1 s | **Heat Sense:** The next enemy to attack glows, also through walls, within 15 m | **Double Coil:** Coil 2 enemies at once. Squeeze slams them together for 1x more damage |
| Fox | **Second Voice:** When your Decoy is hit, the nearest enemy within 5 m attacks it too | **Soot Mask:** While an enemy attacks your Decoy, you are Unseen until your next bite | **Shared Dream:** Balance damage to 1 enemy who attacked a Decoy in the last 3 s also hits the others who did |
| Tiger | **White Ruff:** Attack out of a stalk with 3 Strokes to apply Fear for 1 s within 6 m | **Night Eye:** Always see where enemies look, within 15 m, even when you do not stalk | **Tiger Haul:** Leap off an enemy you pinned to throw him 6 m for 2x damage |
| Spider | **Clinging Foot:** Threads tied to a wall, tree or post stay until you use them | **Trembling Thread:** Enemies who touch a thread are visible through walls for 4 s | **Twin Threads:** Squeeze with Coil on 2 enemies to Pull them into each other for 1x more damage |
| Bird | **Proud Crest:** Land on a perch to keep enemies within 4 m from guarding against your dive for 2 s | **Night Feathers:** After gliding for 2 s, your first dive counts as Unseen | **Silk Leash:** Fly past an enemy within 2 m to Pull him behind you for 2 s |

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
| `Status` | What everybody can see on a foe: Venom, Burn, Bleed, Fear, and the others of the arts of people, under the same names (docs/WRITING.md, Fixed terms). Coil is ours: turns of body or thread, 0 to 5, counted apart from Root and Tether | Viper, purple fox, spider | later |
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
