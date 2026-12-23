import { FARBANK } from './farbank';
import { VALLEY, type Region } from './level';

/** The ferry stays ashore until the far bank is ready for players. The test page opens it. */
export const FERRY_RUNS = false;

export const REGIONS: Record<Region['id'], Region> = { valley: VALLEY, farbank: FARBANK };
