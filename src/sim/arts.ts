import { angleDelta, clamp, lerp, dist2, yawTo } from './math';
import { aimTarget, cut, enter } from './player';
import { AIR, ART, COMBO, ENEMIES, FINISH, FLASH, INTENT, JUMP, MANUAL, REEL, RISE, SHADOW, TICK, TREAD } from './tuning';
import { NIGHT } from './twists';
import type { Enemy, Input, PlayerState } from './types';
import { WAY } from './ways';
import type { World } from './world';

/** The moves of a master: Ink Shadow, Rising Dragon, Last Stroke, Treading Snow and the great art. */

/** Nothing touches the player in the middle of these. */
export const UNTOUCHED: PlayerState[] = ['flash', 'finish', 'art'];

/** A dodge at the last moment: the world slows, and the next strike flashes to the attacker. */
export function castShadow(w: World, by?: Enemy) {
  const p = w.player;
  if (p.state !== 'dodge' || p.t > SHADOW.window + w.bonus.shadow || p.shadowWait > 0 || w.tribulation) return;
  const e = by && by.state !== 'dead' ? by : aimTarget(w, 14, p.yaw);
  // 聽風譜: whoever only listens has longer.
  const away = e && Math.abs(angleDelta(w.look, yawTo(p.x, p.z, e.x, e.z))) > MANUAL.wind.away;
  const left = { x: p.fromX, y: p.y, z: p.fromZ };
  const broken = w.follows('broken');
  w.slow = broken ? 0 : SHADOW.slow * (away && w.manuals.has('liuwuxian') ? MANUAL.wind.share : 1);
  p.flash = SHADOW.open;
  // Slow time never runs into the next, whatever shortens the wait.
  p.shadowWait = Math.max(SHADOW.wait * w.bonus.shadowWait, w.slow + 1);
  if (w.follows('burst')) w.burst = left;
  if (w.follows('decoy')) w.decoy = { ...left, left: WAY.decoy.time };
  if (broken && e) {
    w.shake(e, WAY.broken);
    if (e.state !== 'lifted' && e.poise >= ENEMIES[e.kind].poise) w.stagger(e);
  }
  p.mark = e?.id ?? 0;
  p.qi = Math.min(w.realm.qi, p.qi + SHADOW.qi);
  w.gainIntent(INTENT.shadow);
  w.emit({ type: 'shadow', x: p.fromX, y: p.y, z: p.fromZ, yaw: p.yaw, enemy: p.mark });
}

/** A place past the enemy, or before it when there is no room behind. Null when something is in the way. */
function past(w: World, e: Enemy) {
  const p = w.player;
  const yaw = yawTo(p.x, p.z, e.x, e.z);
  const r = ENEMIES[e.kind].radius + 1.3;
  const d = dist2(p.x, p.z, e.x, e.z);
  const open = (at: number) => {
    const [x, z] = [p.x + Math.sin(yaw) * at, p.z + Math.cos(yaw) * at];
    const ground = w.floor(x, z, Math.max(p.y, e.y) + 0.5);
    if (w.blocked(x, z, Math.max(p.y, e.y), 1.7) || ground < -0.6 || Math.abs(ground - e.y) > 1.6) return null;
    if (w.boss && dist2(x, z, w.region.arena!.x, w.region.arena!.z) > w.region.arena!.r - 1.5) return null;
    return { x, y: ground, z };
  };
  // Every step of the way has to be open, so that no wall and no gap is ever crossed by it.
  for (let at = 0.6; at < d - ENEMIES[e.kind].radius; at += 0.6) if (!open(at)) return null;
  const to = open(d + r) ?? open(Math.max(0, d - r));
  return to && { yaw, to };
}

function begin(w: World, state: PlayerState, e: Enemy, way: NonNullable<ReturnType<typeof past>>) {
  const p = w.player;
  p.wantAttack = 0;
  p.mark = e.id;
  p.yaw = way.yaw;
  w.way = { x: p.x, y: p.y, z: p.z, to: way.to };
  p.vx = p.vy = p.vz = 0;
  enter(p, state);
}

/** Starts a move if this is the moment for one. */
export function startArt(w: World, input: Input, ready: boolean, yaw: number): boolean {
  const p = w.player;
  if (input.art && ready && p.grounded && p.realm >= INTENT.realm) {
    if (p.intent >= INTENT.full) {
      p.intent = INTENT.full * w.bonus.keep;
      enter(p, 'art');
      w.emit({ type: 'art' });
      return true;
    }
    w.emit({ type: 'notice', text: 'Your sword intent is not yet full.' });
  }
  if (p.wantAttack > 0 && p.flash > 0 && (ready || p.state === 'dodge')) {
    const e = w.enemies.find((o) => o.id === p.mark && o.state !== 'dead');
    const way = e && dist2(p.x, p.z, e.x, e.z) < FLASH.reach && past(w, e);
    p.flash = 0;
    if (way) {
      begin(w, 'flash', e, way);
      w.emit({ type: 'flash', x: p.x, y: p.y, z: p.z, toX: way.to.x, toY: way.to.y, toZ: way.to.z });
      return true;
    }
  }
  if (p.wantAttack > 0 && ready && p.grounded) {
    const e = w.enemies.find((o) => w.kneels(o) && (REEL[o.kind] || p.finishWait <= 0 || w.rule === 'edgeless' || w.unseen(o)) && Math.abs(angleDelta(yaw, yawTo(p.x, p.z, o.x, o.z))) < 1.7
      && dist2(p.x, p.z, o.x, o.z) < FINISH.reach + (w.manuals.has('lubushu') && !w.unseen(o) ? MANUAL.grave.reach : 0) + ENEMIES[o.kind].radius && Math.abs(o.y - p.y) < 1.5);
    const way = e && past(w, e);
    if (way) {
      p.finishWait = FINISH.wait;
      begin(w, 'finish', e, way);
      // It stays down for the whole of it.
      if (w.unseen(e)) {
        e.state = 'stagger';
        w.sneaking = true;
      }
      e.t = Math.min(e.t, 0.1);
      w.emit({ type: 'finish', enemy: e.id });
      return true;
    }
  }
  if (p.wantJump > 0 && ready && !p.grounded && p.realm >= TREAD.realm && p.vy < 3) {
    const e = w.enemies.find((o) => {
      const over = p.y - o.y - ENEMIES[o.kind].height;
      return o.state !== 'dead' && over > -0.9 && over < 1.3 && dist2(p.x, p.z, o.x, o.z) < ENEMIES[o.kind].radius + 0.9;
    });
    if (e) {
      p.wantJump = 0;
      p.vy = JUMP.second;
      p.jumps = 1;
      // 燕子三抄水: up to three heads, each leap higher, and on to the next one.
      w.trodden.add(e.id);
      const next = w.manuals.has('yanjiu') && p.heads < MANUAL.swallow.heads
        && w.enemies.filter((o) => !w.trodden.has(o.id) && o.state !== 'dead' && dist2(e.x, e.z, o.x, o.z) < MANUAL.swallow.seek && Math.abs(o.y - e.y) < 3).sort((a, b) => dist2(e.x, e.z, a.x, a.z) - dist2(e.x, e.z, b.x, b.z))[0];
      p.heads++;
      if (next) {
        p.vy *= 1 + MANUAL.swallow.more * p.heads;
        p.yaw = yawTo(p.x, p.z, next.x, next.z);
      }
      p.glide = next ? next.id : 0;
      w.shake(e, TREAD.poise);
      e.alert = true;
      if (e.poise >= ENEMIES[e.kind].poise && e.state !== 'lifted') w.stagger(e);
      w.emit({ type: 'tread', enemy: e.id });
      return true;
    }
  }
  if (p.wantAttack > 0 && ready && !p.grounded && p.air < AIR.cuts) {
    const e = w.enemies.find((o) => o.state === 'lifted' && dist2(p.x, p.z, o.x, o.z) < 5.5 && Math.abs(o.y - p.y) < 4.5);
    if (e) {
      p.wantAttack = 0;
      p.yaw = yawTo(p.x, p.z, e.x, e.z);
      p.combo = p.air++;
      enter(p, 'air');
      p.vy = AIR.up;
      w.emit({ type: 'air', combo: p.combo });
      return true;
    }
  }
  return false;
}

/** Rising Dragon grows out of a cut when Strike stays down. */
export function startRise(w: World) {
  const p = w.player;
  if ((p.combo === COMBO.length - 1 && w.follows('held')) || p.held < RISE.hold || p.realm < RISE.realm || !p.grounded || p.onWater) return false;
  p.held = -9;
  const e = aimTarget(w, 4.5, p.yaw);
  if (e) p.yaw = yawTo(p.x, p.z, e.x, e.z);
  enter(p, 'rise');
  w.emit({ type: 'rise' });
  return true;
}

function lift(w: World, e: Enemy) {
  if (e.state === 'dead' || ENEMIES[e.kind].poise > RISE.most || REEL[e.kind]) return;
  w.stagger(e);
  e.state = 'lifted';
  e.vy = RISE.lift;
  e.vx = e.vz = 0;
  w.emit({ type: 'lifted', enemy: e.id });
}

/** The parts of these moves that go on by themselves. True when the body has already been moved. */
export function stepArt(w: World): boolean {
  const p = w.player;
  switch (p.state) {
    case 'rise':
      if (!p.done && p.t >= RISE.hit) {
        p.done = true;
        for (const e of cut(w, RISE.range, RISE.arc, RISE.damage, RISE.poise, false)) lift(w, e);
        p.vy = RISE.up;
        p.grounded = false;
        p.coyote = 0;
        p.jumps = 1;
        p.air = 0;
      }
      if (p.t >= RISE.time) enter(p, 'move');
      return false;
    case 'air':
      if (!p.done && p.t >= AIR.hit) {
        p.done = true;
        cut(w, AIR.range, AIR.arc, AIR.damage, AIR.poise, p.combo === AIR.cuts - 1);
      }
      if (p.t >= AIR.time || p.grounded) enter(p, 'move');
      return false;
    case 'flash':
    case 'finish': {
      const { way } = w;
      const e = w.enemies.find((o) => o.id === p.mark);
      if (!way) {
        enter(p, 'move');
        return false;
      }
      const flash = p.state === 'flash';
      const k = flash ? clamp(p.t / FLASH.travel, 0, 1) : clamp((p.t - FINISH.from) / (FINISH.hit - FINISH.from), 0, 1);
      p.x = lerp(way.x, way.to.x, k);
      p.y = lerp(way.y, way.to.y, k);
      p.z = lerp(way.z, way.to.z, k);
      p.vx = p.vy = p.vz = 0;
      p.grounded = true;
      if (!p.done && p.t >= (flash ? FLASH.hit : FINISH.hit)) {
        p.done = true;
        const at = flash ? FLASH : FINISH;
        if (e && e.state !== 'dead') {
          if (flash) p.yaw = yawTo(p.x, p.z, e.x, e.z);
          else {
            w.emit({ type: 'finished', enemy: e.id, x: e.x, y: e.y + ENEMIES[e.kind].height * 0.6, z: e.z });
            w.gainIntent(INTENT.finish);
          }
          const sneak = !flash && w.sneaking ? NIGHT.damage : 1;
          w.sneaking = false;
          w.hitEnemy(e, at.damage * sneak * (flash ? w.bonus.flash : w.bonus.blade), flash ? FLASH.poise : 0, true);
          // Whoever lives through it gets up again.
          if (!flash && e.state === 'stagger') {
            e.state = 'chase';
            e.t = 0;
            e.rest = 1.2;
          }
        }
      }
      if (p.t >= (flash ? FLASH.time : FINISH.time)) {
        w.way = null;
        enter(p, 'move');
      }
      return true;
    }
    case 'art': {
      p.vx = p.vz = 0;
      const wave = (n: number) => ART.from + n * ART.gap;
      const near = () => w.enemies.filter((e) => e.state !== 'dead' && dist2(p.x, p.z, e.x, e.z) < ART.reach && Math.abs(e.y - p.y) < 8);
      for (let n = 0; n < ART.waves; n++) if (p.t >= wave(n) && p.t - TICK < wave(n)) {
        w.emit({ type: 'artWave', n });
        for (const e of near()) w.hitEnemy(e, ART.damage * w.bonus.art, ART.poise, false, true);
      }
      if (p.t >= ART.last && p.t - TICK < ART.last) {
        w.emit({ type: 'artEnd' });
        for (const e of near()) w.hitEnemy(e, ART.end * w.bonus.art, ART.poise * 2, true, true);
      }
      if (p.t >= ART.time) enter(p, 'move');
      return false;
    }
  }
  return false;
}
