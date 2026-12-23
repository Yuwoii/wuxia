/**
 * Looks at the built game on this machine's own graphics card, in the installed Chrome:
 * tsx tools/card.ts time|spots [low] [region] [name...]
 * "time" says how long each place takes to draw at 1080p, "spots" photographs them.
 */
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

export const PLACES: Record<string, [string, number, number, number, number, number][]> = {
  valley: [
    ['gate', 0, 196, 0, 165, 0], ['square', 6, 176, -12, 150, 0], ['road', -12, 134, -40, 100, 0], ['fields', 10, 112, 40, 80, 0],
    ['paifang', -9, 143, -13, 131, 0], ['bamboo', -72, 72, -90, 46, 0], ['shrine', -88, 60, -88, 30, 0], ['shore', 50, 70, 122, 38, 2], ['cliff', -38, -106, 28, -150, 1], ['summit', 28, -126, 28, -160, 3],
  ],
  farbank: [
    ['landing', -200, -35, -120, -30, 3], ['quay', -100, -42, -30, -40, 3], ['street', -62, -50, -20, -44, 3], ['river', -20, -10, 60, 10, 3],
    ['bridge', -64, -108, -64, 40, 3], ['south', 30, 90, 100, -100, 3], ['heights', 112, -112, 188, -150, 3],
  ],
  inkstone: [
    ['landing', 0, 198, -10, 100, 3], ['shore', -4, 94, 0, -10, 3], ['slope', 120, 78, 60, -120, 3], ['shoulder', 190, -60, 0, -20, 3], ['studio', -18, -136, -18, -194, 3],
  ],
};

export async function openCard(low = false, width = 1920, height = 1080) {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-gpu-vsync', '--disable-frame-rate-limit'] });
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !m.text().includes('GPU stall') && console.log(m.type(), m.text().slice(0, 1500)));
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  await page.goto(`${pathToFileURL('dist/index.html')}?test${low ? '&low' : ''}`);
  await page.waitForFunction('window.ready', undefined, { timeout: 60000 });
  return { browser, page };
}

/** Puts the player somewhere quiet, looking at a point. */
export const stand = (region: string, [, x, z, tx, tz, realm]: (typeof PLACES)['valley'][number]) =>
  `(()=>{game.load({realm:${realm},shrine:${region === 'valley' ? realm - 1 : -1},region:'${region}'});const w=game.w,p=w.player;p.x=${x};p.z=${z};p.y=Math.max(0,w.floor(${x},${z},200));p.yaw=Math.atan2(${tx - x},${tz - z});w.enemies.length=0;game.skip(.4);game.stage.view.yaw=p.yaw;for(let k=0;k<6;k++)game.frame(1/60)})()`;

/** Milliseconds for one frame, the card's work included, because reading a pixel waits for it. */
export const TIMING = `(()=>{const gl=document.getElementById('view').getContext('webgl2'),px=new Uint8Array(4),t=[];
  for(let i=0;i<150;i++){const a=performance.now();game.frame(1/60);const b=performance.now();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);t.push([performance.now()-a,b-a])}
  const s=t.slice(30).map(v=>v[0]).sort((a,b)=>a-b),c=t.slice(30).map(v=>v[1]).sort((a,b)=>a-b);
  return {mid:s[60],worst:s[117],cpu:c[60],calls:game.cost.calls,tris:Math.round(game.cost.triangles/1000)}})()`;

if (process.argv[1]?.endsWith('card.ts')) {
  const [what = 'time', ...rest] = process.argv.slice(2);
  const low = rest.includes('low');
  const words = rest.filter((r) => r !== 'low');
  mkdirSync('shots/card', { recursive: true });
  const { browser, page } = await openCard(low);
  console.log(await page.evaluate(`(()=>{const gl=document.getElementById('view').getContext('webgl2'),e=gl.getExtension('WEBGL_debug_renderer_info');return gl.getParameter(e.UNMASKED_RENDERER_WEBGL)})()`));
  for (const region of Object.keys(PLACES).filter((r) => !words.some((w) => w in PLACES) || words.includes(r))) {
    for (const place of PLACES[region]) {
      const names = words.filter((w) => !(w in PLACES));
      if (names.length && !names.includes(place[0])) continue;
      await page.evaluate(stand(region, place));
      if (what === 'time') {
        const t = (await page.evaluate(TIMING)) as Record<string, number>;
        console.log(`${region} ${place[0]}`.padEnd(20), `${t.mid.toFixed(1)} ms, worst ${t.worst.toFixed(1)}, script ${t.cpu.toFixed(1)}, ${t.calls} calls, ${t.tris}k triangles`);
      } else await page.screenshot({ path: `shots/card/${region}_${place[0]}${low ? '_low' : ''}.jpg`, type: 'jpeg', quality: 90 });
    }
  }
  await browser.close();
}
