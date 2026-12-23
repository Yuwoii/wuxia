/**
 * Photographs the way through the built game and puts the pictures on one sheet, with what each costs to draw:
 * tsx tools/tour.ts spots|gorge|inkstone|play [low] [from] [to]
 */
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openPage } from './shots';

const [what = 'spots', ...rest] = process.argv.slice(2);
const low = rest.includes('low');
const [from = 0, to = 99] = rest.filter((r) => r !== 'low').map(Number);

/** x, z, the point looked at, and the realm. */
const SPOTS: [string, number, number, number, number, number][] = [
  ['gate', 0, 196, 0, 165, 0], ['square', 6, 176, -12, 150, 0], ['inn', 8, 160, 24, 168, 0], ['road', -12, 134, -40, 100, 0],
  ['fields', 10, 112, 40, 80, 0], ['forest', -50, 98, -80, 60, 0], ['bamboo', -72, 72, -90, 46, 0], ['shrine', -88, 60, -88, 30, 0],
  ['pass', -100, 24, -98, -30, 1], ['stairs', -96, -20, -100, -70, 1], ['shore', 50, 70, 122, 38, 2], ['lake', 90, 60, 128, 30, 2],
  ['island', 120, 40, 60, -60, 3], ['ledge', -63, -85, 20, -150, 1], ['cliff', -38, -106, 28, -150, 1], ['summit', 28, -126, 28, -160, 3],
];

const GORGE: typeof SPOTS = [
  ['landing', -200, -35, -120, -30, 3], ['quay', -100, -42, -30, -40, 3], ['street', -62, -50, -20, -44, 3], ['shrine', -30, -52, -30, -80, 3],
  ['river', -20, -10, 60, 10, 3], ['terraces', 50, -16, 120, -80, 3], ['climb', 104, -50, 40, 30, 3], ['bridge', -64, -108, -64, 40, 3],
  ['middle', -64, -40, 60, 10, 3], ['pillar', 66, -80, 66, 60, 3], ['south', 30, 90, 100, -100, 3], ['bell', 0, 96, 6, 110, 3], ['heights', 112, -112, 188, -150, 3],
];

const INKSTONE: typeof SPOTS = [
  ['landing', 0, 198, -10, 100, 3], ['wayhouse', -12, 172, -40, 138, 3], ['shore', -4, 94, 0, -10, 3], ['slope', 120, 78, 60, -120, 3],
  ['shoulder', 190, -60, 0, -20, 3], ['crack', 150, -108, 60, -170, 3], ['studio', -18, -136, -18, -194, 3], ['terrace', 30, -120, 0, -10, 3],
  ['rack', 70, -150, -30, -190, 3],
];
/** Each set of places, and its region. */
const SETS: Record<string, [typeof SPOTS, string]> = { spots: [SPOTS, 'valley'], gorge: [GORGE, 'farbank'], inkstone: [INKSTONE, 'inkstone'] };

const W = low ? 600 : 640;
const H = low ? 277 : 360;
mkdirSync('shots/tour', { recursive: true });
const { browser, page } = await openPage(`${pathToFileURL('dist/index.html')}?test${low ? '&low' : ''}`, W, H);
if (low) await page.evaluate(`document.getElementById('ui').classList.add('touch')`);
const shoot = async (i: number, name: string) => {
  const c = (await page.evaluate('game.cost')) as { calls: number; triangles: number };
  await page.screenshot({ path: `shots/tour/${what}${low ? 'low' : ''}_${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 86 });
  console.log(String(i).padStart(2), name.padEnd(30), c.calls, 'calls', Math.round(c.triangles / 1000), 'k triangles');
};
if (what !== 'play') {
  for (const [i, [name, x, z, tx, tz, realm]] of SETS[what][0].entries()) {
    if (i < from || i > to) continue;
    await page.evaluate(`(()=>{game.load({realm:${realm},shrine:${what === 'spots' ? realm - 1 : -1},region:'${SETS[what][1]}'});const w=game.w,p=w.player;p.x=${x};p.z=${z};p.y=Math.max(0,w.floor(${x},${z},200));p.yaw=Math.atan2(${tx - x},${tz - z});w.enemies.length=0;game.skip(.4);game.stage.view.yaw=p.yaw;for(let k=0;k<4;k++)game.frame(1/60)})()`);
    await shoot(i, name);
  }
} else {
  await page.evaluate(`game.load({met:false});game.play('steady')`);
  for (let i = 0; i <= to; i++) {
    const at = (await page.evaluate(`(()=>{const w=game.w;game.skip(17,()=>false);if(${i}<${from})return '';for(let k=0;k<5;k++)game.frame(1/60);return w.time.toFixed(0)+'s '+w.player.state+' '+w.realm.name})()`)) as string;
    if (i >= from) await shoot(i, at);
  }
}
await browser.close();
