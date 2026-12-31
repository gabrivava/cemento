cd /tmp/claude-0/s/592707655914/scratchpad/stile; date +%T
K=${1:-r-kick}; S=${2:-F}
[ -f usc6/fondale-$S.png ] || DEN=HIGH FONDO=30 FILI=4 ../bl/bin/python gira.py --foto --campioni 4 $S mov usc6 $K 2>&1 | grep -E "FATTO|Error"
date +%T; for a in 0 1 2 3; do FETTA=$a/4 DEN=BALANCED FILI=1 ../bl/bin/python gira.py --campioni 7 $S mov usc6 $K 2>&1 | grep -E "FATTO|Error" & done; wait; date +%T
ffmpeg -y -loglevel error -framerate 24 -i usc6/$K-%03d.png -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -movflags +faststart usc6/$K.mp4; echo MONTATO; ls -la usc6/$K.mp4
