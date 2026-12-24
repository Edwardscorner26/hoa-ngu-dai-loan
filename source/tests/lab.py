"""Pinyin tren trang ghi am voi cau noi thuc te o lab"""
from lib import *
import sys
from pypinyin import pinyin, Style
if len(sys.argv)>1: 
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=sys.argv[1])); threading.Thread(target=s.serve_forever,daemon=True).start(); u='http://127.0.0.1:%d/'%s.server_address[1]
else: u=serve()
Z='''這個結果跟我們上次量的不一樣。
重點是效率要做到百分之九十八以上。
你把開關頻率調到一百千赫看看。
變壓器的圈數比要重新算一下。
電感的電流漣波太大了。
輸出電壓掉得很快。
先把負載降下來再量一次。
這顆電容的耐壓不夠，要換大一點的。
死區時間設太長，效率會變差。
你有沒有看過規格書？
還是用同步整流比較好。
驅動電路的電阻要不要改？
這條線的長度大概是十公分。
溫度升到一百度就要降載。
我覺得是接地的問題。
示波器的探棒要先校正。
波形上面有一個很大的突波。
漏感太大，所以電壓尖峰壓不下來。
三相的電流不平衡。
A相的上臂開關先導通。
你明天可以把數據整理好給我嗎？
鐵芯的損耗佔了一半以上。
模擬跟實測差了百分之五。
控制器的取樣頻率要跟開關頻率同步。
行不行？不行的話我們再討論。
老師說下個禮拜要報告。
他應該還在實驗室裡。
這塊板子的佈線要重畫。
銅箔的厚度是兩盎司。
輕載的時候會進入跳頻模式。
軟切換可以降低切換損失。
諧振頻率落在一百四十千赫附近。
增益不夠，所以要調匝數比。
倒過來接就會燒掉。
為什麼溫升這麼高？
因為散熱片太小了。
功率因數校正電路的輸入電流要跟電壓同相。
地線要接好，不然雜訊會很大。
這個參數要怎麼設定？
把電源關掉再拔探棒。
差模跟共模雜訊要分開看。
繞線的方式會影響寄生電容。
得到的波形跟理論一樣。
他長得很高。
空載損耗大概零點五瓦。'''.split('\n')
norm=lambda s:s.lower().replace('ü','v')
M={'ā':'a1','á':'a2','ǎ':'a3','à':'a4','ē':'e1','é':'e2','ě':'e3','è':'e4','ī':'i1','í':'i2','ǐ':'i3','ì':'i4','ō':'o1','ó':'o2','ǒ':'o3','ò':'o4','ū':'u1','ú':'u2','ǔ':'u3','ù':'u4','ǖ':'v1','ǘ':'v2','ǚ':'v3','ǜ':'v4'}
def num(s):
    t='5'; o=''
    for ch in s.lower():
        if ch in M: o+=M[ch][0]; t=M[ch][1]
        elif ch.isalpha(): o+='v' if ch=='ü' else ch
    return o+t
L=[dict(s=i*2,e=i*2+2,zh=z,vi='x',en='x') for i,z in enumerate(Z)]
with sync_playwright() as p:
    b,c,g=ctx(p); g.goto(u+'#rec'); g.wait_for_selector('#view h1')
    g.evaluate("""async L=>{const o=await new Promise(r=>{const q=indexedDB.open('hoa-ngu-ghi-am',1);q.onsuccess=()=>r(q.result)});await new Promise(r=>{const t=o.transaction('recs','readwrite');t.objectStore('recs').put({id:'r-a',title:'Lab',name:'a',created:1,duration:90,lines:L,gl:{},my:[]});t.oncomplete=r})}""",L)
    g.evaluate("location.hash='rec-r-a'"); g.wait_for_selector('.rl-zh'); g.wait_for_timeout(500)
    D=g.evaluate("[...document.querySelectorAll('.rl-zh')].map(e=>{const l=e.closest('[data-i]')||e.parentElement;const p=l.querySelector('.rl-py');return [e.innerText.replace(/\\n/g,''),p?p.innerText:'',[...e.querySelectorAll('rt')].map(x=>x.innerText).join(' '),e.innerHTML.slice(0,400)]})"); b.close()
n=0; bad=0
for z,d in zip(Z,D):
    py=(d[1] or d[2]).replace("'",' '); sy=[x for x in (num(w) for w in __import__('re').split(r'[^A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+',py) if w)]
    hz=[x for x in z if '\u4e00'<=x<='\u9fff']; ref=[norm(r[0]) for r,ch in zip(pinyin(z,style=Style.TONE3,neutral_tone_with_five=True,errors=lambda x:[[y] for y in x]),z) if '\u4e00'<=ch<='\u9fff']
    if n==0: print('mau:',d[1][:80],'|',d[2][:80])
    sy=[x for x in sy if x[:-1] not in('a',) or 'A' not in z][:]
    if len(sy)!=len(hz): print('?? khac do dai',z,len(sy),len(hz),py[:120]); continue
    n+=len(hz); df=[f'{h}:{a}/{r}' for h,a,r in zip(hz,sy,ref) if a!=r and '5' not in (a[-1],r[-1])]; bad+=len(df)
    if df: print(z,' '.join(df))
print(n,'am tiet, khac tham chieu',bad)
