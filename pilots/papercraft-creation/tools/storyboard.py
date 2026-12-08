"""Side-by-side sheet: each OBS storyboard frame next to the pilot's papercraft pose for that frame.
python3 tools/storyboard.py out/storyboard-img out/poses out/storyboard.jpg
(out/storyboard-img/01-NN.jpg: the 360px OBS frames from cdn.door43.org/obs/jpg/360px/obs-en-01-NN.jpg)"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
obs, poses, out = sys.argv[1:4]
FPS = 12
AT = [22, 40, 57, 70, 84, 96, 118, 137, 147, 158, 175, 189, 198.5, 206, 230, 248]   # a moment inside each frame's narration
w, h, lab = 480, 270, 30
font = ImageFont.truetype('/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf', 20)
small = ImageFont.truetype('/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf', 18)
S = Image.new('RGB', (w * 4 + 30, (h + lab) * 8 + 50), (1, 66, 99)); d = ImageDraw.Draw(S)
for i, t in enumerate(AT):
    col, row = i % 2, i // 2
    x, y = 10 + col * (w * 2 + 10), 10 + row * (h + lab)
    a = Image.open(os.path.join(obs, f'01-{i + 1:02d}.jpg')).convert('RGB').resize((w, h))
    b = Image.open(os.path.join(poses, f'p{round(t * FPS):05d}.jpg')).convert('RGB').resize((w, h))
    S.paste(a, (x, y + lab)); S.paste(b, (x + w, y + lab))
    d.text((x + 4, y + 4), f'Frame 1-{i + 1:02d}', font=font, fill=(246, 238, 220)); d.text((x + w + 4, y + 6), f'papercraft at {t:g} s', font=small, fill=(190, 222, 240))
d.text((10, S.height - 34), 'Left: OBS storyboard illustrations, Sweet Publishing, CC BY-SA. Right: the papercraft pilot.', font=small, fill=(246, 238, 220))
S.save(out, quality=86); print(out, S.size)
