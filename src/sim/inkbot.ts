import { Bot } from './bot';
import { WELL } from './inkstone';
import { dist2, yawTo } from './math';
import { LINE } from './tuning';
import { idleInput, type Enemy, type Input } from './types';

/** Plays the Inkstone from the landing to its boss, with the two powers it gives. */
export class InkBot extends Bot {
  /** Enemies that could not be reached, and since when. */
  private readonly given = new Map<number, number>();
  private after = 0;
  private since = 0;

  override think(): Input {
    const i = idleInput();
    const { w } = this;
    const p = w.player;
    if (p.state === 'dead' || w.freeze > 0) return i;
    if (w.tribulation) return this.weather(i);
    if (p.state === 'ride') return this.ride(i);
    const onWay = p.y > 45 && dist2(p.x, p.z, WELL.x, WELL.z) < 80;
    const foe = w.boss || !onWay ? this.nearestFoe(w.boss ? 80 : 14) : null;
    if (foe && (p.grounded || this.above() < 3)) return this.fight(i, foe);
    if (p.hp < w.realm.hp * 0.6 && p.herbs > 0) {
      i.heal = p.grounded;
      return i;
    }
    const goal = w.region.shrines[w.goalShrine];
    if (goal?.id === 1 && !this.across()) {
      if (dist2(p.x, p.z, 186, -86) > 3) this.visit(i, 186, -86, 1);
      else i.fly = p.grounded;
      this.task = 'to the ride';
      return i;
    }
    if (goal) {
      if (w.canBreakThrough) return this.sit(i, goal.id);
      return this.hunt(i, goal.id);
    }
    if (w.shrine !== 1 && !onWay) return this.sit(i, 1);
    return this.climbSketch(i);
  }

  /** On the terrace side of the crack? */
  private across() {
    const p = this.w.player;
    return p.y > 36 && p.z < -90 && p.x * 0.67 + (p.z - WELL.z) * 0.74 < 0;
  }

  private sit(i: Input, id: number): Input {
    const s = this.w.region.shrines[id];
    this.visit(i, s.x, s.z + 1.5, 3.5);
    if (i.interact) i.interact = Math.floor(this.w.time * 4) !== Math.floor((this.w.time - 1 / 60) * 4);
    this.task = `to ${s.name}`;
    return i;
  }

  private hunt(i: Input, shrine: number): Input {
    const { w } = this;
    const p = w.player;
    const north = shrine === 1;
    const open = w.enemies.filter((e) => e.state !== 'dead' && e.z < -100 === north && (this.given.get(e.id) ?? -99) < w.time - 60);
    const far = (e: Enemy) => dist2(e.x, e.z, p.x, p.z);
    const e = open.sort((a, b) => far(a) - far(b))[0];
    if (!e) return this.sit(i, shrine);
    if (e.id !== this.after) [this.after, this.since] = [e.id, w.time];
    else if (w.time - this.since > 40) this.given.set(e.id, w.time);
    this.task = `hunt ${e.kind}`;
    if (!this.travel(i, e.x, e.z, true)) this.given.set(e.id, w.time);
    return i;
  }

  private ride(i: Input): Input {
    this.task = 'ride';
    const p = this.w.player;
    const left = p.x * 0.67 + (p.z - WELL.z) * 0.74;
    [i.mx, i.mz] = [-0.67, -0.74];
    i.yaw = Math.atan2(i.mx, i.mz);
    if (left > -40 && !p.grounded) i.jump = p.vy < 1.5 && p.jumps === 1;
    else if (left > 0) i.jump = left < 27;
    else if (p.grounded) i.fly = true;
    return i;
  }

  private climbSketch(i: Input): Input {
    this.task = 'sketch';
    const { w } = this;
    const p = w.player;
    const lines = w.region.sketch!;
    const { arena } = w.region;
    if (p.y > arena!.top - 1) {
      this.steer(i, arena!.x, arena!.z, false);
      return i;
    }
    // The line underfoot, else the one just drawn.
    const on = w.painted.find((b) => {
      const [dx, dz] = [(b.bx - b.ax) / b.length, (b.bz - b.az) / b.length];
      const along = (p.x - b.ax) * dx + (p.z - b.az) * dz;
      return along > -0.9 && along < b.length - 1 && Math.abs((p.x - b.ax) * dz - (p.z - b.az) * dx) < 1.2 && Math.abs(b.ay + ((b.by - b.ay) * along) / b.length - p.y) < 2;
    });
    const over = on ?? (w.painted.length < lines.length ? w.painted.at(-1) : undefined);
    if (over && dist2(p.x, p.z, over.bx, over.bz) > 1 && w.drawn(over) > 0.25) {
      this.steer(i, over.bx, over.bz, true);
      return i;
    }
    const next = lines.find((s) => Math.abs(s.ay - p.y) < 2 && dist2(s.ax, s.az, p.x, p.z) < 12);
    if (!next) {
      this.visit(i, lines[0].ax, lines[0].az, 1);
      return i;
    }
    const d = dist2(p.x, p.z, next.ax, next.az);
    if (d > 0.8) {
      this.steer(i, next.ax, next.az, false);
      if (d < 2) [i.mx, i.mz] = [i.mx * 0.5, i.mz * 0.5];
      return i;
    }
    i.yaw = yawTo(p.x, p.z, next.bx, next.bz);
    i.paint = p.grounded && p.paintWait <= 0 && p.qi >= LINE.cost;
    return i;
  }
}
