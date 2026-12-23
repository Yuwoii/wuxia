import { BLOOD_LORE, DEEDS, DEMON, PHYSIQUE_LORE, PULSE, RIVALS, SECT_LORE, TALENT_LORE } from '../lore/fate';
import { type Habit, firm, readHabits, sideOf, startBout, stepBout } from './bouts';
import { place } from './cultivation';
import { clamp, dist2 } from './math';
import type { Bonus } from './meridians';
import { type Path, type SectId, SECTS, type Sect } from './sects';
import { ENEMIES, GLOW, INSIGHT, INTENT, TICK, TRIBULATION } from './tuning';
import type { Enemy, GameEvent, Player, Strike } from './types';
import type { World } from './world';

/**
 * Who one player is: birth, body, what heaven, people and the own heart hold against them, and whose house they belong to.
 * One for each player. It is handed its player and never asks the world who the hero is. The design is in docs/FATE.md.
 */

export type Root = keyof typeof TALENT_LORE;
export type Body = keyof typeof PHYSIQUE_LORE;
export type Blood = keyof typeof BLOOD_LORE;
export interface Birth { blood: Blood; body: Body; root: Root }
export type Deed = 'spare' | 'take' | 'kill';
export const PATH_OF: Record<Deed, Path> = { spare: 'right', take: 'crooked', kill: 'dark' };

export interface Debt { who: string; n: number }

export const FATE = {
  /** The tiers, counted from 0, from which a pulse can be read, a birth is for good, and heaven looks at a mortal. */
  birth: 1, settled: 5, envied: 4,
  /** Whoever was already past that when he was born can still change his mind for so many tiers. */
  grace: 2,
  purity: { mortal: 40, jade: 70, flawless: 100 } as Record<Body, number>,
  /** Purity for a gate or a storm, and for one that never struck. A flawless body loses some for every bolt. */
  gate: [5, 8], storm: [6, 12], flaw: 4,
  clear: 70, jade: 85, whole: 100,
  way: { of: 5, need: 3 },
};
type Share = 'hp' | 'qi' | 'blade' | 'art' | 'flash' | 'insight' | 'intent';
/** What a player's numbers are multiplied by. `karma` is how fast debts grow. */
export const GIFTS: { root: Record<Root, Partial<Record<Share | 'karma', number>>>; body: Record<Body, Partial<Record<Share, number>>>; whole: Partial<Record<Share, number>>; sect: Record<SectId, Partial<Record<Share | 'karma', number>>> } = {
  root: { sharp: { insight: 1.15 }, middling: {}, dull: { insight: 0.9, karma: 0.5 } },
  body: { mortal: {}, jade: { hp: 1.15, qi: 0.85 }, flawless: { hp: 1.05, qi: 1.05, blade: 1.05 } },
  whole: { intent: 1.15 },
  sect: { yong: {}, sleeves: { insight: 0.9 }, borrowed: { karma: 1.5 }, beggars: { hp: 0.9, qi: 0.9, blade: 0.9, art: 0.9, flash: 0.9, insight: 0.9 } },
};
/** What deeds cost and pay back. */
export const KARMA = { kill: 12, take: 4, bribe: 8, betray: 15, root: 6, loan: 1, spare: 5, storm: 5, purse: [5, 9], drop: 1, most: 200 };
/** Envy for each deed of skill, and by how much a body draws it. */
export const ENVY_FOR = { deflect: 1.4, shadow: 1.4, finished: 1.6, clean: 5, flawless: 1.5, jade: 1.2, whole: 1.4 };
export const STORM = {
  /** The owner of heaven's bolts. */
  owner: -3,
  bolts: 6, per: 10, most: 14, gap: 1.35, calledGap: 1.05, warn: 1.15, damage: 0.13, foes: 60, poise: 40,
  /** Seconds that the cloud hangs before it may break, and how likely a worthy fight is to break it. */
  wait: 40, chance: 0.5, gather: 2.6, lead: 0.35, insight: 40,
};
export const YIN = { own: 7, foe: 16, slow: 0.5, slowFirm: 0.8, half: 50, warm: 4, fade: 10, least: 20, burst: 0.27, great: 80, share: 1.4, reach: 4.5, hurt: 0.12, shake: 40 };
export const CHIME = { most: 5, last: 12, play: [0, 10, 22, 36, 52, 70], others: 0.5, reach: 7, poise: 5 };
export const PATHS = { shake: 20, window: -0.03, splash: 14, splashPoise: 25, wet: 0.06, wetMost: 0.24, dry: 0.015, herbs: 0.7 };
export const ARTS = { last: 8, free: 4, all: 8, reach: 8, shake: 110, load: 26, loadPoise: 32, loadReach: 6.5, hand: 1.5 };
/** What the Beggar Sect does to its members. There is nothing else, and a test says so. */
export const BEGGAR = { herbs: 3 };
export const RIVAL = { rests: 2, price: 10 };
export const DEMONS = { from: 2, every: 3, deeds: 3, habits: 40 };

/** The eight kinds of blow, as the strokes of 永, in the order in which they are written. */
export const STROKES = ['plunge', 'cut', 'deflect', 'shadow', 'flash', 'air', 'cast', 'finished'] as const;
export type Stroke = (typeof STROKES)[number];

export interface Option {
  id: string;
  han?: string;
  name: string;
  note?: string;
  good?: string;
  bad?: string;
  /** Why it cannot be picked. */
  shut?: string;
}
export interface Offer {
  id: string;
  han: string;
  name: string;
  text: string;
  options: Option[];
}

export interface Storm {
  /** Bolts still to come, and all of them. */
  left: number;
  of: number;
  next: number;
  hits: number;
  called: boolean;
}

export interface FateSave {
  birth: Birth | null;
  purity: number;
  envy: number;
  cloud: boolean;
  debts: Debt[];
  deeds: Path[];
  counts: Record<Deed, number>;
  silver: number;
  sect: SectId | null;
  slain: number;
  /** Rests until somebody asks about a bribe, or -1. */
  asked: number;
  demon: number;
  demons: number;
  sharp: number;
  habits: Habit[];
  /** Whether the pulse has been offered, and the tier in which it was read, or -1. */
  heard: boolean;
  born: number;
}

const PATH_IDS: Path[] = ['right', 'crooked', 'dark'];
const HABITS: Habit[] = ['left', 'right', 'back', 'deflect'];
const num = (v: unknown, from: number, to: number, or: number) => (Number.isFinite(v) ? clamp(v as number, from, to) : or);

export class Fate {
  birth: Birth | null = null;
  purity = 40;
  /** 0 to 100. Full, it hangs a cloud over the player. */
  envy = 0;
  cloud = false;
  debts: Debt[] = [];
  /** The last few answers to someone on the knees. */
  deeds: Path[] = [];
  counts: Record<Deed, number> = { spare: 0, take: 0, kill: 0 };
  silver = 0;
  sect: SectId | null = null;
  slain = 0;
  asked = -1;
  /** The tier from which the next demon comes, how many were met, and how many habits more the next one knows. */
  demon = DEMONS.from;
  demons = 0;
  sharp = 0;
  habits: Habit[] = [];
  heard = false;
  born = -1;

  /** Whether questions come up by themselves. The game says so; bots and tests are asked nothing. */
  asks = false;
  offer: Offer | null = null;
  storm: Storm | null = null;
  /** Cold in the blood 0 to 100, notes and how long they still sound. */
  cold = 0;
  notes = 0;
  noteFor = 0;
  /** Wet ink over the health, in points of health. */
  wet = 0;
  strokes = new Set<Stroke>();
  private strokeFor = 0;
  /** The next technique costs nothing, and hits as `loaded` says once it is under way. */
  free = false;
  hand = false;
  loaded = 1;
  /** Seconds in which the next wound is lighter. */
  soft = 0;
  private reading: Partial<Birth> = {};
  private due: { what: 'birth' | 'rivals' | 'demon'; in: number } | null = null;
  private clean = false;
  private faced = 0;
  private fighting = false;
  /** Seconds that the cloud has been there. */
  cloudFor = 0;
  private struck = 0;

  constructor(readonly w: World, readonly p: Player, save?: Partial<FateSave>) {
    if (!save) return;
    const b = save.birth;
    if (b && b.blood in BLOOD_LORE && b.body in PHYSIQUE_LORE && b.root in TALENT_LORE) this.birth = { blood: b.blood, body: b.body, root: b.root };
    this.purity = num(save.purity, 0, 100, 40);
    this.envy = num(save.envy, 0, 100, 0);
    this.cloud = save.cloud === true;
    if (Array.isArray(save.debts)) this.debts = save.debts.filter((d) => typeof d?.who === 'string' && Number.isFinite(d.n) && d.n > 0).map((d) => ({ who: d.who.slice(0, 80), n: Math.min(d.n, KARMA.most) })).slice(0, 12);
    if (Array.isArray(save.deeds)) this.deeds = save.deeds.filter((d) => PATH_IDS.includes(d)).slice(-FATE.way.of);
    for (const k of ['spare', 'take', 'kill'] as const) this.counts[k] = num(save.counts?.[k], 0, 1e6, 0);
    this.silver = num(save.silver, 0, 1e6, 0);
    this.sect = save.sect && save.sect in SECTS ? save.sect : null;
    this.slain = num(save.slain, 0, 99, 0);
    this.asked = num(save.asked, -1, 9, -1);
    this.demon = num(save.demon, 0, 99, DEMONS.from);
    this.demons = num(save.demons, 0, 99, 0);
    this.sharp = num(save.sharp, 0, 9, 0);
    if (Array.isArray(save.habits)) this.habits = save.habits.filter((h) => HABITS.includes(h)).slice(-DEMONS.habits);
    this.heard = save.heard === true;
    this.born = num(save.born, -1, 99, -1);
  }

  toSave(): FateSave {
    const { birth, purity, envy, cloud, debts, deeds, counts, silver, sect, slain, asked, demon, demons, sharp, habits, heard, born } = this;
    return { birth: birth && { ...birth }, purity, envy, cloud, debts: debts.map((d) => ({ ...d })), deeds: [...deeds], counts: { ...counts }, silver, sect, slain, asked, demon, demons, sharp, habits: [...habits], heard, born };
  }

  get tier() {
    return place(this.p.rank).tier;
  }

  get karma() {
    return Math.round(this.debts.reduce((n, d) => n + d.n, 0));
  }

  /** The way that the last few deeds make, or null. */
  get path(): Path | null {
    return PATH_IDS.find((w) => this.deeds.filter((d) => d === w).length >= FATE.way.need) ?? null;
  }

  /** What all of this adds to the player's numbers. */
  gift(): Partial<Bonus> {
    const g = { hp: 1, qi: 1, blade: 1, art: 1, flash: 1, insight: 1, intent: 1, deflect: 0 };
    const { birth: b } = this;
    const parts = [b && GIFTS.root[b.root], b && GIFTS.body[b.body], b && this.purity >= FATE.whole && GIFTS.whole, this.sect && GIFTS.sect[this.sect]];
    for (const part of parts) if (part) for (const k of ['hp', 'qi', 'blade', 'art', 'flash', 'insight', 'intent'] as const) g[k] *= part[k] ?? 1;
    if (this.path === 'crooked') g.deflect += PATHS.window;
    return g;
  }

  get herbsMost() {
    return this.sect === 'beggars' ? BEGGAR.herbs : 9;
  }

  /** How much of its healing a herb still has. */
  get herbShare() {
    return this.path === 'dark' ? PATHS.herbs : 1;
  }

  // ---- Karma, deeds and silver

  owe(why: keyof typeof DEEDS.debts, n: number) {
    n *= ((this.birth && GIFTS.root[this.birth.root].karma) ?? 1) * ((this.sect && GIFTS.sect[this.sect].karma) ?? 1);
    const who = DEEDS.debts[why];
    const old = this.debts.find((d) => d.who === who);
    const room = Math.max(0, KARMA.most - this.karma);
    if (old) old.n += Math.min(room, n);
    else if (room > 0) this.debts.push({ who, n: Math.min(room, n) });
  }

  /** Pays off the oldest debts first. */
  repay(n: number) {
    while (n > 0 && this.debts.length) {
      const paid = Math.min(n, this.debts[0].n);
      n -= paid;
      if ((this.debts[0].n -= paid) < 0.01) this.debts.shift();
    }
  }

  earn(n: number) {
    if (this.sect !== 'beggars') this.silver += n;
  }

  private walk(path: Path) {
    const before = this.path;
    this.deeds = [...this.deeds, path].slice(-FATE.way.of);
    if (this.path === before) return;
    this.w.measure();
    if (this.path) this.w.emit({ type: 'path', path: this.path });
  }

  deed(d: Deed) {
    this.counts[d]++;
    if (d === 'spare') this.repay(KARMA.spare);
    else this.owe(d, KARMA[d]);
    if (d === 'kill') {
      if (this.path === 'right') this.p.intent = 0;
      this.slain++;
      const most = this.sect && SECTS[this.sect].mercy;
      if (most && this.slain >= most) this.expel();
    }
    this.walk(PATH_OF[d]);
  }

  /** Takes the purse of someone on the knees. He keeps his life. */
  rob(e: Enemy) {
    const [low, high] = KARMA.purse;
    const n = low + Math.floor(this.w.rng() * (high - low + 1));
    this.earn(n);
    this.deed('take');
    this.w.letGo(e);
    this.w.emit({ type: 'notice', text: this.sect === 'beggars' ? SECT_LORE.beggars.member : DEEDS.purse.replace('{n}', String(n)) });
  }

  // ---- Birth

  get canBeRead() {
    return this.tier >= FATE.birth && (!this.birth || this.tier < this.settled) && !this.w.inCombat && !this.offer;
  }

  /** The tier from which this birth is for good. */
  get settled() {
    return Math.max(FATE.settled, this.born + FATE.grace);
  }

  /** Offers the pulse to someone who is far enough and has never been asked, such as a player from before there was any of this. */
  wake(seconds = 4) {
    if (!this.birth && !this.heard && this.tier >= FATE.birth) this.due ??= { what: 'birth', in: seconds };
  }

  askBirth() {
    if (!this.canBeRead) return;
    this.reading = {};
    this.ask('blood');
  }

  private ask(what: keyof Birth) {
    const lots: Record<string, { han: string; name: string; says: string; good: string; bad: string }> = what === 'blood' ? BLOOD_LORE : what === 'body' ? PHYSIQUE_LORE : TALENT_LORE;
    const options: Option[] = Object.entries(lots).map(([id, l]) => ({ id, han: l.han, name: l.name, note: l.says, good: l.good, bad: l.bad }));
    if (what === 'blood') options.push({ id: 'later', name: PULSE.later, note: PULSE.laterNote });
    this.put({ id: what, han: PULSE.han, name: PULSE.name, text: PULSE[what], options });
  }

  private put(o: Offer) {
    this.offer = o;
    this.w.emit({ type: 'offer' });
  }

  be(birth: Birth) {
    const old = this.birth;
    if (!old) this.born = this.tier;
    this.birth = birth;
    // What storms have done to the body stays when it is told again.
    this.purity = clamp(FATE.purity[birth.body] + (old ? this.purity - FATE.purity[old.body] : 0), 0, 100);
    this.cold = this.notes = 0;
    this.w.measure();
    this.p.hp = Math.min(this.p.hp, this.w.realm.hp);
    this.p.qi = Math.min(this.p.qi, this.w.realm.qi);
    this.w.emit({ type: 'born', blood: birth.blood });
  }

  // ---- Houses

  /** Somebody who can let people in has been spoken to. */
  meet(s: Sect) {
    const l = SECT_LORE[s.id];
    const stay: Option = { id: 'later', name: this.sect === s.id ? 'Stay' : 'Not today' };
    if (this.sect === s.id) {
      this.put({ id: `house ${s.id}`, han: l.han, name: l.name, text: l.member, options: [stay, { id: 'leave', name: 'Leave the sect', note: 'It costs nothing, but you lose the sect\'s art' }] });
      return;
    }
    if (s.most !== undefined && this.karma > s.most) {
      this.put({ id: `house ${s.id}`, han: l.han, name: l.name, text: `${l.refuses} (Karma ${this.karma}. Below ${s.most + 1} the door opens.)`, options: [stay] });
      return;
    }
    const away = this.sect ? ` ${SECT_LORE[this.sect].name} will hear of it, and that is ${KARMA.betray} karma.` : '';
    const poor = this.silver < s.bribe;
    this.put({
      id: `house ${s.id}`, han: l.han, name: l.name, text: l.offer,
      options: [
        { id: 'trial', name: l.trial, note: l.trialNote + away, good: s.id === 'beggars' ? l.good : `${l.art}. ${l.good}`, bad: l.bad },
        { id: 'bribe', name: l.bribe.replace('{n}', String(s.bribe)), note: (s.bribe ? `You take the place of an honest candidate and gain ${KARMA.bribe} karma. You have ${this.silver} silver.` : 'The Beggar Sect takes everyone.') + away, shut: poor ? `You have ${this.silver} silver` : undefined },
        stay,
      ],
    });
  }

  join(id: SectId, bribed: boolean) {
    const s = SECTS[id];
    if (this.sect) this.owe('betray', KARMA.betray);
    this.sect = id;
    this.slain = 0;
    this.asked = -1;
    this.strokes.clear();
    this.free = this.hand = false;
    this.loaded = 1;
    if (id === 'beggars') this.silver = 0;
    else if (bribed) {
      this.silver -= s.bribe;
      this.owe('bribe', KARMA.bribe);
      this.asked = RIVAL.rests;
    }
    this.p.herbs = Math.min(this.p.herbs, this.herbsMost);
    if (s.path) this.walk(s.path);
    this.w.measure();
    this.p.hp = Math.min(this.p.hp, this.w.realm.hp);
    this.p.qi = Math.min(this.p.qi, this.w.realm.qi);
    this.w.emit({ type: 'sect', id, how: bribed ? 'bribed' : 'won' });
  }

  leave() {
    this.sect = null;
    this.slain = 0;
    this.asked = -1;
    this.strokes.clear();
    this.free = this.hand = false;
    this.loaded = 1;
    this.w.measure();
  }

  private expel() {
    const id = this.sect;
    if (!id) return;
    this.leave();
    this.w.emit({ type: 'sect', id, how: 'expelled' });
  }

  // ---- Answers

  choose(id: string) {
    const o = this.offer;
    const pick = o?.options.find((x) => x.id === id);
    if (!o || !pick || pick.shut) return;
    this.offer = null;
    this.p.safeTime = Math.max(this.p.safeTime, 0.8);
    if (o.id === 'blood' || o.id === 'body' || o.id === 'root') {
      if (id === 'later') {
        this.w.emit({ type: 'notice', text: PULSE.where });
        return;
      }
      Object.assign(this.reading, { [o.id]: id });
      if (o.id === 'blood') this.ask('body');
      else if (o.id === 'body') this.ask('root');
      else this.be(this.reading as Birth);
    } else if (o.id.startsWith('house ')) {
      const s = SECTS[o.id.slice(6) as SectId];
      if (id === 'leave') this.leave();
      else if (id === 'bribe') this.join(s.id, true);
      else if (id === 'trial') startBout(this.w, this.p, { kind: 'trial', sect: s.id, rule: s.trial });
    } else if (o.id === 'rivals') {
      if (id === 'fight') startBout(this.w, this.p, { kind: 'rival', sect: this.sect!, rule: { rule: 'win', need: 2, seconds: 120, foes: ['bandit', 'bandit'] } });
      else if (id === 'pay') this.silver -= RIVAL.price;
      else {
        this.leave();
        this.debts = this.debts.filter((d) => d.who !== DEEDS.debts.bribe);
        this.w.emit({ type: 'notice', text: RIVALS.owned });
      }
    } else if (o.id === 'demon' && id === 'fight') this.faceDemon();
  }

  faceDemon() {
    const readings = readHabits(this.habits, 1 + (this.demons >= 2 ? 1 : 0) + this.sharp);
    startBout(this.w, this.p, { kind: 'demon', rule: { rule: 'win', need: 1, seconds: Infinity, foes: ['demon'] }, readings });
    const e = this.w.bout!.foes[0];
    e.hp = e.maxHp = Math.round(e.maxHp * (1 + this.karma / KARMA.most));
  }

  /** The demon kneels, and this is what comes of it. */
  answerDemon(own: boolean) {
    const b = this.w.bout;
    if (b?.kind !== 'demon' || b.over >= 0) return;
    b.over = 0;
    b.won = true;
    this.demons++;
    this.demon = this.tier + DEMONS.every;
    this.sharp = own ? 0 : 1;
    this.w.letGo(b.foes[0], !own);
    if (own) this.debts = this.debts.map((d) => ({ ...d, n: d.n / 2 })).filter((d) => d.n >= 0.5);
    else if (this.p.realm >= INTENT.realm) this.p.intent = INTENT.full;
    this.w.gainInsight(INSIGHT.boss, this.p.rank);
    this.w.emit({ type: 'demon', how: own ? 'owned' : 'struck' });
  }

  // ---- Heaven

  private get envied() {
    const { birth: b } = this;
    if (!b || (b.body !== 'flawless' && this.tier < FATE.envied)) return 0;
    return (b.body === 'flawless' ? ENVY_FOR.flawless : 1) * (this.purity >= FATE.whole ? ENVY_FOR.whole : this.purity >= FATE.jade ? ENVY_FOR.jade : 1);
  }

  provoke(n: number) {
    if (this.cloud || this.storm || this.w.tribulation || !this.envied) return;
    this.envy = Math.min(100, this.envy + n * this.envied);
    if (this.envy < 100) return;
    this.cloud = true;
    this.cloudFor = 0;
    this.w.emit({ type: 'envy', what: 'cloud' });
  }

  /** Has the storm come down now, at a shrine. */
  callStorm() {
    if (this.cloud && !this.storm) this.breakStorm(true);
  }

  private breakStorm(called: boolean) {
    this.cloud = false;
    const of = Math.min(STORM.most, STORM.bolts + Math.floor(this.karma / STORM.per));
    this.storm = { left: of, of, next: STORM.gather, hits: 0, called };
    this.w.emit({ type: 'envy', what: called ? 'called' : 'breaks' });
  }

  /** A fight that heaven would stop to watch. */
  private worthy() {
    const { w, p } = this;
    const near = w.enemies.filter((e) => e.alert && e.state !== 'dead' && e.state !== 'yield' && dist2(e.x, e.z, p.x, p.z) < 22);
    return near.length >= 3 || near.some((e) => GLOW.strong.includes(e.kind) || e.rank > p.rank);
  }

  private stepHeaven() {
    const { w, p } = this;
    if (p.state === 'dead') {
      if (this.storm) {
        this.storm = null;
        this.envy = 50;
      }
      return;
    }
    if (this.cloud) {
      this.cloudFor += TICK;
      const calm = w.boss || w.duel || w.writing || w.bout || w.tribulation || !w.inCombat;
      if (this.cloudFor > STORM.wait && this.faced > 2.5 && this.faced - TICK <= 2.5 && !calm && this.worthy() && w.rng() < STORM.chance) this.breakStorm(false);
    }
    const s = this.storm;
    if (!s) return;
    if (w.boss || w.duel || w.writing || w.bout || w.tribulation) return;
    s.next -= TICK;
    if (s.left > 0 && s.next <= 0) {
      s.left--;
      s.next = s.called ? STORM.calledGap : STORM.gap;
      const [x, z] = [p.x + p.vx * STORM.lead, p.z + p.vz * STORM.lead];
      w.addStrike({ shape: 'circle', x, y: w.floor(x, z, p.y + 1), z, yaw: 0, size: TRIBULATION.strikeRadius, spread: 0, warn: STORM.warn, damage: Math.round(w.realm.hp * STORM.damage), heavy: false, owner: STORM.owner, kind: 'lightning' });
    } else if (s.left <= 0 && !w.strikes.some((o) => o.owner === STORM.owner)) {
      this.storm = null;
      this.envy = 0;
      this.repay(KARMA.storm);
      this.purify(s.hits ? FATE.storm[0] : FATE.storm[1]);
      w.gainInsight(STORM.insight, p.rank);
      w.emit({ type: 'envy', what: s.hits ? 'done' : 'clean' });
    }
  }

  purify(n: number) {
    if (!this.birth) return;
    const before = this.purity;
    this.purity = clamp(before + n, 0, 100);
    // Only crossing the last line changes a number.
    if ((before >= FATE.whole) !== (this.purity >= FATE.whole)) this.w.measure();
  }

  /** Heaven's bolts strike whoever is there, the foes first. */
  boltLands(s: Strike) {
    for (const e of [...this.w.enemies]) if (e.state !== 'dead' && e.state !== 'yield' && dist2(e.x, e.z, s.x, s.z) < s.size + ENEMIES[e.kind].radius && Math.abs(e.y - s.y) < 3) this.w.hitEnemy(e, STORM.foes, STORM.poise, true, true, true, this.p);
  }

  // ---- In a fight

  /** Makes a wound smaller, for whatever reason there is. */
  wound(damage: number, sky: boolean) {
    if (this.soft > 0 && this.birth && this.purity >= FATE.jade && !sky) {
      this.soft = 0;
      damage *= 0.75;
    }
    // Heaven wants to be feared, and the dead fear nothing.
    if (sky && this.storm) damage = Math.min(damage, Math.max(0, this.p.hp + this.wet - 1));
    const run = Math.min(this.wet, damage);
    this.wet -= run;
    return damage - run;
  }

  /** The player's sword has gone through these, all in one stroke. */
  landed(struck: Enemy[]) {
    if (this.birth?.blood !== 'yin' || !struck.length) return;
    for (const e of struck) this.chill(e, YIN.foe);
    this.cold = Math.min(100, this.cold + YIN.own);
  }

  private chill(e: Enemy, n: number) {
    if (e.state === 'dead' || e.state === 'yield') return;
    e.chill = (e.chill ?? 0) + n;
    if (e.chill < 100) return;
    e.chill = firm(e) ? 25 : 45;
    this.w.emit({ type: 'frozen', x: e.x, y: e.y, z: e.z, enemy: e.id });
    if (firm(e)) this.w.shake(e, YIN.shake);
    if (e.state !== 'lifted' && (!firm(e) || e.poise >= ENEMIES[e.kind].poise)) this.w.stagger(e);
  }

  private letColdOut() {
    if (this.cold < YIN.least) return;
    const { w, p, cold } = this;
    const great = cold >= YIN.great;
    this.cold = 0;
    w.emit({ type: 'frost', x: p.x, y: p.y, z: p.z, r: YIN.reach, great });
    for (const e of [...w.enemies]) {
      if (e.state === 'dead' || e.state === 'yield' || dist2(e.x, e.z, p.x, p.z) > YIN.reach + ENEMIES[e.kind].radius || Math.abs(e.y - p.y) > 3) continue;
      w.hitEnemy(e, cold * YIN.burst * (great ? YIN.share : 1), 8, great, false, true, p);
      this.chill(e, great ? 60 : cold / 2);
    }
  }

  /** Someone else's ink over the player's health. */
  private spill() {
    const full = this.w.realm.hp;
    if (this.path === 'dark') this.wet = Math.min(full * PATHS.wetMost, this.wet + full * PATHS.wet);
  }

  private playNotes() {
    if (!this.notes) return;
    const { w, p, notes } = this;
    this.notes = 0;
    w.emit({ type: 'chime', x: p.x, y: p.y, z: p.z, notes });
    const near = w.enemies.filter((e) => e.state !== 'dead' && e.state !== 'yield' && Math.abs(e.y - p.y) < 4 && dist2(e.x, e.z, p.x, p.z) < CHIME.reach + ENEMIES[e.kind].radius).sort((a, b) => dist2(a.x, a.z, p.x, p.z) - dist2(b.x, b.z, p.x, p.z));
    near.forEach((e, i) => w.hitEnemy(e, CHIME.play[notes] * (i ? CHIME.others : 1), CHIME.poise * notes, notes >= 3, false, true, p));
  }

  private stroke(s: Stroke) {
    if (this.sect !== 'yong') return;
    this.strokeFor = ARTS.last;
    if (this.strokes.has(s)) return;
    this.strokes.add(s);
    if (this.strokes.size === ARTS.free) this.free = true;
    if (this.strokes.size < ARTS.all) return;
    const { w, p } = this;
    this.strokes.clear();
    w.emit({ type: 'yong', x: p.x, y: p.y, z: p.z });
    for (const e of [...w.enemies]) {
      if (e.state === 'dead' || e.state === 'yield' || dist2(e.x, e.z, p.x, p.z) > ARTS.reach || Math.abs(e.y - p.y) > 4) continue;
      if (firm(e)) w.shake(e, ARTS.shake);
      if (e.state !== 'lifted' && e.state !== 'stagger' && (!firm(e) || e.poise >= ENEMIES[e.kind].poise)) w.stagger(e);
    }
  }

  private threwBack(enemy?: number) {
    const { w, p } = this;
    const by = w.enemies.find((e) => e.id === enemy && e.state !== 'dead');
    if (this.path === 'right' && by) {
      w.shake(by, PATHS.shake);
      if (by.state !== 'stagger' && by.state !== 'lifted' && by.poise >= ENEMIES[by.kind].poise) w.stagger(by);
    }
    if (this.sect !== 'sleeves' || !by) return;
    const next = w.enemies.filter((e) => e !== by && e.state !== 'dead' && e.state !== 'yield' && dist2(e.x, e.z, p.x, p.z) < ARTS.loadReach && Math.abs(e.y - p.y) < 3).sort((a, b) => dist2(a.x, a.z, by.x, by.z) - dist2(b.x, b.z, by.x, by.z))[0];
    if (next) w.hitEnemy(next, ARTS.load, ARTS.loadPoise, true, false, true, p);
  }

  /** The player has dodged out of this blow, and others still stand in it. */
  slipped(s: Strike, covers: (e: Enemy) => boolean) {
    if (this.path !== 'crooked' || !s.damage) return;
    for (const e of [...this.w.enemies]) if (e.id !== s.owner && e.state !== 'dead' && e.state !== 'yield' && covers(e)) this.w.hitEnemy(e, PATHS.splash, PATHS.splashPoise, true, false, true, this.p);
  }

  /** The end of one tick of the world: hears what has happened in it. */
  step() {
    const { w, p } = this;
    if (this.offer) p.safeTime = Math.max(p.safeTime, 0.5);
    const inBout = w.bout;
    // What one deed sets off may set off another, but never the first again.
    for (let i = 0; i < w.events.length; i++) this.hear(w.events[i]);
    if (inBout) {
      const { sect, kind } = inBout;
      const end = w.bout === inBout ? stepBout(w, p, TICK, w.events) : null;
      if (end) this.boutOver(kind, sect, end === 'won');
    }
    // Time takes everything back.
    const fight = w.inCombat;
    if (!fight) this.cold = Math.max(0, this.cold - YIN.fade * TICK);
    this.wet = Math.max(0, this.wet - w.realm.hp * PATHS.dry * TICK);
    this.soft -= TICK;
    if (this.notes && (this.noteFor -= TICK) <= 0) this.notes = 0;
    if (this.strokes.size && (this.strokeFor -= TICK) <= 0) this.strokes.clear();
    if (fight && !this.fighting) {
      this.clean = true;
      this.faced = 0;
    }
    if (fight) this.faced += TICK;
    if (!fight && this.fighting && this.clean && this.faced > 4 && p.state !== 'dead') this.provoke(ENVY_FOR.clean);
    this.fighting = fight;
    if (this.cold >= 100 && p.grounded && p.state !== 'dead' && !['flash', 'finish', 'art'].includes(p.state)) {
      this.cold = 0;
      p.hp = Math.max(Math.min(p.hp, w.realm.hp * 0.05), p.hp - w.realm.hp * YIN.hurt);
      p.state = 'hurt';
      p.t = -0.5;
      p.done = false;
      w.emit({ type: 'frozen', x: p.x, y: p.y, z: p.z, enemy: 0 });
    }
    this.stepHeaven();
    this.stepDue();
  }

  private hear(e: GameEvent) {
    const { w, p } = this;
    const yin = this.birth?.blood === 'yin';
    const chime = this.birth?.blood === 'chime';
    switch (e.type) {
      case 'swing': if (e.combo === 2) this.stroke('cut'); break;
      case 'air': this.stroke('air'); break;
      case 'plunge': this.stroke('plunge'); break;
      case 'flash': this.stroke('flash'); break;
      case 'shadow':
        this.stroke('shadow');
        this.provoke(ENVY_FOR.shadow);
        break;
      case 'deflect': {
        this.stroke('deflect');
        this.soft = 6;
        this.habit('deflect');
        if (chime) {
          this.notes = Math.min(CHIME.most, this.notes + 1);
          this.noteFor = CHIME.last;
        }
        if (yin) this.letColdOut();
        if (!e.sky) this.provoke(ENVY_FOR.deflect);
        else if (this.birth && this.purity >= FATE.clear) {
          const near = w.enemies.filter((o) => o.state !== 'dead' && o.state !== 'yield' && dist2(o.x, o.z, p.x, p.z) < 16).sort((a, b) => dist2(a.x, a.z, p.x, p.z) - dist2(b.x, b.z, p.x, p.z))[0];
          if (near && !w.tribulation) w.hitEnemy(near, STORM.foes, STORM.poise, true, true, true, p);
        }
        this.threwBack(e.enemy);
        break;
      }
      case 'dodge': {
        const foe = w.enemies.filter((o) => o.alert && o.state !== 'dead' && o.state !== 'yield').sort((a, b) => dist2(a.x, a.z, p.x, p.z) - dist2(b.x, b.z, p.x, p.z))[0];
        if (foe && dist2(foe.x, foe.z, p.x, p.z) < 14) this.habit(sideOf(p, foe));
        break;
      }
      case 'cast':
        this.stroke('cast');
        this.loaded = this.hand ? ARTS.hand : 1;
        if (this.hand) this.owe('loan', KARMA.loan);
        this.free = this.hand = false;
        if (yin) this.letColdOut();
        if (chime) this.playNotes();
        break;
      case 'finished':
        this.stroke('finished');
        this.provoke(ENVY_FOR.finished);
        this.spill();
        if (this.sect === 'borrowed') this.hand = true;
        if (yin) this.letColdOut();
        if (chime) this.playNotes();
        break;
      case 'block': this.notes = 0; break;
      case 'hurt':
        this.clean = false;
        this.notes = Math.max(0, this.notes - 1);
        if (!e.sky) break;
        if (w.tribulation) this.struck++;
        if (this.storm) this.storm.hits++;
        if (this.birth?.body === 'flawless') this.purify(-FATE.flaw);
        break;
      case 'tribulation': this.struck = 0; break;
      case 'tribulationFailed': this.struck = 0; break;
      case 'spared':
        if (e.by === p && w.enemies.find((o) => o.id === e.enemy)?.last) this.deed('spare');
        break;
      case 'hit': {
        if (!e.killed || e.by !== p) break;
        const foe = w.enemies.find((o) => o.id === e.enemy);
        this.spill();
        if (foe?.kind === 'bandit' || foe?.kind === 'archer') this.earn(KARMA.drop);
        if (foe?.last) this.deed('kill');
        break;
      }
      case 'rankUp':
        if (e.step !== 'tier') break;
        if (this.birth?.root === 'sharp') this.owe('root', KARMA.root);
        this.purify(FATE.gate[this.struck ? 0 : 1]);
        if (!this.birth && this.tier >= FATE.birth) this.due = { what: 'birth', in: 5 };
        break;
      case 'rest':
        this.cold = this.notes = this.wet = 0;
        if (this.asked > 0) this.asked--;
        if (w.tribulation) break;
        this.wake(1.6);
        if (this.asked === 0 && this.sect) this.due = { what: 'rivals', in: 1.6 };
        else if (this.birth && this.tier >= this.demon && this.counts.spare + this.counts.take + this.counts.kill >= DEMONS.deeds) this.due = { what: 'demon', in: 1.6 };
        break;
    }
  }

  private habit(h: Habit) {
    this.habits.push(h);
    if (this.habits.length > DEMONS.habits) this.habits.shift();
  }

  /** Puts the next question once all is quiet. */
  private stepDue() {
    const { w, p, due } = this;
    if (!due || !this.asks || this.offer || w.inCombat || w.crossing || p.state === 'dead' || !p.grounded || (due.in -= TICK) > 0) return;
    this.due = null;
    if (due.what === 'birth') {
      this.heard = true;
      this.askBirth();
    }
    else if (due.what === 'rivals' && this.sect) {
      this.asked = -1;
      this.put({ id: 'rivals', han: RIVALS.han, name: RIVALS.name, text: SECT_LORE[this.sect].exposed, options: [
        { id: 'fight', name: RIVALS.fight, note: RIVALS.fightNote },
        { id: 'pay', name: RIVALS.pay.replace('{n}', String(RIVAL.price)), note: RIVALS.payNote, shut: this.silver < RIVAL.price ? `You have ${this.silver} silver` : undefined },
        { id: 'own', name: RIVALS.own, note: RIVALS.ownNote },
      ] });
    } else if (due.what === 'demon') {
      this.put({ id: 'demon', han: DEMON.han, name: DEMON.name, text: DEMON.waits, options: [{ id: 'fight', name: DEMON.face, note: DEMON.faceNote }, { id: 'later', name: DEMON.later, note: DEMON.laterNote }] });
    }
  }

  private boutOver(kind: 'trial' | 'rival' | 'demon', sect: SectId | undefined, won: boolean) {
    const { w, p } = this;
    if (kind !== 'demon' && won) p.hp = w.realm.hp;
    if (kind === 'trial' && sect) {
      if (won) this.join(sect, false);
      else w.emit({ type: 'sect', id: sect, how: 'lost' });
    } else if (kind === 'rival' && sect) {
      if (won) w.emit({ type: 'sect', id: sect, how: 'settled' });
      else this.expel();
    } else if (kind === 'demon' && !won) w.emit({ type: 'notice', text: DEMON.lost });
  }
}

/** How fast a foe can still move in the cold. */
export const paceOf = (e: Enemy) => ((e.chill ?? 0) >= YIN.half ? (firm(e) ? YIN.slowFirm : YIN.slow) : 1);
