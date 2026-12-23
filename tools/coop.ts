/** Two to four bots play the valley together over a bad line: tsx tools/coop.ts [heroes] [delay ms] [loss %] [seeds] */
import { RoughRoad } from '../src/net/rough';
import { Bot, SKILLS } from '../src/sim/bot';
import { dist2 } from '../src/sim/math';
import { Party, placeOf, visit } from '../src/sim/party';
import { TICK } from '../src/sim/tuning';
import { idleInput, type Input, type Save } from '../src/sim/types';
import { World } from '../src/sim/world';

/** Keeps to the host, fights what is near, and raises whoever is down. */
export class Companion extends Bot {
  think(): Input {
    const { w } = this;
    const p = w.player;
    const i = idleInput();
    if (p.state === 'dead') return i;
    if (w.tribulation) return this.weather(i);
    const down = [...w.party!.friends.values()].find((f) => f.hero.state === 'dead');
    const danger = w.threat(p.x, p.y, p.z, 0.45);
    if (down && !danger) {
      if (w.party!.raising) return i;
      if (dist2(p.x, p.z, down.hero.x, down.hero.z) < 2) i.interact = true;
      else this.travel(i, down.hero.x, down.hero.z, true);
      return i;
    }
    const foe = this.nearestFoe(w.boss ? 80 : 15);
    if (foe) return this.fight(i, foe);
    if (p.hp < w.realm.hp * 0.55 && p.herbs > 0 && p.grounded) {
      i.heal = true;
      return i;
    }
    const h = w.party!.friends.get(1)?.hero;
    if (h && dist2(p.x, p.z, h.x, h.z) > 4) {
      this.travel(i, h.x, h.z, true);
      // Bots do not fly after anyone. A person would be carried.
      if (dist2(p.x, p.z, h.x, h.z) > 45) [p.x, p.y, p.z] = [h.x, h.y + 0.5, h.z];
    }
    return i;
  }
}

/** A host who looks after friends. */
class Leader extends Bot {
  think(): Input {
    const { w } = this;
    const p = w.player;
    const down = [...(w.party?.friends.values() ?? [])].find((f) => f.hero.state === 'dead');
    if (down && p.state !== 'dead' && !w.tribulation && dist2(p.x, p.z, down.hero.x, down.hero.z) < 40 && !w.threat(p.x, p.y, p.z, 0.45)) {
      const i = idleInput();
      if (w.party!.raising) return i;
      if (dist2(p.x, p.z, down.hero.x, down.hero.z) < 2) i.interact = true;
      else this.travel(i, down.hero.x, down.hero.z, true);
      return i;
    }
    return super.think();
  }
}

export function play(heroes: number, delay: number, loss: number, seed: number, limit = 1800, guestSave?: Save, hostSave?: Save, skill = 'steady') {
  const road = new RoughRoad(delay / 1000, delay / 4000, loss / 100, seed);
  const worlds: World[] = [new World(seed, hostSave)];
  const count = { deaths: Array(heroes).fill(0), damage: Array(heroes).fill(0), raised: 0, wipes: 0, boss: 0, bossTime: 0, blocked: Array(heroes).fill(0), hurt: Array(heroes).fill(0) };
  if (heroes > 1) new Party('host', 1, 'Host', road.link()).join(worlds[0]);
  for (let k = 2; k <= heroes; k++) {
    const g = new World(seed + k, visit(guestSave ?? null, placeOf(worlds[0])));
    const party = new Party('guest', k, `Guest ${k}`, road.link());
    party.place = placeOf(worlds[0]);
    party.join(g);
    worlds.push(g);
  }
  const bots = worlds.map((w, k) => new (k ? Companion : Leader)(w, SKILLS[skill], seed * 31 + k));
  const [host] = worlds;
  let start = 0;
  while (host.time < limit && !worlds.every((w) => w.bossDown)) {
    worlds.forEach((w, k) => {
      w.step(bots[k].think());
      for (const e of w.events) {
        if (e.type === 'died') count.deaths[k]++;
        if (e.type === 'deflect' || e.type === 'block') count.blocked[k]++;
        if (e.type === 'hurt') count.hurt[k]++;
        if (!k && e.type === 'respawn') count.wipes++;
        if (!k && e.type === 'bossStart') { count.boss++; start = w.time; }
        if (!k && e.type === 'bossDown') count.bossTime = w.time - start;
        if (e.type === 'notice' && e.text.startsWith('You lend')) count.raised++;
      }
      const deal = w.wound.bind(w);
      if (!k && host.party && !(host as unknown as { spied?: boolean }).spied) {
        Object.assign(host, { spied: true, wound: (e: never, d: number, p: number, h: boolean, by = 1) => { count.damage[by - 1] += d; deal(e, d, p, h, by); } });
      }
    });
    road.step(TICK);
  }
  return { host, worlds, road, count };
}

if (process.argv[1]?.endsWith('coop.ts')) {
  const [heroes = 2, delay = 75, loss = 2, seeds = 3] = process.argv.slice(2).map(Number);
  for (let seed = 1; seed <= seeds; seed++) {
    const { host, worlds, road, count } = play(heroes, delay, loss, seed);
    const all = count.damage.reduce((a: number, b: number) => a + b, 0) || 1;
    console.log(`#${seed}: ${worlds.every((w) => w.bossDown) ? 'won' : 'STOPPED'} at ${(host.time / 60).toFixed(1)}m, boss ${count.bossTime.toFixed(0)}s after ${count.boss} tries | damage ${count.damage.map((d: number) => Math.round((d / all) * 100) + '%').join(' ')} | deaths ${count.deaths} raised ${count.raised} woke ${count.wipes} | hurt ${count.hurt} turned aside ${count.blocked} | ranks ${worlds.map((w) => w.player.rank)} realms ${worlds.map((w) => w.player.realm)} | packets ${(road.sent / host.time / heroes).toFixed(1)}/s each, mean ${(road.bytes / road.sent).toFixed(0)} B, largest ${road.largest} B`);
  }
}
