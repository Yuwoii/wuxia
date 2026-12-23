# The martial arts

*First full design, 2026-12-23. Names and texts rewritten the same evening, after phish found them "very ai": see [names](arts/papers/names.md) and [WRITING.md](WRITING.md). For the Unreal game, nothing of it is built or played. phish on the skills: "not bad". Twelve styles by six designers, 69 faults found by three critics (a player, a rules breaker, a builder), then repaired.
Every number is arithmetic. The styles themselves are data in [`data/arts`](data/arts/README.md); long papers are in [`arts/papers`](arts/papers), and where they differ, this page and the data win.*

phish: "make it possible to learn different kinda skills ... different finisher moves, different 1,2,3 button skills etc, drunken fighter iconic wuxia styles like wudang, or tang poison arts ... wudang finisher (press t sword intent) or tang theme, or fire clan theme or demon theme
... yeah actually different skills sounds better".

## The idea

**Every style answers the same attack differently.** A bandit swings his sword. Wudang deflects it and keeps the force. The Drunken Immortals fall under it. The Crimson Flame Hall beats it back with a white-hot blade. The Tang let it come, because attacking triggers their poison. The Blood Demon Cult takes the wound eight seconds later.
If two styles ever answer an attack the same way, one of them goes.

| Tier | Hours | Style | Hand | What it does when a blow comes | T |
|---|---|---|---|---|---|
| 1 | 0 | **House of Yong** | sword | Deflects the blow and carries on with the sword combo at the next cut. | Ten Thousand Swords Descend · Wild Cursive Sword |
| 2 | 0.3 | **Wudang Sect** | sword | Lets the blow slide past, keeps its force and leaves the enemy open. | Sword Intent · Yin Yang Millstone |
| 3 | 0.9 | **Drunken Immortal Sect** | empty | Falls under the blow, trips the attacker and kicks from the ground. | Zhang Guolao Rides Backward · Iron Crutch Leaves His Body |
| 4 | 2.3 | **Crimson Flame Hall** | blade | Swings a white-hot blade into the attack and beats it back. | Fire Tree, Silver Flowers · Eight Trigrams Furnace |
| 6 | 6.4 | **Tang Clan** | hidden | Plants poison needles in the attacker's arm, so attacking makes the poison bite. | Rain of Ten Thousand Needles · Seven Steps to the Grave |
| 7 | 8.9 | **Blood Demon Cult** | blade | Attacks through the blow and feels nothing, then must kill the attacker before the wound opens. | Blood Debt, Paid in Blood · Heart Blood Demon Blade |
| 8 | 11.7 | **Vajra Temple** | empty | Stands still and lets the weapon break on an iron body. | Great Bell of Nirvana · Immovable Vajra King |
| 10 | 18.0 | **Iron Spear Escort Agency** | long | Levels the spear so the attacker runs onto the point. | Pear Blossom Storm · Overlord Lifts the Cauldron |
| 12 | 25.2 | **Broken String Valley** | strings | Sends sound waves ahead so that two meet in the attacker as the blow falls. | Heavenly Demon Zither · Song Without Sound |
| 13 | 29.0 | **Five Thunder Sect** | sword | Dodges at the last moment so lightning hits the attacker who followed. | Seven Star Heavenly Tribulation · Sword from the Ninth Heaven |
| 15 | 37.2 | **Cold Moon Palace** | sword | Waits without moving and cuts first in the last instant. | Three Steps Under the Moon · Ice Dragon Breaks the Lake |
| 17 | 46.0 | **Thousand Threads Sect** | hidden | Stands still while the wooden puppet draws the blow. | Hands of the Puppet God · Hundred Ghosts Parade |

*Hours at a steady pace, by `data/pace.csv`. Everything phish named is open by tier 7. Five styles open only on the further climb.*

**Twelve are designed, one is built first, six are promised:** House of Yong, Wudang Sect, Drunken Immortal Sect, Crimson Flame Hall, Tang Clan and Blood Demon Cult. The other six are a store until those are fun.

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
| **Mastery** (`whole` in the data): one great sight. Asks for four skills, footwork, inner art and a finisher | 2 |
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
9. *Free Sword Form* (`JOURNEY.md`) orders the five cuts of whatever stance is held. The ways for the five cuts, Ink Shadow and Guard stay at tiers 2, 4 and 8 for everybody. In the stance of Yong, *Unbroken Sword* keeps the sentence through a wound.
   Drunken Immortal Sect and Vajra Temple have no block and need their own version of the way of the guard. That is open.
10. **Strength:** each style whole between 0.9 and 1.25 of the plain sword style, without birth or house. The strongest pair of style and fate at most 1.4.

## Where it touches the rest

- **Sects** (`FATE.md`): a house is whom you owe, a style is what your hands do. No style asks anybody to join, and no house teaches one. **The Beggar Sect teaches nothing,** and the drunkard has nothing to do with it.
- **Karma:** the Blood Demon Cult's art writes one named debt of 8 when it is learned. Using it costs only blood.
- **Beasts** (`BEASTS.md`) learn no styles. They have trails of their own.
- **Names:** schools the painter knew only by hearsay look exactly as everybody imagines them (`LORE.md`). Moves out of novels and other games are not used. Wudang and Tang stand inside the game and not in its title. A lawyer should look before a store page does.

## Building it

**First: Wudang, small.** Its rule, two cuts, Taiji Push, Opening the Gate, Needle in Cotton, and Sword Intent. It uses the sword that the proof makes anyway: 7 clips for the hero and 5 for the foe by the builder's count. It starts only after phish's yes to the fight.
The training bandit needs one heavy blow, or half the rule can't be tried. Eight steps with a test each are in [critic-build](arts/papers/critic-build.md). At the end phish is asked one thing: **do you want to be attacked?** If not, the frame is wrong and not the numbers.

**Then:** Yong, Crimson Flame, Drunken Immortal, Tang, Blood Demon, each small (three skills, one finisher) before any gets its other half. This is the order of building, not of the doors: fire comes nearest to the sword, and the Blood Demon art touches every wound.

**One machine for 72 skills:** seven parts (a shape that hits, a thing on the ground, a mark on a body, a move of the hero, a move of a foe, a changed blow, a copy), four moments a stance may listen to, one meter. The builder found 62 skills made of these alone and a simpler version for the rest.
A skill is always written as "from this place, in this direction, by this hand". Later that would cost a fortune.

| Style | Own animations | Against one boss, plain sword style = 1 |
|---|---|---|
| House of Yong | 12 | 1.05 |
| Wudang Sect | 16 | 1.00 |
| Drunken Immortal Sect | 18 | 0.92 |
| Crimson Flame Hall | 19 | 1.11 |
| Tang Clan | 18 | 0.96 |
| Blood Demon Cult | 15 | 0.90 |
| Vajra Temple | 16 | 0.90 |
| Iron Spear Escort Agency | 19 | 0.93 |
| Broken String Valley | 14 | 0.99 |
| Five Thunder Sect | 13 | 1.04 |
| Cold Moon Palace | 18 | 0.95 |
| Thousand Threads Sect | 18 | 0.95 |

- Besides these come the hands: blade about 8, empty hand 16, hidden weapons 14, zither 20, spear 25. The sword comes with the proof. A builder's estimate for everything was about 290, for the six promised styles about 145, and some has been cut since.
- Packs that could help exist for sword ($69.99), blade ($59.99), spear ($49.99) and empty hand ($13.99) as seen on 2026-12-23. None is bought, and nobody has seen them move. Nothing fitting was found for hidden weapons and the zither.

## Weak points we know

- **Crowds are not measured.** The paper sums put most styles at half to two thirds of the plain sword against six bandits, but those fights last three seconds, and the sums were made before the repairs. This is the first thing for bots to check.
- **Tang** falls to about 0.76 in a hand that breaks off for every blow. If bots agree, its needles go back from 0.4 to 0.5.
- **Blood Demon Cult** may still be too much bookkeeping. If phish doesn't feel mighty in the first minute, it needs another try.
- **Vajra Temple** may be too safe against small foes, and its best moment on a boss can no longer be called.
- **The hidden hand and the zither** have no ready animations at all.
- No native reader has checked the Chinese names, and sources marked unchecked in the data are just that.

## The twelve

**Bold** is what the small build has. Home lines, the two variants of each skill and the use from the air are in the data.

### House of Yong 永字門

An old sword house of the valley. Its students begin with one character, yong, because its eight strokes hold every cut a sword can make. The school lies in ruins now and Elder Wen is its last teacher.

*Teacher: Elder Wen, last master of the House of Yong. The ruined sword school in Ferry Village.*

> Deflecting, dodging or using a skill does not break your five-cut combo. Strike again within one second and the next cut follows.

**The price:** If you wait longer than one second or take a wound, the combo starts over.

| | |
|---|---|
| **Waning Moon Slash** | A crescent of sword qi flies twenty metres and cuts everyone in its path. |
| **Rippling Water Sword** | Strike the ground with the sword tip. A ring of qi shakes and throws back everyone within seven metres. |
| **Sword Rain** | Eight swords of qi fall on enemies within twenty metres. At most four hit the same target. |
| Meridian Sealing Finger | Strike a pressure point in the arm. The attack stops and the arm is numb for two seconds. Great enemies are only delayed, never twice running. |
| Rein at the Cliff | Leap back five metres right after a cut lands and slash across the place you left. |
| Shadow Tracing Sword | A sword shadow repeats your last skill from the place you cast it, weaker and for half the qi. Each cast can be repeated once. |
| T: **Ten Thousand Swords Descend** | Ten thousand swords rise behind you and fall in six waves on everyone within twenty-two metres. The last wave is one giant sword. |
| T: Wild Cursive Sword | For six seconds your combo never ends and every cut reaches eight metres. You can still be hurt. |
| Footwork: Returning Swallow Step | Dodge again at the end of a dodge to spring back where you started. You are not protected on the way back. |
| Inner art: Scar Reading Art | The attack that last wounded you flashes red at the right moment when it comes again. Deflect or dodge it and you recover a third of the health it took. |
| Mastery: Eight Strokes of Yong | Your cuts leave sword marks in the air. If you deflected, dodged or used skills twice during a combo, the fifth cut makes all marks strike again for a third of their damage. |

### Wudang Sect 武當派

Daoist swordsmen of a mountain above the clouds, counted among the great orthodox sects. They teach softness against hardness: yield to a blow, keep its force and give it back.

*Teacher: Daoist Yunchi of the Wudang Sect, who came down the mountain to buy salt. The salt seller's shop in Ferry Village. The mountain itself opens later.*

> A well-timed deflect stores one force and leaves the enemy open. Heavy attacks store three. At three, your next strike is Open Palm and releases them all.

**The price:** Your deflect deals no balance damage. Taking a wound loses all stored force.

| | |
|---|---|
| **Taiji Push** | A close palm strike with no windup. The enemy flies six metres, and anyone they hit takes the same damage. |
| Sticky Sword | Your sword sticks to the enemy's weapon for four seconds. Stay close and keep walking to steer their attacks. Standing still or cutting breaks it. |
| Silk Reeling Thrust | A long spiral thrust. Press again when the thread tightens to pull the enemy off balance. Heavy enemies pull you to them instead. |
| Cloud Hands | Hold and walk to spin a wheel of qi that catches arrows. Release to throw them where you look and fling light enemies away. |
| **Opening the Gate** | Lower your guard to provoke up to three idle enemies. Each attacks with a quick light strike, two at a time. |
| **Needle in Cotton** | A light touch. After four seconds it strikes from within for half the balance the enemy lost since, up to forty. |
| T: **Sword Intent** | Your sword stays in its sheath. For three seconds sword intent cuts everyone you look at, and anyone who attacks you is cut first. Then all the wounds open at once. |
| T: Yin Yang Millstone | Seize one enemy and spin. Everyone within ten metres is lifted into the whirl and thrown where you look. A boss is swung around once and loses most of its balance. |
| Footwork: Cloud Ladder Step | Dodge just before a blow lands and its wind carries you up to seven metres in any direction, even over heads. Without a blow it is a normal dodge. |
| Inner art: Turtle Breathing | Stand still in a fight and recover three qi per second until you move or are hurt. Guarding and deflecting do not interrupt it. |
| Mastery: Taiji Domain | While you hold stored force, walk without running, attacking or guarding. Every attack and arrow slides past you for one force each, and the attacker is left open. |

### Drunken Immortal Sect 醉仙門

An unorthodox sect whose disciples fight as if drunk. Each form of their fist art copies one of the Eight Immortals. Orthodox masters laughed at them until three sword schools lost to one old man with a wine gourd.

*Teacher: Drunken Immortal Du Jiu, last of a troupe of eight, who performs all Eight Immortals alone. The river stage of Lantern Town, in the gorge.*

> Dodge makes you fall. For one second swings and arrows miss you and charging enemies trip over you. Every button gets you up with a different attack.

**The price:** You can deflect but not block. Stomps, and any hit after that first second, deal half again as much damage while you are down.

| | |
|---|---|
| **Jade Mountain Collapses** | Sway backward out of reach of swings, then release to crash down on the enemy. The longer you sway, the harder you hit. |
| **Drunken God's Toast** | Force a cup of wine on the enemy. Push left or right, and their next attack swings that way into whoever stands there. |
| **Lan Caihe's Flying Boot** | Kick your boot sixteen metres. It ruins an archer's aim and bounces back. Stand under it to kick it again for free, twice at most. |
| Fish Drum Palms | Two light slaps, each delaying the enemy's attack by a third of a second. Press again in rhythm for a heavy palm. |
| Cao Guojiu Takes His Seat | Sit on a nearby enemy and drink, up to three times. Each drink makes your next fall shake the ground three metres wider. |
| Lü Dongbin Borrows a Sword | Stumble into the enemy, take their weapon and make one wide cut. They are unarmed for two seconds. A great enemy's next attack is delayed. |
| T: **Zhang Guolao Rides Backward** | Unfold a paper donkey, spit wine on it and ride it backward. It charges three times through everyone and kicks the last enemy into the distance. |
| T: Iron Crutch Leaves His Body | You pass out, and your soul fights on for six seconds, untouchable. Attacks on your sleeping body miss and hit other enemies. |
| Footwork: Drunken Shoulder Step | Fall toward a close enemy to grab their neck and swing behind them. Under a great enemy you roll between the legs. |
| Inner art: Drunkard's Bones | When a blow throws you, push in the direction you fly and press Dodge to roll and stand up at once. You still take the wound. |
| Mastery: Feast of the Eight Immortals | Each attack that misses or trips over you summons one of the Eight Immortals as an outline. With all eight present, your next fall crashes down on everyone within ten metres. |

### Crimson Flame Hall 赤焰堂

The gunpowder hall of the Zhu clan, who claim descent from Zhu Rong, the god of fire. They forge blades, cast molten iron and sell thunder bombs to anyone with silver. Orthodox sects buy from them and refuse to sit at their table.

*Teacher: Fire Crow Zhu Yan, master of the kilns. The kilns of the gorge.*

> Landing cuts heats your blade from dark to red to white. Swing a white blade into an attack to beat it back and spend the heat. Guarding cools it.

**The price:** Standing still in your own fire burns you. Moving, cutting and dodging through it is safe.

| | |
|---|---|
| **Molten Iron Shower** | Throw molten iron and strike it with your blade. It sprays six metres wide and burns for four seconds. |
| Fire Dragon Trail | Hold and run to pour gunpowder behind you, up to twelve metres. Release to send fire racing back along it. |
| **Fire Dragon's Breath** | Breathe a seven-metre cone of flame across the blade. Light enemies stumble, and fires on the ground slide five metres forward. |
| Heaven Shaking Bomb | Set down an iron bomb with a three-second fuse. Press again beside it to kick it eight metres. Fire sets it off early. |
| **Rocket Step Slash** | An explosion at your heels throws you nine metres, blade first. The blast hits whoever stood behind you. |
| Fire Rat | A spinning firework runs between the feet of up to five enemies. A light enemy's attack is interrupted. |
| T: **Fire Tree, Silver Flowers** | Launch a ladle of molten iron into the sky. It opens into a tree of fire thirty metres high and falls on everyone, reaching first for Burning enemies. |
| T: Eight Trigrams Furnace | A dome of fire nine metres wide traps everyone for six seconds, and your blade stays white. When you break it open, the blast shatters the balance of all inside. |
| Footwork: Flame Crossing Step | Dodge through any fire without harm and put it out. Your next cut sets its target Burning, and your blade does not cool for two seconds. |
| Inner art: Blazing Heart Art | For one second after an enemy dies or a strong enemy stands back up, your next strike leaps to the nearest enemy within eight metres and starts at the third cut. |
| Mastery: Heaven Burning Festival | Beat back three attacks in one fight and all your fires explode into the sky. For six seconds, beating back an attack costs no heat. |

### Tang Clan 唐門

The most feared family in the martial world, masters of hidden weapons and poison. They sell medicine by day. Nobody outside the family knows how the poisons are made, and guests are warned never to drink their tea.

*Teacher: Thousand Hands Tang Shiyi, who sells paint, medicine and poison from the same shelf. Her paint shop on the stairs of Lantern Town.*

> Strikes throw needles that add Venom, two against a raised weapon. When the enemy attacks, Venom hurts them and gives you qi. Black and White together ruin the attack.

**The price:** Needles deal less than half damage and give no qi. Venom does little to enemies who never attack.

| | |
|---|---|
| **Plum Blossom Needles** | Throw five needles with Black Venom. Within four metres they add three Venom. Farther away they spread out and add one. |
| **White Bone Powder** | Throw a ball of poison powder. The cloud lasts five seconds, adds White Venom to enemies inside and hides you from archers. |
| **Tomb Guardian Crossbow** | Set up a hidden crossbow for twelve seconds. It fires three White Venom bolts at the next enemy within six metres who raises a weapon. |
| Yin Yang Poison Hand | Push left for Black, right for White. Your next three hits with any weapon add one Venom of that colour. |
| Shadow Biting Sand | Throw Black sand at the enemy's shadow. Half a second after their Venom next triggers, up to five of it hit everyone within three metres. |
| Bowing Crossbow | Hold to bow. Release to fire a White Venom bolt from a crossbow on your back. The closer the enemy, the farther they fly. |
| T: Rain of Ten Thousand Needles | A wall of a hundred medicine drawers opens behind you and fires every needle inside. Everyone in front of you receives Black and White Venom, and their next two attacks are ruined. |
| T: **Seven Steps to the Grave** | Touch the enemy with one finger and walk away. Each of their next seven steps or attacks hurts more than the last. The seventh hurts most. |
| Footwork: Swallow Through the Curtain | Dodge away to glide seven metres while facing the enemy. Dodge toward them to slide under their arm and leave a needle, two Venom if the weapon was raised. |
| Inner art: Hundred Poisons Body | When you use a herb, poison drips at your feet. For ten seconds anyone who steps there receives three Venom. |
| Mastery: Myriad Poison Garden | Ruin three attacks in one fight and poison flowers cover the ground for twelve seconds, black near you and white farther out. Your needles add the colour the target stands in. |

### Blood Demon Cult 血魔教

A demonic cult that burns its own blood for power. The orthodox sects joined forces to destroy it, and survivors still teach in back rooms. Disciples feel no pain in battle. Most of them die young.

*Teacher: Blood Hand Huan, a survivor of the cult. Learning from him adds 8 karma once. The back room of a pawnshop in Lantern Town.*

> Attack into a light blow to delay the wound for eight seconds. Each delayed wound lengthens your blade. Defeat the attacker in time and the wound never opens.

**The price:** Heavy attacks always hurt at once. A clean deflect removes only your oldest delayed wound. Herbs remove none.

| | |
|---|---|
| **Blood Hunt** | Dash through everyone in the way and cut the last enemy who wounded you, or else the nearest one. Costs 5% health. |
| **Demon Grasp** | Grab an enemy for two seconds. They hit you once, lightly, while you keep cutting. A great enemy is held for one second. |
| Blood Blade Wave | Cut your palm and throw a wave of blood. Everyone hit gets four counts of Bleeding. Costs 4% health. |
| Wound Transfer Palm | Strike the enemy's chest and give them your delayed wounds, up to 10% of your health. The wounds open on them when the time ends. |
| **Blood Fed Blade** | Hold to feed your blade 2% health at a time, up to five times. Release for a heavy cleave. |
| Heart Demon Drum | Your heartbeat shakes everyone near you, and your delayed wounds wait six seconds longer. Each wound can be delayed again once. |
| T: Blood Debt, Paid in Blood | You walk, and nobody can escape. You cut down every enemy who wounded you in this fight, one step and one cut each, oldest wound first. The last cut sweeps everyone else. |
| T: **Heart Blood Demon Blade** | Draw a giant blade from your heart and strike one enemy. It costs 20% health, or nothing if they fall. A great enemy only has to kneel. |
| Footwork: Blood Shadow Step | You can dodge a second time without a pause. It costs 4% health and never slows time. |
| Inner art: Blood Burning Art | Hold T to use a finisher from 70 Intent. Each missing point costs 1% health, but never your last 5%. |
| Mastery: Asura Descends | Once per fight your fifth delayed wound turns the world red. For eight seconds every light hit becomes a delayed wound. Defeat everyone who hit you and all wounds vanish. |

### Vajra Temple 金剛寺

Warrior monks who temper their bodies until blades break on their skin. Their enemies curse them as bald donkeys. When the temple's great bell was taken down, one monk lifted it onto his back, and he has carried it ever since.

*Teacher: Iron Arhat Juehai, who carries the temple bell on his back. The empty bell tower on the terrace below the peak, at night.*

> Stand still to build Golden Bell Shield in four layers. A light attack breaks one, a heavy attack all four, and the shock hits everyone near. Stepping drops the shield.

**The price:** Guarding builds layers faster but cannot deflect, and it cancels the shock. Your cuts no longer carry you to the enemy.

| | |
|---|---|
| **Bell of Summoning** | Strike your chest like a bell. Light enemies within fourteen metres come and attack together. A great enemy answers with their quickest attack. |
| **Bell Ram Charge** | Charge five metres head first. Light attacks do not stop you, and light enemies are carried along. |
| Iron Arm Lock | Catch the next attack under your arm, hold the weapon and its owner, then headbutt. |
| **Thousand Pound Drop** | The ground sinks around you for seven seconds, four metres wide. Light enemies slide toward you and nobody can charge through. |
| Lion's Roar | Hold to breathe in and release to roar. The roar reaches nine metres, stops missiles and knocks enemies off balance. |
| Golden Bell Prison | Drop a golden bell over one enemy. For three seconds they cannot attack and your cuts shake them. A great enemy loses one attack. |
| T: Great Bell of Nirvana | A bell as large as a hall covers the battlefield and rings once. Everyone inside kneels. A boss loses most of its balance. |
| T: **Immovable Vajra King** | Stand still with half-closed eyes for four seconds. Everyone must attack you. Their weapons break, they kneel, and a boss staggers. Then the shock hits those who are left. |
| Footwork: Rooted Mountain Step | Dodge is a two-metre slide, safe only at the start. It costs one layer of your shield instead of all four. |
| Inner art: Horse Stance Foundation | Stand still for one second and the next wound cannot throw you or interrupt your attack. You still take the damage. |
| Mastery: Indestructible Golden Body | Let four attacks in a row break on you without stepping or guarding. A great golden bell surrounds you until you step, and each of your cuts sends out a shock ten metres wide. |

### Iron Spear Escort Agency 鐵槍鏢局

Armed escorts who carry salt, silver and secrets along the roads. Their spear art grew out of the carrying pole, and bandits know their flag. A lost delivery is paid for with the escort's own hand.

*Teacher: Iron Shoulder Lei Shan, chief escort. The fields east of the valley road.*

> Hold Guard to level your spear, five metres long. Enemies who step onto the point are stopped. The faster they come, the more balance they lose.

**The price:** You cannot guard during a thrust. Within two metres only the shaft hits, for half damage.

| | |
|---|---|
| **Dragon Piercing Thrust** | A straight thrust of seven metres through everyone in line. Enemies hit by the last metre take double balance damage. |
| Coiling Dragon Circle | Circle the enemy's weapon with your point and push the attack aside. Press again within a second to thrust. |
| **Returning Horse Spear** | Hold to turn and run, drawing the nearest enemy after you. Release to thrust back over your shoulder, driven deeper by their speed. |
| Lift the Mountain | Lift a light enemy on the spear and throw them six metres in the direction you choose. A great enemy loses balance. |
| Dragon Crosses the River | Plant the spear and vault over the enemy, above any attack on the ground. Both feet hit their back. |
| **Sweeping a Thousand Armies** | Sweep the spear in a circle five metres wide. Light enemies fall, and the rest are pushed back to spear length. |
| T: **Pear Blossom Storm** | Your spear point draws a wall of blossoms that blocks everything for three seconds as you walk. Then the wall closes into one thrust, fifteen metres long. |
| T: Overlord Lifts the Cauldron | Bend the spear under the largest enemy nearby, lift them off the ground and throw them over your shoulder onto everyone behind you. It works on bosses. |
| Footwork: Dragon Draws In | Dodge back and the spear point stays for half a second, stopping whoever follows. Dodge forward and your next cut deals full damage up close. |
| Inner art: Twin Dragon Force | After you deflect or block, your next cut also hits the enemy directly behind you for full damage. |
| Mastery: One Man Holds the Pass | Stop three enemies on the point without a wound or a step back. For ten seconds light enemies dare not come within eight metres of your front, and every charge breaks. |

### Broken String Valley 斷弦谷

A hidden valley of musicians who kill with sound. They play for no patron and take few disciples. Travellers who hear a zither in the fog there turn back.

*Teacher: Zither Ghost Liu Wuxian, a blind master. The Bell Cliff in the gorge, beside the Bell Shrine.*

> Your cuts send out sound waves that travel as fast as you run. Two waves hitting an enemy together shake them and interrupt a light enemy's attack.

**The price:** A single wave deals little damage and arrives late. Blocking with the zither lets half the damage through.

| | |
|---|---|
| **Dragon's Low Song** | A deep note sends a broad wave twelve metres at half your running speed. Overtake it and strike the enemy as it arrives. |
| String of Severed Souls | Whip a string across everyone within three and a half metres. It adds two counts of Bleeding and sends out no wave. |
| **Silence the Strings** | All your waves stop for up to three seconds while you move. Press again to release them. |
| Soul Shaking Chime | Hang a stone chime on an enemy. Each hit they take sends out a wave. It breaks after six waves or ten seconds. |
| **Wild Geese Descend** | Ride your newest wave up to eight metres, low over the ground, and land with a kick. |
| Demon Luring Melody | Bend the note. Enemies hit by your newest wave are pulled three metres in the direction you choose. Great enemies only sway. |
| T: Heavenly Demon Zither | Seven giant strings stretch across the battlefield. You walk and pluck them one by one, and each throws everyone standing on it into the air. The seventh breaks. |
| T: **Song Without Sound** | All sound stops. Then the last twelve waves that hit your target return from every side and strike together. |
| Footwork: Step on the Note | Every dodge sends out a wave from the place you leave. Dodge into an enemy and play a note, and both waves hit together. |
| Inner art: Listening to the Wind | An enemy about to strike you sends out a visible wave, even from behind. It reaches your feet as the blow lands. |
| Mastery: High Mountain, Flowing Water | Make two waves meet in enemies five times without taking a wound. For twelve seconds your waves turn around at their limit and come back. |

### Five Thunder Sect 五雷門

Daoist exorcists who command five kinds of lightning with talismans. Villages send for them when a corpse walks or a drought will not end. A disciple becomes a master only after surviving a strike from the sky.

*Teacher: Thunder Daoist Shen, struck by lightning eleven times. The highest rock above the terrace.*

> Dodge an attack at the last moment and lightning strikes the place you left 0.7 seconds later. If you come back too soon it hits you.

**The price:** Your own lightning can hurt you in any stance. Your deflect deals only half balance damage.

| | |
|---|---|
| **Thunder Talisman** | Throw a talisman at your feet or six metres away. Lightning strikes the spot after 1.2 seconds. |
| **Lightning Seal** | Step in and slap a talisman on the enemy, leaving them Charged. The next bolt within six metres jumps to them. |
| Seven Star Steps | Press up to three times to step and leave a star each time. Then lightning runs along the stars and the lines between them. |
| **Five Thunders, Obey!** | Strike the ground with your command seal. Every waiting bolt falls at once, and enemies near you are shaken. |
| Palm Thunder | A bolt shoots straight from your palm. If another of your bolts is due within a second, it deals double damage. |
| Thunder Pool | A ring of lightning, five metres wide, lasts eight seconds. Enemies who step out are struck, twice at most. You can cross freely. |
| T: **Seven Star Heavenly Tribulation** | Time slows and you take seven steps, leaving a star under each. Then seven heavenly bolts follow your path. They do not hurt you. |
| T: Sword from the Ninth Heaven | Throw your sword into the clouds and fight with the scabbard. Three seconds later it falls in a pillar of lightning on the last enemy you hit. |
| Footwork: Lightning Turn Step | You can change direction once halfway through a dodge. Lightning still strikes the place where you started. |
| Inner art: Thunder Drawing Body | An enemy whose attack you deflect becomes Charged. If you deflect lightning, the nearest enemy becomes Charged. |
| Mastery: Lord of the Thunder Court | Once per fight, the seventh bolt that hits an enemy turns day into night. For ten seconds every cut that lands calls a small bolt. |

### Cold Moon Palace 寒月宮

A palace in the far snow whose disciples train on thin ice and rarely speak. They draw their swords once. The palace is empty today, and its last matriarch keeps an inn.

*Teacher: Frost Matriarch Yin, who now keeps the wayhouse. The frozen pool behind the wayhouse.*

> Stand still to cover enemies facing you with Frost. Strike just before a blow lands and your cut hits first and shatters all their Frost.

**The price:** Enemies gain no Frost while you walk. Only your first cut after standing still has this power. A wound melts all the Frost you laid.

| | |
|---|---|
| **Moonlight Draw** | Hold to ready your sword, even while walking. Release to cut in a line, up to ten metres after a full second. |
| **Frozen Lake** | Freeze the ground five metres wide for eight seconds. Enemies who run, leap or lunge on it slip and fall. Walking is safe. |
| Ice Vein Slash | Draw a thin line through everyone within fourteen metres. The next hit within four seconds splits it open and deals its damage again. |
| Icicle Execution | Icicles grow above four enemies for ten seconds. A slam, a hard landing or a heavy attack drops them. Longer growth deals more damage. |
| **Black Ice Wall** | Raise a wall of ice two metres wide. It stops one attack or arrow. Cut it yourself to send the pieces eight metres forward. |
| Frost Soul Palm | Freeze the enemy to the ground, or to another enemy, for two seconds. |
| T: Three Steps Under the Moon | You take three slow steps over sixteen metres. Nobody sees you draw. Everyone you pass falls behind you, and all Frost shatters. |
| T: **Ice Dragon Breaks the Lake** | The ground cracks and a dragon of ice leaps through your target and shatters. The pieces cover everyone within twelve metres in Frost. |
| Footwork: Snow Without Footprints | Dodge without a direction to glide half a step out of the blow. You still count as standing still, and the attacker gains one layer of Frost. |
| Inner art: Nine Winters Art | Qi beyond your full bar is stored, up to the cost of one skill. A third of it is kept, and it is used when a skill would fail for lack of qi. |
| Mastery: Black Ice Domain | Stand still for three seconds and black ice covers fifteen metres for ten seconds. Reflections show each attack half a second early, and a last-moment cut hits everyone on the ice. |

### Thousand Threads Sect 千絲門

Puppet masters of the Yan family, hated by orthodox and demonic sects alike. They fight through a wooden double on invisible threads. In a duel with them, you never know which body holds the master.

*Teacher: Ghost Hand Yan and a silent partner. One of the two is a puppet. The river stage of Lantern Town at night.*

> Stand still and your puppet drops behind the enemy, repeats your last cuts and draws their attack. When you move, it folds onto your back.

**The price:** Your own cuts deal half damage. Three hits or one heavy attack break the puppet until you land five cuts alone.

| | |
|---|---|
| **Shadow Swap** | Your puppet appears and you trade places with it, both cutting through the enemy between you. Nothing can hurt you on the way. |
| **Flying Corpse Throw** | Throw the puppet nine metres through everyone in the way. It stays for a second behind the last enemy it hits. |
| Dead Man's Embrace | The puppet grabs an enemy from behind, three seconds if light and half that if heavy. A boss's next light attack is interrupted, never twice running. |
| **Thousand Blade Sleeves** | Hold to wind the puppet up while you walk. Release and it spins with blades in its sleeves, four metres around. |
| Scattered Limbs | The puppet bursts into three pieces that fly up to six metres. Press again to call them back, and they hit again on the way. |
| Living Puppet Art | Attach threads to a kneeling enemy. For six seconds they repeat your cuts as a second puppet. A boss hurts itself until it stands up. |
| T: Hands of the Puppet God | Two giant hands reach out of the sky, seize the enemy by threads and make them dance. Then they let go. |
| T: **Hundred Ghosts Parade** | Twelve puppets drop among your enemies. For six seconds they repeat every cut and draw every attack, then all twelve strike together. |
| Footwork: Ghost Without Breath | Dodging sideways or away does not count as moving, so the enemy keeps watching the puppet. |
| Inner art: Corpse Stillness Art | Stand still for one second and every archer aiming at you holds back one shot, once per fight for each archer. |
| Mastery: Substitute Death | Once between rests, a blow that would kill you hits a puppet instead. Your body falls to pieces, and you step out from where the puppet stood. |
