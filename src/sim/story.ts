import { isMaster, meetMaster } from './duels';
import { hail } from './mercy';
import { STICK } from './inkstone';
import { PEAK, type Npc } from './level';
import { ECHO, PAINT } from './tuning';
import { SECT_OF_NPC } from './sects';
import type { World } from './world';
import { PEOPLE } from '../lore/names';
import { AFTERWARDS, GIFTS } from '../lore/ending';
import { TIERS } from '../lore/ranks';
import { place } from './cultivation';
import { brushWaits, readyToWrite } from './ending';

/** What people say, by realm. Who they are, and why they say it, is in docs/LORE.md. */
const LINES: Record<string, string[][]> = {
  elder: [
    ['You are the porter who lifts other people\'s mountains. Put the pole down a moment, child. Do you see ours? It has no summit.', 'Somebody painted this world and stopped one stroke early. Now something up there has taken that as permission. It is rubbing out the rest.', 'There was a school once, the House of Yong. One word, eight strokes, and a realm of the sword for each. I am what is left of it, and my knees have retired.', 'So it is you. Fight what is on the bamboo road, gather lotus, and when your qi is full to the brim, sit at the Bamboo Shrine. Heaven will object. Do not stand still for it.'],
    ['The second stroke. Lady Wei wrote that it should be like clouds drawn up for a thousand li. You walk like something the wind forgot to carry off. Good.', 'Climb the Stairs, north of the bamboo. The Cliff Shrine waits on the last step. My teacher took nine years to reach it. He was afraid of heights.'],
    ['I watched a heron cross the lake and wondered which of you was lighter. The heron looked worried.', 'Laozi says the highest good is like water. He does not say it is patient. Run, and it will hold you. Stop, and it will not. The Island Shrine is east.'],
    ['So the old sword listens to you. Four strokes of the eight. Then you can go where the painter never did.', 'The one on the peak was my friend. Abbot Suchen, of the Temple of the Left Blank. We drank tea every Double Ninth and argued over a single line of a book.', 'He won the argument, I think. That is the trouble with it. Go up, and lose it for him.'],
  ],
  ferryman: [
    ['No crossings today. The far bank was there yesterday. This morning, just paper. Forty years I row, and now the river has one side.', 'A tip, from one who carries to another: when a foe marks the ground, be somewhere else. Or raise your blade at the very last moment, and give it back.'],
    ['Those rooftops again? My wife says there is a white lotus on the inn. I say mind the tiles. We are both right, it is how we stay married.'],
    ['Forty years on that water, and you just run across it. Do you know what my knees would give for that?', 'I carved something on the stone by the lake, under the wise bit. Do not tell the Elder.'],
    ['Is that a sword you are standing on? Well. That is me out of work.', 'If you ever want a boat, though. A sword has no roof, and it is always raining in the poems.'],
  ],
  healer: [
    ['Give me your wrist. Hm. A pulse like a cart on a bad road, and somebody has been skipping meals.', 'Green herbs close wounds. They grow back whenever you sit at a shrine. White lotus is another matter. Each holds years of essence, and none grows twice.'],
    ['Lotus likes lonely places. Rooftops. Ledges. Look up more often. Good for the neck, too.'],
    ['Your pulse is slow as a lake in winter. In anyone else I would send for the coffin maker.', 'My shop couplet says I would rather the medicine gathered dust. Since you took up the sword, there is not a speck on it.'],
    ['There are rocks in the sky east of the peak. Something white grows there. I would go myself, but I have a sensible profession.'],
  ],
  cook: [
    ['Noodles, two coppers! No? You have the look of someone about to do something foolish. Then it is on the house. Nobody goes out into the rivers and lakes on an empty stomach.', 'One long noodle in the bowl, do not bite it through. Long noodle, long life. You will want it.'],
    ['Was that you on my roof? You owe me three tiles.', 'My mother used to tell of people who ran over roofs. I thought it was to make me finish my soup.'],
    ['Wet footprints all the way up from the river, and no boat. I am not asking. Ginger broth. Drink.'],
    ['If you fly over the stall again, mind the steam. I had just skimmed it.', 'And bring the old abbot down for a bowl, if he can still eat. He liked it without chilli. That should have warned us.'],
  ],
  watchman: [
    ['Dry air, dry straw, mind your fires! Oh. It is you. I say it every night, I say it in my sleep now, my wife has moved to her sister.', 'Past this gate, two of the White Sleeves, straw hats, and more beyond. They raise the blade before they swing. That is when you move.'],
    ['Quiet on the road since you went up it. I slept from the second watch to the fourth. Do not tell anyone. It is the only thing I am paid for.'],
    ['I count the stone pillars at each watch. Five watches, five counts. At the third there was one fewer than at the second.'],
    ['I saw a sword cross the moon with somebody on it. I have to write everything down, so I wrote it down as weather.'],
  ],
  porter: [
    ['You left your pole by the jetty. Are you not coming back to work? The Brotherhood keeps your peg. Rule two, nobody drops a load. Rule five, I made it up, nobody drops a friend.', 'I will carry yours with mine. A month. Perhaps two. You owe me a very large dinner.'],
    ['Teach me the jump. Only the first half of it.', 'The White Sleeves, did you look at their shoulders? They have the callus. They were porters, up the valley. Then there was no up the valley.'],
    ['I tried it. On the water. I am still drying.'],
    ['When you get up there, look down. I will be the one waving.'],
  ],
  weaver: [
    ['I dyed this blue this morning. By noon one corner was white again. There is a saying, the blue comes out of the indigo and is bluer than the indigo. Nobody has a saying for this.', 'The dye is good. It is the world that is running.'],
    ['Your hem is in rags. Left side over right, please, you are not dead yet. Bring it by when you are finished being chased.'],
    ['White is spreading in the cloth. Slower on the days you win, I think. So I have stopped sleeping and started counting your wins.'],
    ['Red ribbon, blue robe. I chose them so that you could be found. If you must be the last thing painted, you will at least be seen.'],
  ],
};

/** Once the abbot has fallen. */
const AFTER: Record<string, string[]> = {
  elder: ['Look at it. There is a summit. Somebody finished it.', 'It was you, I think. The painter left one stroke for whoever came after. Seven hundred years, and we all stood about admiring the gap.', 'Suchen? I set out two cups on the Double Ninth, as always. We shall see. Rest now, and then go and look beyond the frame.'],
  ferryman: ['The far bank is back! There is a whole country over there, with lamps in it. I will need a bigger boat.', 'Get in, get in. No fare. My father always said, it takes ten years of virtue to share a boat. I think you have about covered it.'],
  healer: ['Every lotus in the valley opened at once. I wish you could have seen the village stop and stare.', 'Nobody has been ill since. It is very bad for trade. I have never been so happy.'],
  cook: ['Sit. Eat. No coppers today. Tomorrow, two coppers.'],
  watchman: ['All the pillars are back. I counted at all five watches, and there is one I do not know.', 'I have called it after you. It leans a little.'],
  porter: ['I waved! Did you see? I waved the whole time.', 'The White Sleeves came down this morning, with their hats in their hands. They asked for poles. We had poles.'],
  weaver: ['The blue is holding. Look at it. It is holding.', 'I am going to sleep now. For about three days. If anyone asks, I am dyeing.'],
};

export function talk(w: World, npc: Npc) {
  if (isMaster(npc.id)) {
    meetMaster(w, npc);
    return;
  }
  if (npc.id === 'porter' && brushWaits(w)) {
    w.receive('brush');
    return;
  }
  if (npc.id === 'cook' && w.finished && !w.dined) {
    w.dined = true;
    w.emit({ type: 'dinner' });
    return;
  }
  const house = SECT_OF_NPC[npc.id];
  // The Elder says first what he has to say to each realm. Only then does he speak of his house.
  const told = `elder ${w.fallen.has(w.region.id) ? 'after' : w.player.realm}`;
  if (house && (npc.id !== 'elder' || ((w.talked.get(told) ?? 0) > 0))) {
    w.fate.meet(house);
    return;
  }
  if (npc.id === 'elder') {
    w.met = true;
    w.talked.set(told, 1);
  }
  const first = hail(w, npc.id);
  if (npc.after && w.fallen.has(w.region.id)) {
    w.emit({ type: 'talk', name: npc.name, han: PEOPLE[npc.id], lines: [...first, ...npc.after] });
    return;
  }
  if (npc.talks) {
    const n = w.talked.get(npc.id) ?? 0;
    w.talked.set(npc.id, n + 1);
    w.emit({ type: 'talk', name: npc.name, han: PEOPLE[npc.id], lines: [...first, ...npc.talks[Math.min(n, npc.talks.length - 1)]] });
    return;
  }
  w.emit({ type: 'talk', name: npc.name, han: PEOPLE[npc.id], lines: [...first, ...(w.finished && AFTERWARDS[npc.id] ? AFTERWARDS[npc.id] : w.bossDown ? AFTER[npc.id] : LINES[npc.id][Math.min(3, w.player.realm)])] });
}

export interface Objective {
  text: string;
  x: number;
  z: number;
  y: number;
}

/** Where to go for a region, from where the player is: the arena, or the boat on the way there. */
function wayTo(w: World, id: World['region']['id']) {
  const { arena, ferry, onward: boat } = w.region;
  const order = ['valley', 'farbank', 'inkstone'];
  if (id === w.region.id) return { x: arena!.x, y: arena!.top, z: arena!.z };
  const by = boat && order.indexOf(id) > order.indexOf(w.region.id) ? boat : ferry;
  return { x: by.x, y: w.terrain.height(by.x, by.z), z: by.z };
}

/** After the three bosses: their treasures one after another, the brush, the whole word, and dinner. */
export function epilogue(w: World): Objective | null {
  if (w.fallen.size < 3 || w.dined) return null;
  const p = w.player;
  const here = { x: p.x, y: p.y, z: p.z };
  const stall = w.region.id === 'valley';
  if (w.finished) return { text: 'Everyone is hungry. Go down to Aunt Qiu', ...(stall ? { x: 12.8, y: 4, z: 172.2 } : wayTo(w, 'valley')) };
  const homes = ['valley', 'farbank', 'inkstone'] as const;
  const places = { valley: 'the valley', farbank: 'Lantern Gorge', inkstone: 'the Inkstone' };
  const i = homes.findIndex((_, n) => !p.treasures.includes(GIFTS[n].id));
  if (i >= 0) {
    const [g, id] = [GIFTS[i], homes[i]];
    const depth = (g.tier - 1) * 10;
    // Above this the climb itself is the goal, and the panel shows it.
    if (w.deepestAllowed < depth) return null;
    if (id !== w.region.id) return { text: `${g.from} waits in ${places[id]}`, ...wayTo(w, id) };
    if (w.deep === null || w.deep < depth) return { text: `Have ${places[id]} repainted at ${TIERS[g.tier - 1].name} or deeper, and face ${g.from} again`, ...here };
    return { text: `Face ${g.from} again`, ...wayTo(w, id) };
  }
  if (place(p.rank).tier < GIFTS[3].tier - 1) return null;
  if (!readyToWrite(w)) return { text: 'Young Tao has something for you', ...(stall ? { x: -9.2, y: 4, z: 199 } : wayTo(w, 'valley')) };
  return { text: w.written ? 'Finish the word on the first peak' : 'Write the whole word on the first peak', ...wayTo(w, 'valley') };
}

/** To the boat that goes on to the next region, until its boss is beaten too. */
function onward(w: World): Objective | null {
  const boat = w.region.onward;
  return boat && !w.fallen.has(boat.to) ? { text: 'Take the ice boat to the Inkstone', x: boat.x, y: w.terrain.height(boat.x, boat.z), z: boat.z } : null;
}

export function objective(w: World): Objective | null {
  if (w.fallen.size >= 3) return epilogue(w);
  if (w.region.id === 'farbank') {
    const shrine = w.region.shrines[w.goalShrine];
    if (shrine && w.canBreakThrough) return { text: `Meditate at the ${shrine.name} to break through`, x: shrine.x, y: shrine.level, z: shrine.z };
    // The first dark beacon, in the order of the road, that this realm can get to, until the whole sky is back.
    const need = { 3: ECHO.realm, 4: PAINT.realm } as Record<number, number>;
    const dark = (w.region.beacons ?? []).filter((b) => !w.litBeacons.has(b.id) && w.player.realm >= (need[b.id] ?? 0)).sort((a, b) => a.id - b.id)[0];
    return dark ? { text: dark.id === 3 ? 'Step from lamp to lamp, up to the Bell Beacon' : dark.id === 4 ? 'Paint your way up to the Tower Beacon' : `Light the ${dark.name} and paint back the sky`, x: dark.x, y: w.beaconBase(dark) + 3, z: dark.z } : w.fallen.has('farbank') ? onward(w) : { text: 'Face the one who let the tower go dark', x: w.region.arena!.x, y: w.region.arena!.top, z: w.region.arena!.z };
  }
  if (w.region.id === 'inkstone') {
    const shrine = w.region.shrines[w.goalShrine];
    if (w.fallen.has('inkstone')) return null;
    if (shrine) {
      const at = { x: shrine.x, y: shrine.level, z: shrine.z };
      if (w.canBreakThrough) return { text: `Meditate at the ${shrine.name} to break through`, ...at };
      if (shrine.id === 0) return { text: 'Fight your way up the long slope', ...at };
      const p = w.player;
      const { x, z, dx, dz, long } = w.region.run!;
      const down = (x - p.x) * dx + (z - p.z) * dz;
      if (p.y > 36 && p.z < -90 && down > long + 20) return { text: 'Fight your way to the studio', ...at };
      // First to where the ride starts, then to the edge.
      const to = down > -4 && down < long && p.y > 40 ? long : 0;
      const [ax, az] = [x - dx * to, z - dz * to];
      return { text: 'Ride your sword down between the red banners, and leap the crack', x: ax, y: w.terrain.height(ax, az), z: az };
    }
    const first = w.region.sketch![0];
    return w.player.y > 45 ? { text: 'Follow the sketched line up to the light on the ink stick', x: STICK.x, y: STICK.top, z: STICK.z } : { text: 'Ink the sketched line at the edge of the terrace', x: first.ax, y: first.ay, z: first.az };
  }
  if (w.bossDown) {
    const { ferry } = w.region;
    return w.litBeacons.size ? null : { text: 'Take the ferry to the far bank', x: ferry.x, y: w.terrain.height(ferry.x, ferry.z), z: ferry.z };
  }
  if (!w.met && w.player.realm === 0) return { text: 'Speak with Elder Wen in the village', x: 3.5, y: 4, z: 172 };
  const goal = w.region.shrines[w.goalShrine];
  if (!goal) return { text: 'Fly to the unpainted peak', x: PEAK.x, y: PEAK.top, z: PEAK.z };
  const at = { x: goal.x, y: goal.top ?? goal.level, z: goal.z };
  if (w.canBreakThrough) return { text: `Meditate at the ${goal.name} to break through`, ...at };
  const how = [
    'Fight your way through the bamboo forest',
    'Fight your way up the Stairs',
    'Cross the lake, and fight what waits there',
  ][w.player.realm];
  return { text: how, ...at };
}
