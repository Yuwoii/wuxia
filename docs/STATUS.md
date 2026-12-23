# Status

Milestones 1 to 3 are playable from a new game to the end of the boss. Milestone 4 (feel) needs phish's
hands on a real device: frame rate and combat feel cannot be judged on the cloud machine.

## Works
- All four realms, three shrines and tribulations, gated terrain, saves in the browser.
- Bandit, archer, wolf, guardian, wraith, shade, and the Pale Abbot in three phases.
- Ink look, animated figures, music and sound, keyboard and mouse, touch, gamepad.

## Next
1. Fix what the first real playtest turns up.
2. Balance after a person has played: 12 of 12 bot runs finish, in 7 to 12 minutes, which a person will not match.
3. More to find: side paths and an optional duel. The duel needs an outfit from the characters thread first.

## Checking a change
- `npm test` covers the rules, including a bot that must finish the game.
- `npm run controls` drives the built game with real touch, key and mouse events.
- `npm run playtest 3 steady` reports times and deaths. Use `novice`, `steady` or `master`, and `-v` for a trace.
- `npx tsx tools/tour.ts spots [low]` photographs sixteen places along the way and says what each costs to draw.
- `dist/index.html?test` exposes `window.game` with `load`, `play`, `skip` and `frame`. `tools/shots.ts` opens it in
  Chromium. Add `&low` for the phone settings.
