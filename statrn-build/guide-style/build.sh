#!/bin/bash
# Restyled guide drafts (scratch only; ships nothing). Usage: build.sh dg pg ob peds nclex
S=/tmp/claude-0/s/414127098523/scratchpad
for d in "$@"; do
  cd $S/$d && python3 gen.py content/*.json | tail -1
  cd $S/b4 && node ../brandrender.js $S/$d/guide.html $S/$d/restyle-draft.pdf 2>&1 | tail -1
  cd $S/$d && python3 tabs.py restyle-draft.pdf restyle-tabbed.pdf ../bk/fonts > /dev/null 2>&1 && python3 outline.py restyle-tabbed.pdf restyle-final.pdf | tail -1
  echo "$d layout: $(python3 $S/chk/paid_layout.py restyle-final.pdf | tail -1) boxes: $(python3 $S/chk/paid_boxes.py restyle-final.pdf | tail -1)"
done
