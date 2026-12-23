import { describe, expect, it } from 'vitest';
import { RoughRoad } from '../src/net/rough';
import { goHome, PARTY, Party, placeOf, readPacket, visit } from '../src/sim/party';
import { REALMS, TICK } from '../src/sim/tuning';
import { idleInput, type Input, type Save } from '../src/sim/types';
import { World } from '../src/sim/world';

const save = (s: Partial<Save> = {}): Save => ({ version: 1, realm: 0, essence: 0, herbs: 3, shrine: -1, lotuses: [], bossDown: false, met: true, time: 0, ...s });

function pair(delay = 0.075, loss = 0, own = save(), hosts = save()) {
  const road = new RoughRoad(delay, 0, loss);
  const host = new World(1, hosts);
  const guest = new World(2, visit(own, placeOf(host)));
  new Party('host', 1, 'Mei', road.link()).join(host);
  const party = new Party('guest', 2, 'Bao', road.link());
  party.place = placeOf(host);
  party.join(guest);
  const run = (seconds: number, h: Partial<Input> = {}, g: Partial<Input> = {}) => {
    const heard: { host: string[]; guest: string[] } = { host: [], guest: [] };
    for (let i = 0; i < seconds / TICK; i++) {
      host.step({ ...idleInput(), ...h });
      guest.step({ ...idleInput(), ...g });
      heard.host.push(...host.events.map((e) => e.type));
      heard.guest.push(...guest.events.map((e) => e.type));
      road.step(TICK);
    }
    return heard;
  };
  run(0.6);
  return { host, guest, road, run };
}

/** One bandit in front of the guest, and the host somewhere else. */
function facing(p = pair()) {
  const { host, guest, run } = p;
  host.enemies = [];
  const [x, z] = [guest.player.x, guest.player.z];
  host.player.x = x + 9;
  const e = host.spawn('bandit', x, z + 1.6, guest.player.y + 1);
  run(0.4);
  return { ...p, e };
}

describe('friends in one painting', () => {
  it('see each other, and the same foes', () => {
    const { host, guest, e, run } = facing();
    run(0.5);
    const seen = host.party!.friends.get(2)!.hero;
    expect(Math.hypot(seen.x - guest.player.x, seen.z - guest.player.z)).toBeLessThan(0.5);
    expect(guest.enemies.map((o) => [o.id, o.kind])).toEqual([[e.id, 'bandit']]);
  });

  it('share one health of a foe: a guest hurts and fells what the host owns, and both learn from it', () => {
    const { host, guest, e, run } = facing(pair(0.1, 0.25));
    expect(e.maxHp).toBe(Math.round(42 * (1 + PARTY.common)));
    const before = [host.player.insight + host.player.rank * 1e6, guest.player.insight + guest.player.rank * 1e6];
    guest.hitEnemy(guest.enemies[0], 10, 5, false);
    run(1.5);
    expect(e.hp).toBeLessThan(e.maxHp);
    guest.hitEnemy(guest.enemies[0], 500, 5, true);
    const heard = run(2);
    expect(host.enemies.every((o) => o.state === 'dead')).toBe(true);
    expect(heard.host.filter((t) => t === 'insight')).toHaveLength(1);
    expect(heard.guest.filter((t) => t === 'insight')).toHaveLength(1);
    expect(host.player.insight + host.player.rank * 1e6).toBeGreaterThan(before[0]);
    expect(guest.player.insight + guest.player.rank * 1e6).toBeGreaterThan(before[1]);
  });

  it('are struck only by their own judgement: a guest who deflects in time is unhurt, though the word of the blow came late', () => {
    const { host, guest, e, run } = facing(pair(0.15));
    e.alert = true;
    e.state = 'chase';
    e.rest = 0;
    let warned = false;
    let turned = false;
    for (let i = 0; i < 60 * 6 && !turned; i++) {
      const s = guest.strikes.find((o) => o.owner === e.id);
      warned ||= !!s;
      const heard = run(TICK, {}, { guard: !!s && s.warn - s.t < 0.12 });
      turned = heard.guest.includes('deflect');
    }
    expect(warned).toBe(true);
    expect(turned).toBe(true);
    expect(guest.player.hp).toBe(guest.realm.hp);
    const poise = e.poise;
    run(0.4);
    // It reached the host's foe, which fell to its knees or is close to it.
    expect(poise > 0 || host.kneels(e) || e.poise > 0).toBe(true);
    expect(host.player.hp).toBe(host.realm.hp);
  });

  it('are raised where they fell, at a price', () => {
    const { host, guest, run } = pair();
    host.enemies = [];
    guest.player.hp = 0;
    guest.player.state = 'dead';
    guest.player.t = 0;
    host.player.x = guest.player.x + 1;
    host.player.z = guest.player.z;
    run(4);
    expect(guest.player.state).toBe('dead');
    run(TICK, { interact: true });
    run(PARTY.raise + 0.5);
    expect(guest.player.state).toBe('move');
    expect(guest.player.hp).toBeCloseTo(guest.realm.hp * PARTY.gives, 0);
    expect(host.player.hp).toBeCloseTo(host.realm.hp * (1 - PARTY.cost), 0);
  });

  it('wake at the shrine together once nobody stands', () => {
    const { host, guest, run } = pair();
    for (const w of [host, guest]) Object.assign(w.player, { state: 'dead', t: 0, hp: 0 });
    const heard = run(4);
    expect(heard.host).toContain('respawn');
    expect(heard.guest).toContain('respawn');
    expect(guest.player.hp).toBe(guest.realm.hp);
  });

  it('fight at the height of the host, whatever they are at home', () => {
    const strong = facing(pair(0.05, 0, save({ realm: 3, rank: 120 })));
    strong.guest.hitEnemy(strong.guest.enemies[0], 10, 0, false);
    strong.run(0.5);
    const hurt = strong.e.maxHp - strong.e.hp;
    expect(hurt).toBeGreaterThan(8);
    expect(hurt).toBeLessThan(12);
    const weak = facing(pair(0.05, 0, save(), save({ realm: 3, rank: 29 })));
    weak.guest.hitEnemy(weak.guest.enemies[0], 10, 0, false);
    weak.run(0.5);
    expect((weak.e.maxHp - weak.e.hp) / REALMS[3].power).toBeGreaterThan(8);
  });

  it('go on without one who is lost, and take that one back', () => {
    const { host, guest, road, e, run } = facing();
    road.cut = true;
    run(PARTY.lost + 0.5);
    expect(host.party!.present).toBe(1);
    expect(e.maxHp).toBe(42);
    road.cut = false;
    run(0.5);
    expect(host.party!.present).toBe(2);
    guest.hitEnemy(guest.enemies[0], 10, 0, false);
    run(0.5);
    expect(e.hp).toBeLessThan(e.maxHp);
  });

  it('take home what is theirs and leave the painting to its owner', () => {
    const own = save({ realm: 1, rank: 9, shrine: 0 });
    const { guest } = pair(0, 0, own, save({ realm: 3, rank: 29, region: 'farbank', bossDown: true, fallen: ['valley'] }));
    guest.player.rank = 12;
    guest.player.herbs = 7;
    const home = goHome(own, guest.toSave());
    expect(home).toMatchObject({ rank: 12, herbs: 7, realm: 1, shrine: 0, bossDown: false });
    expect(home.region).toBeUndefined();
    expect(home.fallen).toBeUndefined();
  });

  it('ignore what is not a packet', () => {
    for (const raw of ['', '{}', 'null', '{"v":1}', '[1]', 'x'.repeat(20000)]) expect(readPacket(raw)).toBeNull();
  });
});
