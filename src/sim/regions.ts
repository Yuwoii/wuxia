import { FARBANK } from './farbank';
import { INKSTONE } from './inkstone';
import { VALLEY, type Region } from './level';

export const REGIONS: Record<Region['id'], Region> = { valley: VALLEY, farbank: FARBANK, inkstone: INKSTONE };
