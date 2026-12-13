# Builds one STAT-RN chapter PowerPoint per chapter from a job.json written by chapfiles.js
import json, sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

NAVY = RGBColor(0x0F, 0x1B, 0x2D); RED = RGBColor(0xC8, 0x10, 0x2E); GREY = RGBColor(0x5B, 0x66, 0x76)
WHITE = RGBColor(0xFF, 0xFF, 0xFF); YEL = RGBColor(0xFF, 0xF2, 0xA8)
NOTE = {'tie': ('Clinical tie-in:', RGBColor(0x1F, 0x7A, 0x4D), RGBColor(0xEA, 0xF4, 0xEE)),
        'hook': ('Memory hook:', RGBColor(0x6D, 0x28, 0xD9), RGBColor(0xF1, 0xEB, 0xFD)),
        'trap': ('Test trap:', RED, RGBColor(0xFD, 0xEC, 0xEE))}
FONT = 'Calibri'
job = json.load(open(sys.argv[1]))

def tb(slide, x, y, w, h, text='', size=20, bold=False, color=NAVY, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP):
    s = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = s.text_frame; tf.word_wrap = True; tf.vertical_anchor = anchor
    p = tf.paragraphs[0]; p.alignment = align
    r = p.add_run(); r.text = text; f = r.font; f.size = Pt(size); f.bold = bold; f.color.rgb = color; f.name = FONT
    return tf

def para(tf, text, size, color=NAVY, bold=False, bullet=True, space=6):
    p = tf.add_paragraph() if tf.paragraphs[0].runs else tf.paragraphs[0]
    p.space_after = Pt(space)
    r = p.add_run(); r.text = ('•  ' if bullet else '') + text
    r.font.size = Pt(size); r.font.color.rgb = color; r.font.bold = bold; r.font.name = FONT
    return p

def footer(slide, ch, i):
    tb(slide, 0.5, 7.0, 9, 0.35, f"STAT-RN™ · {job['course']} · Chapter {ch['n']}", 10, color=GREY)
    tb(slide, 11.8, 7.0, 1.0, 0.35, str(i), 10, color=GREY, align=PP_ALIGN.RIGHT)

def heading(slide, text):
    tb(slide, 0.5, 0.35, 12.3, 0.9, text, 34, True)
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.5), Inches(1.2), Inches(1.4), Inches(0.07))
    bar.fill.solid(); bar.fill.fore_color.rgb = RED; bar.line.fill.background()

def box(slide, x, y, w, h, fill):
    s = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    s.adjustments[0] = 0.08; s.fill.solid(); s.fill.fore_color.rgb = fill; s.line.fill.background(); s.shadow.inherit = False
    return s

def fit(n, base, lo):  # shrink text when there is a lot of it
    return max(lo, base - max(0, n - 260) // 60)

for ch in job['chapters']:
    prs = Presentation(); prs.slide_width = Inches(13.333); prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]; i = 0
    # title
    s = prs.slides.add_slide(blank); i += 1
    s.background.fill.solid(); s.background.fill.fore_color.rgb = NAVY
    tf = tb(s, 0.8, 0.6, 6, 0.6, 'STAT-RN™', 22, True, WHITE)
    tb(s, 0.8, 2.3, 11.7, 2.2, f"Chapter {ch['n']}: {ch['title']}", 44, True, WHITE, anchor=MSO_ANCHOR.MIDDLE)
    tb(s, 0.8, 4.6, 11.7, 0.6, f"{job['course']} · {ch['part']}", 22, color=RGBColor(0xC9, 0xD3, 0xE0))
    tb(s, 0.8, 6.6, 11.7, 0.5, 'Made by a nursing student, for nursing students · statrneducation.com', 12, color=RGBColor(0xC9, 0xD3, 0xE0))
    # overview
    s = prs.slides.add_slide(blank); i += 1
    heading(s, 'What this chapter covers')
    tb(s, 0.5, 1.5, 12.3, 1.2, 'Big picture: ' + ch['big'], 22, color=NAVY)
    tf = tb(s, 0.5, 2.9, 12.3, 3.8, '', 22)
    for sec in ch['secs']: para(tf, sec['name'], 24)
    para(tf, '★ Top 5 to know cold', 24, RED, True)
    footer(s, ch, i)
    for sec in ch['secs']:
        if sec['table']:
            t = sec['table']; s = prs.slides.add_slide(blank); i += 1
            heading(s, sec['name'])
            rows, cols = len(t['rows']) + 1, len(t['head'])
            total = sum(len(v) for r in t['rows'] for v in r)
            sz = 16 if total < 500 else 14 if total < 800 else 12
            shp = s.shapes.add_table(rows, cols, Inches(0.5), Inches(1.5), Inches(12.3), Inches(0.5 * rows))
            for j, hname in enumerate(t['head']):
                c = shp.table.cell(0, j); c.text = hname
                c.fill.solid(); c.fill.fore_color.rgb = NAVY
                for p in c.text_frame.paragraphs:
                    for r in p.runs: r.font.size = Pt(sz + 1); r.font.bold = True; r.font.color.rgb = WHITE; r.font.name = FONT
            for ri, row in enumerate(t['rows']):
                for j, v in enumerate(row):
                    c = shp.table.cell(ri + 1, j); c.text = v
                    c.fill.solid(); c.fill.fore_color.rgb = WHITE if ri % 2 == 0 else RGBColor(0xF3, 0xF6, 0xFA)
                    for p in c.text_frame.paragraphs:
                        for r in p.runs: r.font.size = Pt(sz); r.font.color.rgb = NAVY; r.font.name = FONT; r.font.bold = (j == 0)
            footer(s, ch, i)
        s = prs.slides.add_slide(blank); i += 1
        heading(s, sec['name'])
        n = sum(len(b) for b in sec['bullets'])
        nb = len(sec['notes'])
        body_h = 5.3 - 0.85 * nb
        tf = tb(s, 0.5, 1.5, 12.3, body_h, '', 20)
        sz = fit(n, 22, 15)
        for b in sec['bullets']: para(tf, b, sz)
        y = 1.5 + body_h + 0.1
        for k, txt in sec['notes']:
            lab, col, fill = NOTE[k]
            box(s, 0.5, y, 12.3, 0.75, fill)
            t2 = tb(s, 0.7, y + 0.04, 11.9, 0.68, '', 15, anchor=MSO_ANCHOR.MIDDLE)
            p = t2.paragraphs[0]
            r = p.add_run(); r.text = lab + '  '; r.font.bold = True; r.font.color.rgb = col; r.font.size = Pt(15); r.font.name = FONT
            r = p.add_run(); r.text = txt; r.font.color.rgb = NAVY; r.font.size = Pt(15); r.font.name = FONT
            y += 0.85
        footer(s, ch, i)
    # top 5
    s = prs.slides.add_slide(blank); i += 1
    heading(s, '★ Top 5 to know cold')
    box(s, 0.5, 1.6, 12.3, 5.0, YEL)
    tf = tb(s, 0.9, 1.85, 11.5, 4.6, '', 22)
    for j, t in enumerate(ch['top']): para(tf, f"{j + 1}. {t}", 24, bullet=False, space=12)
    footer(s, ch, i)
    # end
    s = prs.slides.add_slide(blank); i += 1
    s.background.fill.solid(); s.background.fill.fore_color.rgb = NAVY
    tb(s, 0.8, 2.2, 11.7, 1.2, 'Check yourself', 44, True, WHITE)
    tb(s, 0.8, 3.5, 11.7, 1.5, 'Take the 10-question quiz and flip the flashcards for this chapter, free at statrneducation.com', 24, color=RGBColor(0xC9, 0xD3, 0xE0))
    tb(s, 0.8, 6.6, 11.7, 0.5, 'STAT-RN is a study aid, not medical advice. Follow your instructors and current guidelines.', 12, color=RGBColor(0xC9, 0xD3, 0xE0))
    prs.save(ch['out'])
    print('pptx', ch['n'], i, 'slides')
