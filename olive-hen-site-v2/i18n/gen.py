import json,re,sys
sys.path.insert(0,'i18n')
from ui import T
from breeds import B
norm=lambda s:re.sub(r'\s+',' ',s).strip()
nl={norm(e):n for e,n,f in T}; fr={norm(e):f for e,n,f in T}
probs=[]
for e,n,f in T:
    ph=set(re.findall(r'\{\w+\}',e))
    for x in (n,f):
        if set(re.findall(r'\{\w+\}',x))!=ph: probs.append(("placeholder",e,x))
    tags=sorted(re.findall(r'</?\w+',e))
    for x in (n,f):
        if sorted(re.findall(r'</?\w+',x))!=tags: probs.append(("tags",e,x))
open('site/js/i18n-ui.js','w').write("/* Interface translations (generated from i18n/ui.py) */\nwindow.I18N_UI = "+json.dumps({"nl":nl,"fr":fr},ensure_ascii=False,indent=1)+";\n")
open('site/js/i18n-breeds.js','w').write("/* Breed content translations (generated from i18n/breeds.py) */\nwindow.I18N_BREEDS = "+json.dumps(B,ensure_ascii=False,indent=1)+";\n")
keys=json.load(open('/tmp/keys.json'))
miss=[k for k in keys if k not in nl]
print("entries",len(T),"missing vs extracted:",miss[:20], "problems:",probs)
