# Guide page style (paid survival guides)

Shared look for the five guide generators (Disease, Pharm, OB, Peds, Priority). The generators and their content stay out of git because they are paid content; this folder holds only the style and the build steps.

- `gstyle.py`: color code CSS (blue = nursing priority, red = safety and test trap, green = normal or expected), bold lead-ins, the QR corner slot and its link map.
- `fit.js`: fits a crowded page by tightening spacing first, then shrinking text.
- `apply.py`: patches a guide's `gen.py` to use the style (keeps `gen.pre-restyle.py`).
- `build.sh`: builds draft PDFs and runs the layout checks. It ships nothing.
- `fitcheck.py`: reports the text size on each topic page.
- `ship.py`: puts the drafts into the source tree with the published cover and the "Watch it move" video pages. Run the site build after it.

Order: `apply.py` → `build.sh` → check the drafts → `ship.py` → refresh the shop preview images → site build → deploy.

Live since 2026-12-13.

## A&P lab booklets and workbook

`aplab.py` edits those PDFs in place: the "Lab practical trap" box becomes brand red and the side tabs move inside a 0.25 in printer margin. It compares every page before and after and reports any change outside those areas. `mockups.py` refreshes the laptop-and-phone shop images for any product whose sample page changed.
