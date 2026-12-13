"""NCLEX case studies section for the STAT-RN guides: one unfolding Next Gen case per chapter.

Layout per guide (added after the last chapter, before the references):
  chapter cover (A&P cover style) listing the cases
  1 page: how to answer Next Gen NCLEX items (format verified against the NCSBN 2026 NCLEX-RN Test Plan)
  3 pages per case: client chart + questions (2 pages; questions flow to page 2 when page 1 is full) and
  answers with a rationale and a test strategy for every question.
Content: <guide>/cases.json (format and limits: cases/SPEC.md, checked by cases/check.py).
"""
import json, os, re, html
import cover as COV
E = html.escape
S = '/tmp/claude-0/s/414127098523/scratchpad'
NAME = 'NCLEX case studies'
FOOT = {'dg': 'Disease Survival Guide', 'pg': 'Pharm Survival Guide', 'ob': 'OB Survival Guide', 'peds': 'Peds Survival Guide',
        'nclex': 'Priority Guide for the NCLEX-RN®'}
INTRO = ('One unfolding case per chapter. Six questions each, in the order the exam uses, with a rationale and a test '
         'strategy for every answer.')
for g in COV.SECTION_ICON: COV.SECTION_ICON[g][NAME] = 'exam'
TYPE = {'highlight': 'Highlight', 'multiple-response': 'Select all that apply', 'multiple-choice': 'Multiple choice',
        'drop-down': 'Drop-down', 'matrix': 'Matrix', 'drag-and-drop': 'Drag and drop'}
L = 'ABCDEFGH'

def load(guide):
    p = f'{S}/{guide}/cases.json'
    return json.load(open(p)) if os.path.exists(p) else []

CSS = """
/* ---- NCLEX case studies ---- */
.pg.cs { display: flex; flex-direction: column; padding-bottom: 46pt }
.cs .ct { font-size: 21pt; line-height: 1.08; margin: 3pt 0 1pt }
.cs .set { margin: 0 0 7pt; font-size: 9.4pt; color: #5B6676 }
.cs .chart { display: grid; grid-template-columns: 1.08fr 1fr; gap: 9pt; border: 1pt solid #D5DBE3; border-radius: 10pt; padding: 9pt 11pt; background: #F6F8FB; font-size: 9.2pt; line-height: 1.42 }
.cs .chart .k { display: block; font-size: 7.4pt; font-weight: 700; letter-spacing: 1.4pt; text-transform: uppercase; color: #5B6676; margin: 0 0 2pt }
.cs .chart p { margin: 0 0 5pt }
.cs table.ch { width: 100%; border-collapse: collapse; font-size: 8.6pt; margin-bottom: 6pt; background: #FFFFFF }
.cs table.ch th { text-align: left; font-size: 7.2pt; letter-spacing: 0.6pt; text-transform: uppercase; color: #5B6676; border-bottom: 1pt solid #C9D1DC; padding: 2.4pt 4pt }
.cs table.ch td { border-bottom: 0.6pt solid #E1E5EB; padding: 2.6pt 4pt; vertical-align: top }
.cs table.ch td.nr { color: #1E6B3A }
.cs .qs { display: flex; flex-direction: column; gap: 8pt; margin-top: 9pt }
.cs .q { border: 1pt solid #D5DBE3; border-radius: 10pt; padding: 8pt 11pt 9pt; font-size: 9.6pt; line-height: 1.42; break-inside: avoid }
.cs .qh, .cs .ah { display: flex; align-items: center; gap: 7pt; margin-bottom: 4pt }
.cs .qh .n, .cs .ah .n { flex: 0 0 16pt; height: 16pt; border-radius: 50%; background: #0F1B2D; color: #FFFFFF; font-size: 8.4pt; font-weight: 700; display: flex; align-items: center; justify-content: center }
.cs .qh b, .cs .ah b { font-family: 'Space Grotesk', sans-serif; font-size: 10.6pt }
.cs .qh .ty { margin-left: auto; font-size: 7.4pt; font-weight: 700; letter-spacing: 1.2pt; text-transform: uppercase; color: #5B6676; background: #EEF2F8; border-radius: 999pt; padding: 2pt 7pt }
.cs .up { background: #FFF8D6; border-left: 3pt solid #E0B800; border-radius: 6pt; padding: 4pt 8pt; margin: 0 0 5pt; font-size: 9.2pt }
.cs .up b { font-size: 7.4pt; letter-spacing: 1.2pt; text-transform: uppercase; color: #7A6400; margin-right: 5pt }
.cs .st { margin: 0 0 5pt; font-weight: 600 }
.cs .hl { margin: 0; line-height: 1.75 }
.cs .ph { border: 1pt dashed #8A96A8; border-radius: 4pt; padding: 0.5pt 3pt; box-decoration-break: clone; -webkit-box-decoration-break: clone }
.cs ul.op { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 2.6pt 14pt }
.cs ul.op.one { grid-template-columns: 1fr }
.cs ul.op li { display: flex; gap: 6pt; align-items: flex-start }
.cs ul.op li i { flex: 0 0 auto; font-style: normal; font-weight: 700; color: #5B6676; min-width: 9pt }
.cs ul.op li s { flex: 0 0 9pt; height: 9pt; margin-top: 2.4pt; border: 1.1pt solid #5B6676; border-radius: 2pt; text-decoration: none }
.cs ul.op.mc li s { border-radius: 50% }
.cs table.mx { width: 100%; border-collapse: collapse; font-size: 9.2pt }
.cs table.mx th { font-size: 7.6pt; font-weight: 700; color: #5B6676; text-align: center; padding: 2pt 4pt; border-bottom: 1pt solid #C9D1DC }
.cs table.mx th:first-child { text-align: left }
.cs table.mx td { border-bottom: 0.6pt solid #E1E5EB; padding: 3pt 4pt }
.cs table.mx td.o { text-align: center; width: 72pt }
.cs table.mx td.o span { display: inline-block; width: 9pt; height: 9pt; border: 1.1pt solid #5B6676; border-radius: 50% }
.cs .bl { display: inline-block; min-width: 54pt; border-bottom: 1.2pt solid #0F1B2D; text-align: center; font-size: 7.6pt; font-weight: 700; color: #5B6676; line-height: 1.1; margin: 0 2pt }
.cs .dd { display: flex; flex-direction: column; gap: 3pt; margin-top: 5pt }
.cs .dd div { display: flex; flex-wrap: wrap; gap: 4pt; align-items: center }
.cs .dd .bn, .cs .bk b.bn { font-size: 7.4pt; font-weight: 700; letter-spacing: 1pt; color: #5B6676; text-transform: uppercase; margin-right: 2pt }
.cs .chip { border: 1pt solid #C9D1DC; background: #FFFFFF; border-radius: 999pt; padding: 1pt 7pt; font-size: 8.8pt }
.cs .chip i { font-style: normal; font-weight: 700; color: #5B6676; margin-right: 3pt }
.cs .bk { display: flex; flex-wrap: wrap; gap: 4pt; align-items: center; margin-top: 5pt }
.cs .ord { display: flex; gap: 6pt; align-items: center; margin-top: 5pt; font-size: 8.4pt; color: #5B6676; font-weight: 700 }
.cs .ord span { width: 22pt; height: 15pt; border: 1.1pt solid #5B6676; border-radius: 3pt }
.cs .cont { margin: 0; font-size: 8.4pt; color: #5B6676; text-align: right }
/* answers */
.cs.ans .an { display: flex; flex-direction: column; gap: 6pt; margin-top: 6pt }
.cs.ans .a { border-left: 3pt solid #D5DBE3; padding: 1pt 0 1pt 9pt; font-size: 9.2pt; line-height: 1.42 }
.cs.ans .ah { margin-bottom: 2pt }
.cs.ans .key { color: #1E6B3A; font-weight: 700; margin: 0 0 2pt }
.cs.ans .key span { font-size: 7.4pt; letter-spacing: 1.2pt; text-transform: uppercase; margin-right: 4pt }
.cs.ans p { margin: 0 0 2pt }
.cs.ans .tip { background: #EEF2F8; border-radius: 6pt; padding: 3pt 7pt; margin-top: 3pt }
.cs.ans .tip b { font-size: 7.4pt; letter-spacing: 1.2pt; text-transform: uppercase; color: #0F1B2D; margin-right: 5pt }
/* how-to page */
.cs.how table.steps { width: 100%; border-collapse: collapse; font-size: 9.2pt; line-height: 1.38; margin: 4pt 0 2pt }
.cs.how table.steps th { text-align: left; font-size: 7.4pt; letter-spacing: 1pt; text-transform: uppercase; color: #5B6676; border-bottom: 1pt solid #C9D1DC; padding: 3pt 5pt }
.cs.how table.steps td { border-bottom: 0.6pt solid #E1E5EB; padding: 4pt 5pt; vertical-align: top }
.cs.how table.steps td:first-child { font-weight: 700; white-space: nowrap }
.cs.how .types { display: grid; grid-template-columns: 1fr 1fr; gap: 6pt 9pt; margin-top: 4pt }
.cs.how .types .box { padding: 7pt 9pt; font-size: 9pt; line-height: 1.4 }
.cs.how h3 { margin: 10pt 0 3pt }
.cs.how .cite { margin-top: auto; font-size: 7.8pt; line-height: 1.4; color: #5B6676; padding-left: 14pt; text-indent: -14pt }
"""

# Move questions that do not fit on the first case page to the second page (runs before the page fit step).
JS = """<script>
(function(){var f0=window.fitAll;window.fitAll=function(){
 document.querySelectorAll('.pg.cs.p1').forEach(function(a){
  var b=a.nextElementSibling, qa=a.querySelector('.qs'), qb=b.querySelector('.qs'), ft=a.querySelector('.foot');
  function over(){return qa.getBoundingClientRect().bottom>ft.getBoundingClientRect().top-8}
  while(over()&&qa.children.length>1){qb.insertBefore(qa.lastElementChild,qb.firstChild)}
  var c=a.querySelector('.cont'); if(c&&!qb.children.length)c.remove();
 });
 if(f0)f0();};})();
</script>"""

def _opts(xs, mc=False):
    one = mc or max(len(x) for x in xs) > 38
    cls = 'op' + (' one' if one else '') + (' mc' if mc else '')
    return f'<ul class="{cls}">' + ''.join(f'<li><s></s><i>{L[k]}</i><span>{E(x)}</span></li>' for k, x in enumerate(xs)) + '</ul>'

def _blanks(s):
    return re.sub(r'\{(\d)\}', lambda m: f'<span class="bl">{m.group(1)}</span>', E(s))

def question(n, it):
    t = it['type']
    up = f'<div class="up"><b>New information</b>{E(it["update"])}</div>' if it.get('update') else ''
    body = ''
    if t == 'highlight':
        body = '<p class="hl">' + re.sub(r'\[\[(.+?)\]\]', lambda m: f'<span class="ph">{m.group(1)}</span>', E(it['text'])) + '</p>'
    elif t == 'multiple-response':
        body = _opts(it['options'])
    elif t == 'multiple-choice':
        body = _opts(it['options'], mc=True)
    elif t == 'drop-down':
        body = f'<p class="hl" style="line-height:1.6">{_blanks(it["sentence"])}</p><div class="dd">' + ''.join(
            f'<div><span class="bn">Blank {k + 1}</span>' + ''.join(f'<span class="chip">{E(o)}</span>' for o in bl) + '</div>' for k, bl in enumerate(it['blanks'])) + '</div>'
    elif t == 'matrix':
        cols = it['columns']
        body = ('<table class="mx"><tr><th></th>' + ''.join(f'<th>{E(c)}</th>' for c in cols) + '</tr>' +
                ''.join(f'<tr><td>{k + 1}. {E(r)}</td>' + '<td class="o"><span></span></td>' * len(cols) + '</tr>' for k, r in enumerate(it['rows'])) + '</table>')
    elif t == 'drag-and-drop':
        if it.get('mode') == 'order':
            body = _opts(it['steps']).replace('<s></s>', '') + '<div class="ord">Order:' + '<span></span>' * len(it['steps']) + '</div>'
        else:
            body = (f'<p class="hl" style="line-height:1.6">{_blanks(it["sentence"])}</p><div class="bk"><b class="bn">Word bank</b>' +
                    ''.join(f'<span class="chip"><i>{L[k]}</i>{E(o)}</span>' for k, o in enumerate(it['bank'])) + '</div>')
    return (f'<div class="q"><div class="qh"><span class="n">{n}</span><b>{E(it["step"])}</b><span class="ty">{TYPE[t]}</span></div>'
            f'{up}<p class="st">{E(it["stem"])}</p>{body}</div>')

def key(it):
    t, a = it['type'], it['answer']
    if t == 'highlight': return '; '.join(a)
    if t == 'multiple-response': return ', '.join(L[x] for x in sorted(a))
    if t == 'multiple-choice': return f'{L[a]}. {it["options"][a]}'
    if t == 'drop-down': return '; '.join(f'Blank {k + 1}: {bl[x]}' for k, (x, bl) in enumerate(zip(a, it['blanks'])))
    if t == 'matrix': return '; '.join(f'{k + 1} {it["columns"][x]}' for k, x in enumerate(a))
    if t == 'drag-and-drop':
        if it.get('mode') == 'order': return ', '.join(L[x] for x in a)
        return '; '.join(f'Blank {k + 1}: {it["bank"][x]}' for k, x in enumerate(a))

def _table(rows, labs=False):
    if not rows: return ''
    h = ''.join(f'<th>{E(x)}</th>' for x in rows[0])
    b = ''.join('<tr>' + ''.join(f'<td{" class=nr" if labs and j == 2 else ""}>{E(x)}</td>' for j, x in enumerate(r)) + '</tr>' for r in rows[1:])
    return f'<table class="ch"><tr>{h}</tr>{b}</table>'

def case_pages(guide, k, c, p, foot):
    lab = FOOT[guide] + ' · ' + NAME
    labs = f'<span class="k">Labs</span>{_table(c["labs"], True)}' if c.get('labs') else ''
    chart = (f'<div class="chart"><div><span class="k">Client</span><p>{E(c["client"])}</p>'
             f'<span class="k">Nurses’ notes · {E(c["time"])}</span><p>{E(c["notes"])}</p></div>'
             f'<div><span class="k">Vital signs</span>{_table(c["vitals"])}{labs}</div></div>')
    qs = ''.join(question(n, it) for n, it in enumerate(c['items'], 1))
    head = f'<div class="eyebrow">NCLEX case study {k} · {E(c["section"])}</div>'
    a = (f'<section class="pg cs p1"><div class="bar"></div>{head}<h2 class="ct">{E(c["title"])}</h2><p class="set">{E(c["setting"])}</p>'
         f'{chart}<div class="qs">{qs}</div><p class="cont">Continued on the next page</p>{foot(p, lab)}</section>')
    b = (f'<section class="pg cs p2"><div class="bar"></div>{head}<h2 class="ct">{E(c["title"])}</h2><p class="set">Questions continued. '
         f'Answers are on the next page.</p><div class="qs"></div>{foot(p + 1, lab)}</section>')
    ans = ''.join(f'<div class="a"><div class="ah"><span class="n">{n}</span><b>{E(it["step"])}</b></div>'
                  f'<p class="key"><span>Answer</span>{E(key(it))}</p><p>{E(it["rationale"])}</p>'
                  f'<p class="tip"><b>Strategy</b>{E(it["strategy"])}</p></div>' for n, it in enumerate(c['items'], 1))
    cc = (f'<section class="pg cs ans"><div class="bar"></div><div class="eyebrow">Case study {k} · Answers and rationales</div>'
          f'<h2 class="ct">{E(c["title"])}</h2><div class="an">{ans}</div>{foot(p + 2, lab)}</section>')
    return a + b + cc

def howto(guide, p, foot):
    steps = [('Recognize cues', 'What matters in the chart?', 'Compare every value to its normal range. Flag what is new, abnormal, or unexpected for this client.'),
             ('Analyze cues', 'What do the cues mean?', 'Link the cues to the condition. Ask which finding fits, and which one does not.'),
             ('Prioritize hypotheses', 'What is the biggest risk?', 'Rank by threat to life: airway, breathing, circulation, then safety. Acute beats chronic.'),
             ('Generate solutions', 'What should the plan be?', 'Pick actions that fix the top problem. Rule out anything unsafe or unrelated.'),
             ('Take action', 'What do you do now?', 'Act on the priority first. Assess before you act, unless the client is in danger.'),
             ('Evaluate outcomes', 'Did it work?', 'Compare new findings to the goal. Improving means closer to normal for this client.')]
    rows = ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a, b, c in steps)
    types = [('Highlight', 'Mark only the findings the question asks about. Normal findings are traps.'),
             ('Select all that apply', 'Judge each option on its own, true or false. Wrong picks can cost you points.'),
             ('Matrix', 'Answer one row at a time. Read the column headings again before each row.'),
             ('Drop-down', 'Read the whole sentence first. The blanks must make sense together.'),
             ('Drag and drop', 'Fill the blank you are surest of first, then use what is left.'),
             ('Multiple choice', 'Cover the options, answer in your head, then find the match.')]
    tb = ''.join(f'<div class="box"><span class="k">{a}</span>{b}</div>' for a, b in types)
    return (f'<section class="pg cs how"><div class="bar"></div><div class="eyebrow">{NAME}</div><h2>How to answer Next Gen NCLEX items</h2>'
            f'<p class="small">At its minimum length, the NCLEX-RN gives you three case studies. Each one is a set of six questions about one client, and the '
            f'client’s story unfolds as you go. Each question tests one step of the NCSBN Clinical Judgment Measurement Model, always in this order. '
            f'The exam also has stand-alone clinical judgment items, such as bowtie and trend items. Some items give partial credit.</p>'
            f'<table class="steps"><tr><th>Step</th><th>The question asks</th><th>Your habit</th></tr>{rows}</table>'
            f'<h3>Item types</h3><div class="types">{tb}</div>'
            f'<h3>How to use these cases</h3><p class="small">Work each case without looking ahead. Write your answers, then turn to the answer page. '
            f'Read every rationale, even when you were right, and say the strategy out loud. Redo the cases you missed in 48 hours.</p>'
            f'<p class="cite">National Council of State Boards of Nursing. (2025). <i>2026 NCLEX-RN test plan</i>. https://www.ncsbn.org/public-files/2026_RN_Test%20Plan_English-F.pdf</p>'
            f'{foot(p, FOOT[guide] + " · " + NAME)}</section>')

def plan(guide, n):
    """Page numbers for the section starting at page n. Returns (cases, div page, how page, [case pages], next free page)."""
    cs = load(guide)
    if not cs: return cs, None, None, [], n
    return cs, n, n + 1, [n + 2 + 3 * k for k in range(len(cs))], n + 2 + 3 * len(cs)

def section(guide, i, cs, div, how, pages, logow, foot):
    out = [COV.divider(guide, i, NAME, INTRO, [{'name': c['title']} for c in cs], pages, '', logow), howto(guide, how, foot)]
    for k, (c, p) in enumerate(zip(cs, pages), 1): out.append(case_pages(guide, k, c, p, foot))
    return ''.join(out)
