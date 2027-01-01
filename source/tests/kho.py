"""Kho 10.000 tu (do von tu, hoc mot luot 20 tu, kiem tra, vao the on) va Phong doc (dan bai, pinyin theo tu chua biet, cham ra nghia, loc tu)"""
from lib import *
u=serve(); R=[]
def ok(n,t,i=''): R.append(bool(t)); print('OK ' if t else 'LOI',n,'' if t else i)
BAI='大學生學習中文\n近年來，越來越多外國學生來台灣學習中文。他們認為，繁體字雖然筆畫繁複，卻保留了漢字的脈絡。\n學者指出，語言能力的提升仰賴大量閱讀，而非單靠背誦詞彙。'
with sync_playwright() as p:
    b,c,g=ctx(p,390,844); g.set_default_timeout(12000); J=g.evaluate; g.goto(u+'#home'); g.wait_for_selector('#view h1'); J("location.hash='kho'"); g.wait_for_selector('#kB .drow',timeout=60000); J("Dict.whole()"); g.wait_for_function("()=>Dict.full",timeout=60000)
    n=J("App.Kho.list().length"); ok('kho du 10.000 tu',n==10000,n)
    bad=J("()=>App.Kho.list().filter(w=>!(App.wordInfo(w)||{}).vi||!(App.wordInfo(w)||{}).py).slice(0,10)"); ok('tu nao cung co nghia va pinyin',not bad,bad)
    J("location.hash='kho-do'"); g.wait_for_selector('#kQ .pk')
    for _ in range(60):
        if g.query_selector('.finish'): break
        J("()=>{const q=document.querySelector('.q-zh').textContent,v=(App.wordInfo(q).vi||'').split(/[;/]/)[0].trim(),o=[...document.querySelectorAll('.pk')],hard=App.Kho.rank(q)>2500;const n=document.querySelector('#bN,#dX');if(n){n.click();return}(hard?o[o.length-1]:o.find(x=>x.textContent.trim().startsWith(v))||o[0]).click()}"); g.wait_for_timeout(60)
        J("()=>{const n=document.querySelector('#bN,#dX');if(n)n.click()}"); g.wait_for_timeout(40)
    sz=J("App.Kho.size()"); ok('do von tu: biet toi khoang 2.500 thi ra 2.000-2.600',2000<=sz<=2600,sz)
    J("location.hash='kho-B2'"); g.wait_for_selector('[data-k]'); J("()=>{for(let k=0;k<3;k++)document.querySelector('[data-k=\"1\"]').click();for(let k=0;k<20&&document.querySelector('[data-k]');k++)document.querySelector('[data-k=\"0\"]').click()}"); g.wait_for_timeout(150)
    r=J("()=>({n:document.querySelectorAll('#kQ .drow').length,m:Object.values(Core.Store.state.vocab).filter(x=>x.mastered).length,l:Object.values(Core.Store.state.vocab).filter(x=>!x.mastered).length})"); ok('sang 3 tu da biet, hoc 20 tu, vao the on',r=={'n':20,'m':3,'l':20},r)
    g.click('#kT'); 
    for _ in range(70):
        if g.query_selector('.finish'): break
        J("()=>{const n=document.querySelector('#bN,#dX');if(n)return n.click();const o=document.querySelector('.pk:not([disabled])');if(o)o.click()}"); g.wait_for_timeout(45)
    ok('kiem tra xong co loi di tiep',bool(g.query_selector('.finish')) and bool(g.query_selector('.aft-n')))
    J("location.hash='review'"); g.wait_for_selector('#view .stats'); g.click('[data-sess=vocab]'); g.wait_for_timeout(300); ok('tu cua kho on duoc trong On tap',bool(g.query_selector('.flash')),g.inner_text('#view')[:120])
    J("location.hash='docbai'"); g.wait_for_selector('#pdT'); g.fill('#pdT','abc'); g.click('#pdG'); ok('khong phai chu Han thi nhac',J("location.hash")=='#docbai'); g.fill('#pdT',BAI); g.click('#pdG'); g.wait_for_selector('.pd-w')
    r=J("()=>({t:[...document.querySelectorAll('.pd p')].map(p=>{const q=p.cloneNode(true);q.querySelectorAll('rt,button').forEach(x=>x.remove());return q.textContent.trim()}),rt:document.querySelectorAll('.pd rt').length,w:document.querySelectorAll('.pd-w').length})"); ok('bai hien du chu, dung thu tu',r['t']==BAI.split('\n'),r['t']); ok('pinyin chi o tu chua biet',0<r['rt']<r['w']*.7,(r['rt'],r['w']))
    g.click('[data-m=none]'); a=J("document.querySelectorAll('.pd rt').length"); g.click('[data-m=all]'); z=J("document.querySelectorAll('.pd rt').length"); ok('tat, bat pinyin',a==0 and z>r['rt'],(a,z))
    J("[...document.querySelectorAll('.pd-w')].find(x=>x.dataset.pw==='脈絡'||x.classList.contains('nw')).click()"); g.wait_for_selector('.modal-wrap [data-a="1"]'); g.click('.modal-wrap [data-a="1"]'); g.wait_for_timeout(200); ok('cham tu, luu de on, hop dong lai',not g.query_selector('.modal-wrap [data-a]'))
    n0=J("Object.keys(Core.Store.state.vocab).length"); g.click('#pdA'); g.wait_for_timeout(150); ok('dua tu dang hoc vao the on',J("Object.keys(Core.Store.state.vocab).length")>n0)
    g.click('#pdD'); g.wait_for_timeout(200); ok('doc xong: cong so chu',J("App.playOf('docbai').x.c")>50 and bool(g.query_selector('.finish')))
    J("location.hash='docbai'"); g.wait_for_selector('[data-del]'); ok('bai duoc giu lai',True); g.click('[data-del]'); g.wait_for_timeout(100); ok('xoa bai',not g.query_selector('[data-del]')); ok('khong loi script',not g.errs,g.errs[:4]); b.close()
print('%d/%d'%(sum(R),len(R))); sys.exit(0 if all(R) else 1)
