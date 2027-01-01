"""Moi trang o nhieu co man hinh, co chu to: sizes.py 280x653 360x740 820x1180@2 (@2 = nguoi dung phong chu 200%)"""
from lib import *
import sys
u=serve(); bad=0
CHK='''()=>{const o=[],W=document.documentElement.clientWidth;
const cut=x=>{for(let p=x.parentElement;p&&p.id!=='app';p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll|hidden/.test(s.overflowX)&&p.getBoundingClientRect().right<=W+1)return true}return false};
{const e=[...document.querySelectorAll('#app *')].filter(x=>{const r=x.getBoundingClientRect();return (r.right>W+1.5||r.left<-1.5)&&r.width>1&&!x.closest('.sr,.skip,svg svg')&&x.tagName!=='path'&&!cut(x)});const d=e.find(x=>![...x.children].some(c=>e.includes(c)))||e[0];if(d){const r=d.getBoundingClientRect();o.push('loi ra ngoai '+Math.round(Math.max(r.right-W,-r.left))+' '+d.tagName+'.'+(d.className.baseVal??d.className)+' < '+(d.parentElement||{}).className+' "'+(d.innerText||'').slice(0,18)+'"')}}
for(const x of document.querySelectorAll('.btn,.chip-btn,.pill,.tabs a,.nav a,.tag,.opt-btn,.mode,.hub-card b,.tile,.quick a')){const r=x.getBoundingClientRect();if(!r.width||getComputedStyle(x).visibility==='hidden')continue;if(x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).display!=='inline'){o.push('chu loi khoi nut '+x.className+' "'+(x.innerText||'').slice(0,16).replace(/\\n/g,' ')+'" '+x.scrollWidth+'>'+x.clientWidth);break}}
const v=document.querySelector('#view').getBoundingClientRect(),n=document.querySelector('.nav'),t=document.querySelector('.topbar');if(n&&getComputedStyle(n).display!=='none'&&n.getBoundingClientRect().right>v.left+parseFloat(getComputedStyle(document.querySelector('#view')).paddingLeft)+1)o.push('menu de len noi dung');
if(t.scrollWidth>t.clientWidth+1)o.push('thanh tren tran '+t.scrollWidth+'>'+t.clientWidth);
for(const i of document.querySelectorAll('#view svg,#view canvas,#view img')){const r=i.getBoundingClientRect();if(r.width&&r.right>W+1&&!i.closest('.tbl-wrap,.strip')){o.push('hinh loi ra ngoai '+Math.round(r.right-W));break}}return o}'''
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True)
    for a in sys.argv[1:]:
        s,_,z=a.partition('@'); w,h=map(int,s.split('x')); c=b.new_context(viewport={'width':w,'height':h},has_touch=w<1100,service_workers='block'); c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort()); c.add_init_script(MOCK); g=c.new_page(); g.set_default_timeout(8000)
        if z: cdp=c.new_cdp_session(g); cdp.send('Page.enable'); cdp.send('Page.setFontSizes',{'fontSizes':{'standard':int(16*float(z)),'fixed':int(13*float(z))}})
        g.goto(u+'#home'); g.wait_for_selector('#view h1'); g.evaluate("()=>{const S=Core.Store.state;LESSONS.slice(0,6).forEach(l=>{S.lessons[l.id]={step:0,max:99,done:true,results:{},errors:[]};l.structures.forEach(s=>S.structures[s]={mastery:40,attempts:3,correct:2,introduced:1});l.vocab.forEach(v=>Core.SRS.card(v[0]))});S.plan={target:'B',examDate:'2027-03-15',minutes:45,days:[1,2,3,4,5,6,7],time:'20:00',tz:'Asia/Taipei',savedAt:1};const x=Object.values(App.EX)[0];App.logError({kind:'order',ref:x.id,sid:x.s,lesson:x.lesson,user:'我學生是',correct:'我是學生',cats:['order'],msgs:['Sai.']});Core.Store.save()}")
        ids=g.evaluate("[LISTENING[0].id,READING[0].id,WRITING[0].id,EXAMS[0].id,EXAMS[1].id,TOPICS[0].id,PRO_TOPICS[0].id]"); R=['home','dict','notes','path','topics','review','grammar','vocab','listen','rec','read','viet','write','pro','exam','plan','errors','sync','prefs','more','offline','trip','day','check','facts','me','lop','self','noi','noi-first','am','am-thanh','mau','mau-B1','hv','hv-duoi','hv-dau','hv-am','hv-bay','dau','nhai','nhai-l-a1','nhai-doi-lab','in-tp-food','notes','doi','doi-lab','doi-gia','doi-nuot','doi-giong','doi-y','doi-cap','doi-chu','doi-loa','doi-lanh','doi-tat','doi-nhan','doi-nhan-lab','doi-bien','doi-tuan','doi-cuu','doi-mach','doi-dai','doi-so','doi-arrive','noi-doi-cvs','grammar-shi','listen-'+ids[0],'read-'+ids[1],'write-'+ids[2],'topic-'+ids[5],'pro-'+ids[6],'w-96fb-58d3','c-8b8a','viet-8b8a']
        if BEN: R=ENR; en_ready(g)
        out=[]
        def chk(n):
            g.evaluate("document.getAnimations().forEach(a=>{try{a.finish()}catch(e){}})")
            for x in g.evaluate(CHK): out.append(n+': '+x)
        g.evaluate("()=>{const S=Core.Store.state;for(let i=0;i<9;i++)S.errors.push({id:'e'+i,t:Date.now(),count:1,box:0,due:1,resolved:false,kind:'order',ref:Object.keys(App.EX)[i],cats:['order','vocab','particle'].slice(0,1+i%3),msgs:[]});App.rerender()}"); g.wait_for_timeout(250); chk('home nguoi da hoc')
        for r in R: g.evaluate("h=>{location.hash=h}",r); g.wait_for_timeout(420 if r[1]=='-' else 160 if BEN else 45); chk(r)
        if BEN:
            en_steps(g,chk); out=list(dict.fromkeys(out)); bad+=len(out); print(f'{a:12} {"sach" if not out else str(len(out))+" cho vo"}'); [print('    ',x[:150]) for x in out[:int(os.environ.get("N",7))]]; c.close(); continue
        for k in range(g.evaluate("App.buildSteps(LESSONS[4]).length")):
            g.evaluate("k=>{location.hash='x';setTimeout(()=>{Core.Store.state.lessons[LESSONS[4].id].step=k;location.hash='lesson-'+LESSONS[4].id},0)}",k); g.wait_for_timeout(60); chk('buoc%d'%k)
        g.evaluate(ADV)
        for r,k,n in PLAYS:
            g.evaluate('([r,k])=>__go(r,k)',[r,k]); g.wait_for_timeout(170); chk(n)
            for i in range(90):
                if not g.evaluate('__adv()'): break
                g.wait_for_timeout(230 if r=='self' else 12); chk(n+' '+str(i))
        g.evaluate("i=>{location.hash='exam-'+i}",ids[3]); g.wait_for_timeout(60); g.evaluate("document.querySelector('[data-start=practice]').click()"); chk('thi nghe'); g.evaluate("i=>{location.hash='exam-'+i}",ids[4]); g.wait_for_timeout(60); g.evaluate("document.querySelector('[data-start=exam]').click()"); chk('thi doc')
        for m in('learn','quiz','match'): g.evaluate("([i,m])=>{location.hash='x';setTimeout(()=>{document.querySelector('#keptX').click();location.hash='topic-'+i;setTimeout(()=>document.querySelector('[data-mode='+m+']').click(),40)},0)}",[ids[5],m]); g.wait_for_timeout(330); chk('choi '+m)
        g.evaluate("location.hash='review'"); g.wait_for_timeout(60); g.evaluate("document.querySelector('[data-sess=vocab]').click()"); chk('the tu'); g.evaluate("document.querySelector('[data-flip]').click()"); chk('the tu lat'); g.evaluate("location.hash='vocab'"); g.wait_for_timeout(80); g.evaluate("document.querySelector('.vrow').click()"); chk('hop thoai')
        out=list(dict.fromkeys(out)); bad+=len(out); print(f'{a:12} {"sach" if not out else str(len(out))+" cho vo"}'); [print('    ',x[:150]) for x in out[:int(os.environ.get("N",7))]]; c.close()
    print('TONG',bad); b.close()
