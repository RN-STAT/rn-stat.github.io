import sys
from gen import page, doc, E, LOGO
CSS = """<style>
h1{font-size:40pt!important;margin:14pt 0 4pt!important}
.ty .lead{font-size:13pt;line-height:1.55;color:#3A4657;margin:0 0 18pt;max-width:470pt}
.ty .grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12pt;margin:0 0 18pt}
.ty .c{border:1pt solid #D5DBE3;border-radius:12pt;padding:14pt 14pt 16pt;font-size:10pt;line-height:1.5;color:#3A4657}
.ty .c b{display:block;font-family:'Space Grotesk',sans-serif;font-size:13pt;color:#0F1B2D;margin-bottom:5pt}
.ty .c .k{font-size:7.8pt;font-weight:700;letter-spacing:1.6pt;color:#C8102E;display:block;margin-bottom:4pt}
.ty .cl{background:#0F1B2D;color:#FFFFFF;border-radius:12pt;padding:14pt 18pt 12pt;margin:0 0 18pt}
.ty .cl .k{color:#FF8A99;font-size:8pt;font-weight:700;letter-spacing:2pt;display:block;margin-bottom:8pt}
.ty .cl ul{margin:0;padding:0;list-style:none;columns:2;column-gap:22pt;font-size:10.2pt;line-height:1.45}
.ty .cl li{break-inside:avoid;margin:0 0 7pt;padding-left:16pt;position:relative}
.ty .cl li:before{content:'';position:absolute;left:0;top:3pt;width:8pt;height:8pt;border:1.2pt solid #FF8A99;border-radius:2pt}
.ty .sig{border:1pt solid #E0B800;background:#FFFBEA;border-radius:12pt;padding:16pt 18pt;font-family:Caveat,cursive;font-weight:700;font-size:19pt;line-height:1.3}
.ty .sig small{display:block;font-size:15pt;margin-top:8pt;color:#5B6676}
.ty .fine{font-size:8.6pt;color:#5B6676;line-height:1.5;margin-top:16pt}
</style>"""
def thanks(eyebrow, what, num):
    body = CSS + f'''<div class="ty">
<p class="lead">You just bought {what} from a nursing student, not a big company. Every download helps pay for my tuition and keeps the free notes on STAT-RN free for everyone. I'm so grateful.</p>
<div class="grid">
<div class="c"><span class="k">KEEP GOING</span><b>Free notes and quizzes</b>Chapter notes, slides, worksheets and quizzes for every course at statrneducation.com.</div>
<div class="c"><span class="k">SAY HI</span><b>Tag your wins</b>Passed the practical? Tag @studywithstatrn on TikTok or Instagram. I want to celebrate with you.</div>
<div class="c"><span class="k">NEED HELP?</span><b>Email me</b>A typo, a wrong answer or a download problem? Email help@statrneducation.com and I'll fix it.</div>
</div>
<div class="cl"><span class="k">PRACTICAL DAY CHECKLIST</span><ul><li>Sleep the night before. Your brain files structures while you sleep.</li><li>Eat a real meal. An energy drink is not a meal.</li><li>Get there early and bring two pencils.</li><li>Read every station twice: what is tagged, and what are they asking?</li><li>Name it, then say what it does, even if they only ask one.</li><li>Spelling counts on most practicals. Write it out slowly.</li><li>Stuck? Skip it, keep moving, come back if time allows.</li><li>Only change an answer if you're sure. First instincts usually win.</li></ul></div>
<div class="sig">You've got this. One structure, one station, one page at a time. Hydrate, sleep when you can, and go easy on the energy drinks.<small>— Kris, nursing student and night-shift PICU PCA</small></div>
<p class="fine">Study aid, not medical advice. Always follow your instructor, your lab manual and your clinical site. This PDF is for your personal use. Please don't share or resell it. Want your study group to have it? Send them to statrneducation.com.</p>
</div>'''
    return page(eyebrow, 'Thank you!', 'From one tired nursing student to another.', body, num)
jobs = [('ty-ap1', 'A&amp;P I Lab Booklet', 'the A&amp;P I Lab Booklet', 31),
        ('ty-ap2', 'A&amp;P II Lab Booklet', 'the A&amp;P II Lab Booklet', 31),
        ('ty-wb', 'A&amp;P Lab Workbook', 'the A&amp;P Lab Workbook', 31),
        ('ty-cards', 'A&amp;P Lab Practical Cards', 'the A&amp;P Lab Practical Cards', 69)]
for fn, eb, what, num in jobs:
    open(fn + '.html', 'w').write(doc([thanks(eb + ' · Thank you', what, num)]))
