import json, html
from gen import CSS, LOGO, E
D = json.load(open('labs.json'))
cards = [(k, l, r) for k in ('ap1', 'ap2') for l in D[k] for r in l['rows']]
N = len(cards)
ST = CSS + """
@page { size: 360pt 216pt; margin: 0 }
* { box-sizing: border-box } html, body { margin: 0; padding: 0 }
body { font-family: Inter, sans-serif; color: #0F1B2D; -webkit-print-color-adjust: exact; print-color-adjust: exact }
.c { width: 360pt; height: 216pt; position: relative; overflow: hidden; page-break-after: always; padding: 18pt 20pt 0; display: flex; flex-direction: column }
.c:last-child { page-break-after: auto }
.bar { position: absolute; left: 0; top: 0; width: 360pt; height: 5pt; background: #C8102E }
.eb { font-size: 6.6pt; font-weight: 700; letter-spacing: 1.2pt; color: #C8102E; text-transform: uppercase; line-height: 1.3 }
.nm { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; text-align: center; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 24pt; line-height: 1.12; padding: 0 6pt }
.ft { position: absolute; left: 20pt; right: 20pt; bottom: 11pt; display: flex; justify-content: space-between; align-items: center; font-size: 7pt; color: #5B6676 }
.ft .logo { color: #0F1B2D; font-size: 7.5pt; letter-spacing: 0 } .ft .logo svg { width: 11pt; height: 5.5pt }
.back { background: #FFFFFF }
.back .who { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 13pt; margin: 4pt 0 8pt; line-height: 1.15 }
.back .k { font-size: 6.6pt; font-weight: 700; letter-spacing: 1.4pt; color: #5B6676; margin-bottom: 2pt }
.back .v { font-size: 11pt; line-height: 1.35; margin-bottom: 8pt }
.back .box { border-left: 3pt solid #C8102E; padding-left: 8pt }
.back .box.y { border-color: #E0B800 }
.fit { overflow: hidden }
.cov { background: #0F1B2D; color: #FFFFFF; justify-content: center }
.cov h1 { font-family: 'Space Grotesk', sans-serif; font-size: 26pt; line-height: 1.05; margin: 6pt 0 6pt }
.cov p { margin: 0; font-size: 9.5pt; color: #C9D2DE; line-height: 1.45 }
.cov .logo { font-size: 13pt; color: #FFFFFF } .cov .logo svg { width: 20pt; height: 10pt }
.info h2 { font-family: 'Space Grotesk', sans-serif; font-size: 15pt; margin: 4pt 0 6pt }
.info ul { margin: 0; padding-left: 12pt; font-size: 8.8pt; line-height: 1.45 }
.info li { margin-bottom: 2.5pt }
"""
def foot(right):
    return f'<div class="ft">{LOGO}<span>{right}</span></div>'
pages = []
pages.append(f'<section class="c cov"><div class="bar"></div>{LOGO}<h1>A&amp;P Lab Practical Cards</h1><p>{N} cards for A&amp;P I and A&amp;P II. Name it, spot it, say what it does.</p><p style="margin-top:8pt;color:#FF8A99;font-weight:700;font-size:8pt;letter-spacing:1.4pt">STUDY TILL ABSOLUTELY TIRED™</p></section>')
pages.append('<section class="c info"><div class="bar"></div><div class="eb">How to use</div><h2>Study on screen or print</h2><ul>'
  '<li><b>On a phone or tablet:</b> each card is two pages. Look at the front, say the answer, then swipe to check the back.</li>'
  '<li><b>To print:</b> load 3 × 5 index cards, set the paper size to 3 × 5 in (Index card), and print double-sided. If the backs come out upside down, switch the flip setting.</li>'
  '<li><b>Known pile, again pile.</b> Shuffle A&amp;P I and II before finals.</li></ul>'
  + foot('Use the bookmarks to jump to any lab') + '</section>')
for i, (k, l, (name, spot, does)) in enumerate(cards, 1):
    course = 'A&amp;P I' if k == 'ap1' else 'A&amp;P II'
    eb = f'{course} · Lab {l["num"]:02d} · {E(l["title"])}'
    pages.append(f'<section class="c" data-front="{i}"><div class="bar"></div><div class="eb">{eb}</div><div class="nm fit">{E(name)}</div>'
                 + foot(f'Where is it? What does it do? · {i}/{N}') + '</section>')
    pages.append(f'<section class="c back"><div class="bar"></div><div class="eb">{eb}</div><div class="who fit">{E(name)}</div>'
                 f'<div class="box"><div class="k">HOW TO SPOT IT</div><div class="v fit">{E(spot)}</div></div>'
                 f'<div class="box y"><div class="k">WHAT IT DOES</div><div class="v fit">{E(does)}</div></div>'
                 + foot(f'{i}/{N}') + '</section>')
pages.append('<section class="c info"><div class="bar"></div><div class="eb">Thank you</div><h2>Thank you for supporting a nursing student!</h2><ul>'
  '<li>Every download helps keep the notes and quizzes on STAT-RN free for everyone.</li>'
  '<li>Free chapter notes, slides and quizzes: statrneducation.com</li>'
  '<li>Passed the practical? Tag @studywithstatrn on TikTok or Instagram.</li>'
  '<li>Found a typo or a wrong answer? Email help@statrneducation.com.</li></ul>' + foot('— Kris') + '</section>')
pages.append('<section class="c info"><div class="bar"></div><div class="eb">Fine print</div><h2>You\'ve got this.</h2><ul>'
  '<li>Study aid, not medical advice. Check every ID against your lab manual and your instructor.</li>'
  '<li>For your personal use. Please don\'t share or resell this file. Send your study group to statrneducation.com.</li>'
  '<li>© 2026 STAT-RN.</li></ul>' + foot('Study Till Absolutely Tired.') + '</section>')
open('cards-new.html', 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{ST}</style></head><body>{"".join(pages)}</body></html>')
idx = []
p = 3
for k in ('ap1', 'ap2'):
    for l in D[k]:
        idx.append((('A&P I' if k == 'ap1' else 'A&P II') + f' · Lab {l["num"]:02d} · ' + l['title'], p)); p += 2 * len(l['rows'])
json.dump({'n': N, 'pages': len(pages), 'labs': idx}, open('cards-index.json', 'w'))
print(N, len(pages))
