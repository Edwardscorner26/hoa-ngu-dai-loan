"""Xuat moi cau can thu kem cach doc (App.doiLines) -> viec/jobs.json. Can playwright va trang da dung xong."""
import sys, os, io, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from duong import *
sys.path.insert(0, os.path.join(REPO,'source','tests')); sys.dont_write_bytecode = True
from lib import *
u=serve()
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True); g=b.new_page(); g.goto(u+'#home'); g.wait_for_selector('#view h1')
    r=g.evaluate("""()=>{const Z={'ˊ':2,'ˇ':3,'ˋ':4,'˙':5},zy=p=>{let s=Core.sylToZhuyin(p),t=1;for(const c in Z)if(s.includes(c)){t=Z[c];s=s.replace(c,'')}return s+t};
return App.doiLines().map(([g,r,s])=>{const T=[];s.split(/(\\{[^}]+\\})/).forEach(p=>{const m=p.match(/^\\{([^|]+)\\|([^}]+)\\}$/);if(m){T.push({z:m[1],py:m[2],zy:m[2].split(' ').map(zy)});return}if(!p)return;Core.segment(p).forEach(t=>{if(!t.han){T.push({t:t.w});return}const c=Array.from(t.w),ss=Core.sylls(t.py);c.forEach((ch,i)=>T.push({c:ch,zy:ss.length===c.length?zy(ss[i]):''}))})});return {k:App.clip.key(r,s),g,r,s,p:App.clip.plain(s),T}})}"""); b.close()
io.open(D('jobs.json'),'w',encoding='utf-8').write(json.dumps(r,ensure_ascii=False)); print(len(r)); print([x for x in r if '{' in x['s']][:2]); print(json.dumps(r[5],ensure_ascii=False)[:600]); from collections import Counter; print(Counter(x['r'] for x in r))
