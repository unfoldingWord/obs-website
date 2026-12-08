# Pilot: OBS 1 "The Creation" as a papercraft film

An experiment, not part of the website build. It asks one question: what would Open Bible Stories look like as
pop-up papercraft animation, made with [xikhar/papercraft](https://github.com/xikhar/papercraft)?

- **Story:** OBS 1, *The Creation*. It fits a pop-up book best: the world is literally assembled day by day, so
  each act of creation is a piece unfolding from a flat page. God is never pictured; his acts are shown by what
  appears when the narration names it.
- **Storyboard:** the story's 16 frames. Each frame is one shot (sometimes two camera moves) of a single printed
  diorama, and the shot holds for exactly as long as that frame's narration. `tools/storyboard.py` puts each OBS
  frame beside the matching papercraft pose.
- **Soundtrack:** the unfoldingWord English OBS recording (v6, `en_obs_01_128kbps.mp3`), unedited. Pieces rise on
  the word that names them: light on "light", the sun on "sun", Adam on "formed", and so on. A felt-piano score
  ducks under the voice, with a harp flourish on each act and a bell at each new day. Soft paper-fold sounds come
  from the kit, plus a low sea bed while the camera is over the water. There is no added voice acting: the
  narration is the dramatization.
- **Output:** 1280x720, 24 fps posed on twos (12 poses a second, the kit's stop-motion option), 4:20, AAC stereo, with
  the OBS text as a soft English subtitle track (`out/captions.srt` too).

## How it is made

| File | What it is |
|---|---|
| `scene.js` | The film: paper spec, palette, printed ground, about 25 kinds of pieces, the narration-timed cues, light over time, camera path, life and score. |
| `harness.js`, `lib/`, `examples/` | From xikhar/papercraft (MIT, `lib/LICENSE-papercraft`), unchanged. |
| `vendor/three.*.js` | three.js r187 (MIT), vendored so rendering needs no CDN. |
| `tools/render.mjs` | Headless renderer (Playwright Chromium; software WebGL is enough): `stills`, `film` (resumable JPEG poses) and `audio` (score + paper stems). |
| `tools/words.json` | Word-level timestamps of the narration (faster-whisper `base.en`), used only for timing. |
| `tools/cards.py` | Title and end cards; captions from the OBS text, timed by aligning it to `words.json`. |
| `tools/mix.sh`, `tools/assemble.sh` | Soundtrack mix and the final MP4. |
| `tools/storyboard.py` | OBS frame vs. papercraft side-by-side sheet. |

### Rebuild

```bash
cd pilots/papercraft-creation && npm i --no-save playwright && npx playwright install chromium
```

```bash
mkdir -p out out/storyboard-img && curl -o out/narration.mp3 https://cdn.door43.org/en/obs/v6/128kbps/en_obs_01_128kbps.mp3 && curl -o out/stories.json https://openbiblestories.org/l/en/stories.json
```

```bash
for i in $(seq -w 1 16); do curl -so out/storyboard-img/01-$i.jpg https://cdn.door43.org/obs/jpg/360px/obs-en-01-$i.jpg; done
```

```bash
node tools/render.mjs film && node tools/render.mjs audio && tools/mix.sh && python3 tools/cards.py out/stories.json tools/words.json out && tools/assemble.sh
```

The film pass took about 40 minutes on 4 CPU cores with no GPU (0.7 s a pose). Stills for review take seconds:
`node tools/render.mjs stills 40,96,206`. Open `index.html` over any static server to watch it run live.

## What this pilot shows, and what it does not

- The style holds up for OBS: the frames read as a coherent pop-up book, and narration-timed rises make each frame's
  words visible.
- Pieces are procedural (drawn in code). People and animals are simple single cards, readable but not expressive;
  a production would design characters properly (several cards each, poses per shot), and would decide with the
  translation and church teams how to show Adam and Eve.
- One story took one long working session, about half of it spent on the world's pieces. Most of those pieces
  (trees, water, animals, people) are reusable across stories, so later stories would cost less.
- Because the timing is data (`FRAMES` and `W` in `scene.js`, from `words.json`), the same film could be re-timed
  to another language's OBS recording after aligning that recording. That path is untested here.
- Not checked: playback on low-end phones, a native-speaker review of the captions, or any other language.

## Credits and licenses

Open Bible Stories text and audio: unfoldingWord, CC BY-SA 4.0. Storyboard illustrations (in the comparison sheet
only, not in the film): Sweet Publishing, CC BY-SA. Papercraft kit: xikhar/papercraft, MIT. three.js: MIT. A film
made from the narration is a derivative work and would be shared under CC BY-SA 4.0.
