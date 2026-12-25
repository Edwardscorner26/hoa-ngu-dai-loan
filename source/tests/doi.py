"""Khu Ngoai doi: doi.py data | drill k n | live | ear
   data   noi dung: nghia khong trung, chu can bat co trong cau, gia de nham, tieng thu san du bai
   drill  tap het moi cau cua 17 tinh huong    live  chay that (micro gia, khong micro, roi trang)    ear  nghe gia, nuot chu, giong, y, doi chieu"""
from lib import *
import sys
R=[]
def ck(n,ok,info=''): R.append(bool(ok)); print('OK ' if ok else 'LOI',n,'' if ok else str(info)[:400])
u=serve(); what=sys.argv[1]
DATA="""()=>{const o=[],P=App.clip.plain;DOI.scenes.forEach(s=>{if(!App.scene(s.scene))o.push(s.id+' thieu canh');s.l.forEach((x,i)=>{const t=s.id+'.'+i;if(!App.NPC[x.who||s.npc])o.push(t+' thieu nguoi');if(new Set([x.v].concat(x.w)).size!==3)o.push(t+' nghia trung');x.k.forEach(k=>{if(!P(x.s).includes(k))o.push(t+' chu can bat khong co trong cau '+k)});if(x.y.length!==2||x.y.some(y=>!y[0]||!y[1]))o.push(t+' cach dap');if(!x.b)o.push(t+' thieu cau sach')})});
DOI.pairs.forEach((p,i)=>{if(p.length!==5||p.some(z=>!z))o.push('cap '+i)});DOI.bits.forEach(b=>{if(b.length!==5||!b[3].length)o.push('chu '+b[0])});
DOI.price.forEach(p=>{for(let k=0;k<20;k++){const m=App.mixUp(p[1]);if(m.length!==3||m.includes(p[1])||new Set(m).size!==3)o.push('gia '+p[1]+' '+m)}});
const un=new Set();App.doiLines().forEach(x=>Core.segment(P(x[2])).forEach(y=>{if(y.han&&!y.known)un.add(y.w+' '+P(x[2]))}));DOI.scenes.forEach(s=>s.l.forEach(x=>x.k.concat(s.zh).forEach(z=>Core.segment(z).forEach(y=>{if(y.han&&!y.known)un.add(y.w+' '+z)}))));un.forEach(x=>o.push('thieu tu '+x));
const L=App.doiLines(),miss=L.filter(x=>!App.clip.has(App.clip.key(x[1],x[2])));return [o,L.length,miss.length,miss.slice(0,5).map(x=>x.join(' '))]}"""
FAKE=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']
def page(p,args=FAKE,w=390,h=844,init=''):
    b=p.chromium.launch(channel='chrome',headless=True,args=args); c=b.new_context(viewport={'width':w,'height':h},has_touch=w<1000,is_mobile=w<700,service_workers='block'); c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
    c.add_init_script(MOCK+"window.__ms=6;(()=>{const m=navigator.mediaDevices;if(!m)return;const o=m.getUserMedia.bind(m);window.__st=[];m.getUserMedia=async c=>{const s=await o(c);__st.push(s);return s}})();"+init); g=c.new_page(); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e)[:250])); g.set_default_timeout(7000); g.goto(u+'#home'); g.wait_for_selector('#view h1'); return b,g
LIVE="__st.flatMap(s=>s.getTracks()).filter(t=>t.readyState==='live').length"
with sync_playwright() as p:
    if what=='data':
        b,g=page(p); r=g.evaluate(DATA); ck('noi dung sach',not r[0],r[0][:8]); ck('tieng thu san du cho moi cau (%d)'%r[1],r[2]==0,(r[2],r[3])); ck('khong loi trang',not g.errs,g.errs); b.close()
    if what=='drill':
        k,n=int(sys.argv[2]),int(sys.argv[3]); b,g=page(p); g.evaluate("Core.local.set('hn-doi','{\"n\":0,\"r\":1}')"); g.reload(); g.wait_for_selector('#view h1')
        r=g.evaluate("""async([k,n])=>{const $=s=>document.querySelector(s),w=ms=>new Promise(r=>setTimeout(r,ms)),out=[];let c=0;const until=async s=>{for(let i=0;i<120;i++){if($(s))return true;await w(20)}out.push('khong thay '+s+' @'+location.hash);return false};
 for(const s of DOI.scenes.filter((x,i)=>i%n===k)){location.hash='doi-'+s.id;if(!await until('.doi-go'))continue;$('.doi-go [data-m=drill]').click();let j=0;
  for(const x of s.l){if(!await until('.pk'))break;const B=[...document.querySelectorAll('.pk')];if(B.length!==3)out.push(s.id+' so lua chon '+B.length);if(j++%3===0){B.find(b=>b.innerText.trim()===x.w[0]).click();if($('#sX'))out.push(s.id+' nhan dap an sai')}B.find(b=>b.innerText.trim()===x.v).click();if(!await until('#sX'))break;if(/undefined|NaN/.test($('#sS').innerText))out.push(s.id+' chu hong');$('#sX').click();if(!await until('#sA'))break;$('#sA').click();if(document.querySelectorAll('.ans-i').length!==2)out.push(s.id+' cach dap');await w(20);if(document.documentElement.scrollWidth>innerWidth+1)out.push(s.id+' tran ngang');$('[data-r="2"]').click();c++}
  if(!await until('.finish'))continue;const q=Core.Store.state.play['doi:'+s.id];if(!q||!q.best)out.push(s.id+' khong luu')}return [c,out]}""",[k,n]); ck('tap %d cau, khong loi'%r[0],not r[1] and r[0]>0,r[1][:6]); ck('khong loi trang',not g.errs,g.errs); b.close()
    if what=='live':
        b,g=page(p); J=g.evaluate; J("location.hash='doi-taxi2'"); g.wait_for_selector('[data-m=live]'); g.tap('[data-m=live]'); g.wait_for_selector('.lv-big.go',timeout=9000); ck('chay that: co tieng on, micro dang mo',J('App.noise.on()') and J(LIVE)==1,J(LIVE)); n=J("DOI.scenes.find(s=>s.id==='taxi2').l.length")
        for i in range(n): g.wait_for_selector('.lv-big.go',timeout=9000); g.wait_for_timeout(1150); g.tap('#lvN'); g.wait_for_timeout(600)
        g.wait_for_selector('.talk'); ck('xong: tha micro, tat tieng on',J(LIVE)==0 and not J('App.noise.on()'),J(LIVE)); ck('ban ghi cua tung luot',J("document.querySelectorAll('[data-my]').length")==n,J("document.querySelectorAll('[data-my]').length")); g.tap('#rA'); g.wait_for_timeout(1500); ck('phat ca cuoc noi chuyen',J("!!document.querySelector('.talk li.now')")); g.evaluate("document.querySelector('#rE').click()"); g.wait_for_selector('.big-stars'); ck('luu ba sao',J("Core.Store.state.play['doi:taxi2'].best")==3); ck('khong loi trang',not g.errs,g.errs)
        J("location.hash='doi-lab'"); g.wait_for_selector('[data-m=live]'); g.tap('[data-m=live]'); g.wait_for_selector('.lv-big.go',timeout=9000); J("location.hash='home'"); g.wait_for_timeout(900); k=J('__say.length'); g.wait_for_timeout(2500); ck('roi trang giua chung: tha micro, tat on, khong noi tiep',J(LIVE)==0 and not J('App.noise.on()') and J('__say.length')==k,[J(LIVE),J('App.noise.on()'),J('__say.length')-k])
        J("location.hash='doi-cvs'"); g.wait_for_selector('[data-m=drill]'); g.tap('[data-m=drill]'); g.wait_for_selector('.pk'); g.wait_for_timeout(300); J("[...document.querySelectorAll('.pk')].find(b=>b.innerText.trim()===DOI.scenes[0].l[0].v).click()"); g.tap('#sX'); g.wait_for_selector('#spR'); g.tap('#spR'); g.wait_for_selector('.rec-b.on'); g.wait_for_timeout(700); g.tap('#spR'); g.wait_for_selector('#spP'); ck('tap tung cau: ghi, nghe lai duoc',J(LIVE)==0); g.tap('#dX'); g.wait_for_selector('[data-m=drill]'); ck('thoat ra: tat tieng on',not J('App.noise.on()')); ck('khong loi trang',not g.errs,g.errs); b.close()
        b,g=page(p,args=[]); J=g.evaluate; J("location.hash='doi-taxi2'"); g.wait_for_selector('[data-m=live]'); g.tap('[data-m=live]')
        for i in range(n): g.wait_for_selector('.lv-big.go',timeout=9000); g.tap('#lvN'); g.wait_for_timeout(350)
        g.wait_for_selector('.talk'); ck('khong co micro: van chay het',J("document.querySelectorAll('.talk li').length")==n); ck('khong loi trang (khong micro)',not g.errs,g.errs); b.close()
    if what=='ear':
        b,g=page(p); J=g.evaluate; J(ADV)
        for r in ('gia','nuot','giong','y','cap'):
            J("r=>{location.hash='x';setTimeout(()=>{location.hash='doi-'+r},0)}",r); g.wait_for_selector('#eG,#pQ'); J("document.querySelector('#eG,#pQ').click()"); g.wait_for_selector('.pk'); n=0; bad=0
            while J("__adv()") and n<60: n+=1; bad+=J("document.querySelectorAll('.pk').length>0&&(()=>{const t=[...document.querySelectorAll('.pk')].map(x=>x.innerText.trim());return new Set(t).size!==t.length})()"); g.wait_for_timeout(15)
            ck('do tai '+r,J("!!document.querySelector('.finish')") and not bad and J("r=>!!Core.Store.state.play['doi:'+r]",r),(n,bad))
        J("location.hash='doi-chu'"); g.wait_for_selector('.bit'); ck('chu nho',J("document.querySelectorAll('.bit').length")==J('DOI.bits.length')); J("location.hash='doi'"); g.wait_for_selector('#dList'); J("document.querySelector('[data-c=truong]').click()"); ck('loc tinh huong',J("[...document.querySelectorAll('#dList .trip')].filter(x=>!x.hidden).length")==2); J("location.hash='noi-doi-cvs'"); g.wait_for_selector('.spk-z'); ck('noi duoi',J("App.speakSet('doi-cvs').length")>=10); ck('khong loi trang',not g.errs,g.errs); b.close()
    print('TONG',sum(R),'/',len(R))
