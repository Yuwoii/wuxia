# The beast path

*Third draft, 2026-12-23: the longer climb and what a beast learns on it. After six critics. For the Unreal game, solo first. Nothing of it is built or played: numbers come from arithmetic and bots.
**75 forms are designed, 12 are promised first.** See [What it costs](#what-it-costs). Every form with its condition, rule, trait and price is in
[`data/beasts`](data/beasts/README.md). Longer papers with moves, sums and sources are in [`beasts/papers`](beasts/papers). The snake for the proof has its own page: [`SNAKE_PROOF`](beasts/SNAKE_PROOF.md).*

phish: "a monster path where you can be a monster like a snake with a different leveling path where the monster evolves at certain levels and conditions with lots of evolution options and monster specific traits
and skills ... different beast option starters that could all evolve in different directions depending on the conditions met".

## The idea

People in the painting were drawn with an outline, and an outline fixes a shape. Beasts were laid down as wash without one. Chinese painters call that method "boneless". **So a beast can become something else, and a person cannot.**

> A swordsman climbs by learning. **A beast climbs by changing shape, and it becomes what it does.**

Three sentences a player needs, and no more:

1. **Every level paints a mark on your hide,** and which one depends on how you fought.
2. **At tiers 2, 5, 10 and 15 you evolve,** if you have the marks and did one deed. The book of forms always shows both.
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
| **Fang** | Blows that land, foes who lose their balance | +1.1% damage, but not on techniques | Foes kneel a third longer |
| **Hide** | Blows thrown back, blocked, or taken without letting go | -1% damage taken | Once between rests, a fatal blow leaves you standing |
| **Shadow** | Dodges that avoid a blow, foes struck before they saw you | +1.2% damage for 2 s after an avoided blow | A last-moment dodge is ready again at once |
| **Breath** | Techniques, and what is spat, sung, burned or poisoned | +1.4% technique damage | Techniques cost a quarter less |
| **Roam** | New ground, heights, crossings, foes far from the last one | +2% breath regained | A kill gives back 3% of your health |

- **A level paints the mark of what you did most.** Always, so the hide tells the truth. Each kind of deed has a weight ([`events.csv`](data/beasts/events.csv)), since a bite is quick and a new shore is rare.
- **The coat** is your last 50 marks, painted where you can see them. Older ones sink in: +0.5% health and +0.28% damage each, whatever their kind, up to 150 of them. Two patterns can be closed at once, never three. **That is the beast's build,** and it follows you when you change how you fight.
- **From tier 11 every grade paints a mark,** or changing your mind would take hours up there. At the very top each further level's worth of fighting still paints one.
- **A pinned form leaves a dot.** If at least 15% of a level was played the way of the form you want, a small dot appears beside the mark. Dots count for that evolution and for nothing else. So nobody has to play badly to get a form, and wanting one never spoils your coat.

Breath here is what people call qi.

## Evolution

| Into stage | At the gate into tier | Looks at the last | Asks for, marks and dots together | Forms |
|---|---|---|---|---|
| II | 2 (after 15 minutes) | 10 levels | 3 of one kind | 3 |
| III | 5 (about 4 hours) | 30 | 8 of one kind | 4 |
| IV | 10 (about 18 hours) | 50 | 13 of one kind | 4 |
| V | 15 (about 37 hours) | 50 | 13 of one kind | 3 |

*Hours follow [`pace.csv`](data/pace.csv) and are guesses.* A few forms ask for some of every kind instead (1, 2, 4, 4), and at least one child of every first and third-stage form asks for no marks at all.

- **One deed** besides, such as *squeeze a foe while it struggles, five times*. It can be done at any time and counts from the first minute.
- **Nothing is hidden.** The book shows every form as a black outline, with its marks, its deed in one plain sentence, and how far you are.
- **Try it early.** Once the pinned form's deed is done its outline fills with colour, and at each shrine you may wear it for one fight before its gate. So there is always something to look forward to.
- **The moment itself.** After an evolution a band made for the new form is waiting, and you cannot lose anything in that fight.
- **You keep what you loved.** A new form carries the trait of the form it grew out of, for nothing. From tier 11 you choose one more, from any form you have ever been. So the way you came matters as well as where you are.
- **Nobody is ever stuck.** If your marks fit no form, the nearest one asks only for its deed. You can also pass the gate as you are and evolve later at any shrine.
- **An evolution is an option, not power.** All stages are equally strong at the same rank. Staying a small snake for twenty tiers is a legal and slightly funny way to win.
- **Old skins** hang in every shrine. Put one on, and you can evolve from there in another direction. Nothing counts how many you have.

**What changes with a form:** always one rule in the hand, never "more damage", and always an honest price. **A trait never lifts the price of the skin you wear.** And whatever saves you from a blow, only one such thing works in any ten seconds.

## Trails: what a beast learns

*Added when the climb became longer: about 14 hours now lie between the evolutions at tiers 5 and 10. Two critics, a player and a builder, took a first version apart. Nobody has played any of it.*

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

**Is that enough between tiers 5 and 10?** In some 14 hours come 25 steps, 3 growths, 5 gifts of the chapters, human form and the cicada change: about one new thing in 24 minutes, with a mark at every level in between. People get a step at every level, so a beast has fewer and leans on marks and forms for the rest. If that feels thin when played, let every level give a step and add trails.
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

Its body follows the exact path of its head, so everything it does is a line round something. Reach comes from length, never damage.

| | Form | From | Marks | Deed | What is different in the hand |
|---|---|---|---|---|---|
| II | **Viper** | Hatchling | fang | Let three foes fall to venom while you are more than 5 m away | A strike out of the pile leaves three drops that are ripe at once, so the foe's very next move hurts it |
| II | **Python** | Hatchling | hide | Squeeze a foe while it struggles, five times | A struggle tightens your grip: you gain a loop, three at most, and the foe loses balance |
| II | **Grass Snake** | Hatchling | none | Take one foe that never saw you | Lie still for half a second in grass or shadow, and foes lose you, even in a fight. A strike from there winds by itself |
| III | **Banded Snake** | Viper, Grass Snake | breath | Read the stone of the House of Yong | The poison is in the skin: whoever hits you, or is wound by you, takes venom, and so does whoever crosses your trail |
| III | **Hooktail** | Viper, Python | fang | Throw a foe into deep water | The tail sweep becomes a hook of 7 m. It fetches light foes, and pulls you to heavy ones |
| III | **Both-Ends** | Python, Grass Snake | hide | Throw back blows of two different foes within 3 s | Dodge without a direction, and you are at your other end, wherever it lies. When one end throws back a blow, the other bites |
| III | **Mistwinder** | Grass Snake, Viper | roam | Swing from bamboo to bamboo three times without touching the ground | A jump leaves a ring of mist for 4 s. It is a post in the air: wind it, hang from it, strike down, sling off |
| IV | **Swallower** | Hooktail, Both-Ends, Banded Snake | fang | Finish a seal bearer, or any foe as large | A Last Stroke on a common foe swallows it for 12 s. Then spit it at the others, each in its own manner |
| IV | **Flood Snake** | Hooktail, Mistwinder | roam | Ride the gorge river from end to end, under every bridge, without leaving the water | Every third blow leaves a pool. From a pool you draw a sleeve of water: 4 m more to wind with, and the next blow washes you aside instead of hurting |
| IV | **Painted Feet** | Mistwinder, Both-Ends | even | Carry a wound foe ten metres without letting go | It walks while wound, at full speed, up walls too, with the foe in its arms |
| IV | **House Snake** | Banded Snake, Both-Ends, Hooktail, Mistwinder | none | Lie in a ring until three arrows have broken on you, in one fight | Lie in a ring for a moment, and for 8 s it moves with you: missiles stop at it, and whoever steps in is wound once |
| V | **Dragon** | Flood Snake, Painted Feet, Swallower | roam | Swim the gorge upstream and leap from the water at its western end | It fights in flight. Hold Strike to pass 12 m through everything in the way, and it brings its own rain |
| V | **Torch-Shade** | Swallower, Flood Snake, House Snake | breath | Beat the Last Lamplighter again without a herb | Guard shuts its eyes and it is night: foes hardly see, and venom ripens. Open them, and every drop of venom on the field bites at once and feeds you |
| V | **Ash Line** | House Snake, Painted Feet | shadow | Go back to where you hatched, and lie down | Wherever your body has been in the last 10 s a line of ash stays. Pull, and it goes taut through every foe it crosses |

### Fox

Every foe has one place where it believes you are, and a thin thread shows it. The fox moves the other end of that thread. A lie left at the last moment is always believed.

| | Form | From | Marks | Deed | What is different in the hand |
|---|---|---|---|---|---|
| II | **Motley Fox** | Wild Fox | shadow | Make one foe strike another | The false fox runs on the way you were running, and foes run after it. Two tails, so two lies |
| II | **Purple Fox** | Wild Fox | breath | Set foxfire on three foes in one fight | Every fourth bite throws a foxfire. A foe that burns is taken for you by one of the others |
| II | **Black Fox** | Wild Fox | none | Bring a stone guardian to its knees | The tail is a limb: hold Guard for a true block, let go for a swat. A tap still leaves a lie |
| III | **Skull-Wearer** | Motley Fox, Purple Fox | shadow | Bow to the north on the height over Lantern Town, and reach the quay without being struck | Take the face of a common foe who is down, and one of its blows with it, as your second technique |
| III | **Pearl-Breather** | Purple Fox, Black Fox | breath | Give your fire to a beacon of the gorge | Breathe out your pearl. It hangs where you aim and burns, and when you call it back it cuts through everything between |
| III | **Tiger's Usher** | Motley Fox, Black Fox | hide | Lead a stone guardian into a band of three | They believe what is behind you: common foes hesitate and give ground, so you herd them, off ledges or into a slam |
| III | **Ice-Listener** | Black Fox, Purple Fox, Motley Fox | fang | Lay your own ice across the valley lake to the island without once breaking it | Every windup is a rising note. Dodge towards the foe at its height and you land on the weapon, and run up his arm |
| IV | **Fourth Master** | Skull-Wearer, Tiger's Usher | shadow | Bring down a band of three, each of them while it chases a false fox or a sound | Foes know you only by sound. Every bite and landing leaves a ring, and they strike at the last ring they heard |
| IV | **Drought Fox** | Pearl-Breather, Ice-Listener | roam | Strike three foes between leaving the ground and touching it | In the air your shadow is the false fox: steer it across a foe, and the others strike him |
| IV | **Horned Steed** | Tiger's Usher, Ice-Listener | hide | Carry Young Tao's load to the Bamboo Shrine without being struck | They aim at a rider who is not there, so blows from behind pass over you. Run through a foe to ram it down, wheel, and again. Blows that hit all round still catch you |
| IV | **Fox of the Mound** | Skull-Wearer, Pearl-Breather, Tiger's Usher, Ice-Listener | none | Sleep beside the milestone where the road began | Tap Guard: this is home. Tap again within 20 m: you are at home, and what stands where you were is the false one |
| V | **Nine-Tail** | Drought Fox, Horned Steed | even | Fool nine different kinds of foe | Too famous to lie: foes begin wary. The tails are limbs, and each strikes another foe after your bites |
| V | **Heaven's Fox** | Fourth Master, Drought Fox, Fox of the Mound | breath | When the Copyist draws a fox of his own, stand behind it so that his next stroke cuts it | Point, and that is the fox: the chosen foe takes a lamp, a rock or another foe for you |
| V | **Mangy Fox** | Fox of the Mound, Horned Steed, Fourth Master | hide | Make a boss miss you five times in one fight without leaving a false fox | It has stopped lying, and nobody believes it. Stand still, and foes strike past the real fox at where a clever one would be |

### Tiger

The strongest single blow in the game and the weakest claws. A gaze is a fan on the ground, shown while you lie low. Bosses look away too: while they strike, their eyes are fixed on where you were.

| | Form | From | Marks | Deed | What is different in the hand |
|---|---|---|---|---|---|
| II | **Third Cub** | Cub | fang | Bring down three ink wolves without resting | A pounce that kills frees your paws at once and leaves one stroke, so you leap from fall to fall |
| II | **Leopard Cat** | Cub | shadow | Pounce from a stem of bamboo | It clings to stems, walls and eaves. While it hangs above a foe the strokes come, even if he looks up |
| II | **Big Bug** | Cub | none | Walk through the gate of Ferry Village | Pounce, heave and tail one after the other: each uses all the strokes and spends only one |
| III | **Ghosts' General** | Third Cub, Leopard Cat | shadow | Bring down a White Sleeve and do not leave him for five seconds | A human foe who dies under you gets up and walks ahead. Send the ghosts, and foes look at them |
| III | **Meant to Be a Tiger** | Third Cub, Leopard Cat, Big Bug | even | Stand in front of a foe for five seconds without being hit, then pounce on it | Nobody counts it. Foes ignore it until it strikes, and the strokes come while it stands before them, wagging |
| III | **Warden of the Hill** | Leopard Cat, Big Bug | roam | Leave a scratch at three shrines | Scratch a tree or a post, and 14 m round it are your district. There the strokes come faster, and you can leap back to the scratch |
| III | **Tiger of Zhaocheng** | Big Bug, Third Cub | hide | Carry a fallen ink wolf to Aunt Qiu's doorstep | It lets go. A pinned foe that you release is out of the fight, and once, when you would fall, one of them steps in |
| IV | **Contrary** | Ghosts' General, Meant to Be a Tiger | breath | Beat any boss after falling below a third of your health | It eats whoever is winning: against a foe in better health than you the pounce counts one stroke more |
| IV | **Unteachable** | Meant to Be a Tiger, Warden of the Hill | fang | Hit a guardian with a pounce while it is striking at you, three times in one fight | Your pounce cannot be stopped or steered, and every wall, tree or foe that you crash through adds a stroke to the next one |
| IV | **Tyrant's Bane** | Warden of the Hill, Tiger of Zhaocheng, Ghosts' General | hide | Beat a guardian before touching any lesser foe near it | It walks upright at the strongest foe, in his full gaze, and that draws the strokes |
| IV | **Old White-Brow** | Ghosts' General, Meant to Be a Tiger, Warden of the Hill, Tiger of Zhaocheng | none | Win a duel with a hidden master, missing one pounce at most | The stare: lie still before a foe and he cannot begin, until one of you moves. His next blow lands where you lay |
| V | **Lord of the Hill** | Unteachable, Tyrant's Bane, Old White-Brow | none | Let ten blows miss you in one fight without lying low | It no longer hides. Every blow near you that does not touch you draws a stroke, whether you were low, standing, or washing a paw |
| V | **Gate of Nine Faces** | Contrary, Tyrant's Bane | hide | Pass a storm without leaving a ring of 7 m | It plants its feet and draws a threshold. Inside, it strikes and heaves in every direction, and whoever crosses the line draws a stroke |
| V | **Boneless Tiger** | Contrary, Unteachable, Old White-Brow | shadow | Slip through three straight blows in one fight | Low, straight blows pass through you. Each pounce leaves a stripe standing, and the next pounce may start from any of them |

### Spider

Threads need no aiming, their ends are where your body was. Turns show as bands round the foe. A heavy blow cuts everything in its mark, so each one asks: pull now with four, or hop through once more? **For those who fear spiders** a round silk festival ball with ribbons replaces the body. It needs its own model and hop, so it is budgeted from the start or not promised.

| | Form | From | Marks | Deed | What is different in the hand |
|---|---|---|---|---|---|
| II | **Old Man Net** | Happy Spider | none | Stand on the fishing nets by the ferry | Lines that cross tie a knot, and a foe on a knot takes two turns. Eight lines may stand |
| II | **Fly-Tiger** | Happy Spider | fang | Bring down an archer before his second arrow | Its dodge leaves no line. Instead it pounces 11 m on a single thread, and can snap back to where it left |
| II | **Doorkeeper** | Happy Spider | hide | Stand your ground against a stone guardian's slam, and strike before it recovers | Hold Guard and go under a lid. Crawl there for 2 s and come up beneath a foe |
| III | **Bolt of Cloth** | Old Man Net, Doorkeeper | hide | Win a fight that a heavy blow has cut your threads in | Threads are walls of cloth that stop arrows and small foes. Run through your own, and it dresses your wounds |
| III | **Oiled Foot** | Old Man Net, Fly-Tiger | roam | Beat a lake wraith while standing on water | Foes slide along your threads: a rush that meets one is turned down it, into a wall or another foe |
| III | **Cinnabar Dancer** | Fly-Tiger, Doorkeeper | fang | Hit three foes in three leaps | A pounce that lands frees the next, five in a row. Each leaves a red double. Pull, and all of them leap again together |
| III | **Wall Coin** | Doorkeeper, Old Man Net, Fly-Tiger | shadow | Hang under Uncle Dao's bridge until he has counted past you | Every dodge leaves a white coin on ground, wall or foe, three at most. Dodge towards one and you come out of it |
| IV | **Sea Spider** | Bolt of Cloth, Oiled Foot | hide | Bring down a seal bearer within 8 m of where it woke | Ropes instead of threads: pull, and even a boss is dragged 4 m towards the other end |
| IV | **Silk and Wood** | Cinnabar Dancer, Wall Coin, Bolt of Cloth | breath | Win the duel with Liu No-String | Do not pull, play. Short lines cut sharp and near, long ones send a slow wave. Three lengths in a row is a chord, and ends every turn at once |
| IV | **Ox-Tail Cutter** | Cinnabar Dancer, Oiled Foot | fang | Bring down a diving paper moth with a line | Threads are edges. A foe that rushes across one is hurt by its own speed |
| IV | **The Guest Arrives** | Bolt of Cloth, Oiled Foot, Cinnabar Dancer, Wall Coin | none | Spare five who kneel | One thread, always there, that nothing cuts. A foe that crosses it takes two turns, and small foes give up sooner |
| V | **Who Fought the Dragon** | Sea Spider, Ox-Tail Cutter | fang | Throw back three bolts in one storm | You are the bullet. Hang on two lines, draw back, let go, and the lines you pass come with you |
| V | **The Old King's Teacher** | Sea Spider, Silk and Wood, The Guest Arrives | even | Walk all seven sketched lines to the ink stick | Close a ring with your lines, three sides are enough, and up to three foes inside share the turns of the one who has most |
| V | **A Hundred Glad Things** | The Guest Arrives, Silk and Wood, Ox-Tail Cutter | shadow | After the ending, come back to Aunt Qiu's stall | You live on the foe, at hat, shoulder or sleeve, and stitch down the arm that is about to strike |

### Bird

A few wing-beats, given back by any perch. Foes who are looked down on for too long raise their weapon, so: climb, go round, then fall. A plumb line shows where you would land.

| | Form | From | Marks | Deed | What is different in the hand |
|---|---|---|---|---|---|
| II | **Harrier** | Tile Sparrow | fang | Strike down an archer from above | A fall on a light foe grips it. Carry it up, let go, and its fall is the blow |
| II | **Swallow** | Tile Sparrow | shadow | Fly under the high bridge of the gorge, and strike a foe without touching anything in between | Speed counts as height. It never has to climb, only to keep moving |
| II | **Dove** | Tile Sparrow | none | Sing from the roof of the Wild Ferry inn | Two notes: the first marks everyone near, the second breaks any blow that is just about to land |
| III | **Owl** | Harrier, Swallow | shadow | Fell five foes that never saw you | Your call shows every foe who turns his head to listen, and a fall on a turned head cannot be braced against |
| III | **Clam** | Swallow, Dove | hide | Fall into the gorge's river from the high bridge, and let yourself sink | It goes up on a bubble and comes down shut. Shut, it endures anything while its breath lasts, and it snaps when it opens |
| III | **Magpie** | Dove, Swallow, Harrier | roam | Cross the gorge on the backs of your ink birds | It builds its own perches: a nest hangs in the air where you hold Jump, two at a time |
| III | **One-Leg** | Harrier, Dove | breath | Fly through the fires of three beacons | It carries fire: fly through a flame and every wing-beat drops a burning feather. You draw where foes may stand |
| IV | **Paired Bird** | Owl, Magpie | shadow | Fell two foes with one pass | Your second half mirrors you across the foe. Both fall together, and he can brace to one side only |
| IV | **Pebble-Bearer** | Magpie, Clam | roam | Drop a pebble into the black lake | What it drops stays. Stones pile up in the fight, foes stumble over them, and seven make a perch |
| IV | **Mirage** | Clam, One-Leg | breath | Fall into the black lake of the Inkstone | It breathes a house of mist. For you its floors are solid. Foes inside strike at whatever looks like you |
| IV | **Double-Eyed Rooster** | One-Leg, Owl, Magpie, Clam | none | Break a guardian's balance from the front | The moult: all feathers go in one fan. For 10 s it is bare, and the only bird that wants the ground |
| V | **Quail of the Marsh** | Pebble-Bearer, Double-Eyed Rooster | none | Put on your first skin, and beat any boss as an equal in it | It never rises over 3 m, and its wing-beats never run out. It fights between legs, and foes who strike at it strike each other |
| V | **Peng** | Mirage, Paired Bird | roam | Glide from the ink stick to the southern landing without one wing-beat | It does not come down. Each wing-beat presses whatever lies in its shadow |
| V | **Phoenix** | Double-Eyed Rooster, Paired Bird, Pebble-Bearer, Mirage | even | Sing beside each of the three who were spared | Five colours, and never the same one twice: every different move lights a plume, and with all five it sings |

**Look, trait, price and a line of lore for each are in [`forms.csv`](data/beasts/forms.csv).** The price matters: Torch-Shade, for example, can never use a herb.

## Tier by tier

| Tier | Name | New |
|---|---|---|
| 1 | Low to the Ground | Crate, marks, book of forms |
| **2** | First Shedding | **Evolution II**, and the old form's trait comes along. Your old skin takes one bolt for you in every storm. Trails: **Mantis, Toad** |
| 3 | Tracks | Coat patterns |
| 4 | Knows the Way | Trust, shown by a dog. People kneel from tier 2, as for the swordsman. **Carp** |
| **5** | Patterned | **Evolution III**, and nothing else for the first level. Then the paper. **Crane** |
| 6 | Standing Shadow | First growth. **Human form**, for whoever asks. **Quill Boar** |
| 7 | Hears the Night | Second growth. The soot. **Moth** |
| 8 | Leaves the Shell | Third growth. **Cicada** |
| 9 | Startles the Wood | **The cicada change:** once in a fight, step out of one skin into another that you chose at the shrine. The empty one takes the next blow. A rival who has followed your tracks since tier 5. The inkstone. **Ant** |
| **10** | One Eye Open | **Evolution IV at the gate**, one eye, the ending |
| 11, 12 | Into the Hills, Keeps a Valley | A trait of your own choice. Two twists at once. The first trails cross |
| 13, 14 | Has a Name, Three Gates | Hunters who bring something against the form you wear most. Three bosses in a row, a skin for each |
| **15** | Great Shedding | **Evolution V** |
| 16 to 19 | Far Water, One Blow, True Size, Over the Wall | New region. Duels of one blow. The finisher at the size of the old books. Paint the last fight |
| 20 | The Second Eye | Dotted by a friend, or by yourself over still water. Then leave the scroll, or stay |

The demon with your own bare outline comes when [`FATE.md`](FATE.md) sends it, as for people.

**Growths** fill the long way between evolutions III and IV. They come with the tier, change the starter's main move by one rule, and can be seen on the body. If a later form gives that move up, **the growth follows what replaced it**: two foes struck in one pass of the Dragon are slammed together, and a sound of the Fourth Master yelps and hides him.

| | Tier 6 | Tier 7 | Tier 8 |
|---|---|---|---|
| Snake | **Warm Pits:** the foe who will strike next glows, even behind you | **Loose Skin:** whoever breaks your loops stumbles over a ring of skin | **Two at Once:** loops round two foes. Squeeze, and they are slammed together |
| Fox | **Second Voice:** the struck false fox yelps, and the nearest foe turns too | **Soot Mask:** unseen while a foe strikes at your lie | **Same Story:** foes fooled together lose balance together |
| Tiger | **Ruff:** rise with a full brow, and common foes step back | **Lit Eye:** gazes show while you stand | **Carry:** a pinned foe is thrown at the next one |
| Spider | **Glue Foot:** a line tied to wall or tree holds until used | **Hum:** a line hums before its foe strikes | **Two on a Line:** pull, and two foes crash together |
| Bird | **Crest:** a perch startles the foe under it | **Night Feathers:** the first fall out of a long glide is not seen coming | **Trailing Thread:** fly close past a foe, and he is dragged after you |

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

- **Forms** (`fight`). Every form is a budget of damage, balance, reach and risk ([`budgets.csv`](data/beasts/budgets.csv)), played against six kinds of fight by a novice, a steady and a master bot. Over all scenes every form ends within 7% of the swordsman. In single fights nine in ten lie between 0.84 and 1.22, and that spread is the point of having forms.
  How often bosses are floored was set by the bots of the browser game.
- **Coats** (`coat`). From the weakest coat to the strongest it is 10% at level 50 and 14% at level 200, so no kind of mark is a must. On the same body a coat gives some 5 to 20% **less** than well-placed vessels do. That room is meant for traits, growths and the choice of skin, which the model does not know.
- **Evolutions** (`grow`). Whoever pins a form and plays a little towards it has its marks at every gate. Whoever ignores the book is let through by the nearest-form rule at 2 to 6% of gates. **Whether they also have the deed is not known:** no bot does deeds.
- **What it cannot show:** the model has no space, no hands and no second phase of a boss. It finds numbers that are far off, not whether anything is fun. The budgets are starting values, to be tuned again for each form that is really built.
- *Known weak spot:* Torch-Shade, which can use no herbs, loses to the first boss in the hands of a beginner one time in four. It cannot be had before tier 15.

## What it costs

**Looks are the small part.** A form may only need a new skin and still need a second body, a thing in the world, or foes who do something new. So each form in the table has two tags, `Body` and `Work`. Both were judged by reading, not by building.

| | Body: skin | parts | own | Work: numbers and effects | own clips | a new system |
|---|---|---|---|---|---|---|
| Snake | 7 | 7 | 1 | 5 | 3 | 7 |
| Fox | 9 | 5 | 1 | 5 | 3 | 7 |
| Tiger | 11 | 3 | 1 | 7 | 4 | 4 |
| Spider | 15 | 0 | 0 | 7 | 2 | 6 |
| Bird | 9 | 1 | 5 | 5 | 2 | 8 |
| **All** | 51 | 16 | 8 | 29 | 14 | 32 |

**The largest hidden bill is foes.** In the browser game a foe can only see, chase and hurt the one player. Foxes need foes who hit each other, tigers need a gaze, snakes need foes who can be held. If each beast reached into each foe, 21 foes times five starters would never end. So every foe answers the same few calls:

| Call | What | For | In the first bandit? |
|---|---|---|---|
| `Perceive` | Where a foe thinks its target is, where it looks, how awake it is | Tiger, grass snake, every hiding form | yes |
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
| 4 | Viper, then Grass Snake: a real choice of three | valley |
| 5 | Marks, book, shrine swaps, one trait. The coat as a plain list first, then on the hide | valley |
| 6 | Wolf, archer, guardian and abbot through the same calls: the whole valley as a snake | valley |
| 7 | Banded Snake, Hooktail, then Mistwinder and Both-Ends: stage III whole | |
| 8 | Trust, human form as talk only, the growths. From step 5 on one trail beside each step: Mantis, Toad, Carp, Moth | |
| 9 | House Snake and Flood Snake, the small ending. Then Painted Feet and Swallower | |
| 10 | Fox to stage II, tiger to stage II. Then III for the one that plays better | |
| 11 | One spider and one bird, each as a test of its body | |

**The honest promise:** the snake to stage IV, twelve forms and, by a rough guess, 45 clips for it and 20 for its foes. Then the first two stages of fox and tiger, eight more. The other 55 are a store of ideas until those are fun.
Fox and tiger may share a four-legged skeleton and its walking, not their attacks. The bird comes last: five own bodies, its own camera, and foes that answer it.
**Cut first:** stage V everywhere, crossed trails, Crane, Quill Boar, Cicada and Ant, the cicada change, the trait of choice, stage IV of the later starters. **Never cut:** the question after step 3, the calls, deeds that are always shown, old skins.

## Open

1. Is winding fun? Everything on the snake's side rests on it, and the proof answers it.
2. Marks, a coat, traits, growths and now trails: too much to keep in mind? The three sentences at the top must be enough to play well.
3. The weights of deeds are guesses. They are right when an ordinary player ends a level with about a fifth of each kind.
4. Tier names and a few titles are drafts. No native reader has checked the Chinese, which stands only in the column `Han`.
5. The tail of the story for a beast that chooses to leave the scroll at tier 20.
6. Can a bot measure trails? The balance model does not know them yet. Until then each skill's worth follows from its price, about 2.2 times the breath in damage and half the balance, as for people.
7. Sources named in the papers, not found again by a second reader yet: Sea Spider (《廣東通志》), Ox-Tail Cutter (《本草綱目》), Who Fought the Dragon (《畿輔通志》 and 《仕隱齋涉筆》). Check them before anything is quoted.
