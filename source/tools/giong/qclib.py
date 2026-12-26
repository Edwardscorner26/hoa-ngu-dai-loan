import sys,os,re,wave,unicodedata; import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from duong import *
from pypinyin import lazy_pinyin, Style
def model(th=4): # may do hoa neu du bo nho trong, khong thi CPU
    import os, glob
    for d in glob.glob(os.path.join(sys.prefix,'Lib','site-packages','nvidia','*','bin')): os.add_dll_directory(d); os.environ['PATH']=d+os.pathsep+os.environ['PATH']
    from faster_whisper import WhisperModel; P=os.path.join(REPO,'ghi-am','models','asr','int8_float16')
    try: m=WhisperModel(P,device='cuda',compute_type='int8_float16'); list(m.transcribe(np.zeros(16000,np.float32),language='zh')[0]); print('may do hoa',flush=True); return m
    except Exception as e: print('CPU:',str(e)[:120],flush=True); return WhisperModel(P,device='cpu',compute_type='int8',cpu_threads=th)
def norm(s): # bo dau thanh, gop cac cap am nguoi Dai Loan hay doc lan
    s=''.join(c for c in unicodedata.normalize('NFD',s) if unicodedata.category(c)!='Mn').lower()
    for x,y in (('zh','z'),('ch','c'),('sh','s'),('ing','in'),('eng','en'),('uo','o'),('r','l'),('n','l')): s=s.replace(x,y)
    return s
def dist(x,y):
    p=list(range(len(y)+1))
    for i,c in enumerate(x):
        q=[i+1]
        for k,d in enumerate(y): q.append(min(q[-1]+1,p[k+1]+1,p[k]+(0 if c==d else .5 if c[:1]==d[:1] or c[-2:]==d[-2:] else 1)))
        p=q
    return p[-1]
DG='零一二三四五六七八九'
def num(s): # 115 -> 一百一十五
    n=int(s)
    if len(s)>5 or (len(s)>1 and s[0]=='0'): return ''.join(DG[int(c)] for c in s)
    if n==0: return '零'
    o='';z=False
    for u,w in ((10000,'萬'),(1000,'千'),(100,'百'),(10,'十'),(1,'')):
        d=n//u; n%=u
        if d: o+=('零' if z else '')+('兩' if d==2 and u>=100 else DG[d])+w; z=False
        elif o and n: z=True
    return o[1:] if o.startswith('一十') else o
def sy(t):
    t=re.sub(r'(\d+)\.(\d+)',lambda m:num(m[1])+'點'+''.join(DG[int(c)] for c in m[2]),t); t=re.sub(r'\d+',lambda m:num(m[0]),t.replace(',',''))
    return [norm(x) for x in lazy_pinyin(re.sub(r'[^\u4e00-\u9fffA-Za-z]','',t),style=Style.NORMAL)]
def rd(p):
    w=wave.open(p); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; r=w.getframerate(); w.close()
    return np.interp(np.arange(0,len(x)/r,1/16000),np.arange(len(x))/r,x).astype(np.float32)
def want(j):
    a=[]
    for t in j['T']:
        if 'z' in t: a+=[norm(q) for q in t['py'].split(' ')]
        else: a+=sy(t.get('c') or t['t'])
    return a
def heard(words): # [(am, bat dau, ket thuc)]
    txt=''.join(w.word for w in words); o=[]
    for w in words:
        s=sy(w.word.strip()); n=len(s)
        for i,q in enumerate(s): o.append((q,w.start+(w.end-w.start)*i/n,w.start+(w.end-w.start)*(i+1)/n))
    s=sy(txt) # doc theo ca cau de chon am dung cho chu da am
    if len(s)==len(o): o=[(a,b,c) for a,(_,b,c) in zip(s,o)]
    return o
cst=lambda a,b:0 if a==b else .5 if a[:1]==b[:1] or a[-2:]==b[-2:] else 1
def align(E,G):
    n,k=len(E),len(G); d=np.zeros((n+1,k+1)); d[:,0]=np.arange(n+1); d[0]=np.arange(k+1)
    for i in range(1,n+1):
        for j in range(1,k+1): d[i,j]=min(d[i-1,j]+1,d[i,j-1]+1,d[i-1,j-1]+cst(E[i-1],G[j-1][0]))
    i,j=n,k; M=[None]*n; ins=[]
    while i or j:
        if i and j and d[i,j]==d[i-1,j-1]+cst(E[i-1],G[j-1][0]): M[i-1]=j-1; i-=1; j-=1
        elif i and d[i,j]==d[i-1,j]+1: i-=1
        else: ins.append((i,j-1)); j-=1
    return M,ins
def f0(x,sr=16000):
    n=int(.04*sr); v=[]; g=np.abs(x).max()
    for a in range(0,len(x)-2*n,int(.015*sr)):
        s=x[a:a+2*n]
        if np.sqrt((s**2).mean())<.12*g: continue
        s=s-s.mean(); c=np.correlate(s,s,'full')[len(s)-1:]; lo,hi=int(sr/400),int(sr/65); q=c[lo:hi]; i=int(q.argmax())
        if q[i]>.45*c[0]: v.append(sr/(i+lo))
    return float(np.median(v)) if len(v)>3 else 0
