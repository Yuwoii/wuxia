# Status

Milestones 1 to 3 are playable from a new game to the end of the boss. Milestone 4 (feel) needs phish's
hands on a real device: frame rate and combat feel cannot be judged on the cloud machine.

## Works
- All four realms, three shrines and tribulations, gated terrain, saves in the browser.
- Bandit, archer, wolf, guardian, wraith, shade, and the Pale Abbot in three phases.
- Ink look, animated figures, music and sound, keyboard and mouse, touch, gamepad.

- The second region, Lantern Gorge, exists as land, town, bridges, light and people. Players cannot reach it yet.
  Open it with `game.load({ realm: 3, region: 'farbank' })` on the test page.

## Regions
- `src/sim/level.ts` defines what a region is and holds the valley. `src/sim/farbank.ts` holds the gorge.
- `World.land` has the ground, the solids and the bamboo of the current region. `World.travel(id)` changes it.
  `main.ts` answers the `travel` event with a new `Stage`.
- `FERRY_RUNS` in `src/sim/regions.ts` keeps players out of the gorge until phish has seen the design.
- `src/view/mood.ts` holds each region's light and colours, and `src/view/gorge.ts` what only the gorge has.
- Regression check for the valley: `npm run playtest 1 steady` must still say 9.0m, 67 kills, 3 deaths,
  unless rules or balance were changed on purpose.

## Next
1. Fix what the first real playtest turns up. Balance waits for that too: 12 of 12 bot runs finish, in 7 to 12
   minutes, which a person will not match.
2. The gorge has its ferry, its beacons and the sky they paint. Next are its two realms, then enemies and boss (see PLAN).
3. `src/audio.ts` still takes every place for the valley.
4. More to find in the valley: side paths and an optional duel.

## Checking a change
- `npm test` covers the rules, including a bot that must finish the game.
- `npm run controls` drives the built game with real touch, key and mouse events.
- `npm run playtest 3 steady` reports times and deaths. Use `novice`, `steady` or `master`, and `-v` for a trace.
- `npx tsx tools/tour.ts spots [low]` photographs sixteen places in the valley, and `gorge` thirteen in the gorge, and says what each costs to draw.
- `dist/index.html?test` exposes `window.game` with `load`, `play`, `skip` and `frame`. `tools/shots.ts` opens it in
  Chromium. Add `&low` for the phone settings.
