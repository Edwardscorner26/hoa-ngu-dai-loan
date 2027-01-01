import http.server, threading, functools, sys, os, json
from playwright.sync_api import sync_playwright
ROOT=os.environ.get('SITE',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','dist','site'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
class Sv(http.server.ThreadingHTTPServer):
    def handle_error(self,*a): pass # trinh duyet cat ket noi giua chung khi roi trang: khong phai loi
def serve():
    s=Sv(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start(); return 'http://127.0.0.1:%d/'%s.server_address[1]
MOCK='''(()=>{const log=window.__say=[];let q=[],cur=null,t=0;
class U{constructor(x){this.text=x;this.rate=1;this.lang='';this.voice=null}}
window.SpeechSynthesisUtterance=U;
const run=()=>{if(cur||!q.length)return;cur=q.shift();const u=cur;log.push({t:Date.now(),text:u.text,rate:u.rate,lang:u.lang,hash:location.hash});u.onstart&&u.onstart();t=setTimeout(()=>{cur=null;u.onend&&u.onend({});run()},Math.max(60,u.text.length*(window.__ms||60)/u.rate))};
const S={getVoices:()=>[{name:'Mock TW',lang:'zh-TW',voiceURI:'mock-tw',localService:true},{name:'Mock CN',lang:'zh-CN',voiceURI:'mock-cn',localService:true},{name:'Mock US',lang:'en-US',voiceURI:'mock-us',localService:true},{name:'Mock GB',lang:'en-GB',voiceURI:'mock-gb',localService:true}],
speak(u){q.push(u);setTimeout(run,0)},cancel(){const all=(cur?[cur]:[]).concat(q);cur=null;q=[];clearTimeout(t);all.forEach(u=>setTimeout(()=>u.onerror&&u.onerror({error:'canceled'}),0))},pause(){},resume(){},get speaking(){return !!cur},get pending(){return q.length>0},onvoiceschanged:null,addEventListener(){}};
Object.defineProperty(window,'speechSynthesis',{value:S,configurable:true});})();'''
# Tieng thu san: ghi vao __say nhu giong may (them clip:1), va phat nhanh gap 6 cho kip. NOTAPE: bo tieng thu, buoc trang dung giong may
TAPE='''()=>{const K=App.clip,o=K.play;K.play=function(k,s,x){if(K.has(k))__say.push({t:Date.now(),text:K.plain(s),rate:(x||{}).rate||1,hash:location.hash,clip:1});return o.call(this,k,s,x)};const P=HTMLMediaElement.prototype,d=Object.getOwnPropertyDescriptor(P,'playbackRate');Object.defineProperty(P,'playbackRate',{configurable:true,get(){return d.get.call(this)/6},set(v){d.set.call(this,Math.min(16,v*6))}})}'''
NOTAPE='()=>Object.keys(DOI_CLIPS.c).forEach(k=>delete DOI_CLIPS.c[k])'
# __adv(): lam mot buoc trong truyen, nhap mon, do vui, kiem tra, tu cham; tra ve false khi da toi trang ket qua. __go(route, nut): mo trang roi bam nut bat dau
ADV='''()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.__adv=()=>{if($('.finish')||$('.self-res'))return false;const n=$('#sX')||$('#sY')||$('#bN')||$('#sA');if(n){n.click();return true}
 const t=$$('.o-b .tile');if(t.length){const q=($('.ask b')||{}).textContent,L=TRIPS.flatMap(t=>t.s.filter(x=>x[0]==='o').map(x=>[x[1],x[2]])).concat(LESSONS.flatMap(l=>l.order.map(x=>[x.vi,x.p.replace(/\\/[A-Za-z]+/g,'')]))),r=(L.find(x=>x[0]===q)||[])[1];if(!r)return false;for(const w of r.split(' ')){const b=$$('.o-b .tile').find(z=>z.querySelector('span').textContent===w);if(!b)return false;b.click()}return true}
 const m=$$('.pairs .mcard:not([disabled])');if(m.length){for(const b of m.slice(1)){m[0].click();b.click();if(m[0].disabled)break}return true}
 const p=$('.pk:not([disabled])');if(p){p.click();return true}return false};
window.__go=(r,b)=>{location.hash='x';setTimeout(()=>{document.querySelector('#keptX').click();location.hash=r;if(b)setTimeout(()=>{const e=document.querySelector(b);if(e)e.click()},60)},0)}}'''
PLAYS=[('trip-boba','','truyen'),('trip-taipei','','truyen tp'),('basic-tone','','nm thanh'),('basic-zhuyin','','nm chu am'),('basic-stroke','','nm net'),('basic-first','','nm cau'),('day','#dG','do vui'),('check','#cG','kiem tra'),('self','#sfG','tu cham'),('doi-lab','[data-m=drill]','tinh huong'),('doi-gia','#eG','nghe gia')]
# Ben tieng Anh: dat BEN=en thi sizes.py, contrast.py chi chay cac trang duoi day, monkey.py chi bam trong ben do
BEN=os.environ.get('BEN')=='en'
ENR=['en','en-path','en-canh','en-topics','en-mau','en-am','en-pro','en-review','en-nghe','en-nhai','en-doc','en-dau','en-test','en-notes','en-dict','more','prefs','en-canh-cafe','en-canh-phanbien','en-topic-food','en-topic-power','en-am-i','en-am-nhan','en-pro-dactinh','en-pro-email','en-doc-r-a2','en-doc-l-a1','en-w-current','en-w-responsibility','en-dict-eff','en-dict-hi%E1%BB%87u%20su%E1%BA%A5t','en-noi-hoinghi','en-nhai-baocao','en-nhai-email','en-nghe-B2','en-mau-C1']
# tung buoc cua mot bai, roi cac tro choi: goi chk(ten) sau moi man
def en_steps(g,chk):
    for k in range(9):
        g.evaluate("k=>{location.hash='x';setTimeout(()=>{document.querySelector('#keptX').click();localStorage.setItem('hn-dang-lam',JSON.stringify({r:'en-bai-baocao',i:k,ok:0,all:0,t:Date.now()}));location.hash='en-bai-baocao'},60)}",k); g.wait_for_timeout(330); chk('bai buoc %d'%k)
        if g.evaluate("(()=>{const b=document.querySelector('#bS .pk')||document.querySelector('#oS');if(b)b.click();return !!b})()"): g.wait_for_timeout(260); chk('bai buoc %d da tra loi'%k)
    for r,q in [('en-topic-food','[data-m=learn]'),('en-topic-food','[data-m=match]'),('en-canh-hoan','[data-m=role]'),('en-canh-hoan','[data-m=chep]'),('en-canh-hoan','#cM'),('en-am-luot','#aG'),('en-am-th','#aG'),('en-dau','[data-b=gau1]'),('en-nhai','#nNew'),('en-doc-r-a2','#dG')]:
        g.evaluate("([r,q])=>{location.hash='x';setTimeout(()=>{document.querySelector('#keptX').click();location.hash=r;setTimeout(()=>{const b=document.querySelector(q);if(b)b.click()},160)},60)}",[r,q]); g.wait_for_timeout(560); chk(r+' '+q); g.evaluate("document.querySelectorAll('.modal-wrap [data-close]').forEach(x=>x.click())")
    g.evaluate("()=>{location.hash='en-canh-cafe'}"); g.wait_for_timeout(200); g.evaluate("App.enWord('charge')"); g.wait_for_timeout(700); chk('the nghia'); g.evaluate("document.querySelectorAll('.modal-wrap [data-close]').forEach(x=>x.click())"); g.evaluate("document.querySelector('#trBtn').click()"); g.wait_for_timeout(250); chk('dai chon dich'); g.evaluate("document.querySelector('#trBtn').click()")
    g.evaluate("En.done('en-canh-cafe','canh:cafe',5,5,{back:['en-canh-cafe','Mua cà phê']})"); g.wait_for_timeout(200); chk('ket qua'); g.evaluate("()=>{En.canh[3].w.forEach(w=>En.add(w.en));En.session(['recommend','popular'])}"); g.wait_for_timeout(200); chk('the on'); g.evaluate("document.querySelector('[data-flip]').click()"); g.wait_for_timeout(100); chk('the on lat'); g.evaluate("location.hash='en-notes'"); g.wait_for_timeout(200); chk('tu da luu')
def en_ready(g): g.evaluate("()=>{location.hash='en'}"); g.wait_for_function("()=>!!window.En&&!!document.querySelector('.en-two')",timeout=20000); g.evaluate("En.dict.whole()")
def ctx(p,w=360,h=740,touch=True,mock=True,**k):
    E=os.environ.get('ENG'); b=getattr(p,E).launch(headless=True) if E else p.chromium.launch(channel='chrome',headless=True)
    c=b.new_context(viewport={'width':w,'height':h},has_touch=touch,service_workers='block',**({} if E=='firefox' else {'is_mobile':touch and w<900}),**k)
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url and ':8770' not in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
    if mock: c.add_init_script(MOCK)
    pg=c.new_page(); pg.errs=[]
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:300]))
    pg.on('console',lambda m:pg.errs.append('console: '+m.text[:200]) if m.type=='error' and 'ERR_FAILED' not in m.text and 'net::' not in m.text else None)
    return b,c,pg
