#!/bin/bash
# Gira una parte dei tutorial su una macchina separata: bash macchina.sh <numero 0..N-1> <N> <cartella di lavoro>
# Si puo' fermare e rilanciare: riprende da dove era. I filmati pronti vanno in <repo>/parti/<numero>/ sul ramo di questa macchina.
set -u; QUI=$(cd "$(dirname "$0")" && pwd); REPO=$(git -C "$QUI" rev-parse --show-toplevel); I=$1; N=$2; W=$3; mkdir -p "$W/fin" "$W/mov"; cp "$QUI"/*.py "$QUI"/*.js "$W/"; cd "$W"
[ -x bl/bin/python ] || { python3.13 -m venv bl && bl/bin/pip install -q bpy==5.3.1 numpy==2.6.0 opencv-python-headless==5.1.0.95 pillow==13.0.0 || exit 1; }
[ -f tex/muro_h.png ] || { bl/bin/python tex.py && bl/bin/python facciate.py && bl/bin/python rilievi.py || exit 1; }
cp "$QUI/parti/$I.txt" lista.txt; node esporta1.js $(awk '{print $2}' lista.txt) | grep -vc 'ok true'
esempio() { case $1 in F) echo r-kick;; r) echo r-ollie-r5050-f-roll;; b) echo r-ollie-b5050-f-roll;; M) echo r-ollie-manual--roll;; V) echo v-indy;; esac; }
for s in $(awk '{print $1}' lista.txt | sort -u); do k=$(esempio $s); [ -f mov/$k.json ] || node esporta1.js $k >/dev/null; [ -f fin/fondale-$s.png ] || FILI=4 DEN=HIGH FONDO=26 bl/bin/python gira.py --foto --campioni 5 $s mov fin $k 2>&1 | grep -E '^FATTO|VISTA|Error' | grep -v CUEW; done
echo PRONTA
( while sleep 600; do bash "$QUI/consegna.sh" $I "$W"; done ) & C=$!
DEN=BALANCED INSIEME=4 nice -n 8 bl/bin/python coda.py mov fin lista.txt; kill $C; bash "$QUI/consegna.sh" $I "$W"
