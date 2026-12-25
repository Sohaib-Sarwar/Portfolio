"""Turns the League Gothic capitals used in the big words into src/data/letters.js.
Each point is x, y and "rise": the share of any extra height that lifts it. Curves keep one rise,
so only straight parts grow and strokes keep their thickness. Run: python scripts/letters.py"""
import json, pathlib
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import decomposeQuadraticSegment
from fontTools.ttLib import TTFont

root = pathlib.Path(__file__).parent.parent / 'src'
font = TTFont(root / 'assets/fonts/league-gothic.woff2')
glyphs, names = font.getGlyphSet(), font.getBestCmap()
CAP = 1470
CUTS = {'O': [700], 'H': [300, 1100], 'I': [700], 'B': [428, 1076], 'E': [420, 1050], 'G': [420, 840],
        'R': [300, 1042], 'S': [344, 1147], 'L': [700], 'T': [600], '’': [0]}
# Points where a curve meets the cut: they are drawn twice, once on each side
SPLIT = {'B': [(680, 416), (456, 440), (664, 1090), (456, 1062)], 'R': [(674, 1046), (456, 1038)],
         'S': [(56, 1142), (268, 1152), (640, 354), (428, 334)]}
# The ends of the S stay with the curve they belong to
FIXED = {('S', 36, 412): 0, ('S', 248, 432): 0, ('S', 248, 384): 0, ('S', 640, 1096): 1, ('S', 428, 1076): 1, ('S', 428, 1113): 1}

def rise(c, x, y):
    if (c, x, y) in FIXED: return FIXED[c, x, y]
    if c not in CUTS: return round(y / CAP, 4)
    return round(sum(y > cut for cut in CUTS[c]) / len(CUTS[c]), 4)

out = {}
for c in 'SOHAIBENGRLTK’':
    pen = DecomposingRecordingPen(glyphs); glyphs[names[ord(c)]].draw(pen); path = []
    def pt(x, y, side=None):
        r = rise(c, x, y)
        return [round(x), round(y), r if side is None else side]
    def on(x, y, before):
        """An on-curve point; at a cut it becomes two points joined by a straight line"""
        if (x, y) not in SPLIT.get(c, []): return [pt(x, y)]
        cut = min(CUTS[c], key=lambda k: abs(k - y)); i = CUTS[c].index(cut); low, high = i / len(CUTS[c]), (i + 1) / len(CUTS[c])
        return [[round(x), round(y), low], [round(x), round(y), high]] if before < y else [[round(x), round(y), high], [round(x), round(y), low]]
    for op, a in pen.value:
        if op == 'closePath': path.append(['Z']); continue
        if op in ('moveTo', 'lineTo'):
            ps = on(*a[0], here[1] if op == 'lineTo' else 0); path.append(['M' if op == 'moveTo' else 'L', *ps[0]])
            path += [['L', *p] for p in ps[1:]]; here = a[0]
        else:
            for ctrl, end in decomposeQuadraticSegment(a):
                ps = on(*end, ctrl[1] if ctrl[1] != end[1] else here[1])
                path.append(['Q', *pt(*ctrl), *ps[0]]); path += [['L', *p] for p in ps[1:]]; here = end
    out[c] = {'w': glyphs[names[ord(c)]].width, 'd': path}
    if c == 'A':  # its bar keeps its thickness: the bar's top edge follows the bottom edge up the legs
        for seg in path:
            if len(seg) > 2 and seg[2] == 528: seg[3] = round(300 / CAP, 4)
out[' '] = {'w': 308, 'd': []}
(root / 'data/letters.js').write_text('/* Made by scripts/letters.py from League Gothic (SIL Open Font License) */\nexport const CAP = 1470;\nexport const LETTERS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf8')
print({k: len(v['d']) for k, v in out.items()})
