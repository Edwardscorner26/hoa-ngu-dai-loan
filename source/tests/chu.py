"""Doc chu ngoai doi: chu.py data | chat | do | long | bien [RxC]
   data  noi dung tin nhan va bien: du nghia, dap an khong trung, chu phon the, tu nao cung co pinyin
   chat  nhan tin het moi doan (dung ngay, va chon sai truoc), sao duoc luu, roi trang giua chung khong loi
   do    hai bai do nhanh: do am, chu tat     long  dan lab, tieng Dai va tieng Nhat, ghi lai con so     bien  mo tung tam, loc, do; khong tam nao tran khung (vd bien 320x640)"""
from lib import *
import sys
R=[]
def ck(n,ok,info=''): R.append(bool(ok)); print('OK ' if ok else 'LOI',n,'' if ok else str(info)[:500])
u=serve(); what=sys.argv[1]
DATA="""async()=>{const o=[],zh=[],Z=s=>zh.push(s),H=/[\\u3400-\\u9fff]/;
CHATS.chats.forEach(c=>{const t=c.id;c.who.forEach(w=>{if(!App.NPC[w])o.push(t+' thieu nguoi '+w)});let q=0;c.m.forEach((x,i)=>{const k=t+'.'+i;if(x[0]==='')return Z(x[1]);if(x[0]==='s'){Z(x[3]);if(!x[4]||!c.who.includes(x[1]))o.push(k+' nhan dan');return}
 if(x[0]==='h'){q++;if(x.length!==5||new Set([x[2]].concat(x[3])).size!==3)o.push(k+' cau hoi');return}
 if(x[0]==='r'){q++;if(x[2].length!==3||x[2].filter(r=>r[0]).length!==1||!x[2][0][0]||x[2].some(r=>r.length!==4||r.slice(1).some(z=>!z))||new Set(x[2].map(r=>r[1])).size!==3)o.push(k+' cau tra loi');x[2].forEach(r=>Z(r[1]));return}
 if(!c.who.includes(x[0])||!x[1]||!x[2])o.push(k+' tin nhan');Z(x[1])});if(q<3)o.push(t+' it cau hoi '+q);c.words.forEach(w=>{Z(w[0]);if(!w[1])o.push(t+' tu '+w[0])})});
CHATS.warm.forEach((w,i)=>{Z(w[0]);Z(w[2]);if(w.length!==5||![0,1,2].includes(w[3]))o.push('am '+i)});CHATS.slang.forEach(s=>{if(s.length!==5||!s[3]||!s[4])o.push('tat '+s[1])});
const K=new Set(['paper','hang','board','no','promo','tag','door','cup','stamp','receipt','label','metro','stop','road','hazard','rent','note','bins','screen']);SIGNS.forEach((s,i)=>{const t='bien '+i+' '+s.l[0][1];if(!K.has(s.k))o.push(t+' kieu '+s.k);if(s.o.length!==3||new Set(s.o).size!==3||!s.q||!s.x||s.s.length!==2||s.l.some(l=>l.length!==3||!l[2]))o.push(t);s.l.forEach(l=>Z(l[1]));Z(s.s[0])});
LABTALK.forEach((x,i)=>{if(x.length!==6||x.slice(0,5).some(z=>!z))o.push('lab '+i);Z(x[1]);Z(x[3])});LOANTALK.forEach((x,i)=>{if(x.length!==9||x.slice(0,7).some(z=>!z)||!x[5].includes(x[1]))o.push('dai '+x[1]);if(x[8])Z(x[5])});NUMTALK.forEach((x,i)=>{if(x.length!==7||x.slice(0,6).some(z=>!z||!z.length)||(!/^[yg]$/.test(x[0])&&!App.NPC[x[0]]))o.push('so '+i);if(!App.numRight(x,x[4][0])||App.numRight(x,'7'+x[4][0])||App.numRight(x,'')||!App.numRight(x,x[5]))o.push('so '+x[1]+' cham sai');Z(x[1])});const un=new Set();zh.forEach(z=>Core.segmentShow(z).forEach(y=>{if(y.han&&(!y.known||!y.py))un.add(y.w+' < '+z)}));un.forEach(x=>o.push('thieu tu '+x));
await Dict.load();const t=new Set();JSON.stringify([CHATS,SIGNS]).replace(/[\\u3400-\\u9fff]/g,c=>{if(!Dict.byW.has(c)&&Dict.byS.has(c))t.add(c)});t.forEach(c=>o.push('chu gian the? '+c));
return [o,CHATS.chats.length,SIGNS.length]}"""
CHAT="""async([id,wrong])=>{const $=s=>document.querySelector(s),w=ms=>new Promise(r=>setTimeout(r,ms)),c=CHATS.chats.find(x=>x.id===id),out=[],Q=c.m.filter(x=>x[0]==='h'||x[0]==='r');let k=0;location.hash='x';await w(30);location.hash='doi-nhan-'+id;for(let i=0;i<60&&!$('#cL');i++)await w(20);
for(let n=0;n<900;n++){if($('.finish'))break;if($('#cN')){$('#cN').click();await w(5);continue}const P=[...document.querySelectorAll('#cQ .pk:not([disabled])')];if(P.length){const q=Q[k++],good=q[0]==='r'?q[2][0][2]:q[2],bad=q[0]==='r'?q[2][1][2]:q[3][0],by=t=>P.find(b=>(b.querySelector('small')||b).textContent.trim()===t);if(P.length!==3)out.push(k+' so lua chon');if(wrong){by(bad).click();await w(5);if(!$('#cQ .hm'))out.push(k+' chon sai khong noi gi');if($('#cN'))out.push(k+' nhan dap an sai')}by(good).click();await w(5);if(!$('#cN'))out.push(k+' chon dung khong di tiep');if(/undefined|NaN/.test($('.chat').textContent))out.push(k+' chu hong');continue}$('#cL')&&$('#cL').click();await w(8)}
const p=Core.Store.state.play['doi:nhan-'+id];return [out,k,Q.length,!!$('.finish'),p&&p.best]}"""
with sync_playwright() as p:
    size=(sys.argv[2] if len(sys.argv)>2 else '390x844').split('x'); b,c,g=ctx(p,int(size[0]),int(size[1])); g.set_default_timeout(8000); g.goto(u+'#home'); g.wait_for_selector('#view h1'); J=g.evaluate
    if what=='data': r=J(DATA); ck('noi dung: %d doan chat, %d tam bien'%(r[1],r[2]),not r[0],r[0][:12])
    if what=='chat':
        for i in J("CHATS.chats.map(c=>c.id)"):
            r=J(CHAT,[i,True]); ck('chat %s, chon sai truoc'%i,not r[0] and r[1]==r[2] and r[3] and r[4]==1,r)
        for i in ('lab','sms'): r=J(CHAT,[i,False]); ck('chat %s, dung ngay: 3 sao'%i,not r[0] and r[3] and r[4]==3,r)
        J("location.hash='doi-nhan-mei'"); g.wait_for_selector('.m.typ'); J("location.hash='home'"); g.wait_for_timeout(1800); ck('roi trang luc dang nhan: dung han',J("!document.querySelector('.m')&&!!document.querySelector('#view h1')"))
        J("document.querySelector('#keptX').click();Core.local.set('hn-chat','0');location.hash='doi-nhan-mei'"); g.wait_for_selector('.m-t'); ck('chu tran: an nghia',J("getComputedStyle(document.querySelector('.m-x')).display")=='none'); g.tap('.m-t'); ck('cham tin nhan: hien nghia',J("getComputedStyle(document.querySelector('.m-x')).display")!='none'); g.tap('#cA'); ck('hien het nghia',J("document.querySelector('.chat').classList.contains('open')") and J("Core.local.get('hn-chat')")=='1')
        J("location.hash='doi-nhan'"); g.wait_for_selector('.chat-i'); ck('danh sach: %d doan'%J('CHATS.chats.length'),J("document.querySelectorAll('.chat-i').length")==J('CHATS.chats.length')); J("location.hash='doi-nhan-khongco'"); g.wait_for_timeout(300); ck('dia chi la: ve danh sach',J("!!document.querySelector('.chat-i')"))
    if what=='do':
        J(ADV)
        for r in ('lanh','tat'):
            J("r=>{location.hash='doi-'+r}",r); g.wait_for_selector('#eG'); g.tap('#eG'); g.wait_for_selector('.pk'); n=0; bad=0
            while J("__adv()") and n<60: n+=1; bad+=J("(()=>{const t=[...document.querySelectorAll('.pk')].map(x=>x.innerText.trim());return new Set(t).size!==t.length||/undefined|NaN/.test(document.querySelector('#view').textContent)})()"); g.wait_for_timeout(15)
            ck('do '+r,J("!!document.querySelector('.finish')") and not bad and J("r=>!!Core.Store.state.play['doi:'+r]",r),(n,bad))
    if what=='long':
        J(ADV)
        for r in ('mach','dai'):
            J("r=>{location.hash='doi-'+r}",r); g.wait_for_selector('#eG'); ck('du the '+r,J("document.querySelectorAll('.slg-i').length")==J("r=>({mach:LABTALK,dai:LOANTALK})[r].length",r)); g.tap('#eG'); g.wait_for_selector('.pk'); n=0; bad=0
            while J("__adv()") and n<60: n+=1; bad+=J("(()=>{const t=[...document.querySelectorAll('.pk')].map(x=>x.innerText.trim());return new Set(t).size!==t.length||/undefined|NaN/.test(document.querySelector('#view').textContent)})()"); g.wait_for_timeout(15)
            ck('do '+r,J("!!document.querySelector('.finish')") and not bad and J("r=>!!Core.Store.state.play['doi:'+r]",r),(n,bad))
        J("location.hash='doi-so'"); g.wait_for_selector('#eG'); g.tap('#eG'); ok=0
        for i in range(10):
            g.wait_for_selector('#nI'); a=J("()=>{const q=document.querySelector('.ask').textContent,d=document.querySelector('.say').dataset.say;const x=NUMTALK.find(x=>App.clip.plain(x[1])===d)||NUMTALK.find(x=>x[3]===q);return x[4][0]}")
            if i==0: g.fill('#nI','999'); g.tap('#nF button'); g.wait_for_selector('.hm'); ck('sai lan dau: cho nghe lai',J("!document.querySelector('#bN')")); g.fill('#nI','998'); g.tap('#nF button')
            else: g.fill('#nI',a if i%2 else a.replace('.',',')); g.tap('#nF button')
            g.wait_for_selector('#bN'); ok+=J("!!document.querySelector('.fb.ok')"); g.tap('#bN')
        g.wait_for_selector('.finish'); ck('ghi so: 9/10 dung, luu 3 sao',ok==9 and '9/10' in g.inner_text('.finish') and J("Core.Store.state.play['doi:so'].best")==3,(ok,g.inner_text('.finish')))
    if what=='bien':
        J("location.hash='doi-bien'"); g.wait_for_selector('.sg-b'); J('document.fonts.ready.then(()=>1)'); n=J('SIGNS.length'); ck('du %d tam'%n,J("document.querySelectorAll('.sg-b').length")==n)
        r=J("[...document.querySelectorAll('.sg-b')].filter(b=>{const s=b.querySelector('.sg-in').getBoundingClientRect(),w=document.querySelector('.wall').getBoundingClientRect();return s.width>b.clientWidth+4||s.left<w.left-1||s.right>w.right+1}).map(b=>b.getAttribute('aria-label')+' '+Math.round(b.querySelector('.sg-in').getBoundingClientRect().width)+'>'+b.clientWidth)"); ck('khong tam nao tran o',not r,r)
        bad=[]
        for i in range(n):
            J("i=>document.querySelectorAll('.sg-b')[i].click()",i); r=J("i=>{const m=document.querySelector('.modal-wrap .modal-body');if(!m)return 'khong mo';const s=m.querySelector('.sg-in').getBoundingClientRect(),b=m.querySelector('.sg-big').getBoundingClientRect();const e=/undefined|NaN/.test(m.textContent)?'chu hong':s.width>b.width+2?'tran '+Math.round(s.width)+'>'+Math.round(b.width):m.querySelectorAll('.sg-l li').length!==SIGNS[i].l.length?'thieu dong':'';document.querySelector('.modal-wrap [data-close]').click();return e&&SIGNS[i].l[0][1]+': '+e}",i)
            if r: bad.append(r)
            g.wait_for_timeout(12)
        ck('mo tung tam',not bad,bad); g.wait_for_timeout(500); J("document.querySelector('[data-c=nhan]').click()"); k=J("SIGNS.filter(s=>s.g==='nhan').length"); ck('loc theo nhom',J("[...document.querySelectorAll('.sg-b')].filter(x=>!x.hidden).length")==k)
        J(ADV); g.tap('#sgQ'); g.wait_for_selector('.pk'); m=0
        while J("__adv()") and m<60: m+=1; g.wait_for_timeout(15)
        ck('do: chi ra tam trong nhom',J("!!document.querySelector('.finish')") and J("+(document.querySelector('.finish').textContent.match(/\\/(\\d+)/)||[])[1]")==min(10,k),m)
    ck('khong loi trang',not g.errs,g.errs); b.close(); print('TONG',sum(R),'/',len(R))
