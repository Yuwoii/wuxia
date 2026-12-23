import { GEAR, swing, swordOf, wears } from './gear';
import { VAULT, vault, watchLeap } from './vault';
import { catchStem, stepStem, toStem } from './bamboo';
import { angleDelta, clamp, damp, dampAngle, dist2, lerp, yawTo } from './math';
import {
  AIR, COMBO, DODGE, ECHO, ENEMIES, FLIGHT, FLOAT, GRAVITY, GUARD, HEAL, INTENT, JUMP, LINE, MANUAL, PAINT, PLAYER_RADIUS, PLUNGE, REEL, RIDE, SWIFT, TECHNIQUES, TICK, TRIBULATION,
} from './tuning';
import { castShadow, startArt, startRise, stepArt, UNTOUCHED } from './arts';
import { startWall, stepWall } from './wall';
import { loseBout } from './bouts';
import { loseDuel } from './duels';
import type { Lamp } from './level';
import type { Enemy, Input, Player, PlayerState } from './types';
import { WAY } from './ways';
import { WATER, type World } from './world';

const STEEP = 1.25;
/** How far above the feet a hand can reach a ledge. */
const LEDGE = 1;

export function bufferInput(p: Player, input: Input) {
  if (input.jump) p.wantJump = JUMP.buffer;
  if (input.attack) p.wantAttack = 0.22;
  if (input.dodge) p.wantDodge = 0.18;
}

export function enter(p: Player, state: PlayerState) {
  p.state = state;
  p.t = 0;
  p.done = false;
}

/** The enemy a cut would naturally go for. */
export function aimTarget(w: World, range: number, yaw: number): Enemy | null {
  const p = w.player;
  let best: Enemy | null = null;
  let bestScore = Infinity;
  for (const e of w.enemies) {
    if (e.state === 'dead') continue;
    const d = dist2(p.x, p.z, e.x, e.z) - ENEMIES[e.kind].radius;
    // The hand does not look for those who have given up.
    if (e.state === 'yield' || d > range || Math.abs(e.y - p.y) > 4) continue;
    const score = d + Math.abs(angleDelta(yaw, yawTo(p.x, p.z, e.x, e.z))) * 2.2;
    if (score < bestScore) {
      best = e;
      bestScore = score;
    }
  }
  return best;
}

/** 掃葉譜: the blow that was turned aside goes on, and sweeps away everyone behind the one who struck. */
function sweepLeaves(w: World, by: Enemy) {
  const p = w.player;
  const yaw = yawTo(p.x, p.z, by.x, by.z);
  w.emit({ type: 'leaves', x: by.x, z: by.z, yaw });
  for (const e of [...w.enemies]) {
    const d = dist2(by.x, by.z, e.x, e.z);
    if (e === by || e.state === 'dead' || d > MANUAL.leaves.reach || Math.abs(e.y - by.y) > 3 || Math.abs(angleDelta(yaw, yawTo(p.x, p.z, e.x, e.z))) > 1.1) continue;
    w.hitEnemy(e, MANUAL.leaves.damage, MANUAL.leaves.poise, true);
    e.vx += Math.sin(yaw) * MANUAL.leaves.push;
    e.vz += Math.cos(yaw) * MANUAL.leaves.push;
  }
}

/** 引潮: the third stroke pulls everyone in front towards the blade. */
function drawTide(w: World) {
  const p = w.player;
  const { reach, pull, heavy } = WAY.tide;
  for (const e of w.enemies) {
    const d = dist2(p.x, p.z, e.x, e.z);
    if (e.state === 'dead' || e.state === 'yield' || d < 2 || d > reach || Math.abs(e.y - p.y) > 3 || Math.abs(angleDelta(p.yaw, yawTo(p.x, p.z, e.x, e.z))) > 1.2) continue;
    const speed = Math.min(d * 3, REEL[e.kind] ? heavy : pull);
    e.vx = ((p.x - e.x) / d) * speed;
    e.vz = ((p.z - e.z) / d) * speed;
    if (e.state === 'idle') e.alert = true;
  }
}

export type HitResult = 'missed' | 'deflected' | 'blocked' | 'hurt';

export function damagePlayer(w: World, damage: number, fromX: number, fromZ: number, heavy: boolean, by?: Enemy, lightning = false): HitResult {
  const p = w.player;
  if (p.state === 'dodge' && p.t < DODGE.safe && !lightning) castShadow(w, by);
  if (p.state === 'dead' || p.safeTime > 0 || (p.state === 'dodge' && p.t < DODGE.safe) || UNTOUCHED.includes(p.state)) return 'missed';
  if (!lightning) damage *= w.bonus.hurt;
  const facing = lightning || Math.abs(angleDelta(p.yaw, yawTo(p.x, p.z, fromX, fromZ))) < 1.5;
  const mountain = heavy && !lightning && w.follows('mountain');
  if (p.state === 'guard' && facing) {
    if (p.guardAge < Math.min(GUARD.most, GUARD.deflect + w.bonus.deflect) - (w.follows('walk') ? WAY.walk.window : 0) + p.ease) {
      p.guardRest = GUARD.rest;
      if (w.follows('blade')) p.quick = WAY.blade;
      p.qi = Math.min(w.realm.qi, p.qi + 12);
      p.safeTime = 0.12;
      p.weave = 0;
      p.carry = GUARD.carry;
      w.gainIntent(INTENT.deflect);
      w.freeze = 0.09;
      w.emit({ type: 'deflect', x: p.x + Math.sin(p.yaw) * 0.8, y: p.y + 1.3, z: p.z + Math.cos(p.yaw) * 0.8, enemy: by?.id, sky: lightning });
      if (lightning) w.gainInsight(2);
      if (lightning && w.tribulation?.gate) w.tribulation.t += TRIBULATION.deflected;
      if (by && by.state !== 'dead') {
        w.shake(by, 55);
        const floored = mountain && p.mountainWait <= 0;
        if (floored) p.mountainWait = WAY.mountain.wait;
        if (floored || by.poise >= ENEMIES[by.kind].poise) w.stagger(by);
        if (w.bonus.riposte) w.hitEnemy(by, w.bonus.riposte, 0, false);
        if (w.manuals.has('kuzhu')) sweepLeaves(w, by);
      }
      return 'deflected';
    }
    if (!heavy || mountain) {
      const cost = damage * GUARD.qiPerDamage * (mountain ? WAY.mountain.cost : 1);
      // The undyed robe pays as far as there is intent.
      const paid = wears(p, 'undyed') ? Math.min(p.intent, cost * GEAR.intent) : 0;
      const rest = cost - paid / GEAR.intent;
      if (p.qi >= rest) {
        p.intent -= paid;
        p.qi -= rest;
        p.hp -= damage * (mountain ? WAY.mountain.leak : GUARD.leak);
        w.emit({ type: 'block' });
        const away = yawTo(fromX, fromZ, p.x, p.z);
        p.vx += Math.sin(away) * 4;
        p.vz += Math.cos(away) * 4;
        if (p.hp > 0) return 'blocked';
      }
    }
  }
  if ((w.duel && w.duel.won >= 0) || (w.bout && w.bout.over >= 0)) return 'missed';
  damage = w.fate.wound(damage, lightning);
  p.hp -= damage;
  w.emit({ type: 'hurt', damage, sky: lightning });
  if (w.duel && p.hp <= 0) loseDuel(w);
  if (w.bout && p.hp <= 0) loseBout(w, p);
  w.freeze = Math.max(w.freeze, 0.05);
  if (p.hp <= 0 && w.bonus.cling && !p.clung) {
    p.clung = true;
    p.hp = 1;
  }
  if (p.hp <= 0) {
    p.hp = 0;
    enter(p, 'dead');
    p.vx = p.vz = 0;
    w.emit({ type: 'died' });
    return 'hurt';
  }
  if (p.state === 'heal' && wears(p, 'jacket')) {
    p.safeTime = 0.55;
    return 'hurt';
  }
  const away = yawTo(fromX, fromZ, p.x, p.z);
  p.vx = Math.sin(away) * (heavy ? 9 : 5);
  p.vz = Math.cos(away) * (heavy ? 9 : 5);
  p.safeTime = 0.55;
  if (p.state !== 'plunge') enter(p, 'hurt');
  return 'hurt';
}

/** Hits everyone in front, and says whom. */
export function cut(w: World, range: number, arc: number, damage: number, poise: number, heavy: boolean) {
  const p = w.player;
  const struck: Enemy[] = [];
  range *= swordOf(p)?.range ?? 1;
  damage *= swing(p);
  for (const e of [...w.enemies]) {
    if (e.state === 'dead') continue;
    const def = ENEMIES[e.kind];
    const d = dist2(p.x, p.z, e.x, e.z);
    if (d > range + def.radius || e.y > p.y + 2.6 || e.y + def.height < p.y - 0.8) continue;
    if (d > 0.9 && Math.abs(angleDelta(p.yaw, yawTo(p.x, p.z, e.x, e.z))) > arc / 2) continue;
    w.hitEnemy(e, damage * w.bonus.blade, poise, heavy);
    p.qi = Math.min(w.realm.qi, p.qi + 4 * w.bonus.sip);
    struck.push(e);
  }
  w.fate.landed(struck);
  return struck;
}

function castTechnique(w: World) {
  const p = w.player;
  const tech = TECHNIQUES[p.technique - 1];
  const art = w.bonus.art * w.fate.loaded;
  if (p.technique === 1) {
    const broad = w.follows('broad');
    for (const off of w.bonus.crescents > 1 ? [-0.3, 0, 0.3] : [0]) w.addShot({
      ...(off ? {} : { way: 'out' as const }),
      kind: 'crescent', x: p.x + Math.sin(p.yaw), y: p.y + 1.1, z: p.z + Math.cos(p.yaw),
      vx: Math.sin(p.yaw + off) * (broad && !off ? WAY.broad.speed : 27), vy: 0, vz: Math.cos(p.yaw + off) * (broad && !off ? WAY.broad.speed : 27), friendly: true, damage: tech.damage * art * (off ? 0.25 : 1), poise: tech.poise * (off ? 0.25 : 1), radius: broad && !off ? WAY.broad.radius : 1.3, life: broad && !off ? WAY.broad.life : 0.75,
    });
  } else if (p.technique === 2) {
    w.emit({ type: 'ripple', x: p.x, y: p.y, z: p.z });
    for (const e of [...w.enemies]) {
      const d = dist2(p.x, p.z, e.x, e.z);
      if (e.state === 'dead' || d > 7.5 || Math.abs(e.y - p.y) > 4) continue;
      w.hitEnemy(e, tech.damage * art, tech.poise, true);
      const push = REEL[e.kind] ? 3 : 11;
      e.vx += ((e.x - p.x) / (d || 1)) * push;
      e.vz += ((e.z - p.z) / (d || 1)) * push;
    }
  } else {
    const targets = w.enemies.filter((e) => e.state !== 'dead' && dist2(p.x, p.z, e.x, e.z) < 20 && Math.abs(e.y - p.y) < 12);
    for (let i = 0; i < 8; i++) {
      const e = targets[i % Math.max(1, targets.length)];
      const a = w.rng() * 6.283;
      const spread = 0.3 + w.rng() * 0.8;
      const x = (e ? e.x : p.x + Math.sin(p.yaw) * 7) + Math.sin(a) * spread;
      const z = (e ? e.z : p.z + Math.cos(p.yaw) * 7) + Math.cos(a) * spread;
      const y = (e ? e.y : p.y) + 13 + i * 2.6;
      w.addShot({ kind: 'sword', x, y, z, vx: 0, vy: -34, vz: 0, friendly: true, damage: tech.damage * art, poise: tech.poise, radius: 0.9, life: 2.5 });
    }
  }
}

/** Moves the body and resolves walls and ground. */
function move(w: World, dt: number) {
  const p = w.player;
  const tryMove = (nx: number, nz: number) => {
    if (w.blocked(nx, nz, p.y, 1.7)) return false;
    if (p.y < w.terrain.height(nx, nz) + 0.4) {
      // Too steep to walk up, though walking down is fine.
      const [sx, sz] = w.terrain.slope(nx, nz);
      const steep = Math.hypot(sx, sz);
      if (steep > STEEP && (nx - p.x) * sx + (nz - p.z) * sz > 0) return false;
    }
    p.x = nx;
    p.z = nz;
    return true;
  };
  const dx = p.vx * dt;
  const dz = p.vz * dt;
  if (!tryMove(p.x + dx, p.z + dz)) {
    if (!p.grounded && p.state === 'move') {
      // Catch a ledge that is nearly within reach and pull up over it.
      const speed = Math.hypot(p.vx, p.vz) || 1;
      const ahead = w.floor(p.x + (p.vx / speed) * 0.7, p.z + (p.vz / speed) * 0.7, p.y + LEDGE);
      const rise = ahead - p.y;
      if (rise > 0.3 && rise < LEDGE + 0.6 && p.vy < 6) p.vy = Math.max(p.vy, Math.sqrt(2 * GRAVITY * (rise + 0.25)));
    }
    if (tryMove(p.x + dx, p.z)) p.vz *= 0.5;
    else if (tryMove(p.x, p.z + dz)) p.vx *= 0.5;
    else p.vx = p.vz = 0;
  }
  for (const e of w.enemies) {
    if (e.state === 'dead' || p.state === 'dodge') continue;
    const min = ENEMIES[e.kind].radius + PLAYER_RADIUS;
    const d = dist2(p.x, p.z, e.x, e.z);
    if (d < min && d > 0.01 && Math.abs(e.y - p.y) < 2) {
      const nx = p.x + ((p.x - e.x) / d) * (min - d);
      const nz = p.z + ((p.z - e.z) / d) * (min - d);
      if (!w.blocked(nx, nz, p.y, 1.7)) {
        p.x = nx;
        p.z = nz;
      }
    }
  }
  if (p.state !== 'fly') w.grove.push(p, 0.3);
  p.y += p.vy * dt;
  if (p.vy > 0 && w.blocked(p.x, p.z, p.y, 1.7)) {
    p.y -= p.vy * dt;
    p.vy = 0;
  }
}

const noSky = (w: World) => (w.windy ? 'The wind up here tears the sword from under you.' : 'Here the sky is bare paper. Your sword finds nothing to hold.');
/** Can the sword be ridden over the ground here? */
const canRide = (w: World) => w.player.realm >= RIDE.realm && !w.boss && !w.tribulation;
const canFly = (w: World) => w.player.realm >= 3 && !w.boss && !w.tribulation && w.hasSky(w.player.x, w.player.z);

export function stepPlayer(w: World, input: Input, dt: number) {
  const p = w.player;
  p.t += dt;
  p.wantJump -= dt;
  p.wantAttack -= dt;
  p.stay -= dt;
  if (p.stay > 0) p.wantAttack = 0;
  p.wantDodge -= dt;
  p.coyote -= dt;
  p.dodgeWait -= dt;
  p.echoWait -= dt;
  p.paintWait -= dt;
  p.safeTime -= dt;
  p.guardAge += dt;
  if (p.state !== 'guard') p.guardRest += dt;
  p.chainFor -= dt;
  p.quick -= dt;
  p.mountainWait -= dt;
  p.weave -= dt;
  p.carry -= dt;
  const raise = input.guard && !p.guarding;
  p.guarding = input.guard;
  p.ease = input.ease ? GUARD.ease : 0;
  p.flash -= dt;
  p.shadowWait -= dt;
  p.finishWait -= dt;
  p.held = input.attackHeld ? p.held + dt : 0;
  if (p.grounded) {
    p.air = p.walls = p.heads = p.glide = 0;
    p.flung = false;
    p.stem = p.bough = -1;
    w.trodden.clear();
    p.ground = p.y;
  }
  p.qi = Math.min(w.realm.qi, p.qi + dt * (w.rule === 'breath' ? 0 : 1.6) * w.bonus.breath);

  const wish = Math.min(1, Math.hypot(input.mx, input.mz));
  const wishYaw = wish > 0.05 ? Math.atan2(input.mx, input.mz) : p.yaw;
  const free = p.state === 'move' || p.state === 'guard' || p.state === 'fly' || p.state === 'land';

  if (p.state === 'echo') {
    stepEcho(w);
    return;
  }
  const canCancel = p.state === 'attack' && p.done;
  if (input.echo && p.realm >= ECHO.realm && p.echoWait <= 0 && (free || canCancel)) {
    const to = w.echoTarget(input.yaw, input.pitch);
    if (to) {
      startEcho(w, to);
      return;
    }
    w.emit({ type: 'notice', text: 'No lamp in sight that way.' });
  }

  if (p.state === 'fly' || p.state === 'ride') p.ground = p.y - 3.7;
  if (p.state === 'fly') {
    if (!canFly(w) || input.fly) {
      if (!input.fly && !w.hasSky(p.x, p.z)) {
        // The sword stops dead at the edge of the paint, so speed cannot carry anyone past it.
        p.vx *= 0.3;
        p.vz *= 0.3;
        w.emit({ type: 'notice', text: noSky(w) });
      }
      enter(p, 'move');
      p.jumps = 1;
      w.emit({ type: 'fly', on: false });
    } else {
      stepFlight(w, input, wish, dt);
      return;
    }
  }

  // Whoever has missed the leap is not left at the bottom, a long climb away.
  if (p.over && p.state !== 'sink') {
    if (p.y < p.leapY - VAULT.lost) {
      p.over = false;
      p.leapFor = p.vault = 0;
      enter(p, 'sink');
      return;
    }
    if (p.grounded && p.state !== 'ride') p.over = false;
  }
  if (p.state === 'ride') {
    if (stepRide(w, input, wish, dt)) return;
    enter(p, 'move');
    w.emit({ type: 'ride', on: false });
  }

  if (p.state === 'wall' && stepWall(w, input, dt)) return;
  if (p.state === 'stem') {
    stepStem(w, p, input, dt);
    return;
  }
  if (catchStem(w, p, input)) return;
  if (stepArt(w)) return;
  if (startArt(w, input, free || canCancel, wishYaw)) return;
  if (p.state === 'attack' && startRise(w)) return;

  // Starting something new, most urgent first. A dodge also cancels a cut that has landed.
  if (p.wantDodge > 0 && p.dodgeWait <= 0 && (free || canCancel || p.state === 'meditate' || (p.state === 'cast' && p.done && wears(p, 'sleeves')))) {
    p.wantDodge = 0;
    p.fromX = p.x;
    p.fromZ = p.z;
    p.yaw = wishYaw;
    if (p.state === 'attack' && w.follows('chain')) {
      p.chain = (p.combo + 1) % COMBO.length;
      p.chainFor = DODGE.time + WAY.chain;
    }
    enter(p, 'dodge');
    p.vy = Math.max(p.vy, 0);
    w.emit({ type: 'dodge' });
  } else if (input.fly && (free || canCancel) && canFly(w)) {
    enter(p, 'fly');
    p.vy = 7;
    p.grounded = false;
    w.emit({ type: 'fly', on: true });
    return;
  } else if (input.fly && (free || canCancel) && canRide(w)) {
    enter(p, 'ride');
    w.rammed.clear();
    w.emit({ type: 'ride', on: true });
    return;
  } else if (input.fly && p.realm >= 3 && !w.hasSky(p.x, p.z)) {
    w.emit({ type: 'notice', text: noSky(w) });
  } else if (p.wantJump > 0 && (free || canCancel || p.state === 'meditate') && (p.coyote > 0 || (p.realm >= 1 && p.jumps < 2))) {
    const second = p.coyote <= 0;
    p.vy = second ? JUMP.second : p.realm >= 1 ? JUMP.leap : JUMP.mortal;
    p.jumps = second ? 2 : 1;
    p.wantJump = 0;
    p.coyote = 0;
    p.grounded = p.onWater = false;
    if (wish > 0.05) p.yaw = wishYaw;
    enter(p, 'move');
    w.emit({ type: 'jump', second });
  } else if (p.wantAttack > 0 && free && p.weave <= 0) {
    p.wantAttack = 0;
    if (!p.grounded && p.y - w.floor(p.x, p.z, p.y) > 1.6) {
      enter(p, 'plunge');
      p.vy = -PLUNGE.speed;
      w.emit({ type: 'plunge' });
    } else {
      const next = p.carry > 0 ? p.next : 0;
      const from = p.quick > 0 ? Math.max(2, next) : p.carry <= 0 && p.swift >= SWIFT.ready ? SWIFT.form : p.carry <= 0 && p.chainFor > 0 ? p.chain : next;
      p.quick = p.chainFor = 0;
      startCut(w, wishYaw, from);
    }
  } else if (input.technique > 0 && (free || canCancel)) {
    if (input.technique <= p.realm) {
      const cost = w.techniqueCost(input.technique);
      if (p.qi >= cost) {
        p.qi -= cost;
        p.technique = input.technique;
        const target = aimTarget(w, 20, wishYaw);
        p.yaw = target ? yawTo(p.x, p.z, target.x, target.z) : wishYaw;
        enter(p, 'cast');
        w.emit({ type: 'cast', technique: p.technique });
      } else w.emit({ type: 'noQi' });
    }
  } else if (input.paint && p.realm >= PAINT.realm && (free || canCancel) && p.paintWait <= 0 && !w.boss && !w.tribulation) {
    const line = w.sketchTarget(input.yaw);
    if (line || w.windy) {
      if (!line) w.emit({ type: 'notice', text: p.realm >= LINE.realm ? 'No sketched line begins here.' : 'The ink freezes on your brush. It would need a line to follow.' });
      else if (p.qi >= LINE.cost) {
        p.qi -= LINE.cost;
        p.paintWait = PAINT.wait;
        w.ink(line);
      } else w.emit({ type: 'noQi' });
    } else if (p.qi >= PAINT.cost) {
      p.qi -= PAINT.cost;
      p.paintWait = PAINT.wait;
      p.yaw = input.yaw;
      p.vy = Math.max(0, p.vy);
      w.paint(input.yaw, input.pitch);
    } else w.emit({ type: 'noQi' });
  } else if (input.heal && w.rule !== 'breath' && free && p.herbs > 0 && p.hp < w.realm.hp && p.grounded) {
    p.herbs--;
    enter(p, 'heal');
  } else if (input.interact && free && p.grounded) {
    w.interact();
  } else if ((p.state === 'move' ? input.guard : p.state === 'attack' && raise) && (p.grounded || w.follows('walk'))) {
    // Out of a cut, the forms go on after a deflection from where they were.
    const cut = p.state === 'attack';
    p.weave = cut ? GUARD.weave : 0;
    p.next = cut ? (p.combo + (p.done ? 1 : 0)) % COMBO.length : 0;
    p.carry = 0;
    enter(p, 'guard');
    // Too soon after the last time it only blocks.
    p.guardAge = p.guardRest >= GUARD.rest ? 0 : 9;
    p.guardRest = 0;
    const target = aimTarget(w, 12, wishYaw);
    if (target) p.yaw = yawTo(p.x, p.z, target.x, target.z);
  }

  if (p.state === 'move' && startWall(w, input)) return;

  // In the air the pace neither gathers nor goes, so a leap keeps what the run gave it.
  if (p.state !== 'move') p.swift = Math.max(0, p.swift - dt / SWIFT.lose);
  else if (p.grounded) {
    const on = !!input.swift && input.sprint && wish > 0.5;
    const before = p.swift;
    p.swift = clamp(p.swift + (on ? dt / SWIFT.gather : -dt / SWIFT.lose), 0, 1);
    if (before < SWIFT.ready && p.swift >= SWIFT.ready) w.emit({ type: 'swift' });
  }

  let wantX = 0;
  let wantZ = 0;
  let grip = p.grounded ? 12 : 3.2;
  p.sprinting = false;
  switch (p.state) {
    case 'move':
    case 'land': {
      const speed = input.sprint ? w.realm.run * (1 + SWIFT.more * p.swift) : w.realm.walk;
      p.sprinting = input.sprint && wish > 0.3;
      wantX = input.mx * speed;
      wantZ = input.mz * speed;
      if (wish > 0.05) p.yaw = dampAngle(p.yaw, wishYaw, p.grounded ? 14 - 5 * p.swift : 6, dt);
      if (p.state === 'land') {
        wantX *= 0.35;
        wantZ *= 0.35;
        if (p.t > PLUNGE.recover) enter(p, 'move');
      }
      break;
    }
    case 'guard': {
      const speed = w.follows('walk') ? w.realm.walk * WAY.walk.speed : 2;
      wantX = input.mx * speed;
      wantZ = input.mz * speed;
      const target = aimTarget(w, 12, p.yaw);
      if (target) p.yaw = dampAngle(p.yaw, yawTo(p.x, p.z, target.x, target.z), 10, dt);
      if (!input.guard && p.t > 0.12) enter(p, 'move');
      break;
    }
    case 'attack': {
      const c = COMBO[p.combo];
      p.t -= dt * (1 - 1 / (swordOf(p)?.time ?? 1));
      // 蓄勢: the point waits as long as Strike stays down.
      if (p.combo === COMBO.length - 1 && !p.done && input.attackHeld && p.t >= WAY.held.at && p.charge < WAY.held.most && w.follows('held')) {
        p.t = WAY.held.at;
        p.charge = Math.min(WAY.held.most, p.charge + dt);
        const target = aimTarget(w, 5.5, p.yaw);
        if (target) p.yaw = dampAngle(p.yaw, yawTo(p.x, p.z, target.x, target.z), 10, dt);
      }
      const held = p.charge / WAY.held.most;
      const push = p.t < c.hit + 0.05 && p.t >= (c.from ?? 0) ? c.lunge : 0;
      wantX = Math.sin(p.yaw) * push;
      wantZ = Math.cos(p.yaw) * push;
      grip = 18;
      if (!p.done && p.t >= c.hit) {
        p.done = true;
        const round = p.combo === COMBO.length - 1 && w.manuals.has('leisandan') ? MANUAL.sweep : null;
        if (round) w.emit({ type: 'sweep' });
        if (p.combo === 2 && w.follows('tide')) drawTide(w);
        cut(w, c.range + (round?.range ?? 0), round?.arc ?? c.arc, c.damage * (p.combo >= 3 ? w.bonus.finisher : 1) * (round?.share ?? 1) * (1 + WAY.held.damage * held), c.poise + WAY.held.poise * held, p.combo >= 2);
      }
      if (p.done && p.wantAttack > 0 && p.t > c.time * 0.62 && p.combo < COMBO.length - 1) {
        p.wantAttack = 0;
        startCut(w, wish > 0.05 ? wishYaw : p.yaw, p.combo + 1);
      } else if (p.t >= c.time) enter(p, 'move');
      break;
    }
    case 'dodge': {
      const k = 1 - p.t / DODGE.time;
      wantX = Math.sin(p.yaw) * DODGE.speed * (0.35 + k * 0.65);
      wantZ = Math.cos(p.yaw) * DODGE.speed * (0.35 + k * 0.65);
      grip = 40;
      if (p.t >= DODGE.time) {
        enter(p, 'move');
        p.dodgeWait = DODGE.cooldown;
      }
      break;
    }
    case 'cast': {
      const tech = TECHNIQUES[p.technique - 1];
      if (!p.done && p.t >= tech.at) {
        p.done = true;
        castTechnique(w);
      }
      if (p.t >= (p.technique === 1 && w.follows('broad') ? WAY.broad.time : tech.time)) enter(p, 'move');
      break;
    }
    case 'heal':
      wantX = input.mx * 1.5;
      wantZ = input.mz * 1.5;
      if (p.t >= HEAL.time) {
        p.hp = Math.min(w.realm.hp, p.hp + w.realm.hp * HEAL.share * w.fate.herbShare);
        w.emit({ type: 'heal' });
        enter(p, 'move');
      }
      break;
    case 'hurt':
      grip = 5;
      if (p.t > 0.32) enter(p, 'move');
      break;
    case 'meditate':
      if (p.t > 0.8 && (wish > 0.3 || w.tribulation)) enter(p, 'move');
      break;
    case 'sink':
      p.vx = p.vz = 0;
      p.y -= dt * 1.6;
      if (p.t > 0.8) {
        p.x = w.safe.x;
        p.y = w.safe.y;
        p.z = w.safe.z;
        p.vy = 0;
        p.hp = Math.max(1, p.hp - w.realm.hp * 0.08);
        p.safeTime = 0.8;
        enter(p, 'move');
      }
      return;
    case 'dead':
      grip = 6;
      break;
  }

  p.vx = damp(p.vx, wantX, grip, dt);
  p.vz = damp(p.vz, wantZ, grip, dt);
  const head = p.glide && p.state === 'move' ? w.enemies.find((e) => e.id === p.glide && e.state !== 'dead') : null;
  if (head) {
    // Carried so as to come down on it.
    const drop = Math.max(0, p.y - head.y - ENEMIES[head.kind].height);
    const left = Math.max(0.12, (p.vy + Math.sqrt(p.vy * p.vy + 2 * GRAVITY * drop)) / GRAVITY);
    p.vx = clamp((head.x - p.x) / left, -14, 14);
    p.vz = clamp((head.z - p.z) / left, -14, 14);
  } else p.glide = 0;
  toStem(w, p);
  if (!p.grounded && p.state !== 'plunge') p.vy = Math.max(-38, p.vy - GRAVITY * (p.state === 'air' ? AIR.fall : 1) * (p.vy > 0 && !input.jumpHeld && p.state !== 'rise' && p.state !== 'air' ? 1.35 : 1) * dt);
  if (p.state === 'plunge') {
    p.vx *= 0.9;
    p.vz *= 0.9;
  }
  move(w, dt);
  settle(w, wish);
}

function startEcho(w: World, to: Lamp) {
  const p = w.player;
  if (p.state === 'fly') w.emit({ type: 'fly', on: false });
  w.echo = { x: p.x, y: p.y, z: p.z, to, seconds: clamp(Math.hypot(to.x - p.x, to.y - p.y, to.z - p.z) / ECHO.speed, 0.14, 0.6) };
  p.yaw = yawTo(p.x, p.z, to.x, to.z);
  p.grounded = p.onWater = false;
  enter(p, 'echo');
  w.emit({ type: 'echo', x: p.x, y: p.y, z: p.z, toX: to.x, toY: to.y, toZ: to.z });
}

/** Nothing stands in the way, or the lamp would not have been in sight. */
function stepEcho(w: World) {
  const p = w.player;
  const { echo } = w;
  if (!echo) {
    enter(p, 'move');
    return;
  }
  const k = Math.min(1, p.t / echo.seconds);
  p.x = lerp(echo.x, echo.to.x, k);
  p.y = lerp(echo.y, echo.to.y, k);
  p.z = lerp(echo.z, echo.to.z, k);
  p.vx = p.vy = p.vz = 0;
  p.safeTime = 0.3;
  if (k < 1) return;
  // Come out of the light rising a little, with a jump in hand and time to look for the next lamp.
  w.echo = null;
  p.vx = Math.sin(p.yaw) * 10;
  p.vz = Math.cos(p.yaw) * 10;
  p.vy = 5;
  p.jumps = 1;
  p.echoWait = ECHO.wait;
  p.ground = p.y - 3.2;
  enter(p, 'move');
  w.emit({ type: 'echoed' });
}

function startCut(w: World, yaw: number, combo: number) {
  const p = w.player;
  const target = aimTarget(w, 5.5, yaw);
  p.yaw = target ? yawTo(p.x, p.z, target.x, target.z) : yaw;
  p.combo = combo;
  p.charge = 0;
  enter(p, 'attack');
  w.emit({ type: 'swing', combo });
}

/** Ground, water and steep slopes. */
function settle(w: World, wish: number) {
  const p = w.player;
  const falling = p.vy;
  let ground = w.floor(p.x, p.z, p.y);
  const overWater = ground < WATER - 0.7;
  p.onWater = false;
  if (overWater && p.y <= WATER + 0.05 && p.vy <= 0) {
    const busy = p.state === 'attack' || p.state === 'dodge' || p.state === 'cast' || p.state === 'land';
    if (busy || wish > 0.3 || !p.grounded) p.float = FLOAT;
    else p.float -= TICK;
    if (p.realm >= 2 && p.float > 0 && p.state !== 'dead') {
      ground = WATER;
      p.onWater = true;
      if (Math.floor(w.time * 7) !== Math.floor((w.time - TICK) * 7)) w.emit({ type: 'splash', x: p.x, z: p.z });
    } else if (p.state !== 'dead') {
      enter(p, 'sink');
      p.grounded = false;
      w.emit({ type: 'sink' });
      return;
    }
  }
  const snap = p.grounded && p.vy <= 0 ? 0.45 : 0.02;
  if (p.vy <= 0 && p.y <= ground + snap) {
    const [sx, sz] = w.terrain.slope(p.x, p.z);
    const steep = Math.hypot(sx, sz);
    const onTerrain = Math.abs(ground - w.terrain.height(p.x, p.z)) < 0.05 && !p.onWater;
    p.y = ground;
    if (onTerrain && steep > STEEP * 1.15) {
      // Nobody clings to a cliff: whatever pushes uphill is lost, and the feet slide.
      const [ux, uz] = [sx / steep, sz / steep];
      const up = p.vx * ux + p.vz * uz;
      if (up > -5) {
        p.vx -= ux * (up + 5);
        p.vz -= uz * (up + 5);
      }
    } else {
      p.coyote = JUMP.coyote;
      p.jumps = 0;
      if (onTerrain && ground > 0.5 && steep < 0.7) w.safe = { x: p.x, y: p.y, z: p.z };
    }
    if (!p.grounded && falling < -6) w.emit({ type: 'land', speed: -falling });
    p.grounded = true;
    p.vy = 0;
    if (p.state === 'plunge') {
      enter(p, 'land');
      w.emit({ type: 'strike', strike: { id: 0, shape: 'circle', x: p.x, y: p.y, z: p.z, yaw: 0, size: PLUNGE.radius, spread: 0, t: 0, warn: 0, damage: 0, heavy: true, owner: -1, kind: 'blade' } });
      cut(w, PLUNGE.radius, 7, PLUNGE.damage, PLUNGE.poise, true);
    }
  } else {
    if (p.grounded && p.vy <= 0) p.vy = 0;
    p.grounded = false;
  }
}

/** Over the ground on the flat of the sword: downhill gathers speed, and a leap keeps it. False when it ends. */
function stepRide(w: World, input: Input, wish: number, dt: number): boolean {
  const p = w.player;
  p.vault -= dt;
  if (!canRide(w) || (p.vault <= 0 && (input.fly || p.wantAttack > 0 || p.wantDodge > 0))) return false;
  let speed = Math.hypot(p.vx, p.vz);
  let heading = speed > 1 ? Math.atan2(p.vx, p.vz) : p.yaw;
  if (wish > 0.05 && p.vault <= 0) {
    // The faster, the wider the turn.
    const most = RIDE.turn * (p.grounded ? 1 : 0.4) * clamp(24 / Math.max(speed, 6), 0.7, 2.6) * dt;
    heading += clamp(angleDelta(heading, Math.atan2(input.mx, input.mz)), -most, most);
    // From a stand the rider turns on the spot.
    if (speed <= 1) p.yaw = heading;
  }
  const onTerrain = p.grounded && !p.onWater && Math.abs(p.y - w.terrain.height(p.x, p.z)) < 0.3;
  const [sx, sz] = onTerrain ? w.terrain.slope(p.x, p.z) : [0, 0];
  const steep = Math.hypot(sx, sz);
  if (p.grounded) {
    const ahead = wish > 0.05 ? Math.max(0, Math.cos(angleDelta(heading, Math.atan2(input.mx, input.mz)))) * wish : 0;
    if (speed < RIDE.cruise) speed += RIDE.push * ahead * dt;
    speed = Math.max(0, speed - (RIDE.rub + RIDE.drag * speed * speed + (input.guard ? RIDE.brake : 0)) * dt);
  }
  p.vx = Math.sin(heading) * speed;
  p.vz = Math.cos(heading) * speed;
  if (p.grounded) {
    const k = (RIDE.pull / (1 + steep * steep)) * dt;
    p.vx -= sx * k;
    p.vz -= sz * k;
  }
  speed = Math.hypot(p.vx, p.vz);
  if (speed > RIDE.most) {
    p.vx *= RIDE.most / speed;
    p.vz *= RIDE.most / speed;
  }
  if (speed > 0.5) p.yaw = dampAngle(p.yaw, Math.atan2(p.vx, p.vz), 12, dt);
  p.sprinting = speed > RIDE.cruise + 2;

  watchLeap(w, p, heading, dt);
  if (p.wantJump > 0 && p.leapFor > 0) vault(w, p);
  else if (p.wantJump > 0 && p.coyote > 0) {
    p.wantJump = p.coyote = 0;
    // Leaving the ground on a rise throws the rider higher.
    p.vy = RIDE.jump + Math.max(0, p.vy) * 0.6;
    p.grounded = p.onWater = false;
    p.jumps = 1;
    w.emit({ type: 'launch', speed });
  } else if (p.wantJump > 0 && p.jumps < 2) {
    p.wantJump = 0;
    p.jumps = 2;
    p.vy = Math.max(p.vy, RIDE.jump * 0.8);
    w.emit({ type: 'jump', second: true });
  }
  if (!p.grounded) p.vy = Math.max(-38, p.vy - RIDE.gravity * dt);

  const before = p.y;
  const was = p.grounded;
  /** Up or down: through the air, or along the ground that is about to end. */
  const rising = p.vy;
  const { vx, vz } = p;
  if (p.grounded) p.vy = 0;
  const [x, z] = [p.x, p.z];
  move(w, dt);
  if (!was) p.vy = rising;
  // Running into a wall ends the ride.
  if (speed > 6 && dist2(p.x, p.z, x, z) < speed * dt * 0.3) return false;
  p.vx = vx;
  p.vz = vz;
  for (const e of [...w.enemies]) {
    if (speed < RIDE.ram || e.state === 'dead' || (w.rammed.get(e.id) ?? -9) > w.time - 1.2) continue;
    if (dist2(p.x, p.z, e.x, e.z) > ENEMIES[e.kind].radius + 1.5 || Math.abs(e.y - p.y) > 2.2) continue;
    w.rammed.set(e.id, w.time);
    w.hitEnemy(e, (RIDE.damage * speed) / 30, RIDE.poise, true);
  }

  const floor = w.floor(p.x, p.z, p.y);
  const wet = floor < WATER - 0.7;
  const ground = wet ? WATER : floor;
  // Snow that falls away gently is followed. A lip is flown from.
  const follow = p.grounded ? 0.12 + speed * dt * 1.1 : 0.02;
  if (p.vy <= 0 && p.y <= ground + follow) {
    if (!p.grounded && rising < -6) w.emit({ type: 'land', speed: -rising });
    p.y = ground;
    p.vy = p.grounded ? clamp((ground - before) / dt, -30, 14) : 0;
    p.grounded = true;
    p.onWater = wet;
    p.coyote = JUMP.coyote;
    p.jumps = 0;
    if (wet && Math.floor(w.time * 9) !== Math.floor((w.time - TICK) * 9)) w.emit({ type: 'splash', x: p.x, z: p.z });
    if (!wet && p.leapFor <= 0) p.over = false;
    p.vault = 0;
    if (!wet && !p.over && floor > 0.5 && steep < 0.7) w.safe = { x: p.x, y: p.y, z: p.z };
  } else {
    if (was) p.vy = rising;
    p.grounded = false;
  }
  return true;
}

function stepFlight(w: World, input: Input, wish: number, dt: number) {
  const p = w.player;
  if (p.wantAttack > 0) {
    p.wantAttack = 0;
    enter(p, 'plunge');
    p.vy = -PLUNGE.speed;
    p.jumps = 2;
    w.emit({ type: 'fly', on: false });
    w.emit({ type: 'plunge' });
    return;
  }
  const speed = (input.sprint ? FLIGHT.fast : FLIGHT.cruise) * wish;
  // Pushing forward follows the camera up and down.
  const ahead = wish > 0.05 ? (input.mx * Math.sin(input.yaw) + input.mz * Math.cos(input.yaw)) / wish : 0;
  const climb = Math.sin(input.pitch) * ahead * speed + (input.jumpHeld ? 11 : 0) - (input.guard ? 13 : 0);
  p.sprinting = input.sprint;
  p.vx = damp(p.vx, input.mx * speed, 2.6, dt);
  p.vz = damp(p.vz, input.mz * speed, 2.6, dt);
  p.vy = damp(p.vy, climb, 4, dt);
  if (wish > 0.05) p.yaw = dampAngle(p.yaw, Math.atan2(input.mx, input.mz), 5, dt);
  move(w, dt);
  p.x = clamp(p.x, -262, 262);
  p.z = clamp(p.z, -262, 236);
  p.y = Math.min(p.y, w.region.ceiling ?? 175);
  const ground = Math.max(WATER, w.floor(p.x, p.z, p.y));
  if (p.y < ground + 0.35) {
    p.y = ground + 0.35;
    p.vy = Math.max(0, p.vy);
    // Sinking onto dry land steps off the sword.
    if (input.guard && ground > WATER) {
      enter(p, 'move');
      w.emit({ type: 'fly', on: false });
    }
  }
}
