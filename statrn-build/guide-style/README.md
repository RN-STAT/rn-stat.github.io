# Guide page style (paid survival guides)

Shared look for the five guide generators (Disease, Pharm, OB, Peds, Priority). The generators and their content stay out of git because they are paid content; this folder holds only the style and the build steps.

- `gstyle.py`: color code CSS (blue = nursing priority, red = safety and test trap, green = normal or expected), bold lead-ins, the QR corner slot and its link map.
- `fit.js`: fits a crowded page by tightening spacing first, then shrinking text.
- `apply.py`: patches a guide's `gen.py` to use the style (keeps `gen.pre-restyle.py`).
- `build.sh`: builds draft PDFs and runs the layout checks. It ships nothing.
- `fitcheck.py`: reports the text size on each topic page.
- `cover.py`: the front cover and the chapter (section) covers, in the A&P lab booklet cover style. `icons.json` holds the flat icons as path data.
- `coverchk.py`: checks every front cover and chapter cover (text present, list clear of the anatomy card and the side tabs).
- `sooncovers.py` and `soonmock.py`: the shop cover picture and laptop-and-phone mockup for products not on sale yet (no PDF yet).
- `ship.py`: puts the drafts into the source tree and re-adds the "Watch it move" video pages. Run the site build after it.

Order: `apply.py` → `build.sh` → `coverchk.py` → check the drafts → `ship.py` → refresh the shop preview images → `mockups.py` → site build → deploy.

Live since 2026-12-13.

## A&P lab booklets and workbook

`aplab.py` edits those PDFs in place: the "Lab practical trap" box becomes brand red and the side tabs move inside a 0.25 in printer margin. It compares every page before and after and reports any change outside those areas. `mockups.py` refreshes the laptop-and-phone shop images for any product whose sample page changed.

## Front cover and chapter covers

The five guides share the A&P lab booklet cover: navy page, red circle with a flat white icon, 2027 edition tag, big title, yellow EKG line, red lower band. Chapter covers use the same top (section tag, title, icon) and list the topics with page numbers on the red band; a short list gets bigger type. On a chapter cover the open side tab is yellow so it shows on both navy and red (each guide's `tabs.py`).

- Text and icon per guide: `COVER` and `SECTION_ICON` in `cover.py`.
- Icons: Health Icons (healthicons.org), public domain (CC0 1.0). Each guide's references page credits them.
- Shop images to refresh after a cover change: the product's `cover` image (page 1 at 640 x 828) and its `devices` mockup (`mockups.py` swaps the cover on the laptop and the phone).

Live since 2026-12-13.

### Products not on sale yet

Clinical Pocket Guide, Clinical Templates, Dosage Calculations Workbook, and ECG Rhythm Workbook have no PDF yet, so only their shop pictures use the new cover. Their text and icon are in `COVER` in `cover.py` (the Pocket Guide uses the pocket-size page, `pocket=True`). `sooncovers.py` renders each cover into its shop `cover` image (same file name and size); `soonmock.py` then swaps it into the `devices` mockup. Both start from the saved originals, so they are safe to run again. When one of these products gets its PDF, use the same `COVER` entry for page 1.

The flashcard products keep their card-style title image, like the A&P Lab Practical Cards. The prep textbook stays as is until its launch.

## NCLEX case studies

Each guide ends with an "NCLEX case studies" section before the references: a chapter cover, a "How to answer Next Gen NCLEX items" page, then 3 pages per case (chart and questions, more questions, answers with a rationale and a strategy for each). One case per chapter, 6 items in the NCSBN clinical judgment order. Built by `cases.py`; `apply.py` adds the hooks to each `gen.py`, `tabs.py` (a "Cases" side tab) and `outline.py` (bookmarks).

- Case content lives in `<guide>/cases.json` in the scratch build folder. It is paid content: keep it out of git.
- `cases/SPEC.md` is the writing spec and JSON format. `cases/check.py <file> "<chapter>|<chapter>|..."` checks a file before a build.
- Page counts with cases: Disease 128, Pharm 94, OB 79, Peds 85, Priority 51.
