"""cat.py [GIAY] : cat tung cum theo KHOANG LANG that, gan doan tieng voi tung cau bang quy hoach dong, roi nghe lai rieng tung cau da cat.
Ket qua: viec/cl/<khoa>~<cum>.wav + viec/cand.json {khoa:[{f,e1,e2,f0,d,h}]}. Chay lai thi lam tiep."""
import sys,os,json,time,glob; sys.dont_write_bytecode=True; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from qclib import *
from voices import V
LIM=float(sys.argv[1]) if len(sys.argv)>1 else 55; J={j['k']:j for f in ('jobs','moc') if os.path.exists(D(f+'.json')) for j in json.load(open(D(f+'.json'),encoding='utf-8'))}; cf=D('cand.json'); S=json.load(open(cf,encoding='utf-8')) if os.path.exists(cf) else {'seen':[],'c':{}}; seen=set(S['seen']); K=S['c']; t0=time.time(); m=None; N=0
FR=220 # 10 ms
def runs(x): # doan co tieng, cach nhau >= 90 ms
    n=len(x)//FR; e=np.sqrt((x[:n*FR].reshape(n,FR)**2).mean(1)); th=max(.018*np.percentile(e,97)*1.6,1e-4*3); on=e>th; o=[]; i=0
    while i<n:
        if on[i]:
            j=i
            while j<n and (on[j] or on[j:j+9].any()): j+=1
            if j-i>=5 and e[i:j].max()>.09*np.percentile(e,97): o.append([i,j])
            i=j
        else: i+=1
    return o,e
def tr(x,words=False):
    s,_=m.transcribe(x,language='zh',beam_size=5,initial_prompt='以下是台灣人的日常對話，使用繁體中文。',condition_on_previous_text=False,word_timestamps=words); return list(s)
from diem import judge,alt,cn,seq
def ev(a,b,g): return min([dist(a,g)]+[dist(q,g) for q in b])/max(1,len(b[0]))
C={int(f.split('chunks')[1].split('.')[0]):json.load(open(f,encoding='utf-8')) for f in glob.glob(D('chunks*.json'))}
todo=[(rn,i) for rn in sorted(C) for i in range(len(C[rn])) if f'{rn}_{i}' not in seen and os.path.exists(D('ch',f'{rn}_{i}.wav')) and time.time()-os.path.getmtime(D('ch',f'{rn}_{i}.wav'))>2]
for rn,i in todo:
    if time.time()-t0>LIM: break
    if m is None: m=model()
    r,ks=C[rn][i]; p=D('ch',f'{rn}_{i}.wav'); w=wave.open(p); raw=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; w.close(); R,env=runs(raw); seen.add(f'{rn}_{i}'); N+=1
    if not R: continue
    G=heard([q for z in tr(rd(p),True) for q in z.words]); B=[[] for _ in R]
    X=[[] for _ in R]
    for gi,(q,a,b) in enumerate(G): # am nao thuoc doan nao: trung nhau nhieu nhat, khong trung thi gan nhat
        a*=100; b*=100; ov=[min(b,z[1])-max(a,z[0]) for z in R]; o_=int(np.argmax(ov)); B[o_].append(q); X[o_].append(gi)
    def low(t0,t1): # diem im nhat trong khoang (giay)
        a,b=int(max(0,t0)*100),int(min(len(env)/100,t1)*100)
        return (a+int(np.argmin(np.convolve(env[a:b],np.ones(3)/3,'same'))))*FR if b-a>3 else int((t0+t1)/2*22050)
    E=[(want(J[k]),[sy(q) for q in alt(J[k]['p'])]) for k in ks]; n,M=len(ks),len(R); INF=9e9; f=np.full((n+1,M+1),INF); bk={}; f[0,:]=[.02*z for z in range(M+1)]
    for a in range(1,n+1):
        for z in range(1,M+1):
            best=(f[a,z-1]+(.3 if B[z-1] else .02),None) if f[a,z-1]<INF else (INF,None)
            for y in range(max(0,z-6),z): # cau a gom cac doan y..z-1
                if f[a-1,y]>=INF: continue
                c=f[a-1,y]+ev(E[a-1][0],E[a-1][1],[q for u in B[y:z] for q in u])
                if c<best[0]: best=(c,y)
            f[a,z],bk[a,z]=best[0],best[1]
    a,z=n,M; cut=[None]*n
    while a>0 and z>0:
        y=bk.get((a,z))
        if y is None: z-=1; continue
        cut[a-1]=(y,z-1); a-=1; z=y
    for k,cc,(A,Bb) in zip(ks,cut,E):
        if cc is None or k[:3]=='moc': continue
        y,z=cc; g=[q for u in B[y:z+1] for q in u]; e1=ev(A,Bb,g)
        gi=[u for w_ in X[y:z+1] for u in w_]; s0=R[y][0]*FR; s1=R[z][1]*FR; hardA=hardB=False
        if e1>.12 and gi: # dinh cau ben canh: tim dung am dau, am cuoi cua cau nay roi cat o cho im nhat gan do
            MM,_=align(A,[G[u] for u in gi]); got=[gi[u] for u in MM if u is not None]
            if len(got)>=max(1,.6*len(A)):
                a0,b0=min(got),max(got)
                if a0>gi[0]: s0=max(s0,low(G[a0-1][2]-.08,G[a0][1]+.10)); hardA=True
                if b0<gi[-1]: s1=min(s1,low(G[b0][2]-.06,G[b0+1][1]+.12)); hardB=True
                e1=ev(A,Bb,[G[u][0] for u in range(a0,b0+1)])
        if e1>.55 or s1-s0<2600: continue
        lo=(R[y-1][1]*FR+s0)//2 if y else 0; hi=(s1+R[z+1][0]*FR)//2 if z+1<M else len(raw); u=raw[s0 if hardA else max(lo,s0-1300):s1 if hardB else min(hi,s1+2600)].copy(); u[:160]*=np.linspace(0,1,160); u[-330:]*=np.linspace(1,0,330)
        if len(u)<3000: continue
        q16=np.interp(np.arange(0,len(u)/22050,1/16000),np.arange(len(u))/22050,u).astype(np.float32); h=''.join(v.text for v in tr(np.concatenate([np.zeros(3200,np.float32),q16,np.zeros(3200,np.float32)]))); e2=min(ev(A,Bb,sy(cn(h))),judge(J[k]['p'],h)[0]); fn=f'{k}~{rn}_{i}'
        o=wave.open(D('cl',fn+'.wav'),'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(22050); o.writeframes((np.clip(u,-1,1)*32767).astype(np.int16).tobytes()); o.close()
        K[k]=[c_ for c_ in K.get(k,[]) if c_['f']!=fn]+[{'f':fn,'e1':round(e1,2),'e2':round(e2,2),'f0':round(f0(q16)),'d':round((s1-s0)/22050,2),'h':h}]
    if N%25==0: json.dump({'seen':sorted(seen),'c':K},open(cf,'w',encoding='utf-8'),ensure_ascii=False)
json.dump({'seen':sorted(seen),'c':K},open(cf,'w',encoding='utf-8'),ensure_ascii=False)
ok=sum(1 for v in K.values() if min(x['e2'] for x in v)<=.12 or min(x['e1']+x['e2'] for x in v)<=.2); print('cat',N,'cum',round(time.time()-t0),'s; con',len(todo)-N,'| cau co ban',len(K),'dat',ok,'/',len(J))
