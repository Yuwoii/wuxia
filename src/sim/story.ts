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
    ['Young one, put down your pole for a moment. Do you see that mountain? It has no summit.', 'Seven hundred years ago a master painted this whole world, and left the summit unfinished. Now someone up there is erasing what he painted. Village after village turns white.', 'This old man is the last elder of the House of Yong. Our sword art has eight strokes, and each of them opens a realm of cultivation.', 'You have good bones. Defeat the bandits on the bamboo road and gather lotus. When your qi is full, meditate at the Bamboo Shrine. Heaven will send its lightning to test you, so keep moving.'],
    ['You have broken through already? It took me two years! Your steps are as light as a cloud now.', 'Climb the Stairs, north of the bamboo. You will find the Cliff Shrine at the top. My teacher needed nine years to get there.'],
    ['I saw you cross the lake without wetting your shoes. The third realm! The House of Yong has not had such a disciple in a hundred years.', 'The water carries you only while you run. Go east, to the Island Shrine, and break through again.'],
    ['The old sword answers your call. Now you can fly, and reach the unpainted peak.', 'The man up there is Abbot Suchen of the White Void Temple. He was my best friend. We drank tea together every Double Ninth.', 'I could not bring myself to fight him, and so many have paid for it. Go, child. Stop him. If you can, spare his life.'],
  ],
  ferryman: [
    ['No crossings today. The far bank is gone. I have rowed this river for forty years, and yesterday it was still there!', 'Listen, young hero. When a red mark appears on the ground, get away from it. If you are brave, raise your sword at the last moment and deflect the blow.'],
    ['Was that you, jumping over the roofs? My wife says that there is a white lotus on top of the inn. Bring it down, before she sends me up there.'],
    ['You ran across the river! Forty years I have rowed this boat, and you simply run across!', 'Can you teach that to an old man? No? I thought so.'],
    ['A flying sword! My grandfather swore that he saw one once, and we all laughed at him.', 'If you get tired up there, my boat is always ready for you.'],
  ],
  healer: [
    ['Give me your wrist. Your pulse is strong, but you have not eaten since yesterday.', 'Pick the green herbs when you see them. They close wounds, and they grow back while you rest at a shrine. White lotus is far more precious. Each one holds years of essence, and it blooms only once.'],
    ['White lotus grows in high and lonely places, on rooftops and cliffs. With your lightness skill you can reach them now.'],
    ['Your heart beats only ten times a minute! If I did not know that you cultivate, I would call for a coffin.', 'Fewer people come to me hurt since you took up the sword. Thank you.'],
    ['There are floating rocks east of the peak, and I am sure that I saw lotus on them. You can fly there now. Please be careful.'],
  ],
  cook: [
    ['Noodles, two coppers! Wait, are you going out there to fight? Then sit down and eat first. No one goes into the martial world on an empty stomach.', 'Do not bite the noodle through! A long noodle means a long life.'],
    ['So it was you on my roof last night! You owe me three tiles, young hero.'],
    ['You are soaked to the knees. Drink this ginger broth before you catch a cold.'],
    ['Everybody saw you fly over the market! My nephew wants to become a swordsman now. His mother blames you.', 'That abbot used to eat here, you know. A quiet man, always polite. What happened to him?'],
  ],
  watchman: [
    ['The air is dry, mind your fires! Oh, it is you, young hero.', 'Two bandits of the White Sleeve Gang are waiting outside this gate, and there are more in the forest. Watch their blades. They raise them before they strike.'],
    ['The road has been quiet since you went up there. I slept for two whole hours last night. Please do not tell Elder Wen.'],
    ['I count the stone pillars every night. Last night there were five at the second watch, and only four at the third. The white is coming closer.'],
    ['I saw someone fly across the moon on a sword last night! That was you, was it not? Nobody believes me.'],
  ],
  porter: [
    ['You left your pole at the jetty! Are you really going to become a swordsman, my friend?', 'Then I will carry your loads for you. But when you are a great hero, you owe me a big dinner!'],
    ['Teach me how to jump like that! Please!', 'Did you see the shoulders of those bandits? They were porters like us, up in the valley. The white took their villages.'],
    ['I tried to run on the water, too. I got two steps. My clothes are still wet.'],
    ['You are really going up there? Then come back alive. You still owe me that dinner!'],
  ],
  weaver: [
    ['I dyed this cloth blue this morning, and by noon one corner had turned white. It is not the dye. The white is reaching our village.'],
    ['Your robe is torn already? Bring it here tonight, and I will mend it. A hero should not look like a beggar.'],
    ['The white in the cloth spreads more slowly on days when you win a fight. I am sure of it. Please keep winning.'],
    ['I put the red ribbon on your robe so that we can see you from down here. The whole village will be watching.'],
  ],
};

/** Once the abbot has fallen. */
const AFTER: Record<string, string[]> = {
  elder: ['Look at it, child! The mountain has its summit again. In seven hundred years no one could do it.', 'And you spared Suchen. He came to my door this morning and could not say a word. I put the kettle on.', 'Rest now. Then take the ferry. There are lands beyond the river that need a hero like you.'],
  ferryman: ['The far bank is back! There is a whole town over there, with thousands of lamps!', 'Get in, young hero. You will never pay on my boat again.'],
  healer: ['Every lotus in the valley opened this morning, all at once. The whole village came out to look.', 'The sick are getting up from their beds. I have never seen anything like it.'],
  cook: ['Here is our hero! Sit down, sit down! Today you eat for free, and I will not hear a word about the tiles.'],
  watchman: ['All five pillars are standing again. I counted them three times!', 'I have written your name in the watch book. My grandchildren will read it.'],
  porter: ['I saw it! I saw the light on the peak, and I shouted until I lost my voice!', 'The White Sleeves came down this morning with their hats in their hands. They want to be porters again. The gang gave every one of them a pole.'],
  weaver: ['The blue is holding! Look, not one white thread in it!', 'I have not slept for five days. Now I will.'],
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
