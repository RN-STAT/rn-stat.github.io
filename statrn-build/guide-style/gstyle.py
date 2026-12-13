"""Shared STAT-RN guide page style: color code, bold lead-ins, QR corner slot.

Color code (the same on every guide page):
  blue  = nursing priority   (.box.first)
  red   = safety + test trap (.box.red, .trap)
  green = normal / expected  (.box.green, table rows with a normal or goal value)
"""
import re, html, segno
E = html.escape
SITE = 'https://www.statrneducation.com'
import os
FIT = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fit.js')).read()
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cover as COV

CSS = """
/* ---- restyle: color code, lead-ins, QR corner slot ---- */
.big .k, .box .k { font-size: 7.8pt }
.box li b.li, .legend b.li { font-weight: 700 }
/* blue = nursing priority */
.box.first { background: #EAF4FB; border-color: #1B5E8A; border-width: 1.25pt }
.box.first .k { color: #1B5E8A }
.box.first li::before { background: #1B5E8A }
.box.first li > span { flex: 1 1 auto; min-width: 0 }
/* red = safety */
.box.red { background: #FDECEE; border-color: #E9A3AD }
.box.red .k { color: #B3192E }
/* green = normal / expected */
.box.green { background: #EAF6EE; border-color: #A9D4B8 }
.box.green .k { color: #1E6B3A }
table.nums { border-collapse: separate; border-spacing: 0 }
table.nums tr.ok td { background: #EAF6EE; border-bottom-color: #FFFFFF }
table.nums tr.ok td:first-child { color: #1E6B3A; font-weight: 600; padding-left: 6pt; border-radius: 5pt 0 0 5pt }
table.nums tr.ok td:last-child { color: #14532D; padding-right: 6pt; border-radius: 0 5pt 5pt 0 }
/* red = test trap */
.trap { background: #C8102E; color: #FFFFFF }
.trap .k { color: #FFFFFF; font-size: 7.8pt; display: flex; align-items: center; gap: 4pt }
.trap .k svg { width: 9pt; height: 8pt; flex: 0 0 auto }
/* QR corner slot: bottom right of every topic page */
.bottom { grid-template-columns: 0.85fr 1.15fr 58pt }
.qr { border: 1pt solid #0F1B2D; border-radius: 9pt; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2.6pt; padding: 5pt 0 4pt; text-decoration: none; color: #B3192E; font-size: 6.6pt; font-weight: 700; letter-spacing: 0.5pt; white-space: nowrap }
.qr svg { width: 44pt; height: 44pt; display: block }
/* footer: site name, print-safe position */
.foot { top: 757pt }
.foot .fl { display: flex; align-items: center; gap: 7pt }
.foot .site { color: #5B6676 }
.foot .pn { font-weight: 700; color: #0F1B2D; min-width: 14pt; text-align: right }
/* legend color key */
.key { display: flex; gap: 8pt; margin: 4pt 0 0; font-size: 8.6pt; line-height: 1.3 }
.key div { flex: 1 1 0; border-radius: 8pt; padding: 6pt 9pt; border: 1pt solid transparent }
.key b { display: block; font-size: 7.8pt; letter-spacing: 1.4pt; text-transform: uppercase; margin-bottom: 1pt }
.key .kb { background: #EAF4FB; border-color: #1B5E8A } .key .kb b { color: #1B5E8A }
.key .kr { background: #FDECEE; border-color: #E9A3AD } .key .kr b { color: #B3192E }
.key .kg { background: #EAF6EE; border-color: #A9D4B8 } .key .kg b { color: #1E6B3A }
/* crowded pages: tighter spacing before any text shrink (set by fit.js) */
.pg.t1 .grid { gap: 8pt; margin-top: 10pt }
.pg.t1 .bottom { gap: 8pt; margin-top: 8pt }
.pg.t1 .box { padding: 8pt 11pt }
.pg.t1 .box li { margin-bottom: 2.6pt }
.pg.t2 .big { padding: 8pt 11pt }
.pg.t2 .hook, .pg.t2 .trap { padding: 7pt 11pt }
.pg.t2 table.nums td { padding-top: 2.6pt; padding-bottom: 2.6pt }
"""
CSS += COV.CSS
import cases as CASES
CSS += CASES.CSS
cover = COV.cover
divider = COV.divider

TRI = '<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M9 1 L17 15 H1 Z" fill="#FFFFFF"/><rect x="8.1" y="5.6" width="1.8" height="5" fill="#C8102E"/><rect x="8.1" y="11.6" width="1.8" height="1.8" fill="#C8102E"/></svg>'
TRAP_K = f'<span class="k">{TRI}TEST TRAP</span>'

LEAD = re.compile(r"^([A-Z][A-Za-z0-9 /'’%+\-]{1,24}): (?=\S)")
def lead(x):
    """Escape one list item; bold a short lead-in that ends with a colon."""
    m = LEAD.match(x)
    if m: return f'<b class="li">{E(m.group(1))}:</b> ' + E(x[m.end():])
    return E(x)

def lis(xs, tag='ul'):
    if tag == 'ol': return '<ol>' + ''.join(f'<li><span>{lead(x)}</span></li>' for x in xs) + '</ol>'
    return '<ul>' + ''.join(f'<li>{lead(x)}</li>' for x in xs) + '</ul>'

NORMAL = re.compile(r'\b(normal|goal|target|expected)\b|\btherapeutic\b(?!\s+techniques)', re.I)
def is_ok(label): return bool(NORMAL.search(label))
def row(x):
    c = ' class="ok"' if is_ok(x['label']) else ''
    return f'<tr{c}><td>{E(x["label"])}</td><td>{E(x["value"])}</td></tr>'

def qr_svg(url):
    q = segno.make(url, error='m', micro=False); m = [list(r) for r in q.matrix]; n = len(m)
    d = []
    for r, rw in enumerate(m):
        c = 0
        while c < n:
            if rw[c]:
                c0 = c
                while c < n and rw[c]: c += 1
                d.append(f'M{c0} {r}h{c - c0}v1h-{c - c0}z')
            else: c += 1
    return f'<svg viewBox="-1 -1 {n + 2} {n + 2}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path d="{"".join(d)}" fill="#000"/></svg>'

# Topic id -> video slug (statrneducation.com/v/<slug>/). Topics without a video get the course page.
VIDEO = {
 'dg': {'heart-failure': 'heart-failure', 'asthma': 'copd-vs-asthma', 'copd': 'copd-vs-asthma', 'acute-kidney-injury': 'aki',
        'cirrhosis': 'cirrhosis', 'type-1-diabetes-dka': 'dka', 'type-2-diabetes-hhs': 'dka-vs-hhs', 'siadh-diabetes-insipidus': 'siadh-vs-di',
        'stroke': 'stroke', 'increased-icp-tbi': 'increased-icp', 'sepsis-septic-shock': 'sepsis', 'preeclampsia-hellp': 'magnesium-sulfate',
        'myocardial-infarction': 'ms1-myocardial-infarction', 'pulmonary-embolism': 'ms1-pulmonary-embolism', 'ards': 'cc-ards', 'dic': 'cc-dic',
        'spinal-cord-injury-autonomic-dysreflexia': 'ms2-autonomic-dysreflexia', 'postpartum-hemorrhage': 'ob-postpartum-hemorrhage'},
 'pg': {'ace-inhibitors': 'ace-inhibitors', 'beta-blockers': 'beta-blockers', 'digoxin': 'digoxin', 'loop-diuretics': 'loop-diuretics',
        'heparin-lmwh': 'anticoagulants', 'warfarin': 'anticoagulants', 'direct-oral-anticoagulants': 'anticoagulants',
        'insulin': 'insulin', 'opioids': 'opioids', 'vancomycin': 'vancomycin'},
 'ob': {'gestational-hypertension-preeclampsia': 'ob-preeclampsia', 'eclampsia-hellp-magnesium-sulfate': 'magnesium-sulfate',
        'postpartum-hemorrhage': 'ob-postpartum-hemorrhage', 'apgar-transition': 'ob-newborn-first-hour',
        'fhr-baseline-variability': 'ob-fetal-heart-monitoring', 'fhr-accelerations': 'ob-fetal-heart-monitoring', 'early-decelerations': 'ob-fetal-heart-monitoring',
        'variable-decelerations': 'ob-fetal-heart-monitoring', 'late-decelerations': 'ob-fetal-heart-monitoring',
        'prolonged-decels-tachysystole': 'ob-fetal-heart-monitoring', 'fhr-categories-veal-chop': 'ob-fetal-heart-monitoring'},
 'peds': {'bronchiolitis-rsv': 'peds-respiratory-distress', 'croup-laryngotracheobronchitis': 'peds-respiratory-distress', 'asthma-children': 'peds-respiratory-distress',
          'congenital-heart-defects-overview': 'peds-heart-defects', 'left-to-right-shunts': 'peds-heart-defects', 'tetralogy-of-fallot': 'peds-heart-defects',
          'coarctation-of-aorta': 'peds-heart-defects', 'dehydration-maintenance-fluids': 'peds-dehydration', 'type-1-diabetes-children': 'peds-dka',
          'febrile-seizures': 'peds-seizures', 'child-maltreatment': 'peds-abuse-red-flags'},
 'nclex': {},
}
HUB = {  # guide -> (path on the site, caption)
 'dg': ('/pathophysiology/', 'FREE NOTES'), 'pg': ('/pharmacology/', 'FREE NOTES'), 'ob': ('/ob-maternal-newborn/', 'FREE NOTES'),
 'peds': ('/pediatrics/', 'FREE NOTES'), 'nclex': ('/study-tools/', 'FREE TOOLS'),
}
def target(guide, d):
    v = VIDEO.get(guide, {}).get(d['id'])
    if v: return f'{SITE}/v/{v}/', '&#9654; WATCH'
    p, cap = HUB[guide]
    return SITE + p, cap
def slot(guide, d):
    url, cap = target(guide, d)
    return f'<a class="qr" href="{url}">{qr_svg(url)}<span>{cap}</span></a>'

KEY = ('<div class="key"><div class="kb"><b>Blue</b>Nursing priority: what you do first, in order.</div>'
       '<div class="kr"><b>Red</b>Safety and test traps: report now, and the answer that tricks you.</div>'
       '<div class="kg"><b>Green</b>Normal or expected: {green}</div></div>')
