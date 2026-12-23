import { begForLife, begging, lastOfBand, MERCY, spare } from './mercy';
import { angleDelta, clamp, dist2, makeRng, yawTo, type Rng } from './math';
import { type Arena, type Beacon, type EnemyKind, type Lamp, type Npc, type Region } from './level';
import { REGIONS } from './regions';
import { type Bamboo, Land } from './terrain';
import { isMaster, mastersOf, stepDuel, winDuel, type Duel, type ManualId, type MasterNpc } from './duels';
import { AIR, ART, BOSS_PHASES, ECHO, ENEMIES, GLOW, FINISH, INSIGHT, INTENT, LINE, PAINT, RANKING, REALMS, REEL, STEADY, type Realm, RISE, SHADOW, SPARED, TECHNIQUES, TICK, TIER, TRIBULATION } from './tuning';
import type { Enemy, GameEvent, Input, Painted, Player, Save, Shot, Strike } from './types';
import { atGate, edge, might, need as insightNeed, PER_TIER, place, RANKS, lesson, levelEffort, stepInto, TOP } from './cultivation';
import { soundWays, WAY, WAYS, type WayId, wayOpen } from './ways';
import { stepTrial, trialRadius, TRIALS } from './trials';
import { BREATH, EDGELESS, FRESH, GUESTS, NATIVE, THUNDER, twistOf, type TwistId } from './twists';
import { bonus, circuitPlaces, combine, soundCircuit, noVessels, pointsAt, sound, spent, VESSEL_COUNT, VESSEL_MAX, type Bonus } from './meridians';
import { bufferInput, damagePlayer, stepPlayer } from './player';
import { castShadow } from './arts';
import { stepEnemy } from './enemies';
import { ALL_STONES, STONES, type Stone } from '../lore/stones';
import { talk } from './story';
import { type Friend, type Party, PARTY } from './party';

export const WATER = 0;
const WAKE_DISTANCE = 85;

export interface Tribulation {
  t: number;
  dur: number;
  next: number;
  shrine: number;
  count: number;
  /** It guards the next tier of the ladder, and not a realm. */
  gate: boolean;
  /** Which of the TRIALS it is, and where the player has been lately. */
  trial: number;
  trail: { x: number; z: number }[];
}

export interface Boss {
  enemy: Enemy;
  phase: number;
  /** Radius of the arena that is still painted. */
  floor: number;
}

/** A draft is only outlines, except around the moment he strikes and while he reels. */
export function solid(e: Enemy) {
  if (!e.outline) return true;
  if (e.state === 'windup') return e.t > e.windup * 0.5;
  if (e.state === 'recover') return e.t < e.attack!.recover * 0.7;
  return e.state === 'stagger' || e.state === 'lifted' || e.state === 'dead';
}

/** The buttons that count once, on the tick when they go down, and that nothing else remembers. */
const PRESSES = ['heal', 'interact', 'fly', 'echo', 'paint', 'art', 'guard'] as const;

export class World {
  land: Land;
  readonly rng: Rng;
  readonly player: Player;
  enemies: Enemy[] = [];
  strikes: Strike[] = [];
  shots: Shot[] = [];
  events: GameEvent[] = [];
  tribulation: Tribulation | null = null;
  boss: Boss | null = null;
  /** Bridges of ink that have not run yet. */
  painted: Painted[] = [];
  private late: Partial<Input> = {};
  /** Seconds left of slowed time. */
  slow = 0;
  /** The path of a flash or a Last Stroke. */
  way: { x: number; y: number; z: number; to: { x: number; y: number; z: number } } | null = null;
  /** The sketched way has led up to the boss once, and its ink stays from the next try on. */
  private known: MasterNpc[] | null = null;
  private climbed = false;
  /** The way through the air while stepping to a lamp. */
  echo: { x: number; y: number; z: number; to: Lamp; seconds: number } | null = null;
  /** Regions whose boss is beaten. */
  readonly fallen = new Set<Region['id']>();
  met = false;
  /** Crossing swords with a hidden master, who is one of `masters` the rest of the time. */
  duel: Duel | null = null;
  readonly manuals = new Set<ManualId>();
  /** Whose heads were trodden on since the player last stood on the ground. */
  readonly trodden = new Set<number>();
  /** Which way the player looks. */
  look = 0;
  /** The last shrine rested at, or -1 for the village. */
  shrine = -1;
  time = 0;
  /** Seconds the whole world holds still after a solid hit. */
  freeze = 0;
  /** Seconds until the ferry lands on the other side. */
  crossing: { to: Region['id']; left: number } | null = null;
  readonly litBeacons = new Set<number>();
  readonly takenLotuses = new Set<number>();
  readonly takenHerbs = new Set<number>();
  /** Inscriptions that have been read, by id. */
  readonly read = new Set<string>();
  /** Last dry footing, for climbing out of water. */
  safe = { x: 0, y: 0, z: 0 };
  /** When each enemy was last run into by a rider. */
  readonly rammed = new Map<number, number>();
  /** How often each person has been spoken to. */
  readonly talked = new Map<string, number>();
  /** The tier that each person has last wished the player well for, and the tier that the player came with. */
  readonly hailed = new Map<string, number>();
  arrivedAs = 0;
  private nextId = 1;
  /** Levels deep that beaten regions are painted, or null for as they were. */
  depth: number | null = null;
  /** The rule that the repainted regions follow. */
  twist: TwistId | null = null;
  recent: string[] = [];
  /** This painting is not one of the last few. */
  fresh = false;
  /** Where an Ink Shadow was left, to burst or to be fought. */
  burst: { x: number; y: number; z: number } | null = null;
  decoy: { x: number; y: number; z: number; left: number } | null = null;
  /** The Last Stroke under way was begun unseen. */
  sneaking = false;
  private thunder = THUNDER.every;
  readonly deepest: Partial<Record<Region['id'], number>> = {};
  /** The boss of a deeper painting comes back once for every rest. */
  private rematch = false;
  private toppling = false;
  /** Everything besides the vessels that makes the player stronger, such as birth or a pill, adds itself here. */
  readonly gifts: (() => Partial<Bonus>)[] = [];
  /** Friends in the same painting, or null alone. */
  party: Party | null = null;
  private stats!: { realm: Realm; bonus: Bonus };

  constructor(seed = 1, save?: Save) {
    this.rng = makeRng(seed);
    this.land = Land.of(REGIONS[save?.region ?? 'valley']);
    this.player = {
      x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: this.region.spawn.yaw, grounded: true, onWater: false, state: 'move', t: 0,
      hp: 0, qi: 0, realm: 0, glow: 0, rank: 0, insight: 0, vessels: noVessels(), circuit: [], ways: WAYS.map(() => -1), charge: 0, chain: 0, chainFor: 0, quick: 0, mountainWait: 0, guardRest: 9, clung: false, herbs: 2, combo: 0, technique: 0, jumps: 0, guardAge: 9, guarding: false, ease: 0, stay: 0, weave: 0, next: 0, carry: 0, swift: 0, stem: -1, hold: 0, bendX: 0, bendZ: 0, flung: false, bough: -1, sprinting: false,
      wantJump: 0, wantAttack: 0, wantDodge: 0, coyote: 0, float: 0, dodgeWait: 0, fromX: 0, fromZ: 0, flash: 0, mark: 0, shadowWait: 0, held: 0, air: 0, heads: 0, glide: 0, ground: 0, walls: 0, wallX: 0, wallZ: 0, side: 0, finishWait: 0, intent: 0, echoWait: 0, paintWait: 0, safeTime: 0, done: false,
    };
    if (save) {
      this.player.realm = clamp(save.realm, 0, REALMS.length - 1);
      this.player.herbs = save.herbs;
      this.shrine = save.shrine;
      this.bossDown = save.bossDown;
      this.met = save.met;
      this.time = save.time;
      const p = this.player;
      p.rank = clamp(Math.floor(Math.max(RANKING.realm[p.realm], save.rank ?? RANKING.floor[save.region ?? 'valley'])), 0, TOP);
      this.arrivedAs = place(p.rank).tier;
      p.insight = Math.max(0, save.insight ?? 0);
      p.vessels = sound(save.vessels, p.rank);
      p.circuit = soundCircuit(save.circuit, p.vessels, p.rank);
      p.ways = soundWays(save.ways, p.rank);
      this.depth = save.depth ?? null;
      this.twist = twistOf(save.twist ?? null)?.id ?? null;
      this.fresh = save.fresh === true;
      this.recent = Array.isArray(save.recent) ? save.recent.slice(-FRESH.kept) : [];
      Object.assign(this.deepest, save.deepest);
      for (const id of save.fallen ?? []) this.fallen.add(id);
      for (const id of save.lotuses) this.takenLotuses.add(id);
      for (const id of save.beacons ?? []) this.litBeacons.add(id);
      for (const id of save.manuals ?? []) if (isMaster(id)) this.manuals.add(id);
      for (const s of ALL_STONES) if (save.read?.includes(s.id)) this.read.add(s.id);
    }
    this.placeAtShrine();
  }

  get region(): Region {
    return this.land.region;
  }

  get masters() {
    return (this.known ??= mastersOf(this.region.id));
  }

  get terrain() {
    return this.land.terrain;
  }

  get grove() {
    return this.land.grove;
  }

  /** The valley's boss, whose end opens the ferry. */
  get bossDown() {
    return this.fallen.has('valley');
  }

  set bossDown(down: boolean) {
    if (down) this.fallen.add('valley');
    else this.fallen.delete('valley');
  }

  /** Leaves for another region and arrives at its landing. */
  travel(id: Region['id']) {
    this.climbed = false;
    if (this.party) {
      this.enemies = [];
      if (!this.guest) this.party.tell({ k: 'travel', to: id });
    }
    this.land = Land.of(REGIONS[id]);
    this.shrine = -1;
    this.player.yaw = this.region.spawn.yaw;
    this.placeAtShrine();
    this.emit({ type: 'travel', region: id });
  }

  /** How fast time runs for everyone but the player. */
  get pace() {
    const { state } = this.player;
    if (this.party) {
      // Foes slow down for everybody, and a stroke that slows only its victim holds up nobody else.
      const own = this.slow > 0 ? SHADOW.pace : state === 'art' && !this.tribulation ? 0.5 : 1;
      return this.guest ? Math.min(own, this.party.pace) : own;
    }
    return this.tribulation ? 1 : state === 'finish' ? FINISH.pace : state === 'art' ? ART.pace : this.slow > 0 ? SHADOW.pace : 1;
  }

  gainIntent(n: number) {
    const p = this.player;
    if (p.realm < INTENT.realm || p.intent >= INTENT.full || p.state === 'art') return;
    p.intent = Math.min(INTENT.full, p.intent + n * this.bonus.intent);
    if (p.intent >= INTENT.full) this.emit({ type: 'intentFull' });
  }

  /** The rank at which this realm can end, or Infinity where rank is not what it takes. */
  get ripe() {
    const s = this.region.shrines[this.goalShrine];
    return !s || s.beacons ? Infinity : RANKING.realm[this.player.realm + 1];
  }

  /** The next breakthrough of either kind: its rank, whether it is one of the realm, and 0..1 of the way there. */
  get ahead() {
    const { rank, realm } = this.player;
    const tier = Math.floor(rank / PER_TIER) * PER_TIER;
    const to = Math.min(this.ripe, tier + PER_TIER, TOP);
    const from = Math.max(tier, rank >= RANKING.realm[realm] ? RANKING.realm[realm] : 0);
    const share = this.canBreakThrough || to <= rank ? 1 : Math.min(1, (rank - from + this.rankFill) / (to - from));
    return { from, to, realm: to === this.ripe || this.canBreakThrough, share };
  }

  /** The wind blows over the Inkstone until its boss is beaten. */
  get windy() {
    return !!this.region.wind && !this.fallen.has(this.region.id);
  }

  /** The current realm, with what the vessels add to it. */
  get realm() {
    return this.stats.realm;
  }

  get bonus() {
    return this.stats.bonus;
  }

  /** Works out again what realm, vessels and gifts give. Call it after a gift has changed. */
  measure() {
    const b = combine(bonus(this.player.vessels, this.player.circuit), ...this.gifts.map((g) => g()));
    const r = REALMS[this.player.realm];
    this.stats = { bonus: b, realm: { ...r, hp: Math.round(r.hp * b.hp), qi: Math.round(r.qi * b.qi) } };
  }

  /** Vessels that the realms have opened so far. */
  get openVessels() {
    return Math.min(VESSEL_COUNT, this.player.realm + 1);
  }

  /** Points that can still be put into vessels. */
  get points() {
    return pointsAt(this.player.rank) - spent(this.player.vessels);
  }

  /** Puts points into a vessel, as many as there are and fit. */
  fill(vessel: number, n = 1) {
    const v = this.player.vessels;
    if (vessel >= this.openVessels || this.inCombat) return;
    v[vessel] += Math.max(0, Math.min(n, this.points, VESSEL_MAX - v[vessel]));
    this.relink();
    this.measure();
  }

  /** Spreads what is left evenly over the open vessels. */
  fillEvenly() {
    if (this.inCombat) return;
    const v = this.player.vessels;
    for (let n = this.points; n > 0; n--) {
      let least = 0;
      for (let i = 1; i < this.openVessels; i++) if (v[i] < v[least]) least = i;
      if (v[least] >= VESSEL_MAX) break;
      v[least]++;
    }
    this.relink();
    this.measure();
  }

  empty() {
    if (this.inCombat) return;
    this.player.vessels = noVessels();
    this.relink();
    this.measure();
    this.player.hp = Math.min(this.player.hp, this.realm.hp);
    this.player.qi = Math.min(this.player.qi, this.realm.qi);
  }

  /** In a friend's painting, whose foes are only copies here. */
  get guest() {
    return this.party?.role === 'guest';
  }

  /** Ids made here never meet those of a friend. */
  apart(n: number) {
    this.nextId += n * 1e6;
  }

  /** Whom a foe is after. */
  heroFor(e: Enemy): Player | null {
    return this.party ? this.party.target(this, e) : this.player;
  }

  /** How much it takes to bring a foe to its knees. */
  private firm(e: Enemy) {
    return ENEMIES[e.kind].poise * (this.party && e === this.boss?.enemy ? this.party.swell(true) : 1);
  }

  /** Shakes a foe without cutting it. `floor` brings it to its knees whatever it takes. */
  jolt(e: Enemy, poise: number, floor = false) {
    if (this.guest) {
      this.party!.tell({ k: 'jolt', e: e.id, p: poise, f: floor });
      return;
    }
    this.shake(e, poise);
    if (floor || (e.poise >= this.firm(e) && e.state !== 'lifted')) this.stagger(e);
  }

  push(e: Enemy, x: number, z: number) {
    if (this.guest) this.party!.tell({ k: 'push', e: e.id, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100 });
    e.vx += x;
    e.vz += z;
  }

  /** Throws a foe into the air. */
  lift(e: Enemy) {
    if (this.guest) {
      this.party!.tell({ k: 'lift', e: e.id });
      return;
    }
    this.stagger(e);
    e.state = 'lifted';
    e.vy = RISE.lift;
    e.vx = e.vz = 0;
    this.emit({ type: 'lifted', enemy: e.id });
  }

  techniqueCost(technique: number) {
    return TECHNIQUES[technique - 1].cost * this.bonus.cost;
  }

  /** Damage of an enemy's blow, by how far its rank is from the player's. */
  force(e: Enemy, damage: number) {
    return damage * e.brawn * edge(e.rank, this.player.rank);
  }

  /** How many levels deep this region is painted now, or null when it is as the story left it. */
  get deep() {
    return this.fallen.has(this.region.id) ? this.depth : null;
  }

  get deepestAllowed() {
    return Math.min(RANKS / 3 - 1, Math.floor(this.player.rank / 3) + RANKING.reach);
  }

  /** Has the region painted anew, that many levels deep. */
  repaint(depth: number | null, twist: TwistId | null = null) {
    if (!this.fallen.has(this.region.id) || this.inCombat || this.crossing || this.player.state === 'dead') return false;
    this.depth = depth === null ? null : clamp(Math.floor(depth), 0, this.deepestAllowed);
    this.twist = depth === null || !this.knows(twist) ? null : twist;
    const now = `${this.region.id} ${this.twist ?? 'plain'}`;
    this.fresh = depth !== null && !this.recent.includes(now);
    if (depth !== null) this.recent = [...this.recent.filter((r) => r !== now), now].slice(-FRESH.kept);
    this.placeAtShrine();
    // This happens between two steps, so what the last one said is over.
    this.events = [];
    this.emit({ type: 'repaint', depth: this.depth, twist: this.twist, fresh: this.fresh });
    return true;
  }

  /** Twists are learned tier by tier. */
  knows(id: TwistId | null) {
    const t = twistOf(id);
    return !!t && this.player.rank >= t.tier * PER_TIER;
  }

  /** The rule in force here and now, or null. */
  get rule(): TwistId | null {
    return this.deep === null ? null : this.twist;
  }

  /** What foes of this painting teach beyond their rank. */
  get teaches() {
    return (this.player.glow > 0 ? GLOW.share : 1) * (this.deep === null ? 1 : (twistOf(this.twist)?.teach ?? 1) * (this.fresh ? FRESH.bonus : 1));
  }

  /** By night, a foe that has not seen the player yet. */
  unseen(e: Enemy) {
    return this.rule === 'night' && !e.alert && e.state === 'idle' && !this.boss;
  }

  /** Can a Last Stroke take this one? */
  kneels(e: Enemy) {
    return e.state === 'stagger' || this.unseen(e);
  }

  /** The rank of a foe that stands here. On the way through the story nobody is painted above the player. */
  private rankAt(kind: EnemyKind, x: number, z: number) {
    const { arena, spawn, id } = this.region;
    const boss = kind === arena?.boss;
    const way = arena ? dist2(spawn.x, spawn.z, arena.x, arena.z) : 1;
    const share = boss ? 1 : arena ? clamp(1 - dist2(x, z, arena.x, arena.z) / way, 0, 1) : 0;
    if (this.deep !== null) return Math.min(TOP, this.deep * 3 + (boss ? 2 : Math.floor(share * 2.99)));
    // A boss of the story rises to meet whoever comes, so that no lead on the ladder spoils the fight.
    if (boss) return this.player.rank;
    const [from, to] = RANKING.span[id];
    return Math.min(this.player.rank, Math.round(from + (to - from) * share));
  }

  /** What a deed teaches, as `base` foes of this rank. It carries the player up the ladder as far as the next gate. */
  gainInsight(base: number, rank = this.player.rank) {
    const p = this.player;
    if (base <= 0 || p.rank >= TOP) return;
    const amount = base * lesson(rank, p.rank) * this.bonus.insight;
    const before = p.insight;
    p.insight += amount;
    this.emit({ type: 'insight', amount });
    if (atGate(p.rank) && before < insightNeed(p.rank) && this.gateReady) this.emit({ type: 'gate' });
    this.climb();
  }

  private climb() {
    const p = this.player;
    const ready = this.canBreakThrough;
    while (p.rank < TOP && !atGate(p.rank) && p.insight >= insightNeed(p.rank)) {
      p.insight -= insightNeed(p.rank);
      p.rank++;
      this.emit({ type: 'rankUp', rank: p.rank, step: stepInto(p.rank) });
      if (this.gateReady) this.emit({ type: 'gate' });
    }
    if (!ready && this.canBreakThrough) this.emit({ type: 'full' });
  }

  /** The next tier can be broken into at any shrine. */
  get gateReady() {
    const p = this.player;
    return atGate(p.rank) && p.insight >= insightNeed(p.rank);
  }

  /** 0..1, how close the next rank is. */
  get rankFill() {
    const p = this.player;
    return p.rank >= TOP ? 1 : Math.min(1, p.insight / insightNeed(p.rank));
  }

  get inCombat() {
    return !!this.tribulation || !!this.boss || !!this.duel || this.enemies.some((e) => e.alert && e.state !== 'dead' && dist2(e.x, e.z, this.player.x, this.player.z) < 22);
  }

  get bamboo() {
    return this.grove.stems;
  }

  stemNear(x: number, z: number, r: number, not = -1) {
    let best: Bamboo | null = null;
    for (const s of this.grove.around(x, z, r)) if (s !== this.bamboo[not] && (!best || dist2(x, z, s.x, s.z) < dist2(x, z, best.x, best.z))) best = s;
    return best;
  }

  stemsAround(x: number, z: number, r: number) {
    return this.grove.around(x, z, r);
  }

  forest(x: number, z: number) {
    return this.region.forest(x, z);
  }

  id() {
    return this.nextId++;
  }

  emit(e: GameEvent) {
    this.events.push(e);
  }

  toSave(): Save {
    const p = this.player;
    return {
      version: 1, realm: p.realm, herbs: p.herbs, shrine: this.shrine,
      lotuses: [...this.takenLotuses], bossDown: this.bossDown, met: this.met, time: this.time, region: this.region.id, beacons: [...this.litBeacons], fallen: [...this.fallen], read: [...this.read], manuals: [...this.manuals],
      rank: p.rank, insight: p.insight, vessels: [...p.vessels], circuit: [...p.circuit], ways: [...p.ways], depth: this.depth, twist: this.twist, recent: [...this.recent], fresh: this.fresh, deepest: { ...this.deepest },
    };
  }

  /** Highest surface that something at height y stands on or falls to. */
  floor(x: number, z: number, y: number) {
    let best = this.terrain.height(x, z);
    for (const s of this.land.solids) {
      if (Math.abs(x - s.x) > s.reach || Math.abs(z - s.z) > s.reach) continue;
      const top = s.topAt(x, z);
      if (top !== undefined && top > best && top <= y + 0.6) best = top;
    }
    for (const b of this.painted) {
      const top = this.paintedTop(b, x, z);
      if (top !== undefined && top > best && top <= y + 0.6) best = top;
    }
    return best;
  }

  /** How much of a painted bridge is there: 0..1 as the brush crosses, and 1 until it runs. */
  drawn(b: Painted) {
    return Math.min(1, (b.t * PAINT.pace) / b.length);
  }

  private paintedTop(b: Painted, x: number, z: number) {
    const dx = (b.bx - b.ax) / b.length;
    const dz = (b.bz - b.az) / b.length;
    const along = (x - b.ax) * dx + (z - b.az) * dz;
    const across = (x - b.ax) * dz - (z - b.az) * dx;
    if (along < 0 || along > b.length * this.drawn(b) || Math.abs(across) > PAINT.width / 2) return undefined;
    return b.ay + ((b.by - b.ay) * along) / b.length;
  }

  /** Draws a bridge from the player's feet, to a rock near the line of sight if there is one, else straight on. */
  paint(yaw: number, pitch: number) {
    const p = this.player;
    let aim = yaw;
    let length: number = PAINT.length;
    let rise = clamp(Math.tan(clamp(pitch + 0.2, -1.2, 1.2)), -PAINT.rise, PAINT.rise) * length;
    let best = Infinity;
    for (const m of this.region.mesas) {
      const d = dist2(p.x, p.z, m.x, m.z);
      const reach = d - m.r + 1;
      const off = Math.abs(angleDelta(yaw, yawTo(p.x, p.z, m.x, m.z)));
      const score = off * 30 + reach;
      if (reach < 3 || reach > PAINT.reach || off > PAINT.cone || Math.abs(m.top - p.y) > reach * PAINT.aimRise || score >= best) continue;
      best = score;
      aim = yawTo(p.x, p.z, m.x, m.z);
      length = reach;
      rise = m.top - p.y;
    }
    const back = 0.7;
    const ax = p.x - Math.sin(aim) * back;
    const az = p.z - Math.cos(aim) * back;
    const bridge: Painted = {
      id: this.id(), ax, ay: p.y, az, bx: p.x + Math.sin(aim) * length, by: p.y + rise, bz: p.z + Math.cos(aim) * length, length: length + back, t: 0,
    };
    this.painted.push(bridge);
    if (this.painted.length > PAINT.most) this.fade(this.painted[0]);
    this.emit({ type: 'paint', bridge });
  }

  /** The sketched line that starts nearest to the player's feet and leads where the eyes point. */
  sketchTarget(yaw: number): { line: number; back: boolean } | null {
    const p = this.player;
    if (p.realm < LINE.realm || this.boss || this.tribulation) return null;
    let best: { line: number; back: boolean } | null = null;
    let score = Infinity;
    (this.region.sketch ?? []).forEach((s, line) => {
      if (this.painted.some((b) => b.line === line && b.t < (b.life ?? 0) - 4)) return;
      for (const back of [false, true]) {
        const [x, y, z, tx, tz] = back ? [s.bx, s.by, s.bz, s.ax, s.az] : [s.ax, s.ay, s.az, s.bx, s.bz];
        const d = dist2(p.x, p.z, x, z);
        const off = Math.abs(angleDelta(yaw, yawTo(p.x, p.z, tx, tz)));
        if (d > LINE.reach || Math.abs(p.y - y) > 3.5 || off > LINE.cone || d + off * 4 >= score) continue;
        score = d + off * 4;
        best = { line, back };
      }
    });
    return best;
  }

  /** Lays ink along a sketched line, and it holds for a while. */
  ink({ line, back }: { line: number; back: boolean }) {
    const s = this.region.sketch![line];
    const old = this.painted.find((b) => b.line === line);
    if (old) this.fade(old);
    const [ax, ay, az, bx, by, bz] = back ? [s.bx, s.by, s.bz, s.ax, s.ay, s.az] : [s.ax, s.ay, s.az, s.bx, s.by, s.bz];
    const bridge: Painted = { id: this.id(), ax, ay, az, bx, by, bz, length: dist2(ax, az, bx, bz), t: 0, life: LINE.life, line };
    this.painted.push(bridge);
    if (this.painted.length > PAINT.most) this.fade(this.painted[0]);
    this.emit({ type: 'paint', bridge });
  }

  private fade(bridge: Painted) {
    this.painted = this.painted.filter((b) => b !== bridge);
    this.emit({ type: 'faded', bridge });
  }

  /** Ground level under a beacon. */
  beaconBase(b: Beacon) {
    return b.top ?? this.terrain.height(b.x, b.z);
  }

  /** Every lamp in reach and in sight. A lit beacon counts as one. */
  echoTargets(): Lamp[] {
    const p = this.player;
    const fires = (this.region.beacons ?? []).filter((b) => this.litBeacons.has(b.id)).map((b) => ({ x: b.x, y: this.beaconBase(b) + 5.6, z: b.z }));
    return [...(this.region.lamps ?? []), ...fires].filter((l) => {
      const d = Math.hypot(l.x - p.x, l.y - p.y - 1.4, l.z - p.z);
      if (d < 5 || d > ECHO.reach) return false;
      for (let s = 1; s < d - 1; s += 1) {
        const k = s / d;
        const y = p.y + 1.4 + (l.y - p.y - 1.4) * k;
        if (this.blocked(p.x + (l.x - p.x) * k, p.z + (l.z - p.z) * k, y - 0.6, 0.6) || this.terrain.height(p.x + (l.x - p.x) * k, p.z + (l.z - p.z) * k) > y) return false;
      }
      return true;
    });
  }

  /** The lamp nearest to where the eyes point, if Echo Step could go there now. */
  echoTarget(yaw: number, pitch: number): Lamp | null {
    const p = this.player;
    if (p.realm < ECHO.realm || this.boss || this.tribulation) return null;
    let best: Lamp | null = null;
    let score = Infinity;
    for (const l of this.echoTargets()) {
      const flat = dist2(p.x, p.z, l.x, l.z);
      const side = Math.abs(angleDelta(yaw, yawTo(p.x, p.z, l.x, l.z)));
      // The camera looks down from behind, so height counts for less than direction.
      const lift = Math.abs(Math.atan2(l.y - p.y - 1.4, flat) - pitch - 0.15) * 0.45;
      const off = Math.hypot(side, lift);
      if (side > ECHO.cone || off + flat * 0.003 >= score) continue;
      score = off + flat * 0.003;
      best = l;
    }
    return best;
  }

  /** True when a body of the given height at y would be inside something. */
  blocked(x: number, z: number, y: number, height: number) {
    if (this.terrain.height(x, z) > y + 1.2) return true;
    for (const s of this.land.solids) {
      if (Math.abs(x - s.x) > s.reach || Math.abs(z - s.z) > s.reach) continue;
      const top = s.topAt(x, z);
      if (top !== undefined && top > y + 0.6 && s.bottom < y + height) return true;
    }
    return false;
  }

  spawn(kind: EnemyKind, x: number, z: number, y = 200): Enemy {
    const deep = this.deep !== null;
    const native = REALMS[NATIVE[kind] ?? this.player.realm];
    const now = REALMS[this.player.realm];
    const plain = kind === this.region.arena?.boss || isMaster(kind);
    const ground = kind === 'wraith' ? Math.max(WATER, this.floor(x, z, y)) : this.floor(x, z, y);
    // The gorge has numbers of its own, so nothing there needs a tier.
    const tier = this.region.id !== 'valley' || kind === 'abbot' || kind === 'shade' ? 0 : x > 60 && z < 80 ? 2 : z < -5 ? 1 : 0;
    // Whoever had to be brought up to the player's realm holds longer, and teaches as much more.
    const tough = deep ? Math.max(1, now.power / native.power) : 1;
    const maxHp = Math.round(ENEMIES[kind].hp * (1 + tier * TIER.hp) * tough * (this.party && !isMaster(kind) ? this.party.swell(kind === this.region.arena?.boss) : 1));
    const e: Enemy = {
      id: this.id(), kind, tier, rank: this.rankAt(kind, x, z), steady: 0, outline: kind === 'draft' || (this.rule === 'outline' && !plain), tough, brawn: deep ? Math.max(1, now.hp / native.hp) : 1, maxHp, x, y: ground, z, vx: 0, vy: 0, vz: 0, yaw: this.rng() * 6, homeX: x, homeY: ground, homeZ: z,
      state: 'idle', t: 0, hp: maxHp, poise: 0, attack: null, windup: 0, rest: 1, strafe: this.rng() < 0.5 ? 1 : -1, alert: false, dash: 0,
    };
    this.enemies.push(e);
    return e;
  }

  addStrike(s: Omit<Strike, 'id' | 't'>) {
    const strike: Strike = { ...s, id: this.id(), t: 0 };
    this.strikes.push(strike);
    return strike;
  }

  addShot(s: Omit<Shot, 'id' | 'hit'>) {
    this.shots.push({ ...s, id: this.id(), hit: [] });
    this.emit({ type: 'shoot', kind: s.kind });
  }

  /** Puts the player at the last shrine and brings back enemies and herbs. */
  placeAtShrine() {
    this.duel = null;
    const p = this.player;
    const { shrines, spawn } = this.region;
    const s = shrines[this.shrine];
    p.x = s ? s.x : spawn.x;
    p.z = s ? s.z + 4 : spawn.z;
    p.y = this.floor(p.x, p.z, s?.top !== undefined ? s.top + 1 : 50);
    p.vx = p.vy = p.vz = 0;
    p.state = 'move';
    p.t = 0;
    p.grounded = true;
    p.safeTime = 1;
    this.slow = 0;
    this.way = null;
    this.painted = [];
    if (this.climbed) (this.region.sketch ?? []).forEach((s, line) => this.painted.push({ ...s, id: this.id(), length: dist2(s.ax, s.az, s.bx, s.bz), t: 1, life: Infinity, line }));
    this.echo = null;
    this.safe = { x: p.x, y: p.y, z: p.z };
    this.tribulation = null;
    this.boss = null;
    this.refresh();
  }

  refresh() {
    const p = this.player;
    this.measure();
    this.rematch = true;
    p.clung = false;
    if (p.realm >= INTENT.realm) p.intent = Math.max(p.intent, INTENT.full * this.bonus.ready);
    p.hp = this.realm.hp;
    p.qi = this.realm.qi;
    this.takenHerbs.clear();
    this.burst = this.decoy = null;
    // The host's foes do not rest because a guest does.
    if (this.guest) return;
    const { party } = this;
    this.enemies = party ? this.enemies.filter((e) => e.state !== 'dead' && !party.alone(e.x, e.z)) : [];
    this.strikes = this.strikes.filter((s) => this.enemies.some((e) => e.id === s.owner));
    this.shots = [];
    for (const s of this.region.spawns) if (!party || party.alone(s.x, s.z)) this.spawn(this.rule === 'guests' ? (GUESTS[s.kind] ?? s.kind) : s.kind, s.x, s.z);
  }

  /** Essence burns for this many more seconds of fighting. */
  gainEssence(seconds: number) {
    const p = this.player;
    p.glow = Math.min(GLOW.most, Math.max(0, p.glow) + seconds);
    this.emit({ type: 'essence', amount: seconds });
  }

  /** Takes balance from a foe. One that already kneels has none to lose, and so gets up again. */
  shake(e: Enemy, poise: number) {
    if (e.state === 'stagger') return;
    e.poise += poise * (e.steady > 0 ? STEADY.share : 1);
  }

  /** `sure` also hits those that a blade would pass through. `quiet` is for what goes on by itself: it neither stops the world nor feeds the player. */
  hitEnemy(e: Enemy, damage: number, poise: number, heavy: boolean, sure = false, quiet = false, by = this.player) {
    // In the middle of a fight the blade goes round those who have given up.
    if (e.state === 'dead' || (e.state === 'yield' && (this.inCombat || (e.last && e.t < MERCY.stay)))) return;
    if (!sure && !solid(e)) {
      e.alert = true;
      this.emit({ type: 'pass', enemy: e.id });
      return;
    }
    const def = ENEMIES[e.kind];
    const down = e.state === 'stagger' || e.state === 'lifted';
    const dealt = Math.max(1, Math.round(damage * this.power * edge(this.party?.height?.rank ?? this.player.rank, e.rank) * (down ? 1.35 * this.bonus.kneeling : this.rule === 'edgeless' && !sure ? EDGELESS.share : 1) * (0.92 + this.rng() * 0.16)));
    if (!quiet) this.gainIntent(INTENT.hit);
    const shaken = poise * this.bonus.poise * (this.rule === 'edgeless' ? EDGELESS.poise : 1);
    if (this.guest) {
      // Shown at once, and carried out by the host.
      this.party!.tell({ k: 'wound', e: e.id, d: dealt, p: Math.round(shaken * 10) / 10, h: heavy });
      e.hp = Math.max(1, e.hp - dealt);
      this.emit({ type: 'hit', x: e.x, y: e.y + def.height * 0.6, z: e.z, damage: dealt, shown: dealt * might(e.rank), heavy, enemy: e.id, killed: false, by: this.player });
      if (!quiet) this.freeze = Math.max(this.freeze, heavy ? 0.075 : 0.035);
      return;
    }
    this.wound(e, dealt, shaken, heavy, this.party?.id, quiet);
  }

  /** What a blow does to a foe, whoever of the friends struck it. */
  wound(e: Enemy, dealt: number, poise: number, heavy: boolean, by = this.party?.id ?? 0, quiet = false) {
    const def = ENEMIES[e.kind];
    // Whoever has thrown down the sword does not stand a cut.
    if (e.state === 'yield') e.hp = Math.min(e.hp, dealt);
    const begs = e.state !== 'yield' && e.state !== 'lifted' && e.hp - dealt < e.maxHp * MERCY.health && lastOfBand(this, e);
    e.hp = begs ? Math.max(1, e.hp - dealt) : e.hp - dealt;
    e.alert = true;
    this.shake(e, poise);
    if (e.state === 'lifted') e.vy = Math.max(e.vy, AIR.lift);
    const own = by === (this.party?.id ?? 0);
    const killed = e.hp <= 0;
    this.party?.remember(e, by, dealt);
    if (killed && e === this.duel?.enemy) winDuel(this);
    const striker = this.party?.friends.get(by)?.hero ?? this.player;
    this.emit({ type: 'hit', x: e.x, y: e.y + def.height * 0.6, z: e.z, damage: dealt, shown: dealt * might(e.rank), heavy, enemy: e.id, killed, by: striker });
    if (!killed) this.party?.tell({ k: 'struck', e: e.id, d: dealt, n: dealt * might(e.rank), h: heavy, by });
    if (begs) {
      if (own) this.freeze = Math.max(this.freeze, 0.09);
      begForLife(this, e, striker);
      return;
    }
    if (own && (!quiet || killed)) this.freeze = Math.max(this.freeze, killed ? 0.09 : heavy ? 0.075 : 0.035);
    if (killed) {
      if (e.state !== 'yield') this.felled = { x: e.x, z: e.z, time: this.time };
      e.state = 'dead';
      e.t = 0;
      e.attack = null;
      this.dropStrikes(e.id);
      const boss = e === this.boss?.enemy;
      this.party?.tell({ k: 'fell', e: e.id, boss });
      this.reward(e, boss);
      this.afterFall(e, boss);
      if (e === this.boss?.enemy) this.winBoss();
      if (e.kind === 'blot') this.split(e);
    } else if (e.poise >= this.firm(e) && e.state !== 'lifted') {
      this.stagger(e);
    }
  }

  /** What a fallen foe leaves to each of those who fought it. */
  reward(e: Enemy, boss: boolean) {
    const def = ENEMIES[e.kind];
    if (GLOW.strong.includes(e.kind)) this.gainEssence(GLOW.foe);
    if (this.bonus.mend && this.player.state !== 'dead') this.player.hp = Math.min(this.realm.hp, this.player.hp + this.realm.hp * this.bonus.mend);
    // A boss is a mark reached, not a field to harvest: the first win at a new depth pays by what a level there takes.
    const mark = this.deep !== null && this.deep > (this.deepest[this.region.id] ?? -1) ? INSIGHT.first * levelEffort(e.rank) : 0;
    if (boss) this.gainInsight(this.deep === null ? INSIGHT.story : (INSIGHT.boss + mark) * this.teaches, e.rank);
    else this.gainInsight((def.essence || INSIGHT.shade) * this.teaches * e.tough ** 0.75, e.rank);
  }

  /** The strength of the realm that the hero fights with: the host's, in a friend's painting. */
  private get power() {
    const h = this.party?.height;
    return h ? REALMS[h.realm].power : this.realm.power;
  }

  /** What the rule of this painting does with one who fell. */
  private afterFall(e: Enemy, boss: boolean) {
    const p = this.player;
    if (this.rule === 'breath' && e.kind !== 'droplet') {
      p.qi = Math.min(this.realm.qi, p.qi + BREATH.qi);
      if (p.state !== 'dead') p.hp = Math.min(this.realm.hp, p.hp + this.realm.hp * BREATH.hp);
    }
    if (boss || isMaster(e.kind)) return;
    if (this.rule === 'seals') for (const warn of [1.1, 2.2]) this.addStrike({ shape: 'circle', x: e.x, y: e.y, z: e.z, yaw: 0, size: 3.4, spread: 0, warn, damage: this.force(e, 14), heavy: false, owner: -2, kind: 'blade' });
    if (this.rule === 'splash' && e.kind !== 'blot' && e.kind !== 'droplet' && e.kind !== 'wraith') this.split(e);
  }

  /** Ink that is cut runs in two. */
  private split(e: Enemy) {
    for (const side of [-1, 1]) {
      const at = [e.x + Math.cos(e.yaw) * side * 1.3, e.z - Math.sin(e.yaw) * side * 1.3] as const;
      const half = this.spawn('droplet', ...(this.blocked(...at, e.y, 1) ? ([e.x, e.z] as const) : at), e.y + 1);
      half.alert = true;
      half.yaw = e.yaw;
      half.rest = 1.1;
    }
  }

  stagger(e: Enemy) {
    const upright = e.state !== 'stagger' && e.state !== 'lifted';
    e.state = 'stagger';
    e.leap = undefined;
    e.t = 0;
    e.poise = 0;
    if (e === this.boss?.enemy || isMaster(e.kind)) e.steady = STEADY.time;
    e.attack = null;
    e.dash = 0;
    this.dropStrikes(e.id);
    this.emit({ type: 'stagger', enemy: e.id });
    if (this.bonus.topple && upright && !this.toppling) {
      this.toppling = true;
      const near = this.enemies.filter((o) => o !== e && o.state !== 'dead' && o.state !== 'stagger' && o.state !== 'lifted' && o.state !== 'yield' && !REEL[o.kind] && !isMaster(o.kind) && dist2(o.x, o.z, e.x, e.z) < 5);
      for (const o of near.sort((a, b) => dist2(a.x, a.z, e.x, e.z) - dist2(b.x, b.z, e.x, e.z)).slice(0, 3)) {
        this.stagger(o);
        // They are up again in half the time.
        o.t = 0.45 * this.bonus.kneel;
      }
      this.toppling = false;
    }
  }

  dropStrikes(owner: number) {
    if (this.party && !this.guest && this.strikes.some((s) => s.owner === owner)) this.party.tell({ k: 'drop', e: owner });
    this.strikes = this.strikes.filter((s) => s.owner !== owner);
  }

  /** Is there sky over this place for a sword to hold on to? */
  hasSky(x: number, z: number) {
    if (this.windy) return false;
    const { beacons } = this.region;
    return !beacons || beacons.some((b) => this.litBeacons.has(b.id) && dist2(x, z, b.x, b.z) < b.r);
  }

  /** Where and when a foe last fell. */
  felled: { x: number; z: number; time: number } | null = null;
  /** Asked when someone on the knees has waited in vain. True if it has dealt with him; otherwise he slips away. */
  onWaited: ((e: Enemy) => boolean) | null = null;

  /** Called by the player when interacting. Returns what the button would do. */
  nearby(): { kind: 'shrine'; id: number } | { kind: 'npc'; npc: Npc } | { kind: 'mercy'; enemy: Enemy } | { kind: 'beacon'; beacon: Beacon } | { kind: 'ferry'; to: Region['id'] } | { kind: 'stone'; stone: Stone } | { kind: 'friend'; friend: Friend } | null {
    const p = this.player;
    const friend = this.party?.fallen(this);
    if (friend) return { kind: 'friend', friend };
    for (const s of this.region.shrines) {
      if (dist2(p.x, p.z, s.x, s.z) < 4.5 && Math.abs(p.y - this.floor(s.x, s.z, p.y + 2)) < 2.5) return { kind: 'shrine', id: s.id };
    }
    for (const npc of [...this.region.npcs, ...this.masters]) if (npc.id !== this.duel?.master.id && dist2(p.x, p.z, npc.x, npc.z) < 3.2) return { kind: 'npc', npc };
    const enemy = begging(this);
    if (enemy) return { kind: 'mercy', enemy };
    for (const beacon of this.region.beacons ?? []) if (!this.litBeacons.has(beacon.id) && dist2(p.x, p.z, beacon.x, beacon.z) < 3.4 && Math.abs(p.y - this.beaconBase(beacon)) < 3) return { kind: 'beacon', beacon };
    const { ferry } = this.region;
    if (this.bossDown && dist2(p.x, p.z, ferry.x, ferry.z) < 4.5) return { kind: 'ferry', to: ferry.to };
    for (const stone of STONES[this.region.id]) if (dist2(p.x, p.z, stone.x, stone.z) < 2.8 && Math.abs(p.y - this.land.stoneBase(stone)) < 2) return { kind: 'stone', stone };
    const { onward } = this.region;
    if (onward && this.fallen.has(this.region.id) && dist2(p.x, p.z, onward.x, onward.z) < 4.5) return { kind: 'ferry', to: onward.to };
    return null;
  }

  /** The shrine where this realm ends, or -1 in the last realm. */
  get goalShrine() {
    return this.region.shrines.findIndex((s) => s.realm === this.player.realm);
  }

  get canBreakThrough() {
    return this.goalShrine >= 0 && this.fullness >= 1;
  }

  /** 0..1, how close the realm is to its end: by rank, or by beacons where a shrine asks for them. */
  get fullness() {
    const asks = this.region.shrines[this.goalShrine]?.beacons;
    if (asks) return Math.min(1, this.litBeacons.size / asks);
    const from = RANKING.realm[this.player.realm];
    return Number.isFinite(this.ripe) ? clamp((this.player.rank - from + this.rankFill) / (this.ripe - from), 0, this.player.rank >= this.ripe ? 1 : 0.99) : 1;
  }

  interact() {
    const near = this.nearby();
    if (!near || this.tribulation) return;
    if (near.kind === 'friend') {
      if (this.player.hp > this.realm.hp * PARTY.cost) this.party!.raising = { id: near.friend.id, left: PARTY.raise };
      else this.emit({ type: 'notice', text: 'You have no breath to spare.' });
      return;
    }
    if (this.guest && (near.kind === 'ferry' || near.kind === 'beacon' || (near.kind === 'npc' && isMaster(near.npc.id)))) {
      this.emit({ type: 'notice', text: 'This is for the one whose painting it is.' });
      return;
    }
    if (near.kind === 'npc') {
      talk(this, near.npc);
      return;
    }
    if (near.kind === 'mercy') {
      spare(this, near.enemy, this.player);
      return;
    }
    if (near.kind === 'stone') {
      const first = !this.read.has(near.stone.id);
      this.read.add(near.stone.id);
      this.emit({ type: 'read', id: near.stone.id, first });
      if (first) {
        this.gainEssence(GLOW.stone);
        this.gainInsight(INSIGHT.stone);
      }
      return;
    }
    if (this.inCombat) {
      this.emit({ type: 'notice', text: 'You cannot settle your mind while enemies are near.' });
      return;
    }
    if (near.kind === 'ferry') {
      this.crossing = { to: near.to, left: 2.2 };
      this.emit({ type: 'depart', to: near.to });
      return;
    }
    if (near.kind === 'beacon') {
      const { id, x, z } = near.beacon;
      this.litBeacons.add(id);
      this.party?.tell({ k: 'beacon', id });
      this.emit({ type: 'beacon', id, x, y: this.beaconBase(near.beacon) + 4, z });
      this.gainInsight(INSIGHT.beacon);
      if (this.canBreakThrough) this.emit({ type: 'full' });
      return;
    }
    const p = this.player;
    this.shrine = near.id;
    p.state = 'meditate';
    p.t = 0;
    p.vx = p.vz = 0;
    this.refresh();
    this.emit({ type: 'rest', shrine: near.id });
    if (this.canBreakThrough && near.id === this.goalShrine) {
      const dur = TRIBULATION.seconds[p.realm];
      this.tribulation = { t: 0, dur, next: 2.2, shrine: near.id, count: 0, gate: false, trial: 0, trail: [] };
      this.emit({ type: 'tribulation', gate: false });
    } else if (this.gateReady) {
      this.tribulation = { t: 0, dur: TRIBULATION.gate, next: 2.2, shrine: near.id, count: 0, gate: true, trial: Math.min(TRIALS.length - 1, Math.floor(p.rank / PER_TIER)), trail: [] };
      this.emit({ type: 'tribulation', gate: true });
    } else if (this.canBreakThrough && this.goalShrine >= 0) {
      this.emit({ type: 'notice', text: `You are ready. Break through at the ${this.region.shrines[this.goalShrine].name}.` });
    }
  }

  step(input: Input) {
    this.events = [];
    this.party?.before(this);
    this.advance(input);
    this.party?.after(this);
  }

  private advance(input: Input) {
    bufferInput(this.player, input);
    // Among friends a hit holds up only the one who struck.
    const held = this.freeze > 0;
    if (held) {
      this.freeze -= TICK;
      for (const k of PRESSES) this.late[k] ||= input[k];
      this.late.technique ||= input.technique;
      if (!this.party) return;
    } else {
      // What was pressed while a hit held the world still counts now.
      for (const k of PRESSES) input[k] ||= !!this.late[k];
      input.technique ||= this.late.technique ?? 0;
      this.late = {};
    }
    this.time += TICK;
    if (this.crossing) {
      this.crossing.left -= TICK;
      if (this.crossing.left <= 0) {
        const { to } = this.crossing;
        this.crossing = null;
        this.travel(to);
      }
      return;
    }
    this.look = input.yaw;
    this.slow -= TICK;
    if (this.burst && this.slow <= 0) this.burstInk(this.burst);
    if (this.decoy && (this.decoy.left -= TICK * this.pace) <= 0) this.decoy = null;
    if (!held) stepPlayer(this, input, TICK);
    const pace = TICK * this.pace;
    for (const b of [...this.painted]) if ((b.t += TICK) > (b.life ?? PAINT.life)) this.fade(b);
    for (const e of this.enemies) {
      if (this.party) {
        if (this.guest) this.party.drift(this, e, pace);
        else if (e.state === 'dead') e.t += TICK;
        else if (this.party.nearest(this, e.x, e.z) < WAKE_DISTANCE) stepEnemy(this, e, pace);
        continue;
      }
      if (e.state === 'dead') {
        e.t += TICK;
        continue;
      }
      // Nobody comes between two who cross swords.
      if (this.tribulation || (this.duel && e !== this.duel.enemy)) continue;
      if (dist2(e.x, e.z, this.player.x, this.player.z) < WAKE_DISTANCE) stepEnemy(this, e, pace);
    }
    this.enemies = this.enemies.filter((e) => !e.gone && (e.state !== 'dead' || e.t < 2.5 || e === this.duel?.enemy || SPARED.includes(e.kind)));
    this.stepStrikes(pace);
    this.stepShots(pace);
    if (this.tribulation) this.stepTribulation(this.tribulation);
    if (this.player.glow > 0 && this.inCombat) this.player.glow -= TICK;
    this.stepThunder();
    this.stepBoss();
    stepDuel(this, TICK);
    this.pickUp();
    if (this.player.state === 'dead' && this.player.t > (this.party?.breath(this) ?? 2.6)) this.wake();
  }

  /** A friend's breath: up again on the spot, with this share of health. */
  stand(share: number) {
    const p = this.player;
    p.state = 'move';
    p.t = 0;
    p.hp = this.realm.hp * share;
    p.safeTime = 1.5;
  }

  /** After a death, at the last shrine. */
  wake() {
    const p = this.player;
    p.glow = 0;
    p.herbs = Math.max(p.herbs, 4);
    this.placeAtShrine();
    this.emit({ type: 'respawn' });
  }

  private strikeCovers(s: Strike, x: number, y: number, z: number, pad: number) {
    if (y > s.y + 2.4 || y < s.y - 3) return false;
    const dx = x - s.x;
    const dz = z - s.z;
    const d = Math.hypot(dx, dz);
    if (s.shape === 'circle') return d < s.size + pad;
    const forward = dx * Math.sin(s.yaw) + dz * Math.cos(s.yaw);
    const side = dx * Math.cos(s.yaw) - dz * Math.sin(s.yaw);
    if (s.shape === 'line') return forward > -pad && forward < s.size + pad && Math.abs(side) < s.spread / 2 + pad;
    return d < s.size + pad && (d < 0.8 || Math.abs(Math.atan2(side, forward)) < s.spread / 2 + 0.1);
  }

  /** Is this spot about to be hit? Bots use it, and so does the danger vignette. */
  threat(x: number, y: number, z: number, within: number) {
    let soonest: Strike | null = null;
    for (const s of this.strikes) {
      const left = s.warn - s.t;
      if (left < within && this.strikeCovers(s, x, y, z, 0.5) && (!soonest || left < soonest.warn - soonest.t)) soonest = s;
    }
    return soonest;
  }

  private stepStrikes(dt: number) {
    const p = this.player;
    const landed: Strike[] = [];
    for (const s of this.strikes) {
      s.t += dt;
      if (s.t >= s.warn) landed.push(s);
    }
    if (!landed.length) return;
    this.strikes = this.strikes.filter((s) => s.t < s.warn);
    for (const s of landed) {
      this.emit({ type: 'strike', strike: s });
      if (s.kind === 'lightning' && this.rule === 'thunder' && !this.tribulation) {
        for (const e of [...this.enemies]) if (e.state !== 'dead' && this.strikeCovers(s, e.x, e.y, e.z, ENEMIES[e.kind].radius)) this.hitEnemy(e, THUNDER.damage, THUNDER.poise, true, true);
      }
      if (this.strikeCovers(s, p.x, p.y, p.z, 0.35)) damagePlayer(this, s.damage, s.x, s.z, s.heavy, this.enemies.find((e) => e.id === s.owner), s.kind === 'lightning');
      // The dodge itself carries the player out of most blows.
      else if (p.state === 'dodge' && s.damage > 0 && this.strikeCovers(s, p.fromX, p.y, p.fromZ, 0.35)) castShadow(this, this.enemies.find((e) => e.id === s.owner));
    }
  }

  /** Has the player settled on this way? */
  follows(id: WayId) {
    return this.player.ways.some((n, i) => n >= 0 && WAYS[i].options[n].id === id);
  }

  /** Settles on a way, or on none with -1. */
  chooseWay(i: number, option: number) {
    if (this.inCombat || !wayOpen(i, this.player.rank)) return;
    this.player.ways[i] = option;
  }

  /** Ways that are open and still wait for a choice. */
  get waysWaiting() {
    return this.player.ways.filter((n, i) => n < 0 && wayOpen(i, this.player.rank)).length;
  }

  /** Puts a full vessel on the circuit or takes it off. With no place left, the oldest makes room. */
  link(vessel: number) {
    const p = this.player;
    const places = circuitPlaces(p.rank);
    if (this.inCombat || p.vessels[vessel] < VESSEL_MAX || !places) return;
    p.circuit = p.circuit.includes(vessel) ? p.circuit.filter((i) => i !== vessel) : [...p.circuit, vessel].slice(-places);
    this.measure();
  }

  /** After points have moved: only full vessels stay on, and one that is full takes a free place. */
  private relink() {
    const p = this.player;
    p.circuit = p.circuit.filter((i) => p.vessels[i] >= VESSEL_MAX);
    for (const [i, n] of p.vessels.entries()) if (n >= VESSEL_MAX && !p.circuit.includes(i) && p.circuit.length < circuitPlaces(p.rank)) p.circuit.push(i);
  }

  /** Whom a foe takes for the player: common ones are fooled by a shadow that was left behind. */
  seenBy(e: Enemy): Player | null {
    const { decoy, player } = this;
    const hero = this.heroFor(e);
    if (hero !== player || !decoy || e === this.boss?.enemy || isMaster(e.kind) || dist2(e.x, e.z, decoy.x, decoy.z) > WAY.decoy.reach) return hero;
    return { ...player, x: decoy.x, y: decoy.y, z: decoy.z };
  }

  private burstInk(at: { x: number; y: number; z: number }) {
    this.burst = null;
    this.emit({ type: 'inkburst', ...at });
    for (const e of [...this.enemies]) if (dist2(e.x, e.z, at.x, at.z) < WAY.burst.size + ENEMIES[e.kind].radius && Math.abs(e.y - at.y) < 3) this.hitEnemy(e, WAY.burst.damage * this.bonus.flash, WAY.burst.poise, true, false, true);
  }

  /** A Crescent whose flight is over may turn back or come to rest. */
  private turnShot(s: Shot) {
    if (s.way !== 'out') return;
    if (this.follows('back')) Object.assign(s, { way: 'back', life: WAY.back.life, hit: [], damage: s.damage * WAY.back.share, poise: s.poise * WAY.back.share });
    else if (this.follows('stay')) {
      for (const o of this.shots) if (o.way === 'rest') o.life = 0;
      Object.assign(s, { way: 'rest', life: WAY.stay.life, vx: 0, vz: 0, every: 0, damage: WAY.stay.damage * this.bonus.art, poise: WAY.stay.poise });
    }
  }

  private stepShots(slowed: number) {
    const p = this.player;
    for (const s of this.shots) {
      const dt = s.friendly ? TICK : slowed;
      s.life -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      if (s.way === 'back') {
        const yaw = yawTo(s.x, s.z, p.x, p.z);
        [s.vx, s.vz] = [Math.sin(yaw) * 27, Math.cos(yaw) * 27];
        if (dist2(s.x, s.z, p.x, p.z) < 1) s.life = 0;
      }
      if (s.way === 'rest' && (s.every! -= dt) <= 0) {
        s.every = WAY.stay.every;
        s.hit = [];
      }
      const broad = s.way === 'out' && s.radius >= WAY.broad.radius;
      if (broad) for (const o of this.shots) if (!o.friendly && dist2(o.x, o.z, s.x, s.z) < s.radius && Math.abs(o.y - s.y) < 2) o.life = 0;
      if (s.friendly) {
        for (const e of s.ghost ? [] : [...this.enemies]) {
          if (e.state === 'dead' || s.hit.includes(e.id)) continue;
          const def = ENEMIES[e.kind];
          if (dist2(e.x, e.z, s.x, s.z) < s.radius + def.radius && s.y > e.y - 0.8 && s.y < e.y + def.height + 0.8) {
            s.hit.push(e.id);
            this.hitEnemy(e, s.damage, s.poise, false, false, s.way === 'rest');
            if (s.way === 'out' && this.follows('stay')) this.turnShot(s);
            if (s.kind === 'arrow') s.life = 0;
          }
        }
      } else if (p.state !== 'dead' && dist2(p.x, p.z, s.x, s.z) < s.radius + 0.4 && s.y > p.y - 0.2 && s.y < p.y + 2) {
        const result = damagePlayer(this, s.damage, s.x - s.vx, s.z - s.vz, false);
        if (result === 'deflected') {
          s.friendly = true;
          s.vx *= -1.3;
          s.vy = 0;
          s.vz *= -1.3;
          s.damage *= 1.4;
          s.life = 2;
        } else if (result !== 'missed') s.life = 0;
      }
      if (s.life <= 0) this.turnShot(s);
      if (s.life > 0 && s.kind !== 'sword' && !broad && this.floor(s.x, s.z, s.y + 30) > s.y + 0.1 && this.blocked(s.x, s.z, s.y - 0.4, 0.2)) s.life = 0;
      if (s.kind === 'sword' && s.y < this.floor(s.x, s.z, s.y + 1)) s.life = 0;
    }
    this.shots = this.shots.filter((s) => s.life > 0);
  }

  private stepTribulation(tr: Tribulation) {
    const p = this.player;
    if (p.state === 'dead') {
      this.tribulation = null;
      this.strikes = [];
      this.emit({ type: 'tribulationFailed' });
      return;
    }
    tr.t += TICK;
    const s = this.region.shrines[tr.shrine];
    // The storm keeps you near the shrine.
    const full = Math.min(TRIBULATION.radius, s.top !== undefined ? 13.5 : 15);
    const radius = tr.gate ? trialRadius(tr, full) : full;
    const d = dist2(p.x, p.z, s.x, s.z);
    if (d > radius) {
      p.x = s.x + ((p.x - s.x) / d) * radius;
      p.z = s.z + ((p.z - s.z) / d) * radius;
    }
    if (tr.gate) stepTrial(this, tr, radius);
    else if (tr.t >= tr.next && tr.t < tr.dur - TRIBULATION.warn) {
      const [slow, fast] = TRIBULATION.gap[p.realm];
      tr.next = tr.t + slow + (fast - slow) * (tr.t / tr.dur);
      tr.count++;
      const bolt = (x: number, z: number, warn = TRIBULATION.warn, r = TRIBULATION.strikeRadius) => {
        if (dist2(x, z, s.x, s.z) > radius + 3) return;
        this.addStrike({
          shape: 'circle', x, y: this.floor(x, z, p.y + 3), z, yaw: 0, size: r, spread: 0, warn,
          damage: Math.round(this.realm.hp * TRIBULATION.damageShare), heavy: false, owner: 0, kind: 'lightning',
        });
      };
      // Every strike is aimed at where the player is or will be. Later realms add shapes to read.
      const lead = this.rng() < 0.5 ? 0.6 : 0;
      bolt(p.x + p.vx * lead, p.z + p.vz * lead);
      if (tr.count % 4 === 0) {
        // With more than seven the ring would have no gaps.
        const n = Math.min(7, 5 + p.realm);
        const turn = this.rng() * 6;
        for (let i = 0; i < n; i++) bolt(p.x + Math.sin(turn + (i / n) * 6.283) * 6, p.z + Math.cos(turn + (i / n) * 6.283) * 6, 1.25, 2.1);
      }
      if (p.realm >= 1 && tr.count % 5 === 0) {
        const a = this.rng() * 6.283;
        for (let i = -4; i <= 4; i++) bolt(s.x + Math.sin(a) * i * 3.6, s.z + Math.cos(a) * i * 3.6, 1.1 + (i + 4) * 0.07, 2);
      }
    }
    if (tr.t >= tr.dur) {
      this.tribulation = null;
      this.strikes = [];
      if (tr.gate) {
        p.insight -= insightNeed(p.rank);
        p.rank++;
        this.emit({ type: 'rankUp', rank: p.rank, step: 'tier' });
        this.climb();
      } else {
        p.realm++;
        this.measure();
        this.emit({ type: 'breakthrough', realm: p.realm });
        this.gainInsight(INSIGHT.realm);
      }
      p.hp = this.realm.hp;
      p.qi = this.realm.qi;
    }
  }

  /** Lightning that walks with every fight, aimed at the player for the foes to be led under. */
  private stepThunder() {
    const p = this.player;
    if (this.rule !== 'thunder' || this.tribulation || this.duel || !this.inCombat || p.state === 'dead') return;
    if ((this.thunder -= TICK) > 0) return;
    this.thunder = THUNDER.every;
    this.addStrike({ shape: 'circle', x: p.x, y: this.floor(p.x, p.z, p.y + 1), z: p.z, yaw: 0, size: 3.2, spread: 0, warn: 1.25, damage: Math.round(this.realm.hp * 0.16), heavy: false, owner: 0, kind: 'lightning' });
  }

  /** The boss and whoever came to help: they keep to the arena and never lose interest. */
  inArena(e: Enemy) {
    const { arena } = this.region;
    return !!this.boss && !!arena && (e === this.boss.enemy || e.kind === arena.helper) && dist2(e.x, e.z, arena.x, arena.z) < arena.r + 2 && Math.abs(e.y - arena.top) < 9;
  }

  private stepBoss() {
    const p = this.player;
    const { arena: a } = this.region;
    if (!a) return;
    if (this.guest) {
      if (this.boss) this.keepInArena(a, this.boss);
      return;
    }
    if (!this.boss) {
      const here = dist2(p.x, p.z, a.x, a.z) < a.r - 4 && Math.abs(p.y - a.top) < 6 && this.litBeacons.size >= (a.beacons ?? 0);
      if (here && (!this.fallen.has(this.region.id) || (this.deep !== null && this.rematch)) && p.state !== 'dead') {
        const enemy = this.spawn(a.boss, a.from.x, a.from.z, a.top + 2);
        enemy.alert = true;
        enemy.rest = 2.4;
        enemy.yaw = 0;
        this.boss = { enemy, phase: 0, floor: a.r };
        this.climbed = true;
        this.party?.tell({ k: 'boss' });
        this.emit({ type: 'bossStart' });
      }
      return;
    }
    const b = this.boss;
    const share = b.enemy.hp / b.enemy.maxHp;
    if (b.phase < BOSS_PHASES.length && share < BOSS_PHASES[b.phase]) {
      b.phase++;
      this.dropStrikes(b.enemy.id);
      this.stagger(b.enemy);
      this.emit({ type: 'bossPhase', phase: b.phase });
      if (b.phase === 1) {
        this.spawn(a.helper, a.x - 9, a.z, a.top + 2).alert = true;
        this.spawn(a.helper, a.x + 9, a.z, a.top + 2).alert = true;
      }
    }
    const target = b.phase === 2 ? a.narrow : a.r;
    if (b.floor > target) b.floor = Math.max(target, b.floor - TICK * 1.6);
    this.keepInArena(a, b);
  }

  /** Brings a guest to the boss that the host has met. */
  toArena() {
    const p = this.player;
    const { arena: a } = this.region;
    if (!a) return;
    if (p.state === 'dead') this.stand(0.4);
    if (dist2(p.x, p.z, a.x, a.z) < a.r - 4 && Math.abs(p.y - a.top) < 6) return;
    [p.x, p.y, p.z] = [a.x + 2.5, a.top, a.z + a.r - 5];
    p.vx = p.vy = p.vz = 0;
    p.state = 'move';
    p.t = 0;
    p.safeTime = 2;
  }

  private keepInArena(a: Arena, b: Boss) {
    const p = this.player;
    const d = dist2(p.x, p.z, a.x, a.z);
    if (p.state !== 'dead') {
      if (d > a.r - 1) {
        p.x = a.x + ((p.x - a.x) / d) * (a.r - 1);
        p.z = a.z + ((p.z - a.z) / d) * (a.r - 1);
      }
      if (d > b.floor) {
        // Standing where the painting is gone rubs you out too.
        p.hp -= 14 * TICK;
        if (p.hp <= 0) damagePlayer(this, 1, p.x, p.z, true);
      }
    }
  }

  winBoss() {
    if (!this.guest) this.party?.tell({ k: 'won' });
    for (const e of this.enemies) {
      if (this.inArena(e) && e.state !== 'dead') {
        e.state = 'dead';
        e.t = 0;
      }
    }
    this.strikes = [];
    this.boss = null;
    this.rematch = false;
    const { deep } = this;
    if (deep !== null && deep > (this.deepest[this.region.id] ?? -1)) {
      this.deepest[this.region.id] = deep;
      this.emit({ type: 'deeper', depth: deep });
    }
    this.fallen.add(this.region.id);
    this.freeze = 0.35;
    this.emit({ type: 'bossDown' });
  }

  private pickUp() {
    const p = this.player;
    if (p.state === 'dead') return;
    for (const h of this.region.herbs) {
      if (!this.takenHerbs.has(h.id) && dist2(p.x, p.z, h.x, h.z) < 1.6 && Math.abs(p.y - this.terrain.height(h.x, h.z)) < 2) {
        this.takenHerbs.add(h.id);
        p.herbs = Math.min(9, p.herbs + 1);
        this.emit({ type: 'herb', id: h.id });
      }
    }
    for (const l of this.region.lotuses) {
      if (!this.takenLotuses.has(l.id) && dist2(p.x, p.z, l.x, l.z) < 2 && Math.abs(p.y - (l.y ?? this.terrain.height(l.x, l.z))) < 2.5) {
        this.takenLotuses.add(l.id);
        this.emit({ type: 'lotus', id: l.id });
        this.gainEssence(GLOW.lotus);
        this.gainInsight(INSIGHT.lotus);
      }
    }
  }
}

