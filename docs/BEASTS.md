# The beast path

*Fourth draft, 2026-12-23: the snake now grows in small steps, and stronger forms are harder to get, as phish asked. For the Unreal game, solo first. Nothing of it is built or played: numbers come from arithmetic and bots.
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

| Mark | Earned by | Each one in the coat | Twenty in the coat close a pattern |
|---|---|---|---|
| **Fang** | Blows that land, foes who lose their balance | +0.8% damage, but not on techniques | Foes kneel a third longer |
| **Hide** | Blows thrown back, blocked, or taken without letting go | -0.7% damage taken | Once between rests, a fatal blow leaves you standing |
| **Shadow** | Dodges that avoid a blow, foes struck before they saw you | +0.9% damage for 2 s after an avoided blow | A last-moment dodge is ready again at once |
| **Breath** | Techniques, and what is spat, sung, burned or poisoned | +1% technique damage | Techniques cost a quarter less |
| **Roam** | New ground, heights, crossings, foes far from the last one | +1.4% breath regained | A kill gives back 3% of your health |

- **A level paints the mark of what you did most.** Always, so the hide tells the truth. Each kind of deed has a weight ([`events.csv`](data/beasts/events.csv)), since a bite is quick and a new shore is rare.
- **The coat** is your last 50 marks, painted where you can see them. Older ones sink in: +0.5% health and +0.28% damage each, whatever their kind, up to 150 of them. Two patterns can be closed at once, never three. **That is the beast's build,** and it follows you when you change how you fight.
- **From tier 11 every grade paints a mark,** or changing your mind would take hours up there. At the very top each further level's worth of fighting still paints one.
- **Marks build the coat and nothing else.** Forms ask for one thing you do, never for marks. So nobody plays badly to get a form.

Breath here is what people call qi.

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
- **Conditions are one plain sentence with a count,** shown from the start. Counts survive deaths and skins, and nothing takes them back. For a feat in one go the best try stays marked. From the third body on, only foes count that are at most one tier below the gate, so nobody farms wolves.
- **Nothing is ever lost.** Put on an old skin at a shrine and evolve again from there, several bodies in a row if you have what they ask. Whoever took the common road can come back for the Assassin Viper at tier 14.
- **What you loved stays for a while.** A form has its own rule and the rule of its parent. The one before that falls asleep and leaves its **trait**, a small memory of it. From tier 11 you wear one more trait of your choice.
- **Try it early.** Once its condition is met, a form can be worn at a shrine for one fight before its gate.
- **The moment itself:** eyes go milky, you look for a quiet place, the skin splits at the lips and you crawl out of it. A band made for the new form is waiting, and you cannot lose anything in that fight.
- **Against one foe,** rules that need a fallen foe count each quarter of his health as one. A boss is fooled, turned or stopped once in ten seconds, by forms and skills together. Anybody may put one loop on a boss, for 3 seconds.

**Hidden forms, later.** The book keeps three blank pages. Rules for them: three clues in the world, each clearer; the condition is written out once it is half met; and a hidden form is strange, never the strongest, so nobody needs a wiki to be good. First ideas: a winged dragon that stores rain, a tiny crested snake whose bite nothing survives, a snake with one head and two bodies.

## Trails: what a beast learns

*Added when the climb became longer. Two critics, a player and a builder, took a first version apart. Nobody has played any of it.*

People learn the arts of the houses. No house takes a beast, and the animals who could teach it are gone. **But they left things behind:** an empty egg case, a scale under a bridge, the prints of one foot. Whoever follows such a trail to its end can do what that animal did.
Each trail is another answer to a blow, never the same skill in another colour.

| From tier | Trail | Its idea | Three skills, for keys 1, 2 and 3 | Finisher, on T | Habit |
|---|---|---|---|---|---|
| 2 | **Mantis** | Take the blow out of his hand | **Snatch** (throw) · **Two Hooks** (sweep) · **Sway** (settle) | **The Cart Turns Aside** | Patience |
| 2 | **Toad** | Swallow it, and give it back | **Gulp** (settle) · **Belly Flop** (leap) · **Long Tongue** (throw) | **Swallow the Moon** | Thick Skin |
| 4 | **Carp** | Against the stream | **Upstream** (leap) · **Backwater** (sweep) · **School** (throw) | **Burnt Tail** | Never Back |
| 5 | **Crane** | One leg, one point | **Peck** (throw) · **Wing Wall** (sweep) · **One Leg** (settle) | **A Thousand Miles White** | Clean Feet |
| 6 | **Quill Boar** | Come and hold me | **Loose Quills** (throw) · **Through the Wall** (leap) · **Wallow** (settle) | **Nobody Moves** | Bristle |
| 7 | **Moth** | What does he look at? | **Dust** (throw) · **Two Eyes** (sweep) · **Drawn to It** (settle) | **Ten Thousand Wings** | Soft |
| 8 | **Cicada** | Loud, then gone | **One Note** (settle) · **Drum** (sweep) · **Shell Drop** (leap) | **The Whole Tree** | Split Back |
| 9 | **Ant** | Many small ones | **Line** (throw) · **Hill** (settle) · **Lift** (sweep) | **The Dam Breaks** | Together |

What each one does, with two twists for each, is in [`trail_skills.csv`](data/beasts/trail_skills.csv). Where a trail begins and what it asks is in [`trails.csv`](data/beasts/trails.csv).

- **Steps.** From tier 2 on, every second level gives a step. A trail has ten: each piece is one, and each pair of twists is one. They come in an order in which something new to **do** is never more than two steps away. Steps never spoil, so whoever only fights loses nothing.
- **A real choice.** There is always more open than you have steps for. At the ending you have learned a little under half, and only near tier 20 nearly everything.
- **Wear** any three skills, one finisher and one habit from any trail or from your own beast, and change them at any shrine. Each starter has three skills and a finisher of its own from the start ([`own_skills.csv`](data/beasts/own_skills.csv)).
- **Your body makes them yours.** A leap counts as your dodge and a settle as your stillness. So a spider's leap leaves a thread, a settling tiger draws strokes, and a snake keeps its loops while it throws. The same Belly Flop is a different tool in five bodies.
- **T spends a full bar of intent,** filled as for people. The blow at a kneeling foe is called Last Stroke for both, and is something else.
- **After the ending trails cross.** Two finished ones meet in a skill that neither holds: **Both Waited** (Mantis and Crane, tier 11), **Flood** (Toad and Carp, tier 12), **Over Their Heads** (Carp and Crane, tier 13), **Three Dark Beats** (Moth and Cicada, tier 14), **Moving Hill** (Quill Boar and Ant, tier 15), **Echo in the Well** (Toad and Cicada, tier 16).

**Limits** ([`rules.json`](data/beasts/rules.json)): skills can stop, turn or fool a boss once in ten seconds, and after that they only hurt. Saves count into the one save of ten seconds. Only the largest discount counts, and nothing costs less than half. Heavy blows go through every settle.

**Is that enough between tiers 5 and 10?** In some 14 hours come 25 steps, 3 evolutions, 2 growths, 5 gifts of the chapters and human form: about one new thing in 23 minutes, with a mark at every level in between. People get a step at every level, so a beast has fewer and leans on marks and forms for the rest. If that feels thin when played, let every level give a step and add trails.
**After tier 10 it is thinner:** about one new thing in 45 minutes, so the further climb needs its new regions, as for people. Ideas for later trails: thunder beast, pangolin, cormorant, tortoise. At tier 9, when animals have bodies again, those whose trails you finished could come to look at you.

## The five starters

| | Snake | Fox | Tiger | Spider | Bird |
|---|---|---|---|---|---|
| **You are** | One long line that gets round things | The one they believe in | The one they are not looking at | Someone who draws a room and fights in it | A purse full of height |
| **The heart** | Hold Strike to **wind** round a foe. He struggles, you answer | Guard leaves a **false fox**. They strike at it, and really hit each other | Lie low outside a foe's gaze: three **strokes** appear on your brow. The pounce spends them | Every dodge leaves a **thread**. Up to five turns round a foe, then pull | The further you **fall** on a foe, the harder. Jump at the moment of contact to win the height back |
| **Good at** | One foe, held | Crowds | One great blow | Preparing the ground | Choosing the moment |
| **Bad at** | Packs and archers | A lone foe, being caught | Hurry, many eyes | Fire, heavy blows cut the threads | The ground, archers |
| **Question it asks** | Hold on, or let go? | Where must I stand so that his blow goes through them? | When does he look away? | Pull now, or one turn more? | How high dare I go? |

Same buttons as the swordsman: strike, held strike, guard, dodge, jump, three skills, finisher.

### Snake

Its body follows the exact path of its head, so everything it does is a line round something. There are four ways of fighting, and a form deepens the way it stands on:

| Way | In one sentence | What grows |
|---|---|---|
| **Venom** | Each drop waits until he does something | What wakes a drop, and where it goes next |
| **Coil** | What he does tightens you | What counts as doing something, and whom you can hold |
| **Shadow** | Whoever has not seen you is wound at once | Ways of not being seen |
| **Water** | Wet, you are longer | Where water comes from, and what the length does |

**Tier 2**, after about 15 minutes

| Form | From | Grade | Condition | New in the hand | Price |
|---|---|---|---|---|---|
| **Viper** | Hatchling | common | Let three foes fall to venom while you are more than 5 m away | A strike out of the pile leaves three drops that are ripe at once, so the foe's very next move hurts it | Two metres shorter than its brothers |
| **Python** | Hatchling | common | Squeeze a foe while it struggles, five times | A struggle tightens your grip: you gain a loop, three at most, and the foe loses balance | The dodge is a third shorter |
| **Grass Snake** | Hatchling | common | Take one foe that never saw you | Lie still for half a second in grass or shadow, and foes lose you, even in a fight. A strike from there winds by itself | No venom |

**Tier 3**, after about 55 minutes

| Form | From | Grade | Condition | New in the hand | Price |
|---|---|---|---|---|---|
| **Five-Pace Viper** | Viper | common | Make twenty drops of venom go off | Walking wakes your venom too: one drop goes off every five steps he takes | Foes who stand still feel little of it |
| **Bamboo Viper** | Viper, Grass Snake | rare | Strike five foes from a bamboo or a post before they see you | From any stem or post you strike 2 m further, leave two ripe drops, and are back up before he turns. Whoever dies of that bite makes no sound | Weak bites on open ground |
| **Black Python** | Python | common | Hold foes wound for sixty seconds in all | With three loops on him he stops straining, and you need not let go: drag him at half your pace for up to 6 s. Whoever he is dragged into loses balance too | It sprints slowly |
| **White Python** | Python | rare | Five times, swing the foe you hold into a friend's blow, and then squeeze | A friend's blow that falls while you hold is stored, three at most. Your squeeze gives each of them back to everybody near, and heals you a little | It shines, and can hardly ever hide |
| **Water Snake** | Python, Grass Snake | common | Strike ten foes while any part of you is in water | Your spit leaves a pool. While any part of you touches water, you are 2 m longer and have one loop more | Dry, it has one loop fewer |
| **Shadow Snake** | Grass Snake | common | Strike ten foes from behind | No grass, no lying still: within 2 m behind a foe you are his shadow. You move as he moves, and nobody sees you until you strike | A fifth less health |

**Tier 5**, after about 4 hours

| Form | From | Grade | Condition | New in the hand | Price |
|---|---|---|---|---|---|
| **Banded Snake** | Five-Pace Viper, Bamboo Viper | common | Block or throw back fifteen blows from foes who carry your venom | Touching you is enough: whoever hits you, is wound by you or crosses your trail takes a drop | Herbs heal you a third less |
| **Barrel Python** | Black Python, White Python | common | Squeeze fifteen foes with three loops round them | You bite while you hold, at him or at his friends | It cannot dodge while it holds |
| **Bow-Shadow** | Shadow Snake, Bamboo Viper | common | Bite back within two seconds after fifteen dodged blows | Guard leaves a painted snake where you were. Whoever strikes it has lost you | No block at all |
| **Hooktail** | Black Python, Water Snake | common | Throw five foes into water or off an edge | The tail sweep becomes a hook of 7 m. It drags light foes straight into your first loop, and pulls you to heavy ones | A missed hook sticks for 0.9 s |
| **Mistwinder** | Shadow Snake, Bamboo Viper, Water Snake | rare | Swing from bamboo to bamboo three times without touching the ground | A jump leaves a ring of mist for 4 s. It is a post in the air: wind it, hang from it, strike down, sling off | After three rings the mist is gone for 4 s |
| **Rain-Caller** | Water Snake, Shadow Snake | rare | Fell eight foes while you lie in water, or drag them into it | Every third blow leaves a pool, and in a pool nobody sees you | Fire and lightning hurt it more |
| **Assassin Viper** | Five-Pace Viper, Bamboo Viper, Shadow Snake | great | In one fight, fell three foes before any of them strikes at you | A dodge makes him lose sight of you for a moment. A bite in the back then leaves three ripe drops, and on a common foe below half his health it is the end | Head on it does a quarter less damage |
| **Both-Ends** | White Python, Shadow Snake | great | Throw back blows of two foes within three seconds, three times in one fight | Dodge without a direction, and you are at your other end, wherever it lies. When one end throws back a blow, the other bites | Two necks can be hurt in full |

**Tier 7**, after about 9 hours

| Form | From | Grade | Condition | New in the hand | Price |
|---|---|---|---|---|---|
| **King Cobra** | Banded Snake, Assassin Viper | common | Let twenty-five foes fall to venom | Drops that are left over leap from a fallen foe to the next one | Reared, its neck is easy to hit |
| **Ox-Binder** | Barrel Python, Hooktail | common | Stay wound round heavy foes for ninety seconds in all | Heavy foes can be held as well as light ones, and their heavy blows tighten you. The next one comes a beat late | Wide sweeps hit it in full |
| **Night Snake** | Bow-Shadow, Mistwinder, Rain-Caller, Assassin Viper | common | Strike thirty foes that had lost sight of you | Time in the dark is loops: each second unseen adds a loop or a drop to your next strike, three at most. Bosses feel it too | A lamp ends it |
| **River Snake** | Rain-Caller, Hooktail, Mistwinder | rare | Three times, fell a whole band without leaving the water | While you are wet, a blow washes you aside instead of hurting, once in ten seconds, and leaves you wound round whoever struck | Dry, it is 2 m shorter |
| **House Snake** | Banded Snake, Both-Ends | common | Break ten arrows on your pile | Lie in a ring for a moment, and for 8 s it moves with you: missiles stop at it, and whoever steps in is wound once | Outside its ring its bites do 15% less |
| **Painted Feet** | Barrel Python, Both-Ends | rare | Throw five different kinds of foe, each against a wall or a post | You run up walls with the foe in your arms. Let go up there, and the fall does more than any squeeze | The feet are in the way: a loop takes 0.8 s |
| **Sleeve Snake** | Bow-Shadow, Assassin Viper | great | Clear three bands in a row, and let nobody see another fall | Dodge into a foe and you are in his sleeve for two seconds. You come out behind anybody whom he passes | A blow that hits him while you are inside hits you as well |

**Tier 9**, after about 15 hours

| Form | From | Grade | Condition | New in the hand | Price |
|---|---|---|---|---|---|
| **Threadneedle** | King Cobra, Night Snake, Sleeve Snake | common | Open twenty-five fights with one strike from hiding or out of the pile | A strike from hiding or out of the pile goes on through him to the next foe, three at most, and leaves its venom in each. With nobody behind him the needle comes back through him | Afterwards everybody sees it |
| **Cast-Skin Python** | Ox-Binder, River Snake, House Snake, Painted Feet | common | Throw twenty-five wound foes into others | Let go, and your skin holds him for 4 s. When you squeeze, it squeezes too, wherever you are, and on the same foe both count | Until the skin is done, blows hurt it more |
| **Lamp-Eater** | Night Snake, Sleeve Snake | rare | Put out twelve lamps, and each time fell a foe in the dark | You make the dark yourself: whoever falls to you takes the light and the sight from 7 m round him for three seconds | It glows for a while after eating a lamp |
| **Swallower** | Ox-Binder, Painted Feet | rare | Finish five foes as large as a seal bearer while you are wound round them | A Last Stroke on a common foe swallows it for 12 s. Then spit it at the others, each in its own manner | While full you are a quarter slower and cannot jump |
| **Flood Snake** | River Snake | rare | Ride the gorge river from end to end, under every bridge, without leaving the water | From a pool you draw a sleeve of water: 4 m more to wind with, and it holds a foe for you | Dry, it is 3 m shorter |
| **Nine Heads** | King Cobra, House Snake | great | Fell three poisoned foes within three seconds | One press bites three foes. One hold winds four, a neck for each, and drops leap between all of them | Never more than one loop round anybody |

**Tier 12**, after about 25 hours

| Form | From | Grade | Condition | New in the hand | Price |
|---|---|---|---|---|---|
| **Black Serpent** | Threadneedle, Lamp-Eater, Nine Heads | common | Strike forty foes who already carry your venom | At three drops his next blow goes where you were a moment ago. That uses up the drops, and they bite together | He strikes at the wrong place, but he strikes at once |
| **Hill-Girdle** | Cast-Skin Python, Swallower, Flood Snake | common | Hold two foes at once, twenty times | Posts and walls hold for you: wind a foe and a post together, and he stays there while you go on. Three at a time | Whoever cuts one binding cuts all of them |
| **Horned Snake** | Flood Snake, Cast-Skin Python | rare | Ten times, leap out of water, wind a foe and take him back in | Leap from pool to pool, as far as you can see one, and take whoever you hold along | Without a pool in sight it cannot dodge far |
| **Marsh-Maker** | Nine Heads, Swallower | rare | Fell fifteen foes who stand in your spit | Where a poisoned foe falls the ground turns to marsh. It gives a drop to whoever stands in it, and slows him | It heals nothing while it stands on dry ground |
| **Moonless Viper** | Threadneedle, Lamp-Eater | great | Clear five camps without resting and without being seen once | After each foe felled unseen you may appear behind the next one at once, up to 12 m away. Against a lone foe a dodge in the last moment does the same, once in ten seconds | Seen, it does a third less until it has hidden again |

**Tier 15**, after about 37 hours

| Form | From | Grade | Condition | New in the hand | Price |
|---|---|---|---|---|---|
| **Long Serpent** | Hill-Girdle, Horned Snake, Marsh-Maker | common | Wind thirty foes who tried to climb over your body | Your lying body is a wall. Whoever climbs over it is wound | It needs a moment to turn |
| **Ash Line** | Black Serpent, Moonless Viper | common | Trip thirty foes who chase you across your own trail | Wherever your body has been in the last 10 s a line of ash stays. Pull, and it goes taut through every foe it crosses | Six metres, for good |
| **Shut-Eye** | Black Serpent, Moonless Viper, Marsh-Maker | rare | Beat the Last Lamplighter again with every lamp put out | Guard shuts your eyes, and it is night: foes hardly see you, and venom ripens twice as fast | With its eyes shut it sees only who moves |
| **Hornless Dragon** | Horned Snake, Hill-Girdle | great | In one storm, throw back three bolts without leaving the water | Rain counts as water. You swim in it, as high as it falls | Between rains, and under a roof, it is a snake again |

**Tier 18**, after about 51 hours

| Form | From | Grade | Condition | New in the hand | Price |
|---|---|---|---|---|---|
| **Nameless Snake** | Long Serpent, Ash Line, Shut-Eye, Hornless Dragon | common | Win one fight in each of six old skins | Before each fight, choose the rule of any common or rare form you have been. It takes the place of a rule of its own | Its own body adds nothing |
| **Mound-Coiler** | Long Serpent | rare | In one fight with a boss, answer five struggles with a squeeze, and finish it while you are wound round it | The ground you fight on lies inside your coil. Each struggle makes it smaller, and whoever touches the edge is wound | You cannot leave either |
| **Torch-Shade** | Shut-Eye, Ash Line | legend | Beat three bosses in a row without a herb | Shut your eyes and it is night. Open them, and every drop of venom on the field bites at once and feeds you | No herbs, ever |
| **Dragon** | Hornless Dragon | legend | In one storm, throw back five bolts from the gorge river, then leap its highest fall with a foe in your coils | It flies and brings its own rain. Hold Strike to pass through everything in the way, then pull, and all of them are wound together | After each pass the scale at its throat lies open for 0.8 s |

Five of 864 ways through:

- **The assassin:** Grass Snake → Shadow Snake → Assassin Viper → Sleeve Snake → Threadneedle → Moonless Viper → Shut-Eye → Torch-Shade
- **The dragon:** Python → Water Snake → Rain-Caller → River Snake → Flood Snake → Horned Snake → Hornless Dragon → Dragon
- **The giant:** Python → Black Python → Barrel Python → Ox-Binder → Swallower → Hill-Girdle → Long Serpent → Mound-Coiler
- **The poisoner:** Viper → Five-Pace Viper → Banded Snake → King Cobra → Nine Heads → Marsh-Maker → Shut-Eye → Torch-Shade
- **The white one:** Python → White Python → Both-Ends → Painted Feet → Cast-Skin Python → Horned Snake → Hornless Dragon → Dragon

**A long body** ([`rules.json`](data/beasts/rules.json), `snakeBody`). It grows from 6 to 18 m, but length is a look and reach is a number: in a fight at most 8.5 m is drawn and the rest thins into ink. Full length is for travel, shrines and the shedding.

*The other four, as drafted before. Bodies II to V open at tiers 2, 5, 9 and 15.*

### Fox

Every foe has one place where it believes you are, and a thin thread shows it. The fox moves the other end of that thread. A lie left at the last moment is always believed.

| | Form | From | Deed | What is different in the hand |
|---|---|---|---|---|
| II | **Motley Fox** | Wild Fox | Make one foe strike another | The false fox runs on the way you were running, and foes run after it. Two tails, so two lies |
| II | **Purple Fox** | Wild Fox | Set foxfire on three foes in one fight | Every fourth bite throws a foxfire. A foe that burns is taken for you by one of the others |
| II | **Black Fox** | Wild Fox | Bring a stone guardian to its knees | The tail is a limb: hold Guard for a true block, let go for a swat. A tap still leaves a lie |
| III | **Skull-Wearer** | Motley Fox, Purple Fox | Bow to the north on the height over Lantern Town, and reach the quay without being struck | Take the face of a common foe who is down, and one of its blows with it, as your second technique |
| III | **Pearl-Breather** | Purple Fox, Black Fox | Give your fire to a beacon of the gorge | Breathe out your pearl. It hangs where you aim and burns, and when you call it back it cuts through everything between |
| III | **Tiger's Usher** | Motley Fox, Black Fox | Lead a stone guardian into a band of three | They believe what is behind you: common foes hesitate and give ground, so you herd them, off ledges or into a slam |
| III | **Ice-Listener** | Black Fox, Purple Fox, Motley Fox | Lay your own ice across the valley lake to the island without once breaking it | Every windup is a rising note. Dodge towards the foe at its height and you land on the weapon, and run up his arm |
| IV | **Fourth Master** | Skull-Wearer, Tiger's Usher | Bring down a band of three, each of them while it chases a false fox or a sound | Foes know you only by sound. Every bite and landing leaves a ring, and they strike at the last ring they heard |
| IV | **Drought Fox** | Pearl-Breather, Ice-Listener | Strike three foes between leaving the ground and touching it | In the air your shadow is the false fox: steer it across a foe, and the others strike him |
| IV | **Horned Steed** | Tiger's Usher, Ice-Listener | Carry Young Tao's load to the Bamboo Shrine without being struck | They aim at a rider who is not there, so blows from behind pass over you. Run through a foe to ram it down, wheel, and again. Blows that hit all round still catch you |
| IV | **Fox of the Mound** | Skull-Wearer, Pearl-Breather, Tiger's Usher, Ice-Listener | Sleep beside the milestone where the road began | Tap Guard: this is home. Tap again within 20 m: you are at home, and what stands where you were is the false one |
| V | **Nine-Tail** | Drought Fox, Horned Steed | Fool nine different kinds of foe | Too famous to lie: foes begin wary. The tails are limbs, and each strikes another foe after your bites |
| V | **Heaven's Fox** | Fourth Master, Drought Fox, Fox of the Mound | When the Copyist draws a fox of his own, stand behind it so that his next stroke cuts it | Point, and that is the fox: the chosen foe takes a lamp, a rock or another foe for you |
| V | **Mangy Fox** | Fox of the Mound, Horned Steed, Fourth Master | Make a boss miss you five times in one fight without leaving a false fox | It has stopped lying, and nobody believes it. Stand still, and foes strike past the real fox at where a clever one would be |

### Tiger

The strongest single blow in the game and the weakest claws. A gaze is a fan on the ground, shown while you lie low. Bosses look away too: while they strike, their eyes are fixed on where you were.

| | Form | From | Deed | What is different in the hand |
|---|---|---|---|---|
| II | **Third Cub** | Cub | Bring down three ink wolves without resting | A pounce that kills frees your paws at once and leaves one stroke, so you leap from fall to fall |
| II | **Leopard Cat** | Cub | Pounce from a stem of bamboo | It clings to stems, walls and eaves. While it hangs above a foe the strokes come, even if he looks up |
| II | **Big Bug** | Cub | Walk through the gate of Ferry Village | Pounce, heave and tail one after the other: each uses all the strokes and spends only one |
| III | **Ghosts' General** | Third Cub, Leopard Cat | Bring down a White Sleeve and do not leave him for five seconds | A human foe who dies under you gets up and walks ahead. Send the ghosts, and foes look at them |
| III | **Meant to Be a Tiger** | Third Cub, Leopard Cat, Big Bug | Stand in front of a foe for five seconds without being hit, then pounce on it | Nobody counts it. Foes ignore it until it strikes, and the strokes come while it stands before them, wagging |
| III | **Warden of the Hill** | Leopard Cat, Big Bug | Leave a scratch at three shrines | Scratch a tree or a post, and 14 m round it are your district. There the strokes come faster, and you can leap back to the scratch |
| III | **Tiger of Zhaocheng** | Big Bug, Third Cub | Carry a fallen ink wolf to Aunt Qiu's doorstep | It lets go. A pinned foe that you release is out of the fight, and once, when you would fall, one of them steps in |
| IV | **Contrary** | Ghosts' General, Meant to Be a Tiger | Beat any boss after falling below a third of your health | It eats whoever is winning: against a foe in better health than you the pounce counts one stroke more |
| IV | **Unteachable** | Meant to Be a Tiger, Warden of the Hill | Hit a guardian with a pounce while it is striking at you, three times in one fight | Your pounce cannot be stopped or steered, and every wall, tree or foe that you crash through adds a stroke to the next one |
| IV | **Tyrant's Bane** | Warden of the Hill, Tiger of Zhaocheng, Ghosts' General | Beat a guardian before touching any lesser foe near it | It walks upright at the strongest foe, in his full gaze, and that draws the strokes |
| IV | **Old White-Brow** | Ghosts' General, Meant to Be a Tiger, Warden of the Hill, Tiger of Zhaocheng | Win a duel with a hidden master, missing one pounce at most | The stare: lie still before a foe and he cannot begin, until one of you moves. His next blow lands where you lay |
| V | **Lord of the Hill** | Unteachable, Tyrant's Bane, Old White-Brow | Let ten blows miss you in one fight without lying low | It no longer hides. Every blow near you that does not touch you draws a stroke, whether you were low, standing, or washing a paw |
| V | **Gate of Nine Faces** | Contrary, Tyrant's Bane | Pass a storm without leaving a ring of 7 m | It plants its feet and draws a threshold. Inside, it strikes and heaves in every direction, and whoever crosses the line draws a stroke |
| V | **Boneless Tiger** | Contrary, Unteachable, Old White-Brow | Slip through three straight blows in one fight | Low, straight blows pass through you. Each pounce leaves a stripe standing, and the next pounce may start from any of them |

### Spider

Threads need no aiming, their ends are where your body was. Turns show as bands round the foe. A heavy blow cuts everything in its mark, so each one asks: pull now with four, or hop through once more? **For those who fear spiders** a round silk festival ball with ribbons replaces the body. It needs its own model and hop, so it is budgeted from the start or not promised.

| | Form | From | Deed | What is different in the hand |
|---|---|---|---|---|
| II | **Old Man Net** | Happy Spider | Stand on the fishing nets by the ferry | Lines that cross tie a knot, and a foe on a knot takes two turns. Eight lines may stand |
| II | **Fly-Tiger** | Happy Spider | Bring down an archer before his second arrow | Its dodge leaves no line. Instead it pounces 11 m on a single thread, and can snap back to where it left |
| II | **Doorkeeper** | Happy Spider | Stand your ground against a stone guardian's slam, and strike before it recovers | Hold Guard and go under a lid. Crawl there for 2 s and come up beneath a foe |
| III | **Bolt of Cloth** | Old Man Net, Doorkeeper | Win a fight that a heavy blow has cut your threads in | Threads are walls of cloth that stop arrows and small foes. Run through your own, and it dresses your wounds |
| III | **Oiled Foot** | Old Man Net, Fly-Tiger | Beat a lake wraith while standing on water | Foes slide along your threads: a rush that meets one is turned down it, into a wall or another foe |
| III | **Cinnabar Dancer** | Fly-Tiger, Doorkeeper | Hit three foes in three leaps | A pounce that lands frees the next, five in a row. Each leaves a red double. Pull, and all of them leap again together |
| III | **Wall Coin** | Doorkeeper, Old Man Net, Fly-Tiger | Hang under Uncle Dao's bridge until he has counted past you | Every dodge leaves a white coin on ground, wall or foe, three at most. Dodge towards one and you come out of it |
| IV | **Sea Spider** | Bolt of Cloth, Oiled Foot | Bring down a seal bearer within 8 m of where it woke | Ropes instead of threads: pull, and even a boss is dragged 4 m towards the other end |
| IV | **Silk and Wood** | Cinnabar Dancer, Wall Coin, Bolt of Cloth | Win the duel with Liu No-String | Do not pull, play. Short lines cut sharp and near, long ones send a slow wave. Three lengths in a row is a chord, and ends every turn at once |
| IV | **Ox-Tail Cutter** | Cinnabar Dancer, Oiled Foot | Bring down a diving paper moth with a line | Threads are edges. A foe that rushes across one is hurt by its own speed |
| IV | **The Guest Arrives** | Bolt of Cloth, Oiled Foot, Cinnabar Dancer, Wall Coin | Spare five who kneel | One thread, always there, that nothing cuts. A foe that crosses it takes two turns, and small foes give up sooner |
| V | **Who Fought the Dragon** | Sea Spider, Ox-Tail Cutter | Throw back three bolts in one storm | You are the bullet. Hang on two lines, draw back, let go, and the lines you pass come with you |
| V | **The Old King's Teacher** | Sea Spider, Silk and Wood, The Guest Arrives | Walk all seven sketched lines to the ink stick | Close a ring with your lines, three sides are enough, and up to three foes inside share the turns of the one who has most |
| V | **A Hundred Glad Things** | The Guest Arrives, Silk and Wood, Ox-Tail Cutter | After the ending, come back to Aunt Qiu's stall | You live on the foe, at hat, shoulder or sleeve, and stitch down the arm that is about to strike |

### Bird

A few wing-beats, given back by any perch. Foes who are looked down on for too long raise their weapon, so: climb, go round, then fall. A plumb line shows where you would land.

| | Form | From | Deed | What is different in the hand |
|---|---|---|---|---|
| II | **Harrier** | Tile Sparrow | Strike down an archer from above | A fall on a light foe grips it. Carry it up, let go, and its fall is the blow |
| II | **Swallow** | Tile Sparrow | Fly under the high bridge of the gorge, and strike a foe without touching anything in between | Speed counts as height. It never has to climb, only to keep moving |
| II | **Dove** | Tile Sparrow | Sing from the roof of the Wild Ferry inn | Two notes: the first marks everyone near, the second breaks any blow that is just about to land |
| III | **Owl** | Harrier, Swallow | Fell five foes that never saw you | Your call shows every foe who turns his head to listen, and a fall on a turned head cannot be braced against |
| III | **Clam** | Swallow, Dove | Fall into the gorge's river from the high bridge, and let yourself sink | It goes up on a bubble and comes down shut. Shut, it endures anything while its breath lasts, and it snaps when it opens |
| III | **Magpie** | Dove, Swallow, Harrier | Cross the gorge on the backs of your ink birds | It builds its own perches: a nest hangs in the air where you hold Jump, two at a time |
| III | **One-Leg** | Harrier, Dove | Fly through the fires of three beacons | It carries fire: fly through a flame and every wing-beat drops a burning feather. You draw where foes may stand |
| IV | **Paired Bird** | Owl, Magpie | Fell two foes with one pass | Your second half mirrors you across the foe. Both fall together, and he can brace to one side only |
| IV | **Pebble-Bearer** | Magpie, Clam | Drop a pebble into the black lake | What it drops stays. Stones pile up in the fight, foes stumble over them, and seven make a perch |
| IV | **Mirage** | Clam, One-Leg | Fall into the black lake of the Inkstone | It breathes a house of mist. For you its floors are solid. Foes inside strike at whatever looks like you |
| IV | **Double-Eyed Rooster** | One-Leg, Owl, Magpie, Clam | Break a guardian's balance from the front | The moult: all feathers go in one fan. For 10 s it is bare, and the only bird that wants the ground |
| V | **Quail of the Marsh** | Pebble-Bearer, Double-Eyed Rooster | Put on your first skin, and beat any boss as an equal in it | It never rises over 3 m, and its wing-beats never run out. It fights between legs, and foes who strike at it strike each other |
| V | **Peng** | Mirage, Paired Bird | Glide from the ink stick to the southern landing without one wing-beat | It does not come down. Each wing-beat presses whatever lies in its shadow |
| V | **Phoenix** | Double-Eyed Rooster, Paired Bird, Pebble-Bearer, Mirage | Sing beside each of the three who were spared | Five colours, and never the same one twice: every different move lights a plume, and with all five it sings |

**Look, trait, price and a line of lore for each are in [`forms.csv`](data/beasts/forms.csv).** The price matters: Torch-Shade, for example, can never use a herb.

## Tier by tier

| Tier | Name | New |
|---|---|---|
| 1 | Low to the Ground | Crate, marks, book of forms |
| **2** | First Shedding | **Evolution:** viper, python or grass snake. Your old skin takes one bolt for you in every storm. Trails: **Mantis, Toad** |
| **3** | Tracks | **Evolution:** the first colours, black and white python, shadow snake. Coat patterns |
| 4 | Knows the Way | First growth. Trust, shown by a dog. People kneel from tier 2, as for the swordsman. **Carp** |
| **5** | Patterned | **Evolution,** with the first great forms, such as the Assassin Viper. Then the paper. **Crane** |
| 6 | Standing Shadow | Second growth. **Human form**, for whoever asks. **Quill Boar** |
| **7** | Hears the Night | **Evolution.** The soot. **Moth** |
| 8 | Leaves the Shell | Third growth. **Cicada** |
| **9** | Startles the Wood | **Evolution:** the body for the ending. A rival who has followed your tracks since tier 5. The inkstone. **Ant** |
| 10 | One Eye Open | One eye, the ending |
| 11 | Into the Hills | A trait of your own choice. The first trails cross |
| **12** | Keeps a Valley | **Evolution.** Two twists at once |
| 13 | Has a Name | **The cicada change:** once in a fight, step out of one skin into another that you chose at the shrine. The empty one takes the next blow. Hunters who bring something against the form you wear most |
| 14 | Three Gates | Three bosses in a row, a skin for each |
| **15** | Great Shedding | **Evolution** |
| 16, 17 | Far Water, One Blow | New region. Duels of one blow |
| **18** | True Size | **The last evolution,** and the only legends. The finisher at the size of the old books |
| 19 | Over the Wall | Paint the last fight |
| 20 | The Second Eye | Dotted by a friend, or by yourself over still water. Then leave the scroll, or stay |

The demon with your own bare outline comes when [`FATE.md`](FATE.md) sends it, as for people.

**Growths** fill the tiers between two evolutions. They come with the tier, change the starter's main move by one rule, and can be seen on the body. If a later form gives that move up, **the growth follows what replaced it**.

| | Tier 4 | Tier 6 | Tier 8 |
|---|---|---|---|
| Snake | **Loose Skin:** Whoever breaks your loops is left holding a ring of skin, and stumbles over it | **Warm Pits:** The foe who will strike next glows, also behind you and through walls | **Two at Once:** Your loops may lie round two foes. Squeeze, and they are slammed together |
| Fox | **Second Voice:** Struck, the false fox yelps, and the foe nearest to it turns as well | **Soot Mask:** While a foe strikes at your lie, nobody sees you until your next bite | **Same Story:** Foes who believe the same lie share what they lose in balance |
| Tiger | **Ruff:** Rise from the grass with a full brow, and common foes step back a pace | **Lit Eye:** What each foe sees is drawn on the ground even while you stand | **Carry:** Leap off a pinned foe and he comes along, and is thrown at the next |
| Spider | **Glue Foot:** A line that ends on wall, tree or post holds until it is used | **Hum:** Whoever touches a line is seen through everything for four seconds, and the line hums before he strikes | **Two on a Line:** Pull with two foes wound, and they are dragged into each other |
| Bird | **Crest:** A perch startles the foe under it: he cannot raise his weapon against you for two seconds | **Night Feathers:** The first fall after two seconds of gliding is never seen coming | **Trailing Thread:** Fly close past a foe, and the thread drags him after you for two seconds |

**What the chapters give** ([`JOURNEY.md`](JOURNEY.md), tiers 3 to 9) hangs on moves that every beast has: a strike out of a sprint, a blow from above, a last-moment dodge, a Last Stroke, the plain chain. So each gift is one rule for all beasts, with one
line of its own for the snake: [`kept.csv`](data/beasts/kept.csv). In Round Hills the snake already **is** the cord, so there the tie learns to hold without it. *"You were expected. For lunch, sixty years ago."*

## Getting about

The gates open at the same ranks as for people, and each starter passes them in its own way: the snake swims the mist where the swordsman rides a sword, the spider lets silk into warm air, the tiger lends its stripes as planks. All forty are in
[`crossings.csv`](data/beasts/crossings.csv). **They belong to the starter and never to a form,** or a form would be a key and not a choice. All eight open within the first two tiers.

## People, heaven and human form

**Trust.** Every region is afraid of you until it has seen you do two good things: free it, let a kneeling foe go, leave a herb on a doorstep. There is no meter. **There is a dog:** it barks, then watches, then sleeps against you. Fear changes where people stand, never what you can reach.
Killing somebody who has surrendered starts the count again. (A foe who has only lost balance is a foe.)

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
- *Known weak spot:* Torch-Shade, which can use no herbs, loses to the first boss in the hands of a beginner one time in four. It cannot be had before tier 15.

## What it costs

**Looks are the small part.** A form may only need a new skin and still need a second body, a thing in the world, or foes who do something new. So each form in the table has two tags, `Body` and `Work`. Both were judged by reading, not by building, and for the snake a critic set them higher than the designers did.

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
| `Forget` | A foe loses its target, or finds it again | Grass snake, Fourth Master | later |
| `Intent` | An event as a blow begins: shape, target, time until it lands, heavy or not | Everybody | yes |
| `Interrupt` | A blow is delayed or broken off | Dove, tiger, hundred glad things | yes |
| `Seize` | Held by somebody at an anchor: wound, pinned, gripped, ridden, swallowed. Accepted, resisted or refused, and it strains, escapes, is let go | Snake, tiger, harrier | yes |
| `Displace` | Pushed or pulled along a way, with an answer for wall, edge and deep water | Hooktail, usher, sea spider | yes |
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
| 3 | Three bandits, the throw, the Python. **Is winding fun? If not, stop here and try another beast** | the proof |
| 4 | **White Python** (blows stored while holding), then **Black Python** (dragging). Same mesh, other skin. **Do these two play differently? If not, colours have failed, and there should be fewer, larger forms** | right after |
| 5 | Venom, then the Viper | valley |
| 6 | Being unseen, then Grass Snake and **Shadow Snake** | valley |
| 7 | **Assassin Viper:** venom and being unseen together. That is phish's first wish whole: eight forms, three new systems | valley |
| 8 | Marks, book, conditions, shrine swaps, one trait. The coat as a plain list first, then on the hide. Until here forms open by their condition alone, without gates | valley |
| 9 | Wolf, archer, guardian and abbot through the same calls: the whole valley as a snake | valley |
| 10 | Five-Pace Viper, Water Snake, Barrel Python. From here on one trail beside each step: Mantis, Toad, Carp, Moth | |
| 11 | The rest of tier 5, trust, human form as talk only, the growths | |
| 12 | Tiers 7 and 9 along the two ways that are loved most, the small ending | |
| 13 | Fox to its second body, tiger to its second body. Then on with the one that plays better | |

**The honest promise:** eight snakes first, then the snake to tier 5 with 18 forms, then on to the ending along the ways that are fun. Tiers 12 to 18, and the other starters beyond their first two bodies, are a store of ideas until then.
Fox and tiger may share a four-legged skeleton and its walking, not their attacks. The bird comes last: five own bodies, its own camera, and foes that answer it.
**Cut first:** Nine Heads, Sleeve Snake, Painted Feet, Mound-Coiler, Nameless Snake, crossed trails, Crane, Quill Boar, Cicada and Ant, the cicada change, the trait of choice, late bodies of the later starters. **Never cut:** the questions after steps 3 and 4, the calls, conditions that are always shown, old skins.

## Open

1. Is winding fun? Everything on the snake's side rests on it, and the proof answers it.
2. Marks, a coat, grades, traits, growths and trails: too much to keep in mind? The three sentences at the top must be enough to play well.
3. The weights of deeds are guesses. They are right when an ordinary player ends a level with about a fifth of each kind.
4. Is +5, +10 and +15% felt at all? If not, make a form's own move stronger, not the whole.
5. Is hiding strong enough against a boss, and too strong against camps? The shadow way has to be tested first.
6. Tier names and a few titles are drafts. No native reader has checked the Chinese, which stands only in the column `Han`.
7. The tail of the story for a beast that chooses to leave the scroll at tier 20.
8. Can a bot measure trails? The balance model does not know them yet. Until then each skill's worth follows from its price, about 2.2 times the breath in damage and half the balance, as for people.
9. Sources named in the papers, not found again by a second reader yet: Sea Spider (《廣東通志》), Ox-Tail Cutter (《本草綱目》), Who Fought the Dragon (《畿輔通志》 and 《仕隱齋涉筆》). Check them before anything is quoted.
10. The novel that phish named is very likely *Becoming the Doomsday Serpent*. We took its pace, small steps with a choice at each, and none of its forms or names: no white snake that grows horns, no crystal, no crown, no prince.
