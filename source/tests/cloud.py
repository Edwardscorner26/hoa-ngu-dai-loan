"""Tai khoan va lop hoc, chay voi Firebase Emulator tren may (khong dung may chu that):
   cloud.py rules   luat Firestore: nguoi nay khong doc, ghi duoc du lieu nguoi kia
   cloud.py sync    hai nguoi, hai may, mat mang, hai may ghi cung luc, xoa tien do
   cloud.py google  cua so dang nhap Google (can mang de tai thu vien cua Google)
   cloud.py ui      dang ky, dang nhap, doi nguoi hoc, dang xuat, xoa tai khoan, lop hoc
Bat truoc: firebase emulators:start --project demo-hoa-ngu --only auth,firestore (auth 9099, firestore 8085, luat: tai-khoan/firestore.rules)"""
from lib import *
import sys, json, random, urllib.request, urllib.error, base64, gzip
AU,DB,PJ='http://127.0.0.1:9099','http://127.0.0.1:8085','demo-hoa-ngu'; R=[]
def ck(n,ok,info=''): R.append(bool(ok)); print('OK ' if ok else 'LOI',n,'' if ok else info)
def http_(m,u,d=None,tok=None):
    q=urllib.request.Request(u,method=m,data=None if d is None else json.dumps(d).encode(),headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+tok} if tok else {})})
    try:
        with urllib.request.urlopen(q,timeout=20) as r: t=r.read(); return r.status,json.loads(t) if t else {}
    except urllib.error.HTTPError as e: return e.code,json.loads(e.read() or b'{}')
mail=lambda: 'hoc%d@example.com'%random.randrange(10**9)
def user(e=None,p='matkhau1'): s,j=http_('POST',AU+'/identitytoolkit.googleapis.com/v1/accounts:signUp?key=x',{'email':e or mail(),'password':p,'returnSecureToken':True}); return j['localId'],j['idToken'],j['email']
D=DB+'/v1/projects/'+PJ+'/databases/(default)/documents/'
def V(o): return {'fields':{k:({'booleanValue':v} if isinstance(v,bool) else {'integerValue':str(v)} if isinstance(v,int) else {'stringValue':v}) for k,v in o.items()}}
CFG={'apiKey':'x','projectId':PJ,'authDomain':'demo.firebaseapp.com','google':False,'emulator':{'id':AU+'/identitytoolkit.googleapis.com/v1/','tk':AU+'/securetoken.googleapis.com/v1/','db':DB+'/v1/','host':AU}}
u=serve() if len(sys.argv)<2 or sys.argv[1]!='rules' else ''
def page(b,w=390,h=844,cfg=CFG,**k):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=w<1000,service_workers='block',**k)
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url and ':8770' not in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort()); c.add_init_script(MOCK)
    if cfg: c.route('**/tai-khoan.json*',lambda r:r.fulfill(status=200,content_type='application/json',body=json.dumps(cfg)))
    g=c.new_page(); g.set_default_timeout(8000); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e)[:300])); g.goto(u+'#home'); g.wait_for_selector('#view h1'); return c,g
def sign(g,e,p='matkhau1',up=True,name='Lan'):
    g.evaluate("location.hash='me'"); g.wait_for_selector('#aF'); g.click('[data-m=%s]'%('up' if up else 'in')); g.fill('#aE',e); g.fill('#aP',p); g.click('#aB')
    if name: g.wait_for_selector('#nmIn'); g.fill('#nmIn',name); g.click('[data-f="4"]'); g.click('#nmOk')
    g.wait_for_selector('#accOut')
LEARN="n=>{const S=Core.Store;const l=LESSONS[n];S.state.lessons[l.id]={step:0,max:99,done:true,results:{},errors:[]};l.vocab.forEach(v=>Core.SRS.card(v[0]));App.addXP(40);S.save()}"
SYNC="async()=>{await Cloud.sync();return Cloud.st+(Cloud.msg?': '+Cloud.msg:'')}"
def rules():
    a,at,_=user(); b,bt,_=user(); c,ct,_=user(); ok={'v':1,'z':'abc','gz':True,'t':1}
    P=lambda p,o,t,q='':http_('PATCH',D+p+q,V(o),t)[0]; G=lambda p,t:http_('GET',D+p,None,t)[0]; X=lambda p,t:http_('DELETE',D+p,None,t)[0]
    ck('ghi tien do cua minh',P('users/'+a,ok,at)==200); ck('doc tien do cua minh',G('users/'+a,at)==200)
    ck('nguoi khac khong doc duoc',G('users/'+a,bt)==403); ck('nguoi khac khong ghi duoc',P('users/'+a,ok,bt)==403); ck('nguoi khac khong xoa duoc',X('users/'+a,bt)==403); ck('chua dang nhap: khong doc duoc',G('users/'+a,None)==403); ck('khong liet ke duoc nguoi dung',G('users',at)==403)
    ck('khong nhet them truong la',P('users/'+a,{**ok,'admin':True},at)==403); ck('khong ghi tep qua lon',P('users/'+a,{**ok,'z':'x'*900001},at)==403)
    code=''.join(random.choice('ABCDEFGHJKMNPQRSTUVWXYZ23456789') for _ in range(6)); cl={'name':'Lab 512','owner':a,'t':1}; row={'n':'An','a':1,'w':'2026-W52','x':120,'s':3,'d':2,'t':1}
    ck('khong lap lop ten chu nguoi khac',P('classes/'+code,{**cl,'owner':b},at)==403); ck('ma lop sai dang: khong lap duoc',P('classes/abc',cl,at)==403); ck('lap lop',P('classes/'+code,cl,at)==200)
    ck('khong chiem lop da co',P('classes/'+code,{**cl,'owner':b},bt)==403); ck('khong liet ke duoc cac lop',G('classes',at)==403); ck('biet ma thi xem duoc ten lop',G('classes/'+code,bt)==200); ck('chua dang nhap: khong xem duoc lop',G('classes/'+code,None)==403)
    M='classes/'+code+'/members/'; L=M[:-1]; ck('chu lop vao lop',P(M+a,row,at)==200); ck('chua vao lop: khong xem duoc bang',G(L,bt)==403 and G(M+a,bt)==403); ck('vao lop',P(M+b,row,bt)==200); ck('vao roi thi xem duoc bang',G(L,bt)==200)
    ck('khong sua diem nguoi khac',P(M+a,{**row,'x':9},bt)==403); ck('khong khai diem qua muc',P(M+b,{**row,'x':999999},bt)==403); ck('khong khai diem am',P(M+b,{**row,'x':-5},bt)==403); ck('ten qua dai bi chan',P(M+b,{**row,'n':'x'*25},bt)==403); ck('khong vao lop khong ton tai',P('classes/ZZZZZZ/members/'+b,row,bt)==403)
    ck('thanh vien khong duoi nguoi khac',X(M+a,bt)==403); ck('nguoi ngoai khong duoi duoc ai',X(M+b,ct)==403); ck('thanh vien khong doi ten lop',P('classes/'+code,{**cl,'name':'X'},bt)==403); ck('thanh vien khong giai tan lop',X('classes/'+code,bt)==403)
    ck('chu lop moi nguoi khac ra',X(M+b,at)==200); ck('bi moi ra thi het xem bang',G(L,bt)==403); ck('bi moi ra: may cu khong tu ghi lai',http_('PATCH',D+M+b+'?currentDocument.exists=true',V(row),bt)[0] in(400,404,409,403)); ck('chu lop doi ten',P('classes/'+code,{**cl,'name':'Lab 513'},at)==200); ck('chu lop khong sang ten lop',P('classes/'+code,{**cl,'owner':b},at)==403); ck('giai tan lop',X('classes/'+code,at)==200)
def sync():
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',headless=True); e=mail(); c1,g1=page(b); g1.evaluate(LEARN,0); sign_first(g1,e)
        ck('may 1: da luu vao tai khoan',g1.evaluate(SYNC)=='ok',g1.evaluate('Cloud.msg'))
        c2,g2=page(b,1280,800); sign(g2,e,up=False,name=None); ck('may 2: nhan du tien do va ten',g2.evaluate("[!!Core.Store.state.lessons[LESSONS[0].id].done,App.me().name,App.me().av]")==[True,'Lan',4],g2.evaluate("[Core.Store.state.lessons,App.me()]"))
        # hai may hoc cung luc
        g1.evaluate(LEARN,1); g2.evaluate(LEARN,2); g1.evaluate(SYNC); g2.evaluate(SYNC); g1.evaluate(SYNC); q="[0,1,2].map(i=>!!(Core.Store.state.lessons[LESSONS[i].id]||{}).done)"; ck('hai may hoc cung luc: khong mat bai nao',g1.evaluate(q)==[True]*3 and g2.evaluate(q)==[True]*3,(g1.evaluate(q),g2.evaluate(q)))
        g1.evaluate(LEARN,3); g2.evaluate(LEARN,4); r=[g1.evaluate("()=>{window.__p=Cloud.sync()}"),g2.evaluate("()=>{window.__p=Cloud.sync()}")]; g1.evaluate("()=>__p"); g2.evaluate("()=>__p"); g1.evaluate(SYNC); g2.evaluate(SYNC); q2=q.replace('0,1,2','3,4'); ck('gui len dung cung mot giay: gop, khong de nhau',g1.evaluate(q2)==[True]*2 and g2.evaluate(q2)==[True]*2,(g1.evaluate(q2),g2.evaluate(q2)))
        # khong ghi thua
        n=g1.evaluate("async()=>{let n=0;const o=Cloud.put;Cloud.put=function(){n++;return o.apply(this,arguments)};await Cloud.sync();await Cloud.sync();Cloud.put=o;return n}"); ck('khong co gi moi thi khong ghi len may chu',n==0,n)
        # mat mang
        c1.set_offline(True); g1.evaluate(LEARN,5); s=g1.evaluate(SYNC); ck('mat mang: bao ro, van luu tren may',s.startswith('offline') and g1.evaluate("JSON.parse(localStorage['tocfl-tw-state-v1']).lessons[LESSONS[5].id].done"),s); c1.set_offline(False); g1.wait_for_timeout(1500); ck('co mang lai: tu gui',g1.evaluate('Cloud.st')=='ok',g1.evaluate('[Cloud.st,Cloud.msg]')); g2.evaluate(SYNC); ck('may 2 nhan phan hoc luc mat mang',g2.evaluate("!!(Core.Store.state.lessons[LESSONS[5].id]||{}).done"))
        # tai lai trang
        g1.reload(); g1.wait_for_selector('#view h1'); g1.wait_for_timeout(2200); ck('tai lai trang: van dang nhap',g1.evaluate('Cloud.st')=='ok',g1.evaluate('[Cloud.st,Cloud.msg]'))
        # xoa toan bo tien do o may 1 thi may 2 khong day nguoc lai
        g1.evaluate("Core.Store.reset()"); g1.evaluate(SYNC); g2.evaluate(SYNC); ck('xoa toan bo tien do: hai may deu sach',g2.evaluate("Object.keys(Core.Store.state.lessons).length")==0 and g1.evaluate("Object.keys(Core.Store.state.lessons).length")==0,g2.evaluate("Object.keys(Core.Store.state.lessons)"))
        g2.evaluate(LEARN,0); g2.evaluate(SYNC); g1.evaluate(SYNC); ck('hoc lai sau khi xoa: dong bo binh thuong',g1.evaluate("!!(Core.Store.state.lessons[LESSONS[0].id]||{}).done"))
        # nguoi khac tren may khac: khong thay gi cua nhau
        c3,g3=page(b); sign(g3,mail(),name='Minh'); ck('nguoi khac bat dau tu trang',g3.evaluate("Object.keys(Core.Store.state.lessons).length")==0); g3.evaluate(LEARN,7); g3.evaluate(SYNC); g2.evaluate(SYNC); ck('hai nguoi khong lan vao nhau',not g2.evaluate("!!(Core.Store.state.lessons[LESSONS[7].id]||{}).done"))
        # tu dong gui khi nghi tay
        g3.evaluate(LEARN,8); g3.wait_for_timeout(300); ck('dang cho gui',g3.evaluate('Cloud.dirty')); g3.evaluate("clearTimeout(Cloud.t1);Cloud.sync()"); g3.wait_for_timeout(700); ck('gui xong',not g3.evaluate('Cloud.dirty') and g3.evaluate('Cloud.st')=='ok')
        ck('khong loi trang',not(g1.errs or g2.errs or g3.errs),g1.errs+g2.errs+g3.errs); b.close()
def sign_first(g,e):
    g.evaluate("location.hash='me'"); g.wait_for_selector('#aF'); g.click('[data-m=up]'); g.fill('#aE',e); g.fill('#aP','matkhau1'); g.click('#aB'); g.wait_for_selector('[data-own]'); g.click('[data-own="1"]'); g.wait_for_selector('#nmIn'); g.fill('#nmIn','Lan'); g.click('[data-f="4"]'); g.click('#nmOk'); g.wait_for_selector('#accOut')
def ui():
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',headless=True); e=mail(); c,g=page(b); go=lambda h,t=250:(g.evaluate("h=>{location.hash=h}",h),g.wait_for_timeout(t)); lang=lambda s:g.inner_text(s)
        # chua bat tai khoan
        c0,g0=page(b,cfg=None); g0.evaluate("location.hash='me'"); g0.wait_for_selector('#own'); ck('chua cau hinh: trang van chay, co huong dan cho chu trang','chưa bật' in g0.inner_text('#acc')); g0.click('#own summary'); g0.wait_for_selector('#suT'); g0.evaluate("e=>{Cloud.testEmu=e}",CFG['emulator']); g0.fill('#suT','const firebaseConfig = {\n apiKey: "x",\n authDomain: "demo.firebaseapp.com",\n projectId: "%s"\n};'%PJ); g0.click('#suC'); g0.wait_for_selector('#suC:not([disabled])'); t=g0.inner_text('#suL'); ck('chu trang tu kiem duoc tung buoc','Firestore ghi, đọc được' in t and 'email đã bật' in t,t); g0.fill('#suT','abc'); g0.click('#suC'); g0.wait_for_timeout(200); ck('dan sai thi bao',"Chưa thấy apiKey" in g0.inner_text('#suL')); c0.close()
        # loi nhap
        go('me'); g.fill('#aE','khongphaiemail'); g.fill('#aP','123456'); g.click('#aB'); ck('email sai dang: bao ngay','Địa chỉ email' in lang('#aM')); g.fill('#aE',e); g.fill('#aP','123'); g.click('#aB'); ck('mat khau ngan: bao ngay','ít nhất 6' in lang('#aM'))
        sign(g,e); ck('dang ky xong: hien ten','Lan' in lang('.me-card') and g.locator('.modal-wrap').count()==0); g.evaluate(LEARN,0); g.evaluate(SYNC)
        # dang xuat giu tien do
        go('home'); go('me'); g.click('#accOut'); g.wait_for_selector('[data-out]'); ck('dang xuat: bao da luu het','đã nằm trong tài khoản' in lang('.modal')); g.click('[data-out=keep]'); g.wait_for_selector('#aF'); ck('dang xuat, giu tien do tren may',g.evaluate("!!Core.Store.state.lessons[LESSONS[0].id].done && !Cloud.u"))
        g.click('[data-m=in]'); g.fill('#aE',e); g.fill('#aP','saimatkhau'); g.click('#aB'); g.wait_for_function("document.querySelector('#aM').innerText.includes('không đúng')"); ck('sai mat khau: bao de hieu',True); g.click('[data-m=up]'); g.fill('#aP','matkhau1'); g.click('#aB'); g.wait_for_function("document.querySelector('#aM').innerText.includes('đã có tài khoản')"); ck('email da dung: bao chon Dang nhap',True)
        g.click('[data-m=in]'); g.click('#aB'); g.wait_for_selector('#accOut'); ck('dang nhap lai: vao thang, khong hoi lai',g.locator('.modal-wrap').count()==0)
        # nguoi thu hai tren cung may, dang nhap tai khoan khac
        e2=mail(); g.click('.panel [data-new]'); g.wait_for_selector('#nmIn'); g.fill('#nmIn','Minh'); g.click('#nmOk'); g.wait_for_function("window.Core&&Core.People.cur!=='me'&&document.querySelector('#view h1')"); ck('them nguoi hoc: ngan trong, dung ten',g.evaluate("[Object.keys(Core.Store.state.lessons).length,App.me().name]")==[0,'Minh'],g.evaluate("[Object.keys(Core.Store.state.lessons).length,App.me().name]"))
        ck('nguoi moi chua dang nhap',g.evaluate('!Cloud.u')); g.evaluate(LEARN,3); sign_in_place(g,e2); g.evaluate(SYNC); ck('hai tai khoan tren mot may',len(set(x.get('uid') for x in g.evaluate('Core.People.list()')))==2,g.evaluate('Core.People.list()'))
        g.click('#whoBtn'); g.wait_for_selector('.modal .person'); g.evaluate("document.querySelector('.modal [data-go=me]').click()"); g.wait_for_function("window.Core&&Core.People.cur==='me'&&document.querySelector('#view h1')"); ck('doi nguoi: dung tien do cua Lan',g.evaluate("[!!(Core.Store.state.lessons[LESSONS[0].id]||{}).done,!!(Core.Store.state.lessons[LESSONS[3].id]||{}).done,App.me().name]")==[True,False,'Lan'])
        # moi lan mo trang co nhieu nguoi thi hoi
        g2=c.new_page(); g2.goto(u+'#home'); g2.wait_for_selector('.people.big'); ck('may nhieu nguoi: hoi Ai dang hoc',g2.locator('.people.big .person').count()==2); g2.close()
        # dang nhap tai khoan cua Minh khi dang o ngan cua Lan: mo dung ngan cua Minh
        go('me'); g.click('#accOut'); g.click('[data-out=keep]'); g.wait_for_selector('#aF'); g.click('[data-m=in]'); g.fill('#aE',e2); g.fill('#aP','matkhau1'); g.click('#aB'); g.wait_for_function("window.Core&&Core.People.cur!=='me'&&document.querySelector('#view h1')"); ck('dang nhap tai khoan da co ngan: ve dung ngan',g.evaluate("[App.me().name,!!(Core.Store.state.lessons[LESSONS[3].id]||{}).done]")==['Minh',True])
        # dang xuat va xoa khoi may dung chung
        g.wait_for_timeout(1500); go('me'); g.click('#accOut'); g.wait_for_selector('[data-out]'); g.click('[data-out=wipe]'); g.wait_for_function("window.Core&&Core.People.cur==='me'&&document.querySelector('#view h1')"); ck('dang xuat va xoa: khong con dau vet tren may',g.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('hn.')).length")==0 and g.evaluate("Core.People.list().length")==1,g.evaluate("Object.keys(localStorage)"))
        # tai khoan khac tren may dang co tien do nguoi khac: chon Khong
        go('me'); g.wait_for_selector('#aF'); e3=mail(); g.evaluate("Core.People.set({uid:''})"); g.evaluate('App.rerender()'); g.wait_for_selector('#aF'); g.click('[data-m=up]'); g.fill('#aE',e3); g.fill('#aP','matkhau1'); g.click('#aB'); g.wait_for_selector('[data-own]'); ck('hoi tien do tren may la cua ai','Lan' in lang('.modal')); g.click('[data-own="0"]'); g.wait_for_function("window.Core&&Core.People.cur!=='me'&&document.querySelector('#view h1')"); g.wait_for_timeout(1500); ck('chon Khong: mo ngan rieng, tien do cu con nguyen',g.evaluate("[Object.keys(Core.Store.state.lessons).length,!!Cloud.u,!!JSON.parse(localStorage['tocfl-tw-state-v1']).lessons['a1-1']]")==[0,True,True],g.evaluate("[Object.keys(Core.Store.state.lessons).length,Cloud.st]"))
        # lop hoc
        go('lop'); g.fill('#mN','Phòng lab <b>512</b>'); g.click('#mF .btn'); g.wait_for_selector('#nmIn'); g.fill('#nmIn','Hoa'); g.click('#nmOk'); g.wait_for_selector('.rank li'); code=g.inner_text('.cls-code b'); ck('lap lop: thay bang diem, ten lop khong bi hieu la ma',len(code)==6 and 'Phòng lab <b>512</b>' in lang('.cls-head h1'),(code,lang('.cls-head')))
        c5,g5=page(b,1280,800); g5.evaluate("c=>{location.hash='lop-'+c}",code); g5.wait_for_selector('#aF'); ck('mo link moi khi chua dang nhap: moi dang nhap','được mời vào lớp' in g5.inner_text('#acc')); g5.click('[data-m=up]'); g5.fill('#aE',mail()); g5.fill('#aP','matkhau1'); g5.click('#aB'); g5.wait_for_selector('#nmIn'); g5.fill('#nmIn','Tuấn'); g5.click('#nmOk'); g5.wait_for_selector('#cIn'); ck('dang nhap xong van o loi moi','Phòng lab' in g5.inner_text('.invite')); g5.click('#cIn'); g5.wait_for_selector('.rank li'); ck('vao lop: thay ca hai nguoi',g5.locator('.rank li').count()==2,g5.inner_text('.rank'))
        g5.evaluate(LEARN,0); g5.evaluate("async()=>{Cloud.sync&&await Cloud.sync()}"); g5.wait_for_timeout(500); g5.evaluate("()=>{location.hash='home'}"); g5.wait_for_timeout(200)
        g.wait_for_timeout(200); g.evaluate("c=>{location.hash='home';setTimeout(()=>{location.hash='lop-'+c},50)}",code); g.wait_for_timeout(1200);
        g5.evaluate("async c=>{const r=await Cloud.get('classes/'+c+'/members/'+Cloud.u.uid);window.__r=r.data}",code)
        # duoi khoi lop
        g.evaluate("()=>{const r=Date.now;Date.now=()=>r()+40000}"); g.evaluate("App.rerender()"); g.wait_for_selector('[data-kick]'); g.click('[data-kick]'); g.click('#sY'); g.wait_for_function("document.querySelectorAll('.rank li').length===1"); ck('chu lop moi mot nguoi ra',True); g5.evaluate("()=>{const r=Date.now;Date.now=()=>r()+90000}"); g5.evaluate(LEARN,1); g5.evaluate(SYNC); g5.wait_for_timeout(600); ck('nguoi bi moi ra: lop tu bien mat, khong tu vao lai',g5.evaluate("Object.keys(Core.Store.state.cls).length")==0,g5.evaluate("Core.Store.state.cls"))
        g.click('#cEnd'); g.click('#sY'); g.wait_for_selector('#mF'); ck('giai tan lop',g.evaluate("Object.keys(Core.Store.state.cls).length")==0); g.evaluate("c=>{location.hash='lop-'+c}",code); g.wait_for_selector('#cls .notice'); ck('mo lop da giai tan: bao ro','Không có lớp' in lang('#cls'))
        # xoa tai khoan
        go('me'); g.evaluate("document.querySelector('#accDel').closest('details').open=true"); g.click('#accDel'); g.click('#rmYes'); g.wait_for_selector('#aF'); uid=g.evaluate("Core.People.me().uid"); ck('xoa tai khoan: tien do tren may con',not uid and g.evaluate('!Cloud.u')); g.click('[data-m=in]'); g.fill('#aE',e3); g.fill('#aP','matkhau1'); g.click('#aB'); g.wait_for_function("document.querySelector('#aM').innerText.includes('không đúng')"); ck('tai khoan da xoa: khong dang nhap duoc nua',True)
        ck('khong loi trang',not(g.errs or g5.errs or g0.errs),g.errs+g5.errs+g0.errs); b.close()
def sign_in_place(g,e): # dang o ngan rieng co tien do, tai khoan moi: gop vao
    g.evaluate("location.hash='me'"); g.wait_for_selector('#aF'); g.click('[data-m=up]'); g.fill('#aE',e); g.fill('#aP','matkhau1'); g.click('#aB'); g.wait_for_selector('[data-own]'); g.click('[data-own="1"]'); g.wait_for_selector('#accOut')
def google():
    ok=lambda s:'127.0.0.1' in s and ':8770' not in s or s.startswith(('data:','blob:','https://www.gstatic.com/firebasejs','https://apis.google.com/','https://unpkg.com/','https://fonts.g')) # thu vien dang nhap that, may chu gia
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',headless=True); c=b.new_context(viewport={'width':1280,'height':800},service_workers='block'); c.route('**/*',lambda r:r.continue_() if ok(r.request.url) else r.abort()); c.add_init_script(MOCK)
        c.route('**/tai-khoan.json*',lambda r:r.fulfill(status=200,content_type='application/json',body=json.dumps({**CFG,'google':True}))); g=c.new_page(); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e)[:200])); g.goto(u+'#me'); g.wait_for_selector('#aG'); g.wait_for_timeout(2500)
        with c.expect_page(timeout=9000) as pi: g.click('#aG')
        q=pi.value; q.set_default_timeout(8000); q.wait_for_load_state(); q.wait_for_timeout(1500); q.click('text=Add new account'); q.wait_for_timeout(500); q.click('text=Auto-generate user information'); q.wait_for_timeout(400); q.click('#sign-in'); g.wait_for_selector('#nmIn'); g.fill('#nmIn','Lan'); g.click('#nmOk'); g.wait_for_selector('#accOut')
        ck('dang nhap bang cua so Google',g.evaluate("[Cloud.st,Cloud.u.how]")==['ok','google'],g.evaluate('Cloud.st')); ck('khong loi trang',not g.errs,g.errs); b.close()
{'google':google,'rules':rules,'sync':sync,'ui':ui}[sys.argv[1] if len(sys.argv)>1 else 'rules'](); print('TONG',sum(R),'/',len(R))
