import type { Region } from '../sim/level';

/** What is written on the houses, in the order of each region's buildings. */
export interface HouseSign {
  /** A long board under the eaves or over the gallery, read from right to left. */
  board?: string;
  /** A cloth that hangs out over the street. */
  cloth?: string;
  /** Red papers beside the door. The first line hangs on the right of whoever faces it, and ends on an oblique tone. */
  couplet?: [string, string];
  /** The red paper over the door, read from right to left. */
  over?: string;
  /** 福 on the door. */
  fu?: boolean;
}

/** A cloth on a pole of its own, for the stalls. */
export interface Flag {
  text: string;
  x: number;
  z: number;
  yaw: number;
}

export const HOUSES: Record<Region['id'], HouseSign[]> = {
  valley: [
    { couplet: ['一帆風順年年好', '萬事如意步步高'], over: '一路平安', fu: true },
    { couplet: ['天增歲月人增壽', '春滿乾坤福滿門'], over: '四季平安', fu: true },
    // A healer's wish: may nobody need what is on these shelves.
    { board: '回春堂', cloth: '藥', couplet: ['但願世間人無病', '何愁架上藥生塵'] },
    { fu: true },
    { board: '舒家染坊', cloth: '染', fu: true },
    // The oldest advice an inn can give.
    { board: '野渡客棧', cloth: '酒', couplet: ['未晚先投宿', '雞鳴早看天'], over: '賓至如歸' },
    { couplet: ['向陽門第春常在', '積善人家慶有餘'], over: '吉慶有餘', fu: true },
    { couplet: ['耕讀傳家久', '詩書繼世長'], over: '耕讀傳家' },
    { fu: true },
  ],
  farbank: [
    { fu: true },
    { board: '哈家茶館', cloth: '茶', couplet: ['欲把西湖比西子', '從來佳茗似佳人'], over: '茶煙輕揚' },
    { couplet: ['耕讀傳家久', '詩書繼世長'], fu: true },
    { cloth: '糕', over: '步步登高', fu: true },
    { board: '萬杵墨莊', cloth: '墨', couplet: ['墨香飄萬里', '燈火照千家'] },
    { board: '宋家燈鋪', cloth: '燈', over: '長明不夜' },
    { fu: true },
    { board: '重陽酒樓', cloth: '酒', couplet: ['勸君更盡一杯酒', '與爾同銷萬古愁'], over: '菊酒延年' },
    { couplet: ['天增歲月人增壽', '春滿乾坤福滿門'], over: '四季平安' },
    { fu: true },
    { fu: true },
  ],
  inkstone: [
    { board: '雪夜客棧', cloth: '酒', couplet: ['門外千山雪', '爐中一點春'], over: '賓至如歸' },
    { fu: true },
    { over: '瑞雪豐年', fu: true },
    {},
    { board: '待筆齋', couplet: ['胸中有丘壑', '筆下起雲煙'] },
    {},
    {},
  ],
};

export const FLAGS: Record<Region['id'], Flag[]> = {
  valley: [{ text: '麵', x: 13.4, z: 170.4, yaw: -1.45 }],
  farbank: [
    { text: '栗', x: -42.4, z: -44.6, yaw: 0 },
    { text: '菊', x: -6.6, z: -33.4, yaw: 0 },
  ],
  inkstone: [],
};
