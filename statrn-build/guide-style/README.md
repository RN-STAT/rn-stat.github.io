# Guide page style (paid survival guides)

Shared look for the five guide generators (Disease, Pharm, OB, Peds, Priority). The generators and their content stay out of git because they are paid content; this folder holds only the style.

- `gstyle.py`: color code CSS (blue = nursing priority, red = safety and test trap, green = normal or expected), bold lead-ins, the QR corner slot and its link map.
- `fit.js`: fits a crowded page by tightening spacing first, then shrinking text.
- `apply.py`: patches a guide's `gen.py` to use the style (keeps `gen.pre-restyle.py`).
- `build.sh`: builds draft PDFs and runs the layout checks. It ships nothing.
- `fitcheck.py`: reports the text size on each topic page.

Status: drafts only. The live guides change after the sample page is approved.
