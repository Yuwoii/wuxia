import { clamp } from './sim/math';
import { idleInput, type Input } from './sim/types';

type Press = 'jump' | 'attack' | 'dodge' | 'heal' | 'interact' | 'fly' | 'echo' | 'paint' | 'art' | 'tech1' | 'tech2' | 'tech3' | 'lock' | 'pause' | 'ladder';
type Hold = 'guard' | 'jump' | 'fast' | 'attack';

const KEYS: Record<string, Press> = {
  Space: 'jump', KeyJ: 'attack', ShiftLeft: 'dodge', ShiftRight: 'dodge', KeyQ: 'heal', KeyE: 'interact', KeyF: 'fly', KeyR: 'echo', KeyG: 'paint', KeyT: 'art',
  Digit1: 'tech1', Digit2: 'tech2', Digit3: 'tech3', Tab: 'lock', Escape: 'pause', KeyP: 'pause', KeyV: 'ladder',
};
const HOLDS: Record<string, Hold> = { Space: 'jump', KeyK: 'guard', KeyC: 'guard', KeyJ: 'attack', ShiftLeft: 'fast', ShiftRight: 'fast' };

const WAYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'];

/** Keyboard and mouse, touch, and gamepad, all reduced to one Input. */
export class Controls {
  touch = matchMedia('(pointer: coarse)').matches;
  sensitivity = 1;
  invert = false;
  ease = false;
  enabled = false;
  onLock = () => {};
  onPause = () => {};
  onLadder = () => {};
  onDevice = () => {};
  private readonly down = new Set<string>();
  private readonly pressed = new Set<Press>();
  private readonly held = new Map<Hold, number>();
  private lookX = 0;
  private lookY = 0;
  private stick = { id: -1, x0: 0, y0: 0, x: 0, y: 0 };
  private readonly looks = new Map<number, { x: number; y: number }>();
  private padBefore: boolean[] = [];
  private fast = false;
  /** The way that was tapped twice, and runs swiftly until it is let go. */
  private twice = '';
  private readonly tapped = { code: '', at: 0 };
  /** Since when the thumb has been pushing past the edge of the stick, or 0. */
  private far = 0;
  /** Pointer lock is refused here, so the bare mouse steers. */
  private bare = false;
  private locked = false;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly ui: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (!this.enabled && e.code !== 'Escape') return;
      if (e.code === 'Tab' || e.code === 'Space') e.preventDefault();
      if (e.repeat) return;
      this.setTouch(false);
      this.down.add(e.code);
      if (WAYS.includes(e.code)) {
        if (this.tapped.code === e.code && e.timeStamp - this.tapped.at < 300) this.twice = e.code;
        Object.assign(this.tapped, { code: e.code, at: e.timeStamp });
      }
      const press = KEYS[e.code];
      if (press) this.press(press);
      const hold = HOLDS[e.code];
      if (hold) this.hold(hold, true);
    });
    addEventListener('keyup', (e) => {
      this.down.delete(e.code);
      const hold = HOLDS[e.code];
      if (hold) this.hold(hold, false);
    });
    addEventListener('blur', () => this.release());
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('mousedown', (e) => {
      if (!this.enabled || this.touch) return;
      if (document.pointerLockElement !== canvas && !this.bare) {
        this.capture();
        return;
      }
      if (e.button === 0) {
        this.press('attack');
        this.hold('attack', true);
      }
      if (e.button === 2) this.hold('guard', true);
      if (e.button === 1) this.press('lock');
    });
    addEventListener('mouseup', (e) => {
      if (e.button === 0) this.hold('attack', false);
      if (e.button === 2) this.hold('guard', false);
    });
    addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === canvas || (this.bare && this.enabled && !this.touch)) {
        this.lookX += e.movementX * 0.0024;
        this.lookY += e.movementY * 0.0022;
      }
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement) {
        this.locked = true;
        this.bare = false;
      } else if (this.enabled && !this.touch) this.onPause();
    });
    this.bindTouch();
  }

  capture() {
    if (this.touch) return;
    try {
      void Promise.resolve(this.canvas.requestPointerLock()).catch(() => {});
    } catch {
      /* handled below */
    }
    setTimeout(() => (this.bare = !this.locked), 700);
  }

  private setTouch(on: boolean) {
    if (this.touch === on) return;
    this.touch = on;
    this.onDevice();
  }

  private press(p: Press) {
    if (p === 'pause') this.onPause();
    else if (p === 'ladder') this.onLadder();
    else if (p === 'lock') this.onLock();
    else this.pressed.add(p);
  }

  private hold(h: Hold, on: boolean) {
    this.held.set(h, Math.max(0, (this.held.get(h) ?? 0) + (on ? 1 : -1)));
  }

  release() {
    this.down.clear();
    this.held.clear();
    this.pressed.clear();
    this.stick.id = -1;
    this.stick.x = this.stick.y = this.far = 0;
    this.twice = '';
    this.looks.clear();
    this.drawStick();
  }

  private drawStick() {
    const el = this.ui.querySelector<HTMLElement>('.stick');
    if (!el) return;
    const on = this.stick.id >= 0;
    el.classList.toggle('on', on);
    if (!on) return;
    el.style.left = `${this.stick.x0}px`;
    el.style.top = `${this.stick.y0}px`;
    (el.firstElementChild as HTMLElement).style.transform = `translate(${this.stick.x * 46}px, ${this.stick.y * 46}px)`;
  }

  private bindTouch() {
    const c = this.canvas;
    const start = (e: PointerEvent, look: boolean) => {
      this.setTouch(true);
      if (!look && this.stick.id < 0 && e.clientX < innerWidth * 0.45) {
        this.stick = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: 0, y: 0 };
        this.drawStick();
      } else this.looks.set(e.pointerId, { x: e.clientX, y: e.clientY });
    };
    c.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' || !this.enabled) return;
      e.preventDefault();
      start(e, false);
    });
    addEventListener('pointermove', (e) => {
      if (e.pointerId === this.stick.id) {
        const dx = (e.clientX - this.stick.x0) / 56;
        const dy = (e.clientY - this.stick.y0) / 56;
        const l = Math.max(1, Math.hypot(dx, dy));
        this.far = l > 1.25 ? this.far || e.timeStamp : l < 1.1 ? 0 : this.far;
        this.stick.x = dx / l;
        this.stick.y = dy / l;
        // The base follows a thumb that wanders.
        if (l > 1.4) {
          this.stick.x0 = e.clientX - this.stick.x * 56 * 1.4;
          this.stick.y0 = e.clientY - this.stick.y * 56 * 1.4;
        }
        this.drawStick();
        return;
      }
      const l = this.looks.get(e.pointerId);
      if (!l) return;
      this.lookX += (e.clientX - l.x) * 0.0062;
      this.lookY += (e.clientY - l.y) * 0.005;
      l.x = e.clientX;
      l.y = e.clientY;
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId === this.stick.id) {
        this.stick.id = -1;
        this.stick.x = this.stick.y = this.far = 0;
        this.drawStick();
      }
      this.looks.delete(e.pointerId);
    };
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
    this.ui.addEventListener('pointerdown', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-press]');
      if (!b || !this.enabled) return;
      e.preventDefault();
      const press = b.dataset.press as Press;
      const hold = b.dataset.hold as Hold | undefined;
      if (press) this.press(press);
      b.classList.add('down');
      if (e.pointerType !== 'mouse') start(e, true);
      if (hold) this.hold(hold, true);
      const up = (u: PointerEvent) => {
        if (u.pointerId !== e.pointerId) return;
        b.classList.remove('down');
        if (hold) this.hold(hold, false);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
      };
      addEventListener('pointerup', up);
      addEventListener('pointercancel', up);
    });
  }

  private pad(i: Input) {
    const g = navigator.getGamepads?.().find((p) => p?.mapping === 'standard');
    if (!g) return [0, 0];
    const dead = (v: number) => (Math.abs(v) < 0.16 ? 0 : v);
    this.lookX += dead(g.axes[2]) * 0.045;
    this.lookY += dead(g.axes[3]) * 0.03;
    const map: (Press | null)[] = ['jump', 'dodge', 'attack', 'interact', null, 'fly', 'tech1', 'tech2', null, 'pause', 'art', 'lock', 'heal', 'paint', 'tech3', 'echo'];
    g.buttons.forEach((b, k) => {
      const p = map[k];
      if (b.pressed && !this.padBefore[k] && p) this.press(p);
      this.padBefore[k] = b.pressed;
    });
    i.guard ||= g.buttons[4].pressed;
    i.attackHeld ||= g.buttons[2].pressed;
    i.jumpHeld ||= g.buttons[0].pressed;
    this.fast ||= g.buttons[1].pressed;
    return [dead(g.axes[0]), dead(g.axes[1])];
  }

  /** Camera movement since the last call. */
  look(): [number, number] {
    const out: [number, number] = [this.lookX * this.sensitivity, this.lookY * this.sensitivity * (this.invert ? -1 : 1)];
    this.lookX = this.lookY = 0;
    return out;
  }

  read(yaw: number, pitch: number, flying: boolean): Input {
    const i = idleInput();
    this.fast = (this.held.get('fast') ?? 0) > 0;
    i.ease = this.ease;
    i.guard = (this.held.get('guard') ?? 0) > 0;
    i.jumpHeld = (this.held.get('jump') ?? 0) > 0;
    i.attackHeld = (this.held.get('attack') ?? 0) > 0;
    const [px, py] = this.pad(i);
    const key = (a: string, b: string) => (this.down.has(a) || this.down.has(b) ? 1 : 0);
    let x = key('KeyD', 'ArrowRight') - key('KeyA', 'ArrowLeft') + this.stick.x + px;
    let y = key('KeyS', 'ArrowDown') - key('KeyW', 'ArrowUp') + this.stick.y + py;
    const l = Math.hypot(x, y);
    if (l > 1) {
      x /= l;
      y /= l;
    }
    const s = Math.sin(yaw);
    const c = Math.cos(yaw);
    i.mx = -y * s - x * c;
    i.mz = -y * c + x * s;
    i.yaw = yaw;
    i.pitch = pitch;
    // Running is the normal pace. A light push of the stick walks.
    i.sprint = flying ? this.fast || (this.touch && clamp(l, 0, 1) > 0.97) : l > 0.6;
    if (this.twice && !this.down.has(this.twice)) this.twice = '';
    // Past the edge of the stick for a moment, so that a quick flick does not set it off.
    i.swift = this.fast || !!this.twice || (this.far > 0 && performance.now() - this.far > 250);
    this.ui.querySelector('.stick')?.classList.toggle('far', this.far > 0 && i.swift);
    i.jump = this.pressed.has('jump');
    i.attack = this.pressed.has('attack');
    i.dodge = this.pressed.has('dodge');
    i.heal = this.pressed.has('heal');
    i.interact = this.pressed.has('interact');
    i.fly = this.pressed.has('fly');
    i.echo = this.pressed.has('echo');
    i.paint = this.pressed.has('paint');
    i.art = this.pressed.has('art');
    i.technique = this.pressed.has('tech1') ? 1 : this.pressed.has('tech2') ? 2 : this.pressed.has('tech3') ? 3 : 0;
    this.pressed.clear();
    return i;
  }
}
