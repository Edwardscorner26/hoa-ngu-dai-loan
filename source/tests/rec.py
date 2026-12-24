"""Trang ghi am voi bai mau va am thanh that (tone wav), tra tu, chu de, tro choi"""
from lib import *
import sys, io, wave, struct, math, base64
w,h=int(sys.argv[1]),int(sys.argv[2]); u=serve(); R=[]
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
Z=['今天我們討論這個電源的設計。','首先看一下輸入電壓跟輸出電流。','變壓器的溫度有點高。','所以我們要換一個比較大的鐵芯。','大家有沒有問題？','好，那我們繼續看下一頁。','這裡的開關頻率是一百千赫。','效率大概是百分之九十五。']
L=[dict(s=i*1.5,e=i*1.5+1.4,zh=z,vi='Câu dịch số %d.'%(i+1),en='Sentence %d.'%(i+1)) for i,z in enumerate(Z)]
def wav(sec):
    f=io.BytesIO(); x=wave.open(f,'wb'); x.setnchannels(1); x.setsampwidth(2); x.setframerate(8000); x.writeframes(b''.join(struct.pack('<h',int(3000*math.sin(i*.3))) for i in range(int(8000*sec)))); x.close(); return base64.b64encode(f.getvalue()).decode()
with sync_playwright() as p:
    b,c,g=ctx(p,w,h,touch=w<1000); g.set_default_timeout(9000); g.goto(u+'#rec'); g.wait_for_selector('#view h1')
    g.evaluate("""async([L,wv])=>{const o=await new Promise((r,j)=>{const q=indexedDB.open('hoa-ngu-ghi-am',1);q.onsuccess=()=>r(q.result);q.onerror=j});const put=(s,v)=>new Promise((r,j)=>{const t=o.transaction(s,'readwrite');t.objectStore(s).put(v);t.oncomplete=r;t.onerror=()=>j(t.error)});const u=Uint8Array.from(atob(wv),c=>c.charCodeAt(0));
     await put('recs',{id:'r-a',title:'Họp thiết kế nguồn',name:'a.wav',created:Date.now(),duration:12,lines:L,gl:{},my:[]});await put('audio',{id:'r-a',blob:new Blob([u],{type:'audio/wav'})});await put('recs',{id:'r-b',title:'Không có âm thanh',name:'b.wav',created:Date.now(),duration:12,lines:L,gl:{},my:[]});}""",[L,wav(12)])
    go=lambda q:(g.evaluate("h=>{location.hash=h}",q),g.wait_for_timeout(200)); ov=lambda:g.evaluate("document.documentElement.scrollWidth-innerWidth")
    go('#home'); go('#rec'); g.wait_for_selector('a[href="#rec-r-a"]'); ck('danh sach bai',ov()<=1)
    g.evaluate("(()=>{const P=HTMLMediaElement.prototype.play;window.__au=null;HTMLMediaElement.prototype.play=function(){window.__au=this;this.muted=true;return P.call(this)}})()")
    go('#rec-r-a'); g.wait_for_selector('.rl-zh'); ck('hien du 8 cau, pinyin, dich',g.evaluate("document.querySelectorAll('.rl-zh').length==8&&document.querySelectorAll('.rl-vi').length==8&&document.querySelectorAll('.rl-zh rt,.rl-py').length>0")); ck('khong tran ngang',ov()<=1,ov())
    v=g.eval_on_selector_all('#bS option','a=>a.map(x=>x.value)'); ck('du toc do 0.6-2',v==['0.6','0.75','0.9','1','1.25','1.5','1.75','2'],v)
    g.evaluate("document.querySelector('[data-play=\"2\"]').click()"); g.wait_for_timeout(500); ck('nghe tu cau 3',g.evaluate("__au&&!__au.paused&&__au.currentTime>=3&&__au.currentTime<4.6"),g.evaluate("__au&&__au.currentTime"))
    g.select_option('#bS','2'); g.wait_for_timeout(150); t0=g.evaluate("[__au.currentTime,performance.now()]"); g.wait_for_timeout(1000); t1=g.evaluate("[__au.currentTime,performance.now(),__au.playbackRate]"); sp=(t1[0]-t0[0])/((t1[1]-t0[1])/1000); ck('phat dung 2x',t1[2]==2 and 1.6<sp<2.4,round(sp,2)); go('#home'); g.wait_for_timeout(200); ck('roi trang thi dung am thanh',g.evaluate("__au.paused"))
    go('#rec-r-a'); g.wait_for_selector('.rl-zh'); ck('nho toc do 2x',g.input_value('#bS')=='2'); g.evaluate("document.querySelector('[data-play=\"0\"]').click()"); g.wait_for_timeout(300); ck('mo lai van phat 2x',g.evaluate("__au.playbackRate")==2)
    go('#rec-r-b'); g.wait_for_selector('.rl-zh'); g.evaluate("__say.length=0;document.querySelector('[data-play=\"0\"]').click()"); g.wait_for_timeout(700); s=g.evaluate('__say'); ck('khong co am thanh: dung giong may, 2x',s and s[0]['rate']==2 and s[0]['text']==Z[0],s[:1]); g.select_option('#bS','1.25'); g.wait_for_timeout(250); s=g.evaluate('__say'); ck('doi toc do khi may dang doc',s[-1]['rate']==1.25,s[-1]); n=g.evaluate('__say.length'); go('#home'); g.wait_for_timeout(1500); ck('roi trang thi giong may dung',g.evaluate('__say.length')==n)
    # tro choi chu de
    for t in g.evaluate("TOPICS.slice(0,2).map(t=>t.id)"):
        go('#topic-'+t); g.evaluate("document.querySelector('[data-mode=quiz]').click()"); g.wait_for_timeout(80)
        for k in range(10):
            g.wait_for_selector('[data-o]:not([disabled])'); g.evaluate("document.querySelectorAll('[data-o]')[%d].click()"%(k%4)); g.wait_for_timeout(60); g.click("#gNext"); g.wait_for_timeout(40)
        ck('choi 10 cau '+t,ov()<=1 and 'undefined' not in g.inner_text('#view'),g.inner_text('#view')[:50].replace('\n',' '))
    # tra tu
    for q,exp in(('điện áp','電壓'),('dianya','電壓'),('變壓器','變壓器'),('điện','電'),('capacitor','電容')):
        go('#dict'); g.wait_for_selector('#dq'); g.fill('#dq',q); g.keyboard.press('Enter')
        try: g.wait_for_function("x=>[...document.querySelectorAll('#view a[lang],#view .d-w')].slice(0,12).some(e=>e.innerText.includes(x))",arg=exp,timeout=9000); ok=True
        except Exception: ok=False
        ck('tra '+q,ok and ov()<=1,g.eval_on_selector_all('.d-w','a=>a.slice(0,5).map(x=>x.innerText)'))
    ck('khong loi trang',not g.errs,g.errs); print('TONG',sum(R),'/',len(R)); b.close()
