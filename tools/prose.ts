/** Lists lines that sound like docs/WRITING.md's "tells". Candidates only: a person decides. `npx tsx tools/prose.ts src/lore/*.ts` */
import { readFileSync } from 'node:fs';

const TELLS: [string, RegExp][] = [
  ['not X but Y', /\bnot (just|only|merely)\b|\bis no [a-z]+[.,]|\bdoes not [^.]{2,50}\. It [a-z]+s?\b|\bis not [^.]{2,40}\. (It|He|She) is\b/i],
  ['one thing is another', /\bis (only|merely|just) an? \w+[:.,]|\bis what [a-z ]{3,30}\bis\b/i],
  ['clever last line', /[.!?] (It|He|She|They|Nobody|Everyone|So|Try|That|This|Both)\b[^.!?]{2,34}[.]["']?$/],
  ['mirror', /\b(\w{4,}) [^.]{0,30}, and (none|nothing|no \w+|not)\b|\bneither\b.*\bnor\b/i],
  ['punctuation', /—|;/],
  ['worn word', /\b(tapestry|testament|whispers? of|dances?|echo(es)? of|delve|weave[sd]?)\b/i],
];

let found = 0;
for (const file of process.argv.slice(2)) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (/^\s*(\*|\/\/|\/\*)/.test(line)) return;
    // Quoted texts of a few words or more. In CSV, whole cells.
    const texts = file.endsWith('.ts') ? [...line.matchAll(/'((?:[^'\\]|\\.){20,})'/g)].map((m) => m[1].replace(/\\'/g, '\'')) : [line];
    for (const text of texts) {
      const why = TELLS.filter(([, re]) => re.test(text)).map(([name]) => name);
      if (why.length) {
        found++;
        console.log(`${file}:${i + 1} [${why.join(', ')}] ${text}`);
      }
    }
  });
}
console.log(`${found} to look at.`);
