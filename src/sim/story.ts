import { PEAK, SHRINES, type Npc } from './level';
import type { World } from './world';

/** What people say, by realm. */
const LINES: Record<Npc['id'], string[][]> = {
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
};

const AFTER = {
  elder: ['Look at it. There is a summit. Someone finished it.', 'It was you, I think. Rest, and then see what lies beyond the frame.'],
  ferryman: ['The far bank is back! There is a whole country over there. I will need a bigger boat.'],
  healer: ['Every lotus in the valley opened at once. I wish you could have seen the village stop and stare.'],
};

export function talk(w: World, npc: Npc) {
  if (npc.id === 'elder') w.met = true;
  w.emit({ type: 'talk', name: npc.name, lines: w.bossDown ? AFTER[npc.id] : LINES[npc.id][w.player.realm] });
}

export interface Objective {
  text: string;
  x: number;
  z: number;
  y: number;
}

export function objective(w: World): Objective | null {
  if (w.bossDown) return null;
  if (!w.met && w.player.realm === 0) return { text: 'Speak with Elder Wen in the village', x: 3.5, y: 4, z: 172 };
  const goal = SHRINES[w.goalShrine];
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
