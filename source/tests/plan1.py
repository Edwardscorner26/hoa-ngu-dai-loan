"""Lich nhac, chuoi ngay, giong doc den cham, cau dieu chuyen"""
from lib import *
u=serve(); R=[]
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
from urllib.parse import urlparse,parse_qs
with sync_playwright() as p:
    b,c,g=ctx(p);
    g.goto(u+'#home'); g.wait_for_selector('#view h1')
    def plan(days,time,mins,now):
        g.evaluate("""([d,t,m,n])=>{const R=window.__RD||(window.__RD=Date);const off=new R(n).getTime()-R.now();window.Date=class extends R{constructor(...a){a.length?super(...a):super(R.now()+off)}static now(){return R.now()+off}};Core.Store.state.plan={target:'A',examDate:'',minutes:m,days:d,time:t,tz:'Asia/Taipei',savedAt:1};location.hash='home'}""",[days,time,mins,now]); g.wait_for_timeout(80); g.evaluate("location.hash='plan'"); g.wait_for_selector('#icsBtn')
        q=parse_qs(urlparse(g.get_attribute('a[href*=calendar]','href')).query); g.evaluate("window.__f=null;URL.createObjectURL=b=>{b.text().then(t=>window.__f=t);return 'blob:x'};HTMLAnchorElement.prototype.click=()=>{}"); g.evaluate("document.querySelector('#icsBtn').click()"); g.wait_for_timeout(100); return q['dates'][0],g.evaluate('__f')
    d,f=plan([1,3,5],'20:00',30,'2026-12-24T10:00:00'); ck('luu thu Nam, hoc T2-T4-T6: buoi dau la thu Sau',d.startswith('20261225T200000/20261225T203000') and 'DTSTART;TZID=Asia/Taipei:20261225T200000' in f,d)
    d,f2=plan([1,3,5],'23:30',60,'2026-12-25T10:00:00'); ck('hoc qua nua dem',d=='20261225T233000/20261226T003000',d); uid=lambda s:[l for l in s.split('\r\n') if l.startswith('UID')][0]; seq=lambda s:int([l for l in s.split('\r\n') if l.startswith('SEQ')][0][9:]); ck('doi lich: cung ma, so thu tu tang',uid(f)==uid(f2) and seq(f2)>seq(f)>0,(uid(f),seq(f),seq(f2)))
    s=g.evaluate("""()=>{const S=Core.Store.state;S.plan.days=[1,3,5];S.days={};['2026-12-25','2026-12-23','2026-12-21','2026-12-18'].forEach(d=>S.days[d]=1);const a=App.streak();delete S.days['2026-12-23'];const b=App.streak();S.plan=null;S.days={'2026-12-25':1,'2026-12-23':1};return [a,b,App.streak()]}"""); ck('chuoi ngay bo qua ngay nghi',s==[4,1,1],s)
    b.close()
    # giong den cham, khong co su kien voiceschanged
    b,c,g=ctx(p); g.add_init_script("(()=>{const S=speechSynthesis,o=S.getVoices,t0=Date.now();S.getVoices=()=>Date.now()-t0<2600?[]:o()})()"); g.goto(u+'#listen'); g.wait_for_timeout(1900); a=g.evaluate("[Core.Speech.available(),document.querySelector('#voiceNote').innerText.slice(0,30)]"); g.wait_for_timeout(2200); d=g.evaluate("[Core.Speech.available(),document.querySelector('#voiceNote').innerText]"); ck('giong den cham van nhan, thong bao tu mat',not a[0] and d[0] and 'Không tìm thấy' not in d[1],(a,d))
    r=g.evaluate("[Core.pinyinOf('聽說你要調職到台北總公司'),EXAMS.some(e=>JSON.stringify(e).includes('調職到台北'))]"); ck('調職 doc diao',"diào zhí" in r[0] and r[1],r)
    g.goto(u+'#dict'); g.fill('#dq','電壓'); g.wait_for_selector('.drow'); ck('dien thoai: an loi gioi thieu khi dang tra',not g.is_visible('.dict-head p')); g.fill('#dq',''); g.wait_for_timeout(300); ck('xoa o tra thi hien lai',g.is_visible('.dict-head p'))
    ck('khong loi trang',not g.errs,g.errs); print('TONG',sum(R),'/',len(R)); b.close()
