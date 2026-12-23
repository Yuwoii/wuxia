/**
 * Words of the tables that differ from the browser game. In Unreal the world is real and no longer a painted scroll (phish, 2026-12-23),
 * while the browser game is on hold and keeps its texts. docs/LORE.md says why, under "Words that change for Unreal". Rules and numbers are never changed here.
 */
type Words = Record<string, Record<string, string>>;

/** By table, then by the row's Name, then by column. */
export const WORLD: Record<string, Words> = {
  tiers: {
    Tier20: { Says: 'Nothing stands above you, and time cannot touch you. Your name may stand on the stone of the Sword Saint.' },
  },
  twists: {
    splash: { Han: '散霧', Title: 'Splitting Mist', Rule: 'Every enemy you kill splits into 2 small mistlings' },
  },
  foes: {
    wolf: { Han: '蒼狼', Title: 'Pale wolf' },
    shade: { Title: 'Pale shade' },
    moth: { Han: '燈蛾', Title: 'Lamp moth' },
    draft: { Han: '殘影', Title: 'Echo' },
    blot: { Han: '霧魅', Title: 'Mist wraith' },
    droplet: { Han: '霧滴', Title: 'Mistling' },
  },
  treasures: {
    paper: {
      Han: '白鱗', Title: 'White Scale', After: 'a rematch in the valley, reclaimed at the fifth tier or deeper',
      Lines: 'Your cultivation has grown, young hero. I am no longer your match.\nI hid this scale for sixty years. The White opens before whoever carries it. Ask Wen where I got it.',
    },
    soot: {
      Han: '長明燈', Title: 'Ever-Burning Lamp', After: 'a rematch in the gorge, reclaimed at the seventh tier or deeper',
      Lines: 'I slept for three days, and then I swept the tower. I found this lamp behind the oil jars.\nMy father says that it has never gone out, not even in the White. Please take it. It is dark where you are going.',
    },
    stone: {
      Han: '真本', Title: 'True Page', After: 'a rematch on the Black Rock, reclaimed at the ninth tier or deeper',
      Lines: 'You used a move that I had never seen, and I did not copy it. I only watched.\nI have compared the ink on both chronicles. This is the page that was written first. Show it to Elder Wen.',
    },
    brush: {
      Title: 'Mended Carrying Pole',
      Lines: 'You are back! Bad news first. Your old pole split under the load.\nSo I had the smith put iron round it. It will hold now. We have something heavy to carry up that mountain, my friend.',
    },
  },
};

export function inWorld<R extends { Name: string }>(table: string, rows: R[]): R[] {
  const words = WORLD[table];
  for (const name of Object.keys(words)) if (!rows.some((r) => r.Name === name)) throw new Error(`${table} has no row ${name}`);
  return rows.map((r) => ({ ...r, ...words[r.Name] }));
}
