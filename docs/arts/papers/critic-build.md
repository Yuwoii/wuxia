# Critic: can this be built?

Read as the engineer and animator who must make it. Counts are estimates from the style files, not measurements. Nothing was tried in 5.9, and no pack was seen moving. `decisions.md` wins over the styles throughout.

**Verdict.** The twelve rules are good and mostly cheap in code. The bodies are the problem. The JSON files count 150 hero clips; with cuts 4 and 5, footwork, special poses and hands the true sum is **about 290**.
The six promised styles alone need about 145. Build one style small, on a shared runtime, and let phish judge it before a second hand is bought.

## 1. What each style costs

**Hands** (idle, walk, guard, block, deflect, cuts 1 to 3, lift, falling blow, Last Stroke). Only spear and zither counted theirs.

| Hand | New clips | Used by | Start from |
|---|---|---|---|
| sword | 0, the proof makes it | yong, wudang, frost, thunder | Kwang (free) as stand-in, then Wudang Sword AnimSet, $69.99 |
| blade | 8, walking borrowed from the sword | fire, blood | Dao Sword Combat, $59.99. It has no walking or dodging |
| empty | 16 | drunken, iron | Female Kung Fu Style, $13.99 |
| hidden | 14 | tang, puppet | Nothing on sale (Throwing Items is gone). By hand |
| long | 25 | spear alone | Long Staff, $13.99, or Spear And Halberd, $49.99 |
| strings | 20 | zither alone | Nothing. The lute pack (11 clips) is playing, not fighting |

**Foes, once for all styles.** No list of skeletons exists; from `foes.csv` I read five: human, heavy (guardian, snuffer, seal bearer), wolf, moth, blob. Human needs *stumbles past, blow broken off, thrown and lands, gets up, held* (5).
Heavy and wolf need *overreaches, broken off, held* (3 each). Moth and blob are pushed and squashed by code. **11 clips serve almost everything**; the table lists only what comes on top.

**Styles.** "Own" = skills + finishers + cuts 4 and 5, footwork, special poses. The hand is not included.

| Style | Own hero clips | Shared or bought | Extra foe clips | Size |
|---|---|---|---|---|
| yong | 7+3+1 = 11 (cuts 4, 5 in the proof) | Sword pack for Rein In, Wild Script | 0 | M |
| wudang | 9+2+5 = 16 | Sword pack for cut 4, Silk, slow walk. Release and Needle can share one palm | 0 | L; small build M |
| drunken | 12+4+14 = 30 | Reallusion Martial Arts Vol. 1 (56 clips, only partly drunken; price not seen) | 2 human: drinks, fetches his weapon | XL |
| fire | 9+4+4 = 17 | Dao pack for cuts and clash | 1 human: hops | L |
| tang | 8+4+5 = 17 | Flick shared with puppet | 0 | L |
| blood | 9+4+2 = 15 | Dao pack for cuts, Feed the Edge | 0 | L |
| iron | 10+2+5 = 17 | Kung Fu pack for cuts, guard | 3: weapon flies back (human, heavy, wolf) | L |
| spear | 12+4+4 = 20 | Staff pack for Level, Circle, Broom, cuts | 2 human: halted at the point, limp load | XL |
| zither | 8+3+3 = 14 | Nothing | 0 | XL (hand) |
| frost | 8+5+6 = 19 | Sword pack in part; the living idle is ours | 0: a stopped pose is the effect | L |
| thunder | 9+5+2 = 16 | Sword pack for cuts | 0 | M |
| puppet | 7+2+3 = 12, **and 6 for the wooden body** | Hidden hand of tang | 2 human: dances, bows | XL |

| Style | Props | Effects | Sounds (the ones that carry the rule) | Systems beyond section 2 |
|---|---|---|---|---|
| yong | none | Ink edge, ring, swords, ribbon | The comma: a held breath | Copy, kept trails |
| wudang | none | Pale rings, bowing grass | Cloth and breath in the frame of the deflect | Force; bodies that hit bodies |
| drunken | Gourd, cup, shoe, paper donkey | Wet line of wine, eight outlines | Gourd *clink* | Lying state with four exits |
| fire | Ladle, pot | Blade heat, ground fire, tree, dome | The clash | Heat; fire that slides |
| tang | Needles, ball, 2 crossbows, drawer wall | Veins in three colours, cloud, garden | Needle into a raised arm | Venom, brews |
| blood | Tally, drum | Red lines, colour drained | Three drum beats | The ledger, for every wound |
| iron | One great bell | Bronze light in four bands | Five notes and a true silence | Bands; late release |
| spear | Spear | Line on the grass, disc of points | Shaft on steel | Foes who respect the line; carrying |
| zither | Zither, chime stone | Rings, at most six | Every pluck and meeting | Meeting of two rings |
| frost | Panes, icicles | Whitening, dark glassy floor | Snow, silence | Stillness; foes who slide |
| thunder | Paper, block, scabbard | Bolts, seals, stars | Block, thunder | Owner of a bolt; bolts that hurt you |
| puppet | Puppet in 6 pieces, hands of ink | Strings | Wood knocks | A second body, turned foes |

S: data only. M: up to 16 clips, no new hand. L: a new system and 15 to 19 clips, or a shared hand. XL: a hand or body nobody shares, or 30 clips.

## 2. One runtime for 72 skills

Seven primitives in plain C++, stepped at 1/60 s, numbers in data. No Gameplay Ability System yet, as `PLAN.md` says.

| | Primitive | Holds |
|---|---|---|
| **S** | Shape | Arc, line or circle, from *a place, a direction and an owner*; hits now or after a delay |
| **P** | Place | A thing in the world with a life and a trigger (time, touched, entered, left, foe strikes, hit by me). It may travel: crescent, shoe, ring, rat |
| **M** | Mark | A thing on a body, foe or hero, with a count, clock and trigger |
| **H** | Hero move | A path with a speed curve, safe time, and what it passes through |
| **D** | Foe move | Push, pull, throw, hold (`Displace`, `Seize`). A thrown body may carry an S |
| **B** | Blow | Someone's attack is called, turned, delayed or broken (`Provoke`, `Aim`, `Interrupt`) |
| **C** | Copy | Runs a stored S, P or D again: later, from elsewhere, weaker |

All carry the same **payload**: damage, balance, state, push, call, effect, sound. *Tap, hold, again, direction* are ways of pressing, written once.
Stances use four hooks: **a blow arrives** (before health is touched), **I act**, **a foe acts**, **time passes**; plus one meter. Force, heat, bands, ledger and stillness are each one meter with two hooks.

| Style | Skills |
|---|---|
| yong | Crescent P · Ripple S D · Rain S · Dot S B · Rein H S · Trace C |
| wudang | Release S D · Sticking M B · Silk S M D · **Cloud Hands** P D · Empty Door B · Needle M |
| drunken | Jade S D · Cup M B · Shoe P · Drum S B · **Seat** D S · **Borrowed Sword** S |
| iron | Assembly B · Log H D S · **Under the Arm** D S · Thousand Pounds P D · Heng and Ha S D B · Bell M D |
| fire | Flower S P · **Powder Trail** P · Bellows S D, moves P · Pot P · Arrow H S · Rat P |
| blood | Call It In H S · Open Gate B · Vermilion S · **Another's Name** M · Feed S · **Days of Grace** S |
| tang | Plum S · Dust P · Tomb P · Dip M on the hero · Shadow M · Bow S D |
| puppet | Change H S · Guest P S · Friends D · Sleeves P · **Pieces** P S · Borrowed Arm B |
| frost | Breath H S · Thin Ice P D · Scored M · Eaves M · Pane P · Stuck D |
| thunder | Writ P · Paper M · Pace of Yu H P · Statute S, fires P · **Palm** S · Pool P |
| spear | Level S · Circle S B · Horse H S B · **Load** D S · Punt H S · Broom S D |
| zither | Low P · Torn Silk S · Hush, stops P · Stone P · Geese H, rides P · Slide D, bends P |

62 fit. The ten in bold need code of their own:

| Skill | Do this |
|---|---|
| Cloud Hands | Missiles only at first; foes are pulled by D when you let go |
| Seat | Foe goes into his kneel, hero sits at a fixed offset. No touching hands |
| Borrowed Sword | His weapon is hidden, a copy appears in yours; he stands broken off for two seconds. No fetching |
| Under the Arm | A one-second "blow arrives" hook, then hold. Drop Snap |
| Powder Trail | Twelve discs lit by timer from one end |
| Another's Name, Days of Grace | Fine, but only after the ledger; never alone |
| Palm Thunder | Always the plain line; stronger if a bolt of yours is due within a second. No catching |
| Pieces | Three pieces, each a P. No sixfold body |
| Shoulder the Load | **Cut the carrying.** Lift and throw at once. It keeps the pole and loses the ride |

## 3. The smallest Wudang

**Take Release, Empty Door, Needle in Cotton.** One invites, one plants, one gives back: the designer's "Host". All are taps with one clip, and use B, M, S and D. Sticking Blade needs a second way of aiming; Cloud Hands needs missiles; Silk is the fourth, if archers bore the player.
Bodies: soft deflect, cuts 4 and 5, Release, Door, Needle, Intent = **7 hero clips, and 5 for the human foe**. No turns, no menu, no teacher.

It starts only after step 3 of `PLAN.md` is passed. The proof has bandits only, so **give one training bandit a heavy overhead blow** (a row of data, 1.1 s), or half the rule cannot be tried.

| | Step | Passed when |
|---|---|---|
| 0 | `Answered` event, payload, calls on the bandit: Intent, Displace, Interrupt, Hit, Provoke | Tests without a window: guard up 1 to 13 steps before the blow answers, 14 blocks |
| 1 | **The stumble**, with stand-in clips | He ends about 2 m past you, back turned, never inside you or a wall; his balance is unchanged. phish, ten blows without a HUD, says each time whether it worked. *If not, fix sound and picture before going on* |
| 2 | Force, three rings, cuts 4 and 5 | Light 1, heavy 3, never above 3, a wound empties it. Cut 5 gives 24/24 plus 12/28 for each force. After a deflect the chain goes on |
| 3 | Release and flying bodies | 6 m on open ground; stops at a wall; one body strikes each other foe once; he gets up or kneels, never both |
| 4 | Empty Door | Never more than two winding up; blows at least 0.45 s apart; every windup has its full length. A thousand calls by bot |
| 5 | Needle in Cotton | Arrives after 4.0 s of fight time (freezes do not count), takes half the balance lost meanwhile, 40 at most; harmless if he is gone |
| 6 | Sword Intent, grey first, grass last | Alone in view: 220 and 152. A light blow begun inside it never lands. 60 pictures a second with six bandits |
| 7 | Judgement | Three bot hands, each against the proof's sword: within 1.25. phish plays five minutes and is asked one thing: *do you want to be attacked?* |

If step 7 says no, the frame is wrong, not the numbers. Stop there.

## 4. Order of the promised six

It nearly follows the doors, so the early game fills from the bottom.

| | Style | Reuses | New |
|---|---|---|---|
| 1 | wudang, small | Sword of the proof | S, M, D, B, stumble, thrown bodies |
| 2 | yong | Sword hand, S, D, Interrupt | Travelling P; Copy last. Its finisher proves many bodies on screen |
| 3 | fire | P from Crescent, `Answered` | First change of hand, and the closest to the sword; Burning, ground discs |
| 4 | drunken, 6 floor clips | Stumble becomes the trip, Provoke's code becomes the Cup, P becomes the Shoe | Empty hand, lying |
| 5 | tang | Fire's P for Dust and Tomb, Needle's M, the Cup for Wrong Man | Hidden hand, Venom |
| 6 | blood | Fire's blade, Wudang's Provoke, H | Ledger. Last, because it touches every wound and needs balanced foes |

Give each a small build (rule, two cuts, three skills, one finisher) before any gets its other half. Of the store, iron is cheapest next, then thunder.

## 5. Faults, heaviest first

| | Fault | Cheaper repair that keeps the idea |
|---|---|---|
| 1 | **The clip bill is half hidden:** 150 in the files, about 290 in truth | Fix a purse: 12 own clips for a small build, 20 for a full style. Beyond it, reuse |
| 2 | **Any skill from any hand.** 72 skills must start and end in six hands, with the wrong weapon held. Nobody priced it | The skill's weapon appears in ink, the held one fades; one neutral ready pose for each hand; blend in 0.1 s. Test with one sword skill in the blade hand |
| 3 | **144 turns.** By my reading about 22 need a clip (Stay Up There, Swing Him, Feather Bed) and more need code | A turn may change payload, count, shape or trigger. Nothing else. Ship small builds without turns |
| 4 | **Twelve masters who fight with their style** are twelve more bosses | Masters stand on the hero's skeleton with the hero's clips: three attacks and the visible half of the rule |
| 5 | **Wudang's deflect is worse than the plain one.** 55 balance kneels every bandit (Poise 22) today; here he only walks past | While he stumbles he is open: cuts count 1.35, as on a kneeling foe. Then test |
| 6 | **Drunken needs 30 clips and touching bodies** | Six floor clips, stool = kneel, toast = tilted head. Drop Seat from the first half |
| 7 | **Twelve dodges on top of Ink Shadow** and its three ways: 36 cases | Ink Shadow is judged first and is the same for all; footwork changes only path and pose |
| 8 | **Empty Door, Open Gate and Assembly Bell break the "two at once" rule** that keeps fights readable | One queue inside `Provoke`: two wind up, the rest wait. Only Assembly Bell may lift it, for light foes |
| 9 | **Foes must turn in mid-blow** (puppet, Cup, Borrowed Arm), but the last third never turns | Steer only before 0.65 of the windup. Later, the next blow is steered |
| 10 | **Tang's brews are a second state system** of three colours and three foe behaviours, and it is over the limit | Two colours, one brew (Dead Arm; on heavy foes it delays). Yellow later. Lower Venom |
| 11 | **The ledger, bands, force and Ink Blood all want to be first** when a blow arrives | Write one order now: safe, answered, bands, ledger, block, ink, health. Test every pair |
| 12 | **Trace the Red copies any skill,** also those that hold, ride or carry | A flag: it copies the S, P and D parts, never H, M or B |
| 13 | **Too many readable things on the ground:** fires, rings, seals, ice, foes' marks | Foes' marks always on top in one colour used by nothing else. Twelve places of yours at most; the oldest fades |
| 14 | **Zither and spear each need a hand nobody shares** | Zither last. Give the spear's staff clips to a common foe, or leave it in the store |
| 15 | **Puppet:** camera, second body, foes' eyes | Appears only for cut 5 and its skills; standing still sets a wooden decoy by `Aim`. Try that first |
| 16 | **Sword Intent is unclear against a boss:** may he strike through it? What does "look at" mean on a pad? | Hero safe for 4.6 s; light blows broken, heavy ones delayed to the end. Target = lock, else nearest to the middle of the view |
| 17 | **Bought clips move the root and have their own timing;** our rules move the body | Before buying, take three clips, lock the root, fit them to 0.42, 0.62 and 0.86 s, and film the feet. Ask for "NoAI" and licence terms too |
| 18 | **"Whole" moves are twelve extra finishers** (dome, garden, eight immortals) | Leave them out of small builds. Later each reuses an effect the style already has |
| 19 | **The style files disagree with the decisions:** door tiers, teachers, Sword Rain 104, frost full at six layers | Correct the files before exporting. A test compares them with one table |
| 20 | **"Intent" is three things:** the bar, a finisher and a foe call | In code the call is `BlowBegins`. On screens nothing changes |

**Do not cut:** the stumble, the hot blade and its clash, falling as a dodge, the late release of the bell, two rings meeting. Each is one hook, one sound and few clips. That is where the money is well spent.
