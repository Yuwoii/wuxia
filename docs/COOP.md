# Playing with friends

phish, 2026-12-23: "playing with friends is a must". Read as 2 to 4 friends in one painting, exploring and fighting together, on phone and PC.
**Decided on 2026-12-23: the game moves to Unreal, PC first (`UNREAL.md`). This browser test stays on its branch as a reference. Its rules of play carry over.**

phish, 2026-12-23: "multiplayer towards the end of roadmap after solo is great." So this page waits until then.
For that day in Unreal: the one who opens the world hosts it as a "listen server", foes and damage belong to the host, and each PC decides for its own hero whether a blow lands.
Test with two windows and Unreal's own delay and loss first, then two homes. Epic Online Services can find the host and relay the line; check its price and login rules on Epic's page then.

## How it works

- **The host owns the foes, everyone owns their hero.** Each machine runs its own `World` with its own `player`. The host's world moves the foes, the boss and the storms of the land.
  A guest's world holds copies of the foes, and decides for itself whether its hero dodged, deflected or was hurt. So your own sword and your own dodge never wait for the line.
- **Packets** go out 15 times a second (`src/sim/party.ts`). Each one is complete: where I stand, and every deed that nobody has confirmed yet. A lost packet costs nothing.
- **A road** (`Link`) only has to carry text from one to all, and may lose some. There is one between two tabs, one inside a claude.ai page (`room`), and a rough one with delay and loss for bots. A road for the open web is not written.
- **Guests go home** with what their hero earned. Their own story, places and region stay as they were.

## Rules of play

| | Built in the test | Later |
|---|---|---|
| Height | All fight at the host's height. Insight counts at your own rank | Growth since you joined still felt; limits against leeching |
| Foes | Health ×1.5, 2, 2.5 for 2, 3, 4 heroes; bosses ×1.85, 2.7, 3.55, in health and balance | Set by the wish that a boss lasts as long as alone |
| Down | 20 s of breath, a friend raises you in 2 s for 15% of their health | |
| Slow time | At most once in 2.5 s, for all | |
| Together | Seeing each other's strokes and robes | Combined strikes 起承轉合, guarding a friend's storm 護法, sworn bonds 結義, friendly duels 切磋 |

`CLIMB.md` proposed foe health ×1.7, 2.3, 2.8 for common foes. The test uses the smaller numbers above; both are guesses until people play.
"Everyone meets a foe at their own height" there and "all at the host's height" here are the same thing for a fight, because only the ratio of ranks counts.

## Rules for every new system

1. New state says whose it is: the hero's own, the painting's, or the moment's.
2. New rules are handed the hero they are about. None reads `world.player` as "the hero", and none assumes there is only one.
3. Might enters a fight only as a ratio, in one place.
4. A hero's power travels inside the blow as plain data (damage, balance, effects).
5. Nothing may need the world to stop: no pause, no frozen foes, no waiting choice. Slow time goes only through `world.slow`.
6. A storm, plea, duel or demon carries the hero it is for. The rest goes on.
7. A deed counts only for the hero who did it.
8. What can be found once is remembered per hero, under an id that names its region.

## Measured

Bots, valley from start to boss, `npx tsx tools/coop.ts [heroes] [delay ms] [loss %] [seeds]`:

| Heroes | Line | Time | Boss | Share of damage |
|---|---|---|---|---|
| 1 | – | 6.9 to 7.4 min | 38 to 42 s | |
| 2 | 100 ms, 3% lost | 7.8 to 9.7 min | 48 to 51 s | host 67 to 70% |
| 4 | 75 ms, 2% lost | 7.5 to 8.7 min | 50 to 52 s | host 43 to 44%, guests 17 to 20% each |

- Every run was won. An earlier version also held at 300 ms with 20% loss.
- Playing alone is unchanged, tick for tick, in six bot runs over all three regions.
- Two pages in one browser saw each other, fought the same bandit and both got the insight.
- The guests do less than we want (goal: 35 to 65% for two). The bots of guests never break through, so they lack techniques.

**Not tested:** real people, a real network, a real phone, the gorge and the Inkstone together, storms and duels beside a friend, the host leaving, coming back after a lost line.

## Known gaps

- If the host locks the phone or leaves, the foes stop. A PC should host, or later a small server.
- Guests cannot use the ferry, light beacons or duel masters.
- When the last of a band begs and nobody answers, only the host learns from him.
- `src/view/bows.ts` bends the stem only for one's own hero.

## Engine

phish chose Unreal for PC first. See `UNREAL.md`. The comparisons that led there are in the project files: `coop/engines.md`, `coop/connections.md` and `coop/unity-or-unreal.md`.
