import { angleDelta, damp, dampAngle, dist2, yawTo } from './math';
import { PEAK } from './level';
import { ENEMIES, GRAVITY, TIER, type Attack } from './tuning';
import type { Enemy } from './types';
import { WATER, type World } from './world';

/** Only this many may wind up a close attack at once, so groups stay fair. */
const MAX_ATTACKERS = 2;

function choose(w: World, e: Enemy, d: number): Attack | null {
  const options = ENEMIES[e.kind].attacks.filter((a) => d >= a.min && d <= a.max && !(a.name === 'cross' && (w.boss?.phase ?? 0) < 1));
  let roll = w.rng() * options.reduce((n, a) => n + a.weight, 0);
  for (const a of options) if ((roll -= a.weight) <= 0) return a;
  return null;
}

function begin(w: World, e: Enemy, a: Attack) {
  const p = w.player;
  const hurry = e.kind === 'abbot' ? [1, 0.88, 0.76][w.boss?.phase ?? 0] : 1;
  e.state = 'windup';
  e.t = 0;
  e.attack = a;
  e.windup = a.windup * hurry;
  e.yaw = yawTo(e.x, e.z, p.x, p.z);
  w.emit({ type: 'windup', enemy: e.id, name: a.name });
  const strike = (x: number, z: number, over: Partial<Parameters<World['addStrike']>[0]> = {}) =>
    w.addStrike({
      shape: a.shape, x, y: e.y, z, yaw: e.yaw, size: a.size, spread: a.spread, warn: e.windup, damage: a.damage * (1 + e.tier * TIER.damage),
      heavy: !!a.heavy, owner: e.id, kind: e.kind === 'abbot' ? 'brush' : 'blade', ...over,
    });
  if (a.name === 'rain') {
    const n = 7 + (w.boss?.phase ?? 0) * 3;
    for (let i = 0; i < n; i++) {
      const r = i === 0 ? 0 : 3 + w.rng() * 9;
      const turn = w.rng() * 6.283;
      strike(p.x + Math.sin(turn) * r, p.z + Math.cos(turn) * r, { size: 2.6, warn: e.windup + 0.15 + i * 0.09 });
    }
  } else if (a.name === 'cross') {
    const turn = w.rng() * 3.14;
    const n = 2 + (w.boss?.phase ?? 0);
    for (let i = 0; i < n; i++) {
      const yaw = turn + (i / n) * Math.PI;
      strike(p.x - Math.sin(yaw) * 26, p.z - Math.cos(yaw) * 26, { yaw, size: 52, spread: 2.2, warn: e.windup + i * 0.22 });
    }
  } else if (!a.shot) strike(e.x, e.z);
}

/** A strike still being aimed turns with its owner. */
function follow(w: World, e: Enemy) {
  for (const s of w.strikes) {
    if (s.owner !== e.id || s.kind === 'brush' && (e.attack?.name === 'rain' || e.attack?.name === 'cross')) continue;
    s.x = e.x;
    s.y = e.y;
    s.z = e.z;
    s.yaw = e.yaw;
  }
}

function walk(w: World, e: Enemy, dt: number) {
  const def = ENEMIES[e.kind];
  const nx = e.x + e.vx * dt;
  const nz = e.z + e.vz * dt;
  const fits = (x: number, z: number) => {
    if (w.blocked(x, z, e.y, def.height)) return false;
    const ground = w.floor(x, z, e.y);
    if (e.kind === 'wraith') return ground < 1.5;
    if (e.kind === 'abbot' || e.kind === 'shade') return dist2(x, z, PEAK.x, PEAK.z) < PEAK.r - 1.5;
    // Never walk into deep water or off a ledge.
    return ground > 0 && ground > e.y - 1.6;
  };
  if (fits(nx, nz)) {
    e.x = nx;
    e.z = nz;
  } else if (fits(nx, e.z)) e.x = nx;
  else if (fits(e.x, nz)) e.z = nz;
  for (const o of w.enemies) {
    if (o === e || o.state === 'dead') continue;
    const min = def.radius + ENEMIES[o.kind].radius + 0.25;
    const d = dist2(e.x, e.z, o.x, o.z);
    if (d < min && d > 0.01) {
      const x = e.x + ((e.x - o.x) / d) * (min - d) * 0.3;
      const z = e.z + ((e.z - o.z) / d) * (min - d) * 0.3;
      if (fits(x, z)) {
        e.x = x;
        e.z = z;
      }
    }
  }
  const ground = Math.max(e.kind === 'wraith' ? WATER : -99, w.floor(e.x, e.z, e.y));
  e.vy -= GRAVITY * dt;
  e.y += e.vy * dt;
  if (e.y <= ground + 0.4) {
    e.y = ground;
    e.vy = 0;
  }
}

export function stepEnemy(w: World, e: Enemy, dt: number) {
  const def = ENEMIES[e.kind];
  const p = w.player;
  const d = dist2(e.x, e.z, p.x, p.z);
  const reachable = Math.abs(p.y - e.y) < (e.kind === 'archer' || e.kind === 'wraith' ? 9 : 4.5) && p.state !== 'fly' && p.state !== 'dead';
  e.t += dt;
  e.poise = Math.max(0, e.poise - dt * def.poise * 0.09);
  let wantX = 0;
  let wantZ = 0;
  let grip = 8;

  switch (e.state) {
    case 'idle': {
      const home = dist2(e.x, e.z, e.homeX, e.homeZ);
      if (home > 1.5) {
        const yaw = yawTo(e.x, e.z, e.homeX, e.homeZ);
        e.yaw = dampAngle(e.yaw, yaw, 4, dt);
        wantX = Math.sin(yaw) * def.speed * 0.45;
        wantZ = Math.cos(yaw) * def.speed * 0.45;
      }
      if (reachable && (e.alert || d < def.sight * (p.sprinting ? 1 : 0.75))) {
        e.state = 'chase';
        e.t = 0;
        e.alert = true;
        e.rest = Math.max(e.rest, 0.5);
        w.emit({ type: 'alert', enemy: e.id });
        // Friends nearby hear the shout.
        for (const o of w.enemies) if (!o.alert && o.state === 'idle' && dist2(o.x, o.z, e.x, e.z) < 11) o.alert = true;
      }
      break;
    }
    case 'chase': {
      const far = dist2(e.x, e.z, e.homeX, e.homeZ) > 42 || d > def.sight * 2.2;
      if (e.kind !== 'abbot' && e.kind !== 'shade' && (far || !reachable)) {
        e.rest += dt;
        if (far || e.rest > 4) {
          e.state = 'idle';
          e.alert = false;
          e.rest = 1;
          if (far) e.hp = e.maxHp;
        }
        break;
      }
      const yaw = yawTo(e.x, e.z, p.x, p.z);
      e.yaw = dampAngle(e.yaw, yaw, 7, dt);
      e.rest -= dt;
      if (d > def.keep + 1.2) {
        const eager = e.rest > 0.5 && d < def.keep + 4 ? 0.5 : 1;
        wantX = Math.sin(yaw) * def.speed * eager;
        wantZ = Math.cos(yaw) * def.speed * eager;
      } else {
        const back = d < def.keep * 0.75 ? -0.7 : 0;
        wantX = (Math.sin(yaw) * back + Math.cos(yaw) * e.strafe * 0.45) * def.speed;
        wantZ = (Math.cos(yaw) * back - Math.sin(yaw) * e.strafe * 0.45) * def.speed;
        if (w.rng() < dt * 0.35) e.strafe *= -1;
      }
      if (e.rest <= 0 && reachable) {
        const busy = w.enemies.filter((o) => o !== e && o.state === 'windup' && !o.attack?.shot).length;
        const a = choose(w, e, d);
        if (a && (a.shot || busy < MAX_ATTACKERS)) begin(w, e, a);
      }
      break;
    }
    case 'windup': {
      const a = e.attack!;
      const k = e.t / e.windup;
      if (k < 0.65) {
        e.yaw += angleDelta(e.yaw, yawTo(e.x, e.z, p.x, p.z)) * Math.min(1, dt * 7);
        follow(w, e);
      }
      if (e.t >= e.windup) {
        if (a.shot) {
          const y = e.y + 1.3;
          const time = Math.max(0.1, d / a.shot);
          w.addShot({
            kind: e.kind === 'wraith' ? 'orb' : 'arrow', x: e.x + Math.sin(e.yaw) * 0.7, y, z: e.z + Math.cos(e.yaw) * 0.7,
            vx: Math.sin(e.yaw) * a.shot, vy: (p.y + 1 - y) / time, vz: Math.cos(e.yaw) * a.shot,
            friendly: false, damage: a.damage * (1 + e.tier * TIER.damage), poise: 20, radius: e.kind === 'wraith' ? 0.45 : 0.2, life: 1.6,
          });
        }
        if (a.dash) e.dash = (a.size * 0.75) / a.dash;
        e.state = 'recover';
        e.t = 0;
      }
      break;
    }
    case 'recover': {
      const a = e.attack!;
      if (e.dash > 0) {
        e.dash -= dt;
        wantX = Math.sin(e.yaw) * a.dash!;
        wantZ = Math.cos(e.yaw) * a.dash!;
        grip = 60;
      }
      if (e.t >= a.recover) {
        const hurry = e.kind === 'abbot' ? 1 - (w.boss?.phase ?? 0) * 0.25 : 1;
        e.state = 'chase';
        e.t = 0;
        e.attack = null;
        e.rest = (def.rest[0] + w.rng() * (def.rest[1] - def.rest[0])) * hurry;
      }
      break;
    }
    case 'stagger':
      if (e.t > (e.kind === 'abbot' ? 2.6 : e.kind === 'guardian' ? 1.8 : 0.9)) {
        e.state = 'chase';
        e.t = 0;
        e.rest = 0.5;
      }
      break;
    case 'dead':
      return;
  }
  e.vx = damp(e.vx, wantX, grip, dt);
  e.vz = damp(e.vz, wantZ, grip, dt);
  walk(w, e, dt);
}
