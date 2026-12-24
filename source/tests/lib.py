import http.server, threading, functools, sys, os, json
from playwright.sync_api import sync_playwright
ROOT=os.environ.get('SITE',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','dist','site'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def serve():
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start(); return 'http://127.0.0.1:%d/'%s.server_address[1]
MOCK='''(()=>{const log=window.__say=[];let q=[],cur=null,t=0;
class U{constructor(x){this.text=x;this.rate=1;this.lang='';this.voice=null}}
window.SpeechSynthesisUtterance=U;
const run=()=>{if(cur||!q.length)return;cur=q.shift();const u=cur;log.push({t:Date.now(),text:u.text,rate:u.rate,hash:location.hash});u.onstart&&u.onstart();t=setTimeout(()=>{cur=null;u.onend&&u.onend({});run()},Math.max(60,u.text.length*(window.__ms||60)/u.rate))};
const S={getVoices:()=>[{name:'Mock TW',lang:'zh-TW',voiceURI:'mock-tw',localService:true},{name:'Mock CN',lang:'zh-CN',voiceURI:'mock-cn',localService:true}],
speak(u){q.push(u);setTimeout(run,0)},cancel(){const all=(cur?[cur]:[]).concat(q);cur=null;q=[];clearTimeout(t);all.forEach(u=>setTimeout(()=>u.onerror&&u.onerror({error:'canceled'}),0))},pause(){},resume(){},get speaking(){return !!cur},get pending(){return q.length>0},onvoiceschanged:null,addEventListener(){}};
Object.defineProperty(window,'speechSynthesis',{value:S,configurable:true});})();'''
def ctx(p,w=360,h=740,touch=True,mock=True,**k):
    E=os.environ.get('ENG'); b=getattr(p,E).launch(headless=True) if E else p.chromium.launch(channel='chrome',headless=True)
    c=b.new_context(viewport={'width':w,'height':h},has_touch=touch,service_workers='block',**({} if E=='firefox' else {'is_mobile':touch and w<900}),**k)
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url and ':8770' not in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
    if mock: c.add_init_script(MOCK)
    pg=c.new_page(); pg.errs=[]
    pg.on('pageerror',lambda e:pg.errs.append(str(e)[:300]))
    pg.on('console',lambda m:pg.errs.append('console: '+m.text[:200]) if m.type=='error' and 'ERR_FAILED' not in m.text and 'net::' not in m.text else None)
    return b,c,pg
