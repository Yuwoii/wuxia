import { dist2 } from './math';
import { TRIBULATION } from './tuning';
import type { Tribulation, World } from './world';

/** The gates between tiers (破關). Each is a storm with a shape of its own, put together from a few that can be read. */

type Shape = 'chase' | 'ring' | 'line' | 'wall' | 'spiral' | 'tiles' | 'echo' | 'closing' | 'mirror';

export interface Trial {
  han: string;
  name: string;
  hint: string;
  shapes: Shape[];
  /** Seconds between two shapes, at the start and at the end. */
  gap: [number, number];
  /** Struck ground burns once more. */
  hot?: boolean;
  /** The storm draws in to this share of its circle. */
  shrink?: number;
  /** One shape after the other, instead of any at any time. */
  turns?: boolean;
}

/** One for each tier that can be broken into, so the first is the gate of the second tier. */
export const TRIALS: Trial[] = [
  { han: '初雷', name: 'First Thunder', hint: 'Lightning strikes where you stand. Deflect a bolt to shorten the storm.', shapes: ['chase'], gap: [1.1, 0.75] },
  { han: '合圍', name: 'The Circle Closes', hint: 'The safe circle shrinks. Stay near the middle.', shapes: ['chase', 'ring'], gap: [1.2, 0.85], shrink: 0.6 },
  { han: '焦土', name: 'Scorched Ground', hint: 'Ground that was struck burns a second time. Do not step back onto it.', shapes: ['chase'], gap: [1.05, 0.75], hot: true },
  { han: '雷牆', name: 'Wall of Thunder', hint: 'A wall of lightning crosses the circle. Run through the gap.', shapes: ['wall'], gap: [1.75, 1.35] },
  { han: '盤龍', name: 'Coiled Dragon', hint: 'Lightning spirals out from the middle. Run in the same direction.', shapes: ['spiral', 'chase'], gap: [1.5, 1.1] },
  { han: '棋局', name: 'The Chessboard', hint: 'Lightning strikes every second square, then the others. Change squares in between.', shapes: ['tiles'], gap: [1.6, 1.25] },
  { han: '回聲', name: 'The Echo', hint: 'Lightning strikes where you were a moment ago. Keep running and do not turn back.', shapes: ['echo', 'chase'], gap: [0.75, 0.5] },
  { han: '收網', name: 'Drawing the Net', hint: 'Rings of lightning close in on the middle. Leave through the gap in each ring.', shapes: ['closing'], gap: [1.9, 1.5] },
  { han: '九轉', name: 'Nine Turns', hint: 'All the storms so far, one after another.', shapes: ['chase', 'ring', 'wall', 'spiral', 'tiles', 'echo', 'closing', 'line', 'chase'], gap: [1.45, 1.2], turns: true },
  { han: '對影', name: 'Facing Your Shadow', hint: 'Every bolt also strikes on the opposite side of the circle.', shapes: ['mirror', 'line'], gap: [1.05, 0.75] },
  { han: '石門', name: 'The Stone Gate', hint: 'Walls of lightning, while the safe circle shrinks.', shapes: ['wall', 'chase'], gap: [1.5, 1.15], shrink: 0.7 },
  { han: '龍尾', name: "The Dragon's Tail", hint: 'Lightning spirals out from the middle, and the struck ground burns a second time.', shapes: ['spiral'], gap: [1.7, 1.35], hot: true },
  { han: '亂局', name: 'The Broken Chessboard', hint: 'Lightning strikes in squares and also follows your steps.', shapes: ['tiles', 'echo'], gap: [1.3, 1] },
  { han: '天羅', name: 'Net of Heaven', hint: 'Closing rings with one gap each, and lines of lightning between them.', shapes: ['closing', 'line'], gap: [1.6, 1.25] },
  { han: '海嘯', name: 'Thunder Tide', hint: 'Walls of lightning, one after another, with lines between them.', shapes: ['wall', 'wall', 'line'], gap: [1.35, 1] },
  { han: '雙龍', name: 'Twin Dragons', hint: 'One storm spirals outwards while another follows your steps.', shapes: ['spiral', 'echo', 'mirror'], gap: [1.2, 0.9] },
  { han: '方寸', name: 'One Square Inch', hint: 'The safe circle shrinks to less than half. Keep moving in what is left.', shapes: ['chase', 'ring', 'echo'], gap: [1, 0.75], shrink: 0.45 },
  { han: '紙背', name: 'The Burning Chessboard', hint: 'Lightning strikes in squares, and every square burns a second time.', shapes: ['tiles', 'mirror'], gap: [1.6, 1.3], hot: true },
  { han: '百川', name: 'A Hundred Rivers', hint: 'All the storms again, one after another and faster.', shapes: ['wall', 'echo', 'spiral', 'mirror', 'tiles', 'chase', 'closing', 'line'], gap: [1.2, 0.9], turns: true },
];

export const HOT = 0.55;
/** Share of the player's health that a bolt takes at the first gate, and what each later gate adds. */
export const BITE = [0.22, 0.013];

/** One tick of a gate's storm. The world keeps the time and the circle. */
export function stepTrial(w: World, tr: Tribulation, radius: number) {
  const p = w.player;
  const trial = TRIALS[tr.trial];
  const s = w.region.shrines[tr.shrine];
  tr.trail.push({ x: p.x, z: p.z });
  if (tr.trail.length > 66) tr.trail.shift();
  if (tr.t < tr.next || tr.t >= tr.dur - TRIBULATION.warn - 0.2) return;
  const [slow, fast] = trial.gap;
  tr.next = tr.t + slow + (fast - slow) * (tr.t / tr.dur);
  const shape = trial.shapes[trial.turns ? tr.count % trial.shapes.length : Math.floor(w.rng() * trial.shapes.length)];
  tr.count++;
  const bolt = (x: number, z: number, warn = 1, r = 2.3) => {
    if (dist2(x, z, s.x, s.z) > radius + 2.5) return;
    const strike = { shape: 'circle' as const, x, y: w.floor(x, z, p.y + 3), z, yaw: 0, spread: 0, damage: Math.round(w.realm.hp * (BITE[0] + BITE[1] * tr.trial)), heavy: false, owner: 0, kind: 'lightning' as const };
    w.addStrike({ ...strike, size: r, warn });
    if (trial.hot) w.addStrike({ ...strike, size: r * 0.85, warn: warn + 1.3, damage: Math.round(strike.damage * HOT) });
  };
  const turn = w.rng() * Math.PI * 2;
  switch (shape) {
    case 'chase': {
      const lead = w.rng() < 0.5 ? 0.6 : 0;
      bolt(p.x + p.vx * lead, p.z + p.vz * lead, TRIBULATION.warn, TRIBULATION.strikeRadius);
      break;
    }
    case 'ring':
      for (let i = 0; i < 6; i++) bolt(p.x + Math.sin(turn + (i / 6) * 6.283) * 6, p.z + Math.cos(turn + (i / 6) * 6.283) * 6, 1.25, 2.1);
      break;
    case 'line':
      for (let i = -4; i <= 4; i++) bolt(s.x + Math.sin(turn) * i * 3.6, s.z + Math.cos(turn) * i * 3.6, 1.1 + (i + 4) * 0.07, 2);
      break;
    case 'wall': {
      // Rows that cross the circle one after the other, with a gap two bolts wide.
      const [fx, fz] = [Math.sin(turn), Math.cos(turn)];
      const gap = Math.floor(w.rng() * 5) - 2;
      for (let row = -2; row <= 2; row++) for (let i = -4; i <= 4; i++) {
        if (i === gap || i === gap + 1) continue;
        bolt(s.x + fx * row * 5.4 + fz * i * 3.7, s.z + fz * row * 5.4 - fx * i * 3.7, 1.15 + (row + 2) * 0.26, 1.95);
      }
      break;
    }
    case 'spiral':
      for (let i = 0; i < 15; i++) {
        const a = turn + i * 0.72;
        bolt(s.x + Math.sin(a) * (1 + i * 0.95), s.z + Math.cos(a) * (1 + i * 0.95), 0.95 + i * 0.07, 2.1);
      }
      break;
    case 'tiles': {
      const odd = tr.count % 2;
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if ((i + j + 8) % 2 === odd) bolt(s.x + i * 4.6, s.z + j * 4.6, 1.2, 2.25);
      break;
    }
    case 'echo': {
      const was = tr.trail[0];
      bolt(was.x, was.z, 0.75, 2.4);
      bolt(p.x, p.z, 1, 2.2);
      break;
    }
    case 'closing': {
      // The middle is struck last, so the way out is through the gaps. They turn a little from ring to ring, slowly enough to walk with them.
      for (let ring = 0; ring < 3; ring++) {
        const r = 12 - ring * 4;
        const n = Math.round((r * 6.283) / 3.9);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * 6.283;
          if (Math.cos(a - ring * 0.35) > 1 - 6 / r / 2.6) continue;
          bolt(s.x + Math.sin(turn + a) * r, s.z + Math.cos(turn + a) * r, 1.15 + ring * 0.4, 1.95);
        }
      }
      bolt(s.x, s.z, 2.35, 3.2);
      break;
    }
    case 'mirror':
      bolt(p.x, p.z, 0.95, 2.5);
      bolt(2 * s.x - p.x, 2 * s.z - p.z, 0.95, 2.5);
      bolt(s.x + (p.z - s.z), s.z - (p.x - s.x), 1.2, 2.5);
      bolt(s.x - (p.z - s.z), s.z + (p.x - s.x), 1.2, 2.5);
      break;
  }
}

/** How wide the circle is by now. */
export const trialRadius = (tr: Tribulation, full: number) => full * (1 - (1 - (TRIALS[tr.trial].shrink ?? 1)) * Math.min(1, tr.t / (tr.dur * 0.7)));
