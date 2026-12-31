cd /tmp/claude-0/s/592707655914/scratchpad/stile; mkdir -p fin
for s in "b r-ollie-b5050-f-roll" "M r-ollie-manual--roll"; do [ -f fin/fondale-${s%% *}.png ] || FILI=3 DEN=HIGH FONDO=26 ../bl/bin/python gira.py --foto --campioni 5 ${s%% *} mov fin ${s##* } 2>&1 | grep -E "^FATTO|VISTA|Error"; done
echo FONDALI PRONTI; DEN=BALANCED INSIEME=${INSIEME:-4} nice -n 8 ../bl/bin/python coda.py mov fin ${1:-coda.txt}
