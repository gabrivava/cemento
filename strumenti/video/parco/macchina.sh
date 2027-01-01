#!/bin/bash
# Gira una parte dei tutorial nel nuovo skatepark: bash macchina.sh <parte> <cartella di lavoro vecchia o nuova>
# Si puo' fermare e rilanciare: riprende da dove era. I filmati pronti vanno in <repo>/girati/<parte>/ sul ramo di questa macchina.
set -u; QUI=$(cd "$(dirname "$0")" && pwd); REPO=$(git -C "$QUI" rev-parse --show-toplevel); I=$1; V=$2; W=$V/parco; PRINC=claude/dreamy-newton-npmr6e; mkdir -p "$W/fin" "$W/mov" "$W/tex" "$V/tex"; cd "$V"
[ -x bl/bin/python ] || { python3.13 -m venv bl && bl/bin/pip install -q bpy==5.3.1 numpy==2.6.0 opencv-python-headless==5.1.0.95 pillow==13.0.0 || exit 1; }
[ -f tex/cemento_h.png ] || { cp "$QUI"/{tex,facciate,rilievi,denim}.py . && bl/bin/python tex.py && bl/bin/python facciate.py && bl/bin/python rilievi.py || exit 1; }
cp -n tex/* "$W/tex/"; cp "$QUI"/tex/*.webp "$W/tex/"; cp "$QUI"/*.py "$QUI"/*.js "$W/";
# tex.py fa anche la vecchia grafica di box e pad, che non e' quella dello sfondo: vince quella in tex/*.webp. Chi aveva gia' girato con la vecchia ricomincia quei due
rm -f "$W/tex/box.png" "$W/tex/pad.png"
if [ ! -f "$W/grafica-giusta" ]; then for k in $(awk '$1=="b"||$1=="M"{print $2}' "$QUI/parti/$I.txt"); do rm -f "$W/fin/$k.mp4" "$W/fin/$k.mp4.tmp.mp4" "$REPO/girati/$I/$k.mp4"; done; touch "$W/grafica-giusta"; fi
cd "$W"; P="$V/bl/bin/python"
cp "$QUI/parti/$I.txt" lista.txt; node esporta1.js $(awk '{print $2}' lista.txt); echo "PRONTA $(wc -l < lista.txt) filmati"
( while sleep 900; do bash "$QUI/consegna.sh" $I "$W"; done ) & C=$!
# gli sfondi arrivano uno alla volta sul ramo principale: si gira la scena appena il suo c'e'
for s in F V b M r; do grep "^$s " lista.txt > lista-$s.txt || continue
  until [ -f fin/fondale-$s.webp ]; do git -C "$REPO" fetch -q origin $PRINC; git -C "$REPO" show FETCH_HEAD:strumenti/video/parco/fondali/fondale-$s.webp > f.tmp 2>/dev/null && [ -s f.tmp ] && mv f.tmp fin/fondale-$s.webp || sleep 30; done
  DEN=BALANCED INSIEME=4 nice -n 8 "$P" coda.py mov fin lista-$s.txt; done
kill $C; bash "$QUI/consegna.sh" $I "$W"; for k in $(awk '{print $2}' lista.txt); do [ -f fin/$k.mp4 ] || echo "MANCA $k"; done; echo FINE
