# Handover: how the game behaves

For the rebuild in Unreal Engine 5.9 (phish, 2026-12-23). This page says **what happens and in which order**. The numbers are in [`docs/data`](data/README.md);
a name like `GUARD.deflect` is found in `docs/data/rules.json` under `tuning`. Numbers that are written out here stand only in the code. The source is `src/sim`, which knows nothing of drawing.

- [Part 1](#part-1-what-the-proof-needs) is enough for the proof: the hero's movement, the five forms, deflect, dodge, and one bandit.
- [Part 2](#part-2-the-rest-in-the-order-to-build-it) lists the rest and where to read it.
- [Checks](#checks) says how to know that both play the same.

## Three things that carry the feel

Get these right before anything else. Everything a player praised hangs on them.

1. **Buttons are remembered.** A press just before it is possible still counts (table below). Without this the forms do not chain.
2. **The world holds its breath when steel meets.** A hit freezes everything, hero included, for a few hundredths of a second.
3. **Cuts carry the hero.** Each form turns to the foe and drives forward. Reach comes from the lunge, not from the blade.

Let the rules move the body, not root motion: a clip is fitted to the time of the form, never the form to the clip.

## Who moves the body

The rules say how fast and which way. **Unreal's own character movement carries the body**: it knows floors, steps, slopes and walls, and will be needed for playing with friends. That fits the recorded runs as long as:

- The velocity along the ground is the one from the tables below. Unreal's own acceleration, friction and braking would give a different start, stop and lunge, so replace them, for example by overriding `CalcVelocity` in a movement component of our own.
- Gravity, jump speeds and the longest fall are ours too, as is the time after a ledge in which a jump still counts.
- Clocks of the fight (remembered buttons, forms, guard, blows, freezes) run in the fixed steps of the next section. `damp` gives the same velocity at any frame rate, so the movement itself may follow the frame.
- During a freeze the body stands still and keeps its velocity.

Places then differ by a little, which the checks allow for. The flash and the Last Stroke set the place directly. This is a plan and has not been tried in Unreal; if a run cannot be met this way, correct this page.

## Units and axes

The browser game has y up, metres and radians. Yaw 0 looks along +z and grows towards +x. Into Unreal: `X = z × 100`, `Y = x × 100`, `Z = y × 100`, yaw in degrees = yaw × 57.29578. Nothing has to be mirrored.

The rules run in **fixed steps of 1/60 s**, whatever the frame rate, and the picture is drawn between the last two steps. Do the same in Unreal (gather the frame's time and run whole steps), or the runs below cannot be compared.

`damp(a, b, rate)` below means `a + (b - a) × (1 - e^(-rate × dt))`, and for angles the same along the shorter turn.

# Part 1: what the proof needs

## One step of the world

In this order:

1. Store the buttons that went down this step in the hero's memory.
2. If the world is frozen: take 1/60 s off the freeze, keep every other press for later, and **stop here**. No clock runs, not even the hero's.
3. Step the hero, always at full speed.
4. Step every foe within 85 m at `dt × pace`. Pace is 1, `SHADOW.pace` in slow time, and `FINISH.pace` during a Last Stroke. Foes drop out 2.5 s after death.
5. Step the strikes (blows on their way), then the shots, both at the slowed pace. The hero's own shots fly at full speed.

| Button | Remembered for |
|---|---|
| Jump | `JUMP.buffer` |
| Strike | 0.22 s |
| Dodge | 0.18 s |
| Guard, and all others | only that step, or until a freeze ends |

A press is used up when it starts something.

## Movement

The way pushed is a vector in the world, 0 to 1 long, already turned by the camera. Speeds are in `realms.csv`; realm 1 there is the start.

| | Wanted speed | `damp` rate of velocity | Rate of turning |
|---|---|---|---|
| Walk, run on the ground | way × Walk or Run | 12 | 14 |
| In the air | the same | 3.2 | 6 |
| Behind the guard | way × 2 | 12 | 10, to the nearest foe |
| In a cut | the lunge, see below | 18 | none |
| In a dodge | see below | 40 | none |
| Hurt | 0 | 5 | none |

Velocity along the ground is damped first, then gravity is applied, then the body moves.

**Swift step.** While it is asked for, with a push over 0.5 on the ground, `swift` rises from 0 to 1 in `SWIFT.gather` seconds, and otherwise falls in `SWIFT.lose`. It neither rises nor falls in the air, so a leap keeps it.
Outside plain movement it falls. Run speed × (1 + `SWIFT.more` × swift). From `SWIFT.ready` on, Strike opens with form 3 instead of form 1. It is asked for by holding Shift, tapping a way twice within 0.3 s, holding dodge on a gamepad, or pushing a touch stick past its ring for 0.25 s.

**Jump.** From the ground, or up to `JUMP.coyote` after leaving it: upward speed `JUMP.mortal` in realm 1, `JUMP.leap` from realm 2 on. From realm 2 on also once in the air with `JUMP.second`.
Gravity is `GRAVITY`, × 1.35 while rising with the button up, and falling stops at 38 m/s. A cut that has landed, and a guard, can be left by a jump.

**Ground.** Feet that stood on the ground stay on it down to 0.45 m below. Ground steeper than 1.25 (rise over run) cannot be walked up. In the air, a ledge up to 1.6 m above the feet is caught and climbed when running into it.
The hero is 1.7 m high with a radius of `PLAYER_RADIUS`, and is pushed out of foes, except while dodging.

## The five forms

`COMBO` has one row for each form: `time` in all, `hit` when it lands, `lunge` speed, `from` when the lunge starts (0 if missing), `range`, `arc`, `damage`, `poise`.

1. **Start**, when Strike is remembered and the hero is moving or on guard. The hero **turns at once** to the best foe within 5.5 m, or to the way pushed. Best is the smallest `distance to its skin + 2.2 × angle off the way pushed`, over foes at most 4 m higher or lower.
2. **Drive**: from `from` until `hit + 0.05 s` the wanted speed is `lunge` straight ahead, afterwards 0.
3. **Land**, once, at `hit`: everyone is struck whose skin is within `range` and who is within `arc / 2` of straight ahead (closer than 0.9 m, any angle), with feet at most 2.6 m above the hero's and a head at most 0.8 m below them.
   Each one struck gives 4 qi.
4. **Go on**: after `hit`, past 0.62 × `time`, a remembered Strike starts the next form, towards the way pushed or else straight on. After the fifth it starts again only from plain movement.
5. **Leave early**: before `hit` a cut can be left only by raising the guard. After it also by dodge, jump or technique.

Strike more than 1.6 m above the ground is a falling blow instead (`PLUNGE`).

**What a hit does**, in this order:

1. Damage = form × Power of the realm × edge of the ranks × random 0.92 to 1.08, × 1.35 on a kneeling foe, rounded, at least 1. (Edge is 1 between equals. Leave it out of the proof.)
2. The foe notices the hero, and its lost balance grows by `poise`, unless it already kneels.
3. **Freeze**: 0.035 s, for forms 3 to 5 0.075 s, for a kill 0.09 s. The longest one asked for counts; they do not add up.
4. No health left: dead. Otherwise, if lost balance has reached the foe's `Poise`, it **kneels**: its attack and its blow on the way are gone, lost balance goes back to 0, and it stays down for `KneelsFor`.

There is no knock back and no flinch from a plain hit. A foe that winds up goes on winding up.

## Guard and deflect

- Guard goes up from plain movement or **out of any cut, even before it lands**, and turns to the nearest foe within 12 m. It stays up for at least 0.12 s.
- It guards against what comes from within 1.5 rad (86°) of straight ahead.
- **Deflect**: the guard is younger than `GUARD.deflect` when the blow lands (+ `GUARD.ease` with the setting for easier deflecting, which is on for touch screens). The guard must have been down for `GUARD.rest` before, so tapping does nothing: too early, it only blocks. A deflect counts as such a rest.
- A deflect costs nothing. It gives 12 qi, 0.12 s in which nothing hurts, a freeze of 0.09 s, and takes 55 balance from whoever struck. That brings a bandit or an archer to its knees at once.
- **Block**, later than that: costs `GUARD.qiPerDamage` qi for each point, and `GUARD.leak` of the damage comes through, with a push back of 4 m/s. Without the qi, or against a `Heavy` blow, it hurts in full. Heavy blows can be deflected.
- **The forms go on.** Out of a cut, the guard keeps the sword still for `GUARD.weave`. For `GUARD.carry` after a deflect, Strike goes on with the form that would have come next, so a fifth form can follow a deflect.

A deflected arrow flies back 1.3 × as fast and hurts 1.4 × as much.

## Dodge and Ink Shadow

- From plain movement, from guard, or out of a cut that has landed. It goes the way pushed, or straight ahead.
- With `k = 1 - t / DODGE.time`, the wanted speed is `DODGE.speed × (0.35 + 0.65 × k)`. It takes `DODGE.time`, and the next one waits `DODGE.cooldown`.
- Nothing hurts for the first `DODGE.safe` seconds. The hero passes through foes.
- **Ink Shadow**: a blow lands within `SHADOW.window` of the start of a dodge, on the hero or on the place where the dodge began. Everyone else slows to `SHADOW.pace` for `SHADOW.slow` seconds, the hero does not. `SHADOW.qi` qi. Not again for `SHADOW.wait`.
- For `SHADOW.open` seconds the next Strike, even during the dodge, **flashes** to whoever struck, if within `FLASH.reach` with a free way: through it and out 1.3 m behind in `FLASH.travel` seconds, landing at `FLASH.hit`, in all `FLASH.time`.

## Last Stroke

Strike within `FINISH.reach` of a kneeling foe, at most 1.7 rad off the way pushed. Common foes only every `FINISH.wait` seconds, those that kneel longer than 0.9 s always. The world slows to `FINISH.pace`, the hero draws until `from`,
passes through by `hit`, and the blow falls then. In all `time`. Nothing hurts meanwhile. A foe that lives stands up. This is the moment for the camera.

## Being hurt

Health goes down, freeze 0.05 s, thrown back at 5 m/s (9 from a heavy blow), 0.32 s without control, 0.55 s in which nothing else hurts. After death 2.6 s until the last shrine.

## The bandit

Its rows are `bandit` in `foes.csv` and `bandit_*` in `attacks.csv`. All common foes think like this:

| State | What it does | Goes on to |
|---|---|---|
| idle | Walks home at 0.45 speed | chase, when the hero is within `Sight` (× 0.75 unless running) and at most 4.5 m higher or lower. The first attack waits at least 0.5 s. Others within 11 m hear it |
| chase | Turns to the hero (rate 7). Further than `Keep` + 1.2 m: walks up, at half speed when close and still resting. Nearer: circles at 0.45 speed, changing sides at random about every 3 s, and backs off under 0.75 × `Keep` | windup, when its rest is over, an attack fits the distance (`Min` to `Max`, by `Weight`), and **fewer than two others are winding up** a close blow |
| windup | Stands. Until 0.65 of `Windup` it and its blow turn with the hero (rate 7), then the direction is fixed | recover, when the blow lands |
| recover | With `Dash`, drives ahead at that speed over 0.75 × `Size` | chase after `Recover`, or at once the attack named in `Next`. Then rests for a random time from `RestLeast` to `RestMost` |
| kneel | Nothing, for `KneelsFor` | chase, with 0.5 s of rest |

- Velocity follows with rate 8, during a dash with 60. Lost balance comes back at 9 % of `Poise` a second.
- It gives up more than 42 m from home, or when the hero is out of reach for 4 s.
- **A blow is a shape on the ground** that appears when the windup starts and hurts only in the one step when its time is over. It is not the blade. `arc`: radius `Size`, angle `Spread` + 0.2 rad. `line`: `Size` long, `Spread` wide. `circle`: radius `Size`. The hero counts with 0.35 m around, and from 3 m below to 2.4 m above.
- The shape is drawn as wet ink while it grows. Whatever the art becomes, **the player must see where and when**: the last third of a windup never turns.
- Damage = `Damage` × edge of the ranks. There is nothing random in it.

## Camera

`src/view/camera.ts`. It stands 5.4 m behind a point 1.55 m above the feet, 0.9 m further when locked on, with a view of 58° from top to bottom. Follows with rate 22 along the ground and 12 up and down. Lock: turns to the foe at rate 5.5, looking down 0.2 rad, and lets go beyond 34 m.
A wall pulls it in with rate 26 and lets it out with 4. Running opens the view by 5°, the swift step by 14°; slow time narrows it by 7°.

# Checks

`docs/runs` holds 16 runs that `npx tsx tools/handover.ts` recorded from the browser game, on an empty flat floor with the hero at 0, 0. `runs.json` lists for each what it shows and **every change of the buttons by step** (a line holds until the next one; `mz: 1` is a full push ahead).
Each `.csv` has one line for each step: state, place, velocity, health, the foe, and what happened. In these files realms and forms count from 0, so `swing:4` is the fifth form and realm 1 is the second. Feed the same buttons to the rebuild and compare.

| Must be equal | May differ by |
|---|---|
| Order of what happens, states, number of hits | nothing |
| When it happens, without a foe | 1 step |
| Place, without a foe | 5 cm |
| Damage | the random 0.92 to 1.08 |
| Runs with a foe | its choices are random. Compare each windup, blow and answer, not the whole run. To compare whole runs, copy `makeRng` from `src/sim/math.ts` and draw in the same order |

The quickest ones to hold in the head:

| Run | What must come out |
|---|---|
| `jump-tapped`, `jump-held` | 0.98 m and 1.34 m high |
| `leap-twice` | 6.54 m high (realm 2) |
| `dodge` | about 4.3 m in 0.43 s; the press at 0.5 s does nothing |
| `one-form` | 0.9 m ahead |
| `five-forms` | the forms start 0, 0.27, 0.53, 0.95 and 1.35 s after the first one |
| `runs.json` → `guardTicksBeforeBlow` | guard up 1 to 13 steps before a slash deflects, 14 and more only blocks |
| `deflect` | every deflect brings the bandit to its knees |

Then let someone play both. The numbers can agree while the picture or the sound comes late: from button to first visible change should take no more than about three frames.

# Part 2: the rest, in the order to build it

| Next | Read | The rule that is easily missed |
|---|---|---|
| Techniques, falling blow, herbs | `castTechnique`, `plunge`, `heal` in `player.ts` | Qi comes mostly from hitting, 1.6 a second by itself |
| Rising Dragon, air cuts, stepping on heads, great art | `arts.ts` | Strike held through a cut lifts; only foes under `RISE.most` poise leave the ground |
| Wall runs | `wall.ts` | 3 between two landings, and one jump always stays |
| Bamboo sling | `bamboo.ts` | Holding longer throws further; holding jump in the air catches the next stem |
| Archer, wolf, guardian | `enemies.ts` | Shots do not count towards the two who may strike at once |
| Ranks, insight, vessels, ways, gear | `docs/data`, `cultivation.ts`, `meridians.ts`, `ways.ts`, `gear.ts` | Strength is the difference of ranks, never a bigger number on a weapon |
| Storms | `trials.ts`, `stepTribulation` in `world.ts` | Lightning can be deflected too |
| Bosses | `stepBoss` in `world.ts`, `begin` in `enemies.ts` | Phases at `BOSS_PHASES`; each speeds up windups and rests, and the arena shrinks |
| Hidden masters | `duels.ts` | They hold their ground, and nobody dies in a duel |
| Mercy | `mercy.ts` | Whoever is a tier below kneels or runs; so does the last of a band. Sparing teaches as much as killing |
| Water, flight, lamps, ink bridges, sword riding, the leap over a gulf | `player.ts`, `world.ts`, `vault.ts` | Each belongs to a realm, and each region is built round one or two |
| Ending | `ending.ts`, `LORE.md` | |

The bots (`bot.ts` and its relatives) are worth taking along early. They found most balance faults here: play a whole region with a novice, a steady and a master hand after every change.

**Not to carry over:** the shape of the land (`terrain.ts`, `regions.ts`), which was made for a small web page, and everything in `src/view`.

**Lessons from phish's first plays:** sprinting was missed at once. A leap that needed a second press nobody was told about stopped the game dead. So: say which button, at the moment it matters, and never let a miss cost a long way back.
