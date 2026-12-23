import { penAt, type Writing } from './ending';
import { kneels, MERCY } from './mercy';
import { dist2, makeRng, yawTo } from './math';
import { HERBS, LOTUSES, PEAK, SHRINES, STAIRS } from './level';
import { ENEMIES, TECHNIQUES } from './tuning';
import { idleInput, type Enemy, type Input } from './types';
import type { World } from './world';

export interface Skill {
  /** Chance to answer an attack at all. */
  notice: number;
  /** Seconds before the hit at which it dodges. */
  timing: number;
  /** Chance that the answer is a guard rather than a dodge. */
  guard: number;
  /** Uses techniques and heals sensibly. */
  wise: boolean;
}

export const SKILLS: Record<string, Skill> = {
  novice: { notice: 0.45, timing: 0.2, guard: 0.1, wise: false },
  steady: { notice: 0.75, timing: 0.2, guard: 0.25, wise: true },
  master: { notice: 0.97, timing: 0.18, guard: 0.45, wise: true },
};

const STEP = 4;
const SPAN = 132;
const HALF = (SPAN * STEP) / 2;

/** Plays the game through the same input a person has. */
export class Bot {
  protected readonly rng;
  private path: [number, number][] = [];
  private pathGoal = '';
  private judged = 0;
  private plan: 'dodge' | 'guard' | 'none' = 'none';
  private stepAt = -1;
  private wanted = 0;
  private wantedSince = 0;
  private stuck = 0;
  private aside = 0;
  private lastX = 0;
  private lastZ = 0;
  private wall: Uint8Array | null = null;
  private readonly skipped = new Map<number, number>();
  task = '';

  constructor(protected readonly w: World, protected readonly skill: Skill, seed = 5) {
    this.rng = makeRng(seed);
  }

  think(): Input {
    const i = idleInput();
    const { w } = this;
    const p = w.player;
    if (p.state === 'dead' || w.freeze > 0) return i;
    if (w.tribulation) return this.weather(i);
    if (w.writing) return this.write(i, w.writing);
    const foe = this.nearestFoe(w.boss ? 80 : 15);
    if (foe && p.state !== 'fly' && (p.grounded || this.above() < 3)) return this.fight(i, foe);
    if (p.hp < w.realm.hp * 0.55 && p.herbs > 0) {
      i.heal = true;
      if (p.grounded) return i;
    }
    const kneeling = w.enemies.find((e) => kneels(e) && dist2(e.x, e.z, p.x, p.z) < 12 && Math.abs(e.y - p.y) < 2);
    if (kneeling && p.grounded) return this.visit(i, kneeling.x, kneeling.z, MERCY.reach - 0.4);
    if (w.goalShrine < 0) return this.flyTo(i, PEAK.x, PEAK.top, PEAK.z + 6);
    if (!w.met && p.realm === 0) return this.visit(i, 3.5, 172, 2.6);
    if (w.canBreakThrough) return this.goShrine(i, w.goalShrine);
    return this.gather(i);
  }

  protected nearestFoe(range: number): Enemy | null {
    const p = this.w.player;
    let best: Enemy | null = null;
    let bestD = range;
    for (const e of this.w.enemies) {
      if (e.state === 'dead' || (!e.alert && !this.w.boss) || Math.abs(e.y - p.y) > 4) continue;
      const d = dist2(e.x, e.z, p.x, p.z) + (e === this.w.boss?.enemy ? 4 : 0);
      if (d < bestD && !this.isWater(e.x, e.z)) {
        best = e;
        bestD = d;
      }
    }
    return best;
  }

  /** Height above the ground or the water. */
  protected above() {
    const p = this.w.player;
    return p.y - Math.max(0, this.w.terrain.height(p.x, p.z));
  }

  protected isWater(x: number, z: number) {
    return this.w.player.realm < 2 && this.w.terrain.height(x, z) < 0;
  }

  protected steer(i: Input, x: number, z: number, sprint: boolean) {
    const p = this.w.player;
    const yaw = yawTo(p.x, p.z, x, z);
    i.mx = Math.sin(yaw);
    i.mz = Math.cos(yaw);
    i.yaw = yaw;
    i.sprint = sprint;
  }

  protected dodgeAway(i: Input, left: number) {
    const { w } = this;
    const p = w.player;
    let best = -1;
    let bestYaw = p.yaw;
    for (let k = 0; k < 16; k++) {
      const yaw = (k / 16) * 6.283;
      const x = p.x + Math.sin(yaw) * 4.5;
      const z = p.z + Math.cos(yaw) * 4.5;
      if (this.isWater(x, z) || w.blocked(x, z, p.y, 1.7) || w.floor(x, z, p.y) < p.y - 2) continue;
      let score = w.threat(x, p.y, z, 1.4) ? 0 : 10;
      if (w.boss) score -= Math.max(0, dist2(x, z, w.region.arena!.x, w.region.arena!.z) - w.boss.floor + 5) * 3;
      if (w.tribulation) score -= dist2(x, z, w.region.shrines[w.tribulation.shrine].x, w.region.shrines[w.tribulation.shrine].z) * 0.15;
      score += this.rng();
      if (score > best) {
        best = score;
        bestYaw = yaw;
      }
    }
    i.mx = Math.sin(bestYaw);
    i.mz = Math.cos(bestYaw);
    i.sprint = true;
    if (left < 0.25) i.dodge = true;
  }

  /** Runs the strokes on the peak, and answers whoever comes back in between. */
  private write(i: Input, writing: Writing): Input {
    const p = this.w.player;
    if (writing.self && writing.self.state !== 'dead') return this.fight(i, writing.self);
    this.weather(i);
    this.task = 'write';
    if (p.hp < this.w.realm.hp * 0.45 && p.herbs > 0) i.heal = true;
    const pen = penAt(writing.stroke, writing.along + 1.2);
    if (!i.mx && !i.mz && writing.pause <= 0) this.steer(i, pen.x, pen.z, false);
    return i;
  }

  protected weather(i: Input): Input {
    this.task = 'tribulation';
    const { w } = this;
    const p = w.player;
    const danger = w.threat(p.x, p.y, p.z, 0.35 + this.skill.notice * 0.35);
    if (danger) {
      if (danger.id !== this.judged) {
        this.judged = danger.id;
        this.plan = this.rng() < 0.55 + this.skill.notice * 0.45 ? 'dodge' : 'none';
      }
      if (this.plan === 'dodge') this.dodgeAway(i, danger.warn - danger.t);
    } else if (w.tribulation) {
      const s = w.region.shrines[w.tribulation.shrine];
      if (dist2(p.x, p.z, s.x, s.z) > 8) this.steer(i, s.x, s.z, false);
    }
    return i;
  }

  protected fight(i: Input, foe: Enemy): Input {
    const { w, skill } = this;
    const p = w.player;
    this.task = `fight ${foe.kind}`;
    const d = dist2(p.x, p.z, foe.x, foe.z);
    const danger = w.threat(p.x, p.y, p.z, 0.55);
    const shot = w.shots.find((s) => !s.friendly && dist2(s.x, s.z, p.x, p.z) < 6);
    const dangerId = danger?.id ?? shot?.id ?? 0;
    if (dangerId) {
      if (dangerId !== this.judged) {
        this.judged = dangerId;
        const r = this.rng();
        this.plan = r > skill.notice ? 'none' : this.rng() < skill.guard && !danger?.heavy ? 'guard' : 'dodge';
      }
      const left = danger ? danger.warn - danger.t : dist2(shot!.x, shot!.z, p.x, p.z) / 25;
      if (this.plan === 'guard') {
        i.guard = left < 0.15 + this.rng() * 0.02;
        if (i.guard || p.state === 'guard') return i;
      } else if (this.plan === 'dodge') {
        if (left < 0.45) {
          this.dodgeAway(i, left);
          i.dodge = left < skill.timing;
          return i;
        }
      }
    }
    if (p.hp < w.realm.hp * (skill.wise ? 0.5 : 0.3) && p.herbs > 0 && !danger && (d > 5 || foe.state === 'recover' || foe.state === 'stagger')) {
      i.heal = true;
      return i;
    }
    const crowd = w.enemies.filter((e) => e.state !== 'dead' && dist2(e.x, e.z, p.x, p.z) < 7).length;
    if (skill.wise && p.state === 'move') {
      if (p.realm >= 3 && p.qi >= TECHNIQUES[2].cost && (w.boss || crowd >= 2)) i.technique = 3;
      else if (p.realm >= 2 && p.qi >= TECHNIQUES[1].cost && (crowd >= 3 || foe.kind === 'guardian') && d < 6) i.technique = 2;
      else if (p.qi >= TECHNIQUES[0].cost && p.realm >= 1 && d > 5 && d < 15 && !w.boss) i.technique = 1;
    }
    const reach = 2.5 + ENEMIES[foe.kind].radius;
    if (d > reach) {
      const ahead = yawTo(p.x, p.z, foe.x, foe.z);
      const raised = this.above() > 3;
      // An enemy on the next rock is reached by climbing, not by walking off this one.
      if (raised && w.region.id === 'valley' && !w.boss && w.floor(p.x + Math.sin(ahead) * 2, p.z + Math.cos(ahead) * 2, p.y) < p.y - 2) return this.climb(i);
      this.travel(i, foe.x, foe.z, d > 5);
    } else {
      this.steer(i, foe.x, foe.z, false);
      i.mx *= 0.2;
      i.mz *= 0.2;
      i.attack = foe.state !== 'windup' || foe.t < foe.windup * 0.5 || !danger;
    }
    return i;
  }

  protected visit(i: Input, x: number, z: number, near: number): Input {
    this.task = 'visit';
    const p = this.w.player;
    if (dist2(p.x, p.z, x, z) < near) i.interact = true;
    else this.travel(i, x, z, true);
    return i;
  }

  private goShrine(i: Input, id: number): Input {
    const s = SHRINES[id];
    this.task = `to ${s.name}`;
    if (id === 1 && (this.w.player.y < s.level - 0.3 || this.stepAt < STAIRS.length - 1)) return this.climb(i);
    return this.visit(i, s.x, s.z, 3.8);
  }

  /** Leaps from step to step. */
  private climb(i: Input): Input {
    this.task = 'climb';
    const p = this.w.player;
    if (p.grounded) this.stepAt = STAIRS.findLastIndex((m) => p.y > m.top - 0.4);
    const at = this.stepAt;
    const next = STAIRS[Math.min(at + 1, STAIRS.length - 1)];
    const d = dist2(p.x, p.z, next.x, next.z);
    if (at < 0 && d > next.r + 7) {
      this.travel(i, STAIRS[0].x + 6, STAIRS[0].z + 14, true);
      if (dist2(p.x, p.z, STAIRS[0].x + 6, STAIRS[0].z + 14) > 4) return i;
    }
    this.steer(i, next.x, next.z, true);
    i.jumpHeld = true;
    const edge = at >= 0 && this.w.floor(p.x + i.mx * 0.9, p.z + i.mz * 0.9, p.y) < p.y - 1.5;
    if (p.grounded && (d < next.r + 5 || edge)) i.jump = true;
    if (!p.grounded && p.vy < 1.5 && p.jumps === 1) i.jump = true;
    return i;
  }

  private flyTo(i: Input, x: number, y: number, z: number): Input {
    this.task = 'fly';
    const p = this.w.player;
    if (p.state !== 'fly') {
      if (p.y > y - 1 && dist2(p.x, p.z, x, z) < 12) this.steer(i, x, z, false);
      else i.fly = true;
      return i;
    }
    const d = dist2(p.x, p.z, x, z);
    if (d > 4 && p.y > y + 5) this.steer(i, x, z, d > 30);
    if (p.y < y + 8 && d > 4) {
      i.jumpHeld = true;
      if (p.y < y + 3) i.mx = i.mz = 0;
    }
    if (d <= 6) i.guard = true;
    return i;
  }

  private gather(i: Input): Input {
    const { w } = this;
    const p = w.player;
    let best: { x: number; z: number; id: number } | null = null;
    let bestD = Infinity;
    const consider = (x: number, z: number, id: number, bias: number) => {
      if ((this.skipped.get(id) ?? -99) > w.time - 60 || this.isWater(x, z)) return;
      const d = dist2(p.x, p.z, x, z) + bias;
      if (d < bestD) {
        bestD = d;
        best = { x, z, id };
      }
    };
    for (const e of w.enemies) if (e.state !== 'dead' && e.state !== 'yield' && Math.abs(e.y - w.terrain.height(e.x, e.z)) < 3) consider(e.x, e.z, e.id, e.kind === 'guardian' && p.realm === 0 ? 80 : 0);
    for (const l of LOTUSES) if (!w.takenLotuses.has(l.id) && l.y === undefined) consider(l.x, l.z, -1 - l.id, -10);
    if (p.herbs < 6) for (const h of HERBS) if (!w.takenHerbs.has(h.id)) consider(h.x, h.z, -100 - h.id, 0);
    if (!best) {
      // Everything nearby is gone, so rest to bring it back.
      this.skipped.clear();
      return this.goShrine(i, p.realm === 0 ? 0 : p.realm === 1 ? 0 : p.y > 40 ? 1 : 0);
    }
    const goal: { x: number; z: number; id: number } = best;
    this.task = `gather ${goal.id}`;
    if (goal.id !== this.wanted) {
      this.wanted = goal.id;
      this.wantedSince = w.time;
    } else if (w.time - this.wantedSince > 30) {
      this.skipped.set(goal.id, w.time);
      this.wanted = 0;
    }
    if (!this.travel(i, goal.x, goal.z, true)) this.skipped.set(goal.id, w.time);
    return i;
  }

  /** Walks there along a searched path. False when there is no way. */
  protected travel(i: Input, x: number, z: number, sprint: boolean): boolean {
    const p = this.w.player;
    if ((this.above() > 3 && p.grounded) || this.w.region.id === 'farbank') {
      this.steer(i, x, z, true);
      return true;
    }
    const goal = `${Math.round(x / 3)},${Math.round(z / 3)},${p.realm}`;
    if (goal !== this.pathGoal || this.stuck > 60) {
      if (this.stuck > 60) {
        i.jump = true;
        this.aside = this.w.time + 0.5;
      }
      this.stuck = 0;
      this.pathGoal = goal;
      const found = dist2(p.x, p.z, x, z) < 7 ? [[x, z] as [number, number]] : this.search(p.x, p.z, x, z);
      if (!found) {
        // Boxed in between rocks: wander until a way opens.
        const yaw = Math.floor(this.w.time / 2.5) * 2.4;
        this.steer(i, p.x + Math.sin(yaw), p.z + Math.cos(yaw), true);
        this.pathGoal = '';
        return false;
      }
      this.path = found;
    }
    while (this.path.length > 1 && dist2(p.x, p.z, this.path[0][0], this.path[0][1]) < 2.6) this.path.shift();
    const [tx, tz] = this.path[0] ?? [x, z];
    this.steer(i, tx, tz, sprint);
    // Round the tree that stands in the way.
    if (this.w.time < this.aside) [i.mx, i.mz] = [-i.mz, i.mx];
    if (dist2(p.x, p.z, this.lastX, this.lastZ) < 0.02 && p.state === 'move') this.stuck++;
    else this.stuck = Math.max(0, this.stuck - 1);
    this.lastX = p.x;
    this.lastZ = p.z;
    return true;
  }

  private buildWalls() {
    const { w } = this;
    const wall = new Uint8Array(SPAN * SPAN);
    for (let j = 0; j < SPAN; j++) {
      for (let k = 0; k < SPAN; k++) {
        const x = (k + 0.5) * STEP - HALF;
        const z = (j + 0.5) * STEP - HALF;
        const h = w.terrain.height(x, z);
        const [sx, sz] = w.terrain.slope(x, z);
        const solid = w.land.solids.some((s) => s.bottom < h + 2 && dist2(x, z, s.x, s.z) < s.reach + 1.6);
        wall[j * SPAN + k] = solid || Math.hypot(sx, sz) > 1 ? 1 : h < 0 ? 2 : 0;
      }
    }
    return wall;
  }

  private search(ax: number, az: number, bx: number, bz: number): [number, number][] | null {
    const wall = (this.wall ??= this.buildWalls());
    const swim = this.w.player.realm >= 2;
    const cell = (x: number, z: number) => Math.floor((z + HALF) / STEP) * SPAN + Math.floor((x + HALF) / STEP);
    const start = cell(ax, az);
    const end = cell(bx, bz);
    const from = new Int32Array(SPAN * SPAN).fill(-1);
    from[start] = start;
    const queue = [start];
    for (let q = 0; q < queue.length; q++) {
      const c = queue[q];
      if (c === end) break;
      const cx = c % SPAN;
      for (const step of [1, -1, SPAN, -SPAN, SPAN + 1, SPAN - 1, -SPAN + 1, -SPAN - 1]) {
        const n = c + step;
        const nx = n % SPAN;
        if (n < 0 || n >= from.length || Math.abs(nx - cx) > 1 || from[n] >= 0) continue;
        if (n !== end && (wall[n] === 1 || (wall[n] === 2 && !swim))) continue;
        from[n] = c;
        queue.push(n);
      }
    }
    if (from[end] < 0) return null;
    const out: [number, number][] = [[bx, bz]];
    for (let c = from[end]; c !== start && c !== from[c]; c = from[c]) out.unshift([((c % SPAN) + 0.5) * STEP - HALF, (Math.floor(c / SPAN) + 0.5) * STEP - HALF]);
    return out;
  }
}

