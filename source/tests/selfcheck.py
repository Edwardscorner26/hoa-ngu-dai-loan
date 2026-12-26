"""Vong tu danh gia, viec tiep theo, che do tap trung, dap an nhieu: selfcheck.py"""
from lib import *
R=[]
def ck(n,ok,info=''): R.append(bool(ok)); print('OK ' if ok else 'LOI',n,'' if ok else str(info)[:300])
u=serve()
with sync_playwright() as p:
    b,c,g=ctx(p,390,844); g.set_default_timeout(6000); g.goto(u+'#home'); g.wait_for_selector('#view h1'); J=g.evaluate
    def go(r): J("r=>{location.hash='x';setTimeout(()=>{location.hash=r},0)}",r); g.wait_for_timeout(110)
    vi=lambda: J("document.querySelector('#view').innerText")
    LS="(n,o)=>{const l=LESSONS[n],S=Core.Store.state;S.lessons[l.id]=Object.assign({step:0,max:99,done:true,results:{},errors:[],v:2},o);l.structures.forEach(s=>S.structures[s]={mastery:60,attempts:5,correct:3,introduced:1});l.vocab.forEach(v=>Core.SRS.card(v[0]));Core.Store.save()}"
    ck('nguoi moi: chua hien the tu danh gia','Tự đánh giá' not in vi())
    J('(%s)(0)'%LS); go('home'); ck('xong mot bai: moi tu danh gia','Bạn làm được gì bằng tiếng Hoa rồi?' in vi())
    # cham 8 viec
    def rate(A,stop=9):
        for i,v in enumerate(A[:stop]): g.wait_for_selector('.can'); J("v=>document.querySelector(`.f3 [data-v=\"${v}\"]`).click()",v); g.wait_for_timeout(260)
    go('self'); ck('cap mac dinh A1',J("document.querySelector('#sfL').textContent")=='A1'); g.tap('#sfG'); ck('dang cham: an thanh duoi',J("getComputedStyle(document.querySelector('.tabs')).display")=='none')
    rate([0,1,2],3); href=J("document.querySelector('.can-n a').getAttribute('href')"); g.tap('.can-n a'); g.wait_for_timeout(120); ck('thu ngay: mo dung bai',J('location.hash')==href,href)
    go('self'); ck('quay lai: dung ngay viec dang cham (viec thu 4)',g.locator('.can').count()==1 and 'đường, đá' in vi(),vi()[:200]); g.tap('#sfB'); g.wait_for_selector('#sfC'); ck('thoat ra: van cham tiep duoc, con 5 viec','còn 5 việc' in vi(),vi()[:200]); g.tap('#sfC'); rate([2,1,0,2,2])
    r=J("Core.Store.state.self.slice(-1)[0]"); ck('luu du 8 cau',r['a']==[0,1,2,2,1,0,2,2] and r['lv']=='A1',r); ks=J("i=>App.CAN.A1[i][0]",r['todo'][0]); ck('ba viec nen luyen: chua lam duoc xep truoc, moi ky nang mot viec truoc',r['todo'][:2]==[0,5] and len(r['todo'])==3,r['todo'])
    ck('trang ket qua: diem va bon ky nang','Cấp A1: 10/16' in vi() and J("document.querySelectorAll('.self-r').length")==4,vi()[:200]); ck('xong thi hien lai thanh duoi',J("getComputedStyle(document.querySelector('.tabs')).display")!='none')
    go('home'); ck('trang chu: 0/3 viec','Bạn muốn làm được 0/3' in vi().replace('\n',' '))
    J("()=>{const S=Core.Store.state,t=Date.now()+5;S.listening['l-a1-b']={score:3,total:3,t};Core.Store.save()}"); go('home'); ck('luyen xong mot viec: 1/3','Bạn muốn làm được 1/3' in vi().replace('\n',' '))
    J("()=>{const S=Core.Store.state,t=Date.now()+5;S.reading['r-a1-c']={score:3,total:3,t};S.listening['l-a1-c']={score:3,total:3,t};S.reading['r-a1-b']={score:3,total:3,t};Core.Store.save()}"); go('home'); ck('luyen du: moi cham lai','Chấm lại' in vi())
    J("()=>{const x=Core.Store.state.self[0];x.t-=8*864e5;Core.Store.save()}"); go('home'); ck('sau bay ngay: nhac cham lai','Đã một tuần rồi' in vi())
    go('self'); g.tap('#sfG'); rate([2,2,2,2,2,2,2,2]); ck('cham lai: so voi lan truoc, moi len A2','Hơn lần trước 6 điểm' in vi() and 'Tự chấm cấp A2' in vi(),vi()[:400])
    # kho, vua, de
    J("()=>{const l=LESSONS[1],S=Core.Store.state;S.lessons[l.id]={step:99,max:99,done:false,results:{},errors:[],v:2};l.structures.forEach(s=>S.structures[s]={mastery:80,attempts:5,correct:3,introduced:1});l.vocab.forEach(v=>{const k=Core.SRS.card(v[0]);k.due=Date.now()+9*864e5});S.lessons[l.id].step=App.buildSteps(l).length-1;Core.Store.save()}")
    go('lesson-'+J('LESSONS[1].id')); g.wait_for_selector('#how'); g.wait_for_timeout(300); ck('cuoi bai: hien lai thanh duoi',J("getComputedStyle(document.querySelector('.tabs')).display")!='none'); g.tap('[data-how="1"]'); x=J("()=>{const l=LESSONS[1],S=Core.Store.state;return [S.lessons[l.id].r,Math.max(...l.structures.map(s=>S.structures[s].mastery)),Math.max(...l.vocab.map(v=>S.vocab[v[0]].due-Date.now()))/864e5]}"); ck('bai kho: goi y nhieu hon, mai on lai',x[0]==1 and x[1]<=45 and x[2]<=1.01,x)
    J("()=>{const l=LESSONS[2],S=Core.Store.state;S.lessons[l.id]={step:App.buildSteps(l).length-1,max:99,done:false,results:{},errors:[],v:2};l.structures.forEach(s=>S.structures[s]={mastery:50,attempts:5,correct:3,introduced:1});l.vocab.forEach(v=>{delete S.vocab[v[0]];Core.SRS.card(v[0])});Core.Store.save()}")
    go('lesson-'+J('LESSONS[2].id')); g.wait_for_selector('#how'); g.wait_for_timeout(300); g.tap('[data-how="3"]'); g.tap('[data-how="3"]'); x=J("()=>{const l=LESSONS[2],S=Core.Store.state;return [Math.min(...l.structures.map(s=>S.structures[s].mastery)),Math.max(...l.structures.map(s=>S.structures[s].mastery)),Math.min(...l.vocab.map(v=>S.vocab[v[0]].ivl))]}"); ck('bai de: bot goi y mot lan, tu gian ra',x==[60,60,3],x)
    J("()=>{const S=Core.Store.state;[0,1].forEach(i=>{S.lessons[LESSONS[i].id].r=3;S.lessons[LESSONS[i].id].rt=1})}"); g.tap('[data-how="3"]'); ck('ba bai lien deu de: moi kiem tra trinh do','nhảy lên bài vừa sức' in J("document.querySelector('.how-r').innerText"))
    # gop hai may
    x=J("()=>{const a=JSON.parse(JSON.stringify(Core.Store.state)),b=JSON.parse(JSON.stringify(a));a.self=[{t:1,lv:'A1',a:[],todo:[]},{t:3,lv:'A1',a:[],todo:[]}];b.self=[{t:2,lv:'A1',a:[],todo:[]},{t:3,lv:'A1',a:[],todo:[]}];a.lessons={x:{max:1,r:1,rt:5}};b.lessons={x:{max:1,r:3,rt:9}};const m=Core.mergeState(a,b);return [m.self.map(z=>z.t),m.lessons.x.r]}"); ck('gop hai may: du cac lan tu cham, cam nhan moi nhat',x==[[1,2,3],3],x)
    # viec tiep theo
    N="(st)=>{const S=Core.Store.state;Object.assign(S,{lessons:{},play:{},last:null,vocab:{},structures:{}},st);const r=App.resume();return (r.now||{}).route||(r.next||{}).href}"
    ck('nguoi moi: nhap mon truoc',J(N,{})=='basic-tone'); ck('xong mot muc nhap mon: sang muc ke',J(N,{'last':{'route':'basic-tone','title':'x','t':1},'play':{'basic:tone':{'best':3,'n':1,'t':1}}})=='basic-easy'); ck('xong mot chang: di chang ke',J(N,{'last':{'route':'trip-taipei','title':'x','t':1},'play':{'trip:taipei':{'best':3,'n':1,'t':1}}})=='trip-tamsui'); ck('bai do: hoc tiep bai do',J(N,{'last':{'route':'lesson-a1-2','title':'x','t':1},'lessons':{'a1-2':{'max':3,'step':3,'v':2}}})=='lesson-a1-2'); ck('xong bai: sang bai ke',J(N,{'last':{'route':'lesson-a1-1','title':'x','t':1},'lessons':{'a1-1':{'max':99,'done':True,'v':2}}})=='lesson-a1-2')
    ck('kiem tra ra B1: vao thang bai B1',J(N,{'play':{'check':{'best':3,'n':1,'t':1,'x':'B1'}}})=='lesson-b1-1'); go('path'); ck('lo trinh: gap cap A1, A2',J("[...document.querySelectorAll('details.level')].map(x=>x.className).join()").count('l-A')==2)
    J(N,{'lessons':{'a1-1':{'max':99,'done':True,'v':2},'a1-7':{'max':4,'step':4,'v':2}}}); go('path'); g.tap('#toHere'); g.wait_for_timeout(700); ck('nut toi ga: cuon toi dung the',J("()=>{const r=document.querySelector('.lesson-card.here').getBoundingClientRect();return r.top>40&&r.bottom<innerHeight-40}"))
    # bai hoc cu: khong bo qua chuyen mo dau
    J("()=>{Core.Store.state.lessons['a1-5']={step:0,max:20,done:true,results:{},errors:[]};Core.Store.state.lessons['a1-6']={step:4,max:4,results:{},errors:[]}}"); go('lesson-a1-5'); ck('bai cu da xong: mo tu phan nghe chuyen','Nghe chuyện' in J("document.querySelector('.step-label').innerText")); ck('dang hoc: an thanh duoi',J("getComputedStyle(document.querySelector('.tabs')).display")=='none')
    n=J("LESSONS.find(l=>l.id==='a1-6').structures.length"); go('lesson-a1-6'); ck('bai cu dang do: giu dung cho',J("Core.Store.state.lessons['a1-6'].step")==(5 if 4<=3*n else 6)); go('home'); ck('ra khoi bai: hien lai thanh duoi',J("getComputedStyle(document.querySelector('.tabs')).display")!='none')
    # dap an nhieu khong nhap nhang
    x=J("()=>{const bad=[];TOPICS.forEach(t=>{const l=t.words.map(x=>x[0]);l.forEach(w=>{for(let k=0;k<6;k++){const d=App.decoys(w,l,3);if(d.length!==3||d.includes(w)||d.some(x=>App.clash(x,w))||new Set(d).size!==3)bad.push(w+':'+d)}})});return bad}"); ck('tro choi: dap an nhieu khong trung hinh, trung nghia',not x,x[:4])
    x=J("()=>{const bad=[],F=new Set(TOPICS.find(t=>t.id==='feelings').words.map(w=>w[0]));for(let n=20000;n<20400;n++){const p=App.puzzleOf(n);if(F.has(p.w1[0])||p.n1.concat(p.w1).some(w=>F.has(w[0])))bad.push(n+' hinh cam xuc '+p.w1[0]);[[p.w1,p.n1],[p.w2,p.n2]].forEach(([w,l])=>{if(l.length!==3||l.some(x=>App.clash(x[0],w[0])))bad.push(n+' '+w[0]+':'+l.map(x=>x[0]))})}return bad}"); ck('do vui 400 ngay: khong co hai dap an cung dung',not x,x[:4])
    ck('khong loi trang',not g.errs,g.errs); print('TONG',sum(R),'/',len(R)); b.close()
