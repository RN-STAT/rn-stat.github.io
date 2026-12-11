import sys
from pypdf import PdfReader, PdfWriter
src, out = sys.argv[1], sys.argv[2]
names = {'ap1': 'STAT-RN A&P I Lab Booklet.pdf', 'ap2': 'STAT-RN A&P II Lab Booklet.pdf'}
for k, fn in names.items():
    o = PdfReader(f'{src}/{fn}'); n = PdfReader(f'new-{k}.pdf'); toc = PdfReader('toc.pdf').pages[0]
    assert len(o.pages) == 15 and len(n.pages) == 16
    w = PdfWriter()
    for i in range(14):
        w.add_page(o.pages[i])
    w.pages[1].merge_page(toc)
    for p in n.pages: w.add_page(p)
    w.add_page(o.pages[14])
    w.add_metadata(o.metadata or {})
    w.write(f'{out}/{fn}'); print(fn, len(w.pages))
o = PdfReader(f'{src}/STAT-RN A&P Lab Workbook.pdf'); n = PdfReader('new-wb.pdf')
w = PdfWriter()
for p in list(o.pages) + list(n.pages): w.add_page(p)
w.add_metadata(o.metadata or {}); w.write(f'{out}/STAT-RN A&P Lab Workbook.pdf'); print('workbook', len(w.pages))
