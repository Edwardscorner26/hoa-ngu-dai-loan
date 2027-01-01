"""Bam ngau nhien: monkey.py seed w h theme giay"""
from lib import *
import random, sys, time, collections
seed,w,h,scheme,secs=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],float(sys.argv[5]); rnd=random.Random(seed); u=serve()
CHECK='''()=>{const v=document.querySelector('#view');const o=[];if(!v)return ['mat #view'];const t=v.innerText;
if(t.trim().length<8&&!v.querySelector('canvas,img,svg'))o.push('trang trang');
const m=t.match(/.{0,25}(undefined|NaN|\\[object|Invalid Date).{0,25}/);if(m)o.push('chu hong: '+m[0]);
const mo=document.querySelector('.modal-wrap');if(mo){const q=mo.innerText.match(/.{0,25}(undefined|NaN|\\[object).{0,25}/);if(q)o.push('chu hong trong hop thoai: '+q[0]);}
const d=document.documentElement;if(d.scrollWidth>innerWidth+1){const e=[...document.querySelectorAll('#view *,.modal *')].find(x=>x.getBoundingClientRect().right>innerWidth+1&&getComputedStyle(x).position!=='fixed');o.push('tran ngang '+(d.scrollWidth-innerWidth)+'px: '+(e?e.tagName+'.'+e.className+' '+(e.innerText||'').slice(0,20):'?'));}
if(document.querySelectorAll('.modal-wrap').length>2||document.querySelectorAll('.modal-wrap .wm').length>1)o.push('hai hop thoai chong nhau');
try{JSON.parse(localStorage.getItem('tocfl-tw-state-v1')||'{}')}catch(e){o.push('du lieu hong')}
return o}'''
PICK='''()=>{const q='a[href^="#"],button:not([disabled]),input:not([type=file]):not([type=hidden]),select,textarea,summary,.tr,[data-w],label.opt';
const root=document.querySelector('.modal-wrap')||document;const L=[...root.querySelectorAll(q)].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>3&&r.height>3&&s.visibility!=='hidden'&&s.display!=='none'&&!e.closest('[hidden]')&&!/^(rst|exp|imp|expBtn|saveKey|dl)/.test(e.id)&&!/Xóa toàn bộ|Xóa hết|Tải về máy|Gửi mail|Xuất|Sao lưu|tải xuống|Tải bản/i.test(e.innerText||'')});
window.__L=L;return L.map(e=>[e.tagName,e.type||'',(e.id?'#'+e.id:'')+' '+(e.getAttribute('href')||'')+' '+(e.innerText||e.getAttribute('aria-label')||'').slice(0,24).replace(/\\n/g,' ')])}'''
TXT=['你好','dian','điện','wo3 shi4','變壓器','xin chao','abc <b>','我是越南人。','　','1','電源的效率很高']
found=collections.OrderedDict(); trail=[]; n=0; slow=collections.Counter()
def bad(k,why):
    key=why[:70]
    if key not in found: found[key]=(why,list(trail[-6:]))
with sync_playwright() as p:
    b,c,g=ctx(p,w,h,touch=w<1000,color_scheme=scheme); g.on('dialog',lambda d:d.dismiss()); g.set_default_timeout(4000)
    g.add_init_script("window.__rej=[];addEventListener('unhandledrejection',e=>__rej.push(String(e.reason&&e.reason.stack||e.reason).slice(0,300)));window.__lt=[];try{new PerformanceObserver(l=>l.getEntries().forEach(e=>__lt.push(Math.round(e.duration)))).observe({entryTypes:['longtask']})}catch(e){}")
    g.goto(u+'#home'); g.wait_for_selector('#view h1')
    # nguoi hoc da co tien do
    g.evaluate("""()=>{const S=Core.Store.state;LESSONS.slice(0,%d).forEach(l=>{S.lessons[l.id]={step:0,max:9,done:true,doneAt:Date.now(),results:{},errors:[]};l.structures.forEach(s=>{S.structures[s]={mastery:40,attempts:4,correct:2,introduced:Date.now()}});l.vocab.slice(0,4).forEach(v=>{Core.SRS.card(v[0])})});Core.Store.save()}"""%rnd.choice([0,1,6,20]))
    routes=g.evaluate("Object.keys(App.routes).filter(r=>!r.endsWith('-x'))")
    arg=g.evaluate("""()=>[].concat(LESSONS.map(l=>'lesson-'+l.id),GRAMMAR.map(l=>'grammar-'+l.id),LISTENING.map(l=>'listen-'+l.id),READING.map(l=>'read-'+l.id),WRITING.map(l=>'write-'+l.id),EXAMS.map(l=>'exam-'+l.id),PRO_TOPICS.map(l=>'pro-'+l.id),(window.TOPICS||[]).map(l=>'topic-'+l.id),TRIPS.map(t=>'trip-'+t.id),BASICS.map(t=>'basic-'+t.id),['noi-first','noi-doi-lab','mau-A1','mau-C1','am-ng','am-cap','hv-duoi','hv-nghe','hv-bay','nhai-l-a1','nhai-doi-lab','in-tp-food','dau-zhong','bo-zhong'].concat(DOI.scenes.map(s=>'doi-'+s.id),['doi-gia','doi-nuot','doi-giong','doi-y','doi-cap','doi-chu','doi-loa','doi-lanh','doi-tat','doi-nhan','doi-tuan','doi-cuu','doi-mach','doi-dai','doi-so','doi-bien','doi-bien-7','doi-nhan-khongco','doi-khongco'],CHATS.chats.map(c=>'doi-nhan-'+c.id)),['noi-khongco','noi-trip-boba','noi-lesson-a1-1','noi-khongco','trip-khongco','basic-khongco','lop-KHONGCO','w-96fb58d3','c-8b8a','viet-96fb58d3','w-0','c-zz','lesson-khongco','exam-khongco','topic-khongco','rec-khongco','linhtinh'])""")
    if BEN: en_ready(g); routes=[r for r in ENR if r.count('-')<2]; arg=g.evaluate("()=>En.bai.map(x=>'en-bai-'+x.id).concat(En.canh.flatMap(x=>['en-canh-'+x.id,'en-noi-'+x.id,'en-nhai-'+x.id]),En.topics.map(x=>'en-topic-'+x.id),En.LV.flatMap(l=>['en-mau-'+l,'en-nghe-'+l]),En.amSets().map(x=>'en-am-'+x.id),En.nganh.map(x=>'en-pro-'+x.id),En.docs().map(x=>'en-doc-'+x.id))")
    t0=time.time(); left=0
    while time.time()-t0<secs:
        if left<=0:
            r='#'+rnd.choice(routes+rnd.sample(arg,min(20,len(arg)))); trail.append('=> '+r); g.evaluate("h=>{document.querySelectorAll('.modal-wrap [data-close]').forEach(x=>x.click());location.hash=h}",r); g.wait_for_timeout(120); left=rnd.randint(5,14)
        left-=1
        try:
            if rnd.random()<.05: trail.append('Quay lai'); g.go_back(wait_until='commit'); g.wait_for_timeout(100)
            elif rnd.random()<.03: trail.append('Tai lai trang'); g.reload(); g.wait_for_selector('#view > *')
            L=g.evaluate(PICK)
            if not L: g.wait_for_timeout(150); left-=2
            else:
                i=rnd.randrange(len(L)); tag,ty,name=L[i]; trail.append(tag+' '+name.strip()); n+=1; g.evaluate('window.__lt.length=0')
                if tag in('INPUT','TEXTAREA') and ty not in('checkbox','radio','range','button'):
                    g.evaluate("([i,t])=>{const e=__L[i];if(!e||!e.isConnected)return;e.focus();e.value=e.type==='number'||e.type==='time'||e.type==='date'?'':t;e.dispatchEvent(new Event('input',{bubbles:true}));if(Math.random()<.5)e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));if(Math.random()<.4&&e.form)e.form.requestSubmit()}",[i,rnd.choice(TXT)])
                elif tag=='SELECT': g.evaluate("([i,k])=>{const e=__L[i];if(!e||!e.isConnected||!e.options.length)return;e.selectedIndex=k%e.options.length;e.dispatchEvent(new Event('change',{bubbles:true}))}",[i,rnd.randrange(50)])
                else: g.evaluate("i=>{const e=__L[i];if(e&&e.isConnected)e.click()}",i)
                g.wait_for_timeout(rnd.choice([10,40,120,350]))
        except Exception as e:
            s=str(e).split('\n')[0]
            if 'Execution context' in s or 'navigat' in s: g.wait_for_timeout(200)
            else: bad(n,'thao tac: '+s[:150])
        try:
            for x in g.evaluate(CHECK): 
                g.wait_for_timeout(250)
                if x in g.evaluate(CHECK): bad(n,x+' @'+g.evaluate('location.hash'))
            for x in g.evaluate('__rej.splice(0)'): bad(n,'promise: '+x)
            lt=[x for x in g.evaluate('__lt.splice(0)') if x>250]
            if lt: slow[(trail[-1][:40],g.evaluate('location.hash')[:20])]=max(lt)
        except Exception as e: pass
        for x in g.errs: bad(n,'loi trang: '+x)
        g.errs.clear()
    print(f'== seed {seed} {w}x{h} {scheme}: {n} thao tac, {len(found)} loi')
    for why,tr in found.values(): print(' *',why,'\n     ',' | '.join(tr))
    if slow: print('  cham:',slow.most_common(6))
    b.close()
