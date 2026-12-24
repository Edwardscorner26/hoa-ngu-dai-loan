"""Hai may (hai trinh duyet rieng) gop tien do qua lai"""
from lib import *
u=serve(); R=[]
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
with sync_playwright() as p:
    b,c,a=ctx(p); c2=b.new_context(viewport={'width':1280,'height':800},service_workers='block'); m=c2.new_page(); m.errs=[]; m.on('pageerror',lambda e:m.errs.append(str(e)))
    for g in(a,m): g.goto(u+'#home'); g.wait_for_selector('#view h1')
    exp=lambda g:g.evaluate('Core.Store.exportJSON()'); imp=lambda g,t:g.evaluate('t=>Core.Store.importJSON(t)',t); st=lambda g,e:g.evaluate('Core.Store.state.'+e)
    def sync(): imp(m,exp(a)); imp(a,exp(m))
    ex=a.evaluate('EXAMS[0].id')
    a.evaluate("x=>{const S=Core.Store.state;S.exams={[x]:{best:7,attempts:[{t:1000,score:7,total:10,mode:'exam'}]}};S.plan={target:'B',examDate:'',minutes:30,days:[1],time:'20:00',tz:'Asia/Taipei',savedAt:5};S.daily={'2026-12-24':{lesson:1}};App.addToNotebook('電壓');App.addToNotebook('電流');Core.Store.save()}",ex)
    m.evaluate("x=>{const S=Core.Store.state;S.exams={[x]:{best:9,attempts:[{t:2000,score:9,total:10,mode:'exam'}]}};S.plan={target:'A',examDate:'',minutes:15,days:[2],time:'21:00',tz:'Asia/Taipei',savedAt:9};S.daily={'2026-12-24':{review:2}};Core.Store.save()}",ex)
    sync()
    for g,n in((a,'dien thoai'),(m,'may lab')):
        e=st(g,"exams['%s']"%ex); ck(n+': ket qua de thi gop du',e['best']==9 and [x['t'] for x in e['attempts']]==[1000,2000],e['best']); ck(n+': ke hoach moi nhat',st(g,'plan.target')=='A'); ck(n+': viec trong ngay gop',set(st(g,"daily['2026-12-24']"))>={'lesson','review'}); ck(n+': so tay co du',sorted(x['w'] for x in st(g,'notebooks[0].words'))==sorted(['電壓','電流']))
    # xoa tu tren may lab qua giao dien
    m.evaluate("location.hash='#notes'"); m.wait_for_selector('[data-rm]'); m.click('[data-rm="電壓"]'); old=exp(a); imp(m,old); ck('xoa tu xong dong bo: tu khong quay lai',[x['w'] for x in st(m,'notebooks[0].words')]==['電流'])
    sync(); ck('dien thoai cung bo tu do',[x['w'] for x in st(a,'notebooks[0].words')]==['電流']); a.wait_for_timeout(5); a.evaluate("App.addToNotebook('電壓')"); sync(); ck('them lai tu da xoa thi con',len(st(m,'notebooks[0].words'))==2)
    m.evaluate("location.hash='#home'"); m.wait_for_timeout(100); m.evaluate("location.hash='#notes'"); m.click('#nbNew'); m.fill('#nbName','Linh kiện'); m.keyboard.press('Enter'); m.wait_for_timeout(100); sync(); ck('so moi sang may kia',len(st(a,'notebooks'))==2)
    m.click('.chip-btn:has-text("Linh kiện")'); m.click('#nbRen'); m.fill('#nbName','IC'); m.keyboard.press('Enter'); m.wait_for_timeout(80); sync(); ck('doi ten so sang may kia',st(a,'notebooks[1].name')=='IC',st(a,'notebooks[1].name'))
    m.click('.chip-btn:has-text("IC")'); m.click('#nbDel'); m.click('#nbDelY'); old=exp(a); imp(m,old); ck('xoa so roi dong bo: khong quay lai',len(st(m,'notebooks'))==1); sync(); ck('may kia cung xoa',len(st(a,'notebooks'))==1)
    m.evaluate("App.topSearch?App.topSearch('dien'):0"); m.wait_for_timeout(300); m.evaluate("Core.Store.state.history=[{q:'電',t:1}];Core.Store.save()"); sync(); m.evaluate("Core.Store.forget('h');Core.Store.state.history=[];Core.Store.save()"); imp(m,exp(a)); ck('xoa lich su tra: khong quay lai',len(st(m,'history'))==0,st(m,'history'))
    # ban sao luu cu, chua co cac truong moi
    r=a.evaluate("(()=>{const s=JSON.parse(Core.Store.exportJSON());['gone','exams','plan','daily','hanzi','xp','history','wordInfo','notebooks'].forEach(k=>delete s[k]);try{Core.Store.importJSON(JSON.stringify(s));return 'ok'}catch(e){return String(e)}})()"); ck('nhap ban sao luu cu',r=='ok' and st(a,"exams['%s'].best"%ex)==9 and len(st(a,'notebooks[0].words'))==2,r)
    r=a.evaluate("(()=>{const o=[];for(const t of ['','{','[]','{\"v\":2}','null','123']){try{Core.Store.importJSON(t);o.push('nhan '+t)}catch(e){}}return o})()"); ck('tep hong bi tu choi',r==[],r)
    r=a.evaluate("(()=>{const s=JSON.parse(Core.Store.exportJSON());s.vocab={'新':{ease:2.4,ivl:1,reps:1,lapses:0,due:1,added:1,mod:1}};Core.Store.importJSON(JSON.stringify(s),'replace');return Object.keys(Core.Store.state.vocab).join()+'|'+Object.keys(JSON.parse(localStorage.getItem('tocfl-tw-state-v1')).vocab).join()})()"); ck('khoi phuc kieu thay the',r=='新|新',r)
    # du lieu hong trong trinh duyet
    a.evaluate("localStorage.setItem('tocfl-tw-state-v1','{hong')"); a.reload(); a.wait_for_selector('#view h1'); ck('du lieu hong: trang van mo, giu ban hong',a.evaluate("localStorage.getItem('tocfl-tw-state-v1-hong')")=='{hong')
    # toc do luu voi du lieu lon
    t=a.evaluate("(()=>{const S=Core.Store.state;Core.LEX_LIST.forEach(e=>Core.SRS.card(e.w));for(let i=0;i<390;i++)S.errors.push({id:'e'+i,t:i,count:1,box:0,due:0,resolved:false,ref:'x'+i,user:'我是學生'.repeat(5),correct:'我是學生',cats:['order'],msgs:['Sai trật tự từ trong câu này']});const n=20,t0=performance.now();for(let i=0;i<n;i++)Core.Store.save();return [((performance.now()-t0)/n).toFixed(2),(localStorage.getItem('tocfl-tw-state-v1').length/1024).toFixed(0)]})()"); ck('moi lan luu < 12 ms',float(t[0])<12,t)
    ck('khong loi trang',not a.errs and not m.errs,(a.errs,m.errs)); print('TONG',sum(R),'/',len(R)); b.close()
