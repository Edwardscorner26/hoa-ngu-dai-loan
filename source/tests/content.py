"""Kiem noi dung: cau truc, bai hoc, truyen, nhap mon, chuyen Dai Loan. Dap an phai qua duoc bo cham, tu nao cung phai co trong tu dien khoa hoc.
   content.py          kiem loi
   content.py doc X    in chu + pinyin + nghia de doc soat (X: trips, hooks, lessons, gram, skills)"""
from lib import *
import sys
JS='''()=>{const o=[],G=new Map(GRAMMAR.map(g=>[g.id,g])),R=window.ROLES,ids=new Set();
GRAMMAR.forEach(g=>{if(ids.has(g.id))o.push('trung cau truc '+g.id);ids.add(g.id);['name','zh','purpose','when','formulas','breakdown','examples','compareVi','pitfalls','taiwan','roleRules','keywords','check','memo'].forEach(k=>{if(!g[k]||g[k].length===0)o.push(g.id+' thieu '+k)});g.formulas.forEach(f=>f.parts.forEach(p=>{if(!R[p[0]])o.push(g.id+' vai la '+p[0])}));g.breakdown.parts.forEach(p=>{if(!R[p[1]])o.push(g.id+' vai la '+p[1])});g.check.forEach(c=>new RegExp(c.re))});
const L=new Set();LESSONS.forEach(l=>{if(L.has(l.id))o.push('trung bai '+l.id);L.add(l.id);l.structures.forEach(s=>{if(!G.has(s))o.push(l.id+' cau truc la '+s)});if(!HOOKS[l.id])o.push(l.id+' thieu chuyen mo dau');
 l.order.forEach((x,i)=>{const P=x.p.split(' ').map(t=>t.split('/'));P.forEach(p=>{if(!R[p[1]])o.push(l.id+':o'+i+' vai la '+p[1])});if(!Grader.gradeOrder(x,P.map(p=>p[0])).ok)o.push(l.id+':o'+i+' dap an khong qua');(x.alts||[]).forEach(a=>{const s=a.p.split(' ');if(s.slice().sort().join()!==P.map(p=>p[0]).sort().join())o.push(l.id+':o'+i+' cach khac lech manh: '+a.p);if(!Grader.gradeOrder(x,s).ok)o.push('cach khac khong qua')})});
 l.type.forEach((x,i)=>{x.a.concat((x.alts||[]).map(a=>a.a)).forEach(a=>{if(!Grader.gradeTyping(x,a,[]).ok)o.push(l.id+':t'+i+' '+a);Grader.check(a).filter(z=>z.cat!=='note').forEach(z=>o.push(l.id+':t'+i+' bi bao loi: '+a+' '+z.msg))})});
 l.create.models.forEach(m=>{const r=Grader.checkFree(m,l.structures,[]);const bad=r.issues.filter(z=>z.cat!=='note');if(bad.length)o.push(l.id+' mau bi bao loi: '+m+' '+bad.map(z=>z.msg).join('; '));if(!r.passed.length)o.push(l.id+' mau khong dat cau truc: '+m+' '+r.miss.map(z=>z.msg).join())});
 const h=HOOKS[l.id];if(h){if(!App.NPC[h.npc])o.push(l.id+' npc la');if(!App.scene(h.scene))o.push(l.id+' canh la');if(new Set(h.q.slice(1)).size!==3)o.push(l.id+' cau hoi trung')}});
GRAMMAR.forEach(g=>g.examples.concat([g.breakdown]).forEach(e=>Grader.check(e.zh).filter(z=>z.cat!=='note').forEach(z=>o.push(g.id+' vi du bi bao loi: '+e.zh+' '+z.msg))));
TRIPS.forEach(t=>{if(!App.NPC[t.npc]||!App.scene(t.scene))o.push(t.id+' thieu canh/nguoi');t.s.forEach((x,i)=>{if(x[0]==='h'&&(x.length!==7||new Set(x.slice(3,6)).size!==3))o.push(t.id+' h'+i);if(x[0]==='q'&&!x.slice(2).some(p=>p[0]))o.push(t.id+' q'+i+' khong co cau dung');if(x[0]==='p')x.slice(2,5).forEach(w=>{if(!App.pic(w))o.push(t.id+' thieu hinh '+w)});if(x[0]==='o'&&x[4]&&x[4].split(' ').sort().join()!==x[2].split(' ').sort().join())o.push(t.id+' o'+i)});
 t.s.forEach(x=>{const Z=x[0]==='q'?x.slice(2).flatMap(p=>[p[1],p[3]]):'nbh'.includes(x[0])?[x[1]]:[];Z.forEach(z=>Grader.check(z).filter(y=>y.cat!=='note').forEach(y=>o.push(t.id+': '+z+' '+y.msg)))})});
FACTS.forEach(f=>{if(f.pic!=='bear'&&!App.picHTML(f.pic))o.push('chuyen thieu hinh '+f.w[0])});CHECK.forEach(c=>c.q.forEach(q=>{if(new Set(q.slice(1)).size!==3)o.push('kiem tra trung '+q[0])}));
const un={},add=t=>Core.segment(t).forEach(x=>{if(x.han&&!x.known)(un[x.w]=un[x.w]||[]).push(t.slice(0,24))}),J=x=>(JSON.stringify(x).match(/[㐀-鿿]+/g)||[]).forEach(add);
TRIPS.forEach(t=>J([t.s,t.words,t.say]));J(BASICS.map(b=>b.s.filter(x=>x.k!=='grid').map(x=>x.ex||x.list)));J(CHECK.map(c=>c.q.map(q=>q[0])));J(FACTS.map(f=>f.w[0]));Object.values(HOOKS).forEach(h=>J(h.l));LESSONS.forEach(l=>{J(l.order.map(x=>[x.p,x.extra]));J(l.type.map(x=>[x.a,(x.alts||[]).map(a=>a.a)]));J(l.create.models);J(l.vocab.map(v=>[v[0],v[1]]))});GRAMMAR.forEach(g=>J([g.examples.map(e=>e.zh),g.breakdown.zh]));
Object.keys(un).filter(w=>!'勹厶'.includes(w)).forEach(w=>o.push('thieu tu '+w+' | '+un[w].length+' | '+un[w][0]));
LESSONS.forEach(l=>l.vocab.forEach(v=>{if(!Core.LEX.has(v[0]))o.push('thieu tu chinh '+v[0]+' ('+l.id+')')}));TRIPS.forEach(t=>t.words.forEach(w=>{if(!Core.LEX.has(w))o.push('thieu tu chinh '+w+' ('+t.id+')')}));
const S1=x=>x.lines?x.lines.map(l=>l[1]):x.paras;LISTENING.concat(READING).forEach(x=>{if(!App.picHTML(x.pic))o.push(x.id+' thieu hinh');x.questions.forEach((q,i)=>{if(new Set(q.o).size!==q.o.length||!q.o[q.a]||!q.why)o.push(x.id+' cau hoi '+i)});if(x.vi&&x.vi.length!==x.paras.length)o.push(x.id+' ban dich lech');S1(x).forEach(z=>{Core.segment(z).forEach(y=>{if(y.han&&!y.known)o.push('thieu tu '+y.w+' ('+x.id+') '+z.slice(0,24))});if(!/pe|r-c|l-c/.test(x.id))Core.cut(z).forEach(c=>Grader.check(c).filter(y=>y.cat!=='note').forEach(y=>o.push(x.id+': '+c+' '+y.msg)))})});
Object.entries(App.CAN).forEach(([lv,l])=>{if(l.length!==8)o.push('tu danh gia '+lv+' '+l.length);l.forEach(c=>{const k=c[2].split('-')[0],id=c[2].slice(k.length+1),T={lesson:LESSONS,listen:LISTENING,read:READING,write:WRITING,exam:EXAMS}[k];if(id?!T||!T.some(x=>x.id===id):!App.routes[k])o.push('tu danh gia '+lv+' duong dan sai '+c[2])})});
return [o,LESSONS.length,GRAMMAR.length,TRIPS.length,Core.LEX_LIST.length]}'''
Q={'skills':"LISTENING.concat(READING).flatMap(x=>[['##',x.id+' '+x.title]].concat(x.lines?x.lines.map(l=>[l[1],l[2]]):x.paras.map((p,i)=>[p,x.vi[i]])))",'trips':"TRIPS.flatMap(t=>[['##',t.id]].concat(t.s.flatMap(x=>x[0]==='q'?x.slice(2).flatMap(p=>[[p[1],p[2]],[p[3],p[4]]]):x[0]==='o'?[[x[2].replace(/ /g,''),x[1]]]:'nbh'.includes(x[0])?[[x[1],x[0]==='h'?x[6]:x[2]]]:[])).concat(t.say))",
 'hooks':"LESSONS.flatMap(l=>[['##',l.id]].concat(((HOOKS[l.id]||{}).l||[]).map(h=>[h[1],h[2]])))",
 'lessons':"LESSONS.flatMap(l=>[['##',l.id+' '+l.title]].concat(l.order.flatMap(x=>[[x.p.replace(/\\/[A-Za-z]+/g,'').replace(/ /g,''),x.vi]].concat((x.alts||[]).map(a=>[a.p.replace(/ /g,''),'(khac) '+(a.note||'')])))).concat(l.type.flatMap(x=>x.a.map(a=>[a,x.vi]).concat((x.alts||[]).map(a=>[a.a,'(khac) '+a.note])))).concat(l.create.models.map(m=>[m,''])).concat(l.vocab.filter(v=>v[1]).map(v=>[v[1],v[2]])))",
 'gram':"GRAMMAR.flatMap(g=>[['##',g.id]].concat([[g.breakdown.zh,g.breakdown.vi]]).concat(g.examples.map(e=>[e.zh,e.vi])))"}
with sync_playwright() as p:
    b,c,g=ctx(p,390,844); g.goto(serve()+'#home'); g.wait_for_selector('#view h1')
    if len(sys.argv)>2 and sys.argv[1]=='doc':
        for x in g.evaluate('()=>('+Q[sys.argv[2]]+').map(x=>x[0]==="##"?x:[x[0],Core.pinyinOf(x[0]),x[1]])'): print('\n## '+x[1] if x[0]=='##' else ' | '.join([x[0],x[1],x[2] or '']))
    else:
        r=g.evaluate(JS); print('\n'.join(r[0]) or 'noi dung sach'); print('LOI',len(r[0]),'| bai',r[1],'| cau truc',r[2],'| truyen',r[3],'| tu',r[4],g.errs)
    b.close()
