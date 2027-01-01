"""Safari (webkit) / Firefox: mo moi trang, viet chu, lam bai: other.py webkit|firefox w h"""
import sys, os; pass # dat PLAYWRIGHT_BROWSERS_PATH neu de trinh duyet o noi khac
from lib import *
eng,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); u=serve(); R=[]; OUT=os.environ.get('OUT','.')+'/'
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
with sync_playwright() as p:
    b=getattr(p,eng).launch(headless=True); k=dict(viewport={'width':w,'height':h});
    if eng=='webkit': k.update(has_touch=True,is_mobile=True,device_scale_factor=2)
    c=b.new_context(**k); c.add_init_script(MOCK); g=c.new_page(); g.set_default_timeout(12000); E=[]; g.on('pageerror',lambda e:E.append(str(e)[:200])); g.on('console',lambda m:E.append('console '+m.text[:160]) if m.type=='error' and 'fonts' not in m.text and 'Failed to load' not in m.text else None)
    g.goto(u+'#home'); g.wait_for_selector('#view h1'); ck('mo trang chu',True); go=lambda q,t=120:(g.evaluate("h=>{location.hash=h}",q),g.wait_for_timeout(t))
    ex=g.evaluate("EXAMS[0].id"); li=g.evaluate("LISTENING[0].id"); rd=g.evaluate("READING[0].id"); wr=g.evaluate("WRITING[0].id"); tp=g.evaluate("TOPICS[0].id"); bad=[]
    for r in ['dict','notes','path','topics','review','grammar','vocab','listen','rec','read','viet','write','pro','exam','plan','errors','sync','prefs','more','offline','lesson-a1-1','grammar-shi','listen-'+li,'read-'+rd,'write-'+wr,'exam-'+ex,'topic-'+tp,'w-96fb-58d3','c-8b8a','trip','day','check','facts','me','lop','self','noi','noi-first','am','am-thanh','mau','mau-B1','hv','hv-duoi','hv-dau','hv-am','hv-bay','dau','nhai','nhai-l-a1','nhai-doi-lab','in-tp-food','notes','trip-boba','basic-tone','basic-zhuyin']:
        go('#'+r,500 if r[1]=='-' else 90); o=g.evaluate("[document.documentElement.scrollWidth-innerWidth,document.querySelector('#view').innerText.trim().length]")
        if o[0]>1 or o[1]<8: bad.append((r,o))
    ck('moi trang: khong tran, khong trang',not bad,bad)
    g.evaluate(ADV)
    for r,k,n in PLAYS:
        g.evaluate('([r,k])=>__go(r,k)',[r,k]); g.wait_for_timeout(260)
        for i in range(90):
            if not g.evaluate('__adv()'): break
            g.wait_for_timeout(230 if r=='self' else 15)
        ck('choi het '+n,g.evaluate("!!document.querySelector('.finish,.self-res')"))
    go('#home'); g.click('#whoBtn'); g.wait_for_selector('.people'); g.click('[data-new]'); g.wait_for_selector('#nmIn'); g.fill('#nmIn','Lan'); g.click('#nmOk'); g.wait_for_function("window.App&&App.me().name==='Lan'"); g.wait_for_selector('#view h1'); ck('them nguoi hoc: ngan rieng, trong',g.evaluate("!Object.keys(Core.Store.state.play).length&&Core.People.list().length===2")); g.evaluate("Core.People.go('me')"); g.wait_for_timeout(700); g.wait_for_selector('#view h1'); ck('doi lai: con nguyen',g.evaluate("!!Core.Store.state.play['trip:boba']")); g.evaluate("document.querySelectorAll('.modal-wrap [data-close]').forEach(x=>x.click())"); g.wait_for_timeout(300)
    go('#dict'); g.fill('#dq','điện áp'); g.keyboard.press('Enter'); g.wait_for_selector('.d-w'); ck('tra tu',g.inner_text('.d-w')=='電壓',g.inner_text('.d-w'))
    go('#viet-6211'); g.wait_for_selector('.wp-msg:has-text("Nét 1/7")'); med=g.evaluate("Dict.strokeData('我').then(d=>d.medians)"); g.screenshot(path=OUT+eng+'-viet.png')
    def write(sel):
        for m in med:
            x=g.query_selector(sel).bounding_box(); z=x['width']/1104; P=[(x['x']+(a+40)*z,x['y']+(940-q)*z) for a,q in m]; g.mouse.move(*P[0]); g.mouse.down(); [g.mouse.move(*q,steps=3) for q in P[1:]]; g.mouse.up()
    write('.wp-box'); g.wait_for_timeout(150); t=g.inner_text('.wp-msg') if g.query_selector('.wp-msg') else g.inner_text('h1'); ck('viet chu 我','đúng hết' in t or 'Xong' in t,t)
    go('#dict',300); g.evaluate("document.querySelector('#hwBtn,[data-hw],button[aria-label*=\"iết tay\"]').click()"); g.wait_for_selector('#hwBox canvas'); g.wait_for_timeout(1500); write('#hwBox'); g.wait_for_timeout(1000); q=g.eval_on_selector_all('.hw-c','a=>a.slice(0,3).map(x=>x.innerText)'); ck('tra bang viet tay',q and q[0]=='我',q)
    go('#lesson-a1-1'); i=g.evaluate("App.buildSteps(LESSONS[0]).findIndex(s=>s.t==='order')"); g.evaluate("i=>{Core.Store.state.lessons['a1-1'].max=99;location.hash='home'}",i); g.wait_for_timeout(80); g.evaluate("document.querySelector('#keptX').click()"); go('#lesson-a1-1'); g.evaluate("i=>document.querySelector('[data-step=\"'+i+'\"]').click()",i)
    for t in g.evaluate("Grader.parseParts(LESSONS[0].order[0].p).map(p=>p.t)"): g.click('.bank .tile:has(span:text-is("%s"))'%t)
    g.click('[data-act=check]'); ck('ghep cau dung',bool(g.query_selector('.fb.ok')))
    go('#listen-'+li); g.click('#playAll'); g.wait_for_timeout(400); ck('nghe ca bai chay',g.evaluate("!!document.querySelector('.line.cur')||__say.length>0")); go('#prefs'); g.select_option('#pRate','1.5'); g.reload(); g.wait_for_selector('#pRate'); ck('luu cai dat',g.input_value('#pRate')=='1.5')
    r=g.evaluate("(async()=>{const x=await Core.gz('abc điện áp');return await Core.gunz(x.bytes,x.z)})()"); ck('nen/giai nen sao luu',r=='abc điện áp',r)
    go('#home',400); g.screenshot(path=OUT+eng+'-home.png'); ck('khong loi trang',not E,E[:6]); print(eng,b.version,'TONG',sum(R),'/',len(R)); b.close()
