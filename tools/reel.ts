/**
 * Films a bot playing on this machine's graphics card and lays the frames out on sheets, to judge motion:
 * tsx tools/reel.ts <region> <realm> <x> <z> [seconds to skip] [frames] [frames between pictures] [low] [fight]
 * With "fight" it waits until an enemy is close.
 */
import { mkdirSync } from 'node:fs';
import { openCard } from './card';

const rest = process.argv.slice(2);
const low = rest.includes('low');
const fight = rest.includes('fight');
const [region = 'valley', ...n] = rest.filter((r) => r !== 'low' && r !== 'fight');
const [realm = 1, x = -72, z = 72, skip = 3, frames = 12, step = 5] = n.map(Number);
mkdirSync('shots/reel', { recursive: true });
const { browser, page } = await openCard(low, 960, 540);
await page.evaluate(`(()=>{game.load({realm:${realm},shrine:${region === 'valley' ? realm - 1 : -1},region:'${region}'});const w=game.w,p=w.player;p.x=${x};p.z=${z};p.y=Math.max(0,w.floor(${x},${z},200));game.play('steady');game.skip(${skip});if(${fight})game.skip(60,(w)=>w.enemies.some((e)=>e.state!=='dead'&&Math.hypot(e.x-w.player.x,e.z-w.player.z)<3.2));for(let k=0;k<${fight ? 6 : 20};k++)game.frame(1/60)})()`);
for (let i = 0; i < frames; i++) {
  await page.evaluate(`(()=>{for(let k=0;k<${step};k++)game.frame(1/60)})()`);
  await page.screenshot({ path: `shots/reel/${region}_${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 85 });
}
// One sheet, three across.
const names = Array.from({ length: frames }, (_, i) => `${region}_${String(i).padStart(2, '0')}.jpg`);
const { readFileSync } = await import('node:fs');
const sheet = await browser.newPage({ viewport: { width: 1920, height: 360 * Math.ceil(frames / 3) } });
await sheet.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(3,640px)">${names.map((f) => `<img width=640 height=360 src="data:image/jpeg;base64,${readFileSync(`shots/reel/${f}`).toString('base64')}">`).join('')}`);
await sheet.screenshot({ path: `shots/reel/${region}.jpg`, type: 'jpeg', quality: 88 });
await browser.close();
