import { STICK } from './inkstone';
import { PEAK, type Npc } from './level';
import { ECHO, PAINT } from './tuning';
import type { World } from './world';

/** What people say, by realm. */
const LINES: Record<string, string[][]> = {
  elder: [
    ['The peak has been blank since before my grandmother was born. Now the blank is spreading.', 'Bandits hold the bamboo road, and beasts have come down from the hills. Fight, gather lotus, fill yourself with essence.', 'When you are full to the brim, sit at the Bamboo Shrine, north-west of here. The sky will object. Do not stand still.'],
    ['You walk like something the wind forgot to carry off. Good.', 'Climb the Stairs, north of the bamboo. The Cliff Shrine waits on the last step.'],
    ['I watched a heron cross the lake and wondered whether you were lighter. You are.', 'Run, and the water will hold you. Stop, and it will not. The Island Shrine is east.'],
    ['So the old sword listens to you. Then you can go where the painter never did.', 'Fly to the blank peak. Whoever stands there is rubbing us out, one stroke at a time.'],
  ],
  ferryman: [
    ['No crossings today. The far bank was there yesterday. This morning, just paper.', 'Tip for a porter: when a foe marks the ground, be somewhere else. Or raise your blade at the last moment and throw it back.'],
    ['Those rooftops again? My wife says there is a lotus on the inn. I say mind the tiles.'],
    ['Forty years I have rowed that lake, and you just run across it.'],
    ['Is that a sword you are standing on? Well. That is me out of work.'],
  ],
  healer: [
    ['Green herbs close wounds. They grow back whenever you rest at a shrine.', 'White lotus is another matter. Each holds years of essence, and none grows twice.'],
    ['Lotus likes lonely places. Rooftops. Ledges. Look up more often.'],
    ['Your pulse is slow as a lake in winter. I would worry, in anyone else.'],
    ['There are rocks in the sky east of the peak. Something white grows there.'],
  ],
  cook: [
    ['Noodles, two coppers! No? You have the look of someone about to do something foolish. Eat first.'],
    ['Was that you on my roof? You owe me three tiles.'],
    ['Wet footprints all the way up from the river, and no boat. I am not asking.'],
    ['If you fly over the stall again, mind the broth.'],
  ],
  watchman: [
    ['Past this gate, two in straw hats, and more beyond. They raise the blade before they swing. That is when you move.'],
    ['Quiet on the road since you went up it. I slept a whole hour.'],
    ['I used to count the pillars at night. There is one fewer than last week.'],
    ['I saw a sword cross the moon with somebody on it. I wrote it down as weather.'],
  ],
  porter: [
    ['You left your carrying pole by the jetty. Are you not coming back to work?', 'I will hold your place. A month. Perhaps two.'],
    ['Teach me the jump. Only the first half of it.'],
    ['I tried it. On the water. I am still drying.'],
    ['When you get up there, look down. I will be the one waving.'],
  ],
  weaver: [
    ['I dyed this blue this morning. By noon one corner was white again. The dye is good. It is the world that is running.'],
    ['Your hem is in rags. Bring it by when you are finished being chased.'],
    ['White is spreading in the cloth. Slower on the days you win, I think.'],
    ['Red ribbon, blue robe. If you must be the last thing painted, you will at least be seen.'],
  ],
};

const AFTER: Record<string, string[]> = {
  elder: ['Look at it. There is a summit. Someone finished it.', 'It was you, I think. Rest, and then see what lies beyond the frame.'],
  ferryman: ['The far bank is back! There is a whole country over there. I will need a bigger boat.'],
  healer: ['Every lotus in the valley opened at once. I wish you could have seen the village stop and stare.'],
  cook: ['Sit. Eat. No coppers today. Tomorrow, two coppers.'],
  watchman: ['All the pillars are back. I counted twice, and there is one I do not know.'],
  porter: ['I waved! Did you see? I waved the whole time.'],
  weaver: ['The blue is holding. Look at it. It is holding.'],
};

export function talk(w: World, npc: Npc) {
  if (npc.id === 'elder') w.met = true;
  if (npc.after && w.fallen.has(w.region.id)) {
    w.emit({ type: 'talk', name: npc.name, lines: npc.after });
    return;
  }
  if (npc.talks) {
    const n = w.talked.get(npc.id) ?? 0;
    w.talked.set(npc.id, n + 1);
    w.emit({ type: 'talk', name: npc.name, lines: npc.talks[Math.min(n, npc.talks.length - 1)] });
    return;
  }
  w.emit({ type: 'talk', name: npc.name, lines: w.bossDown ? AFTER[npc.id] : LINES[npc.id][Math.min(3, w.player.realm)] });
}

export interface Objective {
  text: string;
  x: number;
  z: number;
  y: number;
}

/** To the boat that goes on to the next region, until its boss is beaten too. */
function onward(w: World): Objective | null {
  const boat = w.region.onward;
  return boat && !w.fallen.has(boat.to) ? { text: 'Take the ice boat to the Inkstone', x: boat.x, y: w.terrain.height(boat.x, boat.z), z: boat.z } : null;
}

export function objective(w: World): Objective | null {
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
      return { text: shrine.id === 0 ? 'Gather essence on the way up the long slope' : 'Ride down from the shoulder, leap the crack, and gather essence at the studio', ...at };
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
    'Gather essence in the bamboo forest',
    'Gather essence and climb the Stairs',
    'Gather essence and cross the lake',
  ][w.player.realm];
  return { text: how, ...at };
}
