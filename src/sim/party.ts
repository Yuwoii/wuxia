import { follow } from './enemies';
import { giveUp, MERCY } from './mercy';
import { clamp, damp, dampAngle, dist2 } from './math';
import type { EnemyKind, Region } from './level';
import { ENEMIES, REALMS, TICK } from './tuning';
import type { TwistId } from './twists';
import type { Enemy, EnemyState, Player, Save, Shot, Strike } from './types';
import type { World } from './world';

/**
 * Friends in one painting (同行).
 *
 * The host's World owns the foes and what they do. Every player's own machine owns their own hero, and decides alone what struck them, so
 * dodging and deflecting never wait for the line. A guest's World holds copies of the foes, shows a hit at once, and reports it to the host.
 *
 * Each player sends one packet to everybody, several times a second. A packet may get lost or overtaken, because it carries the whole present
 * state, and every deed goes into all packets until everyone has confirmed it.
 */

export const PARTY = {
  /** Ticks between two packets. */
  every: 4,
  /** Seconds of silence after which a friend counts as gone from the fight. */
  lost: 3,
  /** Foes are told of up to this far from a guest, and at most this many. */
  sight: 85, foes: 16,
  /** Health of common foes, and health and poise of a boss, for each hero after the first. */
  common: 0.5, boss: 0.85,
  /** The world slows for everybody, but only once in this many seconds. */
  slowEvery: 2.5,
  /** Seconds that the fallen can be raised, how long that takes, what it costs and what it gives. */
  breath: 20, raise: 2, cost: 0.15, gives: 0.4, reach: 3,
  /** A rest brings back only the camps this far from every friend. */
  camp: 60,
  /** Most characters in a packet, below the 4 KiB that the narrowest road allows. */
  size: 3800,
};

/** What a guest has to know to stand in the host's painting. */
export interface Place {
  region: Region['id'];
  fallen: Region['id'][];
  beacons: number[];
  shrine: number;
  depth: number | null;
  twist: TwistId | null;
  realm: number;
  rank: number;
}

type HeroRow = [state: string, x: number, y: number, z: number, vx: number, vy: number, vz: number, yaw: number, t: number, hp: number, combo: number, technique: number, jumps: number, side: number, flags: number, realm: number, rank: number];
type FoeRow = [id: number, kind: string, x: number, y: number, z: number, yaw: number, vx: number, vz: number, hp: number, maxHp: number, state: string, t: number, attack: string | 0, windup: number, rank: number, tough: number, flags: number];

export type Deed =
  // What a guest does to a foe.
  | { k: 'wound'; e: number; d: number; p: number; h: boolean } | { k: 'jolt'; e: number; p: number; f?: boolean } | { k: 'lift' | 'hold' | 'release' | 'spare'; e: number }
  | { k: 'push'; e: number; x: number; z: number } | { k: 'slow'; s: number }
  // What the host's painting does.
  | { k: 'strike'; s: Strike } | { k: 'drop'; e: number } | { k: 'shot'; s: Shot } | { k: 'fell'; e: number; boss: boolean } | { k: 'struck'; e: number; d: number; n: number; h: boolean; by: number }
  | { k: 'boss' | 'won' | 'wipe' } | { k: 'travel'; to: Region['id'] } | { k: 'beacon'; id: number }
  // What friends do for each other.
  | { k: 'raise' };

export interface Packet {
  v: 1;
  from: number;
  name: string;
  /** Counts the packets, so that a late one is thrown away. */
  n: number;
  hero: HeroRow;
  /** The last deed heard from each friend. */
  ack: Record<number, number>;
  /** The number of the last deed done, sent or not. */
  top: number;
  deeds: [id: number, to: number, deed: Deed][];
  place?: Place;
  foes?: FoeRow[];
  boss?: [id: number, phase: number, floor: number] | null;
  pace?: number;
}

/** The road between friends. What is sent reaches all the others, or gets lost. */
export interface Link {
  send(packet: string): void;
  receive: (packet: string) => void;
  close(): void;
}

export interface Friend {
  id: number;
  name: string;
  /** Drawn and aimed at like any hero. `hp` is a share of 1 here. */
  hero: Player;
  goal: { x: number; y: number; z: number };
  rank: number;
  /** Seconds since the last word. */
  silence: number;
  /** In a storm or a duel, where no foe follows. */
  busy: boolean;
  packet: number;
  heard: number;
  confirmed: number;
}

const r2 = (n: number) => Math.round(n * 100) / 100;
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const kindOk = (k: string): k is EnemyKind => Object.hasOwn(ENEMIES, k);
const finite = (...n: unknown[]) => n.every((x) => typeof x === 'number' && Number.isFinite(x));

export class Party {
  readonly friends = new Map<number, Friend>();
  /** The friend being raised, and the seconds left. */
  raising: { id: number; left: number } | null = null;
  place: Place | null = null;
  /** How fast time runs for the foes, as the host says. */
  pace = 1;
  private count = 1;
  private deed = 0;
  private sent = 0;
  private wait = 0;
  private slowed = 0;
  private slowWait = 0;
  private outbox: [id: number, to: number, deed: Deed][] = [];
  private inbox: Packet[] = [];
  private readonly told = new Set<number>();
  /** Whom each foe is after, and what makes it so. */
  private readonly minds = new Map<number, { eye: number; wounds: Record<number, number>; dared: number; since: number }>();
  /** Size of the last packet, for measuring. */
  bytes = 0;

  constructor(readonly role: 'host' | 'guest', readonly id: number, readonly name: string, private readonly link: Link) {
    link.receive = (raw) => {
      const p = readPacket(raw);
      if (p && p.from !== this.id) this.inbox.push(p);
    };
  }

  /** Takes a world into the party. A guest's has to stand in the host's place already. */
  join(w: World) {
    w.party = this;
    w.apart(this.id);
    if (this.role === 'guest') {
      w.enemies = [];
      w.strikes = [];
    }
  }

  leave(w: World) {
    this.link.close();
    w.party = null;
  }

  tell(deed: Deed, to = 0) {
    // Nobody is there to hear it, and a friend who comes later is told how things stand.
    if (this.friends.size) this.outbox.push([++this.deed, to, deed]);
  }

  /** Friends who are here and on their feet. */
  standing() {
    return [...this.friends.values()].filter((f) => f.silence < PARTY.lost && f.hero.state !== 'dead');
  }

  get present() {
    return [...this.friends.values()].filter((f) => f.silence < PARTY.lost).length + 1;
  }

  /** How many times the health of one hero's foe this one has. */
  swell(boss: boolean) {
    return 1 + (boss ? PARTY.boss : PARTY.common) * (this.count - 1);
  }

  /** The host's height, at which everybody fights. */
  get height() {
    return this.role === 'guest' ? this.place : null;
  }

  // ---- whom a foe goes for -------------------------------------------------

  private mind(e: Enemy) {
    let m = this.minds.get(e.id);
    if (!m) this.minds.set(e.id, (m = { eye: this.id, wounds: {}, dared: 0, since: -99 }));
    return m;
  }

  /** The hero this foe is after. Null when nobody is left for it. */
  target(w: World, e: Enemy): Player | null {
    if (e === w.duel?.enemy) return w.player;
    const m = this.mind(e);
    const open: [number, Player][] = [];
    if (w.player.state !== 'dead' && !w.tribulation && !w.duel) open.push([this.id, w.player]);
    for (const f of this.standing()) if (!f.busy) open.push([f.id, f.hero]);
    const now = open.find(([id]) => id === m.eye);
    // It makes up its mind between two blows, never in the middle of one.
    if (now && e.state !== 'idle' && e.state !== 'chase') return now[1];
    if (!open.length) return null;
    const all = Object.values(m.wounds).reduce((a, b) => a + b, 0);
    let best = open[0];
    let most = -Infinity;
    for (const o of open) {
      const [id, p] = o;
      const others = w.enemies.filter((x) => x !== e && x.state === 'windup' && this.minds.get(x.id)?.eye === id).length;
      const score = 1 / (1 + dist2(e.x, e.z, p.x, p.z) / 6) + (all > 0 ? (0.4 * (m.wounds[id] ?? 0)) / all : 0) + (id === m.eye ? 0.3 : 0)
        + (m.dared === id && w.time - m.since < 4 ? 0.6 : 0) - 0.25 * others - (p.state === 'fly' ? 1 : 0);
      if (score > most) {
        most = score;
        best = o;
      }
    }
    m.eye = best[0];
    return best[1];
  }

  /** The nearest hero's distance, however far the host is. */
  nearest(w: World, x: number, z: number) {
    return Math.min(dist2(x, z, w.player.x, w.player.z), ...this.standing().map((f) => dist2(x, z, f.hero.x, f.hero.z)));
  }

  remember(e: Enemy, by: number, damage: number) {
    const m = this.mind(e);
    for (const id in m.wounds) m.wounds[id] *= 0.85;
    m.wounds[by] = (m.wounds[by] ?? 0) + damage;
  }

  dare(w: World, e: Enemy, by: number) {
    Object.assign(this.mind(e), { dared: by, since: w.time });
  }

  /** Whether a rest may bring this camp back: not under the feet of a friend. */
  alone(x: number, z: number) {
    return this.standing().every((f) => dist2(x, z, f.hero.x, f.hero.z) > PARTY.camp);
  }

  // ---- down and up ---------------------------------------------------------

  /** Seconds that the fallen wait before they wake at a shrine. */
  breath(w: World) {
    if (this.present < 2) return 2.6;
    return w.boss || !this.standing().length ? Infinity : PARTY.breath;
  }

  /** A fallen friend within reach. */
  fallen(w: World): Friend | null {
    const p = w.player;
    for (const f of this.friends.values()) if (f.hero.state === 'dead' && f.silence < PARTY.lost && dist2(p.x, p.z, f.hero.x, f.hero.z) < PARTY.reach && Math.abs(p.y - f.hero.y) < 2.5) return f;
    return null;
  }

  private stepRaise(w: World) {
    const r = this.raising;
    if (!r) return;
    const p = w.player;
    const f = this.friends.get(r.id);
    if (!f || f.hero.state !== 'dead' || p.state !== 'move' || Math.hypot(p.vx, p.vz) > 2.5 || this.fallen(w) !== f) {
      this.raising = null;
      return;
    }
    if ((r.left -= TICK) > 0) return;
    this.raising = null;
    p.hp = Math.max(1, p.hp - w.realm.hp * PARTY.cost);
    this.tell({ k: 'raise' }, f.id);
    w.emit({ type: 'notice', text: `You lend ${f.name} your breath.` });
  }

  // ---- every tick ----------------------------------------------------------

  /** At the start of a tick: hears what has come in. */
  before(w: World) {
    for (const f of this.friends.values()) {
      f.silence += TICK;
      const { hero: h, goal } = f;
      if (f.silence > 0.5) continue;
      h.t += TICK;
      for (const c of ['x', 'y', 'z'] as const) {
        goal[c] += h[`v${c}`] * TICK;
        h[c] = Math.abs(goal[c] - h[c]) > 4 ? goal[c] : damp(h[c], goal[c], 14, TICK);
      }
    }
    for (const p of this.inbox.splice(0)) this.hear(w, p);
    const n = this.present;
    if (n !== this.count) {
      const [a, b] = [this.swell(false), this.swell(true)];
      this.count = n;
      if (this.role === 'host') for (const e of w.enemies) {
        const k = e === w.boss?.enemy ? this.swell(true) / b : this.swell(false) / a;
        if (e === w.duel?.enemy || e.state === 'dead') continue;
        e.maxHp = Math.round(e.maxHp * k);
        e.hp *= k;
      }
    }
    this.slowWait -= TICK;
  }

  /** At the end of a tick: says what has changed. */
  after(w: World) {
    this.stepRaise(w);
    // The host's own slow time is set where it happens. A guest's has to be passed on.
    if (this.role === 'guest' && w.slow > this.slowed + TICK) this.tell({ k: 'slow', s: r2(w.slow) });
    this.slowed = w.slow;
    if (this.role === 'host') this.watch(w);
    if (--this.wait > 0) return;
    this.wait = PARTY.every;
    this.speak(w);
  }

  /** May time slow now? */
  maySlow() {
    if (this.slowWait > 0) return false;
    this.slowWait = PARTY.slowEvery;
    return true;
  }

  /** New strikes and shots, and those called off. */
  private watch(w: World) {
    const now = new Set<number>();
    for (const s of w.strikes) {
      // Lightning belongs to the storm of the one who sits in it.
      if (s.owner === 0) continue;
      now.add(s.id);
      if (!this.told.has(s.id)) this.tell({ k: 'strike', s: { ...s, x: r2(s.x), y: r2(s.y), z: r2(s.z), yaw: r3(s.yaw), warn: r3(s.warn), t: r3(s.t), damage: r2(s.damage) } });
    }
    for (const s of w.shots) {
      now.add(s.id);
      if (!this.told.has(s.id) && !s.ghost) this.tell({ k: 'shot', s: { ...s, x: r2(s.x), y: r2(s.y), z: r2(s.z), vx: r2(s.vx), vy: r2(s.vy), vz: r2(s.vz), damage: r2(s.damage), hit: [] } });
    }
    this.told.clear();
    for (const id of now) this.told.add(id);
    // Everyone down: the painting begins again at the shrine.
    if (this.present > 1 && w.player.state === 'dead' && w.player.t > 2.6 && !this.standing().length) {
      this.tell({ k: 'wipe' });
      w.wake();
    }
    for (const id of this.minds.keys()) if (!w.enemies.some((e) => e.id === id)) this.minds.delete(id);
  }

  private speak(w: World) {
    const p = w.player;
    const flags = (p.grounded ? 1 : 0) | (p.onWater ? 2 : 0) | (p.sprinting ? 4 : 0) | (w.tribulation || w.duel ? 8 : 0);
    const packet: Packet = {
      v: 1, from: this.id, name: this.name, n: ++this.sent, ack: {}, top: this.deed, deeds: [],
      hero: [p.state, r2(p.x), r2(p.y), r2(p.z), r2(p.vx), r2(p.vy), r2(p.vz), r3(p.yaw), r3(p.t), r3(p.hp / w.realm.hp), p.combo, p.technique, p.jumps, p.side, flags, p.realm, p.rank],
    };
    for (const f of this.friends.values()) packet.ack[f.id] = f.heard;
    if (this.role === 'host') {
      packet.place = placeOf(w);
      packet.pace = r3(w.pace);
      packet.boss = w.boss ? [w.boss.enemy.id, w.boss.phase, r2(w.boss.floor)] : null;
      const far = (e: Enemy) => (e === w.boss?.enemy ? 0 : Math.min(Infinity, ...[...this.friends.values()].map((f) => dist2(e.x, e.z, f.hero.x, f.hero.z))));
      packet.foes = w.enemies.map((e) => [far(e), e] as const).filter(([d, e]) => d < PARTY.sight && e.t < 9e3 && !e.gone).sort((a, b) => a[0] - b[0]).slice(0, PARTY.foes)
        .map(([, e]) => [e.id, e.kind, r2(e.x), r2(e.y), r2(e.z), r3(e.yaw), r2(e.vx), r2(e.vz), Math.round(e.hp), e.maxHp, e.state, r2(e.t), e.attack?.name ?? 0, r3(e.windup), e.rank, r2(e.tough), (e.alert ? 1 : 0) | (e.leaving ? 2 : 0) | (e.outline ? 4 : 0)]);
    }
    // Deeds go in order, as many as fit. The rest waits for the next packet.
    const known = [...this.friends.values()].filter((f) => f.silence < 60);
    this.outbox = known.length ? this.outbox.filter(([id]) => known.some((f) => f.confirmed < id)) : [];
    let size = JSON.stringify(packet).length;
    while (size > PARTY.size && packet.foes?.length) size -= JSON.stringify(packet.foes.pop()).length + 1;
    for (const d of this.outbox) {
      size += JSON.stringify(d).length + 1;
      if (size > PARTY.size) break;
      packet.deeds.push(d);
    }
    const raw = JSON.stringify(packet);
    this.bytes = raw.length;
    this.link.send(raw);
  }

  // ---- what others say -----------------------------------------------------

  private hear(w: World, p: Packet) {
    let f = this.friends.get(p.from);
    if (!f) {
      if (this.friends.size >= 3) return;
      // Deeds from before we met are none of our business.
      f = { id: p.from, name: p.name, hero: structuredClone(w.player), goal: { x: p.hero[1], y: p.hero[2], z: p.hero[3] }, rank: 0, silence: 0, busy: false, packet: 0, heard: p.top, confirmed: this.deed };
      [f.hero.x, f.hero.y, f.hero.z] = [p.hero[1], p.hero[2], p.hero[3]];
      this.friends.set(f.id, f);
      w.emit({ type: 'notice', text: `${f.name} is here.` });
    }
    if (p.n <= f.packet) return;
    f.packet = p.n;
    f.silence = 0;
    f.confirmed = Math.max(f.confirmed, p.ack[this.id] ?? 0);
    this.see(f, p.hero);
    if (p.place && this.role === 'guest') this.place = p.place;
    for (const [id, to, deed] of p.deeds) {
      if (id <= f.heard) continue;
      f.heard = id;
      if (to && to !== this.id) continue;
      if (this.role === 'host') this.obey(w, f, deed);
      else if (p.place) this.follow(w, deed);
      if (deed.k === 'raise' && w.player.state === 'dead') w.stand(PARTY.gives);
    }
    if (this.role === 'guest' && p.foes && p.place?.region === w.region.id) this.mirror(w, p);
  }

  private see(f: Friend, h: HeroRow) {
    const p = f.hero;
    const was = p.state;
    p.state = h[0] as Player['state'];
    f.goal = { x: h[1], y: h[2], z: h[3] };
    [p.vx, p.vy, p.vz, p.yaw] = [h[4], h[5], h[6], h[7]];
    if (was !== p.state || Math.abs(p.t - h[8]) > 0.15) p.t = h[8];
    [p.hp, p.combo, p.technique, p.jumps, p.side] = [h[9], h[10], h[11], h[12], h[13]];
    p.grounded = !!(h[14] & 1);
    p.onWater = !!(h[14] & 2);
    p.sprinting = !!(h[14] & 4);
    f.busy = !!(h[14] & 8);
    p.realm = clamp(Math.floor(h[15]), 0, REALMS.length - 1);
    p.rank = f.rank = h[16];
  }

  /** The host carries out what a guest has done to a foe. */
  private obey(w: World, f: Friend, d: Deed) {
    if (d.k === 'slow') {
      if (this.maySlow()) w.slow = Math.max(w.slow, Math.min(d.s, 2));
      return;
    }
    if (!('e' in d)) return;
    const e = w.enemies.find((x) => x.id === d.e);
    if (!e || e.state === 'dead' || e === w.duel?.enemy) return;
    switch (d.k) {
      case 'wound': w.wound(e, d.d, d.p, d.h, f.id); break;
      case 'jolt': this.dare(w, e, f.id); w.jolt(e, d.p, d.f === true); break;
      case 'lift': w.lift(e); break;
      case 'hold': if (w.kneels(e)) { e.state = 'stagger'; e.t = Math.min(e.t, 0.1); } break;
      case 'release': if (e.state === 'stagger') { e.state = 'chase'; e.t = 0; e.rest = 1.2; } break;
      case 'push': e.vx += d.x; e.vz += d.z; break;
      case 'spare': if (e.state !== 'yield') giveUp(w, e); e.leaving = true; e.t = 0; break;
    }
  }

  /** A guest lives through what happens in the host's painting. */
  private follow(w: World, d: Deed) {
    // A blow takes the same share of everybody's health.
    const share = REALMS[w.player.realm].hp / REALMS[this.place!.realm].hp;
    switch (d.k) {
      case 'strike': w.strikes.push({ ...d.s, damage: d.s.damage * share }); break;
      case 'drop': w.strikes = w.strikes.filter((s) => s.owner !== d.e); break;
      case 'shot': w.shots.push({ ...d.s, damage: d.s.damage * share, ghost: d.s.friendly, way: undefined, hit: [] }); break;
      case 'struck': {
        const e = w.enemies.find((x) => x.id === d.e);
        // Your own hits were shown when you struck.
        if (e && d.by !== this.id) w.emit({ type: 'hit', x: e.x, y: e.y + ENEMIES[e.kind].height * 0.6, z: e.z, damage: d.d, shown: d.n, heavy: d.h, enemy: e.id, killed: false, by: this.friends.get(d.by)?.hero ?? w.player });
        break;
      }
      case 'fell': {
        const e = w.enemies.find((x) => x.id === d.e);
        if (!e || e.state === 'dead') break;
        e.state = 'dead';
        e.t = 0;
        w.strikes = w.strikes.filter((s) => s.owner !== e.id);
        w.emit({ type: 'hit', x: e.x, y: e.y + ENEMIES[e.kind].height * 0.6, z: e.z, damage: 0, shown: 0, heavy: true, enemy: e.id, killed: true, by: w.player });
        w.reward(e, d.boss);
        break;
      }
      case 'boss': w.toArena(); w.emit({ type: 'bossStart' }); break;
      case 'won': w.winBoss(); break;
      case 'wipe': w.wake(); break;
      case 'travel': w.travel(d.to); break;
      case 'beacon': w.litBeacons.add(d.id); break;
    }
  }

  /** Foes as the host last saw them. */
  private mirror(w: World, p: Packet) {
    this.pace = p.pace ?? 1;
    const seen = new Set<number>();
    for (const f of p.foes!) {
      const [id, kind, x, y, z, yaw, vx, vz, hp, maxHp, state, t, attack, windup, rank, tough, flags] = f;
      if (!kindOk(kind)) continue;
      seen.add(id);
      let e = w.enemies.find((o) => o.id === id);
      const now = state as EnemyState;
      if (!e) {
        if (now === 'dead') continue;
        e = { id, kind, tier: 0, rank, outline: false, tough, brawn: 1, maxHp, x, y, z, vx, vy: 0, vz, yaw, homeX: x, homeY: y, homeZ: z, state: now, t, hp, poise: 0, attack: null, windup, rest: 1, strafe: 1, alert: false, dash: 0, steady: 0 };
        w.enemies.push(e);
      }
      // The end of a foe is told as a deed, so that nobody misses what it teaches.
      if (e.state === 'dead' || now === 'dead') continue;
      const turned = e.state !== now || (attack !== 0 && e.attack?.name !== attack);
      e.attack = attack ? ENEMIES[kind].attacks.find((a) => a.name === attack) ?? null : null;
      if ((now === 'windup' || now === 'recover') && !e.attack) continue;
      Object.assign(e, { state: now, homeX: x, homeY: y, homeZ: z, vx, vz, hp, maxHp, windup, rank, tough, outline: !!(flags & 4), leaving: !!(flags & 2) });
      if (turned || Math.abs(e.t - t) > 0.2) e.t = t;
      e.face = yaw;
      if (!e.alert && flags & 1) w.emit({ type: 'alert', enemy: id });
      e.alert = !!(flags & 1);
      if (!turned) continue;
      if (now === 'windup') w.emit({ type: 'windup', enemy: id, name: e.attack!.name });
      if (now === 'stagger') w.emit({ type: 'stagger', enemy: id });
      if (now === 'lifted') w.emit({ type: 'lifted', enemy: id });
      // Whoever stands before one on the knees holds the stroke, so that a running combo does not kill him.
      if (now === 'yield' && !e.leaving && dist2(e.x, e.z, w.player.x, w.player.z) < MERCY.reach + 1) [w.player.stay, w.player.wantAttack] = [MERCY.stay, 0];
    }
    w.enemies = w.enemies.filter((e) => e.state === 'dead' || seen.has(e.id));
    const at = p.boss && w.enemies.find((e) => e.id === p.boss![0]);
    if (at && p.boss) {
      if (w.boss && p.boss[1] > w.boss.phase) w.emit({ type: 'bossPhase', phase: p.boss[1] });
      w.boss = { enemy: at, phase: p.boss[1], floor: p.boss[2] };
    } else w.boss = null;
  }

  /** Between two packets the copies go on the way they went. `home` holds the last place heard of, and `face` the way it looked. */
  drift(w: World, e: Enemy, dt: number) {
    e.t += dt;
    if (e.state === 'dead') return;
    e.homeX += e.vx * dt;
    e.homeZ += e.vz * dt;
    if (dist2(e.x, e.z, e.homeX, e.homeZ) > 5) [e.x, e.y, e.z] = [e.homeX, e.homeY, e.homeZ];
    e.x = damp(e.x, e.homeX, 14, dt);
    e.y = damp(e.y, e.homeY, 14, dt);
    e.z = damp(e.z, e.homeZ, 14, dt);
    e.yaw = dampAngle(e.yaw, e.face ?? e.yaw, 14, dt);
    if (e.state === 'windup' && e.t < e.windup * 0.65) follow(w, e);
  }
}

/** Strangers may send anything, so only what has the right shape gets in. */
export function readPacket(raw: string): Packet | null {
  if (raw.length > 16384) return null;
  try {
    const p = JSON.parse(raw) as Packet;
    if (p.v !== 1 || !finite(p.from, p.n, p.top) || typeof p.name !== 'string' || !Array.isArray(p.hero) || !Array.isArray(p.deeds) || !p.ack) return null;
    if (typeof p.hero[0] !== 'string' || !finite(...p.hero.slice(1)) || p.hero.length !== 17) return null;
    if (p.foes && !p.foes.every((f) => Array.isArray(f) && f.length === 17 && finite(f[0], ...f.slice(2, 10), f[11], f[13], f[14], f[15], f[16]))) return null;
    if (!p.deeds.every((d) => Array.isArray(d) && finite(d[0], d[1]) && typeof d[2]?.k === 'string' && deedOk(d[2]))) return null;
    p.name = p.name.replace(/[^\p{L}\p{N} '_-]/gu, '').slice(0, 16) || 'Friend';
    return p;
  } catch {
    return null;
  }
}

function deedOk(d: Deed) {
  if (d.k === 'wound') return finite(d.e, d.d, d.p) && d.d >= 0;
  if (d.k === 'jolt') return finite(d.e, d.p);
  if (d.k === 'push') return finite(d.e, d.x, d.z);
  if (d.k === 'slow') return finite(d.s);
  if (d.k === 'strike') return finite(d.s?.id, d.s.x, d.s.y, d.s.z, d.s.yaw, d.s.size, d.s.spread, d.s.t, d.s.warn, d.s.damage, d.s.owner);
  if (d.k === 'shot') return finite(d.s?.id, d.s.x, d.s.y, d.s.z, d.s.vx, d.s.vy, d.s.vz, d.s.damage, d.s.radius, d.s.life);
  return true;
}

export const placeOf = (w: World): Place => ({
  region: w.region.id, fallen: [...w.fallen], beacons: [...w.litBeacons], shrine: w.shrine, depth: w.depth, twist: w.twist, realm: w.player.realm, rank: w.player.rank,
});

const EMPTY: Save = { version: 1, realm: 0, essence: 0, herbs: 2, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0 };

/** The save a guest's World starts from: their own hero in the host's place. */
export const visit = (own: Save | null, at: Place): Save => {
  const base = own ?? EMPTY;
  return { ...base, met: true, rank: base.rank ?? undefined, region: at.region, fallen: at.fallen, bossDown: at.fallen.includes('valley'), beacons: at.beacons, shrine: at.shrine, depth: at.depth, twist: at.twist };
};

/** What a guest takes home: everything about the hero, and nothing of the host's painting. */
export const goHome = (own: Save | null, now: Save): Save => {
  const base = own ?? { ...EMPTY, met: false };
  return { ...now, region: base.region, fallen: base.fallen, bossDown: base.bossDown, beacons: base.beacons, shrine: base.shrine, met: base.met, depth: base.depth, twist: base.twist, recent: base.recent, fresh: base.fresh, time: base.time };
};
