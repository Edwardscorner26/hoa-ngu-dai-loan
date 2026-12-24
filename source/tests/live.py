"""Trang that: ban moi, viet, toc do, mat mang"""
import sys, time, urllib.request
from playwright.sync_api import sync_playwright
U='https://edwardscorner26.github.io/hoa-ngu-dai-loan/'; want=sys.argv[1]
t=time.time(); v=''
while time.time()-t<50:
    v=urllib.request.urlopen(U+'index.html?x=%d'%time.time(),timeout=15).read().decode('utf-8','ignore').split('hn-version" content="')[1][:10]
    if v==want: break
    time.sleep(6)
print('ban tren mang',v,'dung' if v==want else 'CHUA CAP NHAT')
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True); c=b.new_context(viewport={'width':1320,'height':840},color_scheme='dark'); g=c.new_page(); e=[]; g.on('pageerror',lambda x:e.append(str(x)))
    g.goto(U+'#viet-6211'); g.wait_for_selector('.wp-msg:has-text("Nét 1/7")',timeout=30000); m=g.evaluate("Dict.strokeData('我').then(d=>d.medians)")
    for s in m:
        x=g.query_selector('.wp-box').bounding_box(); k=x['width']/1104; P=[(x['x']+(a+40)*k,x['y']+(940-q)*k) for a,q in s]; g.mouse.move(*P[0]); g.mouse.down(); [g.mouse.move(*q,steps=2) for q in P[1:]]; g.mouse.up()
    g.wait_for_timeout(200); print('viet chu:',g.inner_text('.wp-msg') if g.query_selector('.wp-msg') else g.inner_text('h1'))
    g.goto(U+'#prefs'); g.wait_for_selector('#pRate'); print('toc do:',g.eval_on_selector_all('#pRate option','a=>a.map(x=>x.innerText)'))
    g.goto(U+'#w-7d50-679c'); g.wait_for_selector('.d-py',timeout=30000); g.wait_for_timeout(800); print('結果:',g.inner_text('#view .d-py')); g.goto(U+'#prefs'); g.wait_for_selector('#pRate')
    g.evaluate("navigator.serviceWorker.ready.then(()=>1)"); g.wait_for_timeout(2500); c.set_offline(True); g.reload(); g.wait_for_selector('#pRate',timeout=15000); print('mat mang van mo duoc:',g.inner_text('h1')); print('loi',e); b.close()
