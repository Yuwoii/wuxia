import { MASTERS, type Master } from '../lore/masters';
import type { EnemyKind, Npc, Region } from './level';
import { dist2 } from './math';
import { DUEL, ENEMIES, TIER } from './tuning';
import type { Enemy } from './types';
import type { World } from './world';

/** Hidden masters: each wants to cross swords, and gives up a manual (秘笈) when beaten. Nobody dies of it. */

export type ManualId = 'leisandan' | 'kuzhu' | 'yanjiu' | 'liuwuxian' | 'lubushu';

/** Where they are found, and which way they look. */
const PLACES: Record<ManualId, [x: number, z: number, yaw: number]> = {
  leisandan: [52, 98, -1.6], kuzhu: [-96, 44, 1.4], yanjiu: [-92, 34, 1.9], liuwuxian: [16, 98, 2.8], lubushu: [106, -177, -0.8],
};

export interface Duel {
  master: Master;
  enemy: Enemy;
  x: number;
  z: number;
  /** Seconds since the master went down, or -1 while it is undecided. */
  won: number;
}

export interface MasterNpc extends Npc { id: ManualId }

export const mastersOf = (region: Region['id']): MasterNpc[] => MASTERS.filter((m) => m.region === region).map((m) => {
  const id = m.id as ManualId;
  const [x, z, yaw] = PLACES[id];
  return { id, name: m.name, x, z, yaw };
});
const byId = (id: string) => MASTERS.find((m) => m.id === id)!;
export const isMaster = (id: string): id is ManualId => id in PLACES;

/** The first talk is a greeting. After that the master is ready whenever the player is. */
export const offersDuel = (w: World, id: string) => isMaster(id) && (w.talked.get(id) ?? 0) > 0;

export function meetMaster(w: World, npc: Npc) {
  const m = byId(npc.id);
  if (!offersDuel(w, npc.id)) {
    w.talked.set(npc.id, 1);
    w.emit({ type: 'talk', name: m.name, han: m.han, lines: w.manuals.has(npc.id as ManualId) ? [m.duel[1]] : m.greeting });
    return;
  }
  if (w.inCombat) {
    w.emit({ type: 'notice', text: 'Not while others are watching for a chance at your back.' });
    return;
  }
  const kind = npc.id as EnemyKind;
  const e = w.spawn(kind, npc.x, npc.z, w.player.y + 1);
  // A master meets every guest at the guest's own height.
  e.hp = e.maxHp = Math.round(ENEMIES[kind].hp * w.realm.power);
  e.tier = (w.realm.hp / 100 - 1) / TIER.damage;
  e.rank = w.player.rank;
  e.yaw = Math.atan2(w.player.x - e.x, w.player.z - e.z);
  e.state = 'chase';
  e.alert = true;
  e.rest = 1.6;
  w.duel = { master: m, enemy: e, x: npc.x, z: npc.z, won: -1 };
  w.emit({ type: 'duel', id: m.id });
}

function end(w: World) {
  const { duel } = w;
  if (!duel) return;
  w.dropStrikes(duel.enemy.id);
  w.shots = w.shots.filter((s) => s.friendly);
  w.enemies = w.enemies.filter((e) => e !== duel.enemy);
  w.duel = null;
}

/** The master is down: a last bow, and then the book. */
export function winDuel(w: World) {
  if (w.duel && w.duel.won < 0) w.duel.won = 0;
}

/** Instead of a death. The guest gets up again, and may come back. */
export function loseDuel(w: World) {
  const { duel } = w;
  if (!duel) return;
  const p = w.player;
  end(w);
  w.talked.set(duel.master.id, 1);
  p.hp = Math.max(p.hp, w.realm.hp * DUEL.mercy);
  p.safeTime = 1.5;
  w.emit({ type: 'duelLost', id: duel.master.id });
}

export function stepDuel(w: World, dt: number) {
  const { duel } = w;
  if (!duel) return;
  const p = w.player;
  // A master gives no more ground than this, or a guest who presses on would drive the fight out of its place.
  const e = duel.enemy;
  const far = dist2(e.x, e.z, duel.x, duel.z);
  if (far > DUEL.hold) {
    e.x = duel.x + ((e.x - duel.x) / far) * DUEL.hold;
    e.z = duel.z + ((e.z - duel.z) / far) * DUEL.hold;
  }
  if (duel.won >= 0) {
    duel.won += dt;
    if (duel.won < DUEL.bow) return;
    const id = duel.master.id as ManualId;
    const first = !w.manuals.has(id);
    end(w);
    w.manuals.add(id);
    p.hp = w.realm.hp;
    w.emit({ type: 'duelWon', id, first });
  } else if (dist2(p.x, p.z, duel.x, duel.z) > DUEL.leave || Math.abs(p.y - duel.enemy.y) > 14) loseDuel(w);
}
