"""O tra tu ben tieng Hoa: kho tu cua khoa hoc tim duoc bang chu Han, pinyin, nghia Viet, Anh, Han Viet; am Han Viet cua 計畫; link tu dien Anh sang dung tu"""
from lib import *
u=serve(); R=[]
def ok(n,t,i=''): R.append(bool(t)); print('OK ' if t else 'LOI',n,'' if t else i)
with sync_playwright() as p:
    b,c,g=ctx(p,390,844); J=g.evaluate; g.goto(u+'#home'); g.wait_for_selector('#view h1'); J("Dict.load()"); g.wait_for_function("()=>Dict.ready",timeout=40000); J("Dict.whole()"); g.wait_for_function("()=>Dict.full",timeout=60000); J("Dict.prepare(true)"); g.wait_for_function("()=>Dict.idx",timeout=60000)
    J("location.hash='dict'"); g.wait_for_selector('#dq')
    def tra(q): g.fill('#dq',q); g.wait_for_timeout(260); return J("[...document.querySelectorAll('#dres .drow')].slice(0,14).map(x=>[x.querySelector('.d-w').textContent,x.querySelector('.d-hv').textContent,x.querySelector('.d-vi').textContent])")
    def co(q,w):
        r=tra(q); return any(x[0]==w for x in r),r[:5]
    for q,w in [('chu kỳ làm việc','責任週期'),('chu ky lam viec','責任週期'),('lianbo','漣波'),('ripple','漣波'),('dead time','死區時間'),('學姊','學姊'),('xuejie','學姊'),('thời gian chết','死區時間'),('kế hoạch','計畫'),('bảng cắm thử mạch','麵包板'),('điện trở','電阻'),('xe buýt','公車'),('hiệu suất','效率')]: t,i=co(q,w); ok(f'tra "{q}" ra {w}',t,i)
    r=tra('計畫'); ok('計畫: noi nghia, khong chi ghi bien the',r and 'kế hoạch' in r[0][2] and r[0][1]=='KẾ HOẠCH',r[:2])
    r=tra('ripple'); ok('漣波 dung tren Ripple tien ao',r and r[0][0]=='漣波',r[:3])
    g.fill('#dq','死區時間'); g.wait_for_timeout(300); t=g.inner_text('#dres'); ok('tu cua khoa hoc khong bi goi la cau','Phân tích câu' not in t and 'TỬ KHU THỜI GIAN' in t,t[:200])
    g.fill('#dq','我的計畫很難'); g.wait_for_timeout(300); ok('ca cau van tach tu','Phân tích câu' in g.inner_text('#dres'))
    g.fill('#dq','zzqqx'); g.wait_for_timeout(300); ok('khong co thi noi khong thay','Không tìm thấy' in g.inner_text('#dres'),g.inner_text('#dres')[:100])
    g.click('#dq'); tra('ripple'); g.click('#dres .drow'); g.wait_for_timeout(500); ok('bam vao mo trang cua tu','漣波' in g.inner_text('#wbody'),g.inner_text('#view')[:120])
    en_ready(g); J("location.hash='en-w-current'"); g.wait_for_selector('.ew a[href^="#w-"]',timeout=15000); g.click('.ew a[href^="#w-"]'); g.wait_for_timeout(700); ok('link tu dien Anh sang tu dien Trung dung tu','電流' in (g.inner_text('#wbody') if g.query_selector('#wbody') else ''),J('location.hash'))
    J("location.hash='dict'"); g.wait_for_selector('#dq'); r=[(q,h) for q,h in [('冷水','LÃNH THUỶ'),('絲綢','TI TRÙ'),('獎狀','TƯỞNG TRẠNG'),('長大','TRƯỞNG ĐẠI'),('銀行','NGÂN HÀNG'),('音樂','ÂM NHẠC')] if not any(x[0]==q and x[1].startswith(h) for x in tra(q))]; ok('am Han Viet: khong lay am Nom, chu nhieu am dung theo tu',not r,[(q,tra(q)[:1]) for q,_ in r])
    ok('khong loi script',not g.errs,g.errs[:4]); b.close()
print('%d/%d'%(sum(R),len(R))); sys.exit(0 if all(R) else 1)
