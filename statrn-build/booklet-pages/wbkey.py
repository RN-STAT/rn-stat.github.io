import json, gen
from gen import page, doc, E
ents = json.load(open('wbkey.json'))
CSS = """<style>
.ak{display:grid;grid-template-columns:1fr 1fr;gap:10pt 14pt}
.ak .e{border:1pt solid #D5DBE3;border-radius:9pt;padding:8pt 10pt;font-size:8.9pt;line-height:1.4}
.ak .e b{font-family:'Space Grotesk',sans-serif;font-size:9.6pt;display:block;margin-bottom:3pt}
.ak .e .l{color:#C8102E;font-weight:700;font-size:7.6pt;letter-spacing:1.2pt;margin-right:4pt}
.ak .e p{margin:0 0 2pt}
</style>"""
pages = []
for n, (course, lo) in enumerate((('A&amp;P I', 0), ('A&amp;P II', 12))):
    cards = ''.join(
        f'<div class="e"><b>Lab {E(h.split(" · ")[1].split()[1])} · {E(h.split(" · ", 2)[2])}</b>'
        f'<p><span class="l">PART A</span>{E(a)}</p><p><span class="l">PART B</span>{E(b)}</p></div>'
        for h, a, b, cd in ents[lo:lo + 12])
    body = (CSS + '<p class="how" style="margin:-4pt 0 10pt">Parts C and D: answers vary. Check them against the lab booklet.</p>'
            f'<div class="ak">{cards}</div>')
    sub = 'Labs 01 to 12. Check Parts A and B. Missed one? Find it on the model before you move on.' if lo == 0 else 'Labs 13 to 24. Check Parts A and B. Missed one? Find it on the model before you move on.'
    pages.append(page(f'A&amp;P Lab Workbook · Answer key · {course}', ('A&P I' if lo == 0 else 'A&P II') + ' answer key', sub, body, 26 + n))
open('wbkey.html', 'w').write(doc(pages))
