#!/bin/bash
# Assemble the MP4: the 12 poses/s held on twos at 24 fps, the title and end cards faded over the film, the mixed
# soundtrack, and the OBS text as a soft English subtitle track.  ->  out/obs-01-creation-papercraft-pilot.mp4
set -e
cd "$(dirname "$0")/.."
END=260
ffmpeg -loglevel warning -stats -y -framerate 12 -i out/poses/p%05d.jpg \
  -loop 1 -framerate 24 -t $END -i out/title.png -loop 1 -framerate 24 -t $END -i out/end.png \
  -i out/audio/mix.wav -i out/captions.srt -filter_complex "
  [0:v]fps=24,scale=1280:720,fade=t=in:st=0:d=2.5,fade=t=out:st=$((END-2)):d=2[film];
  [1:v]format=rgba,fade=t=in:st=1.2:d=1.2:alpha=1,fade=t=out:st=7.2:d=1.2:alpha=1[title];
  [2:v]format=rgba,fade=t=in:st=253.4:d=1.2:alpha=1[end];
  [film][title]overlay=0:0:format=auto[a];[a][end]overlay=0:0:format=auto,format=yuv420p[v]" \
  -map "[v]" -map 3:a -map 4:s -t $END -c:v libx264 -preset slow -crf 20 -profile:v high -pix_fmt yuv420p \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 192k -c:s mov_text -metadata:s:s:0 language=eng \
  -movflags +faststart out/obs-01-creation-papercraft-pilot.mp4
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_type,codec_name,width,height,r_frame_rate -of compact out/obs-01-creation-papercraft-pilot.mp4
