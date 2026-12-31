cd /tmp/claude-0/s/592707655914/scratchpad/stile; mkdir -p fin; for s in F r V; do [ -f fin/fondale-$s.png ] || cp usc7/fondale-$s.png fin/; done
G="nice -n 5 ../bl/bin/python gira.py --campioni 6"; export FILI=1 DEN=BALANCED
$G F mov fin r-kick 2>&1 | grep -E "^FATTO|VISTA|Error" & $G F mov fin r-shove 2>&1 | grep -E "^FATTO|VISTA|Error" & $G r mov fin r-ollie-rfeeble-f-roll 2>&1 | grep -E "^FATTO|VISTA|Error" & $G V mov fin v-indy 2>&1 | grep -E "^FATTO|VISTA|Error" & wait
echo ANTEPRIME PRONTE; mkdir -p fb fm
for s in "b r-ollie-b5050-f-roll" "M r-ollie-manual--roll"; do set -- $s; [ -f fin/fondale-$1.png ] || FILI=4 DEN=HIGH FONDO=30 ../bl/bin/python gira.py --foto --campioni 5 $1 mov fin $2 2>&1 | grep -E "^FATTO|VISTA|Error"; done
echo FONDALI PRONTI; INSIEME=4 ../bl/bin/python coda.py mov fin coda.txt
