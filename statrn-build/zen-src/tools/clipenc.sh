#!/bin/bash
# Home page Zen clips, step 3 of 3: encode a cliploop.py frame folder.
# Used: phone window 320x320 5 s: clipenc.sh <dir> zw-<scene> 30 33 24 (moonrise meadow mp4 at crf 26 to stay under 150 KB)
#       computer card 1280x720: clipenc.sh <dir> zen-scenes-loop 30 43 28 80 (16 s), then rename the still to zen-scenes-poster.jpg and make the 768 poster from frame 0
set -e; D=$1; O=$2; R=$3; V=$4; X=$5; Q=${6:-82}
ffmpeg -v error -y -framerate $R -i $D/%05d.png -c:v libvpx-vp9 -pix_fmt yuv420p -crf $V -b:v 0 -deadline good -cpu-used 1 -row-mt 1 -g 600 -pass 1 -passlogfile $O.log -an -f null /dev/null
ffmpeg -v error -y -framerate $R -i $D/%05d.png -c:v libvpx-vp9 -pix_fmt yuv420p -crf $V -b:v 0 -deadline good -cpu-used 1 -row-mt 1 -g 600 -pass 2 -passlogfile $O.log -an $O.webm
ffmpeg -v error -y -framerate $R -i $D/%05d.png -c:v libx264 -preset veryslow -profile:v high -pix_fmt yuv420p -crf $X -g 600 -movflags +faststart -an $O.mp4
rm -f $O.log*
python3 -c "
from PIL import Image;Image.open('$D/00000.png').convert('RGB').save('$O.jpg',quality=$Q,optimize=True,progressive=True)"
