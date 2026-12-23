import { type Place, type Scene, midi, Score } from './audio/score';
import { Bus, filter, Synth, type ShotOptions } from './audio/synth';
import { LAKE, PEAK, VILLAGE, type EnemyKind } from './sim/level';
import { clamp, dist2, lerp, smooth } from './sim/math';
import { COMBO, REALMS } from './sim/tuning';
import type { Enemy, GameEvent, Strike } from './sim/types';
import { WATER, type World } from './sim/world';
import { FALL } from './view/scenery';

/** Turns what happens in the game into sound. Instruments are in audio/synth, the music in audio/score. */

/** Where a sound comes from, as the listener hears it. */
interface Spot {
  gain: number;
  pan: number;
  wet: number;
}
const HERE: Spot = { gain: 1, pan: 0, wet: 0.06 };

const KINDS_WITH_BLADES: EnemyKind[] = ['bandit', 'shade'];

export class Sound {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private duck!: GainNode;
  private synth!: Synth;
  private score!: Score;
  private fx!: Bus;
  private nature!: Bus;
  private wind!: GainNode;
  private windTone!: BiquadFilterNode;
  private leaves!: GainNode;
  private water!: GainNode;
  private rush!: GainNode;
  private fall!: GainNode;
  private fallSide!: StereoPannerNode;
  /** When each kind of sound last played. */
  private readonly last = new Map<string, number>();
  private yaw: number | undefined;
  private before = 0;
  private stride = 0;
  private nextBird = 4;
  private nextRumble = 0;
  private nextBeat = 0;
  /** Quick pickups climb a scale. */
  private ladder = 0;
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
    this.nature = new Bus(ctx, mix, this.synth.hall, 0.1);
    this.duck = ctx.createGain();
    const music = ctx.createGain();
    music.gain.value = 0.62;
    this.duck.connect(music).connect(mix);

    // Combat first: a fight can start seconds after the first tap.
    const { synth } = this;
    synth.want('swish', 0, 1, 2);
    synth.want('cut', 0, 1, 2);
    synth.want('grass', 0, 1, 2);
    synth.want('earth', 0, 1, 2);
    this.score = new Score(synth, this.duck);
    for (const [name, n] of [['sweep', 2], ['gash', 2], ['hurt', 1], ['steel', 2], ['parry', 1], ['cloth', 2], ['burst', 1], ['stone', 2], ['boom', 1], ['growl', 1], ['bow', 1], ['rock', 3], ['wood', 3], ['splash', 3], ['bird', 4], ['heart', 1], ['sink', 1], ['thunder', 2], ['rumble', 1]] as [string, number][])
      synth.want(name, ...Array.from({ length: n }, (_, i) => i));
    synth.want('chime', ...[10, 11, 12, 13, 14, 15, 16, 17, 18, 20].map(midi));

    [this.wind, this.windTone] = this.weather('bandpass', 380, 0.7);
    [this.leaves] = this.weather('bandpass', 4200, 0.6);
    [this.water] = this.weather('lowpass', 620, 0.4);
    [this.rush] = this.weather('bandpass', 1300, 0.5);
    this.fallSide = ctx.createStereoPanner();
    this.fallSide.connect(this.nature.out);
    [this.fall] = this.weather('bandpass', 800, 0.35, this.fallSide);
    this.nextBird = ctx.currentTime + 2;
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
      ...o, gain: gain * spot.gain, pan: spot.pan, wet: o.wet ?? spot.wet, rate: (o.rate ?? 1) * (0.96 + Math.random() * 0.08),
    });
  }

  private pluck(steps: number[], at: number, every: number, gain: number, name = 'zheng') {
    steps.forEach((n, i) => this.synth.shot(this.fx, name, midi(n), { at: at + i * every, gain: gain * (1 + i * 0.03), wet: 0.35 }));
  }

  play(events: GameEvent[], w: World) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const { synth, fx } = this;
    const find = (id: number) => w.enemies.find((e) => e.id === id);
    for (const e of events) {
      switch (e.type) {
        case 'swing':
          if (e.combo === COMBO.length - 1) this.one('sweep', 1, HERE, 0.27, { at: t + 0.05 });
          else synth.shot(fx, 'swish', e.combo, { gain: 0.2, rate: 0.95 + Math.random() * 0.1, wet: 0.05 });
          break;
        case 'hit': {
          if (!this.free('hit', 0.03)) break;
          const at = this.hear(w, e.x, e.z);
          const stone = find(e.enemy)?.kind === 'guardian';
          if (stone) this.one('stone', 2, at, e.heavy ? 0.8 : 0.65);
          if (e.heavy) {
            this.one('gash', 2, at, stone ? 0.6 : 0.95);
            this.dip(0.7, 0.12);
          } else this.one('cut', 3, at, stone ? 0.4 : 0.8);
          if (e.killed) this.one('burst', 1, at, 0.6, { at: t + 0.04, wet: 0.2 });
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
        case 'jump':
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
        case 'ripple':
          this.one('boom', 1, HERE, 0.7);
          this.one('splash', 3, HERE, 0.45, { rate: 0.6 });
          synth.tone(fx, t, 0.8, 587, 147, 0.14, 'sine');
          this.dip(0.5, 0.3);
          break;
        case 'heal': this.pluck([10, 12, 13, 15], t, 0.07, 0.1, 'chime'); this.pluck([5, 8], t, 0.07, 0.24); break;
        case 'herb': this.pluck([8, 10], t, 0.07, 0.24); this.one('grass', 3, HERE, 0.3); break;
        case 'lotus': this.pluck([5, 8, 10, 12, 13], t, 0.075, 0.32); this.pluck([15, 18, 20], t + 0.3, 0.1, 0.09, 'chime'); break;
        case 'essence': {
          const quick = t - (this.last.get('essence') ?? -9) < 4;
          this.ladder = quick ? Math.min(this.ladder + 1, 8) : 0;
          if (this.free('essence', 0.05)) this.pluck([10 + this.ladder], t + 0.18, 0, 0.075, 'chime');
          break;
        }
        case 'full':
          this.pluck([5, 7, 8, 10, 12, 13], t + 0.35, 0.08, 0.3);
          synth.shot(fx, 'bell', 0, { at: t + 0.35, gain: 0.35, wet: 0.4 });
          this.dip(0.5, 1.2);
          break;
        case 'noQi': this.one('block', 1, HERE, 0.22, { rate: 0.5 }); this.one('block', 1, HERE, 0.16, { rate: 0.42, at: t + 0.09 }); break;
        case 'alert': { const foe = find(e.enemy); if (foe) this.alert(foe, w, t); break; }
        case 'windup': { const foe = find(e.enemy); if (foe) this.windup(foe, w, t); break; }
        case 'shoot':
          if (e.kind === 'arrow') { if (this.free('arrow', 0.04)) this.one('bow', 1, this.from(w, 'archer'), 0.7); }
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
          this.pluck([0, 3, 5, 8], t + 0.25, 0.14, 0.34);
          this.dip(0.35, 2);
          break;
        case 'tribulation':
          this.score.hold(1.4);
          synth.shot(fx, 'gong', 0, { gain: 0.8, wet: 0.3 });
          this.one('thunder', 2, HERE, 0.45, { at: t + 0.5 });
          break;
        case 'tribulationFailed': synth.shot(fx, 'gong', 0, { gain: 0.4, rate: 0.7, wet: 0.3 }); break;
        case 'bossStart':
          this.score.hold(2.2);
          synth.shot(fx, 'gong', 0, { gain: 0.9, wet: 0.3 });
          this.one('boom', 1, HERE, 0.5);
          synth.line(fx, 'fiddle', t + 0.5, [{ at: 0, dur: 0.5, midi: 69 }, { at: 0.5, dur: 1.1, midi: 62 }], 0.12);
          break;
        case 'bossPhase':
          synth.shot(fx, 'gong', 0, { gain: 0.85, rate: 1.1, wet: 0.3 });
          synth.shot(fx, 'bright', 0, { gain: 0.3, glide: 4, wet: 0.3 });
          this.dip(0.3, 1.2);
          break;
        case 'breakthrough': this.triumph(t, e.realm); break;
        case 'bossDown':
          this.triumph(t, 3);
          this.score.finish();
          break;
        case 'fly':
          if (e.on) {
            synth.shot(fx, 'sweep', 0, { gain: 0.32, rate: 0.7, wet: 0.2 });
            this.one('steel', 2, HERE, 0.16, { wet: 0.5, rate: 0.75 });
            synth.swell(fx, t, 0.7, 300, 1800, 1, 0.25);
          } else this.one('cloth', 1, HERE, 0.22, { rate: 0.8 });
          break;
        case 'died':
          synth.shot(fx, 'gong', 0, { gain: 0.7, rate: 0.75, wet: 0.4 });
          this.pluck([5, 3, 1, 0, -5], t + 0.3, 0.32, 0.4);
          break;
        case 'respawn': synth.shot(fx, 'bell', 0, { gain: 0.32, wet: 0.5 }); break;
        case 'talk': this.pluck([5 + Math.floor(Math.random() * 4)], t, 0, 0.2); break;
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
    else if (e.kind !== 'abbot') for (const [i, r] of [1, 1, 1.33].entries()) this.one('block', 1, at, 0.4, { at: t + i * 0.08, rate: r });
  }

  /** The warning before each blow. It grows and ends just as the blow lands, so it can be dodged by ear. */
  private windup(e: Enemy, w: World, t: number) {
    const at = this.hear(w, e.x, e.z);
    if (at.gain < 0.12) return;
    const { synth, fx } = this;
    const { windup } = e;
    // Nearly full loudness within reach, because this matters more than how far away it is.
    const loud = Math.sqrt(at.gain);
    if (e.attack?.heavy) {
      // It cannot be guarded: a sour rising horn that nothing else in the game uses.
      synth.tone(fx, t, windup, 196, 294, 0.19 * loud, 'sawtooth', windup * 0.6, at.pan);
      synth.tone(fx, t, windup, 208, 311, 0.19 * loud, 'sawtooth', windup * 0.6, at.pan);
      synth.shot(fx, 'bright', 0, { gain: 0.3 * loud, rate: 0.8, pan: at.pan, wet: 0.15 });
    } else if (e.kind === 'wolf') this.one('growl', 1, at, 0.75);
    else if (KINDS_WITH_BLADES.includes(e.kind)) synth.shot(fx, 'chime', midi(12), { gain: 0.24 * loud, rate: 1.5, pan: at.pan });
    else if (e.kind === 'archer') synth.tone(fx, t, windup, 160, 330, 0.12 * loud, 'sawtooth', windup * 0.5, at.pan);
    else if (e.kind === 'wraith') synth.tone(fx, t, windup, 880, 1318, 0.14 * loud, 'sine', windup * 0.6, at.pan);
    else if (e.kind === 'guardian') this.one('stone', 2, at, 0.5, { rate: 0.55 });
    else this.one('block', 1, at, 0.35, { rate: 0.7 });
    synth.swell(fx, t, windup, e.kind === 'guardian' ? 300 : 700, e.kind === 'guardian' ? 1300 : 3400, 2.2, 0.95 * loud, at.pan);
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
    const kind = w.enemies.find((e) => e.id === s.owner)?.kind;
    const many = !this.free('strike', 0.05);
    const level = many ? 0.4 : 1;
    if (s.shape === 'circle') {
      if (kind === 'wraith') this.one('splash', 3, at, 0.7 * level, { rate: 0.6 });
      else this.one('boom', 1, at, (s.heavy ? 0.9 : 0.5) * level, { rate: s.heavy ? 0.9 : 1.25, wet: 0.15 });
    } else if (kind === 'wolf') this.one('swish', 3, at, 0.5 * level, { rate: 0.75 });
    // Archers and wraiths are heard when they let go.
    else if (kind !== 'archer' && kind !== 'wraith') this.one('sweep', 2, at, (kind === 'bandit' ? 0.4 : 0.55) * level, { rate: kind === 'guardian' ? 0.65 : kind === 'abbot' ? 0.8 : 1.1 });
  }

  private triumph(t: number, realm: number) {
    const { synth, fx } = this;
    this.score.hold(6);
    synth.shot(fx, 'gong', 0, { gain: 0.6, rate: 1.12, wet: 0.4 });
    synth.shot(fx, 'bell', 0, { gain: 0.5, wet: 0.5 });
    // A sweep across every string, then the first notes of the tune, higher at each realm.
    this.pluck([-5, -3, -2, 0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13], t + 0.1, 0.042, 0.28);
    const up = realm >= 3 ? 5 : 0;
    const line = [[7, 0.9, 0.42], [8, 1.32, 0.14], [10, 1.46, 0.8], [12, 2.26, 0.3], [13, 2.56, 2]].map(([n, at, dur]) => ({ at: at - 0.9, dur, midi: midi(n + up) }));
    synth.line(fx, 'flute', t + 0.9, line, 0.17);
    line.forEach((n) => synth.shot(fx, 'zheng', n.midi - 12, { at: t + 0.9 + n.at, gain: 0.4, wet: 0.3 }));
    for (const [i, k] of [0, 0.42, 0.56, 1.36, 1.66].entries()) synth.shot(fx, 'drum', 0, { at: t + 0.9 + k, gain: 0.35 + i * 0.06, wet: 0.2 });
    synth.shot(fx, 'cymbal', 0, { at: t + 2.56, gain: 0.3, wet: 0.4 });
  }

  private footstep(w: World, gain: number) {
    const p = w.player;
    if (p.onWater) return;
    const ground = w.terrain.height(p.x, p.z);
    const raised = p.y > ground + 0.5;
    const kind = raised ? (dist2(p.x, p.z, VILLAGE.x, VILLAGE.z) < 60 ? 'wood' : 'rock') : p.y > PEAK.top - 6 ? 'rock' : w.forest(p.x, p.z) > 0.2 ? 'grass' : 'earth';
    this.one(kind, 3, HERE, gain, { wet: 0.03 });
  }

  /** `yaw` is where the camera looks. Without it, everything is heard from straight ahead. */
  update(w: World, yaw?: number) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const dt = clamp(now - this.before, 0, 0.1);
    this.before = now;
    this.yaw = yaw;
    this.synth.prepare(3);

    const p = w.player;
    const flat = Math.hypot(p.vx, p.vz);
    if (p.state === 'move' && p.grounded && flat > 0.6) {
      // The same stride as the walk that is drawn, which has two steps to a turn.
      const pace = clamp((flat - 4.2) / 3.6, 0, 1);
      this.stride += (dt * flat) / lerp(0.62, 1.12, pace) / Math.PI;
      if (this.stride >= 1) {
        this.stride %= 1;
        this.footstep(w, lerp(0.13, 0.22, pace));
      }
    } else this.stride = 0.6;

    this.weatherNow(w, now);

    const share = p.hp / REALMS[p.realm].hp;
    if (share < 0.3 && p.state !== 'dead' && now > this.nextBeat) {
      this.synth.shot(this.fx, 'heart', 0, { gain: lerp(0.7, 0.4, share / 0.3) });
      this.nextBeat = now + lerp(0.62, 0.95, share / 0.3);
    }
    this.score.update(this.scene(w));
  }

  private weatherNow(w: World, now: number) {
    const p = w.player;
    const speed = Math.hypot(p.vx, p.vy, p.vz);
    // Slow gusts, from waves that never line up.
    const gust = 0.5 + 0.28 * Math.sin(now * 0.31) + 0.22 * Math.sin(now * 0.83 + 1.3);
    const high = smooth(5, 110, p.y);
    const wood = w.forest(p.x, p.z);
    const storm = w.tribulation ? 1 : 0;
    const shore = p.y < 25 ? 1 - smooth(LAKE.r - 14, LAKE.r + 26, dist2(p.x, p.z, LAKE.x, LAKE.z)) : 0;
    const set = (g: AudioParam, v: number, slow = 0.5) => g.setTargetAtTime(v, now, slow);
    set(this.wind.gain, 0.03 + 0.05 * gust + 0.09 * high * (0.5 + gust) + storm * 0.14);
    set(this.windTone.frequency, 260 + 240 * gust + 160 * high + storm * 120);
    set(this.leaves.gain, wood * (0.012 + 0.05 * gust * gust) * (1 + storm));
    set(this.water.gain, shore * (0.07 + 0.06 * Math.sin(now * 1.9) * Math.sin(now * 0.7)));
    if (FALL) {
      const at = this.hear(w, FALL.x, FALL.z);
      set(this.fall.gain, 0.3 * at.gain * (p.y < FALL.top + 30 ? 1 : 0.3));
      set(this.fallSide.pan, at.pan, 0.1);
    }
    set(this.rush.gain, p.state === 'fly' ? 0.03 + speed * 0.0045 : p.grounded ? 0 : Math.max(0, speed - 12) * 0.004, 0.2);

    if (storm && now > this.nextRumble) {
      this.synth.shot(this.nature, 'rumble', 0, { gain: 0.5, rate: 0.8 + Math.random() * 0.4, pan: Math.random() - 0.5 });
      this.nextRumble = now + 3 + Math.random() * 3;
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

  private scene(w: World): Scene {
    const p = w.player;
    let heat = 0;
    for (const e of w.enemies) {
      if (!e.alert || e.state === 'dead' || dist2(e.x, e.z, p.x, p.z) > 26) continue;
      heat += e.kind === 'guardian' ? 0.65 : e.kind === 'wolf' ? 0.2 : 0.28;
    }
    if (p.hp < REALMS[p.realm].hp * 0.3) heat += 0.3;
    return {
      mood: p.state === 'dead' ? 'still' : w.boss ? 'boss' : w.tribulation ? 'storm' : w.inCombat ? 'fight' : 'calm',
      place: this.place(w),
      heat: Math.min(1, heat),
      phase: w.boss?.phase ?? 0,
      storm: w.tribulation ? w.tribulation.t / w.tribulation.dur : 0,
      whole: w.bossDown,
    };
  }

  private place(w: World): Place {
    const p = w.player;
    if (dist2(p.x, p.z, PEAK.x, PEAK.z) < PEAK.r + 12 && p.y > PEAK.top - 15) return w.bossDown ? 'sky' : 'peak';
    if (p.state === 'fly') return 'sky';
    if (dist2(p.x, p.z, LAKE.x, LAKE.z) < LAKE.r + 12 && p.y < WATER + 25) return 'lake';
    if (p.y > 13) return 'stairs';
    if (w.forest(p.x, p.z) > 0.15) return 'forest';
    return p.z > 90 ? 'village' : 'stairs';
  }
}
