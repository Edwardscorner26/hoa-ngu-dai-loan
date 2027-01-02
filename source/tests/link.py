"""Di theo moi link trong trang: link.py zh, link.py en. Bao link tra ve trang khac, trang trong, khong thay (khoang 70 giay moi ben)"""
import sys
from lib import *
side=sys.argv[1]
with sync_playwright() as p:
    u=serve(); b,c,g=ctx(p,1100,900,touch=False); g.goto(u+'#home'); g.wait_for_selector('#view h1'); g.wait_for_timeout(700); J=g.evaluate
    if side=='en': en_ready(g)
    J("Dict.load()"); g.wait_for_function("()=>Dict.ready",timeout=40000)
    r=J("""async seed=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),seen=new Set(seed),q=[...seed],bad=[],from={},t0=Date.now();let n=0,fam={};
      while(q.length&&Date.now()-t0<60000){const h=q.shift(),f=h.replace(/-.*/,'').slice(0,20)+(h.split('-').length);fam[f]=(fam[f]||0)+1;if(fam[f]>14)continue;
        location.hash='x';await W(15);const k=document.querySelector('#keptX');k&&k.click();location.hash=h;await W(70);n++;
        const now=decodeURIComponent(location.hash.slice(1)),want=decodeURIComponent(h),v=document.querySelector('#view'),tx=v.innerText.trim();
        if(now!==want)bad.push(h+' -> '+now+'  (tu '+from[h]+')');else if(/^[wc]-/.test(h)&&/^[wc]-/.test(from[h]||'')){/* tu dien tro sang tu hiem, chu hiem: khong phai link cua trang */}else if(tx.length<30)bad.push(h+' rong (tu '+from[h]+')');else if(/^Không (tìm )?thấy|chưa có trong từ điển|không có trang/i.test(tx))(h==='w-555a'||bad.push(h+' khong thay (tu '+from[h]+')')) /* 啚: chi la bo phan cua chu, tu dien khong co */;
        document.querySelectorAll('#view a[href^="#"],nav a[href^="#"],header a[href^="#"]').forEach(a=>{const x=a.getAttribute('href').slice(1);if(x&&!seen.has(x)){seen.add(x);from[x]=h;q.push(x)}})}
      return {n,tong:seen.size,bad}}""",['en','en-path','en-dict','en-canh','en-topics'] if side=='en' else ['home','path','more','dict','topics','doi','mau','am','hv','review','rec','account','prefs'])
    print(side,r['n'],'trang,',r['tong'],'link'); print('\n'.join(r['bad'][:25])); print(g.errs[:5])
    b.close(); sys.exit(1 if r['bad'] or g.errs else 0)
