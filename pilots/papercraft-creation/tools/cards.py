"""Title and end cards (transparent PNGs) and captions (SRT) for the pilot.
python3 tools/cards.py out/stories.json tools/words.json out/  ->  out/title.png, out/end.png, out/captions.srt
The captions use the OBS text itself, sentence by sentence, timed by matching it to tools/words.json (a word-level
transcript of the narration); only the timing comes from the transcript."""
import json, re, sys, difflib
from PIL import Image, ImageDraw, ImageFont, ImageFilter

stories, words_f, out = sys.argv[1], sys.argv[2], sys.argv[3]
W, H = 1280, 720
CREAM, OCEAN, INSPIRE, KINDLE = (246, 238, 220), (1, 66, 99), (49, 173, 227), (229, 157, 51)
serif = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/crosextra/Caladea-Bold.ttf', n)
serifI = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/crosextra/Caladea-Italic.ttf', n)
sans = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf', n)

def card(lines, path):
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    total = sum(f.size + gap for _, f, _, gap in lines); y = (H - total) // 2
    shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(shadow)
    for text, f, col, gap in lines:
        w = d.textlength(text, font=f); x = (W - w) / 2
        sd.text((x + 2, y + 3), text, font=f, fill=(4, 14, 34, 200)); d.text((x, y), text, font=f, fill=col); y += f.size + gap
    shadow = shadow.filter(ImageFilter.GaussianBlur(4)); shadow.alpha_composite(img); shadow.save(path)

story = json.load(open(stories))['stories'][0]
card([('Open Bible Stories', serifI(34), (190, 222, 240), 18), (story['title'], serif(76), CREAM, 26), ('Genesis 1–2', sans(26), KINDLE, 0)], f'{out}/title.png')
card([('A Bible story from: Genesis 1–2', serif(44), CREAM, 30),
      ('Open Bible Stories · unfoldingWord · CC BY-SA 4.0', sans(24), (210, 228, 238), 10),
      ('Narration: unfoldingWord English OBS audio (v6)', sans(24), (210, 228, 238), 10),
      ('Papercraft pilot made with xikhar/papercraft (MIT)', sans(24), (210, 228, 238), 0)], f'{out}/end.png')

# captions: sentences of the OBS text, each from its first word to the next sentence's first word
words = json.load(open(words_f))
norm = lambda t: [w for w in re.sub(r"[^a-z' ]", ' ', t.lower().replace('’', "'")).split() if w]
flat, idx = [], []
for i, w in enumerate(words):
    for x in norm(w[2]): flat.append(x); idx.append(i)
sents = [s for f in story['frames'] for s in re.split(r'(?<=[.!?”])\s+(?=[A-Z“])', f['text'].strip()) if s]
ref, rs = [], []
for k, s in enumerate(sents):
    for x in norm(s): ref.append(x); rs.append(k)
first = {}
for a, b, n in difflib.SequenceMatcher(None, ref, flat, autojunk=False).get_matching_blocks():
    for j in range(n):
        first.setdefault(rs[a + j], idx[b + j])
starts = [words[first[k]][0] for k in range(len(sents))]
ends = [min(starts[k + 1] - 0.15, words[first[k]][0] + 12) if k + 1 < len(sents) else 252.6 for k in range(len(sents))]
fmt = lambda t: f'{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{int(t % 60):02d},{int(round(t % 1 * 1000)) % 1000:03d}'
with open(f'{out}/captions.srt', 'w') as fp:
    for k, s in enumerate(sents):
        fp.write(f'{k + 1}\n{fmt(starts[k])} --> {fmt(ends[k])}\n{s}\n\n')
print(len(sents), 'captions; first at', starts[0], 'last at', starts[-1])
