import pymupdf as fz, sys, shutil
FONT = 'fonts/Inter-400.ttf'
B1, B2, W = 'STAT-RN A&P I Lab Booklet.pdf', 'STAT-RN A&P II Lab Booklet.pdf', 'STAT-RN A&P Lab Workbook.pdf'
# (file, page, old span text, new text, mode) mode: 'l' keep left x, 'c' keep center
P = [
 (B1, 4, 'Spindle attaches to each', 'Sets up an equal split', 'l'), (B1, 4, 'chromosome', 'of chromosomes', 'l'),
 (B1, 5, 'Absorption: stomach and', 'Secretion and absorption:', 'l'), (B1, 5, 'intestines', 'stomach and intestines', 'l'),
 (B1, 10, 'Carries body weight', 'Bears weight in the lower leg', 'l'),
 (B1, 14, 'Lifts the toes (dorsiflexion)', 'Lifts the foot (dorsiflexion)', 'l'),
 (B2, 4, 'Protection', 'Protects the brain and spinal cord', 'l'),
 (B2, 5, 'Crosses at the optic chiasm', 'Partly crosses at the optic chiasm', 'l'),
 (B2, 5, 'order with their sensory, motor or', "order, with each one's type:", 'l'), (B2, 5, 'both type.', 'sensory, motor or both.', 'l'),
 (B2, 8, 'Universal red cell donor', 'O neg: universal red cell donor', 'l'),
 (B2, 8, 'Clumps with anti-A serum', 'Clumps with anti-A only', 'l'),
 (B2, 8, 'bone marrow stem ce', 'bone marrow stem cells', 'c'),
 (B2, 9, 'The heart: inside view (left) and outside', 'The heart: inside view (left) and', 'c'), (B2, 9, 'view with coronary', 'outside view (right)', 'c'),
 (B2, 10, "Veins have valves; arteries don't", "Limb veins have valves; arteries", 'l'), (B2, 10, '(except at the heart).', "don't.", 'l'),
 (B2, 12, 'Finger-like folds on the intestinal lining', 'Finger-like projections of the lining', 'l'),
 (W, 3, '(spindle attaches to each', '(sets up an equal split of', 'l'), (W, 3, 'chromosome)', 'chromosomes)', 'l'),
 (W, 4, '(absorption: stomach', '(secretion and absorption:', 'l'), (W, 4, 'and intestines)', 'stomach and intestines)', 'l'),
 (W, 8, '(anchor ribs; cpr', '(anchor ribs; CPR', 'l'),
 (W, 9, '(carries body weight)', '(bears weight in the lower leg)', 'l'),
 (W, 13, '(infant im injection site)', '(infant IM injection site)', 'l'),
 (W, 13, '5. Lifts the toes (dorsiflexion)', '5. Lifts the foot (dorsiflexion)', 'l'),
 (W, 14, '(makes cns myelin)', '(makes CNS myelin)', 'l'),
 (W, 15, '(contains csf)', '(contains CSF)', 'l'), (W, 15, '(csf flows beneath it)', '(CSF flows beneath it)', 'l'),
 (W, 15, '(protection)', '(protects the brain and spinal cord)', 'l'),
 (W, 16, '(make and hold csf)', '(make and hold CSF)', 'l'),
 (W, 16, 'Why is this a common mistake on the practical? "The medulla controls breathing and heart rate. A herniation that', 'Why does this matter? "The medulla controls breathing and heart rate. A herniation that', 'l'),
 (W, 18, '(master gland: gh, tsh, acth, adh,', '(master gland: GH, TSH, ACTH, ADH,', 'l'),
 (W, 18, '(insulin (beta) and glucagon', '(insulin from beta cells,', 'l'), (W, 18, '(alpha))', 'glucagon from alpha cells)', 'l'),
 (W, 19, '(universal red cell donor)', '(O neg: universal red cell donor)', 'l'),
 (W, 19, '(immunity (b and t', '(immunity: B and T', 'l'), (W, 19, 'cells))', 'cells)', 'l'),
 (W, 19, '5. Clumps with anti-A serum', '5. Clumps with anti-A only', 'l'), (W, 19, '(has a antigens)', '(has A antigens)', 'after'),
 (W, 20, 'rv)', 'RV)', 'l'), (W, 20, '(stops backflow into the ra)', '(stops backflow into the RA)', 'l'),
 (W, 20, 'Name three structures you can find in this picture (The heart: inside view', 'Name three structures you can find in this picture (The heart, inside and', 'l'),
 (W, 20, '(left) and outside view wit) and say what each does.', 'outside views) and say what each does.', 'l'),
 (W, 21, 'Why is this a common mistake on the practical? "Distended neck veins (JVD) point to right-sided heart failure or fluid', 'Why does this matter? "Distended neck veins (JVD) point to right-sided heart failure or fluid', 'l'),
 (W, 24, '(adh acts here)', '(ADH acts here)', 'l'),
 (W, 8, ' False and floating ribs', ' Coccyx', 'l'), (W, 8, ' Sacrum', ' Cervical vertebrae', 'l'), (W, 8, ' Cervical vertebrae', ' Intervertebral disc', 'l'), (W, 8, ' Coccyx', ' False and floating ribs', 'l'), (W, 8, ' Intervertebral disc', ' Sacrum', 'l'),
 (W, 11, ' Endomysium, perimysium, epimysium', ' Smooth muscle', 'l'), (W, 11, ' Sarcomere', ' Endomysium, perimysium, epimysium', 'l'), (W, 11, ' Smooth muscle', ' Sarcomere', 'l'),
]
font = fz.Font(fontfile=FONT)
for fn in (B1, B2, W):
    d = fz.open('orig/' + fn)
    todo = [x for x in P if x[0] == fn]
    for pg in sorted(set(x[1] for x in todo)):
        page = d[pg - 1]
        found = []
        sp = [s for b in page.get_text('dict')['blocks'] for l in b.get('lines', []) for s in l['spans']]
        for (_, _, old, new, mode) in [x for x in todo if x[1] == pg]:
            m = [s for s in sp if s['text'].rstrip() == old]
            assert len(m) == 1, (fn, pg, old, len(m))
            found.append((m[0], new, mode))
        for s, new, mode in found:
            r = fz.Rect(s['bbox']); r.x0 += 0.3; r.x1 -= 0.3; r.y0 += 1.5; r.y1 -= 1.5
            page.add_redact_annot(r, fill=False)
        page.apply_redactions(images=fz.PDF_REDACT_IMAGE_NONE, graphics=fz.PDF_REDACT_LINE_ART_NONE, text=fz.PDF_REDACT_TEXT_REMOVE)
        page.insert_font(fontname='interx', fontfile=FONT)
        prev_end = None
        for s, new, mode in found:
            size = s['size']; c = s['color']; col = ((c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255)
            x, y = s['origin']; w = font.text_length(new, size)
            if mode == 'c': x = (s['bbox'][0] + s['bbox'][2]) / 2 - w / 2
            if mode == 'after': x = prev_end
            page.insert_text((x, y), new, fontname='interx', fontsize=size, color=col)
            prev_end = x + w + font.text_length(' ', size)
            print(fn[8:22], pg, repr(new))
    d.save('patched/' + fn, garbage=3, deflate=True)
for fn in ('STAT-RN A&P Lab Practical Cards.pdf',):
    shutil.copy('orig/' + fn, 'patched/' + fn)
