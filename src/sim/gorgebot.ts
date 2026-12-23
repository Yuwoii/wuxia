import { Bot } from './bot';
import type { Lamp, Mesa } from './level';
import { dist2, yawTo } from './math';
import { ECHO, PAINT } from './tuning';
import { idleInput, type Input } from './types';

type Point = [number, number];
/** The bridges, as ways between points of the paths. */
const BRIDGES: Point[][] = [[[-64, -120], [-64, 21]], [[66, -92], [66, 18], [66, 29], [66, 56]]];

/** Plays Lantern Gorge from the landing to its boss, with the two powers it gives. */
export class GorgeBot extends Bot {
  private trail: Point[] = [];
  private goal = '';
  private leg = 0;
  private since = 0;
  private side = 1;
  private round = 0;
  private slow = 0;

  override think(): Input {
    const i = idleInput();
    const { w } = this;
    const p = w.player;
    if (p.state === 'dead' || w.freeze > 0 || p.state === 'echo') return i;
    if (w.tribulation) return this.weather(i);
    const foe = this.nearestFoe(w.boss ? 80 : 13);
    if (foe && (p.grounded || this.above() < 3)) return this.fight(i, foe);
    if (p.hp < w.realm.hp * 0.6 && p.herbs > 0) {
      i.heal = p.grounded;
      return i;
    }
    if (w.canBreakThrough) {
      const s = w.region.shrines[w.goalShrine];
      return this.visitAt(i, s.x, s.z + 1, 3.5);
    }
    const dark = w.region.beacons!.find((b) => !w.litBeacons.has(b.id));
    if (dark?.id === 3) return this.climbBell(i);
    const { arena } = w.region;
    const goal = dark ?? arena!;
    if (dark?.id === 4 || !dark) if (p.y < arena!.top - 2) return this.bridge(i);
    const rest = w.region.shrines[2];
    if (!dark && w.shrine !== rest.id) {
      if (dist2(p.x, p.z, rest.x, rest.z) < 4) i.interact = w.time % 0.3 < 0.02;
      else this.steer(i, rest.x, rest.z, false);
      return i;
    }
    if (p.y > arena!.top - 2 && dist2(p.x, p.z, goal.x, goal.z) > 3) {
      this.steer(i, goal.x, goal.z, false);
      return i;
    }
    return this.visitAt(i, goal.x, goal.z, 3);
  }

  private visitAt(i: Input, x: number, z: number, near: number): Input {
    this.task = `to ${Math.round(x)}, ${Math.round(z)}`;
    const p = this.w.player;
    if (dist2(p.x, p.z, x, z) < near) {
      i.interact = Math.floor(this.w.time * 4) !== Math.floor((this.w.time - 1 / 60) * 4);
      return i;
    }
    return this.follow(i, x, z);
  }

  /** Walks the paths and the bridges, and looks for the way again when it is lost. */
  private follow(i: Input, x: number, z: number): Input {
    const { w } = this;
    const p = w.player;
    const goal = `${Math.round(x)},${Math.round(z)}`;
    const strayed = this.trail.length > 0 && dist2(p.x, p.z, ...this.trail[0]) > this.leg + 12;
    if (goal !== this.goal || strayed || w.time - this.since > 25) {
      this.goal = goal;
      this.trail = this.route(x, z);
      this.start();
    }
    while (this.trail.length > 1 && dist2(p.x, p.z, ...this.trail[0]) < 2) {
      this.trail.shift();
      this.start();
    }
    const [tx, tz] = this.trail[0];
    this.steer(i, tx, tz, true);
    // Round whatever stands in the way.
    this.slow = Math.hypot(p.vx, p.vz) < 1.5 && p.state === 'move' ? this.slow + 1 : 0;
    if (this.slow > 25) {
      this.side = -this.side;
      this.round = 40;
      this.slow = 0;
      i.jump = true;
    }
    if (this.round > 0) {
      this.round--;
      const a = yawTo(p.x, p.z, tx, tz) + this.side * 1.3;
      [i.mx, i.mz] = [Math.sin(a), Math.cos(a)];
    }
    return i;
  }

  private start() {
    const p = this.w.player;
    this.leg = dist2(p.x, p.z, ...this.trail[0]);
    this.since = this.w.time;
  }

  /** The shortest way over paths and bridges, starting at a point that can be walked to from here. */
  private route(x: number, z: number): Point[] {
    const { w } = this;
    const p = w.player;
    const top = (a: Point) => w.floor(a[0], a[1], 60);
    const nodes: { at: Point; next: number[]; far: number }[] = [];
    const index = (at: Point) => {
      const k = nodes.findIndex((n) => dist2(...n.at, ...at) < 0.5);
      return k >= 0 ? k : nodes.push({ at, next: [], far: Infinity }) - 1;
    };
    for (const way of [...w.region.paths, ...BRIDGES]) {
      way.forEach((at, k) => {
        const n = index(at);
        if (!k) return;
        const before = index(way[k - 1]);
        nodes[n].next.push(before);
        nodes[before].next.push(n);
      });
    }
    const goalTop = top([x, z]);
    const off = (n: { at: Point }) => dist2(...n.at, x, z) + Math.abs(top(n.at) - goalTop) * 4;
    const end = nodes.reduce((a, b) => (off(a) < off(b) ? a : b));
    end.far = 0;
    const open = [end];
    while (open.length) {
      const c = open.shift()!;
      for (const k of c.next) {
        const far = c.far + dist2(...c.at, ...nodes[k].at);
        if (far >= nodes[k].far) continue;
        nodes[k].far = far;
        open.push(nodes[k]);
      }
    }
    if (dist2(p.x, p.z, x, z) < 14 && this.clear([x, z])) return [[x, z]];
    const cost = (n: (typeof nodes)[number]) => n.far + dist2(p.x, p.z, ...n.at) * 1.1 + (this.clear(n.at) ? 0 : 1500 + Math.abs(top(n.at) - p.y) * 60);
    let at = nodes.reduce((a, b) => (cost(a) < cost(b) ? a : b));
    const out: Point[] = [at.at];
    while (at !== end) {
      at = nodes[at.next.reduce((a, b) => (nodes[a].far < nodes[b].far ? a : b))];
      out.push(at.at);
    }
    out.push([x, z]);
    return out;
  }

  /** Is there ground all the way there? */
  private clear([x, z]: Point) {
    const p = this.w.player;
    const d = dist2(p.x, p.z, x, z);
    let y = p.y;
    for (let s = 1.5; s < d; s += 1.5) {
      const ax = p.x + ((x - p.x) * s) / d;
      const az = p.z + ((z - p.z) * s) / d;
      const at = this.w.floor(ax, az, y + 1.5);
      if (this.w.blocked(ax, az, y + 0.8, 1)) return false;
      if (at < this.w.terrain.height(ax, az) + 0.1 && Math.hypot(...this.w.terrain.slope(ax, az)) > 1.1) return false;
      if (at < y - 3 || at > y + 2.2 || at < 0) return false;
      y = at;
    }
    return true;
  }

  private climbBell(i: Input): Input {
    this.task = 'lamps';
    const { w } = this;
    const p = w.player;
    const lamps = w.region.lamps!.filter((l) => l.way === 'bell');
    const rock = (l: Lamp) => w.region.mesas.find((m) => dist2(m.x, m.z, l.x, l.z) < m.r)!;
    const at = lamps.findLastIndex((l) => dist2(p.x, p.z, rock(l).x, rock(l).z) < rock(l).r && p.y > rock(l).top - 1);
    if (at === lamps.length - 1) {
      const b = w.region.beacons![3];
      if (dist2(p.x, p.z, b.x, b.z) > 3) this.steer(i, b.x, b.z, false);
      else i.interact = w.time % 0.3 < 0.02;
      return i;
    }
    if (!p.grounded) return i;
    const to = lamps[at + 1];
    if (w.echoTargets().includes(to) && p.realm >= ECHO.realm) {
      i.yaw = yawTo(p.x, p.z, to.x, to.z);
      i.pitch = Math.atan2(to.y - p.y - 1.4, dist2(p.x, p.z, to.x, to.z));
      i.echo = p.echoWait <= 0;
      return i;
    }
    if (at >= 0) this.steer(i, to.x, to.z, false);
    else {
      const s = w.region.shrines[1];
      if (dist2(p.x, p.z, s.x, s.z) > 9) return this.follow(i, s.x - 3, s.z + 3);
      this.steer(i, to.x, to.z, false);
    }
    return i;
  }

  private bridge(i: Input): Input {
    this.task = 'bridges';
    const { w } = this;
    const p = w.player;
    const all: Mesa[] = [...w.region.piers!, w.region.mesas.at(-1)!];
    const at = all.findLastIndex((m) => dist2(p.x, p.z, m.x, m.z) < m.r && p.y > m.top - 1);
    // Once a bridge is begun, there is only one way: over it.
    const over = w.painted.at(-1);
    const done = over && at >= 0 && dist2(over.bx, over.bz, all[at].x, all[at].z) < all[at].r;
    if (over && !done && p.y > w.terrain.height(p.x, p.z) + 0.5 && dist2(p.x, p.z, over.bx, over.bz) > 0.5) {
      this.steer(i, over.bx, over.bz, true);
      return i;
    }
    const next = all[at + 1];
    const d = dist2(p.x, p.z, next.x, next.z);
    if (over && dist2(over.bx, over.bz, next.x, next.z) < next.r) {
      this.steer(i, next.x, next.z, true);
      return i;
    }
    if (at < 0 && (d > next.r + 24 || p.y > w.terrain.height(p.x, p.z) + 4)) return this.follow(i, 120, -128);
    if (at < 0 && d < next.r + 18) {
      this.steer(i, p.x * 2 - next.x, p.z * 2 - next.z, false);
      return i;
    }
    const yaw = yawTo(p.x, p.z, next.x, next.z);
    if (at >= 0 && d > next.r + PAINT.reach - 4) {
      this.steer(i, next.x, next.z, false);
      return i;
    }
    i.yaw = yaw;
    i.pitch = -0.2;
    i.paint = p.grounded && p.paintWait <= 0 && p.qi >= PAINT.cost;
    return i;
  }
}
