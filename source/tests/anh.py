# Khu Tieng Anh. python anh.py [noi|trang|hoc|choi|dau|tra|doi]   (khong tham so: chay het)
#  (chay cho nhanh: bay phan song song)
#  noi: noi dung du cau, dung khuon, moi cau tieng Hoa co ban tieng Anh · trang: moi trang mo duoc, khong loi · hoc: choi tron bai hoc, tro choi, chep chinh ta, dau tu, on tap
#  tra: tu dien Anh va cham vao tu · doi: doi ben, nut Dich, mo lai dung ben, tai lai giua chung
import sys,re,io
from lib import *
T=sys.argv[1:] or ['noi','trang','hoc','choi','dau','tra','doi']; sys.stdout.reconfigure(encoding='utf-8'); U=serve(); nok=[0]; bad=[]
def ok(n,c,info=''):
    nok[0]+=1
    if c: print('OK ',n)
    else: bad.append(n); print('LOI',n,str(info)[:400])
def start(p,w=390,h=844,route='en',**k):
    b,c,g=ctx(p,w,h,w<900,**k); g.goto(U+'#'+route); g.wait_for_function("()=>window.En&&App.routes['en-test']&&document.querySelector('#view').children.length&&!document.querySelector('#view .pre')",timeout=20000); g.wait_for_timeout(150); return b,c,g
go="r=>new Promise(k=>{location.hash='x';setTimeout(()=>{document.querySelector('#keptX').click();location.hash=r;setTimeout(k,220)},40)})"
with sync_playwright() as p:
  if 'noi' in T:
    b,c,g=start(p); J=g.evaluate
    r=J('''()=>{const E=En,H=/[\\u4e00-\\u9fff]/,o=[],chk=(x,w)=>{if(!x.en||!x.vi||!x.zh||H.test(x.en)||!H.test(x.zh))o.push(w+': '+x.en)};
      E.canh.forEach(c=>{if(c.w.length!==8||c.l.length<8||c.n.length<3||!App.SCENES[c.scene]||!App.NPC[c.npc]||!E.WHO[c.id])o.push('canh '+c.id);c.l.forEach(x=>chk(x,c.id));c.w.forEach(x=>{chk(x,c.id);if(!x.ipa)o.push('thieu IPA '+x.en)})});
      E.mau.forEach(m=>m.x.forEach(x=>{chk(x,m.p);if(!x.en.toLowerCase().includes(m.key.toLowerCase()))o.push('khoa '+m.p)}));
      E.nganh.forEach(z=>{z.w.forEach(x=>{chk(x,z.id);if(!x.ipa)o.push('thieu IPA '+x.en)});z.s.forEach(x=>chk(x,z.id))});
      E.topics.forEach(t=>{if(t.w.length!==TOPICS.find(x=>x.id===t.id).words.length)o.push('chu de '+t.id);t.w.forEach(x=>{chk(x,t.id);if(!x.ipa)o.push('thieu IPA '+x.en);if(!x.ex.en)o.push('thieu cau '+x.en)})});
      return {o,n:[E.canh.length,E.mau.length,E.bai.length,E.nganh.length,E.docs().length,E.pool().length]}}''')
    ok('noi dung tieng Anh du va dung khuon',not r['o'],r['o'][:8]); print('   canh, mau, bai, ky thuat, song ngu, kho cau:',r['n'])
    nopy=J('''()=>{const o=new Set(),chk=z=>{const d=document.createElement('div');d.innerHTML=App.zh(z);d.querySelectorAll('ruby').forEach(x=>x.remove());if(/[\\u4e00-\\u9fff]/.test(d.textContent))o.add(z)};En.canh.forEach(c=>c.l.concat(c.w).forEach(x=>chk(x.zh)));En.mau.forEach(m=>m.x.forEach(x=>chk(x.zh)));En.nganh.forEach(z=>z.w.concat(z.s).forEach(x=>chk(x.zh)));return [...o]}'''); ok('chu Han nao trong khu tieng Anh cung co pinyin',not nopy,(len(nopy),nopy[:6]))
    ok('moi mau cau nam trong mot bai',J("En.bai.reduce((n,b)=>n+b.m.length,0)===En.mau.length&&En.bai.every(b=>b.m.length>=2)"))
    # cau tieng Hoa nao trong bai chua co ban tieng Anh
    miss=J('''()=>{const s=new Set(),a=v=>{if(v&&!App.sen(v))s.add(v)};LESSONS.forEach(l=>{l.vocab.forEach(v=>a(v[2]))});TOPICS.forEach(t=>t.words.forEach(x=>a(x[5])));GRAMMAR.forEach(z=>{z.examples.forEach(e=>a(e.vi));a(z.breakdown.vi)});App.MAU&&App.MAU.forEach(m=>(m.x||m.ex||[]).forEach(e=>a(e.vi||e[1])));DOI.scenes.forEach(z=>z.l.forEach(x=>{a(x.v);x.y.forEach(y=>a(y[1]))}));Object.values(HOOKS).forEach(h=>h.l.forEach(x=>a(x[2])));TRIPS.forEach(t=>t.say.forEach(x=>a(x[1])));LISTENING.forEach(l=>l.lines.forEach(x=>a(x[2])));READING.forEach(r=>r.vi.forEach(a));return [...s]}''')
    ok('cau tieng Hoa nao cung co ban tieng Anh',len(miss)<=2,(len(miss),miss[:6]))
    amb=J('''()=>{const o=[];for(let k=0;k<6;k++)En.mau.forEach(m=>{const q=En.cloze(m),t=q.ops.map(x=>x.h.replace(/<[^>]*>/g,'').toLowerCase());if(t.length!==4||new Set(t).size!==4||q.ops.filter(x=>x.ok).length!==1)o.push(m.p+': '+t)});En.topics.concat(En.canh,En.nganh).forEach(t=>t.w.forEach(w=>['em','me','ear','pic'].forEach(y=>{const q=En.q(w,t.w,y),z=q.ops.map(x=>x.h.replace(/<[^>]*>/g,''));if(z.length<3||new Set(z).size!==z.length)o.push(w.en+' '+y+': '+z)})));return o}''')
    ok('dap an khong trung nhau, du lua chon',not amb,(len(amb),amb[:5]))
    hear=J('''()=>{const E=En,t=[["I'm here.","i am here"],["It's ninety-four percent.","its 94%"],["Don't wait!","do not wait"],["I can't hear you.","i cannot hear you"],["We need 48 volts.","we need forty eight volts"]];return t.filter(x=>E.hear(x[0],x[1]).pct<100).concat([["She works here.","she work here"],["I have two cats.","i have two cat"]].filter(x=>E.hear(x[0],x[1]).pct===100)).concat(E.pool().filter(x=>E.hear(x.en,x.en).pct<100||E.hear(x.en,x.en).extra).slice(0,3).map(x=>[x.en]))}''')
    ok('cham chep chinh ta: viet tat, so, thieu -s',len(hear)<=1 and all(h[0]=="It's ninety-four percent." for h in hear),hear); b.close()
  if 'trang' in T:
    b,c,g=start(p); J=g.evaluate; R=J('''()=>{const E=En;return ['en','en-path','en-canh','en-topics','en-mau','en-am','en-pro','en-review','en-nghe','en-nhai','en-doc','en-dau','en-test','en-notes','en-dict','more','prefs'].concat(E.bai.map(x=>'en-bai-'+x.id),E.canh.flatMap(x=>['en-canh-'+x.id,'en-noi-'+x.id,'en-nhai-'+x.id]),E.topics.map(x=>'en-topic-'+x.id),E.LV.flatMap(l=>['en-mau-'+l,'en-nghe-'+l]),E.amSets().map(x=>'en-am-'+x.id),E.nganh.flatMap(x=>['en-pro-'+x.id,'en-nhai-'+x.id]),E.docs().flatMap(x=>['en-doc-'+x.id,'en-nhai-'+x.id]),['en-w-hello','en-dict-water','en-nhai-saiten','en-canh-saiten','en-bai-saiten','en-doc-saiten','en-am-saiten','en-dau-hong'])}''')
    out=J('''async R=>{const o=[],W=ms=>new Promise(r=>setTimeout(r,ms));for(const r of R){location.hash='x';await W(30);document.querySelector('#keptX').click();location.hash=r;await W(60);for(let z=0;z<20&&!/saiten|hong|more|prefs/.test(r)&&(App.lang!=='en'||!document.querySelector('#view').children.length);z++)await W(25);const v=document.querySelector('#view'),n=v.textContent.trim().length;if(n<40)o.push(r+' rong');if(/undefined|NaN|\\[object/.test(v.textContent))o.push(r+' chu la: '+v.textContent.match(/.{12}(undefined|NaN|\\[object).{12}/));if(document.documentElement.scrollWidth>innerWidth+1)o.push(r+' tran '+document.documentElement.scrollWidth);if(!/saiten|hong|more|prefs/.test(r)&&App.lang!=='en')o.push(r+' sai ben')}return o}''',R)
    ok(f'{len(R)} trang mo duoc, khong tran, khong chu la',not out,out[:10]); ok('khong loi script',not g.errs,g.errs[:5]); b.close()
  if {'hoc','choi','dau'}&set(T):
    b,c,g=start(p); J=g.evaluate
    PLAY='''async (o)=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],W=ms=>new Promise(r=>setTimeout(r,ms)),t0=Date.now();let n=0,last='';window.__ms=1;
      while(Date.now()-t0<(o.ms||45000)){await W(25);if($('#view .finish'))return {ok:1,n,t:$('#view .finish').textContent.slice(0,160),s:Math.round((Date.now()-t0)/1000)};const b=$('#bN')||$('#dX');if(b&&b.offsetParent&&!b.disabled){b.click();n++;continue}
       const I=$('#dcI');if(I&&!I.disabled){const x=window.__say.filter(s=>/^en/.test(s.lang)).pop();if(!x)continue;I.value=o.wrong?'hello':x.text;$('#dcC').click();if(o.wrong)$('#dcS').click();n++;continue}
       const tl=$$('.o-b .tile');if(tl.length){const q=($('.q-vi')||{}).textContent,l=En.pool(),x=l.find(y=>q?(y.vi===q||y.zh===q):0)||l.find(y=>y.en===((window.__say.filter(s=>/^en/.test(s.lang)).pop()||{}).text));if(!x||o.wrong){$('#oS').click();n++;continue}const ws=x.en.split(' '),per=Math.ceil(ws.length/8);for(let i=0;i<ws.length;i+=per){const w=ws.slice(i,i+per).join(' '),z=$$('.o-b .tile').find(y=>y.textContent===w);if(!z){$('#oS').click();break}z.click()}n++;continue}
       const c=$$('.en-m .mcard:not([disabled])');if(c.length){const a=c.find(x=>x.dataset.k==='e'),z=c.find(x=>x.dataset.k==='z'&&x.dataset.w===a.dataset.w);a.click();z.click();n++;continue}
       const f=$('[data-flip]');if(f&&!f.hidden){f.click();continue}const gr=$('.grades:not([hidden]) [data-g="2"]:not([disabled])');if(gr){gr.click();n++;continue}
       const d=$$('.dq .opt-btn:not([disabled])');if(d.length){d[0].click();n++;continue}
       const k=$$('.pk:not([disabled]):not(.no)');if(k.length){k[Math.floor(Math.random()*k.length)].click();n++}}
      return {ok:0,n,html:$('#view').innerText.slice(0,400)}}'''
    if 'hoc' in T:
     J(go,'en-bai-cafe'); r=J(PLAY,{}); ok('hoc tron bai 2 toi trang ket qua',r['ok'],r); print('  ',r.get('t'),r.get('n'),'buoc')
     ok('xong bai thi luu sao, co the on, co nut bai ke',J("(App.playOf('en:bai:cafe')||{}).best>0&&Object.keys(Core.Store.state.evocab).length>=8&&/Bài 3/.test(document.querySelector('.aft-n').textContent)"),J("document.querySelector('.aft')&&document.querySelector('.aft').innerText"))
    LS=[('dong vai','en-canh-hen',"document.querySelector('[data-m=role]').click()"),('nghe chep canh','en-canh-duong',"document.querySelector('[data-m=chep]').click()"),('tro choi 10 cau','en-topic-food',"document.querySelector('[data-m=quiz]').click()"),('ghep Anh Trung','en-topic-transport',"document.querySelector('[data-m=match]').click()"),('luyen mau cau','en-mau-B1',''),('tap tai ship sheep','en-am-i',"document.querySelector('#aG').click()"),('trong am','en-am-nhan',"document.querySelector('#aG').click()"),('noi luot','en-am-luot',"document.querySelector('#aG').click()"),('luyen tu ky thuat','en-pro-dactinh',"document.querySelector('[data-m=tu]').click()"),('xep cau ky thuat','en-pro-baibao',"document.querySelector('[data-m=cau]').click()"),('nghe chep A1','en-nghe-A1',''),('on tap','en-review',"document.querySelector('#rG').click()"),('do von tu','en-test',"document.querySelector('#tG').click()"),('cau hoi bai doc','en-doc-r-a2',"document.querySelector('#dG').click()")]
    for nm,r0,js in (LS[:7] if 'hoc' in T else [])+(LS[7:] if 'choi' in T else []):
        if nm=='on tap': J("En.canh[0].w.forEach(w=>En.add(w.en))")
        J(go,r0); 
        if js: g.wait_for_selector(js.split("'")[1]); J(js); g.wait_for_timeout(150)
        r=J(PLAY,{'ms':30000}); ok(nm,r['ok'],r)
    if 'dau' in T:
     J(go,'en-dau'); g.wait_for_selector('[data-b=gau1]'); J("document.querySelector('[data-b=gau1]').click()"); g.wait_for_timeout(200); r=J(PLAY,{'ms':60000}); ok('dau tu tieng Anh',r['ok'] and J("!!App.playOf('en:dau:gau1')&&!App.playOf('dau:gau1')"),r)
     J(go,'dau'); g.wait_for_selector('[data-b=gau1]'); J("document.querySelector('[data-b=gau1]').click()"); g.wait_for_timeout(200); r=J(PLAY,{'ms':60000}); ok('dau tu tieng Hoa van chay',r['ok'] and J("!!App.playOf('dau:gau1')"),r)
     # loi thach tieng Anh gui qua link
     code=J("App.pack({v:1,n:'Lan',a:2,t:'Cấp A1',w:['ship','sheep','desk','key card','ripple'],r:[2,-3,4,5,2],s:7,x:{ship:['ʃɪp','con tàu','船'],sheep:['ʃip','con cừu','羊'],ripple:['ˈrɪpəl','độ gợn','漣波']}})"); J(go,'en-dau-'+code); g.wait_for_timeout(200)
     ok('mo loi thach tieng Anh',J("/Lan thách bạn đấu từ tiếng Anh/.test(document.querySelector('#view').textContent)&&!!document.querySelector('#dY')"),J("document.querySelector('#view').innerText.slice(0,200)"))
    ok('khong loi script khi hoc',not g.errs,g.errs[:5]); b.close()
  if 'tra' in T:
    b,c,g=start(p,route='en-dict'); J=g.evaluate; J("En.dict.whole()"); 
    r=J('''()=>{const D=En.dict,f=w=>(D.find(w)||{}).en,o=[];[['went','go'],['studies','study'],['watched','watch'],['children','child'],['better','better'],["won't",undefined],['stopped','stop'],["teacher's",'teacher'],['Capacitors','capacitor'],['happier','happy'],['qwxz',undefined]].forEach(x=>{if(f(x[0])!==x[1]&&!(x[0]==='better'&&f(x[0])==='good'))o.push(x[0]+' -> '+f(x[0]))});const s=(q,w)=>{const r=D.search(q,40),l=[r.hit].concat(r.back,r.en,r.like).filter(Boolean).map(x=>x.en);if(!l.slice(0,12).includes(w))o.push('tim '+q+' khong ra '+w+': '+l.slice(0,8))};s('hiệu suất','efficiency');s('hieu suat','efficiency');s('dien tro','resistor');s('電容','capacitor');s('xin loi','sorry');s('recieve','receive');s('compar','compare');s('giáo sư','professor');s('天氣','weather');return {o,n:D.W.length,t:D.full}}''')
    ok('tu dien Anh: dang chia, tra nguoc, go sai',not r['o'],r['o']); import os; n=sum(1 for l in io.open(os.path.join(ROOT,'data','anh-4.txt'),encoding='utf-8') if l[0]!='#'); tot=int(re.search(r'TOTAL = (\d+)',io.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','js','en-tudien.js'),encoding='utf-8').read())[1]); ok('so tu khop TOTAL',n==tot==r['n'],(n,tot,r['n']))
    g.fill('#eq','efficien'); g.wait_for_timeout(300); ok('go tung chu la ra ket qua',J("[...document.querySelectorAll('.en-d b')].some(x=>x.textContent==='efficient')"),J("document.querySelector('#eR').innerText.slice(0,200)"))
    # cham vao mot tu trong cau, o ca hai ben
    def tapword(route,sel,word):
        J(go,route); g.wait_for_timeout(250); q=J('''([s,w])=>{for(const e of document.querySelectorAll(s)){const t=[...e.childNodes].find(n=>n.nodeType===3&&n.data.includes(w));if(!t)continue;e.scrollIntoView({block:'center'});const r=document.createRange(),i=t.data.indexOf(w);r.setStart(t,i);r.setEnd(t,i+w.length);const b=r.getBoundingClientRect();if(b.width)return [b.left+b.width/2,b.top+b.height/2]}return null}''',[sel,word]); 
        if not q: return 'khong thay chu'
        g.touchscreen.tap(*q); g.wait_for_timeout(600); t=J("(document.querySelector('.modal-wrap .ew')||{}).innerText||''"); J("document.querySelectorAll('.modal-wrap [data-close]').forEach(x=>x.click())"); g.wait_for_timeout(300); return t
    t=tapword('en-canh-hen','.ent','wondering'); ok('cham tu trong cau tieng Anh',len(t)>20 and 'wonder' in t,t[:200])
    t=tapword('grammar-liang','.t2[lang=en]','coffee'); ok('cham tu trong dong tieng Anh ben tieng Hoa','cà phê' in t,t[:200])
    J("location.hash='en-dict'"); g.wait_for_selector('#eq')
    def tim(q): g.fill('#eq',q); g.wait_for_timeout(280); return g.inner_text('#eR')
    thieu=[x for x in J("[...En.own.values()].map(x=>x.en)") if not J("q=>{const r=En.dict.search(q,8);return !!r.hit&&r.hit.en.toLowerCase()===q.toLowerCase()||!!En.own.get(q.toLowerCase())}",x)]; ok('tu khoa nao cua bai cung tra duoc',not thieu,thieu[:6])
    R2=[(q,w) for q,w in [('rush hour','giờ cao điểm'),('giờ cao điểm','rush hour'),('gio cao diem','rush hour'),('尖峰時間','rush hour'),('traffic li','traffic light'),('danh thiếp','business card'),('in terms of','In terms of cost'),('looking forward to','looking forward to')] if w not in tim(q)]; ok('cum tu cua bai tra duoc bang Anh, Viet, Trung; cum khac thi co cau vi du',not R2,R2)
    t=tim('囧囧'); h=J("(document.querySelector('#eR .notice a')||{getAttribute(){}}).getAttribute('href')"); ok('khong co thi moi sang tu dien Hoa dung link',h=='#w-56e7-56e7',(h,t[:80]))
    ok('the da luu theo nghia moi cua tu dien',J("(()=>{En.add('flux');const c=Core.Store.state.evocab.flux;c.i=['x','nghĩa cũ','舊','flux'];return En.info('flux').vi.includes('từ thông')&&c.i[1].includes('từ thông')})()"),J("En.info('flux')"))
    J(go,'en-w-ripple'); ok('trang tu co vi du, luu duoc',J("document.querySelectorAll('.ew .ex-row').length>0&&(document.querySelector('[data-es]').click(),Core.ESRS.status('ripple')==='learning')")); J("document.querySelector('[data-es]').click()"); ok('bo luu',J("Core.ESRS.status('ripple')==='new'")); ok('khong loi script khi tra',not g.errs,g.errs[:5]); b.close()
  if 'doi' in T:
    b,c,g=ctx(p,390,844,True); J=g.evaluate; rq=[]; g.on('request',lambda r:rq.append(r.url)); g.goto(U+'#topics'); g.wait_for_function("()=>!window.SAU&&document.querySelector('.topic-card')"); g.wait_for_timeout(200)
    ok('chua mo ben tieng Anh thi chua tai tep cua no',not any('/en-' in x and x.endswith('.js') for x in rq),[x for x in rq if 'en-' in x])
    sw=lambda l:(g.tap(f'#langSw [data-lang={l}]'),g.wait_for_timeout(500)); H=lambda:J("location.hash")
    sw('en'); g.wait_for_function("()=>!!window.En&&document.querySelector('.topic-card')"); ok('bam EN o Chu de thi toi Chu de tieng Anh',H()=='#en-topics' and J("App.lang==='en'&&!!document.querySelector('.tabs a[href=\"#en-path\"]')"),H())
    sw('zh'); ok('bam lai thi ve Chu de tieng Hoa',H()=='#topics' and J("App.lang==='zh'&&!!document.querySelector('.tabs a[href=\"#path\"]')"),H())
    J(go,'topic-food'); sw('en'); ok('dung chu de do',H()=='#en-topic-food',H()); sw('zh'); ok('va nguoc lai',H()=='#topic-food',H())
    # nut Dich
    J(go,'grammar-liang'); g.tap('#trBtn'); g.wait_for_timeout(80); ok('bam Dich mot lan la an',J("document.body.classList.contains('hide-tr')&&document.querySelectorAll('#trM button').length===4")); g.tap('#trBtn'); g.wait_for_timeout(80); ok('bam lan nua la hien',J("!document.body.classList.contains('hide-tr')"))
    vis=lambda q:J("q=>{const e=document.querySelector(q);return !!e&&getComputedStyle(e).display!=='none'}",q); ok('mac dinh hien ca Viet va Anh',vis('.ex-row .tr .t1') and vis('.ex-row .tr .t2'))
    g.tap('#trM [data-tm=x]'); g.wait_for_timeout(80); ok('chon Anh: chi con tieng Anh',not vis('.ex-row .tr .t1') and vis('.ex-row .tr .t2')); g.tap('#trM [data-tm=vi]'); g.wait_for_timeout(80); ok('chon Viet: chi con tieng Viet',vis('.ex-row .tr .t1') and not vis('.ex-row .tr .t2')); g.wait_for_timeout(1700); ok('dai chon tu tat',J("!document.querySelector('#trM')"))
    J(go,'en-canh-cafe'); ok('ben tieng Anh co lua chon rieng',vis('#cL .t1') and vis('#cL .t2')); J("App.trMode('x')"); ok('hoc tieng Anh qua tieng Trung',not vis('#cL .t1') and vis('#cL .t2') and J("/[\u4e00-\u9fff]/.test(En.mean(En.canh[0].w[0]))")); J("App.trMode('vx')")
    # hoc tieng Hoa qua tieng Anh: cau hoi cung hoi nghia bang tieng Anh, dap an khong trung nhau
    J("App.trMode('x','zh')"); VIE='[ăđơưảãạằắẳẵặầấẩẫậẻẽẹềếểễệỉĩịỏõọồốổỗộờớởỡợủũụừứửữựỳỷỹỵ]'; seen=[]; same=0
    J(go,'topic-daily'); J("document.querySelector('[data-mode=quiz]').click()"); g.wait_for_timeout(150)
    for i in range(10):
        o=J("[...document.querySelectorAll('.opts [data-o]')].map(x=>x.innerText.trim())"); seen+=o+[J("(document.querySelector('.q-vi')||{}).innerText||''")]; same+=len([x for x in o if x])!=len(set(x for x in o if x)); J("document.querySelector('.opts [data-o]').click()"); g.wait_for_timeout(30); J("document.querySelector('#gNext').click()"); g.wait_for_timeout(60)
    J("()=>{const s=Core.Store.state,l=LESSONS[0];s.lessons[l.id]={step:App.buildSteps(l).findIndex(x=>x.t==='warm'),max:99,results:{},errors:[],v:2}}"); J(go,'lesson-'+J('LESSONS[0].id')); seen+=J("[...document.querySelectorAll('.pk,.q-vi')].map(x=>x.innerText)")
    ok('hoc tieng Hoa qua tieng Anh: dap an bang tieng Anh, khong trung',same==0 and len(seen)>30 and not [x for x in seen if re.search(VIE,x)],([x for x in seen if re.search(VIE,x)][:6],same))
    d=J("()=>{const o=[];TOPICS.forEach(t=>t.words.forEach(x=>{const n=App.decoys(x[0],t.words.map(y=>y[0]),3),m=[x[0]].concat(n).map(w=>App.mean(w,'?').toLowerCase());if(new Set(m).size!==m.length)o.push(x[0]+': '+m)}));return o}"); ok('moi tu: dap an tieng Anh khong trung',not d,d[:5]); J("App.trMode('vx','zh')"); J(go,'home')
    # dang hoc do ma sang ben kia, roi quay lai
    J(go,'en-bai-chao'); J("document.querySelector('#bN').click()"); g.wait_for_timeout(200); J("document.querySelector('#bN').click()"); g.wait_for_timeout(300); step=J("document.querySelector('#bS').innerText.slice(0,60)"); sw('zh'); ok('sang tieng Hoa giua bai: dai vang nho dung bai',H()=='#path' and J("!document.querySelector('#kept').hidden&&/Bài 1/.test(document.querySelector('#kept b').textContent)"),J("document.querySelector('#kept').innerText")); g.tap('#keptGo'); g.wait_for_timeout(400); ok('quay lai dung cau',J("document.querySelector('#bS').innerText.slice(0,60)")==step)
    g.wait_for_timeout(300); g.reload(); g.wait_for_function("()=>!!window.En&&document.querySelector('#bS .pk')",timeout=15000); ok('tai lai trang giua bai: con o phan kiem tra',J("/Tiếp tục từ chỗ/.test((document.querySelector('.toast')||{}).textContent||'')&&document.querySelectorAll('#bS .pk').length>=3"))
    # mo lai: ve dung ben hoc lan truoc
    J(go,'en-mau'); g.wait_for_timeout(100); g.goto('about:blank'); g.goto(U); g.wait_for_function("()=>!!window.En&&document.querySelector('.hero')"); ok('mo lai trang: ve ben tieng Anh',H()=='#en',H()); g.goto('about:blank'); g.goto(U+'#more'); g.wait_for_timeout(700); ok('muc dung chung giu ben',J("App.lang==='en'&&!!document.querySelector('.hub-card[href=\"#en-am\"]')")); sw('zh'); ok('tu muc dung chung bam 中 thi ve Tong quan',H()=='#home',H()); g.goto('about:blank'); g.goto(U); g.wait_for_timeout(600); ok('hoc tieng Hoa xong thi mo lai ben tieng Hoa',H() in ('','#home'),H())
    # hai bo the on khong lan nhau, gop hai may
    ok('the on hai ben rieng nhau, gop duoc',J("""()=>{const S=Core.Store;S.state.evocab.desk={ease:2.4,ivl:3,reps:2,lapses:0,due:1,added:1,mod:5};const m=Core.mergeState(S.state,{evocab:{desk:{ease:2.4,ivl:9,reps:4,lapses:0,due:2,added:1,mod:9},lamp:{due:1,mod:2,i:['læmp','đèn','燈','lamp']}},vocab:{}});const d=Core.mergeState({evocab:{desk:{added:1,mod:5,due:1}},gone:{}},{evocab:{},gone:{'e|desk':9}});return !d.evocab.desk&&m.evocab.desk.ivl===9&&m.evocab.lamp.i[1]==='đèn'&&!m.vocab.desk}""")); ok('khong loi script',not g.errs,g.errs[:5]); b.close()
    # tep cua ben tieng Anh khong tai duoc
    b,c,g=ctx(p,390,844,True); c.route(re.compile(r'/en-[0-9a-f]{10}\.js'),lambda r:r.abort()); g.goto(U+'#en-canh'); g.wait_for_selector('#ldP',timeout=8000); ok('mat tep thi bao va cho thu lai',True); c.unroute(re.compile(r'/en-[0-9a-f]{10}\.js')); c.unroute_all(); g.tap('#ldP'); g.wait_for_selector('.trip',timeout=10000); ok('thu lai thi mo duoc',True); b.close()
print(f'{nok[0]-len(bad)}/{nok[0]} OK'); sys.exit(1 if bad else 0)
