import sys, io, os
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import Link
from pypdf.generic import Fit
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

SRC, OUT = sys.argv[1], sys.argv[2]
FONTDIR = sys.argv[3] if len(sys.argv) > 3 else None
font = 'Helvetica-Bold'
if FONTDIR:
    for f in os.listdir(FONTDIR):
        if 'SpaceGrotesk' in f and ('Bold' in f or 'bold' in f) and f.endswith('.ttf'):
            pdfmetrics.registerFont(TTFont('SG', os.path.join(FONTDIR, f))); font = 'SG'; break

RED, INK, GRAY, LIGHT = HexColor('#C8102E'), HexColor('#0F1B2D'), HexColor('#5B6676'), HexColor('#E9EDF2')

BOOK = [('Labs', 3, 14), ('Practice', 15, 26), ('Mock practical', 27, 28), ('Answer key', 29, 30)]
WORK = [('A&P I labs', 2, 13), ('A&P II labs', 14, 25), ('Lab answers', 26, 27), ('Mixed review', 28, 29), ('Review key', 30, 30)]
JOBS = {
  'STAT-RN A&P I Lab Booklet.pdf': (BOOK, 'Labs'),
  'STAT-RN A&P II Lab Booklet.pdf': (BOOK, 'Labs'),
  'STAT-RN A&P Lab Workbook.pdf': (WORK, None),
}
W, H = 612, 792
TY = {'STAT-RN A&P I Lab Booklet.pdf': 31, 'STAT-RN A&P II Lab Booklet.pdf': 31, 'STAT-RN A&P Lab Workbook.pdf': 31}
TOP, BOT = 720, 72

def overlay(secs, cur):
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(W, H))
    n = len(secs); slot = (TOP - BOT) / n; rects = []
    for i, (name, a, b) in enumerate(secs):
        y1 = TOP - i * slot - 3; y0 = y1 - slot + 6
        on = i == cur
        w = 26 if on else 18
        x0 = W - w
        c.setFillColor(RED if on else LIGHT)
        c.roundRect(x0, y0, w + 8, y1 - y0, 6, stroke=0, fill=1)
        c.saveState(); c.translate(x0 + (w / 2) + 3.5, (y0 + y1) / 2); c.rotate(-90)
        c.setFillColor(HexColor('#FFFFFF') if on else GRAY)
        fs = 9.5 if on else 8
        c.setFont(font, fs)
        c.drawCentredString(0, 0, name.upper())
        c.restoreState()
        rects.append((x0, y0, W, y1, a))
    c.save(); buf.seek(0)
    return PdfReader(buf).pages[0], rects

for fn, (secs, _) in JOBS.items():
    r = PdfReader(os.path.join(SRC, fn)); w = PdfWriter(clone_from=r)
    for pi in range(len(w.pages)):
        pno = pi + 1
        cur = next((i for i, (n, a, b) in enumerate(secs) if a <= pno <= b), None)
        if cur is None: continue
        ov, rects = overlay(secs, cur)
        w.pages[pi].merge_page(ov)
        for (x0, y0, x1, y1, a) in rects:
            w.add_annotation(page_number=pi, annotation=Link(rect=(x0, y0, x1, y1), target_page_index=a - 1, fit=Fit.fit()))
    # bookmarks
    top = {}
    for name, a, b in secs:
        top[name] = w.add_outline_item(name, a - 1)
    w.add_outline_item('Thank you', TY[fn] - 1)
    w.page_mode = '/UseOutlines'
    w.write(os.path.join(OUT, fn)); print(fn, len(w.pages))

# cards: bookmarks only (tabs would be cut off with the cards)
fn = 'STAT-RN A&P Lab Practical Cards.pdf'
r = PdfReader(os.path.join(SRC, fn)); w = PdfWriter(clone_from=r)
w.add_outline_item('How to print', 1)
for p, lab in [(3,'01'),(7,'02'),(9,'03'),(11,'04'),(15,'05'),(17,'06'),(19,'07'),(23,'08'),(25,'09'),(29,'10'),(31,'11'),(33,'12'),(35,'13'),(39,'14'),(41,'15'),(45,'16'),(47,'17'),(49,'18'),(51,'19'),(55,'20'),(57,'21'),(61,'22'),(63,'23'),(65,'24')]:
    w.add_outline_item(('A&P I' if int(lab) <= 12 else 'A&P II') + ' · Lab ' + lab, p - 1)
w.add_outline_item('Thank you', len(w.pages) - 1)
w.page_mode = '/UseOutlines'
w.write(os.path.join(OUT, fn)); print(fn, len(w.pages))
