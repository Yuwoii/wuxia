"""Cuts the brush font down to the Chinese that the game uses: python3 tools/font.py <folder>

The folder holds YujiBoku-Regular.ttf and LXGWWenKaiTC-Bold.ttf, both from github.com/google/fonts (SIL Open Font License).
The second fills in the few characters that the first does not have. Needs fonttools and brotli.
Run it again whenever a test says that a character is missing.
"""
import base64
import pathlib
import re
import sys
from io import BytesIO

from fontTools import subset
from fontTools.ttLib import TTFont

root = pathlib.Path(__file__).parent.parent
out = root / 'src/lore/brush.ts'
text = ''.join(p.read_text('utf8') for p in sorted((root / 'src').rglob('*.ts')) if p != out and 'beasts' not in p.parts)  # The beasts are only data for Unreal.
wanted = set(re.findall('[\u3400-\u9fff\u3001\u3002\u30fb]', text))


def cut(name, chars):
    font = TTFont(pathlib.Path(sys.argv[1]) / name)
    have = {c for c in chars if ord(c) in font.getBestCmap()}
    options = subset.Options(layout_features=[], hinting=False, desubroutinize=True, name_IDs=[0, 13, 14], notdef_outline=False)
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=[ord(c) for c in have])
    cutter.subset(font)
    font.flavor = 'woff2'
    data = BytesIO()
    font.save(data)
    print(name, len(have), 'characters', len(data.getvalue()), 'bytes')
    return have, base64.b64encode(data.getvalue()).decode()


main, main_data = cut('YujiBoku-Regular.ttf', wanted)
rest, rest_data = cut('LXGWWenKaiTC-Bold.ttf', wanted - main)
if wanted - main - rest:
    sys.exit('No font has ' + ''.join(sorted(wanted - main - rest)))

out.write_text(f"""/**
 * Made by tools/font.py. Do not edit.
 * Yuji Boku, Copyright 2021 The Yuji Project Authors (https://github.com/Kinutafontfactory/Yuji), and
 * LXGW WenKai TC, Copyright 2021-2024 LXGW (https://github.com/lxgw/LxgwWenKaiTC),
 * both under the SIL Open Font License 1.1 (https://openfontlicense.org), cut down to the characters used here.
 */
export const BRUSH = [
  {{ chars: '{''.join(sorted(main))}', woff2: '{main_data}' }},
  {{ chars: '{''.join(sorted(rest))}', woff2: '{rest_data}' }},
];
""", 'utf8')
