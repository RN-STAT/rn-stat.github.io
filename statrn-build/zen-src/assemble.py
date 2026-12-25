# Builds statrn-site/zen/index.html from the files in this folder. Usage: python3 assemble.py [output.html]
import os,re,sys
OUT=os.path.abspath(sys.argv[1]) if len(sys.argv)>1 else None
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ROOT=os.path.abspath('../..')
S=OUT or ROOT+'/statrn-site/zen/index.html'
import subprocess
o=subprocess.check_output(['git','-C',ROOT,'show','9d95b4a:statrn-site/zen/index.html'],text=True)
def sub(a,b,n=1):
    global o
    assert o.count(a)>=1,a[:80]; o=o.replace(a,b) if n==0 else o.replace(a,b,n)
# neighbours differ in light, place and instrument, also where the last scene meets the first
order="moonrise_meadow sunset_shore aurora three_am_window golden_water fireplace".split()
import os
sc=[]
for f in order:
    p=f'scenes/{f}.js'
    sc.append(open(p).read().rstrip().rstrip(','))
PAINT=open('painter.js').read()
paint=PAINT.replace('/*SCENES*/',',\n'.join(sc))
top="""(function () {
  'use strict';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var speed = RM ? 0.25 : 1, started = false, bar = document.getElementById('bar');
  var R = function (a, b) { return a + Math.random() * (b - a); };

"""
i=o.index("<script>\n(function () {\n  'use strict';")+9
j=o.index("  function show() { if (!endAt)")
# loop points of the real recordings; a recording that is missing here is never asked for, and its code sound plays
import json
LP=ROOT+'/statrn-site/zen/snd/loops.json'
loops=json.load(open(LP)) if os.path.exists(LP) else {}
loops={k:{'start':round(v['start'],5),'end':round(v['end'],5)} for k,v in loops.items() if os.path.exists(f'{ROOT}/statrn-site/zen/snd/{k}.m4a')}
audio=open('audio.js').read(); assert audio.count('/*LOOPS*/{}')==1
audio=audio.replace('/*LOOPS*/{}',json.dumps(loops,separators=(',',':')))
o=o[:i]+top+paint+'\n'+audio+'\n'+open('ui.js').read()+'\n'+open('breathe.js').read()+o[j:]
sub('24 slow scenes','slow painted scenes')
# the site stylesheet's version is the start of its md5, so browsers always get the current file
import hashlib
o,_n=re.subn(r'site\.css\?v=[0-9a-f]{10}','site.css?v='+hashlib.md5(open(ROOT+'/statrn-site/css/site.css','rb').read()).hexdigest()[:10],o)
assert _n==1,_n
a=o.index('<div class="bar" id="bar"');b=o.index('<p class="sr" aria-live')
o=o[:a]+open('bar.html').read()+o[b:]
sub('<canvas id="sky" aria-hidden="true"></canvas>','<canvas class="sky" id="sky0" aria-hidden="true"></canvas>\n<canvas class="sky" id="sky1" aria-hidden="true"></canvas>')
# welcome screen (owner's 5 changes): one short line, four sound choices, a quiet Do Not Disturb tip, Back to STAT-RN at the top left
sub('<main class="veil" id="veil">\n<div class="card">','<main class="veil" id="veil">\n<a href="../" id="back" class="back">Back to STAT<span class="srn-d">-</span>RN<sup class="srn-tm">™</sup></a>\n<div class="card">')
sub('<p class="lead">Keep this open in another tab or on a second screen while you study. Pick a sound, <span id="howgo">press Begin, and scroll to change the scene.</span></p>','<p class="lead" id="howgo">Pick one sound, click Begin, scroll to change the scene.</p>')
sub('<p class="phone">On a phone? Turn on Do Not Disturb first, so only calm comes through.</p>','<p class="phone">Turn on Do Not Disturb first, so only calm comes through.</p>')
sub(' <span id="howbar">Move the mouse or press Esc to see the controls.</span> <a href="../">Back to STAT<span class="srn-d">-</span>RN<sup class="srn-tm">™</sup></a></p>','</p>')
sub('Scroll to drift · Esc for controls','Scroll to drift · Any key for controls')
sub('content="width=device-width, initial-scale=1"','content="width=device-width, initial-scale=1, viewport-fit=cover"')
sub('<h1>Your quiet corner</h1>','<h1>Your quiet corner</h1>\n<button type="button" class="tfs" id="tfs"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="wv" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="no" d="M16 9.5l5 5M21 9.5l-5 5"/></svg><span>Tap for sound</span></button>')
sub('<p class="brand">STAT<span class="srn-d">-</span>RN<sup class="srn-tm">™</sup> · zen room</p>','<p class="brand">Zen Room</p>')

# dark from the very first line, so the page never flashes white (the site stylesheet says "only light")
sub('<meta charset="utf-8">','<meta charset="utf-8">\n<meta name="color-scheme" content="dark">\n<style>:root{color-scheme:only dark;background:#0B1422}</style>')
sub('<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<meta name="color-scheme" content="dark">','<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">')
sub('html,body{margin:0;height:100%;background:#0B1422;',':root{color-scheme:only dark}\nhtml,body{margin:0;height:100%;background:#0B1422;')
# the four main sounds are in the page itself; first.js, right after the welcome card, sets everything that depends on the visit
import ast
names=re.findall(r"\{ name: '([^']+)', label:",PAINT); assert names==[re.search(r"name: '([^']+)'",x).group(1) for x in sc],names
music=audio[audio.index('var SCENE_MUSIC = {'):];music=music[:music.index('};')]
for n in names: assert f"'{n}': [" in music,n+' has no music in SCENE_MUSIC (audio.js)'
sounds=ast.literal_eval(re.search(r'var SOUNDS = (\[\[.*?\]\]);',audio).group(1))
chip=lambda k,t:f'<button type="button" class="chip" data-snd="{k}" aria-pressed="{"true" if k=="scene" else "false"}"><span data-t="{t}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 7"/></svg>{t}</span></button>'
first=open('first.js').read()
for n in names:
    if f"'{n}':" not in first: print('note: no colours in first.js for',n,'(run tools/wash.js)')
    if first.count(f"'{n}'")<(2 if f"'{n}':" in first else 1): print('note:',n,'is in neither DAY nor NIGHT in first.js')
for a,b in (('/*NAMES*/[]',names),('/*SOUNDS*/[]',sounds)): assert first.count(a)==1; first=first.replace(a,json.dumps(b,separators=(',',':')))
pick='<div class="pick" role="group" aria-label="Choose a sound" id="pick1">'
sub(pick+'</div>',pick+''.join(chip(*s) for s in sounds[:4])+'</div>')
sub('</main>',"</main>\n<script>\n(function () {\n  'use strict';\n"+first+'})();\n</script>')

for x,y in [
 (";letter-spacing:4px;text-transform:lowercase;color:rgba(234,240,247,.75);",";font-weight:500;letter-spacing:1px;color:#F8FAFD;text-shadow:0 1px 3px rgba(11,20,34,.85),0 0 14px rgba(11,20,34,.7),0 0 40px rgba(11,20,34,.6);"),
 (".hint{position:fixed;right:22px;top:22px;font-size:13px;color:rgba(234,240,247,.55);",".hint{position:fixed;right:calc(22px + env(safe-area-inset-right));top:calc(22px + env(safe-area-inset-top));font-size:14px;color:rgba(248,250,253,.92);text-shadow:0 1px 2px rgba(11,20,34,.65),0 0 12px rgba(11,20,34,.6),0 0 30px rgba(11,20,34,.5);"),
 (".clock{position:fixed;left:22px;top:20px;",".clock{position:fixed;left:calc(22px + env(safe-area-inset-left));top:calc(20px + env(safe-area-inset-top));"),
 (".veil{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;",".veil{position:fixed;inset:0;display:flex;overflow-y:auto;"),
  (".veil.gone{opacity:0;filter:blur(14px);transform:scale(1.04);pointer-events:none}\n",""),
 (";transition:opacity 3.2s ease,filter 3.2s ease,transform 3.2s ease;z-index:3",";z-index:3"),
 (".card{max-width:560px;",".card{margin:auto;max-width:560px;"),
 ("letter-spacing:1px;color:rgba(234,240,247,.6);z-index:4}","letter-spacing:1px;color:rgba(248,250,253,.9);text-shadow:0 1px 2px rgba(11,20,34,.6),0 0 14px rgba(11,20,34,.55);z-index:4}"),
 ("rgba(11,20,34,.35),rgba(11,20,34,.82))}","rgba(11,20,34,.08),rgba(11,20,34,.34))}"),
 (".small{margin:0;font-size:14px;color:#8FA1B8}",".small{margin:0;font-size:14px;color:#C3CFDD}"),
 ("text-transform:uppercase;color:#9FB0C6}","text-transform:uppercase;color:#C3CFDD}"),
]: sub(x,y)
a=o.index('#sky{position');b=o.index('\n',a);o=o[:a]+open('sky.css').read().strip()+o[b:]
a=o.index('.bar{position:fixed');b=o.index('.clock{position');o=o[:a]+open('bar.css').read()+o[b:]
a=o.index('.plist{flex-basis');b=o.index('.sr{position');o=o[:a]+open('pl.css').read()+'\n'+o[b:]
sub('@media (max-width:640px){.bar{border-radius:20px;bottom:12px}.bar input[type=range]{width:80px}}\n',open('phone.css').read())
# at the end of the page's own styles (the last style block; the first one only holds the dark start colour)
i=o.rindex('</style>');o=o[:i]+open('welcome.css').read()+open('breathe.css').read()+o[i:]
open(S,'w').write(o)
