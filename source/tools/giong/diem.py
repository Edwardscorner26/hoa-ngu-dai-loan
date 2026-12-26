"""Cham lai cac ban thu tu chu may da nghe: hieu so, gio, phan tram, tieng dem; them do lech thanh dieu."""
import re
from qclib import norm,num,DG
from pypinyin import lazy_pinyin,Style
def cn(t):
    t=t.replace('：',':').replace('％','%').replace(',','')
    t=re.sub(r'(?i)bye[\s-]*bye\.?','掰掰',t); t=re.sub(r'(?i)\bok\b','OK',t)
    t=re.sub(r'(?i)(^|[^A-Za-z])(a|eh|ei)(?![A-Za-z])',lambda m:m[1]+'欸',t); t=re.sub('[耶诶誒ㄟ]','欸',t); t=t.replace('拜拜','掰掰').replace('呀','啊').replace('囉','喔').replace('噢','喔').replace('哦','喔')
    t=re.sub(r'(\d+)(?:\.(\d+))?%',lambda m:'百分之'+num(m[1])+('點'+''.join(DG[int(c)] for c in m[2]) if m[2] else ''),t)
    t=re.sub(r'(\d+):(\d+)',lambda m:num(m[1])+'點'+(num(str(int(m[2]))) if int(m[2]) else ''),t)
    t=re.sub(r'(\d+)\.(\d+)',lambda m:num(m[1])+'點'+''.join(DG[int(c)] for c in m[2]),t)
    t=re.sub(r'\d+',lambda m:num(m[0]),t); return re.sub(r'[^\u4e00-\u9fffA-Za-z]','',t)
def seq(t): # [(am, thanh)]
    o=[]
    for a in lazy_pinyin(cn(t),style=Style.TONE3,neutral_tone_with_five=True):
        m=re.match(r'^([a-züv]+)([1-5])$',a); o.append((norm(m[1]),int(m[2])) if m else (norm(a),0))
    return o
def cmp_(A,B): # lech am, so cho cung am nhung khac thanh
    n,m=len(A),len(B); f=[[0]*(m+1) for _ in range(n+1)]
    for i in range(n+1): f[i][0]=i
    for k in range(m+1): f[0][k]=k
    def c(x,y):
        if x[0]==y[0]: return .02 if x[1]!=y[1] and 5 not in (x[1],y[1]) and 0 not in (x[1],y[1]) else 0
        return .5 if x[0][:1]==y[0][:1] or x[0][-2:]==y[0][-2:] else 1
    for i in range(1,n+1):
        for k in range(1,m+1): f[i][k]=min(f[i-1][k]+1,f[i][k-1]+1,f[i-1][k-1]+c(A[i-1],B[k-1]))
    i,k,t,s=n,m,[],0.
    while i or k:
        if i and k and abs(f[i][k]-(f[i-1][k-1]+c(A[i-1],B[k-1])))<1e-9:
            q=c(A[i-1],B[k-1]); s+=q if q>.1 else 0
            if q==.02: t.append((A[i-1],B[k-1]))
            i-=1; k-=1
        elif i and abs(f[i][k]-(f[i-1][k]+1))<1e-9: s+=1; i-=1
        else: s+=1; k-=1
    return s,t
def alt(p): # cac cach viet khac cua cung cau
    o=[p]
    m=re.sub('([一二三四五六七八九十百點零]+)趴',r'百分之\1',p)
    if m!=p: o.append(m)
    if '點半' in p: o.append(p.replace('點半','點五'))
    if '分' in p and '點' in p: o.append(re.sub('(點[一二三四五六七八九十]+)分',r'\1',p))
    m=re.sub('([一二三四五六七八九兩])百([一二三四五六七八九])(?![十百千萬一二三四五六七八九])',r'\1百\2十',p)
    if m!=p: o.append(m)
    m=re.sub('([一二三四五六七八九兩])千([一二三四五六七八九])(?![十百千萬一二三四五六七八九])',r'\1千\2百',p)
    if m!=p: o.append(m)
    m=re.sub('([一二三四五六七八九兩])萬([一二三四五六七八九])(?![十百千萬一二三四五六七八九])',r'\1萬\2千',p)
    if m!=p: o.append(m)
    return o
def judge(p,h):
    # may nghe hay viet so bang chu so: thu ca cach doc tung chu so (207 = 二零七), khong chi 兩百零七
    V=[h]+([re.sub(r'\d{3,}',lambda m:''.join(DG[int(c)] for c in m[0]),h)] if re.search(r'\d{3}',h) else []); best=None
    for q,B in [(q,seq(v)) for q in alt(p) for v in V]:
        A=seq(q); s,t=cmp_(A,B); r=(s/max(1,len(A)),len(t)/max(1,len(A)),t)
        if best is None or r[0]+.2*r[1]<best[0]+.2*best[1]: best=r
    return best
