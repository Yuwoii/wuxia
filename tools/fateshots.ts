/** Pictures of birth, houses, storms and the heart demon: npx tsx tools/fateshots.ts [name ...] while `npx vite preview` runs. */
import { mkdirSync } from 'node:fs';
import { openPage } from './shots';

const SAVE = `{ realm: 2, rank: 150, met: true, manuals: [], time: 5 }`;
const place = (x: number, z: number, yaw: number) => `{ const p = game.w.player; p.x = ${x}; p.z = ${z}; p.y = game.w.floor(${x}, ${z}, 60); p.yaw = ${yaw}; p.vx = p.vz = 0; game.stage.cut(); }`;
const born = `game.w.fate.be({ blood: 'yin', body: 'flawless', root: 'sharp' });`;
const SCENES: Record<string, string> = {
  birth: `game.w.fate.askBirth(); game.skip(0.1);`,
  sleeve: `${place(-12.4, 130, 3.5)} game.skip(0.6);`,
  borrower: `${place(32, -16.4, 3.6)} game.skip(0.6);`,
  beggar: `${place(11, 160, 3.7)} game.skip(0.6);`,
  house: `game.w.fate.silver = 24; game.w.fate.meet({ id: 'borrowed', region: 'valley', npc: 'borrower', path: 'dark', trial: {}, bribe: 40 }); game.skip(0.1);`,
  storm: `${born} ${place(-50, 98, 2.4)} game.w.fate.cloud = true; game.play('steady'); game.skip(3); game.w.fate.callStorm(); game.skip(4.4);`,
  frost: `${born} ${place(-50, 98, 2.4)} { const e = game.w.spawn('bandit', -48, 95); e.alert = true; } game.w.fate.cold = 90; game.skip(0.2); game.w.fate.hear({ type: 'cast', technique: 1 }); game.stage.effects.handleEvents(game.stage.view.camera.position); game.skip(0.05); game.w.fate.cold = 85;`,
  demon: `${place(-14, 146, 0.4)} game.w.fate.habits = Array(9).fill('left'); game.w.fate.faceDemon(); game.play('steady'); game.skip(6, (w) => w.strikes.length > 1);`,
  kneel: `${place(-14, 146, 0.4)} game.w.fate.faceDemon(); { const e = game.w.bout.foes[0]; e.x = game.w.player.x; e.z = game.w.player.z - 2; game.w.hitEnemy(e, 1e7, 0, false); } game.skip(1.5); game.stage.view.yaw += 1.1;`,
  page: `${born} game.w.fate.deed('take'); game.w.fate.deed('kill'); game.w.fate.deed('take'); game.w.fate.deed('take'); game.w.fate.join('sleeves', false); document.querySelector('.menu').click(); document.querySelector('.kismet').click();`,
};
const wanted = process.argv.slice(2);
const sizes = [[1280, 720, ''], [390, 780, '-phone']] as const;
mkdirSync('shots', { recursive: true });
await Promise.all(sizes.map(async ([width, height, tail]) => {
  const { browser, page } = await openPage(`${process.env.URL ?? 'http://localhost:4173'}/?test`, width, height);
  for (const [name, code] of Object.entries(SCENES)) {
    if (wanted.length ? !wanted.includes(name) : tail && !['birth', 'house', 'page'].includes(name)) continue;
    await page.evaluate(`game.load(${SAVE}); game.play(''); ${code} for (let i = 0; i < 3; i++) game.frame(1 / 30);`);
    await page.screenshot({ path: `shots/fate-${name}${tail}.png` });
  }
  await browser.close();
}));
