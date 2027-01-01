#!/bin/bash
# Mette i filmati pronti sul ramo di questa macchina: bash consegna.sh <parte> <cartella di lavoro>
REPO=$(git -C "$(dirname "$0")" rev-parse --show-toplevel); cd "$REPO"; mkdir -p girati/$1
for f in "$2"/fin/*.mp4; do case $f in *.tmp.mp4) ;; *) [ -f girati/$1/$(basename $f) ] || cp "$f" girati/$1/;; esac; done
git add girati/$1 && { git diff --cached --quiet || git commit -qm "Nuovo skatepark: parte $1" -m $'Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_014JgzJaBiTESKpxstF6QnbN'; }; git push -q -u origin HEAD && echo "CONSEGNATI $(ls girati/$1 | wc -l)"
