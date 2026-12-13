"""Front cover and chapter (section) covers for the STAT-RN guides, in the A&P lab booklet cover style:
navy page, red circle with a flat white icon, 2027 edition tag, big title, yellow EKG line, red lower band.

Icons: Health Icons (healthicons.org), CC0 1.0 public domain. Stored as path data in icons.json.
"""
import json, os, html
E = html.escape
_HERE = os.path.dirname(os.path.abspath(__file__))
ICONS = json.load(open(os.path.join(_HERE, 'icons.json')))['icons']

# guide -> front cover text and icon
COVER = {
 'dg': dict(title=['Disease', 'Survival Guide'], name='Disease Survival Guide', icon='heart-cardiogram',
            tag='The {total} most-tested diseases. One page each.',
            tag2='Pathophysiology in plain words, the numbers that matter, what the nurse does first, and the NCLEX traps.',
            topics='Cardiovascular · Respiratory · Renal and fluids · GI and liver · Endocrine · Neuro · Blood and infection · Musculoskeletal and skin · Pediatrics · OB and repro · Mental health',
            built='Built for BSN students, fundamentals through med-surg and the NCLEX-RN®'),
 'pg': dict(title=['Pharm', 'Survival Guide'], name='Pharm Survival Guide', icon='medicines',
            tag='{total} must-know drug classes. One page each.',
            tag2='How each class works, hold numbers and levels, what to check before you give it, and the NCLEX traps.',
            topics='Cardiovascular · Renal and fluids · Blood · Respiratory · GI · Endocrine · Neuro · Mental health · Pain · Anti-infectives',
            built='Built for BSN students, pharmacology through med-surg and the NCLEX-RN®'),
 'ob': dict(title=['OB', 'Survival Guide'], name='OB Survival Guide', icon='pregnant',
            tag='{total} must-know OB topics, from first visit to first feed.',
            tag2='Antepartum to newborn, in order. Fetal heart rate strips drawn and explained, what the nurse does first, and the NCLEX traps.',
            topics='Antepartum · Pregnancy complications · Labor and birth · Fetal monitoring · Postpartum · Newborn',
            built='Built for BSN students in maternal-newborn nursing and the NCLEX-RN®'),
 'peds': dict(title=['Peds', 'Survival Guide'], name='Peds Survival Guide', icon='baby',
            tag='{total} must-know peds topics, by body system.',
            tag2='Growth, safety, and vital signs by age, then every body system. Weight-based thinking, what the nurse does first, and the NCLEX traps.',
            topics='Growth · Safety · Respiratory · Cardiac · GI and GU · Neuro · Heme, immune, and endocrine',
            built='Built for BSN students in pediatric nursing and the NCLEX-RN®'),
 'nclex': dict(title=['Priority Guide'], sub='for the NCLEX-RN®', name='Priority Guide', icon='exam',
            tag='{total} strategy topics: who first, what first, who can do it.',
            tag2='ABCs, Maslow, and acute vs chronic. Delegation, isolation, and triage. Practice scenarios and the wrong-answer traps.',
            topics='Test strategy · Prioritization · Delegation · Safety and infection · Meds and labs',
            built='Built for senior BSN students getting ready for the NCLEX-RN®'),
}

# products not on sale yet: front cover only, used for the shop pictures (sooncovers.py) until each one is built
COVER.update({
 'pocket': dict(title=['Clinical', 'Pocket Guide'], name='Clinical Pocket Guide', icon='stethoscope', pocket=True,
            tag='Need-to-know bedside reference.',
            tag2='For clinicals, simulation, and new grads.',
            topics='Assessment · Pharm · Cardiac · Neuro · GI · GU · Fluids and lytes · Resp · Endo · Infection control · Skin · Spanish · Emergency',
            built='Built for BSN students heading to clinical'),
 'templates': dict(title=['Clinical', 'Templates'], name='Clinical Templates', icon='clinical-fe',
            tag='11 fill-in sheets for clinical days. Print what you need.',
            tag2='Brain sheets, SBAR, head-to-toe, care plans.',
            topics='Brain sheets · Timeline · Head-to-toe · SBAR · Care plan · Meds · Concept map · Peds · Mother-baby · Reflection',
            built='Built for BSN students and the Next Generation NCLEX®'),
 'dose': dict(title=['Dosage', 'Calculations'], sub='Workbook', name='Dosage Calculations Workbook', icon='syringe',
            tag='140 practice problems. Every step worked out.',
            tag2='One method for oral, injections, IV rates, peds, and critical care drips.',
            topics='Dimensional analysis · Worked answers · Final exam',
            built='Built for BSN students facing the med math exam'),
 'ecg': dict(title=['ECG Rhythms'], sub='Workbook', name='ECG Rhythm Workbook', icon='heartbeat',
            tag='81 practice strips. Every strip explained.',
            tag2='One 5-step method. Sinus to ventricular, heart blocks, pacers, and what to do first.',
            topics='Real paper timing · Nurse-first actions · Final exam',
            built='Built for BSN students in med-surg, critical care, and NCLEX-RN® prep'),
})

# guide -> section name -> icon
SECTION_ICON = {
 'dg': {'Cardiovascular': 'heart', 'Respiratory': 'lungs', 'Renal and fluids': 'kidneys', 'GI and liver': 'stomach', 'Endocrine': 'pancreas',
        'Neuro': 'brain', 'Blood and infection': 'blood-cells', 'Musculoskeletal and skin': 'bone', 'Pediatrics': 'baby',
        'OB and repro': 'pregnant', 'Mental health': 'mental-health'},
 'pg': {'Cardiovascular': 'heart', 'Renal and fluids': 'kidneys', 'Blood': 'blood-drop', 'Respiratory': 'lungs', 'GI': 'stomach',
        'Endocrine': 'pancreas', 'Neuro': 'brain', 'Mental health': 'mental-health', 'Pain': 'pain', 'Anti-infectives': 'bacteria'},
 'ob': {'Antepartum': 'sonogram', 'Pregnancy complications': 'alert', 'Labor and birth': 'fetus', 'Fetal monitoring': 'monitor',
        'Postpartum': 'lactating', 'Newborn': 'baby'},
 'peds': {'Growth and development': 'height', 'Assessment and safety': 'stethoscope', 'Respiratory': 'lungs', 'Cardiac': 'heart',
          'GI and GU': 'stomach', 'Neuro': 'brain', 'Heme, immune, and endocrine': 'blood-cells'},
 'nclex': {'Test strategy': 'grade', 'Prioritization': 'one', 'Delegation and management': 'orgchart',
           'Safety and infection': 'shield', 'Meds and labs': 'syringe'},
}

CSS = """
/* ---- front cover + chapter covers: A&P lab booklet cover style ---- */
.cv { padding: 0; background: #0F1B2D; color: #FFFFFF }
.cv .hd { position: absolute; left: 43.2pt; right: 43.2pt; top: 43.6pt; height: 28pt; display: flex; justify-content: space-between; align-items: center; font-size: 9pt; letter-spacing: 1.5pt; color: #FFE58A; font-weight: 700 }
.cv .hd .logo { color: #FFFFFF; font-size: 22pt; letter-spacing: 0 }
.cv .hd .logo svg { width: 33pt; height: 16.5pt; margin: 0 1.35pt }
.cv .hd .logo sup { margin-top: 3.9pt }
.cv .ring { position: absolute; left: 410.25pt; top: 79.55pt; width: 158.1pt; height: 158.1pt; box-sizing: border-box; border: 1.5pt solid #22334A; border-radius: 50%; display: flex; align-items: center; justify-content: center }
.cv .ring .dot { width: 108.4pt; height: 108.4pt; border-radius: 50%; background: #C8102E; display: flex; align-items: center; justify-content: center }
.cv .ring svg { width: 88pt; height: 88pt; fill: #FFFFFF }
.cv .ttl { position: absolute; left: 43.2pt; right: 46pt; top: 183.3pt }
.cv .ed { display: inline-block; background: #C8102E; color: #FFFFFF; font-size: 9.5pt; font-weight: 700; letter-spacing: 1.1pt; line-height: 1; padding: 3.9pt 6.6pt 3.7pt 7.6pt; border-radius: 3pt; transform: rotate(-2deg); transform-origin: left center }
.cv .ser { display: block; margin-top: 10pt; font-size: 11pt; line-height: 13.3pt; letter-spacing: 1.58pt; font-weight: 700; color: #FFE58A }
.cv .ser i { font-style: normal; color: #C8102E; letter-spacing: 0; margin: 0 1.2pt 0 -0.6pt }
.cv .ser sup { font-size: 6pt; letter-spacing: 0; vertical-align: 4pt; margin-left: -0.8pt }
.cv h1 { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 50pt; line-height: 50.2pt; margin: 6.2pt 0 0; letter-spacing: 0; color: #FFFFFF }
.cv h1 span { display: block }
.cv h1 .sub { font-size: 26pt; line-height: 32pt; margin-top: 4pt }
.cv .tag { margin-top: 9.4pt; font-size: 13pt; line-height: 15.7pt; color: #FFE58A; font-weight: 700 }
.cv .tag2 { margin-top: 2.4pt; font-size: 12pt; line-height: 16.4pt; color: #E6EAF0; max-width: 480pt }
.cv .band { position: absolute; left: 0; right: 0; top: 522.8pt; bottom: 0; background: #C8102E }
.cv svg.ekg { position: absolute; left: 0; top: 0; width: 612pt; height: 792pt; z-index: 2 }
.cv .lower { position: absolute; left: 43.2pt; right: 43.2pt; bottom: 32.3pt; z-index: 3 }
.cv .lower b span { white-space: nowrap }
.cv .lower b { display: block; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 14pt; line-height: 17.9pt; color: #FFFFFF }
.cv .lower p { margin: 5.2pt 0 0; font-size: 9pt; line-height: 10.9pt; color: #FFFFFF }
/* chapter cover: same top, topic list on the red band */
.cv.ch h1 { font-size: 44pt; line-height: 45pt; margin-top: 16pt; max-width: 520pt }
.cv.ch .intro { margin-top: 10pt; font-size: 12pt; line-height: 17.4pt; color: #E6EAF0; max-width: 372pt }
.cv.ch .band { top: 430pt }
.cv.ch .list { position: absolute; left: 43.2pt; right: 46pt; top: 466pt; z-index: 3; font-size: 11pt; line-height: 13.6pt; color: #FFFFFF }
.cv.ch .list.c2 { columns: 2; column-gap: 24pt; font-size: 10.4pt }
.cv.ch .list div { display: flex; justify-content: space-between; gap: 12pt; padding: 6.2pt 0 6.4pt; border-bottom: 0.75pt solid rgba(255,255,255,0.38); break-inside: avoid }
.cv.ch .list.c2 div { padding: 5pt 0 5.2pt }
.cv.ch .list.l2 { font-size: 12pt; line-height: 14.8pt }
.cv.ch .list.l2 div { padding: 7.5pt 0 7.7pt }
.cv.ch .list.l3 { font-size: 13pt; line-height: 16pt }
.cv.ch .list.l3 div { padding: 9.5pt 0 9.7pt }
.cv.ch .list span:last-child { font-family: 'Space Grotesk', sans-serif; font-weight: 700; flex: 0 0 auto }
.cv.ch .vh { left: 43.2pt; right: 46pt; bottom: 34pt; z-index: 3; padding: 10pt 12pt; gap: 13pt; border-radius: 12pt }
.cv.ch .vh .im { flex: 0 0 auto }
.cv.ch .vh .im img { width: auto; height: 92pt }
.cv.ch .vh .cap { font-size: 8.8pt; line-height: 1.42 }
.cv.ch .vh .cap b { font-size: 11.5pt; margin-bottom: 2pt }
.cv.ch .vh .cap small { margin-top: 4pt; font-size: 7.2pt }
/* pocket-size front cover: 2:3 page, 408 x 612 pt */
.pg.cv.pk { width: 408pt; height: 612pt }
.cv.pk .hd { left: 30pt; right: 30pt; top: 30pt; height: 22pt; font-size: 6.6pt; letter-spacing: 1.1pt }
.cv.pk .hd .logo { font-size: 17pt }
.cv.pk .hd .logo svg { width: 25.5pt; height: 12.75pt; margin: 0 1pt }
.cv.pk .hd .logo sup { margin-top: 3pt }
.cv.pk .ring { left: 258pt; top: 62pt; width: 120pt; height: 120pt; border-width: 1.2pt }
.cv.pk .ring .dot { width: 82pt; height: 82pt }
.cv.pk .ring svg { width: 66pt; height: 66pt }
.cv.pk .ttl { left: 30pt; right: 30pt; top: 146pt }
.cv.pk .ed { font-size: 7.4pt; letter-spacing: 0.9pt; padding: 3.1pt 5.2pt 2.9pt 6pt; border-radius: 2.4pt }
.cv.pk .ser { margin-top: 8pt; font-size: 8.4pt; line-height: 10.4pt; letter-spacing: 1.2pt }
.cv.pk .ser sup { font-size: 4.6pt; vertical-align: 3pt }
.cv.pk h1 { font-size: 40pt; line-height: 40.4pt; margin-top: 5pt }
.cv.pk .tag { margin-top: 8pt; font-size: 10.4pt; line-height: 12.8pt }
.cv.pk .tag2 { margin-top: 2pt; font-size: 9.6pt; line-height: 13.2pt; max-width: 320pt }
.cv.pk .band { top: 404pt }
.cv.pk svg.ekg { width: 408pt; height: 612pt }
.cv.pk .lower { left: 30pt; right: 30pt; bottom: 24pt }
.cv.pk .lower b { font-size: 10.4pt; line-height: 13.6pt }
.cv.pk .lower p { margin-top: 4.4pt; font-size: 6.8pt; line-height: 8.4pt }
"""

def icon(name):
    return f'<svg viewBox="0 0 48 48" aria-hidden="true">{ICONS[name]}</svg>'

def _ekg(base, x0=216.0, k=1.0, w=612, h=792, sw=6.48):
    """Yellow EKG line across the page. base = y of the flat line; x0 = where the spike starts; k = spike scale;
    w, h = page size in pt; sw = line width."""
    pts = [(0, base), (x0, base), (x0 + 32.4 * k, base - 64.8 * k), (x0 + 72 * k, base + 28.8 * k),
           (x0 + 100.8 * k, base - 36 * k), (x0 + 122.4 * k, base), (w, base)]
    p = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    return (f'<svg class="ekg" viewBox="0 0 {w} {h}" aria-hidden="true"><polyline points="{p}" fill="none" stroke="#FFE58A" '
            f'stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="butt"/></svg>')

SER = 'THE STAT<i>-</i>RN<sup>™</sup> STUDY SERIES'

def _head(logow, ic):
    return (f'<div class="hd">{logow}<span>STUDY TILL ABSOLUTELY TIRED™</span></div>'
            f'<div class="ring"><div class="dot">{icon(ic)}</div></div>')

def cover(guide, total, logow):
    c = COVER[guide]
    h1 = ''.join(f'<span>{E(x)}</span>' for x in c['title'])
    if c.get('sub'): h1 += f'<span class="sub">{E(c["sub"])}</span>'
    topics = ' · '.join(f'<span>{E(x)}</span>' for x in c['topics'].split(' · '))
    pk = c.get('pocket')
    ekg = _ekg(403.7, x0=144.0, k=0.667, w=408, h=612, sw=4.6) if pk else _ekg(522.4)
    return f'''<section class="pg cv{" pk" if pk else ""}">{_head(logow, c["icon"])}
<div class="ttl"><span class="ed">2027 EDITION</span><span class="ser">{SER}</span><h1>{h1}</h1>
<div class="tag">{E(c["tag"].format(total=total))}</div><div class="tag2">{E(c["tag2"])}</div></div>
<div class="band"></div>{ekg}
<div class="lower"><b>{topics}</b><p>{E(c["built"])}</p></div></section>'''

def divider(guide, i, name, intro, items, pages, vhbox, logow):
    """Chapter cover: section number tag, title, intro, icon; topic list with page numbers on the red band."""
    n = len(items)
    two = n > (6 if vhbox else 10)
    size = ' c2' if two else '' if vhbox or n > 8 else ' l2' if n > 6 else ' l3'  # short lists get bigger type
    lst = ''.join(f'<div><span>{E(d["name"])}</span><span>{p}</span></div>' for d, p in zip(items, pages))
    return f'''<section class="pg cv ch">{_head(logow, SECTION_ICON[guide][name])}
<div class="ttl"><span class="ed">SECTION {i:02d}</span><span class="ser">{E(COVER[guide]["name"].upper())}</span><h1>{E(name)}</h1>
<div class="intro">{E(intro)}</div></div>
<div class="band"></div>{_ekg(430, x0=404.0, k=0.74)}
<div class="list{size}">{lst}</div>{vhbox}</section>'''
