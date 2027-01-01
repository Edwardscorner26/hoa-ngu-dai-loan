"""Hoc lien mach: lien.py giu k n | cho k n | het k n | chuoi
   giu    dang lam do thi bam doi phien am 4 lan, an hien ban dich 2 lan, may khac dong bo ve: khong duoc ve lai trang, khong mat bai, chu van dung kieu
   cho    dang lam do ma tra tu, bam nham muc khac, bam lui: quay lai phai dung cho cu va lam tiep duoc; bam Thoat thi khong giu
   het    lam xong tung phan: phai co ngay loi sang phan ke va nut Thoat; bam di tiep mo dung phan moi
   tai    dang lam do ma trang bi tai lai (dien thoai dong the): mo lai dung buoc do, khong mat diem; bam Thoat hay x thi lan sau lam tu dau
   chuoi  di theo nut di tiep tu phan dau cua moi khu: qua du moi phan, khong lap, khong dut"""
from lib import *
import sys
R=[]
def ck(n,ok,info=''): R.append(bool(ok)); print('OK ' if ok else 'LOI',n,'' if ok else str(info)[:600])
u=serve(); what=sys.argv[1]; k,n=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (0,1)
BASE='''()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];window.$1=$;window.$$=$$;window.w=ms=>new Promise(r=>setTimeout(r,ms));
window.till=async(s,ms)=>{for(let i=0;i<(ms||5000)/15;i++){const e=typeof s==='function'?s():$(s);if(e)return e;await w(15)}throw Error('khong thay '+s+' @'+location.hash)};
window.tap=async s=>{const e=await till(s);e.click();await w(20);return e};
window.go=async r=>{location.hash='x';await w(40);$('#keptX').click();location.hash=r;await w(60)};
const CL=['no','yes','sel','on','matched','right','wrongopt','cur','done','open'];
window.__sig=()=>{const L=$('#view'),v=L.cloneNode(true);v.querySelectorAll('rt,.tpy,.opy,.meter,.wave,#mTime,#timer').forEach(e=>e.remove());return JSON.stringify([location.hash,v.textContent.replace(/\\s+/g,' '),[...L.querySelectorAll('input,textarea,select')].map(e=>/checkbox|radio/.test(e.type)?e.checked:e.value),[...L.querySelectorAll('button')].map(b=>+b.disabled+CL.filter(c=>b.classList.contains(c)).join('.')).join(','),!!$('.modal-wrap'),$$('.answer-zone .tile').length,[...L.querySelectorAll('details')].map(d=>d.open)])};
window.__mark=()=>{$$('#view,#view *').forEach(e=>{e.__m=1});window.__s0=__sig();window.__y=scrollY};
window.__diff=()=>{const s=__sig(),a=$$('#view *'),m=a.filter(e=>!e.__m).length;if(m)return 've lai '+m+' phan tu';if(s!==__s0){let i=0;while(s[i]===__s0[i])i++;return 'khac: '+__s0.slice(Math.max(0,i-30),i+40)+' => '+s.slice(Math.max(0,i-30),i+40)}return ''};
window.__pic=()=>{const see=e=>e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';const o=new Set();$$('#view rt,#view .tpy').forEach(r=>{if(!r.getClientRects().length)return;const p=see(r.querySelector('.rp')),z=see(r.querySelector('.rz'));o.add(p&&z?'both':p?'pinyin':z?'zhuyin':'none')});return [...o]};
const doLesson=t=>async()=>{const id='a1-3';Core.Store.state.lessons[id]={step:0,max:99,done:true,results:{},errors:[]};await go('lesson-'+id);const i=App.buildSteps(LESSONS.find(x=>x.id===id)).findIndex(s=>s.t===t);await tap('[data-step="'+i+'"]');await w(350)};
const adv=async n=>{for(let i=0;i<n;i++){if(!__adv())break;await w(25)}};
const quizEar=id=>async()=>{await go('doi-'+id);await tap('#eG,#pQ');await till('.pk');await adv(3);await till('.pk')};
window.MID={
 'bai: chuyen mo dau':async()=>{await doLesson('hook')();if($('#hkN'))$('#hkN').click();await w(700)},
 'bai: kiem nhanh':async()=>{await doLesson('warm')();const p=$('.pk');if(p){p.click();await w(60)}},
 'bai: cau truc':doLesson('intro'),'bai: phan tich':async()=>{await doLesson('breakdown')();const m=$('[data-more]');if(m)m.click();await w(60)},'bai: vi du':doLesson('examples'),'bai: tu vung':doLesson('vocab'),
 'bai: ghep cau':async()=>{await doLesson('order')();$$('.bank .tile')[1].click();$$('.bank .tile')[0].click();await w(60)},
 'bai: ghep cau, da cham':async()=>{await doLesson('order')();while($('.bank .tile'))$('.bank .tile').click();$('[data-act=check]').click();await w(60)},
 'bai: go cau':async()=>{await doLesson('type')();$('.ex-box .zh-input').value='我是學生'},
 'bai: tu dat cau':async()=>{await doLesson('create')();$('#createIn').value='我是越南人'},
 'truyen: giua chung':async()=>{await go('trip-boba');await till('.stage');await adv(4)},
 'truyen: xep cau':async()=>{await go('trip-boba');await till('.stage');for(let i=0;i<40&&!$('.o-b .tile');i++){__adv();await w(25)}$('.o-b .tile').click();await w(30)},
 'nhap mon: thanh':async()=>{await go('basic-tone');for(let i=0;i<8&&!$('.pk');i++){__adv();await w(25)}$('.pk').click();await w(30)},
 'do vui':async()=>{await go('day');await tap('#dG');await till('.pk');await adv(2)},
 'kiem tra':async()=>{await go('check');await tap('#cG');await till('.pk');await adv(2)},
 'tu cham':async()=>{await go('self');await tap('#sfG');await till('.pk');await adv(3)},
 'doi: dang chon':async()=>{await go('doi-lab');await tap('[data-m=drill]');await till('.pk');$('.pk').click();await w(950)},
 'doi: xem cau that':async()=>{await go('doi-lab');await tap('[data-m=drill]');for(let i=0;i<9&&!$('#sX');i++){const p=await till('.pk:not([disabled])');p.click();await w(30)}await till('#sX')},
 'doi: dap lai':async()=>{await go('doi-lab');await tap('[data-m=drill]');for(let i=0;i<9&&!$('#sX');i++){const p=await till('.pk:not([disabled])');p.click();await w(30)}await tap('#sX');await tap('#sA')},
 'nghe gia':quizEar('gia'),'khi nghe khong kip':quizEar('cuu'),'sach day':quizEar('cap'),'chu tat':quizEar('tat'),'dan lab':quizEar('mach'),
 'ghi so':async()=>{await go('doi-so');await tap('#eG');(await till('#nI')).value='12'},
 'nhan tin: dang hoi':async()=>{await go('doi-nhan-mei');for(let i=0;i<60&&!$('#cQ .pk');i++){const l=await till('#cL');l.click();await w(30)}await till('#cQ .pk');await w(200)},
 'bien: dang mo mot tam':async()=>{await go('doi-bien');await till('.sg-b');$$('.sg-b')[3].click();await till('.modal-wrap');await w(200)},
 'chu de: hoc the':async()=>{await go('topic-'+TOPICS[0].id);await tap('[data-mode=learn]');await tap('[data-l="1"]');await tap('[data-l="1"]');await w(300)},
 'chu de: 10 cau':async()=>{await go('topic-'+TOPICS[0].id);await tap('[data-mode=quiz]');(await till('[data-o]')).click();await tap('#gNext');await w(300)},
 'chu de: ghep cap':async()=>{await go('topic-'+TOPICS[0].id);await tap('[data-mode=match]');(await till('.mcard')).click();await w(100)},
 'on tap: the':async()=>{const S=Core.Store.state;['學生','老師','朋友'].forEach(x=>{Core.SRS.card(x);S.vocab[x].due=1});await go('vocab');await tap('#cardsBtn');await tap('[data-flip]')},
 'on nguoc':async()=>{['學生','老師','朋友'].forEach(x=>Core.SRS.card(x));await go('vocab');await tap('#revBtn');await tap('[data-flip]')},
 'on cau truc: go cau':async()=>{GRAMMAR.slice(0,3).forEach(g=>{(Core.Store.state.structures=Core.Store.state.structures||{})[g.id]=Object.assign({},Core.Store.state.structures[g.id],{introduced:1,seen:1})});Core.Store.state.lessons['a1-1']={step:0,max:99,done:true,results:{},errors:[]};App.runSession(Object.values(App.EX).filter(x=>x.kind==='type').slice(0,3).map(ex=>({t:'ex',ex})));(await till('.zh-input')).value='我是';await w(60)},
 'de thi: luyen':async()=>{await go('exam-'+EXAMS.find(e=>e.skill!=='listen').id);await tap('[data-start=practice]');await tap('.xopt');await tap('[data-step="1"]');await tap('.xopt');await w(300)},
 'de thi: thi thu':async()=>{await go('exam-'+EXAMS.find(e=>e.skill!=='listen').id);await tap('[data-start=exam]');await tap('.xopt');await tap('[data-step="1"]');await tap('.xopt');await w(300)},
 'nghe: dang lam':async()=>{await go('listen-'+LISTENING[0].id);await till('.lines li');$('#tPy').click();$('#tTr').click();await w(30);$('.q input').click();await tap('[data-tab=d]');const i=await till('.dict input');i.value='你好';await w(60)},
 'nghe: xong':async()=>{await go('listen-'+LISTENING[1].id);await till('.lines li');$$('.q').forEach(q=>q.querySelector('input').click());await till('.done-b');await w(500)},
 'doc: dang lam':async()=>{await go('read-'+READING[0].id);await till('.para');$('[data-tr]').click();$('.q input').click();await w(500)},
 'viet bai':async()=>{await go('write-'+WRITING[0].id);const t=await till('#wIn');t.value='我是學生。';t.dispatchEvent(new Event('input',{bubbles:true}));await w(60)},
 'luyen noi':async()=>{await go('noi-first');await till('.spk-z');await tap('#spN');await tap('#spN');await w(700)},
 'viet chu':async()=>{await go('viet');await tap('#vGo');await till('.wp-box canvas,.wp canvas',8000);await tap('[data-skip]');await w(500)},
 'tra tu':async()=>{await go('dict');const q=await till('#dq');q.value='電壓';q.form?q.form.requestSubmit():0;await w(1500)},
 'tu dien: mot tu':async()=>{await go('w-'+Array.from('朋友').map(c=>c.codePointAt(0).toString(16)).join('-'));await till('.w-head',12000);await w(900);scrollTo(0,500);await w(150)},
 'cau truc: cuon giua trang':async()=>{await go('grammar-'+GRAMMAR[2].id);await till('.s-card');scrollTo(0,400);await w(200)},
 'tuan dau: cuon giua trang':async()=>{await go('doi-tuan');await till('.wk-i');scrollTo(0,900);await w(200)},
 'cai dat':async()=>{await go('prefs');await till('#pAnn');await w(200)},
 'dau tu':async()=>{await go('dau');await tap('[data-b=gau1]');await till('.opt-btn');await w(200)},
 'bang am: dang mo mot am':async()=>{await go('am');(await till('[data-s=ma]')).click();await w(700)},
 'bang am: tap tai':async()=>{await go('am-ng');(await till('.pk')).click();await w(300)},
 'mau cau: luyen':async()=>{await go('mau-B1');(await till('.pk')).click();await w(300)},
 'han viet: luyen':async()=>{await go('hv-dau');await tap('#hvG');(await till('.pk')).click();await w(300)},
 'nhai: dang dung':async()=>{await go('nhai-l-a1');await tap('[data-n="1"]');await tap('[data-n="1"]');await w(300)},
 'so tay: tro choi':async()=>{const n=Core.Store.state.notebooks[0];n.words='禮物 學生 老師 朋友 咖啡 電腦 手機 天氣 今天 明天 時間 公司 工作'.split(' ').map(w=>({w,t:1}));await go('notes');await tap('#nbPlay');(await till('.pk')).click();await w(300)},
 'xong bai: man tong ket':doLesson('summary')};
// Phan chay theo gio: chi can khung khong bi dung lai tu dau
window.LIVE={'nhai dang chay':['.nh',async()=>{window.__ms=60;await go('nhai-l-a1');await tap('#nP');await w(500)}],'dung canh nghe ca doan':['.ov',async()=>{window.__ms=60;await go('doi-bus');await tap('[data-m=all]');await till(()=>$$('#oL li').length>=2,15000)}],'chay that':['.stage.doi',async()=>{window.__ms=60;await go('doi-taxi2');await tap('[data-m=live]');await w(400);const m=$('#lvM');if(m)m.click();await till('.lv-big.go',12000)}],'nhan tin dang chay':['.chat',async()=>{await go('doi-nhan-lab');await till('.m.n .m-t',9000)}],'nghe ca bai':['.lines',async()=>{window.__ms=60;await go('listen-'+LISTENING[2].id);await tap('#playAll');await till('.line.cur')}]}}'''
# Lam het mot phan
END='''()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];const all=async n=>{for(let i=0;i<(n||90)&&!$('.aft');i++){if(!__adv()&&!$('.aft')){const b=$('#bN,#sX,#sY');if(b)b.click()}await w(20)}};
const ear=id=>async()=>{await go('doi-'+id);await tap('#eG,#pQ');await till('.pk');await all()};
window.FIN={
 'truyen':['trip-boba',async()=>{Core.Store.state.play['trip:welcome']={best:1,n:1,t:1};await go('trip-boba');await till('.stage');await all(120)}],
 'nhap mon':['basic-tone',async()=>{await go('basic-tone');await till('.step');await all(120)}],
 'nhap mon cuoi':['basic-'+BASICS[BASICS.length-1].id,async()=>{await go('basic-'+BASICS[BASICS.length-1].id);await till('.step');await all(160)}],
 'do vui':['day',async()=>{await go('day');if($('#dG'))$('#dG').click();await w(60);await all()}],
 'kiem tra':['check',async()=>{await go('check');await tap('#cG');await till('.pk');await all(60)}],
 'tu cham':['self',async()=>{await go('self');await tap('#sfG');await till('.pk');await all(260)}],
 'tinh huong':['doi-lab',async()=>{await go('doi-lab');await tap('[data-m=drill]');for(let i=0;i<200&&!$('.aft');i++){const p=$('#sX,#sA,[data-r="2"],.pk:not([disabled])');if(p)p.click();await w(20)}}],
 'nghe gia':['doi-gia',ear('gia')],'loa':['doi-loa',ear('loa')],'cap':['doi-cap',ear('cap')],'am lanh':['doi-lanh',ear('lanh')],'dai':['doi-dai',ear('dai')],
 'chu de 10 cau':['topic',async()=>{await go('topic-'+TOPICS[0].id);await tap('[data-mode=quiz]');for(let i=0;i<10;i++){(await till('[data-o]:not([disabled])')).click();await tap('#gNext')}await till('.aft')}],
 'chu de ghep cap':['topic',async()=>{await go('topic-'+TOPICS[1].id);await tap('[data-mode=match]');await till('.mcard');for(let r=0;r<300&&!$('.aft');r++){const c=$$('.mcard.pic:not([disabled])')[0],z=$$('.mcard.zh:not([disabled])');if(!c)break;for(const b of z){c.click();b.click();if(c.disabled)break;await w(470)}}await till('.aft')}],
 'on nguoc':['vocab',async()=>{['學生','老師'].forEach(x=>Core.SRS.card(x));await go('vocab');await tap('#revBtn');for(let i=0;i<160&&!$('.aft');i++){const f=$('[data-flip]:not([hidden])'),g=$('.grades:not([hidden]) [data-g="2"]:not([disabled])');if(f)f.click();else if(g)g.click();await w(120)}}],
 'on tap':['review',async()=>{const v=Core.Store.state.vocab;Object.keys(v).forEach(x=>{v[x].due=9e15});['學生','老師'].forEach(x=>{Core.SRS.card(x);v[x].due=1});await go('review');await tap('[data-sess=vocab]');for(let i=0;i<40&&!$('.aft');i++){const f=$('[data-flip]:not([hidden])'),g=$('.grades:not([hidden]) [data-g="2"]:not([disabled])');if(f)f.click();else if(g)g.click();await w(120)}}],
 'de thi':['exam',async()=>{await go('exam-'+EXAMS[0].id);await tap('[data-start=practice]');await tap('#submit');await tap('#subYes')}],
 'nghe':['listen',async()=>{await go('listen-'+LISTENING[0].id);await till('.q');$$('.q').forEach(q=>q.querySelector('input').click())}],
 'chep chinh ta':['listen',async()=>{await go('listen-'+LISTENING[3].id);await tap('[data-tab=d]');await tap('#dictCheck')}],
 'doc':['read',async()=>{await go('read-'+READING[0].id);await till('.q');$$('.q').forEach(q=>q.querySelector('input').click())}],
 'viet bai':['write',async()=>{await go('write-'+WRITING[0].id);const t=await till('#wIn');t.value=WRITING[0].model;t.dispatchEvent(new Event('input',{bubbles:true}));$('#wCheck').click()}],
 'luyen noi':['noi-first',async()=>{await go('noi-first');for(let i=0;i<20&&!$('.aft');i++){const b=$('#spN');if(b)b.click();await w(30)}}],
 'viet chu':['viet',async()=>{await go('viet');await tap('#vGo');for(let i=0;i<200&&!$('.aft');i++){const b=$('[data-skip]');if(b)b.click();await w(30)}}],
 'viet mot chu tu tu dien':['viet-6c34',async()=>{await go('viet-6c34');for(let i=0;i<200&&!$('.aft');i++){const b=$('[data-skip]');if(b)b.click();await w(30)}}],
 'dau tu':['dau',async()=>{await go('dau');await tap('[data-b=gau1]');for(let i=0;i<900&&!$('.aft');i++){const b=$('#dX')||$('.opt-btn:not([disabled])');if(b)b.click();await w(25)}}],
 'bang am':['am-hoi',async()=>{await go('am-hoi');await till('.pk');await all()}],'bang am: cap thanh':['am-cap',async()=>{await go('am-cap');await till('.pk');await all()}],
 'han viet':['hv-duoi',async()=>{await go('hv-duoi');await tap('#hvG');await till('.pk');await all()}],'han viet cuoi':['hv-nghe',async()=>{await go('hv-nghe');await till('.pk');await all()}],
 'mau cau':['mau-C2',async()=>{await go('mau-C2');await till('.pk');await all()}],
 'nhai':['nhai-l-a1',async()=>{window.__ms=1;const t=setTimeout;window.setTimeout=(f,m,...a)=>t(f,Math.min(m||0,40),...a);await go('nhai-l-a1');await tap('#nP');await till('.aft',45000);window.setTimeout=t}],
 'so tay':['notes',async()=>{const n=Core.Store.state.notebooks[0];n.words='禮物 學生 老師 朋友 咖啡 電腦 手機 天氣 今天 明天 時間 公司 工作'.split(' ').map(w=>({w,t:1}));await go('notes');await tap('#nbPlay');await till('.pk');await all()}],
 'nhan tin':['doi-nhan-mei',async()=>{await go('doi-nhan-mei');await till('#cL');for(let i=0;i<600&&!$('.aft');i++){const b=$('#cN')||$('#cQ .pk:not([disabled])')||$('#cL');if(b)b.click();await w(12)}}],
 'nghe ca doan':['doi-bus',async()=>{window.__ms=1;await go('doi-bus');await tap('[data-m=all]');await till('.aft',40000)}],
 'bai hoc':['lesson-a1-1',async()=>{Core.Store.state.lessons['a1-1']={step:0,max:99,done:true,results:{},errors:[]};await go('lesson-a1-1');const b=$$('[data-step]');b[b.length-1].click();await w(100)}],
 'bai hoc cuoi':['lesson-'+LESSONS[LESSONS.length-1].id,async()=>{const id=LESSONS[LESSONS.length-1].id;Core.Store.state.lessons[id]={step:0,max:99,done:true,results:{},errors:[]};await go('lesson-'+id);const b=$$('[data-step]');b[b.length-1].click();await w(100)}]}}'''
# cham dung cho ngon tay cham: g.tap() cua playwright tu cuon trang ve dau vi thanh tren dinh lai
def touch(g,s): r=g.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}",s); g.touchscreen.tap(*r)
def boot(p,w=390,h=844,**x):
    b,c,g=ctx(p,w,h,touch=w<1000,**x); g.set_default_timeout(60000); g.goto(u+'#home'); g.wait_for_selector('#view h1'); g.evaluate(ADV); g.evaluate(BASE); g.evaluate('()=>{window.__ms=4}'); return b,c,g
with sync_playwright() as p:
    if what=='giu':
        b,c,g=boot(p); J=g.evaluate; J(TAPE); names=[x for i,x in enumerate(J('Object.keys(MID)')) if i%n==k]; want=['zhuyin','both','none','pinyin']
        for nm in names:
            J("()=>{const s=Core.Store.state.settings;s.ann='pinyin';s.showTrans=true;App.paintToggles();window.__ms=4}")
            try: J("n=>MID[n]()",nm)
            except Exception as e: ck('mo '+nm,False,str(e)[:300]); continue
            J("async()=>{let y=-1,k=0;for(let i=0;i<60&&k<5;i++){k=scrollY===y?k+1:0;y=scrollY;await w(70)}}"); J('__mark()'); y0=J('scrollY'); bad=[]
            modal=J("!!document.querySelector('.modal-wrap')"); tap=lambda s: J("s=>document.querySelector(s).click()",s) if modal else touch(g,s)
            for m in want:
                tap('#annBtn'); g.wait_for_timeout(60); d='' if nm=='cai dat' and J("document.querySelector('#pAnn').value")==m else J('__diff()'); pic=J('__pic()')
                if d: bad.append(m+': '+d)
                if [x for x in pic if x!=m] and not (nm=='nghe: dang lam' and m=='none'): bad.append('hien '+str(pic)+' thay vi '+m)
            for v in (False,True):
                tap('#trBtn'); g.wait_for_timeout(50); d='' if nm=='cai dat' and J("document.querySelector('#pTr').checked")==v else J('__diff()')
                if d: bad.append('dich: '+d)
                if J("document.body.classList.contains('hide-tr')")==v: bad.append('nut dich khong doi')
            J("()=>Core.Store.listeners.forEach(f=>f('remote'))"); g.wait_for_timeout(80); d=J('__diff()')
            if d and nm.split(':')[0]!='tuan dau': bad.append('dong bo: '+d)
            if abs(J('scrollY')-y0)>24 and nm!='bai: chuyen mo dau': bad.append('nhay trang %d -> %d'%(y0,J('scrollY')))
            ck(nm,not bad,bad[:3])
        if k==0:
            for nm in J('Object.keys(LIVE)'):
                sel=J("async n=>{await LIVE[n][1]();const e=document.querySelector(LIVE[n][0]);e.__keep=1;window.__c=()=>document.querySelectorAll('#view li,#view .m').length;window.__n=__c();return LIVE[n][0]}",nm); bad=[]
                for t in ('#annBtn',)*4+('#trBtn',)*2: touch(g,t); g.wait_for_timeout(50)
                if not J("s=>{const e=document.querySelector(s);return !!e&&e.__keep===1}",sel) or J('__c()')<J('__n')-1: bad.append('bi dung lai tu dau')
                J("()=>Core.Store.listeners.forEach(f=>f('remote'))"); g.wait_for_timeout(60)
                if not J("s=>{const e=document.querySelector(s);return !!e&&e.__keep===1}",sel): bad.append('dong bo ve thi bi ve lai')
                ck('dang chay: '+nm,not bad,bad); J("location.hash='home'"); g.wait_for_timeout(150)
        ck('khong loi trang',not g.errs,g.errs[:4]); b.close()
    if what=='cho':
        b,c,g=boot(p); J=g.evaluate; J(TAPE); skip=('bai: chuyen mo dau','bien: dang mo mot tam','viet bai','tra tu','tu dien: mot tu','cau truc: cuon giua trang','tuan dau: cuon giua trang','cai dat','xong bai: man tong ket','nghe: xong','de thi: thi thu','viet chu','bang am: dang mo mot am')
        names=[x for i,x in enumerate(y for y in J('Object.keys(MID)') if y not in skip) if i%n==k]; WD="w-"+'-'.join('%x'%ord(ch) for ch in '朋友')
        for nm in names:
            try: J("n=>MID[n]()",nm)
            except Exception as e: ck('mo '+nm,False,str(e)[:300]); continue
            J("async()=>{let y=-1,k=0;for(let i=0;i<60&&k<5;i++){k=scrollY===y?k+1:0;y=scrollY;await w(70)}}"); J('__mark()'); y0=J('scrollY'); at=J('location.hash'); bad=[]
            J("h=>{location.hash=h}",WD); g.wait_for_timeout(250); t=J("()=>{const b=document.querySelector('#kept');return b.hidden||!b.offsetHeight?'':b.innerText}")
            if 'quay lại' not in t or 'undefined' in t: bad.append('khong co dai quay lai: '+t)
            J("history.back()"); g.wait_for_timeout(450); d=J('__diff()')
            if d: bad.append('bam lui: '+d)
            if abs(J('scrollY')-y0)>4: bad.append('sai cho cuon %d -> %d'%(y0,J('scrollY')))
            J("location.hash='path'"); g.wait_for_timeout(250); touch(g,'#keptGo'); g.wait_for_timeout(450); d=J('__diff()')
            if d or J('location.hash')!=at: bad.append('bam dai quay lai: '+d+J('location.hash'))
            if J("!document.querySelector('#kept').hidden"): bad.append('dai con treo')
            J("()=>{window.__s0=__sig();const q=s=>[...document.querySelectorAll('#view '+s)].find(e=>!e.disabled&&e.offsetHeight);const b=q('.pk')||q('.mcard:not(.sel)')||q('.o-b .tile')||q('.bank .tile')||q('.xopt')||q('[data-o]')||q('#gNext')||q('#sX')||q('#bN')||q('#nF button')||q('#nP')||q('.am-s')||q('.grades [data-g]')||q('[data-act=retry]')||q('.answer-zone .tile')||q('[data-act=check]')||q('#spN')||q('[data-r]')||q('#dictCheck')||q('.q input:not(:checked)')||q('[data-nav=next]')||q('[data-l=\"1\"]')||q('[data-step=\"1\"]');window.__hit=b?b.className+'#'+b.id:'';if(b)b.click()}"); g.wait_for_timeout(500)
            if not J('__hit') or J('__sig()===__s0'): bad.append('quay lai roi bam khong an: '+str(J('__hit')))
            ck(nm,not bad,bad[:3])
        if k==0:
            J("async()=>{await go('doi-nhan-lab');await till('.typ')}"); n0=J("document.querySelectorAll('.m').length"); J("h=>{location.hash=h}",WD); g.wait_for_timeout(1500); J("history.back()"); ok=J("async()=>{for(let i=0;i<400&&!$1('#cQ .pk');i++){await w(25)}const t=[...document.querySelectorAll('#cL .m-t')].map(x=>x.textContent);return [!!$1('#cQ .pk'),t.length,new Set(t).size,document.querySelectorAll('.typ').length]}"); ck('nhan tin: roi luc ho dang go, quay lai chay tiep, khong lap tin',ok[0] and ok[1]==ok[2] and ok[3]==0,(n0,ok))
            J("async()=>{window.__ms=60;await go('doi-bus');await tap('[data-m=all]');await till(()=>$$('#oL li').length>=2,15000)}"); n0=J("$$('#oL li').length"); J("h=>{location.hash=h}",WD); g.wait_for_timeout(500); q0=J('__say.length'); g.wait_for_timeout(1200); ck('nghe ca doan: tra tu thi im',J('__say.length')==q0); J("history.back()"); g.wait_for_timeout(400); t=J("$1('[data-h=go]').innerText"); J("$1('[data-h=go]').click()"); g.wait_for_timeout(2500); ck('nghe ca doan: quay lai, bam nghe tiep',t=='Nghe tiếp' and J("$$('#oL li').length")>n0,(t,n0))
            J("async()=>{await go('doi-lab');await tap('[data-m=drill]');await till('.pk')}"); touch(g,'#dX'); g.wait_for_timeout(300); J("location.hash='path'"); g.wait_for_timeout(250); ck('bam Thoat: khong giu',J("document.querySelector('#kept').hidden"))
            J("async()=>{await go('trip-khongco');await w(300);location.hash='home';await w(300)}"); ck('dia chi khong co that: khong giu trang rong',J("document.querySelector('#kept').hidden"))
            J("async()=>{await go('doi-bien');await till('.sg-b');$$('.sg-b')[3].click();await till('.modal-wrap .w');$1('.modal-wrap .w').click();await till('.modal-wrap .wm');document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));await w(250)}"); ck('hai hop chong nhau: Esc chi dong hop tren',J("document.querySelectorAll('.modal-wrap').length")==1,J("document.querySelectorAll('.modal-wrap').length"))
            J("async()=>{await go('trip-boba');await till('.stage')}"); touch(g,'.back'); g.wait_for_timeout(400); ck('bam nut lui o dau bai: khong giu',J("document.querySelector('#kept').hidden"),J('location.hash'))
            J("async()=>{await go('doi-lab');await tap('[data-m=drill]');for(let i=0;i<9&&!$1('#sX');i++){(await till('.pk:not([disabled])')).click();await w(30)}}"); g.wait_for_timeout(400); J("__mark()"); touch(g,'.bub .w'); g.wait_for_timeout(300); ck('cham vao tu giua bai: mo nghia tai cho',J("!!document.querySelector('.modal-wrap .wm')")); g.tap('.modal-wrap a[href^="#w-"]'); g.wait_for_timeout(700); ck('mo tu dien tu hop nghia: co dai quay lai',J("location.hash.startsWith('#w-')&&!document.querySelector('#kept').hidden"),J('location.hash')); g.go_back(); g.wait_for_timeout(500); d=J('__diff()'); ck('bam lui mot lan la ve dung cau dang lam',not d,d)
        ck('khong loi trang',not g.errs,g.errs[:4]); b.close()
    if what=='het':
        b,c,g=boot(p); J=g.evaluate; J(END); names=[x for i,x in enumerate(J('Object.keys(FIN)')) if i%n==k]
        VIS="()=>{const a=document.querySelector('.aft');if(!a)return 'khong co thanh cuoi';const n=a.querySelector('.aft-n'),x=a.querySelector('.aft-x'),t=document.querySelector('.tabs'),b=innerHeight-(t&&getComputedStyle(t).display!=='none'?t.offsetHeight:0);if(!n)return 'khong co nut di tiep';if(!x)return 'khong co nut Thoat';if(/undefined|NaN|null/.test(a.textContent))return 'chu hong '+a.textContent;const r=n.getBoundingClientRect(),q=x.getBoundingClientRect();if(r.bottom>b+1||r.top<0)return 'nut di tiep ngoai man hinh '+Math.round(r.top)+'-'+Math.round(r.bottom)+'/'+b;if(q.bottom>b+1)return 'nut Thoat bi che '+Math.round(q.bottom)+'/'+b;const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(!n.contains(e))return 'nut di tiep bi che boi '+(e&&e.className);if(document.documentElement.scrollWidth>innerWidth+1)return 'tran ngang';return ''}"
        for nm in names:
            try: J("n=>FIN[n][1]()",nm)
            except Exception as e: ck('lam het '+nm,False,str(e)[:300]); continue
            g.wait_for_timeout(700); d=J(VIS)
            if d: ck(nm,False,d); continue
            at=J('location.hash'); t=J("document.querySelector('.aft-n').innerText").replace('\n',' '); g.wait_for_timeout(300); g.tap('.aft-n'); g.wait_for_timeout(500); now=J('location.hash'); same=J("document.querySelector('.aft-n')")
            href=now!=at; ok=(href or not J("!!document.querySelector('.aft')")) and not J("/undefined|NaN/.test(document.querySelector('#view').innerText)") and J("document.querySelector('#view').innerText.trim().length")>20
            ck('%s -> %s [%s]'%(nm,now if href else 'lam tiep tai cho',t),ok,(at,now,J("document.querySelector('#view').innerText.slice(0,80)")))
            J("n=>{const s=Core.Store.state;s.play=s.play||{}}",nm)
        ck('khong loi trang',not g.errs,g.errs[:4]); b.close()
    if what=='tai':
        b,c,g=boot(p); J=g.evaluate
        def ready(): g.wait_for_selector('#view > *'); g.evaluate(ADV); g.evaluate(BASE); g.evaluate('()=>{window.__ms=4}')
        W={'truyen':('trip-boba','.stage',5,"document.querySelector('#tM i').style.width"),'nhap mon':('basic-tone','.bs',4,"document.querySelector('#bM i').style.width"),'tap tai':('am-hoi','.pk',6,"document.querySelectorAll('.dots .ok,.dots .no').length"),'cap thanh':('am-cap','.pk',6,"document.querySelectorAll('.dots .ok,.dots .no').length"),'mau cau':('mau-B1','.pk',6,"document.querySelectorAll('.dots .ok,.dots .no').length")}
        for nm,(r,sel,k,pos) in W.items():
            J("async([r,s,k])=>{await go(r);await till(s);for(let i=0;i<k;i++){__adv();await w(30)}}",[r,sel,k]); a=J(pos); g.reload(); ready(); g.wait_for_selector(sel); g.wait_for_timeout(150); d=J(pos); ck(nm+': tai lai dung buoc',a==d and a not in (0,'0%',''),[a,d]); ck(nm+': co bao tiep tuc','Tiếp tục' in (g.inner_text('.toast') if g.query_selector('.toast') else ''))
            for i in range(160):
                if J("!!document.querySelector('.aft')"): break
                J('__adv()'); g.wait_for_timeout(15)
            ck(nm+': lam tiep den het',J("!!document.querySelector('.aft')")); g.reload(); ready(); g.wait_for_selector(sel); g.wait_for_timeout(120); ck(nm+': xong roi thi lan sau lam tu dau',J(pos) in (0,'0%',''),J(pos))
            J("async k=>{for(let i=0;i<k;i++){__adv();await w(30)}}",k); J("document.querySelector('.lesson-head .back').click()"); g.wait_for_timeout(150); J("r=>{location.hash=r}",r); g.wait_for_selector(sel); g.wait_for_timeout(120); ck(nm+': bam Thoat thi lam tu dau',J(pos) in (0,'0%',''),J(pos))
        J("async()=>{await go('noi-first');await till('.spk-z');await tap('#spN');await tap('#spN');await w(50)}"); a=J("document.querySelector('.spk-z .zh').textContent"); g.reload(); ready(); g.wait_for_selector('.spk-z'); ck('luyen noi: dung cau',J("document.querySelector('.spk-z .zh').textContent")==a and 'Câu 3/' in g.inner_text('.q-top'),g.inner_text('.q-top'))
        J("async()=>{await go('nhai-l-a1');await tap('[data-n=\"1\"]');await tap('[data-n=\"1\"]')}"); g.reload(); ready(); g.wait_for_selector('.nh-t'); ck('nhai: dung cau','3/' in g.inner_text('.nh-t'),g.inner_text('.nh-t')); J("location.hash='home'"); g.wait_for_timeout(200); J("$1('#keptX').click()"); J("location.hash='nhai-l-a1'"); g.wait_for_timeout(300); ck('nhai: bam x thi lam tu dau','1/' in g.inner_text('.nh-t'))
        J("()=>{Core.local.set('hn-dang-lam','{hong')}"); g.reload(); ready(); ck('du lieu hong: khong sao',not g.errs,g.errs); J("()=>{Core.local.set('hn-dang-lam',JSON.stringify({r:'trip-boba',t:Date.now()-9*864e5,i:4,miss:0,xp:0}))}"); J("location.hash='trip-boba'"); g.wait_for_selector('.stage'); ck('qua ba ngay: lam tu dau',J(W['truyen'][3]) in ('0%','')); ck('khong loi trang',not g.errs,g.errs[:4]); b.close()
    if what=='chuoi':
        b,c,g=boot(p); J=g.evaluate
        r=J("""()=>{const o=[],S=Core.Store.state,walk=(first,all,mark)=>{const seen=new Set();let r=first;for(let i=0;i<200&&r&&!seen.has(r);i++){seen.add(r);if(mark)mark(r);const n=App.nextOf(r);if(!n)return [seen,null];if(!n.t||!n.k||n.r===r)o.push(r+' -> '+JSON.stringify(n));if(!all.includes(n.r))return [seen,n.r];r=n.r}return [seen,'lap '+r]};
const C={'bai':['lesson-',LESSONS.map(l=>l.id)],'nhap mon':['basic-',BASICS.map(l=>l.id)],'truyen':['trip-',TRIPS.map(l=>l.id)],'cau truc':['grammar-',GRAMMAR.map(l=>l.id)],'nghe':['listen-',LISTENING.map(l=>l.id),r=>{S.listening[r.slice(7)]={score:1,total:1,t:1}}],'doc':['read-',READING.map(l=>l.id),r=>{S.reading[r.slice(5)]={score:1,total:1,t:1}}],'viet':['write-',WRITING.map(l=>l.id),r=>{S.writing[r.slice(6)]={versions:[{text:'a',t:1}],draft:''}}],'de thi':['exam-',EXAMS.map(l=>l.id),r=>{(S.exams=S.exams||{})[r.slice(5)]={attempts:[{t:1}],best:1}}],'chu de':['topic-',TOPICS.map(l=>l.id),r=>{(S.topicBest=S.topicBest||{})[r.slice(6)]={quiz:5}}],'nganh':['pro-',PRO_TOPICS.map(l=>l.id)],'ngoai doi':['doi-',DOI.scenes.map(s=>s.id).concat(CHATS.chats.map(c=>'nhan-'+c.id),['lanh','tat','bien'],App.doiEars(),['cap','mach','dai']),r=>App.playSave('doi:'+r.slice(4),1)],'noi doi':['noi-doi-',DOI.scenes.map(s=>s.id),r=>App.playSave('noi:'+r.slice(4),1)],'noi truyen':['noi-trip-',TRIPS.map(s=>s.id),r=>App.playSave('noi:'+r.slice(4),1)]};
const out={};for(const [k,[pre,ids,mark]] of Object.entries(C)){const all=ids.map(i=>pre+i);App.showPro&&0;const pro=App.showPro(),first=all[0],[seen,end]=walk(first,all,mark);out[k]=[seen.size,all.length,end]}return [o,out]}""")
        ck('nut di tiep luon du ten, khong tro lai chinh no',not r[0],r[0][:6])
        for nm,(s,t,e) in r[1].items(): print('   ',nm,s,'/',t,'->',e)
        ck('di du moi phan',all(s>=t*.6 for s,t,e in r[1].values()),r[1])
        # theo tuan dau: dung thu tu cua tuan
        J("()=>{Object.keys(Core.Store.state.play).filter(k=>k.startsWith('doi:')).forEach(k=>delete Core.Store.state.play[k]);location.hash='doi-tuan'}"); g.wait_for_selector('.wk-i')
        r=J("()=>{const l=DOI.week.flatMap(w=>w[3]),o=[];l.forEach((id,i)=>{App.playSave('doi:'+id,1);const n=App.nextOf('doi-'+id);const e=l[i+1]?'doi-'+l[i+1]:'doi-tuan';if(!n||n.r!==e)o.push(id+' -> '+(n&&n.r)+' phai la '+e)});return o}"); ck('tuan dau di dung thu tu',not r,r[:5])
        # tat chuyen nganh thi khong moi vao bai chuyen nganh
        r=J("()=>{const S=Core.Store.state;const was=S.settings.pro;S.settings.pro=false;const t=App.showPro();const l=LESSONS.map(x=>App.nextOf('lesson-'+x.id)).filter(n=>n&&/^lesson-/.test(n.r)&&(LESSONS.find(x=>'lesson-'+x.id===n.r)||{}).pro).length;S.settings.pro=was;return [t,l]}"); ck('tat chuyen nganh: khong moi bai chuyen nganh',r[0] or not r[1],r)
        ck('khong loi trang',not g.errs,g.errs[:4]); b.close()
print('TONG',sum(R),'/',len(R))
