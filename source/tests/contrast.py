"""Chu co du ro tren nen khong (WCAG AA: 4.5, chu to 3): contrast.py 390 844 light [a|b]  (a: trang, bai hoc; b: truyen, nhap mon, de thi, tro choi, the)"""
from lib import *
import sys
w,h,theme=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; part=sys.argv[4] if len(sys.argv)>4 else 'ab'; u=serve(); seen={}
CHK='''()=>{const cv=document.createElement('canvas');cv.width=cv.height=1;const x=cv.getContext('2d',{willReadFrequently:true}),memo={};
const rgb=c=>{if(memo[c])return memo[c];x.clearRect(0,0,1,1);x.fillStyle='#000';x.fillStyle=c;x.fillRect(0,0,1,1);const d=x.getImageData(0,0,1,1).data;return memo[c]=[d[0],d[1],d[2],d[3]/255]};
const L=c=>{const f=c.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]},over=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
const o=[];const T=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=T.nextNode()){if(!n.data.trim())continue;const e=n.parentElement;if(!e||e.closest('svg,.sr,.skip,script,style,[hidden],[disabled],.toast,.greet'))continue;const s=getComputedStyle(e),r=e.getBoundingClientRect();if(!r.width||s.visibility==='hidden'||s.display==='none'||+s.opacity<.1)continue;
let st=[],op=1,hero=false;for(let p=e;p;p=p.parentElement){const c=getComputedStyle(p),b=rgb(c.backgroundColor);if(p.classList.contains('hero')){hero=true;st.push(rgb(c.getPropertyValue('--sky').trim()));break}op*=+c.opacity;if(b[3]>0)st.push(b);if(b[3]>=.99)break}
let bg=st.length&&st[st.length-1][3]>=.99?st.pop():rgb(getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||'#fff');while(st.length)bg=over(st.pop(),bg);let f=rgb(s.color);f=over([f[0],f[1],f[2],f[3]*op],bg);const a=L(f),b=L(bg),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05),z=parseFloat(s.fontSize),big=z>=24||z>=18.6&&+s.fontWeight>=600;
if(k<(big?3:4.5)-.05)o.push([(e.className.baseVal??e.className)+' < '+(e.parentElement.className||e.parentElement.tagName),k.toFixed(1),n.data.trim().slice(0,18)])}return o}'''
with sync_playwright() as p:
    b,c,g=ctx(p,w,h,touch=w<1100,color_scheme=theme); g.set_default_timeout(8000); g.goto(u+'#home'); g.wait_for_selector('#view h1')
    g.evaluate("()=>{const S=Core.Store.state;LESSONS.slice(0,4).forEach((l,i)=>{S.lessons[l.id]={step:0,max:i<3?99:4,done:i<3,results:{},errors:[]};l.structures.forEach(s=>S.structures[s]={mastery:40,attempts:3,correct:2,introduced:1});l.vocab.forEach(v=>Core.SRS.card(v[0]))});TOPICS.slice(0,2).forEach(t=>t.words.forEach(x=>Core.SRS.card(x[0])));S.xp={total:900,days:{[Core.day()]:35}};S.days[Core.day()]=5;S.last={route:'lesson-a1-1',title:'A1',t:1};S.plan={target:'B',examDate:'2027-09-15',minutes:45,days:[1,2,3,4,5,6,7],time:'20:00',tz:'Asia/Taipei',savedAt:1};const x=Object.values(App.EX)[0];['order','tone','vocab'].forEach((c,i)=>App.logError({kind:'order',ref:Object.values(App.EX)[i].id,sid:x.s,lesson:x.lesson,user:'a',correct:'b',cats:[c],msgs:['Sai.']}));Core.Store.save()}")
    def chk(n):
        g.evaluate("document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})")
        for k,r,t in g.evaluate(CHK): seen.setdefault(k,(r,t,n))
    ids=g.evaluate("[LISTENING[0].id,READING[0].id,WRITING[0].id,EXAMS[1].id,TOPICS[0].id,PRO_TOPICS[0].id]")
    if BEN:
        en_ready(g)
        for r in ENR: g.evaluate("h=>{location.hash=h}",r); g.wait_for_timeout(200); chk(r)
        en_steps(g,chk); part=''
    for r in 'a' in part and ['home','dict','notes','path','topics','review','grammar','vocab','listen','rec','read','viet','write','pro','exam','plan','errors','sync','prefs','more','offline','trip','day','check','facts','me','lop','self','noi','noi-first','am','am-thanh','mau','mau-B1','hv','hv-duoi','hv-dau','hv-am','hv-bay','dau','nhai','nhai-l-a1','nhai-doi-lab','in-tp-food','notes','doi','doi-lab','doi-gia','doi-nuot','doi-giong','doi-y','doi-cap','doi-chu','doi-loa','doi-lanh','doi-tat','doi-nhan','doi-nhan-lab','doi-bien','doi-tuan','doi-cuu','doi-mach','doi-dai','doi-so','doi-arrive','noi-doi-cvs','grammar-shi','listen-'+ids[0],'read-'+ids[1],'write-'+ids[2],'pro-'+ids[5],'w-96fb-58d3','c-8b8a']+['topic-'+t for t in g.evaluate('TOPICS.map(t=>t.id)')] or []:
        g.evaluate("h=>{location.hash=h}",r); g.wait_for_timeout(700 if r[:2] in('w-','c-') else 70); chk(r)
    for k in range('a' in part and g.evaluate("App.buildSteps(LESSONS[0]).length") or 0): g.evaluate("k=>{location.hash='x';setTimeout(()=>{Core.Store.state.lessons['a1-1'].step=k;location.hash='lesson-a1-1'},0)}",k); g.wait_for_timeout(60); chk('buoc%d'%k)
    if 'b' in part:
        g.evaluate(ADV)
        for r,k,n in PLAYS:
            g.evaluate('([r,k])=>__go(r,k)',[r,k]); g.wait_for_timeout(170); chk(n)
            for i in range(90):
                if not g.evaluate('__adv()'): break
                g.wait_for_timeout(230 if r=='self' else 12); chk(n+' '+str(i))
        g.evaluate("i=>{location.hash='exam-'+i}",ids[3]); g.wait_for_timeout(70); g.evaluate("document.querySelector('[data-start=practice]').click()"); chk('de'); g.evaluate("document.querySelectorAll('.xopt')[1].click()"); chk('de da chon')
        for m in('learn','quiz','match'): g.evaluate("([i,m])=>{location.hash='x';setTimeout(()=>{document.querySelector('#keptX').click();location.hash='topic-'+i;setTimeout(()=>document.querySelector('[data-mode='+m+']').click(),40)},0)}",[ids[4],m]); g.wait_for_timeout(300); chk(m)
        g.evaluate("location.hash='home'"); g.wait_for_timeout(70); g.evaluate("i=>{document.querySelector('#keptX').click();location.hash='topic-'+i}",ids[4]); g.wait_for_timeout(90); g.evaluate("document.querySelector('[data-mode=quiz]').click()"); g.wait_for_timeout(260); g.evaluate("document.querySelector('[data-o]').click()"); chk('tra loi')
        for ok in('true','false'): g.evaluate("ok=>{document.querySelector('#gb').innerHTML=App.finish(ok,'Xong','Sub')+`<div class=\"fb ${ok?'ok':'bad'}\"><div>${App.cheer(ok)}</div></div>`}",ok=='true'); chk('ket thuc')
        g.evaluate("location.hash='review'"); g.wait_for_timeout(70); g.evaluate("document.querySelector('[data-sess=vocab]').click()"); chk('the'); g.evaluate("document.querySelector('[data-flip]').click()"); chk('the lat')
    for k,(r,t,n) in sorted(seen.items(),key=lambda x:float(x[1][0])): print(' ',r,k[:70],'|',t,'|',n)
    print(theme,w,'chu mo:',len(seen),'loi',g.errs); b.close()
