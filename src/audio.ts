import { type Place, type Scene, midi, Score } from './audio/score';
import { Bus, filter, Synth, type ShotOptions } from './audio/synth';
import { riverAt, TOWER, TOWN } from './sim/farbank';
import { STICK, STUDIO, WAYHOUSE, WELL } from './sim/inkstone';
import { LAKE, PEAK, VILLAGE, type Deck, type EnemyKind, type Region } from './sim/level';
import { MASTERS } from './lore/masters';
import { isMaster, type ManualId } from './sim/duels';
import { clamp, dist2, lerp, smooth } from './sim/math';
import { deckHeight } from './sim/terrain';
import { ART, COMBO, ECHO, FINISH, FLASH, PAINT, RIDE, RISE } from './sim/tuning';
import type { Enemy, GameEvent, Painted, Strike } from './sim/types';
import { WATER, type World } from './sim/world';
import { bound } from './view/poses';
import { FALL } from './view/scenery';

/** Turns what happens in the game into sound. Instruments are in audio/synth, the music in audio/score. */

/** Where a sound comes from, as the listener hears it. */
interface Spot {
  gain: number;
  pan: number;
  wet: number;
}
const HERE: Spot = { gain: 1, pan: 0, wet: 0.06 };

/** Steps to lamps in quick succession play through the start of the gorge's tune. */
const LAMP_TUNE = [7, 9, 10, 9, 8, 7, 9, 8, 6, 8, 9, 7];

/** And throws from bamboo to bamboo through the forest's. */
const STEM_TUNE = [7, 8, 10, 9, 8, 10, 12, 13, 12, 10, 9, 8];

const KINDS_WITH_BLADES: EnemyKind[] = ['bandit', 'shade'];

/** How much each enemy near the player drives the fight's music. */
const HEAT: Partial<Record<EnemyKind, number>> = { guardian: 0.65, wolf: 0.2, snuffer: 0.38, moth: 0.2, sealer: 0.6, droplet: 0.12 };

/** First notes of each region's tune, for a breakthrough. */
const OPENING: Record<Region['id'], number[]> = { valley: [7, 8, 10, 12, 13], farbank: [7, 9, 10, 13, 12], inkstone: [6, 8, 9, 12, 11] };
const SWEEP: Record<Region['id'], number[]> = { valley: [5, 7, 8, 10, 12, 13], farbank: [5, 7, 9, 10, 12, 14], inkstone: [6, 8, 9, 11, 13, 14] };

/** What enemies do. All of it sounds lower while time is slow for them. */
const THEIRS: GameEvent['type'][] = ['strike', 'windup', 'alert', 'shoot'];

/** How long the music may fall behind while time is slow. */
const LAG = 0.32;

export class Sound {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private duck!: GainNode;
  /** Slowed time: the music goes dull, sinks in pitch as it falls behind, and grows faint. */
  private dull!: BiquadFilterNode;
  private lag!: DelayNode;
  private hush!: GainNode;
  /** 0 when time runs as it should, 1 when it is slow, 2 when the player holds it still for a great move. */
  private spell = 0;
  private drag = 1;
  private synth!: Synth;
  private score!: Score;
  private fx!: Bus;
  /** Warnings that grow until a blow lands. When time changes its pace they have to be begun again. */
  private omens!: Bus;
  private nature!: Bus;
  private wind!: GainNode;
  private windTone!: BiquadFilterNode;
  private leaves!: GainNode;
  private water!: GainNode;
  private rush!: GainNode;
  /** Water that runs in one place: the waterfall, or the river in the gorge. */
  private stream!: GainNode;
  private streamTone!: BiquadFilterNode;
  private streamSide!: StereoPannerNode;
  /** The nearest lit beacon. */
  private fire!: GainNode;
  private fireSide!: StereoPannerNode;
  private nextEmber = 0;
  private region: Region['id'] | null = null;
  /** When each kind of sound last played. */
  private readonly last = new Map<string, number>();
  private yaw: number | undefined;
  private before = 0;
  private stride = 0;
  /** When the next foot meets the wall, how many have, and when the player was last on one. */
  private nextFoot = 0;
  private feet = 0;
  private walled = -9;
  private nextBird = 4;
  private nextRumble = 0;
  private nextBeat = 0;
  private nextLamp = 0;
  private nextBell = 0;
  private nextWatch = 0;
  private nextLeaf = 0;
  private nextCreak = 0;
  /** Quick pickups climb a scale. */
  private ladder = 0;
  private lampNote = 0;
  /** Throws from stem to stem, in one flight. */
  private throws = 0;
  private nextStrain = 0;
  private nextDrip = 0;
  private nextWing = 0;
  /** The flat of the sword on snow, from the first ride on. */
  private skate: [GainNode, BiquadFilterNode] | null = null;
  /** The voice in the wind over the Inkstone. */
  private howl: [GainNode, BiquadFilterNode] | null = null;
  private nextIce = 0;
  private nextGrind = 0;
  volume = 0.8;

  /** Browsers allow sound only after a tap or key. */
  start() {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const C = window.AudioContext;
    if (!C) return;
    const ctx = (this.ctx = new C());
    // Everything meets here, is held under the ceiling, and only then follows the volume slider.
    const mix = ctx.createGain();
    const press = ctx.createDynamicsCompressor();
    press.threshold.value = -10;
    press.knee.value = 8;
    press.ratio.value = 4;
    press.attack.value = 0.003;
    press.release.value = 0.16;
    const ceiling = ctx.createWaveShaper();
    ceiling.curve = Float32Array.from({ length: 2049 }, (_, i) => {
      const x = (i / 1024 - 1) * 2;
      const a = Math.abs(x);
      return Math.sign(x) * (a < 0.7 ? a : 0.7 + 0.25 * Math.tanh((a - 0.7) / 0.25));
    });
    // The curve covers -2..2, and the compressor adds about 3 dB that nobody asked for.
    const half = ctx.createGain();
    half.gain.value = 0.5 * 0.82;
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    mix.connect(press).connect(half).connect(ceiling).connect(this.master).connect(ctx.destination);

    this.synth = new Synth(ctx, mix);
    this.fx = new Bus(ctx, mix, this.synth.hall, 0);
    this.omens = new Bus(ctx, mix, this.synth.hall, 0);
    this.nature = new Bus(ctx, mix, this.synth.hall, 0.1);
    this.duck = ctx.createGain();
    const music = ctx.createGain();
    music.gain.value = 0.62;
    this.dull = filter(ctx, 'lowpass', 20000);
    this.lag = ctx.createDelay(0.5);
    this.hush = ctx.createGain();
    this.duck.connect(this.dull).connect(this.lag).connect(this.hush).connect(music).connect(mix);

    // Combat first: a fight can start seconds after the first tap.
    const { synth } = this;
    synth.want('swish', 0, 1, 2);
    synth.want('cut', 0, 1, 2);
    synth.want('grass', 0, 1, 2);
    synth.want('earth', 0, 1, 2);
    this.score = new Score(synth, this.duck);
    for (const [name, n] of [['sweep', 2], ['gash', 2], ['hurt', 1], ['steel', 2], ['parry', 1], ['cloth', 2], ['burst', 1], ['stone', 2], ['boom', 1], ['growl', 1], ['bow', 1], ['rock', 3], ['wood', 3], ['splash', 3], ['bird', 4], ['heart', 1], ['sink', 1], ['thunder', 2], ['rumble', 1], ['brush', 2], ['silk', 2], ['plummet', 3], ['drip', 3], ['ink', 3]] as [string, number][])
      synth.want(name, ...Array.from({ length: n }, (_, i) => i));
    synth.want('chime', ...[10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 8, 9].map(midi));
    synth.want('pipa', ...[0, 3, 15].map(midi));
    synth.want('culm', 0, 1, 2);
    synth.want('rustle', 0, 1);
    synth.want('broom', 0, 1);
    synth.want('creak', 0, 1);
    synth.want('qing', midi(15));

    [this.wind, this.windTone] = this.weather('bandpass', 380, 0.7);
    [this.leaves] = this.weather('bandpass', 4200, 0.6);
    [this.water] = this.weather('lowpass', 620, 0.4);
    [this.rush] = this.weather('bandpass', 1300, 0.5);
    this.streamSide = ctx.createStereoPanner();
    this.streamSide.connect(this.nature.out);
    [this.stream, this.streamTone] = this.weather('bandpass', 800, 0.35, this.streamSide);
    this.fireSide = ctx.createStereoPanner();
    this.fireSide.connect(this.nature.out);
    [this.fire] = this.weather('bandpass', 330, 0.5, this.fireSide);
    this.nextBird = ctx.currentTime + 2;
    this.nextLeaf = ctx.currentTime + 3;
  }

  /** Endless noise through one filter, silent until its level is raised. */
  private weather(type: BiquadFilterType, freq: number, q: number, to: AudioNode = this.nature.out): [GainNode, BiquadFilterNode] {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.synth.noise;
    s.loop = true;
    const f = filter(ctx, type, freq, q);
    const g = ctx.createGain();
    g.gain.value = 0;
    s.connect(f).connect(g).connect(to);
    s.start(0, Math.random() * 3);
    return [g, f];
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.ctx) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }

  pause(on: boolean) {
    if (!this.ctx) return;
    if (on) void this.ctx.suspend();
    else void this.ctx.resume();
  }

  /** False when this kind of sound played less than `gap` seconds ago. Stops a dozen at once from piling up. */
  private free(key: string, gap: number) {
    const now = this.ctx!.currentTime;
    if (now - (this.last.get(key) ?? -9) < gap) return false;
    this.last.set(key, now);
    return true;
  }

  /** Lowers the music for a moment. */
  private dip(to: number, seconds: number) {
    const t = this.ctx!.currentTime;
    this.duck.gain.cancelScheduledValues(t);
    this.duck.gain.setTargetAtTime(to, t, 0.02);
    this.duck.gain.setTargetAtTime(1, t + seconds, 0.35);
  }

  private hear(w: World, x: number, z: number): Spot {
    const p = w.player;
    const dx = x - p.x;
    const dz = z - p.z;
    const d = Math.hypot(dx, dz);
    // The camera's right is (-cos, sin) when it looks along (sin, cos).
    const side = this.yaw === undefined || d < 0.1 ? 0 : (-dx * Math.cos(this.yaw) + dz * Math.sin(this.yaw)) / d;
    return { gain: 1 / (1 + (d / 13) ** 2), pan: side * 0.75 * Math.min(1, d / 4), wet: 0.06 + Math.min(0.3, d * 0.012) };
  }

  private one(name: string, kinds: number, spot: Spot, gain: number, o: ShotOptions = {}) {
    this.synth.shot(this.fx, name, Math.floor(Math.random() * kinds), {
      ...o, gain: gain * spot.gain, pan: spot.pan, wet: o.wet ?? spot.wet, rate: (o.rate ?? 1) * (spot === HERE ? 1 : this.drag) * (0.96 + Math.random() * 0.08),
    });
  }

  private pluck(steps: number[], at: number, every: number, gain: number, name = 'zheng') {
    steps.forEach((n, i) => this.synth.shot(this.fx, name, midi(n), { at: at + i * every, gain: gain * (1 + i * 0.03), wet: 0.35 }));
  }

  play(events: GameEvent[], w: World) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const { synth, fx } = this;
    /** Later than now when a beacon's tune has to finish first. */
    let after = t + 0.35;
    const find = (id: number) => w.enemies.find((e) => e.id === id);
    for (const e of events) {
      this.drag = w.pace < 1 && THEIRS.includes(e.type) ? 0.7 : 1;
      switch (e.type) {
        case 'swing': this.swing(e.combo, t); break;
        case 'shadow': this.inkShadow(t); break;
        case 'flash': {
          const to = this.hear(w, e.toX, e.toZ);
          synth.swell(fx, t, FLASH.travel, 700, 5200, 1.1, 0.5, to.pan);
          this.one('cloth', 2, HERE, 0.25, { rate: 1.4 });
          // Heard once the cut is already made.
          this.one('steel', 2, HERE, 0.3, { at: t + FLASH.hit, rate: 1.26, wet: 0.45 });
          this.one('silk', 2, HERE, 0.34, { at: t + FLASH.hit - 0.02, rate: 1.4, wet: 0.2 });
          break;
        }
        case 'rise':
          synth.swell(fx, t, RISE.hit + 0.16, 320, 3000, 1.2, 0.34);
          synth.tone(fx, t + RISE.hit - 0.04, 0.34, 147, 587, 0.13, 'triangle', 0.08);
          this.one('sweep', 1, HERE, 0.26, { rate: 1.25 });
          this.pluck([5, 7, 8, 10], t + RISE.hit, 0.04, 0.17, 'pipa');
          break;
        case 'lifted': {
          const foe = find(e.enemy);
          if (!foe || !this.free('lifted', 0.05)) break;
          const at = this.hear(w, foe.x, foe.z);
          this.one('tom', 1, at, 0.4, { rate: 1.15 });
          this.one('cloth', 2, at, 0.35, { at: t + 0.05, rate: 0.8 });
          break;
        }
        case 'air':
          // Each cut one step higher. The tune wants the plunge to answer it.
          if (e.combo < 2) synth.shot(fx, 'swish', e.combo, { gain: 0.24, rate: 1.12 + e.combo * 0.1, wet: 0.08 });
          else this.one('sweep', 1, HERE, 0.27, { rate: 1.3 });
          this.pluck([[10], [11], [13, 15]][Math.min(e.combo, 2)], t + 0.08, 0.05, 0.22, 'pipa');
          break;
        case 'tread': {
          const foe = find(e.enemy);
          this.one('muyu', 1, foe ? this.hear(w, foe.x, foe.z) : HERE, 0.4, { rate: 1.3 });
          this.one('cloth', 1, HERE, 0.2, { rate: 1.35 });
          this.pluck([12, 15], t + 0.02, 0.07, 0.12, 'float');
          break;
        }
        case 'finish': this.drawn(t); break;
        case 'finished': this.lastStroke(this.hear(w, e.x, e.z), t); break;
        case 'art': this.gather(t); break;
        case 'artWave': this.volley(e.n, t); break;
        case 'artEnd': this.oneLine(t); break;
        case 'intentFull':
          // Two bronze bells a fifth apart, and the blade hums with them.
          synth.shot(fx, 'zhong', midi(10), { at: t + 0.06, gain: 0.25, wet: 0.35 });
          synth.shot(fx, 'zhong', midi(13), { at: t + 0.24, gain: 0.3, wet: 0.4 });
          synth.shot(fx, 'steel', 0, { at: t + 0.24, gain: 0.1, wet: 0.5 });
          this.dip(0.55, 0.6);
          break;
        case 'hit': {
          if (!this.free('hit', 0.03)) break;
          const at = this.hear(w, e.x, e.z);
          const struck = find(e.enemy)?.kind;
          const stone = struck === 'guardian';
          if (stone) this.one('stone', 2, at, e.heavy ? 0.8 : 0.65);
          if (e.heavy) {
            this.one('gash', 2, at, stone ? 0.6 : 0.95);
            this.dip(0.7, 0.12);
          } else this.one('cut', 3, at, stone ? 0.4 : 0.8);
          if (struck === 'moth') this.one('flutter', 2, at, 0.35, { rate: 1.2 });
          else if (struck === 'husk') this.one('lamp', 2, at, 0.5, { rate: 1.3 });
          else if (struck) this.inked(struck, e.killed, at, t);
          if (e.killed && struck && isMaster(struck)) {
            // Down on one knee, and nobody is hurt.
            this.one('cloth', 2, at, 0.4, { at: t + 0.1, rate: 0.75 });
            this.one('drum', 1, at, 0.5, { rate: 0.8, wet: 0.35 });
            this.dip(0.2, 1);
          } else if (e.killed) this.one('burst', 1, at, struck === 'moth' ? 0.4 : 0.6, { at: t + 0.04, wet: 0.2, rate: struck === 'moth' ? 1.4 : 1 });
          // The light inside goes out.
          if (e.killed && (struck === 'husk' || struck === 'moth')) this.one('snuff', 1, at, 0.4, { at: t + 0.12, wet: 0.2 });
          break;
        }
        case 'pass': {
          // Through a drawing of a man, and nothing there. No thump, so that it cannot be taken for a hit.
          const foe = find(e.enemy);
          if (foe && this.free('pass', 0.06)) this.one('brush', 2, this.hear(w, foe.x, foe.z), 0.3, { rate: 2.1, wet: 0.25 });
          break;
        }
        case 'hurt':
          this.one('hurt', 1, HERE, clamp(0.6 + e.damage * 0.008, 0.6, 0.9));
          this.dip(0.5, 0.25);
          break;
        case 'block': this.one('parry', 1, HERE, 0.55); break;
        case 'deflect':
          this.one('steel', 2, HERE, 0.9, { wet: 0.4, rate: 1 });
          this.dip(0.4, 0.4);
          break;
        case 'wall':
          // Up from the ground in one breath, with the robe behind.
          this.one('cloth', 2, HERE, 0.26, { rate: 1.2 });
          synth.swell(fx, t, 0.42, 420, e.side ? 2100 : 2900, 1, 0.17, -0.3 * e.side);
          this.nextFoot = t;
          this.feet = 0;
          break;
        case 'jump':
          // Both feet against the wall.
          if (t - this.walled < 0.12) {
            this.one('rock', 3, HERE, 0.42, { rate: 0.85, wet: 0.12 });
            this.one('cloth', 2, HERE, 0.2, { rate: 0.95 });
          }
          this.one('cloth', 1, HERE, e.second ? 0.17 : 0.13, { rate: e.second ? 1.3 : 1 });
          if (e.second) this.pluck([13, 15], t, 0.05, 0.05, 'chime');
          break;
        case 'land': {
          const hard = smooth(6, 20, e.speed);
          this.footstep(w, 0.24 + hard * 0.36);
          if (e.speed > 12) this.one('boom', 1, HERE, hard * 0.3, { rate: 1.3 });
          break;
        }
        case 'dodge': this.one('cloth', 2, HERE, 0.2, { rate: 1.15 }); break;
        case 'plunge':
          synth.swell(fx, t, 0.3, 700, 3600, 1.4, 0.24);
          this.one('sweep', 1, HERE, 0.22);
          break;
        case 'splash': this.one('splash', 3, HERE, 0.14); break;
        case 'sink': this.one('sink', 1, HERE, 0.42); break;
        case 'cast': this.cast(e.technique, t); break;
        case 'inkburst': {
          const at = this.hear(w, e.x, e.z);
          this.one('splash', 3, at, 0.5, { rate: 0.7 });
          this.one('boom', 1, at, 0.35, { rate: 1.5 });
          break;
        }
        case 'ripple':
          this.one('boom', 1, HERE, 0.7);
          this.one('splash', 3, HERE, 0.45, { rate: 0.6 });
          synth.tone(fx, t, 0.8, 587, 147, 0.14, 'sine');
          this.dip(0.5, 0.3);
          break;
        case 'heal': this.pluck([10, 12, 13, 15], t, 0.07, 0.1, 'chime'); this.pluck([5, 8], t, 0.07, 0.24); break;
        case 'herb': this.pluck([8, 10], t, 0.07, 0.24); this.one('grass', 3, HERE, 0.3); break;
        case 'lotus': this.pluck([5, 8, 10, 12, 13], t, 0.075, 0.32); this.pluck([15, 18, 20], t + 0.3, 0.1, 0.09, 'chime'); break;
        case 'stem':
          this.one('culm', 3, HERE, 0.2, { rate: 0.8, wet: 0.12 });
          this.one('cloth', 2, HERE, 0.18, { rate: 1.1 });
          this.one('creak', 2, HERE, 0.23, { at: t + 0.06, rate: 1.15, wet: 0.1 });
          this.nextStrain = t + 0.6;
          break;
        case 'fling': {
          // The stem whips back past the ear, and each throw of one flight is the next note of a tune.
          this.throws = t - (this.last.get('fling') ?? -9) < 3 ? (this.throws + 1) % STEM_TUNE.length : 0;
          this.last.set('fling', t);
          synth.swell(fx, t, 0.2, 500, 2400, 1, 0.28);
          this.one('sweep', 1, HERE, 0.14, { rate: 0.95 });
          this.one('culm', 3, HERE, 0.17, { at: t + 0.05, rate: 0.65, wet: 0.25 });
          this.one('rustle', 2, HERE, 0.26, { at: t + 0.04, rate: 1.25, wet: 0.2 });
          this.pluck([STEM_TUNE[this.throws]], t + 0.04, 0, 0.2, 'zheng');
          break;
        }
        case 'swift':
          // The air opens, and stays open for as long as the step lasts.
          synth.swell(fx, t, 0.4, 450, 2300, 0.9, 0.24);
          this.one('cloth', 2, HERE, 0.26, { rate: 1.25 });
          this.pluck([10, 13], t + 0.1, 0.07, 0.08, 'chime');
          break;
        case 'yield': {
          const foe = find(e.enemy);
          if (!foe) break;
          const at = this.hear(w, foe.x, foe.z);
          if (foe.kind === 'wolf') this.one('growl', 1, at, 0.5, { rate: 1.9 });
          else if (foe.kind === 'moth') this.one('flutter', 2, at, 0.5, { rate: 1.3 });
          else {
            // The blade falls flat and bounces once, and then the knees.
            this.one('parry', 1, at, 0.36, { at: t + 0.12, rate: 1.45, wet: 0.15 });
            this.one('parry', 1, at, 0.17, { at: t + 0.27, rate: 1.7, wet: 0.15 });
            this.one('cloth', 2, at, 0.35, { at: t + 0.2, rate: 0.8 });
            this.one('earth', 3, at, 0.45, { at: t + 0.4, rate: 0.75 });
          }
          break;
        }
        case 'spared':
          this.pluck([5, 8, 12], t + 0.05, 0.16, 0.16, 'float');
          synth.shot(fx, 'qing', midi(15), { at: t + 0.55, gain: 0.08, wet: 0.45 });
          break;
        case 'essence':
          // Rare, and warm: it glows for a while.
          this.pluck([5, 8, 10], t, 0.09, 0.26);
          this.pluck([12, 15], t + 0.27, 0.12, 0.09, 'chime');
          synth.swell(fx, t, 0.5, 400, 1500, 1, 0.13);
          break;
        case 'insight': {
          const quick = t - (this.last.get('insight') ?? -9) < 4;
          this.ladder = quick ? Math.min(this.ladder + 1, 8) : 0;
          if (this.free('insight', 0.05)) this.pluck([10 + this.ladder], t + 0.18, 0, 0.075, 'chime');
          break;
        }
        case 'full':
          this.pluck(SWEEP[w.region.id], after, 0.08, 0.3);
          synth.shot(fx, 'bell', 0, { at: after, gain: 0.35, wet: 0.4 });
          this.dip(0.5, 1.2);
          break;
        case 'noQi': this.one('block', 1, HERE, 0.22, { rate: 0.5 }); this.one('block', 1, HERE, 0.16, { rate: 0.42, at: t + 0.09 }); break;
        case 'alert': { const foe = find(e.enemy); if (foe) this.alert(foe, w, t); break; }
        case 'windup': { const foe = find(e.enemy); if (foe) this.windup(foe, w, t); break; }
        case 'shoot':
          if (e.kind === 'arrow') { if (this.free('arrow', 0.04)) this.one('bow', 1, this.from(w, 'archer'), 0.7); }
          else if (e.kind === 'orb' && w.region.id === 'farbank') this.spark(w, t);
          else if (e.kind === 'orb' && w.region.id === 'inkstone') {
            const at = this.from(w, 'blot');
            this.one('ink', 3, at, 0.7, { rate: 0.8 });
            this.one('splash', 3, at, 0.45, { rate: 0.7 });
          } else if (e.kind === 'crescent') {
            // The player's own comes with a cast.
            if (!events.some((o) => o.type === 'cast') && this.free('copied', 0.05)) this.copied('crescent', this.from(w, 'copyist'), t);
          }
          else if (e.kind === 'orb') { const at = this.from(w, 'wraith'); this.one('splash', 3, at, 0.35, { rate: 0.8 }); synth.tone(fx, t, 0.4, 320, 760, 0.1 * at.gain, 'sine', 0.02, at.pan); }
          else if (e.kind === 'sword') { if (this.free('sword', 0.045)) synth.shot(fx, 'chime', midi(13 + Math.floor(Math.random() * 6)), { gain: 0.1, pan: Math.random() - 0.5, wet: 0.2, rate: 1 }); }
          break;
        case 'strike': this.strike(e.strike, w); break;
        case 'stagger': {
          const foe = find(e.enemy);
          if (!foe) break;
          const at = this.hear(w, foe.x, foe.z);
          this.one('parry', 1, at, 0.4, { rate: 0.7 });
          synth.shot(fx, 'bright', 0, { gain: 0.2 * at.gain, glide: -3, pan: at.pan, wet: 0.2 });
          break;
        }
        case 'rest':
          synth.shot(fx, 'bell', 0, { gain: 0.5, wet: 0.5 });
          // The qin's harmonics, over a wooden fish.
          this.pluck([5, 8, 10, 12, 10, 13], t + 0.3, 0.3, 0.24, 'float');
          synth.shot(fx, 'qin', midi(0), { at: t + 0.3, gain: 0.5, wet: 0.3 });
          for (let i = 0; i < 4; i++) synth.shot(fx, 'muyu', 0, { at: t + 0.3 + i * 0.6, gain: 0.16, wet: 0.3 });
          this.dip(0.35, 2);
          break;
        case 'tribulation':
          this.score.hold(1.4);
          synth.shot(fx, 'gong', 0, { gain: 0.8, wet: 0.3 });
          this.one('thunder', 2, HERE, 0.45, { at: t + 0.5 });
          break;
        case 'write': synth.shot(fx, 'gong', 0, { gain: 0.7, wet: 0.35 }); break;
        // One note more of the scale for every stroke that stands.
        case 'stroke':
          synth.shot(fx, 'brush', 0, { gain: 0.6, rate: 0.7, wet: 0.35 });
          synth.shot(fx, 'zhong', midi(e.n), { at: t + 0.1, gain: 0.5, wet: 0.45 });
          this.pluck([e.n, e.n + 2, e.n + 5], t + 0.12, 0.09, 0.2);
          break;
        case 'oldSelf': synth.shot(fx, e.down ? 'bell' : 'gong', 0, { gain: 0.55, rate: e.down ? 1 : 0.8, wet: 0.4 }); break;
        case 'whole': this.triumph(t, 7, w.region.id); break;
        case 'treasure': this.pluck([0, 3, 5, 8, 10], t, 0.12, 0.26); break;
        case 'tribulationFailed': synth.shot(fx, 'gong', 0, { gain: 0.4, rate: 0.7, wet: 0.3 }); break;
        case 'bossStart':
          // Four Blows, as when a general walks on in the opera. The last one falls as the boss begins to move.
          this.score.hold(2.7);
          this.score.opera(fx, 'four', t, 0.135, 1.3);
          synth.shot(fx, 'gong', 0, { at: t + 16 * 0.135, gain: 0.6, wet: 0.3 });
          if (w.region.id === 'inkstone') {
            // Both of the bosses before him, note for note.
            this.score.hold(3.4);
            synth.line(fx, 'fiddle', t + 0.5, [{ at: 0, dur: 0.4, midi: 69 }, { at: 0.4, dur: 0.9, midi: 62 }, { at: 1.4, dur: 0.4, midi: 74 }, { at: 1.8, dur: 0.9, midi: 67 }], 0.12);
            break;
          }
          if (w.region.id === 'farbank') {
            this.darken(t + 0.3, 5);
            synth.line(fx, 'fiddle', t + 0.5, [{ at: 0, dur: 0.5, midi: 74 }, { at: 0.5, dur: 1.1, midi: 67 }], 0.12);
            break;
          }
          this.one('boom', 1, HERE, 0.5);
          synth.line(fx, 'fiddle', t + 0.5, [{ at: 0, dur: 0.5, midi: 69 }, { at: 0.5, dur: 1.1, midi: 62 }], 0.12);
          break;
        case 'bossPhase':
          this.score.opera(fx, 'wind', t, 0.07, 1.1);
          synth.shot(fx, 'gong', 0, { at: t + 0.56, gain: 0.8, rate: 1.1, wet: 0.3 });
          this.dip(0.3, 1.2);
          if (w.region.id === 'inkstone') {
            if (e.phase === 1) {
              this.one('cloth', 2, HERE, 0.3, { at: t + 0.5 });
              this.pluck([17, 15, 13], t + 0.5, 0.1, 0.1, 'chime');
            } else synth.shot(fx, 'brush', 0, { at: t + 0.7, gain: 0.6, rate: 0.55, wet: 0.35 });
          }
          if (w.region.id === 'farbank') {
            this.darken(t + 0.15, e.phase === 1 ? 7 : 4);
            // Wings rise from the wicks. Later the dark closes in, and is heard coming.
            if (e.phase === 1) for (const pan of [-0.5, 0.5]) synth.shot(fx, 'flutter', pan > 0 ? 1 : 0, { at: t + 0.9 + pan * 0.2, gain: 0.45, pan, rate: 0.85, wet: 0.2 });
            else synth.swell(fx, t + 0.4, 4.2, 900, 170, 0.8, 0.4);
          }
          break;
        case 'rankUp':
          if (e.step === 'tier') this.triumph(t, Math.max(4, w.player.realm), w.region.id);
          else if (e.step === 'level') {
            this.pluck([3, 5, 8, 10, 13], t, 0.06, 0.24);
            synth.shot(fx, 'bell', 0, { at: t + 0.24, gain: 0.26, rate: 1.2, wet: 0.4 });
          } else this.pluck([8, 10, 13], t, 0.06, 0.13, 'chime');
          break;
        case 'gate': case 'repaint': synth.shot(fx, 'bell', 0, { gain: 0.35, rate: 0.85, wet: 0.45 }); break;
        case 'breakthrough': this.triumph(t, e.realm, w.region.id); break;
        case 'bossDown':
          // The heaviest stroke in the game, whatever follows it.
          synth.shot(fx, 'boom', 0, { gain: 1, rate: 0.62, wet: 0.35 });
          synth.shot(fx, 'thunder', 1, { gain: 0.6, rate: 0.7, wet: 0.3 });
          synth.shot(fx, 'daluo', 0, { gain: 0.75, rate: 0.85, wet: 0.3 });
          synth.shot(fx, 'drum', 0, { gain: 0.7, rate: 0.8, wet: 0.2 });
          this.dip(0.1, 1.5);
          if (w.region.id === 'farbank') this.towerLit(t);
          else if (w.region.id === 'inkstone') this.firstLine(t);
          else this.triumph(t, 3, 'valley');
          this.score.finish();
          break;
        case 'fly':
          if (e.on) {
            synth.shot(fx, 'sweep', 0, { gain: 0.32, rate: 0.7, wet: 0.2 });
            this.one('steel', 2, HERE, 0.16, { wet: 0.5, rate: 0.75 });
            synth.swell(fx, t, 0.7, 300, 1800, 1, 0.25);
          } else this.one('cloth', 1, HERE, 0.22, { rate: 0.8 });
          break;
        case 'ride':
          if (e.on) {
            synth.shot(fx, 'sweep', 0, { gain: 0.26, rate: 0.85, wet: 0.15 });
            this.one('steel', 2, HERE, 0.12, { wet: 0.4, rate: 0.85 });
          } else this.one('cloth', 1, HERE, 0.2, { rate: 0.85 });
          if (!w.player.onWater && w.region.id === 'inkstone') this.one('snow', 3, HERE, 0.3, { rate: 0.8 });
          break;
        case 'launch': {
          const fast = smooth(8, 40, e.speed);
          this.one('cloth', 2, HERE, 0.2);
          synth.swell(fx, t, 0.3 + 0.35 * fast, 380, 1500 + 2200 * fast, 1, 0.16 + 0.34 * fast);
          if (fast > 0.4) this.pluck([8, 9, 11, 13, 14], t, 0.05, 0.05 + 0.06 * fast, 'chime');
          break;
        }
        case 'died':
          synth.shot(fx, 'gong', 0, { gain: 0.7, rate: 0.75, wet: 0.4 });
          this.pluck([5, 3, 1, 0, -5], t + 0.3, 0.32, 0.4);
          break;
        case 'respawn': synth.shot(fx, 'bell', 0, { gain: 0.32, wet: 0.5 }); break;
        case 'talk':
          // The night watchman is never without his clapper.
          if (e.name.startsWith('Rong')) for (const at of [0, 0.3]) this.one('culm', 1, HERE, 0.3, { at: t + at, wet: 0.12 });
          else {
            const master = MASTERS.find((m) => m.name === e.name);
            if (master) this.greet(master.id as ManualId, t);
            else this.pluck([5 + Math.floor(Math.random() * 4)], t, 0, 0.24, 'pipa');
          }
          break;
        case 'duel':
          // A bow with fist and palm, the clapper, and the first question.
          this.score.hold(1.5);
          this.one('cloth', 2, HERE, 0.3, { rate: 0.85 });
          for (const at of [0.35, 0.6]) synth.shot(fx, 'block', 0, { at: t + at, gain: 0.3, rate: 0.85, wet: 0.3 });
          synth.shot(fx, 'daluo', 0, { at: t + 0.85, gain: 0.45, wet: 0.35 });
          synth.shot(fx, 'gong', 0, { at: t + 0.85, gain: 0.3, rate: 1.1, wet: 0.4 });
          break;
        case 'duelWon':
          // Paper changes hands.
          synth.shot(fx, 'brush', 1, { gain: 0.3, rate: 2.2, wet: 0.2 });
          this.score.handOver(fx, e.id as ManualId, e.first);
          break;
        case 'duelLost':
          // No gong for this. The question is asked again, a little lower, by somebody who is smiling.
          this.score.hold(5);
          this.one('cloth', 2, HERE, 0.3, { rate: 0.8 });
          synth.shot(fx, 'muyu', 0, { at: t + 0.35, gain: 0.35, wet: 0.35 });
          this.pluck([5, 5, 7, 8, 7], t + 0.6, 0.24, 0.3);
          this.pluck([5, 3], t + 1.95, 0.3, 0.34);
          break;
        case 'sweep':
          // Once round, like a carrying pole.
          this.one('sweep', 2, HERE, 0.4, { rate: 0.72, wet: 0.12 });
          this.one('culm', 3, HERE, 0.22, { rate: 0.7 });
          break;
        case 'leaves': {
          const at = this.hear(w, e.x + Math.sin(e.yaw) * 4, e.z + Math.cos(e.yaw) * 4);
          this.one('broom', 2, at, 0.6, { rate: 0.8, wet: 0.25 });
          this.one('rustle', 2, at, 0.3, { rate: 1.6, wet: 0.25 });
          synth.swell(fx, t, 0.26, 700, 2700, 0.9, 0.4 * at.gain, at.pan);
          break;
        }
        case 'read':
          // One harmonic of the qin. Words that are new are answered by a bell stone and the open string.
          if (!e.first) {
            this.pluck([10], t, 0, 0.18, 'float');
            break;
          }
          synth.shot(fx, 'qin', midi(0), { gain: 0.34, wet: 0.35 });
          this.pluck([10, 12, 15], t + 0.12, 0.34, 0.2, 'float');
          synth.shot(fx, 'qing', midi(15), { at: t + 1.14, gain: 0.13, wet: 0.45 });
          this.dip(0.5, 1.4);
          break;
        case 'depart': this.voyage(t); break;
        case 'beacon': after = t + this.kindle(this.hear(w, e.x, e.z), w, t) + 0.4; break;
        case 'echo': this.echo(this.hear(w, e.toX, e.toZ), Math.hypot(e.toX - e.x, e.toY - e.y, e.toZ - e.z), t); break;
        case 'echoed': this.echoed(t); break;
        case 'paint': this.brush(e.bridge, w, t); break;
        case 'faded': this.faded(e.bridge, w, t); break;
        case 'travel':
          this.last.set('travel', t);
          this.landing(t);
          break;
        case 'notice': this.one('block', 1, HERE, 0.2, { rate: 0.75 }); break;
      }
    }
  }

  /** The nearest enemy of this kind, for events that do not say who made them. */
  private from(w: World, kind: EnemyKind): Spot {
    const p = w.player;
    let best: Enemy | null = null;
    let near = 1e9;
    for (const e of w.enemies) {
      const d = dist2(e.x, e.z, p.x, p.z) + (e.attack ? 0 : 50);
      if (e.kind === kind && d < near) [best, near] = [e, d];
    }
    return best ? this.hear(w, best.x, best.z) : { gain: 0.5, pan: 0, wet: 0.2 };
  }

  private swing(combo: number, t: number) {
    const { synth, fx } = this;
    const { hit } = COMBO[combo];
    if (combo === COMBO.length - 1) {
      // The Immortal Points the Way: drawn back without a sound, then one thin line.
      this.one('cloth', 2, HERE, 0.17, { rate: 0.9 });
      synth.swell(fx, t + hit - 0.14, 0.14, 1300, 6200, 1.5, 0.42);
      this.one('steel', 2, HERE, 0.09, { at: t + hit - 0.05, rate: 1.5, wet: 0.4 });
      this.one('sweep', 1, HERE, 0.2, { at: t + hit - 0.12, rate: 1.4 });
    } else if (combo === 3) {
      // The butterfly turns over twice, and the blade goes round with it.
      this.one('cloth', 2, HERE, 0.22);
      synth.shot(fx, 'swish', 1, { gain: 0.16, rate: 1.05, pan: -0.25, wet: 0.05 });
      this.one('sweep', 1, HERE, 0.27, { at: t + hit - 0.19 });
    } else if (combo === 2) this.one('sweep', 1, HERE, 0.23, { at: t + hit - 0.19, rate: 1.12 });
    else synth.shot(fx, 'swish', combo, { gain: 0.2, rate: 0.95 + Math.random() * 0.1, wet: 0.05 });
  }

  /** Ink Shadow: time runs down like a top. One harmonic of the qin hangs over it, and a heart beats twice. */
  private inkShadow(t: number) {
    const { synth, fx } = this;
    synth.tone(fx, t, 0.75, 784, 73, 0.13, 'sine', 0.01);
    synth.swell(fx, t, 0.5, 3600, 240, 1, 0.3);
    this.one('brush', 2, HERE, 0.45, { rate: 1.1, wet: 0.35 });
    synth.shot(fx, 'float', midi(12), { at: t + 0.04, gain: 0.15, wet: 0.6 });
    synth.shot(fx, 'qin', midi(0), { at: t + 0.04, gain: 0.24, glide: 5, wet: 0.4 });
    for (const at of [0.42, 0.98]) synth.shot(fx, 'heart', 0, { at: t + at, gain: 0.4, wet: 0.1 });
  }

  /** Before the Last Stroke: nothing but the clapper, closer and closer, and a breath. */
  private drawn(t: number) {
    const { synth, fx } = this;
    this.one('steel', 1, HERE, 0.13, { rate: 0.75, wet: 0.5 });
    [0, 0.15, 0.27, 0.35, 0.4].forEach((at, i) => synth.shot(fx, 'block', 0, { at: t + at, gain: 0.13 + i * 0.035, rate: 0.9, wet: 0.25 }));
    synth.swell(fx, t + 0.1, FINISH.from - 0.12, 380, 1500, 1.3, 0.16);
    synth.swell(fx, t + FINISH.from, FINISH.hit - FINISH.from, 1500, 6500, 1.2, 0.5);
  }

  /** The Last Stroke lands. Four strings at once, like torn silk. */
  private lastStroke(at: Spot, t: number) {
    const { synth, fx } = this;
    const { pan } = at;
    this.dip(0.1, 0.7);
    synth.shot(fx, 'silk', 0, { gain: 0.95, rate: 0.9, pan, wet: 0.35 });
    synth.shot(fx, 'gash', 1, { gain: 0.8, rate: 0.75, pan, wet: 0.2 });
    synth.shot(fx, 'boom', 0, { gain: 0.75, rate: 0.9, wet: 0.25 });
    synth.shot(fx, 'daluo', 0, { gain: 0.6, wet: 0.3 });
    synth.shot(fx, 'naobo', 0, { gain: 0.35, pan: -0.2, wet: 0.2 });
    this.pluck([0, 3, 5, 10], t, 0.006, 0.34, 'pipa');
    // The same stroke, as a brush makes it on paper.
    synth.shot(fx, 'brush', 0, { at: t + 0.02, gain: 0.7, rate: 0.85, wet: 0.3 });
    synth.shot(fx, 'steel', 0, { at: t + 0.03, gain: 0.32, rate: 0.75, pan: -pan, wet: 0.6 });
    synth.shot(fx, 'gong', 0, { at: t + 0.02, gain: 0.4, rate: 0.9, wet: 0.4 });
  }

  /** A Thousand Swords, One Line. The sky goes dark, and the swords are drawn in it one by one, faster than can be counted. */
  private gather(t: number) {
    const { synth, fx } = this;
    const { from } = ART;
    synth.shot(fx, 'gong', 0, { gain: 0.5, rate: 0.7, wet: 0.45 });
    synth.shot(fx, 'steel', 1, { at: t + 0.05, gain: 0.26, rate: 0.75, wet: 0.5 });
    this.one('rumble', 1, HERE, 0.5, { rate: 1.4 });
    synth.drone(fx, t, from + 0.3, midi(-5), 0.16, 900);
    synth.swell(fx, t + 0.1, from - 0.16, 180, 3400, 0.9, 0.42);
    const SWORDS = 18;
    for (let i = 0; i < SWORDS; i++) {
      const k = i / SWORDS;
      const at = t + 0.25 + (from - 0.35) * Math.sqrt(k);
      synth.shot(fx, 'chime', midi(8 + Math.floor(k * 11)), { at, gain: 0.05 + 0.07 * k, pan: Math.sin(i * 2.4) * 0.8, wet: 0.4 });
      synth.shot(fx, i % 3 ? 'tom' : 'drum', 0, { at, gain: 0.1 + 0.3 * k * k, rate: i % 3 ? 0.9 : 1, pan: i % 3 ? 0.2 : 0, wet: 0.15 });
    }
    synth.line(fx, 'suona', t + 0.7, [{ at: 0, dur: 0.24, midi: midi(8) }, { at: 0.24, dur: 0.46, midi: midi(10) }], 0.11);
  }

  /** One flight of the thousand comes down. Each of the six is nearer, higher and harder. */
  private volley(n: number, t: number) {
    const { synth, fx } = this;
    const k = n / (ART.waves - 1);
    const side = n % 2 ? 0.45 : -0.45;
    synth.shot(fx, 'plummet', n % 3, { gain: 0.8 + 0.3 * k, pan: side, rate: 1 + 0.12 * k, wet: 0.15 });
    synth.shot(fx, 'plummet', (n + 1) % 3, { at: t + 0.05, gain: 0.62 + 0.25 * k, pan: -side, rate: 1.12, wet: 0.2 });
    synth.shot(fx, 'drum', 0, { gain: 0.32 + 0.25 * k, rate: 0.9, wet: 0.15 });
    synth.shot(fx, 'naobo', 0, { gain: 0.1 + 0.1 * k, pan: side * 0.4, wet: 0.1 });
    this.pluck([5 + n, 8 + n], t, 0.03, 0.2, 'pipa');
  }

  /** And the thousand become one. */
  private oneLine(t: number) {
    const { synth, fx } = this;
    this.dip(0.1, 1.3);
    synth.shot(fx, 'boom', 0, { gain: 0.85, rate: 0.72, wet: 0.35 });
    synth.shot(fx, 'thunder', 0, { gain: 0.6, rate: 0.85, wet: 0.3 });
    synth.shot(fx, 'silk', 1, { gain: 1, rate: 0.7, wet: 0.45 });
    synth.shot(fx, 'daluo', 0, { gain: 0.7, rate: 0.9, wet: 0.3 });
    synth.shot(fx, 'cymbal', 0, { gain: 0.35, wet: 0.4 });
    synth.shot(fx, 'gong', 0, { at: t + 0.02, gain: 0.75, rate: 0.85, wet: 0.45 });
    // The line itself, drawn from one side to the other.
    synth.shot(fx, 'brush', 0, { at: t + 0.04, gain: 0.6, rate: 0.6, pan: -0.3, wet: 0.4 });
    this.pluck([0, 3, 5, 10], t, 0.006, 0.4, 'pipa');
    synth.shot(fx, 'zhong', midi(5), { at: t + 0.02, gain: 0.45, wet: 0.5 });
    synth.shot(fx, 'zhong', midi(8), { at: t + 0.02, gain: 0.3, wet: 0.5 });
    synth.shot(fx, 'steel', 0, { at: t + 0.1, gain: 0.3, rate: 0.75, wet: 0.7 });
  }

  /** Follows the pace of time. The music sinks as it falls behind, and skips back into step when time runs again. */
  private spelled(w: World, now: number) {
    const { state } = w.player;
    const spell = w.pace === 1 ? 0 : state === 'art' || state === 'finish' ? 2 : 1;
    if (spell === this.spell) return;
    const { dull, lag, hush, nature } = this;
    if (!this.spell) {
      lag.delayTime.cancelScheduledValues(now);
      lag.delayTime.setValueAtTime(0, now);
      lag.delayTime.linearRampToValueAtTime(LAG, now + 1.2);
      dull.frequency.cancelScheduledValues(now);
      dull.frequency.setTargetAtTime(420, now, 0.05);
      nature.out.gain.setTargetAtTime(0.35, now, 0.08);
    }
    hush.gain.cancelScheduledValues(now);
    if (spell) hush.gain.setTargetAtTime(spell === 2 ? 0.25 : 0.7, now, 0.05);
    else {
      // Silent for the instant in which it skips.
      const back = now + 0.07;
      hush.gain.setTargetAtTime(0, now, 0.012);
      lag.delayTime.cancelScheduledValues(back);
      lag.delayTime.setValueAtTime(0, back);
      hush.gain.setTargetAtTime(1, back + 0.02, this.spell === 2 ? 0.3 : 0.06);
      dull.frequency.setTargetAtTime(20000, back, 0.12);
      nature.out.gain.setTargetAtTime(1, now, 0.25);
    }
    if (!this.spell || !spell) this.recue(w, now);
    this.spell = spell;
  }

  /** Begins every warning again, so that it still ends when the blow lands. */
  private recue(w: World, now: number) {
    if (w.pace < 1) {
      this.omens.close(0.25);
      this.omens = new Bus(this.ctx!, this.nature.to, this.synth.hall, 0);
    }
    for (const e of w.enemies) {
      if (e.state !== 'windup') continue;
      const left = (e.windup - e.t) / w.pace;
      // Most blows wait for the end of the slow time, and are warned of then.
      if (left < 0.12 || (w.pace < 1 && left > w.slow)) continue;
      const at = this.hear(w, e.x, e.z);
      if (at.gain >= 0.12) this.rising(e, left, at, now);
    }
  }

  private cast(technique: number, t: number) {
    const { synth, fx } = this;
    if (technique === 1) {
      synth.shot(fx, 'sweep', 0, { gain: 0.36, rate: 1.25, wet: 0.2 });
      this.pluck([10, 13], t + 0.08, 0.06, 0.09, 'chime');
    } else if (technique === 2) synth.swell(fx, t, 0.26, 250, 1500, 1.2, 0.4);
    else {
      this.pluck([10, 11, 12, 13, 15, 16], t, 0.045, 0.09, 'chime');
      synth.swell(fx, t, 0.4, 600, 4200, 1.2, 0.3);
      this.dip(0.6, 0.6);
    }
  }

  private alert(e: Enemy, w: World, t: number) {
    if (!this.free(`alert ${e.kind}`, 1.5)) return;
    const at = this.hear(w, e.x, e.z);
    if (e.kind === 'wolf') this.one('growl', 1, at, 0.6, { rate: 0.85 });
    else if (e.kind === 'guardian') this.one('stone', 2, at, 0.6, { rate: 0.6, wet: 0.3 });
    else if (e.kind === 'wraith') this.synth.tone(this.fx, t, 0.9, 494, 370, 0.12 * at.gain, 'sine', 0.2, at.pan);
    else if (e.kind === 'moth') this.one('flutter', 2, at, 0.6);
    else if (e.kind === 'husk') this.one('hollow', 1, at, 0.6, { wet: 0.3 });
    else if (e.kind === 'snuffer') {
      this.one('iron', 1, at, 0.35, { rate: 0.8 });
      this.one('snuff', 1, at, 0.5, { at: t + 0.12 });
    } else if (e.kind === 'draft') for (const [i, r] of [1.9, 2.3].entries()) this.one('brush', 2, at, 0.42, { at: t + i * 0.16, rate: r });
    else if (e.kind === 'blot' || e.kind === 'droplet') this.one('sink', 1, at, 0.55, { rate: e.kind === 'blot' ? 1.2 : 1.9 });
    else if (e.kind === 'sealer') {
      this.one('stone', 2, at, 0.5, { rate: 0.5, wet: 0.25 });
      this.one('drum', 1, at, 0.4, { at: t + 0.1, rate: 0.7 });
    } else if (e.kind !== 'abbot' && e.kind !== 'lastlamp' && e.kind !== 'copyist') for (const [i, r] of [1, 1, 1.33].entries()) this.one('block', 1, at, 0.4, { at: t + i * 0.08, rate: r });
  }

  /** The warning before each blow. It grows and ends just as the blow lands, so it can be dodged by ear. */
  private windup(e: Enemy, w: World, t: number) {
    const at = this.hear(w, e.x, e.z);
    if (at.gain < 0.12) return;
    if (w.pace < 1) {
      // It will take longer than anyone can tell now. The rest of the warning comes when time runs again.
      this.one('block', 1, at, 0.35, { rate: 0.7 });
      return;
    }
    const { synth, fx, omens } = this;
    const { windup } = e;
    // Nearly full loudness within reach, because this matters more than how far away it is.
    const loud = Math.sqrt(at.gain);
    if (e.attack?.heavy) {
      synth.shot(fx, 'bright', 0, { gain: 0.3 * loud, rate: 0.8, pan: at.pan, wet: 0.15 });
    } else if (isMaster(e.kind)) this.masterWarning(e.kind, e.attack?.name ?? '', windup, loud, at, t);
    else if (e.kind === 'wolf') this.one('growl', 1, at, 0.75);
    else if (KINDS_WITH_BLADES.includes(e.kind)) synth.shot(fx, 'chime', midi(12), { gain: 0.24 * loud, rate: 1.5, pan: at.pan });
    else if (e.kind === 'archer') synth.tone(omens, t, windup, 160, 330, 0.12 * loud, 'sawtooth', windup * 0.5, at.pan);
    else if (e.kind === 'wraith') synth.tone(omens, t, windup, 880, 1318, 0.14 * loud, 'sine', windup * 0.6, at.pan);
    else if (e.kind === 'guardian') this.one('stone', 2, at, 0.5, { rate: 0.55 });
    else if (e.kind === 'moth') this.one('flutter', 2, at, 0.7, { rate: 1.15 });
    else if (e.kind === 'husk') {
      // Two notes a hair apart, brighter and brighter, like a lamp turned up too far.
      synth.tone(omens, t, windup, 440, 698, 0.12 * loud, 'triangle', windup * 0.6, at.pan);
      synth.tone(omens, t, windup, 446, 716, 0.1 * loud, 'triangle', windup * 0.6, at.pan);
    } else if (e.kind === 'snuffer') synth.shot(fx, 'iron', 0, { gain: 0.34 * loud, rate: 1.1, pan: at.pan, wet: 0.1 });
    else if (e.kind === 'lastlamp') {
      if (e.attack?.name === 'lamps') this.pluck([20, 18, 17, 15, 14, 12], t, windup / 6, 0.13, 'chime');
      else synth.shot(fx, 'iron', 0, { gain: 0.4 * loud, rate: e.attack?.name === 'lance' ? 0.95 : 0.7, pan: at.pan, wet: 0.2 });
    } else if (e.kind === 'draft') {
      this.one('brush', 2, at, 0.4, { rate: 1.7 });
      // The tick is the moment the lines fill in and a blade can find him.
      synth.shot(fx, 'chime', midi(13), { at: t + windup * 0.5, gain: 0.22 * loud, rate: 1.5, pan: at.pan });
    } else if (e.kind === 'blot' || e.kind === 'droplet') {
      const up = e.kind === 'blot' ? 1 : 1.7;
      synth.tone(omens, t, windup, 130 * up, 330 * up, 0.17 * loud, 'triangle', windup * 0.6, at.pan);
      for (let i = 0; i < 3; i++) this.one('drip', 3, at, 0.3, { at: t + (i * windup) / 4, rate: up * (0.6 + i * 0.12) });
    } else if (e.kind === 'sealer') this.one('stone', 2, at, 0.65, { rate: 0.7 });
    else if (e.kind === 'copyist') this.copyWarning(e.attack?.name ?? '', windup, loud, at, t);
    else this.one('block', 1, at, 0.35, { rate: 0.7 });
    if (e.attack?.name === 'stroke') this.dip(0.3, windup);
    this.rising(e, windup, at, t);
  }

  /** Somewhere among the houses the watch goes round: bamboo, then a small gong. */
  private nightWatch(at: Spot, far: number, strokes: number[], now: number) {
    if (now < this.nextWatch) return;
    this.nextWatch = now + 110 + Math.random() * 60;
    const gain = 1 / (1 + (far / 70) ** 2);
    if (gain < 0.12) return;
    const o = { pan: at.pan * 0.8, wet: 0.35 + 0.3 * smooth(15, 90, far) };
    // Never right beside the player, because nobody is drawn there.
    const loud = Math.min(gain, 0.6);
    for (const round of [0, 3.6]) {
      strokes.forEach((s) => this.synth.shot(this.nature, 'culm', 0, { ...o, at: now + round + s, gain: 0.2 * loud, rate: 1.05 }));
      this.synth.shot(this.nature, 'xiaoluo', 0, { ...o, at: now + round + strokes[strokes.length - 1] + 0.7, gain: 0.11 * loud, rate: 0.8 });
    }
  }

  /** The part of a warning that grows for `seconds` and ends with the blow. */
  private rising(e: Enemy, seconds: number, at: Spot, t: number) {
    const { synth, omens } = this;
    const loud = Math.sqrt(at.gain);
    if (e.attack?.heavy) {
      // It cannot be guarded: a sour rising horn that nothing else in the game uses.
      synth.tone(omens, t, seconds, 196, 294, 0.19 * loud, 'sawtooth', seconds * 0.6, at.pan);
      synth.tone(omens, t, seconds, 208, 311, 0.19 * loud, 'sawtooth', seconds * 0.6, at.pan);
    }
    const huge = e.kind === 'guardian' || e.kind === 'sealer';
    synth.swell(omens, t, seconds, huge ? 300 : 700, huge ? 1300 : 3400, 2.2, 0.95 * loud, at.pan);
  }

  /** One short phrase on the instrument that a master will fight to. */
  private greet(id: ManualId, t: number) {
    const { synth, fx } = this;
    const say = (voice: 'suona' | 'xiao' | 'fiddle', gain: number) => synth.line(fx, voice, t, [{ at: 0, dur: 0.16, midi: midi(8) }, { at: 0.16, dur: 0.55, midi: midi(10) }], gain);
    if (id === 'leisandan') say('suona', 0.2);
    else if (id === 'kuzhu') say('xiao', 0.12);
    else if (id === 'yanjiu') this.pluck([8, 10, 12], t, 0.07, 0.24, 'pipa');
    else if (id === 'liuwuxian') this.pluck([8, 10], t, 0.3, 0.2, 'float');
    else say('fiddle', 0.24);
  }

  /** What tells one master's blow from another's before it falls. */
  private masterWarning(id: ManualId, name: string, windup: number, loud: number, at: Spot, t: number) {
    const { synth, fx } = this;
    if (id === 'leisandan') this.one('culm', 3, at, 0.55 * loud, { rate: name === 'load' ? 0.75 : 0.6, wet: 0.12 });
    else if (id === 'kuzhu') this.one('broom', 2, at, 0.32, { rate: 0.75 / windup });
    else if (id === 'yanjiu') {
      // Two blades out of their sheaths. Before a leap they ring upwards.
      const steps = name === 'leap' ? [13, 15, 17] : name.startsWith('slash') ? [15] : [13, 13];
      steps.forEach((n, i) => synth.shot(fx, 'chime', midi(n), { at: t + i * 0.09, gain: 0.2 * loud, rate: 1.5, pan: at.pan }));
    } else if (id === 'liuwuxian') {
      // He listens. The long draw is one low string, pulled.
      if (name === 'draw') synth.shot(fx, 'qin', midi(0), { gain: 0.6 * loud, glide: -5, pan: at.pan, wet: 0.3 });
      else synth.shot(fx, 'float', midi(name === 'note' ? 13 : 10), { gain: 0.2 * loud, pan: at.pan, wet: 0.3 });
    } else this.one('brush', 2, at, 0.36, { rate: 0.75 / windup, wet: 0.15 });
  }

  private masterStrike(id: ManualId, name: string, s: Strike, at: Spot) {
    const round = s.shape === 'circle';
    if (round) this.one('boom', 1, at, s.heavy ? 0.9 : 0.45, { rate: s.heavy ? 0.9 : 1.3, wet: 0.15 });
    if (id === 'leisandan') {
      if (!round) this.one('sweep', 2, at, 0.6, { rate: 0.7 });
      this.one('wood', 3, at, 0.7, { rate: 0.6, wet: 0.12 });
    } else if (id === 'kuzhu') {
      this.one('broom', 2, at, 0.75, { rate: 1.15, wet: 0.15 });
      this.one('sweep', 2, at, 0.4, { rate: name === 'gust' ? 0.75 : 1.05 });
    } else if (id === 'yanjiu') {
      this.one('swish', 3, at, 0.6, { rate: 1.15 });
      // The other hand is never far behind.
      this.one('swish', 3, at, 0.45, { at: this.ctx!.currentTime + 0.05, rate: 1.35 });
      if (name === 'cord') this.one('steel', 2, at, 0.14, { rate: 1.6, wet: 0.2 });
    } else if (id === 'liuwuxian') {
      this.one('sweep', 1, at, 0.4, { rate: 1.45 });
      this.one('steel', 2, at, name === 'draw' ? 0.26 : 0.12, { rate: 1.2, wet: 0.45 });
      if (name === 'hush') this.synth.shot(this.fx, 'zhong', midi(3), { gain: 0.5 * at.gain, pan: at.pan, wet: 0.5 });
    } else {
      this.one('brush', 2, at, 0.85, { rate: name === 'heng' ? 1 : 1.5, wet: 0.2 });
      this.one('sweep', 2, at, 0.35, { rate: 0.85 });
    }
  }

  private strike(s: Strike, w: World) {
    const at = this.hear(w, s.x, s.z);
    if (s.kind === 'lightning') {
      // Bolts come in rings and rows. Each is heard, but only the first in full.
      const first = this.free('bolt', 0.35);
      this.one('thunder', 2, at, first ? 0.85 : 0.22, { rate: first ? 1 : 1.5, wet: 0.2 });
      if (first) this.dip(0.4, 0.5);
      return;
    }
    if (s.owner === -1) {
      this.one('boom', 1, HERE, 0.75);
      this.dip(0.6, 0.2);
      return;
    }
    const by = w.enemies.find((e) => e.id === s.owner);
    const kind = by?.kind;
    if (kind && isMaster(kind)) {
      this.masterStrike(kind, by!.attack?.name ?? '', s, at);
      return;
    }
    if (kind && this.lampStrike(kind, s, at)) return;
    if (s.owner === -2 || (kind && w.region.id === 'inkstone')) {
      this.inkStrike(kind, w.enemies.find((e) => e.id === s.owner)?.attack?.name ?? '', s, at);
      return;
    }
    const many = !this.free('strike', 0.05);
    const level = many ? 0.4 : 1;
    if (s.shape === 'circle') {
      if (kind === 'wraith') this.one('splash', 3, at, 0.7 * level, { rate: 0.6 });
      else this.one('boom', 1, at, (s.heavy ? 0.9 : 0.5) * level, { rate: s.heavy ? 0.9 : 1.25, wet: 0.15 });
    } else if (kind === 'wolf') this.one('swish', 3, at, 0.5 * level, { rate: 0.75 });
    // Archers and wraiths are heard when they let go.
    else if (kind !== 'archer' && kind !== 'wraith') this.one('sweep', 2, at, (kind === 'bandit' ? 0.4 : 0.55) * level, { rate: kind === 'guardian' ? 0.65 : kind === 'abbot' ? 0.8 : 1.1 });
  }

  /** Blows of the gorge's enemies. False for any other. */
  private lampStrike(kind: EnemyKind, s: Strike, at: Spot): boolean {
    if (kind === 'lastlamp' && s.size < 3) {
      // Her falling lamps land ten to the second, so only the first of them comes down hard.
      this.one('fall', 3, at, this.free('lamps', 1.2) ? 0.7 : 0.42, { wet: 0.12 });
    } else if (kind === 'moth') {
      this.one('flutter', 2, at, 0.6, { rate: 0.9 });
      if (s.shape === 'circle') this.one('burst', 1, at, 0.45, { rate: 1.5 });
      else this.one('swish', 3, at, 0.45, { rate: 0.85 });
    } else if (kind === 'husk') {
      this.one('boom', 1, at, 0.8, { rate: 1.05, wet: 0.15 });
      this.one('fall', 3, at, 0.5, { rate: 0.7 });
    } else if (kind === 'snuffer' || kind === 'lastlamp') {
      const big = kind === 'lastlamp';
      if (s.shape !== 'circle') this.one('sweep', 2, at, 0.55, { rate: big ? 0.8 : 0.95 });
      else this.one('boom', 1, at, s.heavy ? 0.9 : 0.5, { rate: s.heavy ? 0.9 : 1.25, wet: 0.15 });
      if (s.heavy && big) this.one('bell', 1, at, 0.6, { rate: 0.75, wet: 0.35 });
      else if (s.heavy) this.one('snuff', 1, at, 0.6, { rate: 0.8, wet: 0.2 });
      else if (s.shape === 'circle') this.one('sweep', 1, at, 0.4, { rate: 0.75 });
    } else return false;
    return true;
  }

  /** What is added to a hit on the Inkstone's enemies. */
  private inked(kind: EnemyKind, killed: boolean, at: Spot, t: number) {
    if (kind === 'blot' || kind === 'droplet') {
      this.one('ink', 3, at, 0.6);
      // Cut in two, or washed away.
      if (killed) this.one('sink', 1, at, 0.45, { at: t + 0.05, rate: kind === 'blot' ? 1 : 1.6 });
    } else if (kind === 'draft') this.one('brush', 2, at, killed ? 0.5 : 0.25, { rate: killed ? 1 : 2 });
    else if (kind === 'sealer') this.one('stone', 2, at, 0.45, { rate: 0.8 });
  }

  private inkStrike(kind: EnemyKind | undefined, name: string, s: Strike, at: Spot) {
    const { synth, fx } = this;
    const t = this.ctx!.currentTime;
    if (!kind) {
      // The mark of a seal, burning again.
      this.one('fall', 3, at, 0.5, { rate: 0.75 });
      this.one('snuff', 1, at, 0.4, { rate: 0.75 });
    } else if (kind === 'blot' || kind === 'droplet') {
      const small = kind === 'droplet';
      this.one('splash', 3, at, small ? 0.5 : 0.75, { rate: small ? 0.8 : 0.5 });
      this.one('boom', 1, at, small ? 0.22 : 0.45, { rate: small ? 1.8 : 1.3 });
    } else if (kind === 'sealer') {
      if (name !== 'stamp') this.one('sweep', 2, at, 0.6, { rate: 0.65 });
      else {
        this.one('boom', 1, at, 0.9, { rate: 0.85, wet: 0.2 });
        this.one('wood', 3, at, 0.6, { rate: 0.5, wet: 0.2 });
        // It will burn twice more. Each time is heard coming.
        for (const wait of [1.1, 2.2]) synth.swell(fx, t + wait - 0.6, 0.6, 900, 2600, 1.6, 0.4 * Math.sqrt(at.gain), at.pan);
      }
    } else if (kind === 'copyist') {
      if (name === 'stroke') {
        this.one('boom', 1, at, 0.9, { rate: 0.8, wet: 0.3 });
        this.one('brush', 2, at, 0.8, { rate: 0.7, wet: 0.4 });
        synth.shot(fx, 'gong', 0, { gain: 0.4 * at.gain, rate: 0.75, pan: at.pan, wet: 0.4 });
      } else if (s.shape === 'circle' && !s.heavy) {
        // Swords out of the sky, ten to the second.
        const first = this.free('swords', 1.2);
        this.one('steel', 2, at, first ? 0.3 : 0.14, { rate: 1.3, wet: 0.2 });
        this.one('earth', 3, at, first ? 0.7 : 0.45, { rate: 0.8 });
      } else this.copied(name, at, t);
    } else this.one('sweep', 2, at, 0.5, { rate: 1.15 });
  }

  /** The player's own moves, from the other side: the same sounds, a little lower. */
  private copied(name: string, at: Spot, t: number) {
    const { synth, fx } = this;
    if (name === 'crescent') {
      this.one('sweep', 1, at, 0.55, { rate: 1.05, wet: 0.2 });
      [8, 11].forEach((n, i) => synth.shot(fx, 'chime', midi(n), { at: t + 0.08 + i * 0.06, gain: 0.12 * at.gain, pan: at.pan, wet: 0.3 }));
    } else if (name === 'ripple') {
      this.one('boom', 1, at, 0.85, { rate: 0.85, wet: 0.15 });
      this.one('splash', 3, at, 0.5, { rate: 0.5 });
      synth.tone(fx, t, 0.8, 494, 123, 0.16 * at.gain, 'sine', 0.01, at.pan);
    } else if (name === 'echo') {
      synth.swell(fx, t, 0.28, 420, 3500, 1.1, 0.5 * at.gain, at.pan);
      this.one('cloth', 2, at, 0.4, { rate: 1.1 });
      this.one('sweep', 2, at, 0.5, { rate: 0.9 });
    } else if (name === 'cut2') this.one('sweep', 1, at, 0.6, { rate: 0.85 });
    else {
      synth.shot(fx, 'swish', name === 'cut1' ? 1 : 0, { gain: 0.65 * at.gain, rate: 0.82, pan: at.pan, wet: 0.08 });
      this.one('sweep', 2, at, 0.3, { rate: 1.2 });
    }
  }

  /** What he is about to copy, told by the notes. The three cuts count themselves: one, two, three. */
  private copyWarning(name: string, windup: number, loud: number, at: Spot, t: number) {
    const { synth, fx, omens } = this;
    const ping = (steps: number[], every: number, gain: number) => steps.forEach((n, i) => synth.shot(fx, 'chime', midi(n), { at: t + i * every, gain: gain * loud, rate: 1, pan: at.pan, wet: 0.15 }));
    if (name.startsWith('cut')) ping([{ cut: 10, cut1: 12 }[name] ?? 15], 0, 0.26);
    else if (name === 'crescent') synth.tone(omens, t, windup, 523, 784, 0.12 * loud, 'triangle', windup * 0.6, at.pan);
    else if (name === 'rain') ping([10, 12, 13, 15, 17, 18], windup / 6, 0.15);
    else if (name === 'echo') {
      synth.tone(omens, t, windup, 294, 1175, 0.12 * loud, 'sine', windup * 0.7, at.pan);
      this.one('cloth', 2, at, 0.35, { rate: 1.3 });
    } else if (name === 'stroke') synth.shot(fx, 'brush', 1, { gain: 0.7 * loud, rate: 0.6 / windup, pan: at.pan, wet: 0.25 });
  }

  /** The wind drops. In the quiet a brush draws one line, and everybody plays it. */
  private firstLine(t: number) {
    const { synth, fx } = this;
    synth.shot(fx, 'gong', 0, { gain: 0.45, rate: 0.9, wet: 0.5 });
    synth.swell(fx, t, 0.9, 1400, 240, 0.8, 0.3);
    synth.shot(fx, 'brush', 0, { at: t + 1.9, gain: 0.6, rate: 0.5, wet: 0.35 });
    synth.shot(fx, 'bell', 0, { at: t + 3, gain: 0.35, wet: 0.5, rate: 1.19 });
    this.score.crown(fx, 3.3, 'O2');
  }

  /** A husk lantern lets its light go. */
  private spark(w: World, t: number) {
    const at = this.from(w, 'husk');
    this.one('fall', 3, at, 0.55, { rate: 1.4 });
    this.synth.tone(this.fx, t, 0.4, 880, 330, 0.15 * at.gain, 'triangle', 0.02, at.pan);
  }

  /** Lamps going out one after another, each a step lower. */
  private darken(at: number, lamps: number) {
    for (let i = 0; i < lamps; i++) {
      const o = { at: at + i * 0.13, pan: i % 2 ? 0.4 : -0.4, wet: 0.35 };
      this.synth.shot(this.fx, 'chime', midi(20 - i), { ...o, gain: 0.09 });
      this.synth.shot(this.fx, 'snuff', 0, { ...o, at: o.at + 0.05, gain: 0.16, rate: 1.2 - i * 0.05 });
    }
  }

  /** The Last Lamplighter sets down her pole, and seven floors catch, from the lowest to the top. */
  private towerLit(t: number) {
    const { synth, fx } = this;
    synth.shot(fx, 'gong', 0, { gain: 0.6, rate: 1.12, wet: 0.4 });
    synth.shot(fx, 'bell', 0, { gain: 0.5, wet: 0.5 });
    synth.shot(fx, 'iron', 0, { at: t + 0.5, gain: 0.25, rate: 0.7, wet: 0.3 });
    for (const [i, step] of [7, 9, 10, 12, 14, 15, 17].entries()) {
      const at = t + 0.9 + i * 0.2;
      const pan = i % 2 ? 0.25 : -0.25;
      synth.shot(fx, 'chime', midi(step + 5), { at, gain: 0.13, pan, wet: 0.4 });
      synth.shot(fx, 'zheng', midi(step), { at, gain: 0.24, wet: 0.3 });
      synth.shot(fx, 'ember', i % 2, { at, gain: 0.22, pan, wet: 0.1 });
    }
    synth.swell(fx, t + 0.8, 1.7, 220, 1900, 0.8, 0.4);
    this.score.crown(fx, 2.7, 'N3');
  }

  /** Paper wings close by, and the hiss of standing where her light does not reach. */
  private nearDark(w: World, now: number) {
    const p = w.player;
    if (now > this.nextWing) {
      this.nextWing = now + 0.42 + Math.random() * 0.25;
      const moth = w.enemies.find((e) => e.kind === 'moth' && e.alert && e.state === 'chase' && dist2(e.x, e.z, p.x, p.z) < 14);
      if (moth) this.one('flutter', 2, this.hear(w, moth.x, moth.z), 0.13, { rate: 0.95 });
    }
    const { arena } = w.region;
    if (w.boss && arena && p.state !== 'dead' && dist2(p.x, p.z, arena.x, arena.z) > w.boss.floor && this.free('dark', 0.45)) this.one('snuff', 1, HERE, 0.4, { rate: 0.8 });
  }

  private triumph(t: number, realm: number, region: Region['id']) {
    const { synth, fx } = this;
    this.score.hold(6);
    synth.shot(fx, 'gong', 0, { gain: 0.6, rate: 1.12, wet: 0.4 });
    synth.shot(fx, 'bell', 0, { gain: 0.5, wet: 0.5 });
    // A sweep across every string, then the first notes of the tune, higher at each realm.
    this.pluck([-5, -3, -2, 0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13], t + 0.1, 0.042, 0.28);
    // Each region has a tune of its own, and comes home to another note.
    const steps = OPENING[region];
    const up = region === 'valley' && realm >= 3 ? 5 : 0;
    const line = [[0.9, 0.42], [1.32, 0.14], [1.46, 0.8], [2.26, 0.3], [2.56, 2]].map(([at, dur], i) => ({ at: at - 0.9, dur, midi: midi(steps[i] + up) }));
    synth.line(fx, 'flute', t + 0.9, line, 0.17);
    if (realm >= 5) synth.line(fx, 'fiddle', t + 0.9, line.map((n) => ({ ...n, midi: n.midi - 12 })), 0.12, -0.2);
    line.forEach((n) => {
      synth.shot(fx, 'zheng', n.midi - 12, { at: t + 0.9 + n.at, gain: 0.4, wet: 0.3 });
      synth.shot(fx, 'zhong', n.midi - 12, { at: t + 0.9 + n.at, gain: 0.28, wet: 0.4 });
    });
    synth.reeds(fx, t + 2.5, 2.4, [line[4].midi - 12, line[4].midi - 5, line[4].midi], 0.09);
    for (const [i, k] of [0, 0.42, 0.56, 1.36, 1.66].entries()) synth.shot(fx, 'drum', 0, { at: t + 0.9 + k, gain: 0.35 + i * 0.06, wet: 0.2 });
    synth.shot(fx, 'cymbal', 0, { at: t + 2.56, gain: 0.3, wet: 0.4 });
  }

  private footstep(w: World, gain: number) {
    const p = w.player;
    if (p.onWater) return;
    const ground = w.terrain.height(p.x, p.z);
    const raised = p.y > ground + 0.5;
    if (w.painted.some((b) => this.onInk(b, w))) {
      this.one('ink', 3, HERE, gain * 1.3, { wet: 0.1 });
      return;
    }
    if (w.region.id === 'farbank') {
      const deck = this.deckUnder(w);
      if (deck) this.one('plank', 3, HERE, gain * 1.5, { wet: deck.kind === 'rope' ? 0.16 : 0.05 });
      else if (raised) this.one(w.region.buildings.some((b) => dist2(p.x, p.z, b.x, b.z) < b.w) ? 'wood' : 'rock', 3, HERE, gain, { wet: 0.06 });
      // Dry leaves lie wherever nobody walks.
      else this.one(w.land.pathDistance(p.x, p.z) > 5 && dist2(p.x, p.z, TOWN.x, TOWN.z) > 40 ? 'grass' : 'earth', 3, HERE, gain, { wet: 0.06 });
      return;
    }
    if (w.region.id === 'inkstone') {
      if (raised) this.one(w.region.buildings.some((b) => dist2(p.x, p.z, b.x, b.z) < b.w) ? 'wood' : 'rock', 3, HERE, gain, { wet: 0.06 });
      // Trodden on the paths, deep beside them.
      else this.one('snow', 3, HERE, gain * 1.15, { rate: w.land.pathDistance(p.x, p.z) > 4 ? 0.85 : 1.1, wet: 0.03 });
      return;
    }
    const kind = raised ? (dist2(p.x, p.z, VILLAGE.x, VILLAGE.z) < 60 ? 'wood' : 'rock') : p.y > PEAK.top - 6 ? 'rock' : w.forest(p.x, p.z) > 0.2 ? 'grass' : 'earth';
    this.one(kind, 3, HERE, gain, { wet: 0.03 });
  }

  /** The bridge or quay that the player stands on. */
  private deckUnder(w: World): Deck | undefined {
    const p = w.player;
    return w.region.decks.find((d) => {
      const s = Math.sin(d.yaw);
      const c = Math.cos(d.yaw);
      const along = (p.x - d.x) * s + (p.z - d.z) * c;
      return Math.abs((p.x - d.x) * c - (p.z - d.z) * s) < d.w / 2 + 0.2 && Math.abs(along) < d.d / 2 && Math.abs(p.y - deckHeight(d, along)) < 0.7;
    });
  }

  /** The ferry leaves: its bell, and two pulls of the oar while the picture fades. */
  private voyage(t: number) {
    this.score.depart(9);
    this.synth.shot(this.fx, 'bell', 0, { at: t, gain: 0.4, wet: 0.5 });
    this.oar(t + 0.35, 1, -0.4);
    this.oar(t + 1.6, 0.8, 0.4);
  }

  /** And lands: one last pull, and the hull against the planks. */
  private landing(t: number) {
    this.score.depart(5);
    this.oar(t + 0.3, 0.6, -0.4);
    for (const [at, gain] of [[1.8, 0.4], [2.15, 0.2]]) this.synth.shot(this.fx, 'plank', 0, { at: t + at, gain, rate: 0.62, wet: 0.15 });
  }

  private oar(at: number, loud: number, pan: number) {
    const { synth, fx } = this;
    synth.shot(fx, 'creak', loud > 0.9 ? 0 : 1, { at, gain: 0.16 * loud, pan, wet: 0.1 });
    synth.shot(fx, 'splash', loud > 0.7 ? 1 : 2, { at: at + 0.45, gain: 0.26 * loud, rate: 0.6, pan, wet: 0.15 });
    synth.swell(fx, at + 0.4, 0.9, 420, 900, 0.7, 0.16 * loud, pan * 0.5);
  }

  /** A beacon catches, and the sky answers. */
  private kindle(at: Spot, w: World, t: number): number {
    const { synth, fx } = this;
    const all = w.region.beacons?.length ?? 1;
    const lit = w.litBeacons.size;
    synth.swell(fx, t, 0.55, 220, 1500, 0.8, 0.55, at.pan);
    this.one('ember', 2, at, 0.5, { at: t + 0.1 });
    synth.shot(fx, 'burst', 0, { at: t + 0.5, gain: 0.4, rate: 0.75, pan: at.pan, wet: 0.2 });
    synth.shot(fx, 'drum', 0, { at: t + 0.52, gain: 0.5, rate: 0.85, wet: 0.3 });
    synth.shot(fx, 'bell', 0, { at: t + 0.55, gain: 0.3, wet: 0.5, rate: 4 / 3 });
    if (lit >= all) synth.shot(fx, 'gong', 0, { at: t + 0.55, gain: 0.5, wet: 0.4 });
    return this.score.kindle(fx, lit, all);
  }

  /** Gone into the light: air rushing towards the lamp, for exactly as long as the step takes. */
  private echo(at: Spot, far: number, t: number) {
    const { synth, fx } = this;
    const seconds = clamp(far / ECHO.speed, 0.14, 0.6);
    synth.swell(fx, t, seconds, 500, 4200, 1.1, 0.42, at.pan);
    synth.tone(fx, t, seconds, 294, 1175, 0.06, 'sine', seconds * 0.7, at.pan);
    this.one('cloth', 2, HERE, 0.2, { rate: 1.3 });
  }

  private echoed(t: number) {
    const { synth, fx } = this;
    this.lampNote = t - (this.last.get('echoed') ?? -9) < 4 ? (this.lampNote + 1) % LAMP_TUNE.length : 0;
    this.last.set('echoed', t);
    const step = LAMP_TUNE[this.lampNote];
    synth.shot(fx, 'chime', midi(step + 5), { gain: 0.16, wet: 0.35 });
    synth.shot(fx, 'zheng', midi(step), { gain: 0.24, wet: 0.3 });
    this.one('lamp', 2, HERE, 0.3);
    this.one('drum', 1, HERE, 0.16, { rate: 1.4 });
  }

  private brush(b: Painted, w: World, t: number) {
    const { synth, fx } = this;
    const far = this.hear(w, b.bx, b.bz);
    // The stroke takes as long as the bridge needs to reach the other side.
    synth.shot(fx, 'brush', Math.floor(Math.random() * 2), { gain: 0.5, rate: clamp((0.5 * PAINT.pace) / b.length, 0.85, 1.5), pan: far.pan * 0.5, wet: 0.12 });
    synth.shot(fx, 'lute', midi(b.by > b.ay + 1 ? 2 : 0), { at: t + 0.02, gain: 0.3, wet: 0.2 });
    synth.shot(fx, 'lute', midi(b.by > b.ay + 1 ? 5 : 2), { at: t + b.length / PAINT.pace, gain: 0.34, wet: 0.3, pan: far.pan * 0.5 });
  }

  /** The ink lets go all at once. */
  private faded(b: Painted, w: World, t: number) {
    const { x, z } = this.nearestOn(b, w);
    const at = this.hear(w, x, z);
    this.one('sink', 1, at, 0.3, { rate: 1.35, wet: 0.2 });
    for (let i = 0; i < 7; i++) this.one('drip', 3, at, 0.14 - i * 0.012, { at: t + 0.15 + i * 0.09 + Math.random() * 0.06, rate: 0.7 + Math.random() * 0.5 });
  }

  /** The point of a painted bridge closest to the player, and how far aside and above it they are. */
  private nearestOn(b: Painted, w: World) {
    const p = w.player;
    const dx = (b.bx - b.ax) / b.length;
    const dz = (b.bz - b.az) / b.length;
    const along = clamp((p.x - b.ax) * dx + (p.z - b.az) * dz, 0, b.length);
    const x = b.ax + dx * along;
    const z = b.az + dz * along;
    return { x, z, aside: dist2(p.x, p.z, x, z), above: p.y - lerp(b.ay, b.by, along / b.length) };
  }

  private onInk(b: Painted, w: World) {
    const { aside, above } = this.nearestOn(b, w);
    return aside < PAINT.width / 2 + 0.2 && Math.abs(above) < 0.5;
  }

  /** In a bridge's last moments it drips, faster and faster. Loudest underfoot, where it matters. */
  private dripping(w: World, now: number) {
    if (now < this.nextDrip) return;
    let left = 1.5;
    let old: Painted | null = null;
    for (const b of w.painted) {
      const rest = (b.life ?? PAINT.life) - b.t;
      if (rest < left) [left, old] = [rest, b];
    }
    if (!old) return;
    this.nextDrip = now + lerp(0.06, 0.24, Math.max(0, left) / 1.5);
    const { x, z } = this.nearestOn(old, w);
    const at = this.onInk(old, w) ? HERE : this.hear(w, x, z);
    this.one('drip', 3, at, at === HERE ? 0.34 : 0.16, { rate: lerp(1.5, 0.9, left / 1.5) });
  }

  /** Sets the next chance sounds of a region, and asks for what only it needs. */
  private enter(id: Region['id'], now: number) {
    if (this.region && this.region !== id && now - (this.last.get('travel') ?? -99) > 6) this.score.depart(3);
    this.region = id;
    const { synth } = this;
    if (id !== 'farbank') this.fire.gain.setTargetAtTime(0, now, 0.3);
    if (id !== 'inkstone') this.howl?.[0].gain.setTargetAtTime(0, now, 0.3);
    if (id === 'inkstone') {
      for (const [name, n] of [['snow', 3], ['ice', 2], ['grind', 2], ['lamp', 2], ['snuff', 1], ['fall', 3]] as [string, number][]) synth.want(name, ...Array.from({ length: n }, (_, i) => i));
      synth.want('lute', ...[5, 6, 7, 8, 9, 10, 11, 12, 13].map(midi));
      synth.want('chime', ...[8, 9, 19, 21, 22].map(midi));
      this.howl ??= this.weather('bandpass', 560, 11);
      this.nextIce = now + 8;
    }
    if (id !== 'valley') this.nextWatch = now + 30 + Math.random() * 20;
    if (id !== 'farbank') return;
    synth.want('temple');
    for (const [name, n] of [['plank', 3], ['lamp', 2], ['creak', 2], ['cricket', 3], ['frog', 2], ['owl', 1], ['ember', 2], ['iron', 1], ['flutter', 2], ['snuff', 1], ['hollow', 1], ['fall', 3]] as [string, number][]) synth.want(name, ...Array.from({ length: n }, (_, i) => i));
    synth.want('lute', ...[5, 6, 7, 8, 9, 10, 11, 12].map(midi));
    synth.want('chime', ...[9, 19, 21, 22].map(midi));
    this.nextBell = now + 16 + Math.random() * 10;
    this.nextLamp = now + 2;
  }

  /** `yaw` is where the camera looks. Without it, everything is heard from straight ahead. */
  update(w: World, yaw?: number) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const dt = clamp(now - this.before, 0, 0.1);
    this.before = now;
    this.yaw = yaw;
    if (w.region.id !== this.region) this.enter(w.region.id, now);
    this.synth.prepare(3);

    const p = w.player;
    const flat = Math.hypot(p.vx, p.vz);
    if (p.state === 'move' && p.grounded && flat > 0.6) {
      // The same stride as the walk that is drawn, which has two steps in it.
      const pace = clamp((flat - 4.2) / 3.6, 0, 1);
      this.stride += (2 * dt * flat) / bound(flat);
      if (this.stride >= 1) {
        this.stride %= 1;
        this.footstep(w, lerp(0.13, 0.22, pace));
      }
    } else this.stride = 0.6;
    if (p.state === 'wall') {
      this.walled = now;
      if (now >= this.nextFoot) {
        this.nextFoot = now + 0.11;
        // On the toes: less of the body and more of the edge with every step.
        this.synth.shot(this.fx, 'rock', this.feet % 3, { gain: 0.26 - 0.005 * this.feet, rate: 1.15 + 0.03 * this.feet, pan: -0.35 * p.side + (this.feet % 2 ? 0.08 : -0.08), wet: 0.12 });
        this.feet++;
      }
    }

    // Bent as far as it goes, and still held.
    if (p.state === 'stem' && now > this.nextStrain) {
      this.nextStrain = now + 0.38;
      this.one('creak', 2, HERE, 0.14, { rate: 1.7, wet: 0.1 });
    }

    this.spelled(w, now);
    this.weatherNow(w, now);
    this.dripping(w, now);
    if (w.region.id !== 'valley') this.nearDark(w, now);
    this.riding(w, now);

    const share = p.hp / w.realm.hp;
    if (share < 0.3 && p.state !== 'dead' && now > this.nextBeat) {
      this.synth.shot(this.fx, 'heart', 0, { gain: lerp(0.7, 0.4, share / 0.3) });
      this.nextBeat = now + lerp(0.62, 0.95, share / 0.3);
    }
    this.score.update(this.scene(w));
  }

  /** The sword under the player's feet: a hiss that rises with the speed, and nothing at all in the air. */
  private riding(w: World, now: number) {
    const p = w.player;
    const on = p.state === 'ride' && p.grounded;
    if (!this.skate) {
      if (!on) return;
      this.skate = this.weather('bandpass', 900, 0.7);
    }
    const [gain, tone] = this.skate;
    const fast = clamp(Math.hypot(p.vx, p.vz) / 45, 0, 1);
    gain.gain.setTargetAtTime(on ? 0.03 + 0.3 * fast : 0, now, on ? 0.08 : 0.03);
    // Water is brighter than snow.
    if (on) tone.frequency.setTargetAtTime((650 + 2100 * fast) * (p.onWater ? 1.5 : 1), now, 0.1);
  }

  /** A winter night: wind with a voice in it, snow blowing past, ice that groans, and a stone being ground. */
  private winter(w: World, now: number, gust: number) {
    const p = w.player;
    const { synth, nature } = this;
    const set = (g: AudioParam, v: number) => g.setTargetAtTime(v, now, 0.5);
    const blow = w.windy ? 1 : 0;
    const high = smooth(5, 90, p.y);
    const storm = w.tribulation ? 1 : 0;
    // When it stops, it stops slowly.
    this.wind.gain.setTargetAtTime(blow * (0.05 + 0.08 * gust + 0.07 * high * (0.5 + gust)) + (1 - blow) * 0.012 + storm * 0.1, now, blow ? 0.5 : 1.4);
    set(this.windTone.frequency, 300 + 260 * gust + 160 * high);
    set(this.leaves.gain, blow * (0.006 + 0.03 * gust * gust * (0.4 + 0.6 * high)));
    const [howl, voice] = this.howl!;
    howl.gain.setTargetAtTime(blow * 0.5 * smooth(0.45, 0.95, gust) * (0.35 + 0.65 * high), now, 0.9);
    set(voice.frequency, 430 + 260 * gust + 60 * Math.sin(now * 1.7));
    set(this.stream.gain, 0);
    const shore = smooth(WELL.r + 22, WELL.r - 4, dist2(p.x, p.z, WELL.x, WELL.z)) * smooth(26, 5, p.y);
    set(this.water.gain, shore * (0.045 + 0.04 * Math.sin(now * 1.3) * Math.sin(now * 0.6)));

    const quiet = !w.inCombat && !w.boss;
    // The third watch, in the middle of the longest night: one slow, two quick.
    if (quiet) this.nightWatch(this.hear(w, WAYHOUSE.x, WAYHOUSE.z), dist2(p.x, p.z, WAYHOUSE.x, WAYHOUSE.z), [0, 0.85, 1.2], now);
    if (now > this.nextIce) {
      this.nextIce = now + 9 + Math.random() * 16;
      const at = this.hear(w, WELL.x, WELL.z);
      const near = smooth(170, 70, dist2(p.x, p.z, WELL.x, WELL.z)) * smooth(75, 15, p.y);
      if (quiet && near > 0.1) synth.shot(nature, 'ice', Math.floor(Math.random() * 2), { gain: (0.05 + Math.random() * 0.06) * near, rate: 0.7 + Math.random() * 0.6, pan: clamp(at.pan + Math.random() * 0.8 - 0.4, -0.9, 0.9), wet: 0.7 });
    }
    if (now > this.nextGrind) {
      this.nextGrind = now + 1.05;
      // Somebody is up there. It stops for good when he has come down.
      const near = 1 / (1 + (Math.hypot(p.x - STUDIO.x, p.z - (STUDIO.z - 20), p.y - STUDIO.level) / 15) ** 2);
      if (quiet && near > 0.07 && !w.fallen.has('inkstone') && now % 21 < 15) synth.shot(nature, 'grind', Math.floor(Math.random() * 2), { gain: 0.24 * near, pan: this.hear(w, STUDIO.x, STUDIO.z - 20).pan, rate: 0.95 + Math.random() * 0.1, wet: 0.15 });
    }
    if (now > this.nextLamp) {
      this.nextLamp = now + lerp(2.6, 0.9, gust * blow) + Math.random() * 1.6;
      const post = w.region.props.find((q) => q.kind === 'lantern' && dist2(q.x, q.z, p.x, p.z) < 14);
      if (post) {
        const at = this.hear(w, post.x, post.z);
        synth.shot(nature, 'lamp', Math.floor(Math.random() * 2), { gain: 0.15 * at.gain, pan: at.pan });
      }
    }
  }

  private weatherNow(w: World, now: number) {
    const p = w.player;
    const speed = Math.hypot(p.vx, p.vy, p.vz);
    // Slow gusts, from waves that never line up.
    const gust = 0.5 + 0.28 * Math.sin(now * 0.31) + 0.22 * Math.sin(now * 0.83 + 1.3);
    const gorge = w.region.id === 'farbank';
    const high = smooth(5, 110, p.y);
    const wood = w.forest(p.x, p.z);
    const storm = w.tribulation ? 1 : 0;
    const shore = gorge ? smooth(34, 20, Math.abs(p.z - riverAt(p.x))) * smooth(14, 4, p.y) * 0.7 : p.y < 25 ? 1 - smooth(LAKE.r - 14, LAKE.r + 26, dist2(p.x, p.z, LAKE.x, LAKE.z)) : 0;
    const set = (g: AudioParam, v: number, slow = 0.5) => g.setTargetAtTime(v, now, slow);
    set(this.rush.gain, p.state === 'fly' ? 0.03 + speed * 0.0045 : p.state === 'ride' ? speed * 0.004 : p.grounded ? (p.sprinting ? 0.05 * p.swift ** 2 : 0) : Math.max(0, speed - 12) * 0.004, 0.2);
    if (storm && now > this.nextRumble) {
      this.synth.shot(this.nature, 'rumble', 0, { gain: 0.5, rate: 0.8 + Math.random() * 0.4, pan: Math.random() - 0.5 });
      this.nextRumble = now + 3 + Math.random() * 3;
    }
    if (w.region.id === 'inkstone') {
      this.winter(w, now, gust);
      return;
    }
    set(this.wind.gain, 0.03 + 0.05 * gust + 0.09 * high * (0.5 + gust) + storm * 0.14);
    set(this.windTone.frequency, 260 + 240 * gust + 160 * high + storm * 120);
    set(this.leaves.gain, gorge ? 0.004 + 0.016 * gust * gust * smooth(3, 25, p.y) : wood * (0.012 + 0.05 * gust * gust) * (1 + storm));
    set(this.water.gain, shore * (0.07 + 0.06 * Math.sin(now * 1.9) * Math.sin(now * 0.7)));
    if (gorge) this.river(w, now);
    else if (FALL) {
      const at = this.hear(w, FALL.x, FALL.z);
      set(this.streamTone.frequency, 800);
      set(this.stream.gain, 0.3 * at.gain * (p.y < FALL.top + 30 ? 1 : 0.3));
      set(this.streamSide.pan, at.pan, 0.1);
    }
    if (gorge) {
      this.evening(w, now, gust);
      return;
    }
    if (now > this.nextLeaf) {
      this.nextLeaf = now + lerp(6, 2.2, gust) + Math.random() * 2;
      if (wood > 0.15) {
        const place = { pan: Math.random() * 1.6 - 0.8, wet: 0.12 };
        this.synth.shot(this.nature, 'rustle', Math.floor(Math.random() * 2), { ...place, gain: wood * (0.05 + 0.13 * gust), rate: 0.85 + Math.random() * 0.3 });
        // A gust leans the stems together.
        if (gust > 0.6) for (let i = 0; i < 2; i++) this.synth.shot(this.nature, 'culm', Math.floor(Math.random() * 3), { ...place, at: now + 1 + i * (0.16 + Math.random() * 0.4), gain: wood * 0.05, rate: 0.55 + Math.random() * 0.25, wet: 0.3 });
      }
    }
    if (now > this.nextBird) {
      this.nextBird = now + 1.5 + Math.random() * 7;
      const home = wood > 0.2 || dist2(p.x, p.z, VILLAGE.x, VILLAGE.z) < 80;
      if (home && p.y < 40 && !w.inCombat) {
        const kind = Math.floor(Math.random() * 4);
        const pan = Math.random() * 1.6 - 0.8;
        const times = Math.random() < 0.4 ? 2 : 1;
        for (let i = 0; i < times; i++) this.synth.shot(this.nature, 'bird', kind, { at: now + i * 1.8, gain: 0.03 + Math.random() * 0.05, rate: 0.9 + Math.random() * 0.2, pan, wet: 0.2 });
      }
    }
  }

  private river(w: World, now: number) {
    const p = w.player;
    const z = riverAt(p.x);
    const across = Math.max(0, Math.abs(p.z - z) - 14);
    // From a bridge the walls hand the sound up, so height takes less from it than distance does.
    const far = Math.hypot(across, p.y * 0.55);
    const at = this.hear(w, p.x, z);
    // It runs faster between the pillars in the east.
    const rough = smooth(20, 110, p.x);
    this.stream.gain.setTargetAtTime((0.13 + 0.1 * rough) / (1 + (far / 24) ** 2) + 0.008, now, 0.4);
    // Distance takes the sparkle off it.
    this.streamTone.frequency.setTargetAtTime(lerp(620 + 260 * rough, 300, smooth(5, 60, far)), now, 0.4);
    this.streamSide.pan.setTargetAtTime(at.pan * smooth(0, 14, across), now, 0.1);
  }

  /** The gorge at dusk: lamps, crickets, frogs in the paddies, planks that complain, and the bell. */
  private evening(w: World, now: number, gust: number) {
    const p = w.player;
    const { synth, nature } = this;
    const quiet = !w.inCombat;

    let blaze = 0;
    for (const b of w.region.beacons ?? []) {
      if (!w.litBeacons.has(b.id)) continue;
      const near = 1 / (1 + (Math.hypot(b.x - p.x, b.z - p.z, w.beaconBase(b) + 4 - p.y) / 8) ** 2);
      if (near > blaze) {
        blaze = near;
        this.fireSide.pan.setTargetAtTime(this.hear(w, b.x, b.z).pan, now, 0.1);
      }
    }
    this.fire.gain.setTargetAtTime(blaze * (0.16 + 0.1 * gust), now, 0.3);
    if (blaze > 0.06 && now > this.nextEmber) {
      this.nextEmber = now + 0.12 + Math.random() * 0.7;
      synth.shot(nature, 'ember', Math.floor(Math.random() * 2), { gain: 0.3 * blaze * (0.4 + Math.random() * 0.6), rate: 0.8 + Math.random() * 0.5, pan: this.fireSide.pan.value, wet: 0.05 });
    }

    if (now > this.nextLamp) {
      this.nextLamp = now + lerp(2.6, 0.9, gust) + Math.random() * 1.6;
      const near = w.region.props.filter((q) => q.kind === 'lantern' && dist2(q.x, q.z, p.x, p.z) < 16 && p.y < w.region.terrace + 10);
      const post = near[Math.floor(Math.random() * near.length)];
      if (post) {
        const at = this.hear(w, post.x, post.z);
        synth.shot(nature, 'lamp', Math.floor(Math.random() * 2), { gain: 0.15 * at.gain, pan: at.pan, rate: 0.9 + Math.random() * 0.2 });
        // Here and there someone has hung glass under the paper.
        if (gust > 0.55 && Math.random() < 0.5) {
          const top = 19 + Math.floor(Math.random() * 3);
          for (let i = 0; i < 2; i++) synth.shot(nature, 'chime', midi(top + (i ? 1 : 0)), { at: now + i * (0.09 + Math.random() * 0.12), gain: 0.03 * at.gain, pan: at.pan, wet: 0.15 });
        }
      }
    }

    const deck = this.deckUnder(w);
    if (deck?.kind === 'rope' && now > this.nextCreak) {
      const moving = Math.hypot(p.vx, p.vz) > 0.6;
      this.nextCreak = now + (moving ? 0.8 : 2.2) + Math.random() * 1.6;
      synth.shot(nature, 'creak', Math.floor(Math.random() * 2), { gain: (moving ? 0.11 : 0.07) * (0.7 + 0.6 * gust), rate: 0.75 + Math.random() * 0.45, pan: Math.random() - 0.5, wet: 0.2 });
    }

    if (now > this.nextBird) {
      const paddy = smooth(44, 60, p.x) * smooth(180, 160, p.x) * (p.z < riverAt(p.x) - 24 ? 1 : 0);
      const wild = Math.max(paddy, smooth(12, 28, p.y));
      this.nextBird = now + lerp(3.4, 0.7, wild) + Math.random() * 2.2;
      const place = { pan: Math.random() * 1.6 - 0.8, wet: 0.12 };
      const dice = Math.random();
      if (!quiet || (dist2(p.x, p.z, TOWER.x, TOWER.z) < 50 && !w.fallen.has('farbank'))) {
        // Nothing sings near the tower until it is lit.
      } else if (dice < paddy * 0.45) synth.shot(nature, 'frog', Math.floor(Math.random() * 2), { ...place, gain: 0.05 + Math.random() * 0.04, rate: 0.85 + Math.random() * 0.3 });
      else if (dice > 0.95 && this.free('owl', 25)) synth.shot(nature, 'owl', 0, { ...place, gain: 0.09, wet: 0.4 });
      else synth.shot(nature, 'cricket', Math.floor(Math.random() * 3), { ...place, gain: (0.012 + Math.random() * 0.02) * (0.4 + 0.6 * wild) });
    }

    // The first watch of the night: one slow, one quick.
    if (quiet) this.nightWatch(this.hear(w, TOWN.x, TOWN.z), dist2(p.x, p.z, TOWN.x, TOWN.z), [0, 0.85], now);

    if (now > this.nextBell && quiet) {
      // The great bell across the water. It is meant to be heard from everywhere.
      this.nextBell = now + 70 + Math.random() * 35;
      const shrine = w.region.shrines.find((s) => s.name === 'Bell Shrine');
      if (shrine) {
        // As in the old poem, where it comes to a traveller's boat at midnight.
        const at = this.hear(w, shrine.x, shrine.z);
        const far = dist2(shrine.x, shrine.z, p.x, p.z);
        synth.shot(nature, 'temple', 0, { gain: 0.5 / (1 + (far / 110) ** 2) + 0.05, pan: at.pan * 0.6, wet: 0.35 + 0.5 * smooth(20, 160, far) });
      }
    }
  }

  private scene(w: World): Scene {
    const p = w.player;
    let heat = 0;
    for (const e of w.enemies) {
      if (!e.alert || e.state === 'dead' || e.state === 'yield' || dist2(e.x, e.z, p.x, p.z) > 26) continue;
      heat += HEAT[e.kind] ?? 0.28;
    }
    if (p.hp < w.realm.hp * 0.3) heat += 0.3;
    return {
      mood: p.state === 'dead' ? 'still' : w.duel ? (w.duel.won < 0 ? 'duel' : 'still') : w.boss || w.writing?.self ? 'boss' : w.tribulation || w.writing ? 'storm' : w.inCombat ? 'fight' : 'calm',
      place: this.place(w),
      heat: Math.min(1, heat),
      phase: w.duel ? Number(w.duel.enemy.hp < w.duel.enemy.maxHp / 2) : w.boss?.phase ?? 0,
      master: w.duel?.master.id as ManualId | undefined,
      storm: w.tribulation ? w.tribulation.t / w.tribulation.dur : w.writing ? w.writing.stroke / 8 : 0,
      whole: w.fallen.has(w.region.id),
      region: w.region.id,
    };
  }

  private place(w: World): Place {
    const p = w.player;
    if (w.region.id === 'inkstone') {
      if (p.state === 'fly' || (p.state === 'ride' && Math.hypot(p.vx, p.vz) > RIDE.cruise + 4)) return 'glide';
      if (dist2(p.x, p.z, STICK.x, STICK.z) < STICK.r + 45 && p.y > STUDIO.level + 4 && !w.fallen.has('inkstone')) return 'stick';
      if (dist2(p.x, p.z, WAYHOUSE.x, WAYHOUSE.z) < 48) return 'wayhouse';
      if (p.x > 95 && p.y > 8) return 'slope';
      return p.y > 30 ? 'studio' : 'shore';
    }
    if (w.region.id === 'farbank') {
      if (p.state === 'fly') return 'lamplit';
      if (dist2(p.x, p.z, TOWER.x, TOWER.z) < 48 && !w.fallen.has('farbank')) return 'tower';
      if (dist2(p.x, p.z, TOWN.x, TOWN.z) < 72 && p.y < w.region.terrace + 12 && p.z < riverAt(p.x)) return 'town';
      if (p.x > 48 && p.x < 176 && p.y > w.region.terrace + 2 && p.y < 29 && p.z < riverAt(p.x)) return 'terraces';
      return p.y > 20 ? 'heights' : 'river';
    }
    if (dist2(p.x, p.z, PEAK.x, PEAK.z) < PEAK.r + 12 && p.y > PEAK.top - 15) return w.bossDown ? 'sky' : 'peak';
    if (p.state === 'fly') return 'sky';
    if (dist2(p.x, p.z, LAKE.x, LAKE.z) < LAKE.r + 12 && p.y < WATER + 25) return 'lake';
    if (p.y > 13) return 'stairs';
    if (w.forest(p.x, p.z) > 0.15) return 'forest';
    return p.z > 90 ? 'village' : 'stairs';
  }
}
