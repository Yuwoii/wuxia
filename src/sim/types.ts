import type { FateSave } from './fate';
import type { EnemyKind, Region } from './level';
import type { Path, SectId } from './sects';
import type { Step } from './cultivation';
import type { Vessels } from './meridians';
import type { TwistId } from './twists';
import type { TreasureId } from './ending';
import type { GearId, RobeId, SwordId, Tally } from './gear';
import type { Attack, StrikeShape } from './tuning';

export interface Input {
  /** Wanted direction on the ground in world space, length 0..1. */
  mx: number;
  mz: number;
  /** Where the camera looks. Flight follows it. */
  yaw: number;
  pitch: number;
  sprint: boolean;
  /** Faster than the usual run, for as long as it is held. */
  swift?: boolean;
  guard: boolean;
  /** Asks for more time to deflect. */
  ease?: boolean;
  /** Rise while flying. */
  jumpHeld: boolean;
  /** The rest are true only on the tick when pressed. */
  jump: boolean;
  attack: boolean;
  dodge: boolean;
  heal: boolean;
  interact: boolean;
  fly: boolean;
  echo: boolean;
  paint: boolean;
  /** 0 for none, else the technique number. */
  technique: number;
  /** Strike is still down. */
  attackHeld: boolean;
  /** Let loose all Sword Intent. */
  art: boolean;
}

export const idleInput = (): Input => ({
  mx: 0, mz: 0, yaw: 0, pitch: 0, sprint: false, guard: false, jumpHeld: false,
  jump: false, attack: false, dodge: false, heal: false, interact: false, fly: false, echo: false, paint: false, technique: 0, attackHeld: false, art: false,
});

export type PlayerState =
  | 'move' | 'attack' | 'dodge' | 'guard' | 'plunge' | 'land' | 'cast' | 'heal' | 'hurt' | 'fly' | 'ride' | 'echo' | 'meditate' | 'sink' | 'dead'
  | 'flash' | 'rise' | 'air' | 'finish' | 'art' | 'wall' | 'stem';

export interface Player {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  yaw: number;
  grounded: boolean;
  onWater: boolean;
  state: PlayerState;
  /** Seconds in the current state. */
  t: number;
  hp: number;
  qi: number;
  realm: number;
  /** Seconds of fighting for which essence makes foes teach more. */
  glow: number;
  /** Place on the ladder, 0 to 599, and what has been gathered towards the next. */
  rank: number;
  insight: number;
  vessels: Vessels;
  /** Vessels whose great knot works, and the option chosen for each of the WAYS, or -1. */
  circuit: number[];
  ways: number[];
  /** What the three who were spared gave, and the friend. */
  treasures: TreasureId[];
  /** Swords and robes that were earned, the ones in use, and what counts towards the next. */
  earned: GearId[];
  sword: SwordId;
  robe: RobeId;
  tally: Tally;
  /** Seconds that the fifth stroke has been held back. */
  charge: number;
  /** The cut that a dodge has kept, and for how long. */
  chain: number;
  chainFor: number;
  /** Seconds left to begin at the third stroke, and until a heavy blow can floor its owner again. */
  quick: number;
  mountainWait: number;
  /** Seconds since the guard came down. */
  guardRest: number;
  /** A fatal blow has been survived since the last rest. */
  clung: boolean;
  herbs: number;
  combo: number;
  technique: number;
  jumps: number;
  /** Height of the last ground, walls taken to since then, which way the last one faced, and where it is: 1 left, -1 right, 0 ahead. */
  ground: number;
  walls: number;
  wallX: number;
  wallZ: number;
  side: number;
  /** Seconds since the guard went up. */
  guardAge: number;
  /** Whether the guard was held a tick ago. Only a fresh press breaks off a cut. */
  guarding: boolean;
  /** Seconds that the settings add to the moment for a deflection. */
  ease: number;
  /** Riding: seconds left of the moment to leap a gulf, and where that leap comes down. */
  leapFor: number;
  leapX: number; leapY: number; leapZ: number;
  /** Seconds left of that leap, which nothing turns aside. */
  vault: number;
  /** Has come to a gulf, and not to firm ground since. */
  over: boolean;
  /** Seconds that the sword stays still because someone has just knelt before it. */
  stay: number;
  /** Seconds until a guard raised out of a cut lets the sword go again. */
  weave: number;
  /** The form that comes next if that guard throws a blow back, and the seconds left for it. */
  next: number;
  carry: number;
  sprinting: boolean;
  /** The stem of bamboo last held, how high the hands are on it, and how far its tip is pulled. */
  stem: number;
  hold: number;
  bendX: number;
  bendZ: number;
  /** Thrown by a stem and not yet down, and the stem that the throw goes to, or -1. */
  flung: boolean;
  bough: number;
  /** 0..1, how far a run has gathered into the swift step. */
  swift: number;
  /** Seconds left in which an early press still counts. */
  wantJump: number;
  wantAttack: number;
  wantDodge: number;
  coyote: number;
  /** Seconds left before still water stops holding the player up. */
  float: number;
  dodgeWait: number;
  /** Where the current dodge began. */
  fromX: number;
  fromZ: number;
  /** Seconds left in which a strike flashes to the enemy that was dodged, and until the next Ink Shadow. */
  flash: number;
  mark: number;
  shadowWait: number;
  /** Seconds that Strike has been down. */
  held: number;
  /** Cuts made since leaving the ground. */
  air: number;
  /** Heads trodden on since then. */
  heads: number;
  /** The enemy whose head the next step is meant for, or 0. */
  glide: number;
  finishWait: number;
  /** Sword Intent, 0 to 100. */
  intent: number;
  /** Seconds until the next step to a lamp, and the next painted bridge. */
  echoWait: number;
  paintWait: number;
  /** Seconds left in which nothing can hurt. */
  safeTime: number;
  /** The current cut or technique has already taken effect. */
  done: boolean;
}

export type EnemyState = 'idle' | 'chase' | 'windup' | 'recover' | 'stagger' | 'lifted' | 'yield' | 'dead';

export interface Enemy {
  id: number;
  kind: EnemyKind;
  /** Later regions have tougher enemies. */
  tier: number;
  /** Place on the ladder. Damage both ways follows the difference to the player's. */
  rank: number;
  maxHp: number;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  yaw: number;
  homeX: number; homeY: number; homeZ: number;
  state: EnemyState;
  t: number;
  hp: number;
  poise: number;
  attack: Attack | null;
  /** How long the current windup takes. */
  windup: number;
  rest: number;
  strafe: number;
  alert: boolean;
  /** Seconds left in which it keeps its balance better, after kneeling. */
  steady: number;
  /** Only lines, except around the moment it strikes and while it reels. */
  outline: boolean;
  /** How much its health was brought up to the player's realm. */
  tough: number;
  /** How much its blows were brought up to the player's realm. */
  brawn: number;
  /** Seconds of forward dash left. */
  dash: number;
  /** Where a leap starts and ends. */
  leap?: { x: number; z: number; toX: number; toZ: number };
  /** Has given up and is on the way out, and then is out of the picture. */
  leaving?: boolean;
  /** Was the last standing of a band when he gave up, and waits a while for an answer. */
  last?: boolean;
  /** Why he begs, for whoever decides what comes of it. */
  why?: string;
  /** 0 to 100, how cold: half its pace from 50, and frozen at 100. */
  chill?: number;
  gone?: boolean;
}

/** A coming hit, drawn on the ground until it lands. */
export interface Strike {
  id: number;
  shape: StrikeShape;
  x: number; y: number; z: number;
  yaw: number;
  size: number;
  spread: number;
  t: number;
  warn: number;
  damage: number;
  heavy: boolean;
  owner: number;
  kind: 'blade' | 'lightning' | 'brush';
}

export interface Shot {
  id: number;
  kind: 'arrow' | 'orb' | 'crescent' | 'sword';
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  friendly: boolean;
  damage: number;
  poise: number;
  radius: number;
  life: number;
  hit: number[];
  /** A Crescent of the player's that a way may change: on its way out, coming back, or resting. */
  way?: 'out' | 'back' | 'rest';
  every?: number;
}

/** A bridge of ink, straight from a to b. It can be stood on and never stops anyone. */
export interface Painted {
  id: number;
  ax: number; ay: number; az: number;
  bx: number; by: number; bz: number;
  length: number;
  t: number;
  /** Seconds until it runs, when not the usual. */
  life?: number;
  /** The sketched line it follows, if any. */
  line?: number;
}

export type GameEvent =
  | { type: 'swing'; combo: number }
  | { type: 'hit'; x: number; y: number; z: number; damage: number; /** Damage in the might of the ladder. */ shown: number; heavy: boolean; enemy: number; killed: boolean; by: Player }
  | { type: 'pass'; enemy: number }
  | { type: 'shadow'; x: number; y: number; z: number; yaw: number; enemy: number }
  | { type: 'flash'; x: number; y: number; z: number; toX: number; toY: number; toZ: number }
  | { type: 'duel'; id: string } | { type: 'duelWon'; id: string; first: boolean } | { type: 'duelLost'; id: string }
  | { type: 'sweep' } | { type: 'leaves'; x: number; z: number; yaw: number }
  | { type: 'wall'; side: number } | { type: 'rise' } | { type: 'lifted'; enemy: number } | { type: 'air'; combo: number } | { type: 'tread'; enemy: number }
  | { type: 'finish'; enemy: number } | { type: 'finished'; enemy: number; x: number; y: number; z: number }
  | { type: 'art' } | { type: 'artWave'; n: number } | { type: 'artEnd' } | { type: 'intentFull' }
  | { type: 'hurt'; damage: number; /** By lightning. */ sky?: boolean }
  | { type: 'block' } | { type: 'deflect'; x: number; y: number; z: number; /** Whose blow it was. */ enemy?: number; sky?: boolean }
  | { type: 'jump'; second: boolean } | { type: 'land'; speed: number } | { type: 'plunge' }
  | { type: 'dodge' } | { type: 'splash'; x: number; z: number } | { type: 'sink' }
  | { type: 'cast'; technique: number } | { type: 'ripple'; x: number; y: number; z: number } | { type: 'inkburst'; x: number; y: number; z: number }
  | { type: 'heal' } | { type: 'noQi' }
  | { type: 'herb'; id: number } | { type: 'lotus'; id: number }
  | { type: 'essence'; amount: number } | { type: 'full' }
  | { type: 'windup'; enemy: number; name: string }
  | { type: 'strike'; strike: Strike }
  | { type: 'shoot'; kind: Shot['kind'] }
  | { type: 'alert'; enemy: number }
  | { type: 'stagger'; enemy: number }
  | { type: 'rest'; shrine: number }
  | { type: 'tribulation'; gate: boolean } | { type: 'tribulationFailed' }
  | { type: 'breakthrough'; realm: number }
  | { type: 'insight'; amount: number } | { type: 'rankUp'; rank: number; step: Step } | { type: 'gate' }
  | { type: 'repaint'; depth: number | null; twist: TwistId | null; fresh: boolean } | { type: 'deeper'; depth: number }
  | { type: 'fly'; on: boolean } | { type: 'ride'; on: boolean } | { type: 'launch'; speed: number }
  | { type: 'echo'; x: number; y: number; z: number; toX: number; toY: number; toZ: number } | { type: 'echoed' }
  | { type: 'paint'; bridge: Painted } | { type: 'faded'; bridge: Painted }
  | { type: 'bossStart' } | { type: 'bossPhase'; phase: number } | { type: 'bossDown' }
  | { type: 'talk'; name: string; han: string; lines: string[] }
  | { type: 'read'; id: string; first: boolean }
  | { type: 'notice'; text: string } | { type: 'swift' } | { type: 'stem'; stem: number } | { type: 'fling'; stem: number } | { type: 'yield'; enemy: number; text: string } | { type: 'waited'; enemy: number } | { type: 'spared'; enemy: number; by: Player; text: string }
  | { type: 'depart'; to: Region['id'] } | { type: 'travel'; region: Region['id'] }
  | { type: 'beacon'; id: number; x: number; y: number; z: number }
  | { type: 'offer' } | { type: 'born'; blood: string } | { type: 'path'; path: Path } | { type: 'sect'; id: SectId; how: 'won' | 'bribed' | 'lost' | 'settled' | 'expelled' }
  | { type: 'bout'; kind: 'trial' | 'rival' | 'demon' } | { type: 'demon'; how: 'owned' | 'struck' } | { type: 'envy'; what: 'cloud' | 'breaks' | 'called' | 'done' | 'clean' }
  | { type: 'frost'; x: number; y: number; z: number; r: number; great: boolean } | { type: 'frozen'; x: number; y: number; z: number; /** 0 for the player. */ enemy: number }
  | { type: 'chime'; x: number; y: number; z: number; notes: number } | { type: 'yong'; x: number; y: number; z: number }
  | { type: 'earned'; id: GearId } | { type: 'treasure'; id: TreasureId } | { type: 'write'; stroke: number } | { type: 'stroke'; n: number } | { type: 'oldSelf'; n: number; down: boolean } | { type: 'whole' } | { type: 'dinner' }
  | { type: 'died' } | { type: 'respawn' };

export interface Save {
  version: 1;
  realm: number;
  /** From before realms went by rank. Not read any more. */
  essence?: number;
  herbs: number;
  shrine: number;
  lotuses: number[];
  bossDown: boolean;
  met: boolean;
  time: number;
  /** Missing in saves from before there was a second region. */
  region?: Region['id'];
  beacons?: number[];
  /** Regions whose boss is beaten, besides the valley. */
  fallen?: Region['id'][];
  /** Books won from hidden masters. */
  manuals?: string[];
  /** Inscriptions that have been read. */
  read?: string[];
  /** The ladder. Missing in saves from before there was one. */
  rank?: number;
  insight?: number;
  vessels?: Vessels;
  /** Levels deep that beaten regions are painted, or null for as they were. */
  depth?: number | null;
  circuit?: number[];
  ways?: number[];
  twist?: TwistId | null;
  /** The last few paintings, as region and twist. */
  recent?: string[];
  fresh?: boolean;
  /** The deepest level at which each region's boss was beaten. */
  deepest?: Partial<Record<Region['id'], number>>;
  /** Birth, body, karma and house. Missing in saves from before there were any. */
  fate?: Partial<FateSave>;
  /** The four treasures, and how far the end of the story has got. */
  treasures?: string[];
  earned?: string[];
  sword?: string;
  robe?: string;
  written?: number;
  faced?: number;
  finished?: boolean;
  dined?: boolean;
}
