import { BRUSH } from '../lore/brush';

/** The brush font. It comes with the page, since few phones have one of their own. */

export const FAMILY = 'Brush';
export const STACK = `${FAMILY}, "Kaiti SC", "STKaiti", "KaiTi", "Noto Serif CJK TC", "Songti TC", serif`;

const waiting: (() => void)[] = [];
let ready = false;

const range = (chars: string) => [...chars].map((c) => `U+${c.codePointAt(0)!.toString(16)}`).join(', ');
const faces = BRUSH.map((b) => new FontFace(FAMILY, `url(data:font/woff2;base64,${b.woff2}) format("woff2")`, { unicodeRange: range(b.chars) }));

for (const f of faces) document.fonts.add(f);
/** Settles when the font can be used, or when it is clear that it cannot. */
export const brushReady = Promise.allSettled(faces.map((f) => f.load())).then(() => {
  ready = true;
  for (const draw of waiting.splice(0)) draw();
});

/** Draws now, and once more with the right font if that is still on its way. */
export function withBrush(draw: () => void) {
  draw();
  if (!ready) waiting.push(draw);
}
