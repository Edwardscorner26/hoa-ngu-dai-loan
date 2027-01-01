"""Doi ban tu dien Anh: may da luu ban cu thi tu tai ban moi roi moi xoa ban cu; mat mang van tra duoc; chua luu thi khong tu tai"""
from lib import *
import re,io
u=serve(); R=[]
NEW=re.search(r"FILE = 'data/(anh-\d+\.txt)'",io.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','js','en-tudien.js'),encoding='utf-8').read())[1]
KEYS="caches.open('hn-data-v1').then(c=>c.keys()).then(k=>k.map(r=>r.url.split('/').pop()).filter(x=>/^anh-/.test(x)).sort())"
def ok(n,t,i=''): R.append(bool(t)); print('OK ' if t else 'LOI',n,'' if t else i)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True); c=b.new_context(viewport={'width':390,'height':844}); c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort()); g=c.new_page(); er=[]; g.on('pageerror',lambda x:er.append(str(x)[:200]))
    g.goto(u+'#home'); g.wait_for_selector('#view h1'); g.evaluate("navigator.serviceWorker.ready.then(()=>1)"); g.wait_for_function("()=>!!navigator.serviceWorker.controller",timeout=20000); g.reload(); g.wait_for_selector('#view h1'); g.wait_for_timeout(800)
    ok('chua luu thi khong tu tai 3 MB',g.evaluate(KEYS)==[],g.evaluate(KEYS))
    OLD="caches.open('hn-data-v1').then(c=>c.put(new URL('data/anh-1.txt',location.href.split('#')[0]).href,new Response('cu')))"
    g.evaluate(OLD); c.set_offline(True); g.reload(); g.wait_for_selector('#view h1'); g.wait_for_timeout(800); ok('mat mang: giu ban cu, khong loi',g.evaluate(KEYS)==['anh-1.txt'],g.evaluate(KEYS))
    c.set_offline(False); g.reload(); g.wait_for_selector('#view h1')
    for _ in range(40):
        k=g.evaluate(KEYS)
        if k==[NEW]: break
        g.wait_for_timeout(250)
    ok('co mang lai: da co ban moi, da xoa ban cu',k==[NEW],k)
    c.set_offline(True); g.goto(u+'#en-dict-relay'); g.reload(); g.wait_for_selector('.ew-w',timeout=20000); ok('mat mang van tra duoc tu dien Anh','rơ-le' in g.inner_text('#view'),g.inner_text('#view')[:200])
    ok('khong loi script',not er,er); b.close()
print('%d/%d'%(sum(R),len(R))); sys.exit(0 if all(R) else 1)
