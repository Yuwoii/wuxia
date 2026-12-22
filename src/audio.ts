import type { GameEvent } from './sim/types';
import type { World } from './sim/world';

/** All sound is made here from noise, sines and plucked strings. No files. */

// D minor pentatonic, as a guzheng is often tuned.
const SCALE = [146.83, 174.61, 196, 220, 261.63, 293.66, 349.23, 392, 440, 523.25, 587.33, 698.46, 783.99, 880];

type Mood = 'calm' | 'fight' | 'storm' | 'boss';

export class Sound {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private music!: GainNode;
  private hall!: ConvolverNode;
  private wind!: GainNode;
  private windTone!: BiquadFilterNode;
  private readonly strings = new Map<number, AudioBuffer>();
  private hiss!: AudioBuffer;
  private next = 0;
  private beat = 0;
  private place = 5;
  private mood: Mood = 'calm';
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
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    const limit = ctx.createDynamicsCompressor();
    this.master.connect(limit).connect(ctx.destination);
    this.music = ctx.createGain();
    this.music.gain.value = 0.55;
    this.hall = ctx.createConvolver();
    const len = ctx.sampleRate * 2.6;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    this.hall.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.26;
    this.music.connect(this.master);
    this.hall.connect(wet).connect(this.master);
    this.music.connect(this.hall);

    this.hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const h = this.hiss.getChannelData(0);
    for (let i = 0; i < h.length; i++) h[i] = Math.random() * 2 - 1;
    const w = ctx.createBufferSource();
    w.buffer = this.hiss;
    w.loop = true;
    this.windTone = ctx.createBiquadFilter();
    this.windTone.type = 'bandpass';
    this.windTone.frequency.value = 380;
    this.windTone.Q.value = 0.8;
    this.wind = ctx.createGain();
    this.wind.gain.value = 0.02;
    w.connect(this.windTone).connect(this.wind).connect(this.master);
    w.start();
    this.next = ctx.currentTime + 0.4;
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

  /** A plucked string, by feeding a burst of noise round a short loop. */
  private pluck(freq: number, at: number, gain: number, bend = 0) {
    const ctx = this.ctx!;
    let buffer = this.strings.get(freq);
    if (!buffer) {
      const rate = ctx.sampleRate;
      const n = Math.floor(rate * 2.4);
      buffer = ctx.createBuffer(1, n, rate);
      const d = buffer.getChannelData(0);
      const period = Math.max(2, Math.round(rate / freq));
      const ring = Float32Array.from({ length: period }, () => Math.random() * 2 - 1);
      for (let i = 1; i < period; i++) ring[i] = ring[i] * 0.55 + ring[i - 1] * 0.45;
      for (let i = 0; i < n; i++) {
        const k = i % period;
        d[i] = ring[k];
        ring[k] = (ring[k] * 0.5 + ring[(k + 1) % period] * 0.5) * 0.9965;
      }
      this.strings.set(freq, buffer);
    }
    const s = ctx.createBufferSource();
    s.buffer = buffer;
    if (bend) {
      s.playbackRate.setValueAtTime(1, at + 0.09);
      s.playbackRate.linearRampToValueAtTime(1 + bend, at + 0.2);
      s.playbackRate.linearRampToValueAtTime(1, at + 0.42);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + 2.3);
    s.connect(g).connect(this.music);
    s.start(at);
  }

  private flute(freq: number, at: number, dur: number, gain: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq * 0.985, at);
    o.frequency.linearRampToValueAtTime(freq, at + 0.12);
    const v = ctx.createOscillator();
    v.frequency.value = 5.1;
    const vg = ctx.createGain();
    vg.gain.setValueAtTime(0, at);
    vg.gain.linearRampToValueAtTime(freq * 0.009, at + dur * 0.7);
    v.connect(vg).connect(o.frequency);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain, at + 0.16);
    g.gain.setValueAtTime(gain, at + dur * 0.65);
    g.gain.linearRampToValueAtTime(0, at + dur);
    o.connect(g).connect(this.music);
    o.start(at);
    v.start(at);
    o.stop(at + dur + 0.05);
    v.stop(at + dur + 0.05);
  }

  private drum(at: number, freq: number, gain: number, out: AudioNode = this.music) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(freq * 1.8, at);
    o.frequency.exponentialRampToValueAtTime(freq, at + 0.07);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + 0.42);
    o.connect(g).connect(out);
    o.start(at);
    o.stop(at + 0.5);
    this.noise(at, 0.06, freq * 9, 1, gain * 0.3, out);
  }

  private noise(at: number, dur: number, freq: number, q: number, gain: number, out: AudioNode = this.master, sweep = 1) {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.hiss;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, at);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, freq * sweep), at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(gain, at + Math.min(0.03, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    s.connect(f).connect(g).connect(out);
    s.start(at, Math.random() * 1.2);
    s.stop(at + dur + 0.02);
  }

  private tone(at: number, freq: number, to: number, dur: number, gain: number, type: OscillatorType = 'sine', wet = false) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    o.frequency.exponentialRampToValueAtTime(to, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g).connect(this.master);
    if (wet) g.connect(this.hall);
    o.start(at);
    o.stop(at + dur + 0.02);
  }

  private clang(at: number, freq: number, gain: number, dur = 0.5) {
    for (const [k, r] of [1, 2.32, 3.87, 5.4].entries()) this.tone(at, freq * r, freq * r * 0.995, dur / (1 + k * 0.5), gain / (1 + k * 0.8), 'sine', true);
    this.noise(at, 0.05, 5200, 0.8, gain * 0.9);
  }

  play(events: GameEvent[], w: World) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime + 0.002;
    for (const e of events) {
      switch (e.type) {
        case 'swing': this.noise(t, e.combo === 2 ? 0.3 : 0.17, e.combo === 2 ? 900 : 1500, 1.3, 0.32, this.master, 2.6); break;
        case 'hit':
          this.noise(t, 0.11, 620, 0.7, e.heavy ? 0.85 : 0.6, this.master, 0.4);
          this.tone(t, e.heavy ? 150 : 210, 55, 0.14, 0.42);
          if (e.killed) this.noise(t, 0.5, 380, 0.6, 0.35, this.master, 0.3);
          break;
        case 'hurt': this.tone(t, 170, 48, 0.26, 0.6, 'triangle'); this.noise(t, 0.16, 420, 0.6, 0.5); break;
        case 'block': this.clang(t, 520, 0.13, 0.22); break;
        case 'deflect': this.clang(t, 880, 0.24, 1.3); break;
        case 'jump': this.noise(t, 0.22, e.second ? 900 : 500, 0.8, 0.2, this.master, 2.2); break;
        case 'land': if (e.speed > 9) this.tone(t, 110, 45, 0.15, 0.32); this.noise(t, 0.1, 300, 0.6, 0.18); break;
        case 'dodge': this.noise(t, 0.24, 700, 0.9, 0.3, this.master, 2.4); break;
        case 'plunge': this.noise(t, 0.4, 500, 1, 0.35, this.master, 4); break;
        case 'splash': this.noise(t, 0.16, 1500, 0.8, 0.11, this.master, 0.5); break;
        case 'sink': this.noise(t, 0.7, 700, 0.6, 0.4, this.master, 0.2); break;
        case 'cast': this.tone(t, 330, e.technique === 3 ? 1320 : 660, 0.35, 0.12, 'triangle', true); break;
        case 'ripple': this.tone(t, 90, 36, 0.7, 0.7); this.noise(t, 0.7, 900, 0.5, 0.45, this.master, 0.2); break;
        case 'heal': [5, 7, 9].forEach((n, i) => this.pluck(SCALE[n], t + i * 0.07, 0.3)); break;
        case 'herb': this.pluck(SCALE[9], t, 0.25); this.pluck(SCALE[11], t + 0.06, 0.2); break;
        case 'lotus': [5, 7, 8, 10, 12].forEach((n, i) => this.pluck(SCALE[n], t + i * 0.08, 0.36)); break;
        case 'full': [3, 5, 8, 10].forEach((n, i) => this.pluck(SCALE[n], t + i * 0.1, 0.4)); break;
        case 'noQi': this.tone(t, 180, 140, 0.12, 0.13, 'triangle'); break;
        case 'windup': {
          const at = w.enemies.find((x) => x.id === e.enemy);
          const d = at ? Math.hypot(at.x - w.player.x, at.z - w.player.z) : 99;
          if (d < 26) this.tone(t, at!.kind === 'wolf' ? 150 : 300, at!.kind === 'wolf' ? 95 : 460, 0.2, 0.13 / (1 + d * 0.08), 'sawtooth');
          break;
        }
        case 'shoot': if (e.kind === 'arrow') this.noise(t, 0.13, 2400, 2, 0.28, this.master, 0.5); else if (e.kind === 'sword') this.clang(t + Math.random() * 0.3, 1100 + Math.random() * 500, 0.035, 0.5); break;
        case 'strike':
          if (e.strike.kind === 'lightning') { this.noise(t, 0.12, 3800, 0.4, 0.75); this.noise(t + 0.03, 1.3, 170, 0.5, 1, this.master, 0.4); }
          else if (e.strike.shape === 'circle') { this.tone(t, 95, 34, 0.4, 0.55); this.noise(t, 0.3, 260, 0.5, 0.45); }
          else this.noise(t, 0.18, 1000, 1, 0.26, this.master, 2);
          break;
        case 'stagger': this.clang(t, 300, 0.12, 0.6); break;
        case 'rest': [0, 3, 5].forEach((n, i) => this.pluck(SCALE[n], t + i * 0.12, 0.4)); break;
        case 'tribulation': case 'bossStart': this.tone(t, 62, 44, 2.6, 0.7, 'triangle', true); this.clang(t, 98, 0.3, 3.5); break;
        case 'bossPhase': this.clang(t, 82, 0.34, 3.5); break;
        case 'breakthrough': case 'bossDown':
          this.clang(t, 130.8, 0.34, 4.5);
          [0, 3, 5, 7, 8, 10, 12, 13].forEach((n, i) => this.pluck(SCALE[n], t + 0.15 + i * 0.09, 0.48));
          break;
        case 'fly': this.noise(t, 0.8, e.on ? 400 : 1200, 0.8, 0.32, this.master, e.on ? 4 : 0.3); break;
        case 'died': this.clang(t, 73.4, 0.36, 4); break;
        case 'talk': this.pluck(SCALE[6], t, 0.25); break;
      }
    }
  }

  update(w: World) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const p = w.player;
    const speed = Math.hypot(p.vx, p.vy, p.vz);
    const open = p.state === 'fly' ? 0.05 + speed * 0.006 : 0.016 + Math.max(0, p.y) * 0.0005 + (w.tribulation ? 0.1 : 0);
    this.wind.gain.setTargetAtTime(open, ctx.currentTime, 0.3);
    this.windTone.frequency.setTargetAtTime(280 + speed * 14 + Math.sin(ctx.currentTime * 0.5) * 90, ctx.currentTime, 0.4);
    this.mood = w.boss ? 'boss' : w.tribulation ? 'storm' : w.inCombat ? 'fight' : 'calm';
    // After a pause, do not rush through the missed bars.
    if (this.next < ctx.currentTime - 0.5) this.next = ctx.currentTime;
    while (this.next < ctx.currentTime + 0.25) this.compose();
  }

  /** Writes one eighth note of music at a time. */
  private compose() {
    const t = this.next;
    const b = this.beat++;
    const calm = this.mood === 'calm';
    const step = calm ? 0.36 : this.mood === 'boss' ? 0.17 : 0.19;
    this.next += step;
    const r = Math.random;
    const walk = () => {
      this.place = Math.max(2, Math.min(SCALE.length - 1, this.place + Math.round((r() - 0.5) * 4.4)));
      return SCALE[this.place];
    };
    if (calm) {
      const bar = b % 32;
      if (bar % 16 === 0) this.pluck(SCALE[bar ? 3 : 0], t, 0.4);
      if (bar < 26 && r() < (b % 4 === 0 ? 0.62 : b % 2 === 0 ? 0.3 : 0.1)) this.pluck(walk(), t + r() * 0.02, 0.26 + r() * 0.12, r() < 0.2 ? 0.06 : 0);
      if (bar === 8 && r() < 0.45) this.flute(SCALE[5 + Math.floor(r() * 5)], t, 2.2, 0.045);
      if (bar === 14 && r() < 0.45) this.flute(SCALE[5 + Math.floor(r() * 4)], t, 2.6, 0.04);
      return;
    }
    const bar = b % 16;
    const boss = this.mood === 'boss';
    if ([0, 6, 10].includes(bar)) this.drum(t, bar ? 74 : 58, 0.62);
    if ([3, 7, 12, 14, 15].includes(bar) && r() < 0.8) this.drum(t, 128, 0.22);
    if (this.mood === 'storm') {
      if (bar === 0) this.pluck(SCALE[0], t, 0.4);
      return;
    }
    if (bar % 4 === 0) this.pluck(SCALE[[0, 0, 2, 1][Math.floor(b / 16) % 4]], t, 0.42);
    if (r() < (boss ? 0.62 : 0.42)) this.pluck(walk(), t, 0.24);
    if (boss && bar === 0 && r() < 0.6) this.flute(SCALE[7 + Math.floor(r() * 4)], t, 1.8, 0.06);
  }
}
