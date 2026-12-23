/** Drives the built game with real touch, key and mouse events, and checks that the player answers. */
import { pathToFileURL } from 'node:url';
import { chromium, type Page } from 'playwright-core';
import { BROWSER } from './shots';

const FLAGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const url = `${pathToFileURL('dist/index.html')}?test&low`;
let failed = 0;
const check = (name: string, ok: unknown) => {
  if (!ok) failed++;
  console.log(ok ? 'ok  ' : 'FAIL', name);
};
const state = (p: Page) => p.evaluate(`(()=>{const q=game.w.player,v=game.stage.view;return {x:q.x,z:q.z,s:q.state,t:q.t,yaw:v.yaw,g:q.grounded,j:q.jumps,herbs:q.herbs}})()`) as Promise<{ x: number; z: number; s: string; yaw: number; g: boolean; j: number; herbs: number }>;
const frames = (p: Page, n: number) => p.evaluate(`(()=>{for(let i=0;i<${n};i++)game.frame(1/30)})()`);

const browser = await chromium.launch({ ...BROWSER, args: FLAGS });

/** Before a lamp on the south side, with both powers of the gorge. */
const GORGE = `(()=>{game.load({realm:5,region:'farbank'});const w=game.w,p=w.player,l=w.region.lamps[0];p.x=l.x+4;p.z=l.z-24;p.y=w.floor(p.x,p.z,60);p.yaw=Math.atan2(l.x-p.x,l.z-p.z);game.skip(.1)})()`;

async function touch() {
  const c = await browser.newContext({ viewport: { width: 720, height: 340 }, hasTouch: true, isMobile: true });
  const p = await c.newPage();
  p.on('pageerror', (e) => check(`no page error: ${e.message}`, false));
  await p.goto(url);
  await p.waitForFunction('window.ready');
  await p.evaluate('game.load({realm:3})');
  const cdp = await c.newCDPSession(p);
  const send = (type: string, ...at: [number, number, number][]) => cdp.send('Input.dispatchTouchEvent', { type: type as 'touchStart', touchPoints: at.map(([x, y, id]) => ({ x, y, id })) });
  const a = await state(p);
  await send('touchStart', [130, 240, 1]);
  await send('touchMove', [130, 180, 1]);
  await frames(p, 8);
  const b = await state(p);
  check('touch: stick up runs forward', b.z < a.z - 0.8);
  // The browser can hand a move over after the call returns, so wait until the page has it.
  await p.evaluate(`addEventListener('pointermove', (e) => { if (e.clientX === 520) window.looked = true; })`);
  await send('touchStart', [130, 180, 1], [420, 150, 2]);
  await send('touchMove', [130, 180, 1], [520, 150, 2]);
  await p.waitForFunction('window.looked', undefined, { timeout: 5000 });
  await frames(p, 2);
  check('touch: a second finger turns the camera right', (await state(p)).yaw < b.yaw - 0.2);
  await send('touchEnd');
  await frames(p, 10);
  const d = await state(p);
  await frames(p, 3);
  check('touch: letting go stops', Math.hypot((await state(p)).x - d.x, (await state(p)).z - d.z) < 0.15);
  const press = async (sel: string) => {
    const r = (await p.locator(sel).boundingBox())!;
    await send('touchStart', [r.x + r.width / 2, r.y + r.height / 2, 5]);
    await frames(p, 1);
    const s = await state(p);
    await send('touchEnd');
    await frames(p, 24);
    return s;
  };
  check('touch: Strike', (await press('.atk')).s === 'attack');
  check('touch: Dodge', (await press('.ddg')).s === 'dodge');
  check('touch: Guard', (await press('.grd')).s === 'guard');
  check('touch: Guard lets go', (await state(p)).s === 'move');
  check('touch: Crescent', (await press('.t1')).s === 'cast');
  check('touch: Jump', !(await press('.jmp')).g);
  await frames(p, 20);
  check('touch: Fly', (await press('.fly')).s === 'fly');
  await p.evaluate(GORGE);
  await frames(p, 2);
  const inked = () => p.evaluate('game.w.painted.length') as Promise<number>;
  await press('.pnt');
  check('touch: Paint', (await inked()) === 1);
  check('touch: Echo Step', (await press('.ech')).s === 'echo');
  await p.evaluate(`(()=>{game.load({realm:7,region:'inkstone',fallen:['valley','farbank']});const w=game.w,q=w.player,l=w.region.sketch[0];q.x=l.ax;q.z=l.az;q.y=l.ay;q.yaw=Math.atan2(l.bx-l.ax,l.bz-l.az);game.skip(.1)})()`);
  await frames(p, 2);
  await press('.pnt');
  check('touch: Ink a sketched line', (await inked()) === 1);
  check('touch: Ride', (await press('.fly')).s === 'ride');
  check('touch: Step off', (await press('.fly')).s !== 'ride');
  await c.close();
}

async function keys() {
  const c = await browser.newContext({ viewport: { width: 720, height: 400 } });
  const p = await c.newPage();
  p.on('pageerror', (e) => check(`no page error: ${e.message}`, false));
  await p.goto(url);
  await p.waitForFunction('window.ready');
  await p.evaluate('game.load({realm:1})');
  const a = await state(p);
  await p.keyboard.down('KeyW');
  await frames(p, 8);
  const b = await state(p);
  check('keys: W runs forward', b.z < a.z - 0.8);
  await p.keyboard.down('KeyD');
  await frames(p, 8);
  check('keys: D goes right', (await state(p)).x > b.x + 0.3);
  await p.keyboard.up('KeyW');
  await p.keyboard.up('KeyD');
  await p.keyboard.press('Space');
  await frames(p, 1);
  check('keys: Space jumps', !(await state(p)).g);
  await frames(p, 40);
  await p.mouse.click(300, 200);
  await p.waitForTimeout(900);
  await p.mouse.move(300, 200);
  await p.mouse.down();
  await p.mouse.up();
  await frames(p, 1);
  check('mouse: left click strikes', (await state(p)).s === 'attack');
  await frames(p, 20);
  await p.mouse.down({ button: 'right' });
  await frames(p, 2);
  check('mouse: right click guards', (await state(p)).s === 'guard');
  await p.mouse.up({ button: 'right' });
  const y = (await state(p)).yaw;
  await p.mouse.move(420, 200, { steps: 4 });
  await frames(p, 1);
  check('mouse: moving right turns right', (await state(p)).yaw < y - 0.05);
  await p.evaluate('game.w.player.hp = 20');
  const h = (await state(p)).herbs;
  await frames(p, 6);
  await p.keyboard.press('KeyQ');
  await frames(p, 2);
  check('keys: Q eats a herb', (await state(p)).herbs === h - 1);
  await p.keyboard.press('Escape');
  check('keys: Esc pauses', await p.locator('.pause.on').count());
  await p.locator('.resume').click();
  check('pause: Continue goes on', !(await p.locator('.pause.on').count()));
  await p.evaluate(GORGE);
  await frames(p, 2);
  await p.keyboard.press('KeyG');
  await frames(p, 1);
  check('keys: G paints a bridge', (await p.evaluate('game.w.painted.length')) === 1);
  await p.keyboard.press('KeyR');
  await frames(p, 1);
  check('keys: R steps to a lamp', (await state(p)).s === 'echo');
  await c.close();
}

await Promise.all([touch(), keys()]);
await browser.close();
process.exit(failed ? 1 : 0);
