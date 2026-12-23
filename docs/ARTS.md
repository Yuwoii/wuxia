# The martial arts

*First full design, 2026-12-23. For the Unreal game, nothing of it is built or played, and phish has not judged it. Twelve styles by six designers, 69 faults found by three critics (a player, a rules breaker, a builder), then repaired.
Every number is arithmetic. The styles themselves are data in [`data/arts`](data/arts/README.md); long papers are in [`arts/papers`](arts/papers), and where they differ, this page and the data win.*

phish: "make it possible to learn different kinda skills ... different finisher moves, different 1,2,3 button skills etc, drunken fighter iconic wuxia styles like wudang, or tang poison arts ... wudang finisher (press t sword intent) or tang theme, or fire clan theme or demon theme
... yeah actually different skills sounds better".

## The idea

**A style is a different answer to the same blow.** A bandit raises his sword. Wudang lends him an empty place to fall into. The drunkard is already lying down. The fire clan swings white iron into it. The Tang let it come, because swinging is what drives the poison home. The demon feels nothing, for eight seconds.
So these are twelve ways to fight and not twelve colours. If two styles ever answer a blow the same way, one of them goes.

| Tier | Hours | Style | Hand | What it does when a blow comes | T |
|---|---|---|---|---|---|
| 1 | 0 | **House of Yong** | sword | It turns the blow aside with the edge and goes on with its own sentence where it was interrupted. | A Thousand Tips, One Stroke · Wild Script |
| 2 | 0.3 | **Wudang** | sword | It lends the blow an empty place to fall into and keeps the force. While he stumbles past, he is open. | Sword Intent · The Millstone Turns |
| 3 | 0.9 | **Drunken Fist** | empty | He has already fallen over, on purpose and exactly where he meant to: the swing goes through the air above him and the man who charges trips on him. | The Paper Donkey · Li Steps Out |
| 4 | 2.3 | **Fire Clan** | blade | It does not guard or step aside: it swings white-hot iron straight into the blow, as a hammer meets an anvil, and beats it back. | Fire Tree · Seal the Kiln |
| 6 | 6.4 | **Tang Clan** | hidden | Tang lets the blow come, because swinging it is what drives the poison home: the arm that strikes is the arm that pays. | A Hundred Drawers · Seven Steps |
| 7 | 8.9 | **The Red Ledger** | blade | The demon cuts straight through the blow and feels nothing. He has eight seconds to bring down whoever struck, or the wound arrives after all. | Every Debt Has Its Owner · The Heart's Flesh |
| 8 | 11.7 | **Iron Bell** | empty | He does not move, and takes his hands away: the weapon breaks on him like a log on a bell, and everyone near is shaken by the sound. | The Bell Returns · The Wooden Rooster |
| 10 | 18.0 | **Pole and Spear** | long | The blow never arrives: he has to step in to strike, and the point is already lying where he must step. | Twenty Years of Pear Blossom · The Third Load |
| 12 | 25.2 | **Zither of the Bell Cliff** | strings | The answer was played two steps ago: it is still on its way, and reaches him just as his arm comes down. | Seven Strings Across the Field · The Great Sound |
| 13 | 29.0 | **Thunder Rites** | sword | The thunder priest steps out of the blow as late as he dares, and lightning finds the man who followed him into the empty place. | Seven Stars, One Road · Read in the Ninth Heaven |
| 15 | 37.2 | **Winter Chart** | sword | It does nothing until the blow can no longer change its mind. Then one cut leaves later than the blow and arrives before it. | Like Earth Falling · Fishing Alone |
| 17 | 46.0 | **String Puppets** | hidden | The puppeteer stops moving, so the blow goes to the one who still does, and that one is made of wood. | The Hands Above · Full House |

*Hours at a steady pace, by `data/pace.csv`. Everything phish named is open by tier 7. Five styles open only on the further climb.*

**Twelve are designed, one is built first, six are promised:** the House of Yong, Wudang, Drunken Fist, Fire Clan, Tang Clan, the Red Ledger (the demonic one). The other six are a store until those are fun.

## What the player does

- **1, 2, 3** are three skills, **T** is a finisher that spends a full bar of Intent. All four are chosen freely from everything learned, from any style, and changed for nothing outside a fight.
- **One stance** is held. It gives the weapon, the last two of the five cuts, the footwork, and **one rule** that changes what guarding, dodging or striking does.
- **Each skill has a line that works only at home,** in its own stance. So mixing is free, and staying whole is rewarded with play and not with percent.
- A skill from another hand is fought with a weapon of ink: it appears, and the one you hold fades for a moment.
- One inner art is worn. It works in every stance.
- Nothing new on the buttons. Some skills ask for a hold, a second press or a direction, never two of these.

## What a style holds

| | Steps |
|---|---|
| The door, a trial with the teacher: stance, rule, first skill | free |
| Five more skills | 5 |
| For each of six skills, two **turns**: real choices, one worn at a time | 6 |
| Two finishers | 4 |
| Footwork, inner art | 2 |
| **The whole:** one great sight. Asks for four skills, footwork, inner art and a finisher | 2 |
| | **19** |

**One step with every level.** All twelve hold 228 steps, the ladder has 200 levels, and more steps are found: each master of a style, met in a duel, lets you take one skill by answering it three times. So everything can be had at the top, and nobody needs it.
From tier 8 on a step may also buy a **meeting**, a named joint move of two styles one knows. There are 24 of them.

- Sword Intent is reachable about half an hour into the game.
- By tier 10 a curious player has heard some 76 lessons and stood before seven doors. A stubborn one has four styles whole.
- `npx tsx tools/artsdata.ts pace` prints the whole way. A test holds that nobody waits longer than two levels for something new.
- **Up there a level takes half an hour.** So what is found counts most from tier 7 on, and choices (turns, meetings) belong late.
- Tier 1 teaches in a fixed order. At ninety seconds a level nobody wants to choose.

**While fewer styles exist,** the doors move: with four, Wudang at 2, two more at 4 and 7.

## Rules for all styles

1. **A clean answer.** Deflected, let past, fallen under, rung, stopped on the point, beaten back, cut first, struck on wood: all are one event, `Answered`. It pays Intent, qi, envy and the notes of Chime once in half a second, at the higher price. The heart demon learns from which kind you use most.
2. **One order when a blow arrives:** safe, answered, bands, ledger, block, wet ink, health.
3. **Calling a foe** works only while he rests. Two may wind up, the rest wait in a queue. Then he is deaf to calls until he has struck of his own will, eight seconds at least. A called blow pays little.
4. **Turning a blow** works before 0.65 of its windup, or on the next one. No great foe is turned twice running, whichever skill does it. The last third never turns, so every blow stays readable.
5. **Foes' marks on the ground lie on top** in a colour that nothing else has. At most twelve things of yours lie about, and the oldest fades.
6. **Life as a price:** 1% of health buys 2 qi. Never paid from wet ink, never the last 5%.
7. **States** on foes are one list for people and beasts: [`states.csv`](data/arts/states.csv).
8. **Ink Shadow comes first** and is the same for all. Footwork changes the path and the pose, not that.
9. *Your Own Line* (`JOURNEY.md`) orders the five cuts of whatever stance is held. The ways for the five cuts, Ink Shadow and Guard stay at tiers 2, 4 and 8 for everybody. In the stance of Yong, *Unbroken* keeps the sentence through a wound.
   Drunken Fist and Iron Bell have no block and need their own version of the way of the guard. That is open.
10. **Strength:** each style whole between 0.9 and 1.25 of the plain sword style, without birth or house. The strongest pair of style and fate at most 1.4.

## Where it touches the rest

- **Sects** (`FATE.md`): a house is whom you owe, a style is what your hands do. No style asks anybody to join, and no house teaches one. **The Beggar Sect teaches nothing,** and the drunkard has nothing to do with it.
- **Karma:** the Red Ledger writes one named debt of 8 when it is learned. Using it costs only blood.
- **Beasts** (`BEASTS.md`) learn no styles. They have trails of their own.
- **Names:** schools the painter knew only by hearsay look exactly as everybody imagines them (`LORE.md`). Moves out of novels and other games are not used. Wudang and Tang stand inside the game and not in its title. A lawyer should look before a store page does.

## Building it

**First: Wudang, small.** Its rule, two cuts, Loose the Arrow, The Empty Door, Needle in Cotton, and Sword Intent. It uses the sword that the proof makes anyway: 7 clips for the hero and 5 for the foe by the builder's count. It starts only after phish's yes to the fight.
The training bandit needs one heavy blow, or half the rule can't be tried. Eight steps with a test each are in [critic-build](arts/papers/critic-build.md). At the end phish is asked one thing: **do you want to be attacked?** If not, the frame is wrong and not the numbers.

**Then:** Yong, Fire, Drunken, Tang, the Red Ledger, each small (three skills, one finisher) before any gets its other half. This is the order of building, not of the doors: fire comes nearest to the sword, and the ledger touches every wound.

**One machine for 72 skills:** seven parts (a shape that hits, a thing on the ground, a mark on a body, a move of the hero, a move of a foe, a changed blow, a copy), four moments a stance may listen to, one meter. The builder found 62 skills made of these alone and a simpler version for the rest.
A skill is always written as "from this place, in this direction, by this hand". Later that would cost a fortune.

| Style | Own animations | Against one boss, plain sword style = 1 |
|---|---|---|
| House of Yong | 12 | 1.05 |
| Wudang | 16 | 1.00 |
| Drunken Fist | 18 | 0.92 |
| Fire Clan | 19 | 1.11 |
| Tang Clan | 18 | 0.96 |
| The Red Ledger | 15 | 0.90 |
| Iron Bell | 16 | 0.90 |
| Pole and Spear | 19 | 0.93 |
| Zither of the Bell Cliff | 14 | 0.99 |
| Thunder Rites | 13 | 1.04 |
| Winter Chart | 18 | 0.95 |
| String Puppets | 18 | 0.95 |

- Besides these come the hands: blade about 8, empty hand 16, hidden weapons 14, zither 20, spear 25. The sword comes with the proof. A builder's estimate for everything was about 290, for the six promised styles about 145, and some has been cut since.
- Packs that could help exist for sword ($69.99), blade ($59.99), spear ($49.99) and empty hand ($13.99) as seen on 2026-12-23. None is bought, and nobody has seen them move. Nothing fitting was found for hidden weapons and the zither.

## Weak points we know

- **Crowds are not measured.** The paper sums put most styles at half to two thirds of the plain sword against six bandits, but those fights last three seconds, and the sums were made before the repairs. This is the first thing for bots to check.
- **Tang** falls to about 0.76 in a hand that breaks off for every blow. If bots agree, its needles go back from 0.4 to 0.5.
- **The Red Ledger** may still be too much bookkeeping. If phish doesn't feel mighty in the first minute, it needs another try.
- **Iron Bell** may be too safe against small foes, and its best moment on a boss can no longer be called.
- **The hidden hand and the zither** have no ready animations at all.
- No native reader has checked the Chinese names, and sources marked unchecked in the data are just that.

## The twelve

**Bold** is what the small build has. Turns, home lines, footwork, inner arts and the use from the air are in the data.

### House of Yong

*Elder Wen, last of the House. Ferry Village, in the yard of the ruined school.*

> Your five cuts are one sentence. A deflect, a dodge or any skill is only a comma: strike again within a breath and the next cut follows.

**The price:** Nothing comes by itself. Pause longer than a breath, or be hurt, and the sentence starts again.

| | |
|---|---|
| **Crescent** | A curved edge of ink leaves the sword and flies twenty metres, through everyone in its way. |
| **Ripple** | The point touches the ground and a ring runs out. Everyone within seven metres is shaken and thrown back. |
| **Sword Rain** | Eight swords of ink fall on foes within twenty metres, at most four on any one of them. |
| Dot the Wrist | Two fingers. His blow dies and that arm hangs numb for two seconds. A great foe's blow only comes late, and never twice running. |
| Rein In | A step back of five metres as soon as a cut has landed. The sword cuts level across the place you leave. |
| Trace the Red | An ink outline repeats your last strike, line, circle or Rain from where you cast it, weaker, at half its qi. Each cast copies once. |
| T: **A Thousand Tips, One Stroke** | A thousand swords rise behind you, fall in six waves on everyone within twenty-two metres, and close as one last stroke. |
| T: Wild Script | For six seconds the sentence has no end. The first cut follows the fifth, every cut reaches eight metres and one unbroken ribbon of ink runs through them all. You can still be hurt. |
| The whole: Still Wet | Every cut hangs wet in the air where you made it. When a sentence held two commas, its fifth cut makes them all fall again at once, a third as hard. |

### Wudang

*Daoist Late Cloud, who came down to buy salt. There has not been a clear day since, so the peak is not there to go home to. Ferry Village, on the bench of the salt seller. The peak itself is climbed later, for the whole.*

> Deflect in time: he stumbles past and you keep his force. A heavy blow counts three. At three, your next Strike is the Open Hand and returns all.

**The price:** Your deflect shakes nobody. A wound spills all the force you keep.

| | |
|---|---|
| **Loose the Arrow** | Your palm on his chest, and no swing at all. He flies six metres, and whoever he meets is struck as hard as he was. |
| Sticking Blade | Your blade lies on his for four seconds. Keep walking close, and his blows go where you lead. Stand still or cut, and it breaks. |
| Drawing Silk | A long, turning thrust. Press again as the thread goes tight, and he comes off balance. Too early, it snaps. Heavy foes draw you instead. |
| Cloud Hands | Hold and walk: the sword stirs a wheel that catches arrows. Let go: they fly where you look, and light foes nearby are flung after. |
| **The Empty Door** | You lower the sword and show your chest. Up to three resting foes take the chance with their quickest light blow, two at a time. |
| **Needle in Cotton** | A touch he does not notice. Four seconds later it arrives, and takes again half the balance he lost meanwhile, forty at most. |
| T: **Sword Intent** | The sword stays sheathed. For three seconds whoever you look at is cut, and whoever raises a hand against you is cut first. You breathe out, and all of it arrives. |
| T: The Millstone Turns | You take one arm and turn. Everybody within ten metres is lifted into a ring round you, twice about, and let go where you look. A boss is walked round once and nearly kneels. |
| The whole: A Fly Cannot Land | While you keep force, simply walk. Do not run, strike or guard, and every blow and arrow bends round you, one force for each, and whoever struck stumbles past. |

### Drunken Fist

*Du Nine-Tenths, a clown: nine tenths of it is acting. The white took the other seven of his troupe, so he plays all Eight Immortals alone. His gourd holds cold tea. The waterside stage on the quay of Lantern Town, in the gorge.*

> Dodge is a fall. For one breath swings and arrows pass over you, and chargers trip on you. Any button gets you up, each its own way.

**The price:** There is no block, only the deflect. Stamps, and any blow after that breath, hurt half again while you lie.

| | |
|---|---|
| **Jade Mountain** | Stagger on, leaning further back, out of reach of swings. Let go and fall on him with your whole weight, harder the longer you leaned. |
| **Guest's Cup** | Press a leaf cup on him. Push left or right: his next blow goes a wide step to that side, into whoever stands there. |
| **The Shoe** | Kick your shoe off, sixteen metres. It spoils his aim and bounces up. Stand under it, and it flies again free, twice at most. |
| Fish Drum | Two light slaps, and each delays the blow he is raising by a third of a second. Press again on the beat for the heavy one. |
| Take a Seat | Sit down on whoever is close, and drink. Each swig makes your next fall shake the ground three metres wider, three swigs at most. |
| Borrowed Sword | Stagger against him and make one wide, sober cut with his weapon. For two seconds he looks for it. A great foe's next blow comes late. |
| T: **The Paper Donkey** | Zhang Guolao. Unfold a paper donkey, spit wine on it, sit on it backwards and wave. It bolts three times through everybody and kicks the last one out of sight. |
| T: Li Steps Out | Iron-Crutch Li. You pass out. Your soul gets up from the snoring body and fights for six seconds, untouchable. Blows at the sleeper miss: he turns over, and his neighbour is struck. |
| The whole: The Eight Fall Down | Each blow that passes over you or trips on you seats an Immortal beside the fight, in bare outline. When eight sit there, your next fall brings them all down, on everybody within ten metres. |

### Fire Clan

*Zhu Half-Brick, kiln master of the gorge. His family throws melted iron at the wall on New Year's Eve, and nobody in a paper world asks them indoors. The kilns of the gorge.*

> Cuts that land heat the blade: dark, red, white. Swing white into a blow and you beat it back, but the heat is gone. Guarding puts it out.

**The price:** Stand still in your own fire and it burns you. Moving, cutting and dodging through it is safe.

| | |
|---|---|
| **Iron Flower** | Toss a ladle of melted iron and strike it with the flat of the blade. It fans out six metres wide and burns four seconds. |
| Powder Trail | Hold and run: powder runs from your sleeve, twelve metres at most. Let go, and fire races back along it from your heels. |
| **Bellows** | Spit oil across the blade: a cone of flame, seven metres long. Light foes stumble back, and fires already on the ground slide five metres on. |
| Thunder Pot | Set down an iron pot with a three-second fuse. Press again beside it to kick it eight metres. Fire sets it off early. |
| **Fire Arrow** | A charge at your heels throws you nine metres the way you push, blade first. Whoever stood behind you takes the blast. |
| Ground Rat | A spinning firework runs hissing between feet, up to five foes in turn. Each one hops, and a light foe's raised weapon has to begin again. |
| T: **Fire Tree** | One huge ladle, one blow straight up. For a moment, nothing. Then a tree of white iron opens, thirty metres high, and falls on everyone. Its branches bend towards foes who are Burning. |
| T: Seal the Kiln | A dome of fire closes, nine metres wide. For six seconds nobody leaves and your blade stays white. Then you break the door, cold air rushes in, and whoever stands loses his balance. |
| The whole: Last Night of the Year | Beat back three blows in one fight, and all your fires go up at once as fireworks. While they fall, six seconds, beating back a blow costs no heat. |

### Tang Clan

*Eleventh Aunt Tang, who grinds colours and mixes medicine. Her medicine and her poison stand on one shelf. Her colour shop on the stairs of Lantern Town, the one that supplies Sister Lan.*

> Strike throws needles that lay Venom, two into a raised weapon. When he strikes, it bites him and feeds you qi. Black and White together spoil his blow.

**The price:** Your needles hurt less than half and give no qi. Whoever never strikes at you barely feels them.

| | |
|---|---|
| **Plum Blossom Needles** | Five needles, tipped with Black. Within four metres all five go in and lay three Venom. Further off they spread, and lay one. |
| **White Dust** | Throw a paper ball. Its White cloud hangs five seconds, lays Venom on all who stay, and hides you from archers while you stand inside. |
| **Tomb Crossbow** | Set down a bronze crossbow for twelve seconds. When a foe within six metres raises his weapon, three White bolts strike him. Then it is empty. |
| Dip | Push left for Black, right for White. Your next three hits, with any weapon, lay one more Venom each in that colour. |
| Shadow Sand | Blow Black sand at his shadow. His next bite comes again half a second later, five Venom at most: to him and everyone within three metres. |
| The Polite Crossbow | Hold to bow with folded hands. Let go, and a crossbow on your back shoots a White bolt. The nearer he is, the further he flies. |
| T: A Hundred Drawers | A wall of a hundred medicine drawers unfolds behind you and opens row by row. Everybody before you is struck and carries Black and White: their next two blows are spoiled. |
| T: **Seven Steps** | Touch him with one finger, turn round and walk away. Each of his next seven steps or blows costs him more, the seventh by far the most. While he stands still, it waits. |
| The whole: The Contest of Herbs | When three blows have been spoiled in one fight, the ground flowers for twelve seconds, black near you, white further out. Whoever your needles hit takes the colour he stands in. |

### The Red Ledger

*Master Huan. His name means 'pay back', and he waits for one customer who redeems a pledge. His lesson is written down as one debt of 8 karma, once. Behind the high counter of a pawnshop on the stairs of Lantern Town.*

> Swing into his blow and feel nothing. Each unpaid wound lengthens your blade, and four frighten common foes. Bring him down within eight seconds, or they strike you.

**The price:** Heavy blows always hurt at once. A clean deflect strikes out only the oldest wound. Herbs strike out none.

| | |
|---|---|
| **Call It In** | You shoot through everyone between and cut whoever wounded you last. If nobody has, the nearest foe ahead. Costs 5% of your health. |
| **By the Collar** | Seize his collar for two seconds. Neither can leave. He strikes once, lightly, while you cut. A great foe is held for one second. |
| Spilled Vermilion | You draw the edge over your palm and throw a line of red. Whoever it touches bleeds, four counts. Costs 4% of your health. |
| In Another's Name | A palm on his chest. Unpaid wounds worth up to 10% of your health are his now, and strike him when the drum ends. |
| **Feed the Edge** | Hold: the blade drinks 2% of your health at a time, five times at most, and grows heavier. Let go for one falling cleave. |
| Days of Grace | You strike the drum yourself. Your unpaid wounds wait six seconds longer, once for each drum. The beat rolls out and shakes everyone near. |
| T: Every Debt Has Its Owner | You walk, and nobody can leave. One stride and one cut for each foe who wounded you in this fight, oldest first, the blade longer each time. The last cut sweeps the rest. |
| T: **The Heart's Flesh** | You draw a longer blade of red ink from your chest: one cut, one foe. It costs 20% of your health, or nothing if he falls. A great foe need only kneel. |
| The whole: One Stroke Clears All | Once a fight, a fifth wound puts out all colour but red. For eight seconds every light blow is written. Bring down all who struck, and one stroke clears everything. |

### Iron Bell

*Brother Blunt. When the abbot had the bell taken down for the sake of silence, Blunt carried it off on his back. The Temple of the Carried Bell is wherever he puts it down. The empty bell frame on the terrace under the peak, where he comes back every night to stand in for the bell.*

> Stand still and iron climbs you in four bands. A blow breaks one, a heavy one all four, and rings through all near. A step drops the iron.

**The price:** Guard hurries the iron but never deflects, and mutes the ring. Your cuts no longer carry you to the foe.

| | |
|---|---|
| **The Assembly Bell** | Strike your own chest. Light foes within fourteen metres come, and all may strike together. A great one answers with his quickest blow. |
| **The Log** | Five metres, head first, like the log that strikes the bell. Light blows do not stop you, light foes are carried along. |
| Under the Arm | Leave a gap under your arm. The next blow is caught there, his weapon is held, and so is he. Then your forehead. |
| **A Thousand Pounds** | For seven seconds the ground sinks into a dish four metres wide. Light foes slide towards you, and nobody charges through it. |
| Heng and Ha | Hold to breathe in, let go to shout: nine metres long, it stops missiles and shakes foes off their feet. |
| Cover Him | A bell falls over one foe. For three seconds he strikes nobody, and cuts shake him inside. A great foe only loses his next blow. |
| T: The Bell Returns | The carried bell hangs over the whole field, big as a hall, and you are its clapper. Silence, one stroke. Everyone inside kneels. A boss loses most of his balance. |
| T: **The Wooden Rooster** | Eyes half closed, for four seconds. All must strike you. Each weapon breaks, each owner kneels, a boss staggers. Then you clear your throat, and the rest sit down. |
| The whole: Nobody's Hand on the Bell | Let four blows in a row break on you, without a step and without Guard. A great bell of bronze light stands round you until you step, and every cut tolls it ten metres far. |

### Pole and Spear

*Lei Three-Loads, asleep against a load of salt. He has heard that you broke your pole on a pot of ink, and he has brought another. Somebody put iron on this one. The fields east of the road in the valley.*

> Hold Guard: the spear lies level, a line five metres long. Whoever comes onto its point is stopped, and the faster he came, the more balance he loses.

**The price:** A thrust, once sent, cannot turn into a guard. Closer than two metres only the shaft strikes, half as hard.

| | |
|---|---|
| **The Level Point** | One straight thrust, seven metres, through everyone in the line. Whoever is struck by the last metre, the point itself, loses twice the balance. |
| The Small Circle | The point circles a raised weapon and wipes it aside: his blow lands beside you. Press again within a second to thrust. |
| **The Returning Horse** | Hold: turn your back and run, and the nearest foe follows. Let go: the spear comes back over your shoulder, driven in by his own speed. |
| Shoulder the Load | The pole lifts a light foe, and he flies over your shoulder, six metres, into whoever stands where you push. A great foe loses his balance. |
| Punt Over | Plant the butt and swing over your foe like a boatman over mud, above whatever strikes the ground. Both heels hit his back. |
| **The Iron Broom** | The whole pole goes round at knee height, five metres wide. Light foes fall over, and whoever still stands is swept out to point's length. |
| T: **Twenty Years of Pear Blossom** | The point draws a flower as tall as a gate. For three seconds you walk behind it, and nothing comes through. Then it closes, and one thrust leaves the middle, fifteen metres long. |
| T: The Third Load | The pole goes under the greatest foe near you and bends like a bow. He leaves the ground, boss or not, passes over your shoulder, and comes down on everybody behind you. |
| The whole: One Man at the Pass | Stop three foes on the point without a wound or a step back. For ten seconds a half-ring of eight metres stands before you: the light dare not cross, and every charge breaks. |

### Zither of the Bell Cliff

*Liu No-String, blind, who took the strings off his own zither one by one. He lends you the one he has not finished with. The Bell Cliff in the gorge, beside the Bell Shrine.*

> Your cuts send out rings of sound that run as fast as you. Two that reach a foe together shake him, and a light foe's blow breaks off.

**The price:** One ring alone hurts little, and it comes late. The zither is wood: a block lets half the blow through.

| | |
|---|---|
| **Long Low Note** | The thickest string. A broad ring rolls out twelve metres at half your pace. Overtake it, and strike him in the moment it arrives. |
| Torn Silk | A string tears off and whips round before you, three and a half metres. Everyone it cuts takes two counts of Bleeding. It sends no ring. |
| **Still the Strings** | Lay your palm flat: every ring of yours stands still, three seconds at most. Move. Press again, and all of them run on. |
| The Stone Answers | Hang a chime stone on a foe. Every blow that lands on him sends out a ring. After six answers it cracks, or after ten seconds. |
| **Geese on Sand** | Step onto your newest ring and let it carry you, eight metres at most, low over the ground. You land where it lands, heels first. |
| The Sliding Note | The left hand slides and the note bends. Whoever your newest ring reaches is pulled three metres the way you push. Great foes only lean. |
| T: Seven Strings Across the Field | Seven strings stretch from your hand across the whole field, through everyone. You walk and pluck them, one after another. Each throws whoever stands on it into the air. The seventh breaks. |
| T: **The Great Sound** | You play nothing. All sound stops for a breath. Then the last twelve rings that touched this one foe come back from the field's edge and close on him. |
| The whole: High Mountain, Flowing Water | Five meetings of two rings without a wound, and the place has heard you. For twelve seconds your rings turn round at the edge and come home. Grass, water, lamps and bells swing with them. |

### Thunder Rites

*Shen Does-Not-Duck, struck eleven times and curious about the twelfth. The highest bare rock, which looks exactly as everybody imagines it.*

> Dodge out of a blow's mark, and 0.7 seconds later lightning strikes the place you left. Come back too soon and it strikes you.

**The price:** Your own bolts strike you too, in every stance. A blow thrown back shakes its owner only half as much.

| | |
|---|---|
| **Thunder Writ** | An official order on paper. Lightning falls 1.2 s later at your feet, or six metres away where you push. A red seal marks the place. |
| **Paste the Order** | A short step and a slap: he wears your order and is Charged. The next bolt that falls within six metres leaps to him. |
| Pace of Yu | Press up to three times: dragging steps, each leaving a star. After the last, lightning walks the stars in your order, and the lines between. |
| **By Statute** | You knock the wooden command block. Every bolt of yours still on its way falls now. The knock itself shakes everyone near you. |
| Palm Thunder | A white line from your open hand. If a bolt of yours is due within a second, the line is twice as strong. |
| The Thunder Pool | A ring of five metres stays for eight seconds. Any foe who steps out is struck where he stepped, twice at most. You may pass. |
| T: **Seven Stars, One Road** | The world slows. You walk seven limping steps where you like, a star under each. Then time runs, the Dipper overhead tips, and seven bolts follow your road. They spare you. |
| T: Read in the Ninth Heaven | You throw your sword into the clouds and fight with the scabbard. Three seconds later it falls as a pillar on whoever you struck last. |
| The whole: The Dipper on the Ground | Once a fight, the seventh bolt that strikes a foe turns day to night, and the Dipper lights up under you. For ten seconds each cut that lands calls a small bolt. |

### Winter Chart

*Grandmother Yin, keeper of the wayhouse. She paints one stroke a day on her winter chart, nine to a character, and has never been early. The wayhouse, and the new ice on the pool behind it.*

> Strike in the last moment before a blow, and yours lands first. Standing still whitens whoever faces you, and that cut breaks it all.

**The price:** Walking whitens nobody. Only your first cut out of stillness is sharp. A wound melts all your frost.

| | |
|---|---|
| **One Breath** | Hold, even while walking, sword flat along your arm. Let go: one cut in a line, ten metres after a full second, and you with it. |
| **Thin Ice** | The ground before you freezes, five metres round, for eight seconds. Whoever walks is safe. Whoever runs, leaps or lunges slides past you and falls. |
| Scored Line | A thin line, fourteen metres, through everyone on it. Within four seconds the next blow on a scored foe splits it and bites again. |
| Winter Eaves | Icicles grow in the air over four foes, for ten seconds. Any landing, slam or heavy blow brings them down. The longer they grew, the harder. |
| **Window Pane** | Raise a pane of ice, two metres wide. It stops one blow or arrow. Or cut it yourself, and it flies eight metres in pieces. |
| Stuck Fast | Your wet palm on his weapon. Winter iron does not let go: he is frozen to the ground, or to another foe, for two seconds. |
| T: Like Earth Falling | Three slow steps, sixteen metres. Nobody sees the sword move. Whoever you pass falls behind you at that step, like a wall of earth, one after another, and all frost breaks. |
| T: **Fishing Alone** | Sit down and cast one line. The ground cracks, and a carp of ice, big as a house, leaps through him and shatters. Its pieces whiten everyone within twelve metres. |
| The whole: Solid Ice Comes | Stand still for three breaths, and for ten seconds the ground is black ice, fifteen metres round. Reflections in it strike half a second before their foes. A last-moment cut reaches everyone on it. |

### String Puppets

*Old Yan of the Yan Troupe, who talks without a pause, and a silent partner. The one who talks is the puppet. The river stage of Lantern Town at night, before benches kept empty for the dead.*

> Stand still, and the puppet drops in behind your foe, repeats your last cuts and draws his blow. Move, and it folds onto your back.

**The price:** Your own cuts hurt half. Three blows, or a heavy one, break the puppet until you land five cuts alone.

| | |
|---|---|
| **Change Places** | The puppet drops in, and you change places with it, both straight through the foe between you. Nothing hurts you on the way. |
| **Thrown Guest** | Throw the puppet nine metres, head over heels, through everybody in the way. It stays a breath behind the last one it hits. |
| Reunion | The puppet holds your foe from behind: three seconds if light, half that if heavy. A boss's next light blow breaks off, never twice running. |
| **Long Sleeves** | Hold to wind the puppet up as you walk. Let go, and it whirls with blades in its sleeves, four metres round. |
| Fall to Pieces | Head, arms and legs fly out in three pieces, up to six metres. Press again to call them home, and they strike again on the way. |
| Living Puppet | Strings on a kneeling foe: for six seconds he is your second puppet and repeats your cuts. A boss does so on himself, until he rises. |
| T: The Hands Above | Two vast hands of ink reach down out of the sky and take the foe by strings. He dances three steps of an opera and takes a bow, and the hands let go. |
| T: **Full House** | Twelve puppets drop from the sky and hang among your foes. For six seconds all repeat each cut of yours and draw every blow. With the last beat all twelve drop on them together. |
| The whole: Who Pulls Whom | Once between rests, a blow that would kill you finds wood. Your body falls apart into arms, legs and strings. Across the foe the puppet lowers its hands, and it was you all along. |

