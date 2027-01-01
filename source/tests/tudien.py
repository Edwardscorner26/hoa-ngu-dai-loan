"""Tu dien tai cham: tudien.py
   Mang yeu thi tra duoc ngay khi phan tu thong dung ve, tu it gap hien them khi tai du; dut mang giua chung thi dung tiep phan da co, tai lai khong trung."""
from lib import *
import sys, time
R=[]; M={'cham':0,'dut':0,'lan':0}
def ck(n,ok,info=''): R.append(bool(ok)); print('OK ' if ok else 'LOI',n,'' if ok else str(info)[:500])
class S(H):
    def do_GET(self):
        if 'data/dict.txt' not in self.path: return super().do_GET()
        M['lan']+=1; b=open(os.path.join(ROOT,'data','dict.txt'),'rb').read(); self.send_response(200); self.send_header('Content-Length',str(len(b))); self.send_header('Content-Type','text/plain'); self.end_headers(); k=262144
        for i in range(0,len(b),k):
            if M['dut'] and i>len(b)*M['dut']: self.wfile.flush(); self.connection.close(); return
            self.wfile.write(b[i:i+k]); self.wfile.flush(); time.sleep(M['cham'])
sv=Sv(('127.0.0.1',0),functools.partial(S,directory=ROOT)); threading.Thread(target=sv.serve_forever,daemon=True).start(); u='http://127.0.0.1:%d/'%sv.server_address[1]
TYPE="async q=>{const i=document.querySelector('#dq');i.value=q;i.dispatchEvent(new Event('input'));await new Promise(r=>setTimeout(r,160))}"
with sync_playwright() as p:
    def go(): b,c,g=ctx(p,390,844,mock=True); g.goto(u+'#dict'); g.wait_for_selector('#dq'); return b,c,g
    T=lambda g: g.inner_text('#dres')
    M['cham']=.16; b,c,g=go(); t=time.time(); ck('dang tai: co phan tram','%' in T(g) or g.evaluate('Dict.ready'),T(g)[:100]); g.evaluate(TYPE,'朋友'); g.wait_for_function("Dict.ready",timeout=9000); ck('mang cham: tra duoc khi moi co mot phan',not g.evaluate('Dict.full') and g.evaluate('Dict.T.length')<60000,g.evaluate('[Dict.full,Dict.T.length]')); g.wait_for_timeout(300); ck('ra ket qua ngay','bạn' in T(g),T(g)[:150]); ck('bao dang tai not','Đang tải nốt' in T(g))
    g.evaluate(TYPE,'hoc sinh'); g.wait_for_timeout(900); ck('tra tieng Viet khong dau khi chua du','學生' in T(g),T(g)[:200]); rare=g.evaluate("()=>0"); g.evaluate(TYPE,'龜速'); ck('tu it gap: noi ro la chua tai het','Chưa thấy “' in T(g) and 'thông dụng đã tải' in T(g),T(g)[:200]); ck('van chua tai xong luc nay',not g.evaluate('Dict.full')); g.wait_for_function("Dict.full",timeout=25000); g.wait_for_timeout(400); ck('tai du: tu it gap tu hien ra','龜速' in T(g) and 'Chưa thấy' not in T(g) and 'Đang tải nốt' not in T(g),T(g)[:200]); n=g.evaluate("[Dict.T.length,Dict.byW.get('學生').length,Dict.byW.get('好').length,Dict.search('dien thoai').sections.map(s=>s.items.length).join()]"); print('   ',n); ck('du so muc, khop voi TOTAL trong dict.js',n[0]==int(__import__('re').search(r'TOTAL = (\d+)',open(os.path.join(ROOT,'..','..','js','dict.js'),encoding='utf-8').read())[1]),n)
    ck('khong loi',not g.errs,g.errs); b.close()
    M['cham']=0; b,c,g=go(); g.wait_for_function("Dict.full",timeout=20000); m=g.evaluate("[Dict.T.length,Dict.byW.get('學生').length,Dict.byW.get('好').length]"); g.evaluate("Dict.prepare(true)"); g.wait_for_function("Dict.idx"); m.append(g.evaluate("Dict.search('dien thoai').sections.map(s=>s.items.length).join()")); ck('tai tung phan hay mot mach deu ra cung ket qua',m==n,[m,n]); b.close()
    M['cham']=.1; M['dut']=.5; b,c,g=go(); g.wait_for_function("Dict.ready",timeout=9000); g.wait_for_function("Dict.error",timeout=9000); g.evaluate(TYPE,'朋友'); g.wait_for_timeout(200); ck('dut mang giua chung: van tra duoc phan da co','bạn' in T(g) and 'mất mạng' in T(g),T(g)[:200]); M['dut']=0; M['cham']=0; g.evaluate("Dict.whole()"); g.wait_for_function("Dict.full",timeout=20000); ck('co mang lai: tai tiep, khong trung',g.evaluate("[Dict.T.length,Dict.byW.get('學生').length,Dict.byW.get('好').length]")==n[:3],g.evaluate("[Dict.T.length,Dict.byW.get('學生').length]")); b.close()
    M['cham']=.16; b,c,g=go(); g.evaluate("location.hash='w-'+Array.from('龜速').map(c=>c.codePointAt(0).toString(16)).join('-')"); g.wait_for_function("Dict.ready",timeout=9000); g.wait_for_timeout(200); ck('mo tu it gap khi chua du: cho, khong bao khong co','%' in g.inner_text('#wbody'),g.inner_text('#wbody')[:120]); g.wait_for_function("Dict.full",timeout=25000); g.wait_for_timeout(400); ck('tai du thi hien','龜速' in g.inner_text('#wbody') and 'chưa có trong từ điển' not in g.inner_text('#wbody'),g.inner_text('#wbody')[:150]); ck('khong loi 2',not g.errs,g.errs); b.close()
print(f'{sum(R)}/{len(R)}'); sys.exit(0 if all(R) else 1)
