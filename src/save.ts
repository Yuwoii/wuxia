import type { Save } from './sim/types';
import type { Settings } from './ui';

const GAME = 'unpainted-peak/save';
const PREFS = 'unpainted-peak/settings';

// Storage can be missing or blocked, in which case the game simply forgets.
function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* nothing to do */
  }
}

export function loadGame(): Save | null {
  const s = read<Save>(GAME);
  return s?.version === 1 ? s : null;
}
export const saveGame = (s: Save) => write(GAME, s);
export const loadSettings = (): Settings => ({ volume: 0.8, speed: 1, invert: false, ease: matchMedia('(pointer: coarse)').matches, numbers: true, quality: 'auto', ...read<Partial<Settings>>(PREFS) });
export const saveSettings = (s: Settings) => write(PREFS, s);
