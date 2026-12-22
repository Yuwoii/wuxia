/** Takes screenshots of a built page: tsx tools/shots.ts "<js returning a value>" name [width height] ... */
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

export async function openPage(url: string, width = 1000, height = 560) {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !m.text().includes('GPU stall') && console.log(m.type(), m.text().slice(0, 900)));
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  await page.goto(url);
  await page.waitForFunction('window.ready', undefined, { timeout: 60000 });
  return { browser, page };
}

export async function grab(page: Awaited<ReturnType<typeof openPage>>['page'], name: string) {
  const data = (await page.evaluate(`document.getElementById('view').toDataURL('image/jpeg', 0.88)`)) as string;
  mkdirSync('shots', { recursive: true });
  writeFileSync(`shots/${name}.jpg`, Buffer.from(data.split(',')[1], 'base64'));
}
