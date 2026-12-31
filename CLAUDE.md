# Jiansheng: Path of the Snake, designs and the old browser game

**The game is made in Unreal, in the private repository `yuwoii/wuxia-unreal`. Start with the `CLAUDE.md` there.** It says what is being made now, who owns what and how we work.

This repository holds two things:

- **Designs and tables for Unreal:** `docs/` and `docs/data/`. Most of it is not built yet, and most of it is parked. [docs/ROADMAP.md](docs/ROADMAP.md) says where the game is headed, in what order, and which page answers what.
- **The browser game,** *The Unpainted Peak*: `src/`, described in [docs/STATUS.md](docs/STATUS.md). **On hold since 2026-12-23, by phish.** No features, fixes, new texts or new versions.

## Rules here

- **This repository is public.** Nothing from a shop, no private file and no film goes in.
- **Tables are written by a script.** Change `src/beasts`, `tools/world.ts`, `docs/data/arts/styles/*.json` or `docs/data/blood/*.json`, then run `npm run export`. Don't edit a `.csv` by hand, except the few that [docs/data/README.md](docs/data/README.md) marks as written by hand.
- After `npm run build`, `dist/index.html` must be the same as before, because the browser game is on hold. `npm test` must pass.
- Every name and text a player reads follows [docs/WRITING.md](docs/WRITING.md). Names and story: [docs/LORE.md](docs/LORE.md).
- **The snakes: [docs/SNAKES.md](docs/SNAKES.md).** After a snake changes in the game, run `tools/offline/snake_book.sh` there, put its output into `docs/data/snakes/skills.csv` with `npm run snakes -- <file>`, and commit. It names no gender for a snake.
- For what is built in Unreal already, the numbers in `Data/` of `yuwoii/wuxia-unreal` count and not the tables here.
- Work on your own branch and open a pull request. The thread "Build wuxia cultivation game" merges.
