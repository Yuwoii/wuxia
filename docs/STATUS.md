# Status

Names, texts and everything Chinese: `docs/LORE.md`, with the data in `src/lore/`.

Milestones 1 to 3 are playable from a new game to the end of the boss. Milestone 4 (feel) needs phish's
hands on a real device: frame rate and combat feel cannot be judged on the cloud machine.

**Since 2026-12-23 the game is being rebuilt in Unreal Engine 5.9 for PC (phish).** This browser version is on hold since 2026-12-24 (phish): no features, fixes, text changes or new playable builds. The published build stays online as it is. Merge only what the Unreal version needs, and only if `dist/index.html` is the same after `npm run build`. The rules are handed over in [HANDOVER.md](HANDOVER.md), with numbers in `docs/data` (`npm run export`) and recorded runs in `docs/runs` (`npx tsx tools/handover.ts`).

## Works
- The valley: four realms, three shrines and tribulations, gated terrain, saves in the browser.
- Bandit, archer, wolf, guardian, wraith, shade, and the Pale Abbot in three phases.
- Ink look, animated figures, music and sound, keyboard and mouse, touch, gamepad.

- The second region, Lantern Gorge, exists as land, town, bridges, light and people. The ferry in the village goes there
  once the abbot has fallen. It has five beacons, three shrines, two realms, three enemies and a boss.
  Open it with `game.load({ realm: 3, region: 'farbank' })` on the test page.

- The third region, the Inkstone, opens by an ice boat at the gorge landing (`Region.onward`) once the last lamplighter has
  fallen. Two realms, five kinds of enemies and a boss. Open it with
  `game.load({ realm: 5, region: 'inkstone', bossDown: true })`.

## The ladder
- 20 tiers of 10 levels of 3 grades, apart from the eight realms. Design, numbers and next steps: `docs/CULTIVATION.md`.
- `Player.rank` is 0 to 599. Every enemy has a rank too, and damage both ways follows the difference. Equals fight as the tables in
  `tuning.ts` say, so balance a foe at equal rank. Might never touches speed, jumps or anything else that a gate depends on.
- `World.realm` is the realm with the vessels added. Use it, not `REALMS[...]`, for health and qi.
- `npx tsx tools/pacing.ts steady` says how fast the ladder is climbed.
- The storm at each gate comes from `src/sim/trials.ts`, and the rules a repainting can change from `src/sim/twists.ts`. `World.rule` is the one in force.
- What each tier brings, and what is built of it: `docs/CLIMB.md`. The first choices of three are in `src/sim/ways.ts`; `World.follows(id)` asks for one.
- `npx tsx tools/builds.ts` compares ways and plays two abuse bots that must not win. Run it after any change to guard, balance or combos.
- `INSIGHT` in `tuning.ts` holds the prices. Measure before raising one: a boss that pays well turns the whole climb into one fight.

## Fate
Birth, karma, ways, the four houses, storms and the heart demon. The design and its limits are in `FATE.md`.
- `src/sim/fate.ts` holds one `Fate` for each player, handed its player. It hears the events of each tick, so most of it touches no other file.
  `src/sim/bouts.ts` is the ring for trials, rivals and the demon, `src/sim/sects.ts` the houses, `src/lore/fate.ts` every word.
- Its gifts go through `World.gifts`. Whoever has not been born, joined or decided anything plays as before, and `fate.asks` must be true
  before questions come up by themselves. The game sets it, bots and `?test` do not.
- `npx tsx tools/fates.ts 24 all` measures builds against plain. `npx tsx tools/fateshots.ts` takes pictures while `npx vite preview` runs.

## Things to read
- `src/lore/stones.ts` places 26 inscriptions, `src/lore/signs.ts` says what hangs on each house (same order as the region's buildings), and
  `src/view/signs.ts` draws both from one texture per region. `World.read` holds what was read, and the save keeps it.
- `src/scroll.ts` draws the reading card and the journal in the pause menu.
- The brush font is cut to the characters in use. After adding one, run `python3 tools/font.py`, as a test will ask.

## The fine picture
- Computers get it, phones and `?low` do not. `src/view/meadow.ts` is the grass, which the card places round the player,
  `mirror.ts` the reflection in water at height 0, and `air.ts` the drifting mist, sun shafts and glow. `ink.ts` puts them together.
- `Mood.air` tunes mist, shafts and glow for each region. `bare: true` on a material keeps brush lines off thin things.
- When frames run late, `adapt` in `main.ts` lowers the resolution first. `effort()` then thins the grass and drops the reflection.
- On an RTX 4060 at 1080p a frame takes 3 to 5 ms, and 60 fps allows 16.7.
- The words on the gates are in `GATES` in `src/lore/names.ts`.
- `src/view/scroll.ts` paints the far ranges and the hanging scrolls on a canvas when the page opens. `weather.ts` has rain, snow,
  leaves and sky lanterns, all moved by the card. `stages.ts` has what surrounds each boss; it is looks only and stays outside
  the ring or flat on its floor. New see-through things must be in the scene before `keepMask` runs.
- `parts: true` on a material opens it where it would hide the player from the camera.
- `src/view/craft.ts` has the lattices, doors, roof ornaments, lions, incense burners and the stone beacon, `trees.ts` the plum,
  maple, ginkgo and persimmon. Both take a `fine` flag and make lighter shapes for phones. None of it is solid.
- Anything see-through that is laid over grass must not write alpha, or blades get black roots. `keepMask` in `ink.ts` sees to it.

## Regions
- `src/sim/level.ts` defines what a region is and holds the valley. `src/sim/farbank.ts` holds the gorge, `src/sim/inkstone.ts` the Inkstone.
- `World.land` has the ground, the solids and the bamboo of the current region. `World.travel(id)` changes it.
  `main.ts` answers the `travel` event with a new `Stage`.
- Every realm opens by rank alone (`RANKING.realm`, `World.ripe`), so fighting is always enough. Essence only lends a glow (`GLOW`) that makes insight come faster for a while.
- Movement: swift step (`SWIFT`: Shift held, a way tapped twice, the stick past its ring) and the bamboo sling (`src/sim/bamboo.ts`, view in `src/view/bows.ts`).
- `src/sim/vault.ts`: a rider who nears a gulf gets a moment to leap (`player.leapFor`), and one press is thrown so that it lands. A miss goes back above the edge. `Region.run` places the banners (`src/view/banners.ts`); `pace` in `src/main.ts` slows the clock.
- `src/sim/mercy.ts`: weak foes kneel or flee, and so does the last of a band (`lastOfBand`); spared, cut down or left waiting, they teach the same. `World.onWaited` may decide what follows the wait. `settings.ease` gives more time to deflect and is on by default on touch screens.
- Echo Step: `World.echoTarget` finds the lamp near the line of sight, `ECHO` has its numbers. Open Hand: `World.paint`
  lays a bridge and leans it towards a rock near the line of sight, `PAINT` has its numbers.
- The Bell Beacon needs Echo Step and the Tower Beacon needs Open Hand. A small `Beacon.r` over the terraces and
  `Region.ceiling` keep flight from passing over both. The tests check it, so rerun them after moving any rock or beacon.
- `src/view/mood.ts` holds each region's light and colours, `src/view/gorge.ts` what only the gorge has, and
  `src/view/winter.ts` what only the Inkstone has. `snow: true` on a material whitens whatever faces up.
- A boss fight is `Region.arena` plus its kind in `ENEMIES`. `World.fallen` holds the regions whose boss is beaten.
- Regression check for the valley: `npm run playtest 1 steady` must still say about 7.1m, 41 kills, 0 deaths,
  unless rules or balance were changed on purpose.

## Next
0. The second pass on combat and movement is done: `arts.ts`, `wall.ts`, and hidden masters in `duels.ts`, whose manuals (`MANUAL` in `tuning.ts`)
   change the moves. `npx tsx tools/duel.ts` lets bots of three skills fight each of them.
1. Fix what the first real playtest turns up. Balance waits for that too: 12 of 12 bot runs finish, in 7 to 12
   minutes, which a person will not match.
2. The gorge has its ferry, its beacons and the sky they paint. Its realms, enemies and boss are in. Their numbers are first guesses, checked
   only by bots.
3. More to find in the valley: side paths and an optional duel.

## Checking a change
- `npm test` covers the rules, including a bot that must finish the game.
- `npm run controls` drives the built game with real touch, key and mouse events.
- `npm run playtest 3 steady` reports times and deaths. Use `novice`, `steady` or `master`, and `-v` for a trace.
- `npx tsx tools/gorge.ts 3 steady` plays the gorge from the landing to its boss. Steady and master bots win at the first
  try in about 7 minutes, novices in 1 to 4 tries.
- `npx tsx tools/gorge.ts 3 steady ink` plays the Inkstone. Steady and master bots take about 6 minutes, novices 3 to 6 tries at the boss.
- `npx tsx tools/tour.ts spots [low]` photographs sixteen places in the valley, and `gorge` thirteen in the gorge, `inkstone` nine in the Inkstone, and says what each costs to draw.
- `npx tsx tools/card.ts time|spots [low] [region] [place...]` does the same on a real graphics card in the installed Chrome, and
  says how many milliseconds a frame takes at 1080p. Time it with nothing else running. `npx tsx tools/reel.ts <region> <realm> <x> <z>`
  films a bot and lays the frames on one sheet.
- `dist/index.html?test` exposes `window.game` with `load`, `play`, `skip` and `frame`. `tools/shots.ts` opens it in
  Chromium. Add `&low` for the phone settings.
