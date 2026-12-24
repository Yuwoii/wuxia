# The martial arts

*First full design, 2026-12-23. Names rewritten the same evening and skill texts once more with fixed terms and numbers, as phish asked, after phish found them "very ai": see [names](arts/papers/names.md) and [WRITING.md](WRITING.md). For the Unreal game, nothing of it is built or played. phish on the skills: "not bad". Twelve styles by six designers, 69 faults found by three critics (a player, a rules breaker, a builder), then repaired.
Every number is arithmetic. The styles themselves are data in [`data/arts`](data/arts/README.md); long papers are in [`arts/papers`](arts/papers), and where they differ, this page and the data win.*

phish: "make it possible to learn different kinda skills ... different finisher moves, different 1,2,3 button skills etc, drunken fighter iconic wuxia styles like wudang, or tang poison arts ... wudang finisher (press t sword intent) or tang theme, or fire clan theme or demon theme
... yeah actually different skills sounds better".

## The idea

**Every style answers the same attack differently.** A bandit swings his sword. Wudang deflects it and keeps the force. The Drunken Immortals fall under it. The Crimson Flame Hall beats it back with a white-hot blade. The Tang let it come, because attacking triggers their poison. The Blood Demon Cult takes the wound eight seconds later.
If two styles ever answer an attack the same way, one of them goes.

| Tier | Hours | Style | Hand | What it does when a blow comes | T |
|---|---|---|---|---|---|
| 1 | 0 | **House of Yong** | sword | Deflect, then continue your combo with the next cut. | Ten Thousand Swords Descend · Wild Cursive Sword |
| 2 | 0.3 | **Wudang Sect** | sword | Deflect, store the force and release it in one palm strike. | Sword Intent · Yin Yang Millstone |
| 3 | 0.9 | **Drunken Immortal Sect** | empty | Fall under the attack, then kick from the ground. | Zhang Guolao Rides Backward · Iron Crutch Leaves His Body |
| 4 | 2.3 | **Crimson Flame Hall** | blade | Swing a white-hot blade into the attack and cancel it. | Fire Tree, Silver Flowers · Eight Trigrams Furnace |
| 6 | 6.4 | **Tang Clan** | hidden | Let the enemy attack, so your poison triggers. | Rain of Ten Thousand Needles · Seven Steps to the Grave |
| 7 | 8.9 | **Blood Demon Cult** | blade | Attack through the hit and take the damage **8 s** later. | Blood Debt, Paid in Blood · Heart Blood Demon Blade |
| 8 | 11.7 | **Vajra Temple** | empty | Stand still and let the weapon break on you. | Great Bell of Nirvana · Wrath of the Vajra King |
| 10 | 18.0 | **Iron Spear Escort Agency** | long | Let the enemy run onto your spear point. | Pear Blossom Storm · Overlord Lifts the Cauldron |
| 12 | 25.2 | **Broken String Valley** | strings | Send sound waves ahead so 2 hit the attacker at once. | Heavenly Demon Zither · Song Without Sound |
| 13 | 29.0 | **Five Thunder Sect** | sword | Dodge late, so lightning hits whoever attacked you. | Seven Star Heavenly Tribulation · Sword from the Ninth Heaven |
| 15 | 37.2 | **Cold Moon Palace** | sword | Stand still, then cut just before the attack lands. | Three Steps Under the Moon · Ice Dragon Breaks the Lake |
| 17 | 46.0 | **Thousand Threads Sect** | hidden | Stand still, and the enemy attacks your puppet. | Hands of the Puppet God · Hundred Ghosts Parade |

*Hours at a steady pace, by `data/pace.csv`. Everything phish named is open by tier 7. Five styles open only on the further climb.*

**Twelve are designed, one is built first, six are promised:** House of Yong, Wudang Sect, Drunken Immortal Sect, Crimson Flame Hall, Tang Clan and Blood Demon Cult. The other six are a store until those are fun.

## What the player does

- **1, 2, 3** are three skills, **T** is a finisher that spends a full bar of Intent. All four are chosen freely from everything learned, from any style, and changed for nothing outside a fight.
- **One stance** is held. It gives the weapon, the last two of the five cuts, the footwork, and **one rule** that changes what guarding, dodging or striking does.
- **Each skill has a line that works only at home,** in its own stance. So mixing is free, and staying whole is rewarded with play and not with percent.
- A skill from another hand is fought with a weapon of qi: it appears, and the one you hold fades for a moment.
- One inner art is worn. It works in every stance.
- **Every skill is one press or one hold.** No second press, and no right moment to let go: a held skill works while the key is down, or goes off by itself when it is ready. phish, after playing Unreal (2026-12-24): "i dont like the coil mechanic where you have to click again to squeeze, make it all a long click and watch the hp bar drain". Some skills also ask for a direction.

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
4. **Turning a blow** works before 0.65 of its windup, or on the next one. No elite has its attack redirected, delayed or interrupted twice in a row, whichever skill or bloodline does it. The last third never turns, so every blow stays readable.
5. **Foes' marks on the ground lie on top** in a colour that nothing else has. At most twelve things of yours lie about, and the oldest fades.
6. **Life as a price:** 1% of health buys 2 qi. Never paid from wet ink, never the last 5%.
7. **States** on foes are one list for people and beasts: [`states.csv`](data/arts/states.csv).
8. **Ink Shadow comes first** and is the same for all. Footwork changes the path and the pose, not that.
9. *Free Sword Form* (`JOURNEY.md`) orders the five cuts of whatever stance is held. The ways for the five cuts, Ink Shadow and Guard stay at tiers 2, 4 and 8 for everybody. In the stance of Yong, *Unbroken Sword* keeps the sentence through a wound.
   Drunken Immortal Sect and Vajra Temple have no block and need their own version of the way of the guard. That is open.
10. **Strength,** measured as the time a good player needs to beat the Pale Abbot, against the plain sword without skills: a style at most **1.5x** as fast, a bloodline at most **1.3x**, both together at most **1.75x**. Wudang measures 1.47x, Divine Thunder 1.30x, both 1.70x. Against groups there is no such limit, but no single key may win more than half of the fights against six bandits.
    *The table under "Building it" is older: paper sums that compare the styles with each other.*
11. **A reason to press,** learned from phish's first play of Wudang (2026-12-24: "i dont get what skill 2 does", "feels a bit pointless when base atk so much damage", "him just standing still looks weird"):
    - **Seen at once.** What a skill is good for happens in its first half second. No skill only makes enemies attack.
    - **More than cuts.** Free cuts deal 41 damage a second. A skill brings a quarter more in its time, or does what a cut cannot: reach, gather, stop, protect.
    - **The hero moves,** most of all in a finisher.
    - **One line on the screen** with a number (`hint` in the data), for example "Pulls all enemies within 9 m".

## Where it touches the rest

- **Sects** (`FATE.md`): a house is whom you owe, a style is what your hands do. No style asks anybody to join, and no house teaches one. **The Beggar Sect teaches nothing,** and the drunkard has nothing to do with it.
- **Karma:** the Blood Demon Cult's art writes one named debt of 8 when it is learned. Using it costs only blood.
- **Beasts** (`BEASTS.md`) learn no styles. They have trails of their own.
- **Names:** schools are the ones everybody knows from the tales (`LORE.md`). Moves out of novels and other games are not used. Wudang and Tang stand inside the game and not in its title. A lawyer should look before a store page does.

## Building it

**First: Wudang, small.** Its rule, two cuts, Taiji Push, Cloud Hands, Needle in Cotton, and Sword Intent. *Built and played once on 2026-12-24, then reworked: `docs/WUDANG.md` of yuwoii/wuxia-unreal.* It uses the sword that the proof makes anyway: 7 clips for the hero and 5 for the foe by the builder's count. It starts only after phish's yes to the fight.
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

**Bold** is what the small build has. 1x is one basic cut: 10 damage or 10 balance damage. The bold words have one fixed meaning each, listed in [WRITING.md](WRITING.md#fixed-terms). Stance bonuses, the two variants of each skill and the use from the air are in the data.

### House of Yong 永字門

An old sword house of the valley. Its students begin with one character, yong, because its eight strokes hold every cut a sword can make. The school lies in ruins now and Elder Wen is its last teacher.

*Teacher: Elder Wen, last master of the House of Yong. The ruined sword school in Ferry Village.*

> Deflecting, dodging and skills do not reset your 5-cut combo. Attack within **1 s** to continue with the next cut.

**The price:** Waiting longer than **1 s** or taking damage resets the combo.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Waning Moon Slash** | Send out a crescent of sword qi that flies through all enemies. | **AoE**, 20 m line | 2.7x | 2.4x | 14 |
| **Rippling Water Sword** | Strike the ground. **Knockback** to all enemies around you. | **AoE**, 7.5 m radius | 2.6x | 6x | 24 |
| **Sword Rain** | 8 swords fall on the enemies around you, up to 4 on the same enemy. | **AoE**, 20 m radius | 5.2x to an enemy hit by 4 swords, 1.3x per sword | 5.6x | 38 |
| Meridian Sealing Finger | Strike a pressure point. **Interrupt**, and the enemy cannot attack for **2 s**. Elites: **Delay** only, never twice in a row. | **Single target**, 3.4 m range | 1.5x | 3.2x | 12 |
| Rein at the Cliff | After a cut lands, **Dash 5 m** back and slash the spot you left. | **AoE**, 3.2 m arc | 2.6x | 2.8x | 14 |
| Shadow Tracing Sword | A shadow repeats your last skill from where you cast it, at reduced damage. Costs **50%** of its qi. Once per cast. | **Copy**, same as the copied skill | 1.6x for a copied Rippling Water Sword | 3.6x | 12 |
| T: **Ten Thousand Swords Descend** | 6 waves of swords hit all enemies around you. | **AoE**, 22 m radius | 22x in 6 waves | 18x |  |
| T: Wild Cursive Sword | For **6 s** your combo loops without end and every cut reaches **8 m**. You are not **Invincible**. | **AoE**, 8 m arc | 17x over 6 s | 13x |  |
| Footwork: Returning Swallow Step | **Hold** Dodge to **Dash** back to where you started. You are not **Invincible** on the way back. | | | | |
| Inner art: Scar Reading Art | The attack that last hurt you flashes red when to react. Deflect or dodge it to heal **33%** of the damage it dealt. | | | | |
| Mastery: Eight Strokes of Yong | Your cuts leave marks in the air. If you deflected, dodged or used skills 2 times in a combo, cut 5 triggers all marks for **33% damage**. | | | | |

### Wudang Sect 武當派

Daoist swordsmen of a mountain above the clouds, counted among the great orthodox sects. They teach softness against hardness: yield to a blow, keep its force and give it back.

*Teacher: Daoist Yunchi of the Wudang Sect, who came down the mountain to buy salt. The salt seller's shop in Ferry Village. The mountain itself opens later.*

> A timed deflect stores **1 Force** and leaves the enemy open. Heavy attacks store 3. At **3 Force** your next attack is Open Palm and spends all **Force**.

**The price:** Your deflect deals no balance damage. Taking damage removes all **Force**.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Taiji Push** | Instant palm strike. **Knockback 6 m**. Enemies hit by the target take the same damage. | **Single target + AoE**, 2.2 m range, then everyone the target hits | 3x | 4.4x | 16 |
| Sticky Sword | For **4 s** your sword sticks to the enemy. Stay close and keep walking to **Redirect** its attacks. Standing still or cutting ends it. | **Single target**, 4 m range | 1.4x over 4 s | 4.4x | 12 |
| Silk Reeling Thrust | Hook an enemy and **Hold** to **Pull** it to you. It takes damage all the way. Heavy enemies pull you instead. | **Single target**, 8 m range | 2.4x over the full Pull | 6x | 18 |
| **Cloud Hands** | **Pull** all enemies within **9 m** into one group in front of you. They cannot attack for **1 s**. **Invincible** while you do it. | **AoE**, 9 m radius | 1x | 1.2x | 24 |
| Embrace the Moon | **Hold** to walk with a wheel around you. It hits light enemies with **Knockback** and sends arrows back at the archers. | **AoE**, 4 m radius | 2.4x to light enemies | 3.6x | 22 |
| **Needle in Cotton** | Shoot 3 needles of sword energy at the nearest enemies, attackers first. **Interrupt** on light enemies. All 3 hit the same enemy if it is alone. | **Multi-target**, up to 3 enemies within 18 m | 3x if all 3 hit 1 enemy | 2.4x | 18 |
| T: **Sword Intent** | **Dash** through your enemies 9 times, attackers first. Everyone in your way is cut. Then you stop, and all cuts hit at once. **Invincible**. | **AoE**, everyone within 14 m | 22x with 9 cuts | 11x |  |
| T: Yin Yang Millstone | **Pull** all enemies around you into a spin and throw them where you aim. Bosses are swung once. | **AoE**, 10 m radius | 11x | 24x |  |
| Footwork: Cloud Ladder Step | Dodge just before a hit to **Dash up to 7 m** in any direction, even over enemies. Otherwise a normal dodge. | | | | |
| Inner art: Turtle Breathing | Stand still in combat to regain **3 qi** per second until you move or take damage. Guarding and deflecting do not end it. | | | | |
| Mastery: Taiji Domain | Walk with stored **Force** without running, attacking or guarding. Each attack or arrow misses, costs **1 Force** and leaves the attacker open. | | | | |

### Drunken Immortal Sect 醉仙門

An unorthodox sect whose disciples fight as if drunk. Each form of their fist art copies one of the Eight Immortals. Orthodox masters laughed at them until three sword schools lost to one old man with a wine gourd.

*Teacher: Drunken Immortal Du Jiu, last of a troupe of eight, who performs all Eight Immortals alone. The river stage of Lantern Town, in the gorge.*

> Dodge makes you fall. For **1 s** swings and arrows miss you, and charging enemies suffer **Knockdown**. Each button gets you up with a different attack.

**The price:** You can deflect but not block. On the ground you take **1.5x damage** from stomps, and from every hit after **1 s**.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Jade Mountain Collapses** | **Hold** to sway back out of reach. After **0.8 s** you crash onto the enemy. If you let go earlier, you deal less damage. | **Single target**, 3.5 m range | 3.6x at full Hold, 0.8 s | 6.6x | 22 |
| **Drunken God's Toast** | **Interrupt** and force a drink on the enemy. **Redirect** its next attack to the left or right, into whoever stands there. | **Single target**, 3 m range | 2x | 2x | 14 |
| **Lan Caihe's Flying Boot** | Kick your boot. **Interrupt** on archers. It bounces back. Stand under it to kick it again without a key, up to 2 times. | **Single target**, 16 m range | 1.2x per kick | 1.4x | 10 |
| Fish Drum Palms | 3 palms in a row: 2 slaps, each with **Delay 0.3 s**, then 1 heavy palm. | **Single target**, 2.4 m range | 3.1x in 3 hits | 4.4x | 16 |
| Cao Guojiu Takes His Seat | Sit on an enemy to **Root** it. **Hold** to drink, up to 3 times. Each drink adds **3 m** of radius to your next fall. | **Single target**, 2.2 m range | 1.4x with 3 drinks | 7x | 12 |
| Lü Dongbin Borrows a Sword | Take the enemy's weapon and slash once. **Disarm 2 s**. Elites: **Delay** the next attack. | **Single target**, 3.6 m range | 3x | 3.2x | 18 |
| T: **Zhang Guolao Rides Backward** | Ride a paper donkey through all enemies 3 times. The last hit applies **Knockback**. | **AoE**, everyone in your path | 17x in 3 passes | 15x |  |
| T: Iron Crutch Leaves His Body | You pass out and your soul strikes the nearest enemies 6 times, **Invincible**. Attacks on your body hit other enemies. Then you wake with a kick. | **Multi-target**, up to 6 enemies within 12 m | 17x with all 6 strikes and the kick | 17x |  |
| Footwork: Drunken Shoulder Step | Fall toward a close enemy to **Dash** behind it. Against elites you roll between the legs. | | | | |
| Inner art: Drunkard's Bones | When an attack throws you, push the way you fly and press Dodge to stand up at once. You still take the damage. | | | | |
| Mastery: Feast of the Eight Immortals | Each attack that misses you on the ground, or enemy that trips, summons 1 Immortal. At 8, your next fall hits all enemies within **10 m**. | | | | |

### Crimson Flame Hall 赤焰堂

The gunpowder hall of the Zhu clan, who claim descent from Zhu Rong, the god of fire. They forge blades, cast molten iron and sell thunder bombs to anyone with silver. Orthodox sects buy from them and refuse to sit at their table.

*Teacher: Fire Crow Zhu Yan, master of the kilns. The kilns of the gorge.*

> Cuts heat your blade: dark, red, white. Swing a white blade into an attack to cancel it. This uses all heat. Guarding also removes the heat.

**The price:** Standing still in your own fire hurts you. Moving, cutting and dodging through it does not.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Molten Iron Shower** | Spray molten iron. Applies **Burn**. The ground burns for **4 s**. | **AoE**, 8 m forward, 6 m wide | 3.2x | 3.4x | 24 |
| Fire Dragon Trail | **Hold** and run to lay **up to 12 m** of gunpowder. It lights at **12 m** or when you let go. Applies **Burn**. | **AoE**, 12 m line | 2.8x | 1.6x | 16 |
| **Fire Dragon's Breath** | Breathe fire. Applies **Burn**. **Interrupt** on light enemies. Fires on the ground move **5 m** forward. | **AoE**, 7 m cone | 2.5x | 2.4x | 14 |
| Heaven Shaking Bomb | Throw a bomb at an enemy **up to 8 m** away. It explodes after **3 s**. Fire sets it off early. | **AoE**, 4.5 m radius | 3.8x after 3 s | 8.6x | 30 |
| **Rocket Step Slash** | **Dash 9 m** in any direction, blade first. The blast hits enemies behind you. | **AoE**, 9 m line and the blast behind you | 3x | 4x | 18 |
| Fire Rat | A firework runs from enemy to enemy. Applies **Burn**. **Interrupt** on light enemies. | **Multi-target**, up to 5 enemies within 14 m | 2.4x to each | 2.6x | 20 |
| T: **Fire Tree, Silver Flowers** | A **30 m** tree of molten iron falls on all enemies, burning ones first. | **AoE**, all enemies nearby | 20x | 14x |  |
| T: Eight Trigrams Furnace | A dome traps all enemies for **6 s** and your blade stays white. Then it explodes. | **AoE**, 9 m wide dome | 9x after 6 s | 19x |  |
| Footwork: Flame Crossing Step | Dodge through fire without damage and put it out. Your next cut applies **Burn** and your blade does not cool for **2 s**. | | | | |
| Inner art: Blazing Heart Art | For **1 s** after an enemy dies or an elite stands up again, your next cut can **Dash up to 8 m** and starts at cut 3. | | | | |
| Mastery: Heaven Burning Festival | Cancel 3 attacks in one fight to set off all your fires as fireworks. For **6 s** cancelling attacks uses no heat. | | | | |

### Tang Clan 唐門

The most feared family in the martial world, masters of hidden weapons and poison. They sell medicine by day. Nobody outside the family knows how the poisons are made, and guests are warned never to drink their tea.

*Teacher: Thousand Hands Tang Shiyi, who sells paint, medicine and poison from the same shelf. Her paint shop on the stairs of Lantern Town.*

> Attacks throw needles: **1 stack** of **Venom**, or 2 against a raised weapon. Each enemy attack triggers the stacks and gives you qi. Black and White together **Interrupt** it.

**The price:** Needles deal less than **0.5x damage** and give no qi. **Venom** does little to enemies who do not attack.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Plum Blossom Needles** | Throw 5 needles. Within **4 m**: **3 stacks** of Black **Venom**. Farther away: **1 stack**. | **Single target**, 12 m range | 3.2x in 5 hits, with the first Venom trigger | 1.4x | 14 |
| **White Bone Powder** | Throw a cloud that lasts **5 s**. Adds White **Venom** to enemies inside and hides you from archers. | **AoE**, cloud, thrown up to 9 m | 2.7x with Venom, over 5 s | 1.8x | 20 |
| **Tomb Guardian Crossbow** | Place a crossbow for **12 s**. It fires 3 bolts at the next enemy that raises a weapon. Adds White **Venom**. | **Single target**, 6 m range | 4.1x in 3 hits, with Venom | 2.4x | 22 |
| Yin Yang Poison Hand | Choose Black (left) or White (right). Your next 3 hits with any weapon add **1 stack** of that **Venom** each. | **Single target**, your next 3 hits | 1.5x from the added Venom | 1.2x | 10 |
| Shadow Biting Sand | Mark an enemy. The next time its **Venom** triggers, **up to 5 stacks** trigger again after **0.5 s** and hit all enemies around it. | **Single target + AoE**, 10 m range, then 3 m radius | 3x at 5 stacks of Venom | 2.4x | 16 |
| Bowing Crossbow | **Hold** to bow. After **0.5 s** you fire a bolt. Adds White **Venom**. **Knockback**, farther the closer the enemy is. | **Single target**, 4 m range | 3.2x | 2.8x | 18 |
| T: Rain of Ten Thousand Needles | Fire needles at all enemies in front of you. Adds Black and White **Venom**. **Interrupt** their next 2 attacks. | **AoE**, everyone in front of you | 19x | 11x |  |
| T: **Seven Steps to the Grave** | Mark an enemy. Each of its next 7 steps or attacks hurts more than the last. | **Single target**, 1 marked enemy | 22x over 7 steps or attacks | 8x |  |
| Footwork: Swallow Through the Curtain | Dodge away to **Dash 7 m**, still facing the enemy. Dodge toward it to pass and add **1 stack** of **Venom**, 2 if its weapon is raised. | | | | |
| Inner art: Hundred Poisons Body | Using a herb leaves poison at your feet for **10 s**. Enemies who step in it get **3 stacks** of **Venom**. | | | | |
| Mastery: Myriad Poison Garden | **Interrupt 3** attacks with **Venom** in one fight to cover the ground in poison for **12 s**, Black near you and White farther out. Needles add the colour the target stands in. | | | | |

### Blood Demon Cult 血魔教

A demonic cult that burns its own blood for power. The orthodox sects joined forces to destroy it, and survivors still teach in back rooms. Disciples feel no pain in battle. Most of them die young.

*Teacher: Blood Hand Huan, a survivor of the cult. Learning from him adds 8 karma once. The back room of a pawnshop in Lantern Town.*

> Attack into a light attack to delay its damage by **8 s** as a **Wound**. **Wounds** lengthen your blade. Kill the attacker or make it **Kneel** to remove the **Wound**.

**The price:** Heavy attacks always hurt at once. A deflect removes only the oldest **Wound**. Herbs remove none.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Blood Hunt** | **Dash** through all enemies to the last one who wounded you, or else the nearest. Costs **5%** health. | **AoE**, 12 m line | 2.6x | 2.8x | 8 |
| **Demon Grasp** | Grab an enemy and **Root** it for **2 s** (elites **1 s**). It hits you once, lightly, while you keep cutting. | **Single target**, 2.6 m range | 1.4x | 3.6x | 6 |
| Blood Blade Wave | Throw a wave of blood. **4 stacks** of **Bleed**. Costs **4%** health. | **AoE**, 9 m wave | 1.8x | 1x | 10 |
| Wound Transfer Palm | Palm strike. Move **Wounds** worth **up to 10%** of your health to the enemy. They open when their **8 s** end. | **Single target**, 2.5 m range | 2x | 2x | 24 |
| **Blood Fed Blade** | **Hold** to charge, up to 5 times, for **2%** health each. At 5 charges, or when you let go, you deal a heavy cut. | **Single target**, 3.8 m range | 7.7x at 5 charges | 6x | 10 |
| Heart Demon Drum | All your **Wounds** open **6 s** later, once per **Wound**. Enemies around you lose balance. | **AoE**, 3 m radius | 0.7x | 6.4x | 18 |
| T: Blood Debt, Paid in Blood | Hit each enemy who wounded you in this fight once, oldest **Wound** first. The last cut hits everyone else. Nobody can escape. | **AoE**, all enemies nearby | 21x | 17x |  |
| T: **Heart Blood Demon Blade** | One cut on one enemy. Costs **20%** health, or 0 if the target dies. Elites only have to **Kneel**. | **Single target**, 1 enemy | 31x | 13x |  |
| Footwork: Blood Shadow Step | Dodge a second time without a pause. Costs **4%** health and never slows time. | | | | |
| Inner art: Blood Burning Art | **Hold** T to use a finisher from **70 Intent** on. Each missing point costs **1%** health. Never uses your last **5%**. | | | | |
| Mastery: Asura Descends | Once per fight, your 5th **Wound** turns every light hit into a **Wound** for **8 s**. Kill everyone who hit you or make them **Kneel** to remove all **Wounds**. | | | | |

### Vajra Temple 金剛寺

Warrior monks who temper their bodies until blades break on their skin. Their enemies curse them as bald donkeys. When the temple's great bell was taken down, one monk lifted it onto his back, and he has carried it ever since.

*Teacher: Iron Arhat Juehai, who carries the temple bell on his back. The empty bell tower on the terrace below the peak, at night.*

> Stand still to build **up to 4 Bell Layers**. A light attack breaks 1, a heavy attack all 4, without damage. Hits deal balance damage nearby. Stepping removes them.

**The price:** Guarding builds layers faster but cannot deflect and stops the balance damage. Your cuts no longer move you to the enemy.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Morning Bell** | Ring a bell. All enemies within **8 m** are hit. **Interrupt** on light enemies. | **AoE**, 8 m radius | 2.2x | 4.2x | 10 |
| **Bell Ram Charge** | **Dash 5 m** forward, **Unstoppable** against light attacks. Light enemies are carried along. | **AoE**, 5 m line | 2.6x | 3.2x | 16 |
| Iron Arm Lock | Catch the next light attack within **0.7 s**. **Root** the enemy, then headbutt it. | **Single target**, 2.6 m range | 3.4x | 5.6x | 18 |
| **Thousand Pound Drop** | For **7 s** the ground around you applies **Pull** to light enemies and stops all charges. | **AoE**, 4 m radius | 1.8x over 7 s | 6.6x | 26 |
| Lion's Roar | **Hold** to breathe in. After **0.8 s** you roar. If you let go earlier, the roar is weaker. Stops arrows. | **AoE**, 9 m forward | 2.4x at full Hold, 0.8 s | 5.6x | 22 |
| Golden Bell Prison | Drop a bell on an enemy. It cannot attack for **3 s**, and your cuts on the bell deal the balance damage. Elites lose 1 attack. | **Single target**, 10 m range | 1.6x with your cuts | 8.6x | 28 |
| T: Great Bell of Nirvana | A giant bell rings over the battlefield. All enemies **Kneel**. Bosses lose most of their balance. | **AoE**, the whole battlefield | 7x | 36x |  |
| T: **Wrath of the Vajra King** | Walk forward as a giant of gold, **Invincible**. Each of 6 steps shakes the ground and hits everyone around you. Attackers **Kneel**. | **AoE**, 8 m radius | 18x in 6 steps | 30x |  |
| Footwork: Rooted Mountain Step | Dodge is a **2 m** slide, **Invincible** only at the start. It costs **1 Bell Layer** instead of all. | | | | |
| Inner art: Horse Stance Foundation | Stand still for **1 s** to be **Unstoppable** against the next hit. You still take the damage. | | | | |
| Mastery: Indestructible Golden Body | Let 4 attacks in a row break on you without stepping or guarding. Until you step, each cut hits all enemies within **10 m**. | | | | |

### Iron Spear Escort Agency 鐵槍鏢局

Armed escorts who carry salt, silver and secrets along the roads. Their spear art grew out of the carrying pole, and bandits know their flag. A lost delivery is paid for with the escort's own hand.

*Teacher: Iron Shoulder Lei Shan, chief escort. The fields east of the valley road.*

> **Hold** Guard to level your spear, **5 m** long. It stops enemies who touch the point. Faster enemies take more balance damage.

**The price:** You cannot guard during a thrust. Within **2 m** you deal **50% damage**.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Dragon Piercing Thrust** | Thrust through all enemies in a line. Closer than the last metre: **50% balance damage**. | **AoE**, 7 m line | 2.8x at the last metre | 2.8x | 16 |
| Coiling Dragon Circle | Push an enemy's attack aside so it misses, then thrust. | **Single target**, 4.5 m range | 2.4x | 4x | 14 |
| **Returning Horse Spear** | **Hold** to turn and run with the nearest enemy behind you. You thrust backward once it is in reach. An enemy who stands still takes **50% damage**. | **Single target**, 6 m range | 4x against an enemy who follows | 3.4x | 20 |
| Lift the Mountain | Throw a light enemy **6 m** in the direction you choose. Elites are not thrown and only lose balance. | **Single target**, 3.5 m range | 3.3x | 5.6x | 24 |
| Dragon Crosses the River | **Leap** over the enemy and kick it in the back. Ground attacks miss you. | **Single target**, 5 m range | 2.8x | 5.6x | 22 |
| **Sweeping a Thousand Armies** | Sweep all enemies around you. Light enemies suffer **Knockdown**, others **Knockback** to spear range. | **AoE**, 5 m radius | 2.4x | 6.6x | 26 |
| T: **Pear Blossom Storm** | For **3 s** your spear blocks everything in front while you walk. Then thrust through everyone. | **AoE**, 15 m line | 21x | 16x |  |
| T: Overlord Lifts the Cauldron | Throw the largest enemy nearby, even a boss, onto everyone behind you. | **Single target + AoE**, the largest enemy, then everyone it hits | 18x | 23x |  |
| Footwork: Dragon Draws In | Dodge back: your point stays for **0.5 s** and stops whoever follows. Dodge forward: your next cut deals full damage up close. | | | | |
| Inner art: Twin Dragon Force | After you deflect or block, your next cut also hits the enemy directly behind you for full damage. | | | | |
| Mastery: One Man Holds the Pass | Stop **3 enemies** on your point without taking damage or stepping back. For **10 s** light enemies stay **8 m** away from your front and all charges fail. | | | | |

### Broken String Valley 斷弦谷

A hidden valley of musicians who kill with sound. They play for no patron and take few disciples. Travellers who hear a zither in the fog there turn back.

*Teacher: Zither Ghost Liu Wuxian, a blind master. The Bell Cliff in the gorge, beside the Bell Shrine.*

> Your cuts send out **Waves** that move as fast as you run. If **2 Waves** hit an enemy within **0.5 s**, they deal balance damage and **Interrupt** light enemies.

**The price:** **1 Wave** alone deals little damage. Blocking lets **50%** of the damage through.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Dragon's Low Song** | Send out a wide **Wave** at **50%** of your running speed. Overtake it and hit the enemy as it arrives. | **AoE**, 12 m radius | 1.6x | 3.8x | 16 |
| String of Severed Souls | Whip a string at all enemies around you. **2 stacks** of **Bleed**. Sends no **Wave**. | **AoE**, 3.5 m radius | 2.6x with 1 m of Bleed | 1.8x | 14 |
| **Silence the Strings** | Stop all your **Waves** for **up to 3 s**. They move on when 2 of them can meet in an enemy. | **AoE**, where 2 Waves meet | 1.8x when 2 Waves meet | 2.2x | 12 |
| Soul Shaking Chime | Hang a chime on an enemy. Each hit it takes sends out a **Wave**. Lasts **6 Waves** or **10 s**. | **Single target**, 6 m range | 3x over 6 Waves | 3.4x | 22 |
| **Wild Geese Descend** | **Dash up to 8 m** on your newest **Wave** and land with a kick. Without a **Wave**: **4 m**. | **Single target**, 8 m range | 2.4x | 4.6x | 18 |
| Demon Luring Melody | Enemies hit by your newest **Wave** move **3 m** in the direction you choose. Does not move elites. | **AoE**, everyone hit by the Wave | 1.2x | 6.4x | 20 |
| T: Heavenly Demon Zither | 7 strings cross the battlefield. You pluck them one by one, and each applies **Launch** to everyone on it. | **AoE**, everyone on a string | 20x in 7 hits | 16x |  |
| T: **Song Without Sound** | The last **12 Waves** that hit the target come back and hit it at once. | **Single target**, 1 enemy | 24x with 12 Waves | 12x |  |
| Footwork: Step on the Note | Each dodge sends out a **Wave** from where you started. Dodge into an enemy and attack to make **2 Waves** meet. | | | | |
| Inner art: Listening to the Wind | Enemies about to hit you send out a visible **Wave**, even from behind. It reaches you when the attack lands. | | | | |
| Mastery: High Mountain, Flowing Water | Make **2 Waves** meet 5 times without taking damage. For **12 s** your **Waves** turn around at the end and come back. | | | | |

### Five Thunder Sect 五雷門

Daoist exorcists who command five kinds of lightning with talismans. Villages send for them when a corpse walks or a drought will not end. A disciple becomes a master only after surviving a strike from the sky.

*Teacher: Thunder Daoist Shen, struck by lightning eleven times. The highest rock above the terrace.*

> Dodge out of an attack at the last moment. After **0.7 s** lightning strikes where you stood. If you return too soon, it hits you.

**The price:** Your own lightning can hurt you in any stance. Your deflect deals **50% balance damage**.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Thunder Talisman** | Mark your position, or a spot **6 m** away. Lightning strikes it after **1.2 s**. | **AoE**, the marked spot | 2.2x after 1.2 s | 2.4x | 14 |
| **Lightning Seal** | Strike with a talisman. Applies **Charged**. The next bolt within **6 m** jumps to the enemy. | **Single target**, 3.5 m range | 1.2x | 1.4x | 10 |
| Seven Star Steps | 3 Dashes in a row, each where you steer, and each leaves a star. Then lightning hits everyone on the lines between the stars. | **AoE**, 7 m line between the stars | 4.9x | 6.2x | 24 |
| **Five Thunders, Obey!** | All your waiting bolts strike now. | **AoE**, 3.5 m radius per bolt | 0.7x | 5.4x | 16 |
| Palm Thunder | Shoot a bolt from your palm. **50% damage** if no other bolt of yours is due within **1 s**. | **Single target**, 10 m range | 3.6x with another bolt due | 3x | 20 |
| Thunder Pool | Ring of lightning for **8 s**. Enemies who leave it are hit, up to 2 times each. You can cross it. | **AoE**, 5 m radius | 4.5x in 2 hits | 2.6x | 26 |
| T: **Seven Star Heavenly Tribulation** | Time slows while you take 7 steps. Then 7 bolts follow your path. They do not hurt you. | **AoE**, your path of 7 steps | 21x in 7 bolts | 15x |  |
| T: Sword from the Ninth Heaven | Throw your sword into the sky and fight with the scabbard. After **3 s** it lands on the last enemy you hit. | **Single target**, the last enemy you hit | 23x after 3 s | 20x |  |
| Footwork: Lightning Turn Step | Change direction once in the middle of a dodge. Lightning still strikes where you started. | | | | |
| Inner art: Thunder Drawing Body | Enemies whose attack you deflect become **Charged**. If you deflect lightning, the nearest enemy becomes **Charged**. | | | | |
| Mastery: Lord of the Thunder Court | Once per fight, the 7th bolt that hits an enemy starts a storm. For **10 s** each cut that lands calls a small bolt. | | | | |

### Cold Moon Palace 寒月宮

A palace in the far snow whose disciples train on thin ice and rarely speak. They draw their swords once. The palace is empty today, and its last matriarch keeps an inn.

*Teacher: Frost Matriarch Yin, who now keeps the wayhouse. The frozen pool behind the wayhouse.*

> Stand still to add **Frost** to enemies who face you. Attack just before you are hit for a **Counter Cut**: it lands first and shatters all **Frost**.

**The price:** No **Frost** builds while you walk. Only your first cut after standing still can be a **Counter Cut**. Taking damage removes all **Frost**.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Moonlight Draw** | **Hold** to aim, even while walking. After **1 s** you **Dash 10 m** and cut all enemies in a line. If you let go earlier, the **Dash** is shorter. | **AoE**, 10 m line | 3.6x after a 1 s Hold | 3x | 18 |
| **Frozen Lake** | Freeze the ground for **8 s**. Enemies who run, leap or lunge suffer **Knockdown**. | **AoE**, 5 m radius | 0.9x to enemies who fall | 7.8x | 22 |
| Ice Vein Slash | Mark all enemies in a line. The next hit on each within **4 s** deals its damage **2x**. | **AoE**, 14 m line | 2.6x with the doubled hit | 2x | 12 |
| Icicle Execution | Icicles grow over the enemies for **10 s**. A slam, landing or heavy attack drops them. The longer they grow, the more damage. | **Multi-target**, up to 4 enemies within 10 m | 3.4x fully grown, to each | 3x | 26 |
| **Black Ice Wall** | Raise a **2 m** wide wall that blocks 1 attack or arrow. Cut it to send shards forward. | **AoE**, 8 m forward | 1.4x from the shards | 4.2x | 16 |
| Frost Soul Palm | Freeze an enemy to the ground: **Root 2 s**. Or freeze it to another enemy: **Tether 2 s**. | **Single target**, 2.6 m range | 1.4x | 6.6x | 20 |
| T: Three Steps Under the Moon | Walk 3 steps over **16 m**. Everyone you pass is cut, and all **Frost** shatters. | **AoE**, 16 m path | 19x | 15x |  |
| T: **Ice Dragon Breaks the Lake** | An ice dragon bursts through the target. Adds **Frost** to all enemies around it. | **Single target**, 1 enemy, Frost within 12 m | 20x | 15x |  |
| Footwork: Snow Without Footprints | Dodge without a direction to slide **1.5 m** out of the attack. You count as standing still, and the attacker gets **1 stack** of **Frost**. | | | | |
| Inner art: Nine Winters Art | **33%** of the qi you gain above your maximum is stored, up to the cost of 1 skill. It is used when you lack qi. | | | | |
| Mastery: Black Ice Domain | Stand still for **3 s** to freeze the ground within **15 m** for **10 s**. You see attacks **0.5 s** early, and a **Counter Cut** hits everyone on the ice. | | | | |

### Thousand Threads Sect 千絲門

Puppet masters of the Yan family, hated by orthodox and demonic sects alike. They fight through a wooden double on invisible threads. In a duel with them, you never know which body holds the master.

*Teacher: Ghost Hand Yan and a silent partner. One of the two is a puppet. The river stage of Lantern Town at night.*

> Stand still to drop your puppet behind the enemy. It repeats your last cuts and applies **Taunt**. It returns to you when you move.

**The price:** Your own cuts deal **50% damage**. 3 hits or 1 heavy attack break the puppet. Land 5 cuts to repair it.

| | | Hits | Damage | Balance damage | Qi |
|---|---|---|---|---|---|
| **Shadow Swap** | **Blink up to 10 m** to trade places with your puppet. Both of you cut the enemy between you. **Invincible** during the **Blink**. | **Single target**, 10 m range | 1.8x | 2.4x | 12 |
| **Flying Corpse Throw** | Throw the puppet through all enemies. It stays behind the last one for **1 s**. | **AoE**, 9 m line | 2.1x | 2.8x | 16 |
| Dead Man's Embrace | The puppet grabs an enemy. **Root 3 s**, heavy enemies **1.5 s**. Bosses: **Interrupt 1** light attack, never twice in a row. | **Single target**, 9 m range | 1.8x | 4.4x | 20 |
| **Thousand Blade Sleeves** | **Hold** to make the puppet spin with blades. You can walk during the spin. | **AoE**, 4 m radius | 2.2x | 4.4x | 24 |
| Scattered Limbs | The puppet splits into 3 pieces that fly out and come back after **1.5 s**. | **AoE**, 6 m radius | 3.6x out and back | 4.6x | 28 |
| Living Puppet Art | Control an enemy who has to **Kneel** for **6 s**. It repeats your cuts against other enemies. Bosses hit themselves until they get up. | **Single target**, 9 m range | 4.1x over 6 s | 0x | 22 |
| T: Hands of the Puppet God | 2 giant hands grab an enemy, control it for 3 steps and drop it. | **Single target**, 1 enemy | 18x | 15x |  |
| T: **Hundred Ghosts Parade** | 12 puppets drop among the enemies. For **6 s** they **Taunt** and repeat every cut, then attack together. | **AoE**, all enemies nearby | 21x over 6 s | 13x |  |
| Footwork: Ghost Without Breath | Dodging sideways or back does not count as moving. The enemy keeps attacking the puppet. | | | | |
| Inner art: Corpse Stillness Art | Stand still for **1 s** and each archer aiming at you skips 1 shot. Once per archer in each fight. | | | | |
| Mastery: Substitute Death | Once between rests, a hit that would kill you destroys a puppet instead. You **Blink** to where your puppet stood. | | | | |
