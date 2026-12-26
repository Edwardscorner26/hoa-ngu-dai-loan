"""Giong doc, toc do, trang nghe: audio.py (giong may) | audio.py thu (tieng thu san)"""
from lib import *
import sys
THU=len(sys.argv)>1
u=serve(); R=[]
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
with sync_playwright() as p:
    b,c,g=ctx(p); g.goto(u+'#listen'); g.wait_for_selector('.item'); g.evaluate(TAPE if THU else NOTAPE)
    ids=g.eval_on_selector_all('.item','a=>a.map(x=>x.getAttribute("href"))'); L=ids[0]
    say=lambda:g.evaluate('__say'); clr=lambda:g.evaluate('__say.length=0')
    go=lambda h:(g.evaluate("h=>{location.hash=h}",h),g.wait_for_timeout(150))
    g.goto(u+L); g.wait_for_selector('#playAll'); lines=g.evaluate("LISTENING.find(x=>'#listen-'+x.id===%r).lines.map(l=>l[1])"%L)
    g.click('#playAll'); g.wait_for_timeout(400); ck('nut doi thanh Dung',g.inner_text('#playAll')=='Dừng'); go('#dict'); g.wait_for_timeout(2500)
    ck('roi trang thi ngung doc',not [x for x in say() if x['hash']!=L] and not g.query_selector('#playAll'))
    go(L); clr(); g.evaluate("document.querySelector('.line [data-rep=\"0\"]').click()"); g.wait_for_timeout(200); go('#home'); g.wait_for_timeout(1800); ck('lap 3 lan roi roi trang',len(say())==1)
    go(L); g.evaluate("document.querySelector('#tab-q input').click()"); n0=g.evaluate("document.querySelectorAll('#tab-q input:disabled').length")
    g.evaluate("document.querySelector('#tZh').click()"); g.evaluate("document.querySelector('#tTr').click()"); ck('dap an con nguyen khi bat chu Han',n0>0 and g.evaluate("document.querySelectorAll('#tab-q input:disabled').length")==n0,n0); ck('chu Han va ban dich hien',g.evaluate("document.querySelectorAll('.line .zh').length==document.querySelectorAll('.line').length && !!document.querySelector('.line p.small')"))
    g.evaluate("document.querySelector('#tZh').click();document.querySelector('#tPy').click()"); ck('bat phien am tu bat chu Han',g.is_checked('#tZh') and g.evaluate("document.querySelectorAll('.lines rt').length>0"))
    g.click('[data-tab=d]'); g.fill('#dict-0','你好'); g.evaluate("document.querySelector('#tTr').click()"); g.click('[data-tab=q]'); g.click('[data-tab=d]'); ck('bai chep con nguyen',g.input_value('#dict-0')=='你好')
    g.evaluate("document.querySelector('#dict-0').value=%s"%json.dumps(lines[0])); g.click('#dictCheck'); ck('cham chinh ta','%' in g.inner_text('#dictSum'),g.inner_text('#dictSum')[:40])
    clr(); g.evaluate("document.querySelector('#playAll').click()"); g.wait_for_timeout(200); g.evaluate("document.querySelector('.line [data-play=\"3\"]').click()"); g.wait_for_timeout(3000); T=[x['text'] for x in say()]; ck('bam cau 4 khi nghe ca bai: chi doc cau 4 roi dung',T==[lines[0],lines[3]] and g.inner_text('#playAll')=='Nghe cả bài',[t[:6] for t in T])
    clr(); g.evaluate("__ms=20;document.querySelector('#playAll').click()"); g.wait_for_function("document.querySelector('#playAll').innerText==='Dừng'"); g.wait_for_function("document.querySelector('#playAll').innerText==='Nghe cả bài'",timeout=25000); ck('nghe het bai dung thu tu',[x['text'] for x in say()]==lines and g.inner_text('#playAll')=='Nghe cả bài',len(say()))
    g.evaluate("__ms=60"); clr(); g.evaluate("document.querySelector('#playAll').click()"); g.wait_for_timeout(200); g.select_option('#rate','1.75'); g.wait_for_timeout(300); s=say(); ck('doi toc do khi dang nghe: doc lai cau do ngay',[x['text']==lines[0] for x in s][:2]==[True,True] and s[1]['rate']>=1.6>1.2>s[0]['rate'],[x['rate'] for x in s]); g.click('#playAll'); g.wait_for_timeout(1500); ck('bam Dung thi dung',len(say())==2)
    go(ids[1]); ck('bai sau giu toc do vua chon',g.input_value('#rate')=='1.75')
    ex=g.evaluate("EXAMS.find(e=>e.skill==='listen').id"); go('#exam-'+ex); g.click('[data-start=practice]'); clr(); g.wait_for_selector('#play')
    A9=g.evaluate("(()=>{const e=EXAMS.find(e=>e.skill==='listen');return JSON.stringify(e)})()")
    g.click('#play'); g.wait_for_timeout(250); g.evaluate("document.querySelector('[data-go=\"9\"]').click();document.querySelector('#play').click()"); g.wait_for_timeout(6000)
    s=[x['text'] for x in say()]; ck('de nghe: doi cau roi bam nghe ngay, khong lan cau cu',len(s)==len(set(s)),[t[:8] for t in s]); ck('nut nghe tro lai',g.inner_text('#play').strip()=='Nghe lại',g.inner_text('#play'))
    go('#prefs'); g.wait_for_selector('#pRate'); v=g.eval_on_selector_all('#pRate option','a=>a.map(x=>x.value)'); ck('toc do cai dat',v==['0.6','0.75','0.9','1','1.25','1.5','1.75','2'],v); g.select_option('#pRate','2'); clr(); g.click('[data-say]'); g.wait_for_timeout(200); ck('nghe thu dung 2x',say()[0]['rate']==2); g.reload(); g.wait_for_selector('#pRate'); ck('luu 2x sau khi tai lai',g.input_value('#pRate')=='2')
    g.evaluate("Core.Store.state.settings.rate=0.8;Core.Store.save()"); g.reload(); g.wait_for_selector('#pRate'); ck('may cu dang de 0.8 van giu',g.input_value('#pRate')=='0.8')
    # doan dai chia cum; trinh duyet quen bao xong
    r=g.evaluate("(async()=>{__say.length=0;const t='今天我們討論這個電源的設計問題，還有測試的結果。'.repeat(12);__ms=5;const ok=await Core.Speech.speak(t,1);return [ok,__say.length,__say.map(x=>x.text).join('')===t,Math.max(...__say.map(x=>x.text.length))]})()"); ck('doan dai chia cum, khong mat chu',r[0] and r[1]>1 and r[2] and r[3]<=80,r)
    r=g.evaluate("(async()=>{const S=speechSynthesis,o=S.speak;S.speak=function(u){const e=u.onend;o.call(S,Object.assign(u,{onend:null}))};const t0=Date.now();const ok=await Promise.race([Core.Speech.speak('你好',1),new Promise(r=>setTimeout(()=>r('treo'),6000))]);S.speak=o;return [ok,Date.now()-t0]})()"); ck('trinh duyet quen bao xong: khong treo',r[0] is True,r)
    ck('khong loi trang',not g.errs,g.errs); print('TONG',sum(R),'/',len(R)); b.close()
