"""Hoc tron moi noi dung nhu nguoi dung: walk.py lesson k n | exam | skill | topic"""
from lib import *
import sys, time
u=serve(); what=sys.argv[1]; bad=[]
JS_LESSON='''async ([a,b])=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],w=ms=>new Promise(r=>setTimeout(r,ms)),out=[];let n=0;
const chk=l=>{const t=$('#view').innerText,m=t.match(/.{0,20}(undefined|NaN|\\[object).{0,20}/);if(m)out.push(l.id+' chu hong '+m[0]);if(document.documentElement.scrollWidth>innerWidth+1)out.push(l.id+' tran ngang buoc '+$('.step-label').innerText)};
for(const l of LESSONS.slice(a,b)){location.hash='lesson-'+l.id;await w(70);const steps=App.buildSteps(l);
 for(let i=0;i<steps.length;i++){const s=steps[i];const lab=$('.step-label');if(!lab||!lab.innerText.startsWith('Bước '+(i+1)+'/')){out.push(l.id+' ket o buoc '+(i+1)+' '+(lab&&lab.innerText));break}chk(l);
  if(s.t==='breakdown')while($('[data-more]'))$('[data-more]').click();
  if(s.t==='hook'){let k=0;while($('#hkN')&&k++<12)$('#hkN').click();const h=HOOKS[l.id],f=v=>$$('.hook-q .pk').find(b=>b.textContent===v);if(!f(h.q[1]))out.push(l.id+' chuyen mo dau thieu cau hoi');else{f(h.q[2]).click();f(h.q[1]).click();if(!$('.hook-q .pk.yes'))out.push(l.id+' chuyen mo dau khong nhan dap an')}}
  if(s.t==='warm'){let k=0;while($$('.pk').length&&k++<9){$$('.pk')[0].click();if($$('.pk.yes').length!==1)out.push(l.id+' kiem nhanh khong chi dap an');$('#bN').click()}if(!$('.finish'))out.push(l.id+' kiem nhanh khong ket thuc')}
  if(s.t==='order'){const ex=l.order[s.k],parts=Grader.parseParts(ex.p);const go=list=>list.forEach(p=>{const t=$$('.bank .tile').find(x=>x.querySelector('span').textContent===p.t);if(!t)out.push(l.id+':o'+s.k+' thieu manh '+p.t);else t.click()});
   if(n%3===0&&parts.length>2){go(parts.slice().reverse());$('[data-act=check]').click();if($('.fb.ok')&&parts.slice().reverse().map(p=>p.t).join('')!==parts.map(p=>p.t).join(''))out.push(l.id+':o'+s.k+' NHAN CAU DAO NGUOC '+parts.slice().reverse().map(p=>p.t).join(''));else if($('[data-act=retry]'))$('[data-act=retry]').click()}
   if(!$('.fb.ok')){go(parts);$('[data-act=check]').click()}if(!$('.fb.ok'))out.push(l.id+':o'+s.k+' dap an dung bi cham sai: '+parts.map(p=>p.t).join(''))}
  if(s.t==='type'){const ex=l.type[s.k];const inp=$('.ex-box .zh-input');if(n%3===0){inp.value='我';$('[data-act=check]').click();if($('.fb.ok'))out.push(l.id+':t'+s.k+' nhan cau sai');}
   inp.value=ex.a[0];$('[data-act=check]').click();if(!$('.feedback .fb.ok'))out.push(l.id+':t'+s.k+' dap an dung bi cham sai: '+ex.a[0]);
   for(const al of ex.a.slice(1).concat((ex.alts||[]).map(x=>x.a))){const r=Grader.gradeTyping(ex,al,[]);if(!r.ok)out.push(l.id+':t'+s.k+' cach viet khac bi cham sai: '+al)}}
  if(s.t==='create'){$('#createIn').value=l.create.models[0];$('.step [data-act=check]').click();if($('.feedback .fb.bad'))out.push(l.id+' cau mau bi bao loi: '+l.create.models[0]+' => '+$('.feedback .issues').innerText.slice(0,120))}
  n++;const nx=$('[data-nav=next]');if(i<steps.length-1){if(nx.disabled){out.push(l.id+' nut Tiep tuc bi khoa o buoc '+(i+1)+' '+s.t);break}nx.click();await w(1)}}
 if(!Core.Store.state.lessons[l.id].done)out.push(l.id+' khong ghi nhan hoan thanh');}
return [n,out]}'''
JS_EXAM='''async()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],w=ms=>new Promise(r=>setTimeout(r,ms)),out=[];let n=0;
for(const e of EXAMS)for(const mode of ['practice','exam']){location.hash='home';await w(60);location.hash='exam-'+e.id;await w(70);$('[data-start='+mode+']').click();const N=$$('.qnav button').length;const q=[];e.parts.forEach(p=>p.items.forEach(it=>{if(it.qs)it.qs.forEach(x=>q.push(x.a));else if(it.blanks)it.blanks.forEach(x=>q.push(x.a));else q.push(it.a)}));
 for(let i=0;i<N;i++){n++;const o=$$('.xopt');if(!o[q[i]]){out.push(e.id+' cau '+(i+1)+' khong co dap an '+q[i]);break}o[q[i]].click();if(mode==='practice'&&!$('.fb.ok'))out.push(e.id+' cau '+(i+1)+' dap an dung bao sai');if(document.documentElement.scrollWidth>innerWidth+1)out.push(e.id+' tran ngang cau '+(i+1));$('[data-step="1"]').click()}
 $('#subYes').click();const s=$('.stat b').innerText;if(s!==N+'/'+N)out.push(e.id+' '+mode+' diem '+s+' / '+N);if(/undefined|NaN/.test($('#view').innerText))out.push(e.id+' chu hong ket qua')}
return [n,out]}'''
JS_SKILL='''async()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],w=ms=>new Promise(r=>setTimeout(r,ms)),out=[];let n=0;
for(const [k,L] of [['listen',LISTENING],['read',READING]])for(const it of L){location.hash=k+'-'+it.id;for(let j=0;j<50;j++){await w(20);const z=$('#quiz-'+it.id+' [data-q="0"]');if(z)break}it.questions.forEach((q,i)=>{const f=$('[data-q="'+i+'"]');const o=[...f.querySelectorAll('.opt')].find(x=>x.innerText.trim()===q.o[q.a].trim());n++;if(!o)return out.push(it.id+' cau '+i+' thieu lua chon');o.querySelector('input').click();if(!f.querySelector('.ok-t'))out.push(it.id+' cau '+i+' dap an dung bao sai');if(new Set(q.o).size!==q.o.length)out.push(it.id+' cau '+i+' lua chon trung')});const S=Core.Store.state[k==='listen'?'listening':'reading'][it.id];if(!S||S.score!==S.total)out.push(it.id+' khong luu diem');if(k==='read')$$('[data-tr]').forEach((b,i)=>{b.click();if(!$('[data-vi="'+i+'"]').innerText.trim())out.push(it.id+' thieu ban dich doan '+i)});else it.lines.forEach((l,i)=>{if(!l[2])out.push(it.id+' thieu ban dich cau '+i)});if(document.documentElement.scrollWidth>innerWidth+1)out.push(it.id+' tran ngang')}
for(const x of WRITING){location.hash='write-'+x.id;await w(70);$('#wIn').value=x.model;$('#wIn').dispatchEvent(new Event('input',{bubbles:true}));$('#wCheck').click();n++;if($('#wFb .fb.bad'))out.push(x.id+' bai mau bi bao loi: '+$('#wFb .issues').innerText.slice(0,160));const miss=$$('#reqs li:not(.ok)').map(y=>y.innerText);if(miss.length)out.push(x.id+' bai mau thieu yeu cau: '+miss.join('; '))}
for(const g of GRAMMAR){location.hash='grammar-'+g.id;await w(50);n++;if(!$('.s-card'))out.push('grammar '+g.id);if(document.documentElement.scrollWidth>innerWidth+1)out.push(g.id+' tran ngang')}
for(const t of PRO_TOPICS){location.hash='pro-'+t.id;await w(60);n++;if(document.documentElement.scrollWidth>innerWidth+1)out.push('pro '+t.id+' tran ngang')}
return [n,out]}'''
JS_TOPIC='''async()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],w=ms=>new Promise(r=>setTimeout(r,ms)),out=[];let n=0;
for(const t of TOPICS){location.hash='topic-'+t.id;await w(70);const b=$$('#view button').map(x=>x.innerText+'|'+x.id+'|'+JSON.stringify(x.dataset));if(!n)out.push('NUT '+b.slice(0,8).join(' ; '));n++;if(document.documentElement.scrollWidth>innerWidth+1)out.push(t.id+' tran ngang');if($$('#view img').some(i=>i.complete&&!i.naturalWidth))out.push(t.id+' hinh hong');t.words.forEach(x=>{if(!x[1]||!x[2]||!x[4]||!x[5])out.push(t.id+' thieu du lieu '+x[0]);if(x[4]&&!x[4].includes(x[0]))out.push(t.id+' vi du khong co tu '+x[0]+' : '+x[4])})}
return [n,out]}'''
with sync_playwright() as p:
    b,c,g=ctx(p); g.set_default_timeout(80000); g.goto(u+'#home'); g.wait_for_selector('#view h1'); t0=time.time()
    if what=='lesson': k,n=int(sys.argv[2]),int(sys.argv[3]); L=g.evaluate('LESSONS.length'); r=g.evaluate(JS_LESSON,[L*k//n,L*(k+1)//n])
    else: r=g.evaluate({'exam':JS_EXAM,'skill':JS_SKILL,'topic':JS_TOPIC}[what])
    print('==',sys.argv[1:],r[0],'buoc/cau,',len(r[1]),'loi,',round(time.time()-t0,1),'s'); [print('  *',x) for x in r[1][:40]]; print('  loi trang',g.errs[:5]); b.close()
