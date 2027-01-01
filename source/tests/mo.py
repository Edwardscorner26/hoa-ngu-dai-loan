"""Mo trang nhanh: mo.py
   Phan sau (sau-….js) den tre, khong den, hoac sai ten: trang chu va link thach dau van dung duoc, cac trang khac cho roi tu mo, hinh tu dien vao."""
from lib import *
import sys, threading
R=[]
def ck(n,ok,info=''): R.append(bool(ok)); print('OK ' if ok else 'LOI',n,'' if ok else str(info)[:600])
u=serve(); OLD="localStorage.setItem('tocfl-tw-state-v1',JSON.stringify({v:1,gen:2,lessons:{'a1-1':{done:true,step:0,max:9}},vocab:{'學生':{due:1,box:1}},play:{'trip:boba':{best:3,n:1,t:1}},notebooks:[{id:'nb-main',name:'S',words:[{w:'學生',t:1}]}]}))"
with sync_playwright() as p:
    b=getattr(p,ENG).launch(headless=True) if (ENG:=os.environ.get('ENG')) else p.chromium.launch(channel='chrome',headless=True)
    def page(hash_='',init='',mode='hold'):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block'); c.add_init_script(MOCK+(';if(!sessionStorage.x){sessionStorage.x=1;'+init+'}' if init else '')); g=c.new_page(); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e)[:300])); g.held=[]; g.n=0
        def h(r):
            g.n+=1
            if mode=='fail': r.abort()
            elif mode=='404': r.fulfill(status=404,body='x')
            else: g.held.append(r)
        c.route('**/sau-*.js',h); c.route('**/*',lambda r:r.fallback() if '127.0.0.1' in r.request.url else r.abort()); g.goto(u+hash_,wait_until='commit'); g.wait_for_selector('#view',timeout=15000); g.wait_for_timeout(350); return c,g
    def free(g):
        for r in g.held: r.continue_()
        g.held.clear(); g.wait_for_function('!window.SAU',timeout=15000); g.wait_for_timeout(250)
    T=lambda g: g.inner_text('#view')
    c,g=page(); t=T(g); ck('nguoi moi: trang chu hien ngay khi phan sau chua toi','Nói câu tiếng Hoa đầu tiên' in t and 'Từ vựng theo chủ đề' in t,t[:200]); ck('hinh chua tai thi chua cho, khong mat',g.evaluate("document.querySelectorAll('.pic[data-pk]').length")>=4); h0=g.evaluate("document.querySelector('.topic-grid2').offsetHeight"); g.evaluate("()=>{document.querySelector('#view h1').__k=1}"); free(g); ck('phan sau toi: hinh tu dien vao, trang khong ve lai',g.evaluate("document.querySelectorAll('.pic[data-pk]').length===0&&document.querySelectorAll('.topic-grid2 .pic svg').length>=4&&document.querySelector('#view h1').__k===1")); ck('khong xe dich',abs(g.evaluate("document.querySelector('.topic-grid2').offsetHeight")-h0)<3); ck('khong loi',not g.errs,g.errs); c.close()
    c,g=page(); g.evaluate("location.hash='trip-boba'"); g.wait_for_timeout(200); ck('bam Bat dau ngay khi chua tai xong: bao dang mo','Đang mở' in T(g),T(g)[:100]); g.evaluate("location.hash='home'"); g.wait_for_timeout(200); ck('doi y quay ve trang chu: van duoc','Nói câu tiếng Hoa' in T(g)); g.evaluate("location.hash='trip-boba'"); g.wait_for_timeout(150); free(g); ck('tai xong: tu vao truyen',g.evaluate("!!document.querySelector('.stage')") and not g.errs,g.errs); c.close()
    c,g=page(init=OLD); t=T(g); ck('nguoi hoc cu, trinh duyet vua xoa bo nho dem: cho roi hien','Đang mở' in t or 'Học tiếp' in t or 'đang học' in t,t[:200]); free(g); ck('nguoi hoc cu: trang chu day du',g.evaluate("!!document.querySelector('.wk-days')") and not g.errs,g.errs); c.close()
    c,g=page(); g.evaluate("document.querySelector('#whoBtn').click()"); g.wait_for_timeout(200); ck('hop nguoi hoc mo duoc som',g.evaluate("!!document.querySelector('.modal-wrap')")); g.evaluate("document.querySelector('.modal-wrap [data-close]').click()"); g.evaluate("()=>{const q=document.querySelector('#tq');q.value='電影';document.querySelector('#topSearch').requestSubmit()}"); g.wait_for_timeout(200); ck('tra tu som: dang mo','Đang mở' in T(g)); free(g); g.wait_for_timeout(1500); ck('tai xong: ra dung tu vua go','điện ảnh' in T(g).lower() or '電影' in T(g),T(g)[:200]); ck('khong loi 2',not g.errs,g.errs); c.close()
    c,g=page(); L=g.evaluate("App.pack({v:1,n:'Minh',a:3,t:'Cấp A1',w:'學生 老師 朋友 咖啡 電腦 手機 天氣 今天'.split(' '),r:[2,3,-4,2,5,3,2,-6],s:5,x:{}})"); c.close()
    c,g=page('#dau-'+L); ck('link thach dau: mo ngay khi phan sau chua toi','Minh thách bạn' in T(g),T(g)[:200]); g.click('#dY'); 
    for i in range(40):
        g.wait_for_selector('.opt-btn:not([disabled]),.du-r');
        if g.query_selector('.du-r'): break
        g.click('.opt-btn'); g.wait_for_timeout(420)
        if g.query_selector('#dX'): g.click('#dX')
        if g.query_selector('.du-r'): break
    g.wait_for_selector('.du-r',timeout=9000); ck('dau het tran khi phan sau van chua toi','Gửi lời phục thù' in T(g) and not g.errs,T(g)[:200]+str(g.errs)); g.evaluate("()=>{const w=document.querySelector('.hv-w');if(w)w.click()}"); free(g); ck('phan sau toi: ket qua con nguyen','Gửi lời phục thù' in T(g) and not g.errs,g.errs); c.close()
    c,g=page(init=OLD+";localStorage.setItem('hn-nguoi-hoc',JSON.stringify({cur:'me',all:[{id:'me',name:'An',av:0},{id:'nb1',name:'Lan',av:2}]}))"); g.wait_for_timeout(500); a=g.evaluate("!!document.querySelector('.people.big')"); free(g); g.wait_for_timeout(300); ck('may hai nguoi: hop Ai dang hoc con nguyen khi phan sau toi',a and g.evaluate("!!document.querySelector('.modal-wrap .people.big')&&!!document.querySelector('.wk-days')") and not g.errs,[a,g.errs]); c.close()
    for m in ('fail','404'):
        c,g=page('#dict',mode=m); g.wait_for_timeout(1500); ck(f'phan sau {m}: tu tai lai mot lan roi moi bao',g.n==2 and 'Chưa tải xong trang' in T(g),[g.n,T(g)[:120]]); c.close()
    b.close()
print(f'{sum(R)}/{len(R)}'); sys.exit(0 if all(R) else 1)
