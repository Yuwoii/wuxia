import { FARBANK } from './farbank';
import { INKSTONE } from './inkstone';
import { VALLEY, type Region } from './level';
import { RANKING } from './tuning';
import type { Save } from './types';

export const REGIONS: Record<Region['id'], Region> = { valley: VALLEY, farbank: FARBANK, inkstone: INKSTONE };

/** Where each region begins, for whoever wants to start there. */
export const CHAPTERS: Save[] = ([['valley', 0, []], ['farbank', 3, ['valley']], ['inkstone', 5, ['valley', 'farbank']]] as [Region['id'], number, Region['id'][]][]).map(([region, realm, fallen]) => ({
  version: 1, realm, essence: 0, herbs: 5, shrine: -1, lotuses: [], rank: RANKING.floor[region], bossDown: realm > 0, met: realm > 0, time: 0, region, fallen, beacons: region === 'inkstone' ? [0, 1, 2, 3, 4] : [],
}));
