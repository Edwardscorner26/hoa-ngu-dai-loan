"""Mat du lieu: hai tab, dong bo giua chung, bo nho day, de thi do dang"""
from lib import *
import sys
if len(sys.argv)>1: import lib; lib.ROOT=sys.argv[1]
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=(sys.argv[1] if len(sys.argv)>1 else ROOT))); threading.Thread(target=s.serve_forever,daemon=True).start(); u='http://127.0.0.1:%d/'%s.server_address[1]
R=[]
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
K='tocfl-tw-state-v1'
with sync_playwright() as p:
    b,c,g=ctx(p); g.set_default_timeout(6000); go=lambda q,h:(q.evaluate("h=>{location.hash=h}",h),q.wait_for_timeout(150)); st=lambda q,e:q.evaluate("Core.Store.state."+e); disk=lambda q,e:q.evaluate("JSON.parse(localStorage.getItem('%s'))%s"%(K,e))
    g.goto(u+'#home'); g.wait_for_selector('#view h1')
    # 1 hai tab
    g2=c.new_page(); g2.errs=[]; g2.on('pageerror',lambda e:g2.errs.append(str(e))); g2.goto(u+'#vocab'); g2.wait_for_selector('.vrow')
    g.evaluate("App.setMastered(['你好'],true)"); g2.wait_for_timeout(200); g2.evaluate("App.setMastered(['謝謝'],true)"); g.wait_for_timeout(200)
    v=disk(g,'.vocab'); ck('hai tab: khong ghi de tien do cua nhau','你好' in v and '謝謝' in v,list(v)); ck('tab 1 thay viec tab 2 lam',g.evaluate("Core.SRS.isMastered('謝謝')"))
    g.evaluate("App.setMastered(['謝謝'],false)"); g2.wait_for_timeout(200); g2.evaluate("App.setMastered(['再見'],true)"); g.wait_for_timeout(200); ck('bo danh dau o tab 1 khong song lai',not disk(g,'.vocab')['謝謝'].get('mastered'))
    # 2 dong bo xong giua bai hoc: tien do bai van phai luu
    go(g,'#lesson-a1-1'); g.wait_for_selector('[data-nav=next]'); g.evaluate("Core.Store.mergeIn(JSON.parse(JSON.stringify(Core.Store.state)))"); g.click('[data-nav=next]'); a=st(g,"lessons['a1-1'].step"); ck('dong bo giua bai hoc roi hoc tiep: van luu buoc',a==1,a)
    g.evaluate("(()=>{const o=JSON.parse(JSON.stringify(Core.Store.state));o.vocab['電']={ease:2.4,ivl:0,reps:0,lapses:0,due:1,added:Date.now(),mod:Date.now()};Core.Store.mergeIn(o)})()"); g.wait_for_timeout(150); g.wait_for_selector('[data-nav=next]'); 
    if g.query_selector('[data-more]'): 
        while g.query_selector('[data-more]'): g.click('[data-more]')
    g.click('[data-nav=next]'); a=st(g,"lessons['a1-1'].step"); ck('dong bo co du lieu moi roi hoc tiep',a==2 and g.evaluate("!!Core.Store.state.vocab['電']"),a)
    w=g.evaluate('WRITING[0].id'); go(g,'#write-'+w); g.fill('#wIn','我是學生。'); g.evaluate("Core.Store.mergeIn(JSON.parse(JSON.stringify(Core.Store.state)))"); g.fill('#wIn','我是學生。我學中文。'); g.wait_for_timeout(1000); ck('dong bo giua luc viet bai: ban nhap van luu',st(g,"writing['%s'].draft"%w)=='我是學生。我學中文。'); g.click('#wCheck'); ck('ban da kiem tra van luu',st(g,"writing['%s'].versions.length"%w)==1)
    go(g,'#prefs'); g.evaluate("Core.Store.mergeIn(JSON.parse(JSON.stringify(Core.Store.state)))"); g.select_option('#pRate',index=0); ck('dong bo giua trang Cai dat: chon van luu',st(g,'settings.rate')==0.6,st(g,'settings.rate'))
    # 3 de thi do dang
    ex=g.evaluate("EXAMS.find(e=>e.skill!=='listen').id"); go(g,'#exam-'+ex); g.click('[data-start=exam]'); 
    for k in range(3): g.click('.xopt >> nth=1'); g.click('[data-step="1"]')
    g.reload(); g.wait_for_selector('.mode-grid'); q=g.query_selector('[data-start=resume]'); ck('tai lai trang giua de thi: co nut lam tiep',bool(q),g.inner_text('.mode-grid')[:60].replace('\n',' '))
    if q:
        q.click(); g.wait_for_selector('.qnav'); ck('con du cau da tra loi va dong ho',g.evaluate("document.querySelectorAll('.qnav .done').length")==3 and 'Còn' in g.inner_text('#timer'),g.inner_text('#timer')); ck('dap an dung cho cu',g.evaluate("(document.querySelector('[data-go=\"0\"]').click(),document.querySelectorAll('.xopt')[1].classList.contains('sel'))"))
        g.click('#submit'); g.click('#subYes'); g.wait_for_selector('.review'); go(g,'#home'); go(g,'#exam-'+ex); ck('nop bai xong thi khong con nut lam tiep',not g.query_selector('[data-start=resume]'))
    # 4 bo nho day
    g.evaluate("(()=>{const o=Storage.prototype.setItem;window.__o=o;Storage.prototype.setItem=function(k,v){if(k.startsWith('tocfl-tw-state'))throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}})()"); g.evaluate("App.setMastered(['好'],true)"); g.wait_for_timeout(150); t=g.evaluate("(document.querySelector('.modal-wrap')||{}).textContent||''"); ck('bo nho day: co bao',('đầy' in t or 'chưa lưu' in t.lower()),t); g.evaluate("(()=>{Storage.prototype.setItem=window.__o})()")
    # 5 xoa toan bo o tab 1, tab 2 khong lam song lai
    g2.evaluate("App.setMastered(['再見'],true)"); g.evaluate("Core.Store.reset()"); g2.wait_for_timeout(200); g2.evaluate("App.setMastered(['好'],true)"); g.wait_for_timeout(200); v=disk(g,'.vocab'); ck('xoa toan bo roi: tab kia khong lam song lai',list(v)==['好'],list(v))
    ck('khong loi trang',not g.errs and not g2.errs,(g.errs,g2.errs)); print('TONG',sum(R),'/',len(R)); b.close()
