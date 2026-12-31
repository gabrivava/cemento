#!/bin/bash
# Dopo un cambio di inquadratura: ferma il calcolo, butta i filmati di rampa e rail gia' fatti e gli sfondi vecchi. bash riparti.sh <numero> <cartella di lavoro>
QUI=$(cd "$(dirname "$0")" && pwd); REPO=$(git -C "$QUI" rev-parse --show-toplevel)
pkill -f "macchina.sh $1 "; pkill -f "coda.py mov fin"; sleep 1; pkill -f gira.py; sleep 1
for k in $(awk '$1=="V" || $1=="r"{print $2}' "$QUI/parti/$1.txt") sp-onefoot; do rm -f "$2/fin/$k.mp4" "$REPO/parti/$1/$k.mp4"; done
rm -f "$2"/fin/*.tmp.mp4 "$2"/fin/fondale-F.png "$2"/fin/fondale-r.png "$2"/fin/fondale-V.png; echo "RESTANO $(ls "$2"/fin/*.mp4 2>/dev/null | wc -l) filmati buoni"
