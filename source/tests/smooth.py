"""Do muot khi bam don dap tren may yeu: smooth.py 360 740 [cham CPU, mac dinh 4]
In: khung hinh cham nhat, so khung > 50 ms, do tre tu luc bam den luc thay doi."""
from lib import *
import sys
w,h=int(sys.argv[1]),int(sys.argv[2]); slow=int(sys.argv[3]) if len(sys.argv)>3 else 4; u=serve()
REC='''()=>{window.__f=[];let l=0,on=true;const s=t=>{if(l)__f.push(t-l);l=t;if(on)requestAnimationFrame(s)};requestAnimationFrame(s);window.__stop=()=>{on=false;return __f}}'''
def stat(f): f=sorted(f); n=len(f) or 1; return dict(khung=n,cham_nhat=round(max(f or [0])),p95=round(f[int(n*.95)-1] if n>1 else 0),tren50=sum(x>50 for x in f))
with sync_playwright() as p:
    b,c,g=ctx(p,w,h,touch=w<1000); g.goto(u+'#home'); g.wait_for_selector('#view h1')
    g.evaluate("()=>{const S=Core.Store.state;LESSONS.forEach(l=>{S.lessons[l.id]={step:0,max:99,done:true,results:{},errors:[]};l.vocab.forEach(v=>Core.SRS.card(v[0]))});Core.Store.save()}"); g.evaluate("location.hash='dict'"); g.wait_for_selector('.wotd'); g.wait_for_timeout(1500)
    cdp=c.new_cdp_session(g); cdp.send('Emulation.setCPUThrottlingRate',{'rate':slow}); bar='.tabs' if w<600 else '.nav'
    def run(name,js,wait=500):
        g.evaluate("window.scrollTo(0,0)"); g.wait_for_timeout(200); g.evaluate(REC); g.evaluate(js); g.wait_for_timeout(wait); r=stat(g.evaluate('__stop()')); print(f'{name:34}',r); return r
    links=g.eval_on_selector_all(bar+' a','a=>a.length')
    run('bam 40 lan cac muc menu, 60ms/lan',f"async()=>{{const a=[...document.querySelectorAll('{bar} a')];for(let i=0;i<40;i++){{a[(i*3)%a.length].click();await new Promise(r=>setTimeout(r,60))}}}}")
    run('bam 20 lan cung mot muc',f"async()=>{{const a=document.querySelectorAll('{bar} a')[2];for(let i=0;i<20;i++){{a.click();await new Promise(r=>setTimeout(r,50))}}}}")
    g.evaluate("location.hash='lesson-a1-1'"); g.wait_for_timeout(300)
    run('bai hoc: Tiep/Truoc 30 lan',"async()=>{for(let i=0;i<30;i++){const b=document.querySelector(i%5==4?'[data-nav=prev]':'[data-nav=next]');b&&!b.disabled&&b.click();await new Promise(r=>setTimeout(r,60))}}")
    g.evaluate("location.hash='exam-'+EXAMS[1].id"); g.wait_for_timeout(300); g.evaluate("document.querySelector('[data-start=practice]').click()")
    run('de thi: chuyen cau 30 lan',"async()=>{for(let i=0;i<30;i++){const n=document.querySelectorAll('[data-go]');n[(i*5)%n.length].click();await new Promise(r=>setTimeout(r,50))}}")
    g.evaluate("location.hash='vocab'"); g.wait_for_timeout(400)
    run('mo/dong hop thoai 12 lan',"async()=>{for(let i=0;i<12;i++){document.querySelectorAll('.vrow')[i].click();await new Promise(r=>setTimeout(r,70));document.querySelector('.modal-wrap [data-close]').click();await new Promise(r=>setTimeout(r,70))}}")
    run('cuon trang tu vung',"async()=>{for(let i=0;i<40;i++){window.scrollBy(0,400);await new Promise(r=>requestAnimationFrame(r))}}",100)
    g.evaluate("location.hash='dict'"); g.wait_for_timeout(500)
    run('go nhanh o tra tu',"async()=>{const q=document.querySelector('#dq');for(const s of ['d','di','die','dien','dien a','dien ap','dien','d','bien','bien ap']){q.value=s;q.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,70))}}",900)
    # thoi gian ve tung trang
    t=g.evaluate("""async()=>{const o={};for(const r of ['home','path','topics','review','grammar','vocab','listen','rec','read','viet','write','pro','exam','plan','errors','sync','prefs','more','notes','dict']){location.hash='x';await new Promise(r=>setTimeout(r,30));const a=performance.now();location.hash=r;await new Promise(r=>{addEventListener('hashchange',()=>requestAnimationFrame(()=>setTimeout(r)),{once:true})});o[r]=Math.round(performance.now()-a)}return o}"""); print('ve trang (ms, CPU cham x%d):'%slow,dict(sorted(t.items(),key=lambda x:-x[1])[:8])); print('loi',g.errs); b.close()
