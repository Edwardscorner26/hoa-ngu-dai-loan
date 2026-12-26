"""Luyen noi: ghi am (micro gia cua Chrome), nghe lai, tu cham, bi chan micro, may nhan dang gia, roi trang giua chung"""
from lib import *
R=[]
def ck(n,ok,info=''): R.append(bool(ok)); print('OK ' if ok else 'LOI',n,'' if ok else str(info)[:300])
u=serve(); FAKE=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']
SPY="(()=>{const o=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);window.__st=[];navigator.mediaDevices.getUserMedia=async c=>{const s=await o(c);__st.push(s);return s}})()"
SRM="(()=>{window.__say2='';window.SpeechRecognition=window.webkitSpeechRecognition=class{start(){setTimeout(()=>{if(window.__err)this.onerror({error:window.__err});else this.onresult({results:[__say2.split('|').map(t=>({transcript:t}))]});this.onend()},260)}stop(){}abort(){this.onerror({error:'aborted'});this.onend()}}})()"
def page(p,args=FAKE,init='',**k):
    b=p.chromium.launch(channel='chrome',headless=True,args=args); c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,service_workers='block',**k); c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
    c.add_init_script(MOCK); g=c.new_page(); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e)[:200])); g.set_default_timeout(6000)
    if init: g.add_init_script(init)
    g.goto(u+'#home'); g.wait_for_selector('#view h1'); return b,g
LIVE="__st.flatMap(s=>s.getTracks()).filter(t=>t.readyState==='live').length"
with sync_playwright() as p:
    b,g=page(p,init=SPY); J=g.evaluate
    J("location.hash='noi'"); g.wait_for_selector('.item'); ck('danh sach bo cau',J("document.querySelectorAll('.item').length")>=19)
    J(TAPE); J("location.hash='noi-trip-boba'"); g.wait_for_selector('#spR'); n=J("App.speakSet('trip-boba').length"); g.wait_for_timeout(800); ck('tu doc mau',J("__say.length")>=1); g.tap('#spR'); g.wait_for_selector('.rec-b.on'); g.wait_for_timeout(900); ck('dang ghi: co vach am luong, dang dung micro',J("document.querySelector('.spk-m').hidden===false") and J(LIVE)==1); g.tap('#spR'); g.wait_for_selector('#spP'); ck('dung: tha micro ngay',J(LIVE)==0,J(LIVE)); g.wait_for_timeout(300)
    ck('nghe lai duoc',J("async()=>{const a=[];const P=window.Audio;const t=document.querySelector('#spP');let ok=false;const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){this.addEventListener('playing',()=>{ok=true});return pl.call(this)};t.click();await new Promise(r=>setTimeout(r,700));window.Audio=P;return ok}"))
    k=0
    while g.locator('.finish').count()==0 and k<12: k+=1; g.wait_for_timeout(280); (g.tap('[data-r="2"]') if g.locator('[data-r="2"]').count() else (g.tap('#spR'),g.wait_for_timeout(350),g.tap('#spR'),g.wait_for_selector('[data-r="2"]')))
    ck('het bo: luu sao va diem',J("[Core.Store.state.play['noi:trip-boba'].best,Core.Store.state.xp.total>0]")==[3,True],J("Core.Store.state.play"))
    J("location.hash='noi-first'"); g.wait_for_selector('#spR'); g.tap('#spR'); g.wait_for_selector('.rec-b.on'); J("location.hash='home'"); g.wait_for_timeout(500); ck('roi trang giua chung: tha micro',J(LIVE)==0); ck('khong loi trang',not g.errs,g.errs)
    x=J("""()=>[['我要一杯珍珠奶茶。','我要一杯珍珠奶茶'],['一杯六十塊。','一杯60塊錢'],['他是誰？','她是誰'],['一百零五塊','105塊'],['兩百塊','200塊'],['一千五百','1500'],['請再說一次。','請再說一次吧'],['我要一份蛋餅','我要蛋餅'],['你好','再見']].map(x=>App.hearScore(x[0],x[1]).pct)"""); ck('so am: so dem, dong am, thieu chu',x[:7]==[100]*7 and x[7]==67 and x[8]==0,x); b.close()
    b,g=page(p,args=[]); J=g.evaluate; J("location.hash='noi-first'"); g.wait_for_selector('#spR'); g.tap('#spR'); g.wait_for_selector('.notice.warn'); t=J("document.querySelector('.hx').innerText"); ck('khong co micro hoac bi chan: bao ro, van tu cham duoc','icro' in t and g.locator('[data-r="1"]').count()==1,t); b.close()
    b,g=page(p,init=SRM); J=g.evaluate; J("location.hash='noi-trip-boba'"); g.wait_for_selector('.spk-ai'); ck('cham bang may: mac dinh tat',J("document.querySelector('#spM').checked")==False); g.tap('.spk-ai summary'); g.tap('#spM'); zh=J("App.speakSet('trip-boba')[0][0]"); J("z=>{__say2='嗯|'+z}",zh); g.wait_for_timeout(200); g.tap('#spR'); g.wait_for_selector('.spk-r'); ck('may nghe dung: 100%','rõ 100%' in J("document.querySelector('.hx').innerText"),J("document.querySelector('.hx').innerText")); J("z=>{__say2=z.slice(0,2)}",zh); g.tap('#spA'); g.wait_for_timeout(700); ck('may nghe thieu: to do chu chua ro',J("document.querySelectorAll('.spk-r .bad-t').length")>0); J("window.__err='network'"); g.tap('#spA'); g.wait_for_selector('.notice.warn'); ck('mat mang: bao ro','Không nối được máy chủ' in J("document.querySelector('.hx').innerText")); g.reload(); g.wait_for_selector('#spM',state='attached'); ck('nho lua chon',J("document.querySelector('#spM').checked")); ck('khong loi trang (nhan dang)',not g.errs,g.errs); b.close()
    b,g=page(p,init="delete window.MediaRecorder"); J=g.evaluate; J("location.hash='noi-first'"); g.wait_for_selector('.spk-z'); ck('trinh duyet cu: van nghe mau va tu cham',g.locator('[data-r="2"]').count()==1); b.close()
    print('TONG',sum(R),'/',len(R))
