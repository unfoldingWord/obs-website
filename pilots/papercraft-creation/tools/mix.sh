#!/bin/bash
# Mix the soundtrack: narration leads; the score ducks under the voice; paper flaps and a soft sea bed sit below.
# Inputs: out/narration.mp3 (OBS English v6, story 01), out/audio/music.wav and paper.wav (tools/render.mjs audio).
set -e
cd "$(dirname "$0")/.."
END=260
# the sea: brown noise, low-passed, swelling every ~7 s; heard over the water (0-75 s) and at the fifth day (105-123 s)
ffmpeg -loglevel error -y -f lavfi -i "anoisesrc=color=brown:sample_rate=48000:amplitude=0.6:seed=7" -t $END \
  -af "lowpass=f=420,highpass=f=60,volume='0.55+0.45*sin(2*PI*t/7.3)':eval=frame,volume='if(lt(t,75),min(1,t/3)*min(1,(75-t)/4),if(between(t,104,124),min(1,(t-104)/3)*min(1,(124-t)/3),0))':eval=frame,pan=stereo|c0=c0|c1=c0" \
  out/audio/sea.wav
ffmpeg -loglevel error -y -i out/narration.mp3 -i out/audio/music.wav -i out/audio/paper.wav -i out/audio/sea.wav -filter_complex "
  [0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=2.4dB,asplit=2[voice][key];
  [1:a]volume=-5dB[mus];
  [mus][key]sidechaincompress=threshold=0.04:ratio=3:attack=80:release=900:makeup=1[duck];
  [2:a]volume=5dB[paper];
  [3:a]volume=-14dB[sea];
  [voice][duck][paper][sea]amix=inputs=4:normalize=0:duration=longest,atrim=0:$END,afade=t=out:st=$((END-3)):d=3,alimiter=limit=0.89:level=false[out]" \
  -map "[out]" -ar 48000 out/audio/mix.wav
ffmpeg -hide_banner -i out/audio/mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:)"
