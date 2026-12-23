import { clamp, dist2, lerp, makeRng, yawTo, type Rng } from './math';
import { BODY_LORE, DEMON, GRADES, PILL_LORE, SECT_LORE } from '../lore/fate';
import { startBrew, stepBrew, PILLS, POISON, RECIPES, STRENGTH, type Brew, type Grade, type PillKind } from './pills';
import { SECT_OF_NPC, SECTS, type Mods, type SectId, type TrialRule, type Way } from './sects';
import { REALMS, TICK, type Realm } from './tuning';
import { idleInput, type Enemy, type Input } from './types';
import type { World } from './world';

/**
 * Birth, body, karma, heaven's envy, heart demons, the three ways, sects and pills.
 * They are one machine: a purer body draws envy, envy brings lightning, lightning tempers the body. Haste and foul deeds bring karma,
 * karma brings the heart demon, and every cure costs something from another part. docs/FATE.md has the whole design.
 * Whoever has not chosen a birth is untouched by all of it, so the bots and old saves play as before.
 */

export type Talent = 'sharp' | 'middling' | 'dull';
export type Physique = 'mortal' | 'jade' | 'stone' | 'flawless';
export type Blood = 'plain' | 'yin' | 'yang' | 'ink';
export interface Birth {
  talent: Talent;
  physique: Physique;
  blood: Blood;
}

export const TALENTS: Record<Talent, { mods: Partial<Mods>; debt?: number; growth?: number }> = {
  sharp: { mods: { essence: 1.4 }, debt: 12 },
  middling: { mods: {} },
  dull: { mods: { essence: 0.75, karma: 0.5 }, growth: 0.05 },
};
export const PHYSIQUES: Record<Physique, { mods: Partial<Mods>; purity: number }> = {
  mortal: { mods: {}, purity: 50 },
  jade: { mods: { hp: 1.2, qi: 0.85 }, purity: 72 },
  stone: { mods: { hp: 1.4, essence: 0.85 }, purity: 35 },
  flawless: { mods: { hp: 1.1, qi: 1.1, power: 1.1 }, purity: 100 },
};
export const BLOODS: Record<Blood, { mods: Partial<Mods>; envy: number }> = {
  plain: { mods: {}, envy: 0 },
  yin: { mods: {}, envy: 14 },
  yang: { mods: { power: 1.15 }, envy: 14 },
  ink: { mods: { hp: 0.85 }, envy: 8 },
};

export const FATE = {
  /** Karma from which a heart demon answers a rest, and what beating it is worth. */
  demon: 35, calmed: 30, devoured: 15, eaten: 0.03,
  /** Envy below this goes unnoticed. Seconds between storms at the least and the most envy. */
  notice: 20, seldom: 420, often: 110,
  bolt: 0.14,
  /** Most times that lightning can temper a flawless body, and what each is worth. */
  tempers: 9, temper: 0.03,
  yield: { share: 0.35, chance: 0.65, seconds: 5, reach: 3 },
  /** Seconds of peace before a bribe comes back. */
  debt: 240,
  /** Deeds that make a way, and how far ahead it must be. */
  way: 5, lead: 2,
  chill: { hit: 7, out: 40, fade: 5, hurt: 0.14, slow: 0.5, seconds: 2.5 },
  furnace: { x: -5.6, z: 159.6, region: 'valley' },
};

export interface FateSave {
  birth: Birth | null;
  karma: number;
  deeds: Record<Way, number>;
  silver: number;
  purity: number;
  toxin: number;
  temper: number;
  growth: number;
  eaten: number;
  /** A heart demon has won, and has not been beaten since. */
  haunted: boolean;
  sect: SectId | null;
  /** Seconds until someone asks about a bribe, or null when all is honest. */
  debt: number | null;
  /** Kneeling people killed since joining. */
  killed: number;
  pills: Record<PillKind, [number, number, number]>;
  /** How much softer the next tribulation is, 0 to 1. */
  ward: number;
  /** Seconds to the next storm of envy. */
  storm: number;
}

const blank = (): FateSave => ({
  birth: null, karma: 0, deeds: { right: 0, crooked: 0, dark: 0 }, silver: 0, purity: 50, toxin: 0, temper: 0, growth: 0, eaten: 0, haunted: false,
  sect: null, debt: null, killed: 0, pills: { barrier: [0, 0, 0], bone: [0, 0, 0], heart: [0, 0, 0] }, ward: 0, storm: -1,
});

export interface Option {
  id: string;
  label: string;
  note?: string;
  off?: boolean;
}
export interface Offer {
  from: SectId | 'furnace';
  title: string;
  han: string;
  text: string;
  options: Option[];
}

export interface Trial {
  sect: SectId;
  rule: TrialRule;
  /** Someone came about a bribe, and this is no entrance. */
  exposed: boolean;
  at: { x: number; z: number };
  begun: boolean;
  left: number;
  done: number;
  foes: number[];
}

export interface EnvyStorm {
  next: number;
  left: number;
  all: number;
  hurt: boolean;
}

const HUMAN = ['bandit', 'archer'];
const same: Mods = { hp: 1, qi: 1, power: 1, essence: 1, karma: 1, envy: 1, silver: 1 };

export class Fate {
  s = blank();
  offer: Offer | null = null;
  brew: Brew | null = null;
  trial: Trial | null = null;
  storm: EnvyStorm | null = null;
  /** The heart demon, while it is being fought. */
  demon: Enemy | null = null;
  private demonIn = 0;
  /** Those who kneel and ask for their lives, with the seconds they wait. */
  readonly kneeling = new Map<number, number>();
  /** Those who have been let go. */
  private readonly leaving = new Map<number, number>();
  private readonly asked = new Set<number>();
  /** Those slowed by cold yin. */
  private readonly chilled = new Map<number, number>();
  /** Cold in the player's own blood, 0 to 100. */
  chill = 0;
  /** Pockets in from the cold of lying down: karma as last shown to the player. */
  private readonly rng: Rng;
  private readonly shaped: Realm = { ...REALMS[0] };

  constructor(private readonly w: World, seed: number, save?: FateSave) {
    this.rng = makeRng((seed ^ 0x5a1e) + 1);
    if (save) this.s = { ...blank(), ...structuredClone(save) };
    if (this.s.sect && !SECTS[this.s.sect]) this.s.sect = null;
  }

  get born() {
    return !!this.s.birth;
  }

  toSave(): FateSave | undefined {
    return this.born ? structuredClone(this.s) : undefined;
  }

  bear(birth: Birth) {
    this.s = { ...blank(), birth: { ...birth }, purity: PHYSIQUES[birth.physique].purity };
    this.setStorm(0.5);
    const p = this.w.player;
    p.hp = this.w.realm.hp;
    p.qi = this.w.realm.qi;
  }

  /** The way that the player's deeds have made. */
  get way(): Way | null {
    const [first, second] = (Object.entries(this.s.deeds) as [Way, number][]).sort((a, b) => b[1] - a[1]);
    return first[1] >= FATE.way && first[1] >= second[1] + FATE.lead ? first[0] : null;
  }

  mod(key: keyof Mods) {
    const { birth, sect } = this.s;
    if (!birth) return same[key];
    let m = (TALENTS[birth.talent].mods[key] ?? 1) * (PHYSIQUES[birth.physique].mods[key] ?? 1) * (BLOODS[birth.blood].mods[key] ?? 1) * (sect ? SECTS[sect].mods[key] ?? 1 : 1);
    if (key === 'envy' && this.way === 'crooked') m *= 0.6;
    if (key === 'qi' && this.way === 'crooked') m *= 0.9;
    return m;
  }

  /** The realm's numbers as this body has them. How far it runs and leaps never changes, because the land is built on that. */
  shape(r: Realm): Realm {
    const { s, w } = this;
    if (!s.birth) return r;
    const o = Object.assign(this.shaped, r);
    const haunted = s.haunted ? 0.85 : 1;
    o.hp = Math.round(r.hp * this.mod('hp') * (0.92 + (0.16 * s.purity) / 100) * (1 + s.temper * FATE.temper));
    o.qi = Math.round(r.qi * this.mod('qi') * (1 - (0.3 * s.toxin) / 100) * haunted);
    o.power = r.power * this.mod('power') * (1 + s.growth + s.eaten * FATE.eaten + s.temper * 0.01) * haunted;
    if (this.way === 'dark') o.power *= 1 + s.karma / 500;
    if (s.birth.blood === 'ink') o.power *= 1 + 0.35 * clamp(1 - w.player.hp / o.hp, 0, 1);
    return o;
  }

  get body() {
    return BODY_LORE.find((b) => this.s.purity >= b.from)!;
  }

  /** 0..100, how much heaven minds. */
  get envy() {
    const { birth, purity, temper } = this.s;
    if (!birth) return 0;
    return clamp((Math.max(0, purity - 65) * 1.3 + BLOODS[birth.blood].envy + temper * 4) * this.mod('envy'), 0, 100);
  }

  /** How hard a tribulation strikes, against the usual 1. */
  get wrath() {
    return this.born ? (1 + this.s.karma / 150) * (1 - this.s.ward) : 1;
  }

  get healing() {
    return this.s.birth?.blood === 'yang' ? 0.6 : 1;
  }

  get herbs() {
    return (this.s.sect && SECTS[this.s.sect].herbs) || 9;
  }

  addKarma(n: number) {
    if (!this.born || !n) return;
    const { s } = this;
    if (n > 0) n *= this.mod('karma');
    s.karma = clamp(s.karma + n, 0, 100);
    this.w.emit({ type: 'karma', amount: Math.round(n) });
  }

  private deed(way: Way, n = 1) {
    const was = this.way;
    this.s.deeds[way] += n;
    if (this.way && this.way !== was) this.w.emit({ type: 'way', way: this.way });
  }

  private earn(n: number) {
    const got = Math.round(n * this.mod('silver'));
    if (got > 0) {
      this.s.silver += got;
      this.w.emit({ type: 'silver', amount: got });
    }
  }

  private setStorm(share = 1) {
    this.s.storm = share * lerp(FATE.seldom, FATE.often, this.envy / 100) * (0.8 + this.rng() * 0.4);
  }

  // ---- What the buttons do ----

  /** Someone kneeling, or the furnace. */
  near(): { kind: 'kneel'; enemy: Enemy } | { kind: 'furnace' } | null {
    const { w } = this;
    const p = w.player;
    for (const id of this.kneeling.keys()) {
      const e = w.enemies.find((o) => o.id === id);
      if (e && dist2(e.x, e.z, p.x, p.z) < FATE.yield.reach && Math.abs(e.y - p.y) < 2) return { kind: 'kneel', enemy: e };
    }
    const f = FATE.furnace;
    if (w.region.id === f.region && dist2(p.x, p.z, f.x, f.z) < 2.6 && Math.abs(p.y - w.terrain.height(f.x, f.z)) < 1.5) return { kind: 'furnace' };
    return null;
  }

  /** True when the button has been used up here. */
  interact(): boolean {
    const near = this.near();
    if (!near) return false;
    const { w } = this;
    if (near.kind === 'kneel') {
      const { enemy: e } = near;
      this.letGo(e);
      w.gainEssence(5);
      this.deed('right');
      this.addKarma(-4);
      w.emit({ type: 'mercy', enemy: e.id, how: 'spared' });
    } else if (!this.born) w.emit({ type: 'unborn' });
    else if (w.inCombat || this.storm) w.emit({ type: 'notice', text: 'Not with company.' });
    else this.openFurnace();
    return true;
  }

  /** Called when someone has been spoken to. */
  spoke(npc: string) {
    const sect = SECT_OF_NPC[npc];
    if (!sect || this.trial || this.storm || this.w.inCombat) return;
    if (!this.born) {
      if (npc !== 'elder') this.w.emit({ type: 'unborn' });
      return;
    }
    const { s } = this;
    const lore = SECT_LORE[sect.id];
    const options: Option[] = [];
    let text = lore.offer;
    if (s.sect === sect.id) {
      text = lore.member;
      options.push({ id: 'quit', label: 'Leave the sect', note: 'Karma +5' });
    } else if ((sect.most !== undefined && s.karma > sect.most) || (sect.least !== undefined && s.karma < sect.least)) text = lore.refuses!;
    else {
      const poor = s.silver < sect.bribe;
      const leaving = s.sect ? `You would leave the ${SECT_LORE[s.sect].name}. Karma +5. ` : '';
      options.push({ id: 'trial', label: lore.trial, note: leaving + lore.trialNote });
      options.push({ id: 'bribe', label: lore.bribe.replace('{n}', String(sect.bribe)), note: poor ? `You have ${s.silver} silver` : `${leaving}Karma +${8}, and somebody may ask about it later`, off: poor });
    }
    options.push({ id: 'no', label: 'Not today' });
    this.show({ from: sect.id, title: `${lore.name}: ${lore.who}`, han: lore.han, text: `${text}`, options });
  }

  private openFurnace() {
    const { s, w } = this;
    this.show({
      from: 'furnace', title: "Sister Lan's furnace", han: '丹爐',
      text: `"Lampblack, glue and herbs, rolled like an ink stick. Feed the fire by hand and keep it where the pill wants it." You have ${w.player.herbs} herbs and ${s.silver} silver.`,
      options: [
        ...PILLS.map((k) => {
          const { herbs, silver } = RECIPES[k];
          return { id: k, label: `${PILL_LORE[k].name} ${PILL_LORE[k].han}`, note: `${PILL_LORE[k].does}. ${herbs} herbs, ${silver} silver`, off: w.player.herbs < herbs || s.silver < silver };
        }),
        { id: 'no', label: 'Leave it' },
      ],
    });
  }

  private show(offer: Offer) {
    this.offer = offer;
    this.w.emit({ type: 'offer' });
  }

  choose(id: string) {
    const { offer, s, w } = this;
    const option = offer?.options.find((o) => o.id === id);
    if (!offer || !option || option.off) return;
    this.offer = null;
    if (id === 'no') return;
    if (offer.from === 'furnace') {
      const pill = id as PillKind;
      w.player.herbs -= RECIPES[pill].herbs;
      s.silver -= RECIPES[pill].silver;
      this.brew = startBrew(pill, this.rng() * 6.283);
      return;
    }
    const sect = SECTS[offer.from];
    if (id === 'quit') {
      s.sect = null;
      s.debt = null;
      this.addKarma(5);
      this.late.push({ type: 'sect', sect: sect.id, how: 'left' });
    } else if (id === 'trial') {
      const p = w.player;
      this.trial = { sect: sect.id, rule: sect.trial, exposed: false, at: sect.trial.at ?? { x: p.x, z: p.z }, begun: false, left: sect.trial.seconds, done: 0, foes: [] };
    } else {
      if (sect.id === 'beggars') {
        s.silver = 0;
        w.player.herbs = 0;
      } else s.silver -= sect.bribe;
      this.join(sect.id);
      s.debt = FATE.debt;
      this.deed('crooked', 2);
      this.addKarma(8);
      this.late.push({ type: 'sect', sect: sect.id, how: 'bribed' });
    }
  }

  /** What happened between two ticks, told on the next. */
  private late: Parameters<World['emit']>[0][] = [];

  private join(id: SectId) {
    const { s, w } = this;
    if (s.sect && s.sect !== id) this.addKarma(5);
    s.sect = id;
    s.debt = null;
    s.killed = 0;
    if (SECTS[id].mods.silver === 0) s.silver = 0;
    w.player.herbs = Math.min(w.player.herbs, this.herbs);
  }

  /** Takes the best pill of a kind. */
  take(kind: PillKind) {
    const { s } = this;
    const grade = ([3, 2, 1] as const).find((g) => s.pills[kind][g - 1] > 0);
    if (!grade || this.w.tribulation || this.w.boss) return;
    s.pills[kind][grade - 1]--;
    const much = STRENGTH[grade];
    s.toxin = clamp(s.toxin + POISON[grade], 0, 100);
    if (kind === 'barrier') s.ward = Math.max(s.ward, 0.4 * much);
    else if (kind === 'bone') this.purify(8 * much);
    else this.addKarma(-14 * much);
    this.late.push({ type: 'pill', pill: kind, grade });
  }

  /** Poison sets a limit to how pure a body can be. */
  private purify(n: number) {
    const { s } = this;
    const was = this.body;
    s.purity = clamp(s.purity + n, 0, Math.max(s.purity, 100 - s.toxin * 0.5));
    if (this.body !== was && this.body.from > was.from) this.late.push({ type: 'body', name: this.body.name });
  }

  // ---- What goes on by itself ----

  /** The furnace and an open question have the hands and the ear of the player. */
  steer(input: Input): Input {
    if (!this.brew && !this.offer) return input;
    const p = this.w.player;
    p.wantAttack = p.wantJump = p.wantDodge = 0;
    if (this.brew) {
      if (input.dodge) {
        this.brew = null;
        this.w.emit({ type: 'brewed', pill: 'bone', grade: 0 });
      } else this.fed = input.attackHeld || input.jumpHeld;
    }
    return { ...idleInput(), yaw: input.yaw, pitch: input.pitch };
  }
  fed = false;

  /** Moves those who do not fight. True when the enemy needs nothing else this tick. */
  leads(e: Enemy, dt: number) {
    const wait = this.kneeling.get(e.id);
    if (wait !== undefined && e.state === 'stagger') {
      e.t = 0.3;
      e.vx = e.vz = 0;
      if (wait - dt <= 0) {
        // Nobody spoke, so he bought his life.
        this.earn(5);
        this.deed('crooked');
        this.w.emit({ type: 'mercy', enemy: e.id, how: 'bought' });
        this.letGo(e);
      } else this.kneeling.set(e.id, wait - dt);
      return true;
    }
    const left = this.leaving.get(e.id);
    if (left === undefined) return false;
    const { w } = this;
    e.yaw = yawTo(w.player.x, w.player.z, e.x, e.z);
    e.vx = Math.sin(e.yaw) * 6.5;
    e.vz = Math.cos(e.yaw) * 6.5;
    const [x, z] = [e.x + e.vx * dt, e.z + e.vz * dt];
    if (!w.blocked(x, z, e.y, 1.7) && w.floor(x, z, e.y) > 0) {
      e.x = x;
      e.z = z;
      e.y = w.floor(x, z, e.y + 0.5);
    }
    if (left - dt <= 0) {
      this.leaving.delete(e.id);
      w.enemies = w.enemies.filter((o) => o !== e);
    } else this.leaving.set(e.id, left - dt);
    return true;
  }

  /** Can this one still be fought? Those let go cannot. */
  gone(e: Enemy) {
    return this.leaving.has(e.id);
  }

  /** How fast an enemy moves, against the usual 1. A blow on its way keeps its time, or the mark on the ground would lie. */
  pace(e: Enemy) {
    return this.chilled.has(e.id) && e.state !== 'windup' && e.state !== 'recover' ? FATE.chill.slow : 1;
  }

  private letGo(e: Enemy) {
    this.kneeling.delete(e.id);
    this.leaving.set(e.id, 3.5);
    e.state = 'chase';
    e.alert = false;
    e.attack = null;
  }

  step() {
    const { w, s } = this;
    for (const e of this.late.splice(0)) w.emit(e);
    if (!s.birth) return;
    const p = w.player;
    // A copy, because what follows adds events of its own.
    for (const e of [...w.events]) {
      if (e.type === 'hit') this.struck(e.enemy, e.killed);
      else if (e.type === 'breakthrough') this.broke();
      else if (e.type === 'rest') this.rested();
      else if (e.type === 'deflect' || e.type === 'cast') {
        this.chill = Math.max(0, this.chill - FATE.chill.out);
        if (e.type === 'deflect' && this.trial?.begun && this.trial.rule.rule === 'return') this.trial.done++;
      } else if (e.type === 'hurt') {
        if (this.storm) this.storm.hurt = true;
        if (this.trial?.begun && this.trial.rule.rule === 'endure') this.trial.done++;
        if (this.brew) {
          this.brew = null;
          w.emit({ type: 'brewed', pill: 'bone', grade: 0 });
        }
      } else if (e.type === 'swing' && this.trial?.begun && this.trial.rule.rule === 'endure') this.endTrial(false);
      else if (e.type === 'died') this.died();
      else if (e.type === 'tribulationFailed') s.ward = 0;
      else if (e.type === 'travel' || e.type === 'respawn') this.scatter();
    }
    const { realm } = w;
    p.hp = Math.min(p.hp, realm.hp);
    p.qi = Math.min(p.qi, realm.qi);
    p.herbs = Math.min(p.herbs, this.herbs);
    if (p.state === 'dead') return;
    for (const [id, left] of this.chilled) if (left <= TICK) this.chilled.delete(id); else this.chilled.set(id, left - TICK);
    if (this.chill > 0) this.stepChill();
    if (this.brew) this.stepFire(this.brew);
    if (this.trial) this.stepTrial(this.trial);
    if (this.demonIn > 0 && !w.tribulation && (this.demonIn -= TICK) <= 0) this.rouse();
    if (this.demon) this.stepDemon(this.demon);
    this.stepEnvy();
    if (s.debt !== null && this.calm && (s.debt -= TICK) <= 0) this.expose();
  }

  /** Nothing is going on that heaven or a creditor would interrupt. */
  get calm() {
    const { w } = this;
    const p = w.player;
    return !w.inCombat && !w.crossing && !(w as { duel?: unknown }).duel && !this.offer && !this.brew && !this.trial && !this.storm && !this.demon && this.demonIn <= 0 && p.grounded && !p.onWater && p.state === 'move';
  }

  private struck(id: number, killed: boolean) {
    const { s, w } = this;
    const e = w.enemies.find((o) => o.id === id);
    if (!e) return;
    if (s.birth!.blood === 'yin') {
      this.chilled.set(id, FATE.chill.seconds);
      this.chill += FATE.chill.hit;
    }
    const human = HUMAN.includes(e.kind) && !this.trial?.foes.includes(id);
    if (killed) {
      if (e === this.demon) this.beatDemon();
      if (!human) return;
      this.earn(2 + Math.floor(this.rng() * 2));
      if (this.kneeling.delete(id)) {
        this.deed('dark');
        this.addKarma(this.way === 'right' ? 12 : 6);
        w.emit({ type: 'mercy', enemy: id, how: 'killed' });
        if (s.sect && SECTS[s.sect].mercy && ++s.killed >= SECTS[s.sect].mercy!) this.expel();
      }
    } else if (human && !this.asked.has(id) && e.hp < e.maxHp * FATE.yield.share && e.state !== 'lifted') {
      this.asked.add(id);
      if (this.rng() > FATE.yield.chance) return;
      w.stagger(e);
      e.alert = false;
      this.kneeling.set(id, FATE.yield.seconds);
      w.emit({ type: 'kneel', enemy: id });
    }
  }

  private broke() {
    const { s } = this;
    const t = TALENTS[s.birth!.talent];
    s.growth += t.growth ?? 0;
    s.ward = 0;
    this.addKarma(t.debt ?? 0);
    this.purify(6);
  }

  private rested() {
    const { s, w } = this;
    this.kneeling.clear();
    this.leaving.clear();
    this.chilled.clear();
    this.chill = 0;
    if (this.way === 'right') this.addKarma(-Math.min(10, s.karma));
    else if (this.way !== 'dark') this.addKarma(-Math.min(3, s.karma));
    if (s.karma >= FATE.demon && !w.tribulation) this.demonIn = 1.4;
  }

  private died() {
    if (this.demon) this.s.haunted = true;
    if (this.trial) this.endTrial(false);
    this.storm = null;
  }

  /** Whatever was going on here is over. */
  private scatter() {
    this.demon = this.storm = this.offer = this.brew = null;
    this.demonIn = 0;
    if (this.trial?.exposed) this.expel();
    this.trial = null;
    this.chill = 0;
    this.kneeling.clear();
    this.leaving.clear();
  }

  private stepChill() {
    const { w } = this;
    const p = w.player;
    this.chill = Math.max(0, this.chill - FATE.chill.fade * TICK);
    if (this.chill < 100) return;
    this.chill = 30;
    p.hp = Math.max(1, p.hp - w.realm.hp * FATE.chill.hurt);
    p.qi *= 0.5;
    w.emit({ type: 'frozen' });
  }

  private stepFire(b: Brew) {
    const { s, w } = this;
    const grade = stepBrew(b, this.fed, TICK);
    if (grade === null) return;
    this.brew = null;
    if (grade > 0) s.pills[b.pill][grade - 1]++;
    // Heaven looks up when something comes out perfect.
    if (grade === 3 && s.storm > 0) s.storm *= 0.6;
    w.emit({ type: 'brewed', pill: b.pill, grade });
  }

  /** A free spot this far from a place, if there is one. */
  private spot(x: number, z: number, r: number, turn: number) {
    const { w } = this;
    const y = w.floor(x, z, w.player.y + 3);
    for (let k = 0; k < 12; k++) {
      const a = turn + (k / 12) * 6.283;
      const [sx, sz] = [x + Math.sin(a) * r, z + Math.cos(a) * r];
      const ground = w.floor(sx, sz, y + 1.5);
      if (!w.blocked(sx, sz, ground, 2) && ground > 0.3 && Math.abs(ground - y) < 2) return { x: sx, z: sz, y: ground + 0.5 };
    }
    return { x, z, y: y + 0.5 };
  }

  private summon(kind: Enemy['kind'], x: number, z: number, r: number, turn: number) {
    const { w } = this;
    const at = this.spot(x, z, r, turn);
    const e = w.spawn(kind, at.x, at.z, at.y);
    e.alert = true;
    e.rest = 1.6;
    e.yaw = yawTo(e.x, e.z, w.player.x, w.player.z);
    this.asked.add(e.id);
    return e;
  }

  private stepTrial(t: Trial) {
    const { w } = this;
    const p = w.player;
    const d = dist2(p.x, p.z, t.at.x, t.at.z);
    if (!t.begun) {
      if (d > 7 || !p.grounded || w.tribulation || w.boss) return;
      t.begun = true;
      t.foes = t.rule.foes.map((k, i) => this.summon(k, t.at.x, t.at.z, 7, p.yaw + (i / t.rule.foes.length) * 6.283).id);
      w.emit({ type: 'trial', how: 'begun', sect: t.sect });
      return;
    }
    t.left -= TICK;
    const foes = w.enemies.filter((e) => t.foes.includes(e.id) && e.state !== 'dead');
    if (t.rule.rule === 'win') t.done = t.foes.length - foes.length;
    // The stone is there to strike, not to be broken.
    else for (const e of foes) e.hp = e.maxHp;
    for (const e of foes) e.alert = true;
    if (t.done >= t.rule.need) this.endTrial(true);
    else if (t.left <= 0 || d > 32) this.endTrial(false);
  }

  private endTrial(won: boolean) {
    const { w, s } = this;
    const t = this.trial!;
    this.trial = null;
    w.enemies = w.enemies.filter((e) => !t.foes.includes(e.id) || e.state === 'dead');
    for (const id of t.foes) w.dropStrikes(id);
    if (t.exposed) {
      if (!won) {
        this.expel();
        return;
      }
      s.debt = null;
      w.emit({ type: 'sect', sect: t.sect, how: 'settled' });
    } else if (won) {
      this.join(t.sect);
      const { way } = SECTS[t.sect];
      if (way) this.deed(way, 2);
      w.emit({ type: 'sect', sect: t.sect, how: 'joined' });
    } else w.emit({ type: 'trial', how: 'lost', sect: t.sect });
  }

  private expose() {
    const { s, w } = this;
    s.debt = null;
    if (!s.sect) return;
    const p = w.player;
    const rule: TrialRule = { rule: 'win', need: 2, seconds: 90, foes: ['bandit', 'bandit'] };
    this.trial = { sect: s.sect, rule, exposed: true, at: { x: p.x, z: p.z }, begun: false, left: rule.seconds, done: 0, foes: [] };
  }

  private expel() {
    const { s, w } = this;
    if (!s.sect) return;
    const { sect } = s;
    s.sect = null;
    s.debt = null;
    this.addKarma(5);
    w.emit({ type: 'sect', sect, how: 'expelled' });
  }

  private rouse() {
    const { w, s } = this;
    const p = w.player;
    if (w.boss || p.state === 'dead') return;
    if (p.state === 'meditate') p.state = 'move';
    const e = this.summon('demon', p.x, p.z, 6, p.yaw);
    // As strong as whoever made it.
    e.tier = p.realm;
    e.maxHp = e.hp = Math.round(e.hp * w.realm.power * (1 + s.karma / 120) * (this.way === 'dark' ? 1.25 : 1));
    this.demon = e;
    w.emit({ type: 'demon', how: 'come' });
  }

  private stepDemon(e: Enemy) {
    const { w } = this;
    if (!w.enemies.includes(e) || dist2(e.x, e.z, w.player.x, w.player.z) > 38 || w.boss) {
      // Whoever runs from it takes it along.
      this.demon = null;
      this.s.haunted = true;
      w.enemies = w.enemies.filter((o) => o !== e);
      w.dropStrikes(e.id);
      w.emit({ type: 'demon', how: 'fled' });
      return;
    }
    e.alert = true;
  }

  private beatDemon() {
    const { s, w } = this;
    this.demon = null;
    s.haunted = false;
    const eats = this.way === 'dark' && s.eaten < 5;
    if (eats) s.eaten++;
    this.addKarma(-(eats ? FATE.devoured : FATE.calmed));
    w.emit({ type: 'demon', how: eats ? 'devoured' : 'calmed' });
  }

  private stepEnvy() {
    const { s, w } = this;
    const p = w.player;
    if (!this.storm) {
      if (this.envy < FATE.notice || !this.calm) return;
      if (s.storm < 0) this.setStorm(0.5);
      // The timer was set for the envy of that day, and more envy hurries it.
      if ((s.storm -= TICK * (0.7 + this.envy / 140)) > 0) return;
      const n = 5 + Math.round(this.envy / 14) + p.realm;
      this.storm = { next: 2.6, left: n, all: n, hurt: false };
      w.emit({ type: 'envy', how: 'begun' });
      return;
    }
    const st = this.storm;
    if (w.boss || w.tribulation || w.crossing) {
      this.storm = null;
      this.setStorm(0.5);
      return;
    }
    if ((st.next -= TICK) > 0) return;
    if (st.left <= 0) {
      this.weathered(st);
      return;
    }
    const k = 1 - st.left / st.all;
    st.left--;
    st.next = st.left ? lerp(1.05, 0.62, k) : 1.4;
    const bolt = (x: number, z: number, warn = 0.95) => w.addStrike({
      shape: 'circle', x, y: w.floor(x, z, p.y + 3), z, yaw: 0, size: 2.5, spread: 0, warn, damage: Math.round(w.realm.hp * FATE.bolt), heavy: false, owner: 0, kind: 'lightning',
    });
    const lead = this.rng() < 0.5 ? 0.6 : 0;
    bolt(p.x + p.vx * lead, p.z + p.vz * lead);
    if (st.left % 3 === 0) {
      const a = this.rng() * 6.283;
      for (const side of [-1, 1]) bolt(p.x + Math.sin(a) * side * 5.5, p.z + Math.cos(a) * side * 5.5, 1.2);
    }
  }

  private weathered(st: EnvyStorm) {
    const { s, w } = this;
    this.storm = null;
    const pure = s.purity >= 100;
    // Lightning burns the poison out first.
    s.toxin = Math.max(0, s.toxin - 30);
    if (!pure) this.purify(st.hurt ? 5 : 8);
    else if (s.temper < FATE.tempers) s.temper++;
    this.setStorm();
    w.emit({ type: 'envy', how: pure ? 'tempered' : 'weathered' });
  }

  /** What the player should be told is going on, or nothing. */
  get goal(): { text: string; x: number; y: number; z: number } | null {
    const t = this.trial;
    if (!t) return null;
    const y = this.w.terrain.height(t.at.x, t.at.z);
    const what = t.rule.rule === 'win' ? 'beaten' : t.rule.rule === 'return' ? 'blows thrown back' : 'blows taken';
    const { name } = SECT_LORE[t.sect];
    return { text: t.begun ? `${t.done} of ${t.rule.need} ${what}, ${Math.ceil(t.left)} s left` : `Go to the practice ground of the ${name}`, ...t.at, y };
  }
}

export const gradeName = (g: Grade) => GRADES[g];
export const demonLore = DEMON;
