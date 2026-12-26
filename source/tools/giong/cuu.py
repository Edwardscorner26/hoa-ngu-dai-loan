"""cuu.py [GIAY] [VONG...] : cat lai cac cum co cau chua dat: gan ca cum mot luot theo tung am, cat o cho im nhat giua hai cau. Cuu duoc cac cau dinh lien nhau ma cat.py bo sot"""
import sys,os,json,time,glob; sys.dont_write_bytecode=True; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from duong import *; ARG=sys.argv[:]
from qclib import *
from diem import judge,alt,cn
LIM_=float(ARG[1]) if len(ARG)>1 else 3000; only=set(map(int,ARG[2:]))
J={j['k']:j for f in ('jobs','moc') if os.path.exists(D(f+'.json')) for j in json.load(open(D(f+'.json'),encoding='utf-8'))}
cf=D('cand.json'); S=json.load(open(cf,encoding='utf-8')); K=S['c']; seen=set(S.get('seen4',[])); FR=220; m=None; t0=time.time(); N=add=0
import cham; score=cham.score; best=lambda k:min([score(J[k],c) for c in K.get(k,[])]+[9])
C={int(f.split('chunks')[1].split('.')[0]):json.load(open(f,encoding='utf-8')) for f in glob.glob(D('chunks*.json'))}
todo=[(rn,i) for rn in sorted(C,reverse=True) for i in range(len(C[rn])) if (not only or rn in only) and f'{rn}_{i}' not in seen and os.path.exists(D('ch',f'{rn}_{i}.wav')) and any(k[:3]!='moc' and best(k)>.1 for k in C[rn][i][1])]
print('can xem lai',len(todo),'cum',flush=True)
def tr(x,words=False):
    s,_=m.transcribe(x,language='zh',beam_size=5,initial_prompt='以下是台灣人的日常對話，使用繁體中文。',condition_on_previous_text=False,word_timestamps=words); return list(s)
for rn,i in todo:
    if time.time()-t0>LIM_: break
    if m is None: m=model()
    r,ks=C[rn][i]; seen.add(f'{rn}_{i}'); N+=1; bad=[n for n,k in enumerate(ks) if k[:3]!='moc' and best(k)>.1]
    if not bad: continue
    w=wave.open(D('ch',f'{rn}_{i}.wav')); raw=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; w.close(); n_=len(raw)//FR; env=np.sqrt((raw[:n_*FR].reshape(n_,FR)**2).mean(1)); sm=np.convolve(env,np.ones(5)/5,'same')
    G=heard([q for z in tr(rd(D('ch',f'{rn}_{i}.wav')),True) for q in z.words])
    if not G: continue
    # moi cau thu moi cach viet (110 / 一百一), chon cach hop nhat voi ca cum
    forms=[[want(J[k])]+[sy(q) for q in alt(J[k]['p'])] for k in ks]; pick=[0]*len(ks)
    def full(pk):
        E=[]; own=[]
        for n in range(len(ks)): E+=forms[n][pk[n]]; own+=[n]*len(forms[n][pk[n]])
        M,ins=align(E,G); return sum(1 if M[z] is None else cst(E[z],G[M[z]][0]) for z in range(len(E)))+.35*len(ins),M,own,E
    cur=full(pick)
    for n in range(len(ks)):
        for f in range(1,len(forms[n])):
            q=pick[:]; q[n]=f; c=full(q)
            if c[0]<cur[0]-1e-9: pick,cur=q,c
    _,M,own,E=cur; seg=[]
    for n in range(len(ks)):
        g=[M[z] for z in range(len(E)) if own[z]==n and M[z] is not None]; seg.append((min(g),max(g)) if g else None)
    def dip(a,b): # cho im nhat giua hai thoi diem (giay)
        A,B=int(max(0,a)*100),int(min(n_/100,b)*100)
        return (A+int(np.argmin(sm[A:B])))*FR if B-A>2 else int((a+b)/2*22050)
    mid=lambda q:(G[q][1]+G[q][2])/2
    for n in bad:
        if not seg[n]: continue
        a,b=seg[n]; k=ks[n]
        s0_=dip(mid(a-1),mid(a)) if a>0 else max(0,int((G[a][1]-.35)*22050)); s1_=dip(mid(b),mid(b+1)) if b+1<len(G) else min(len(raw),int((G[b][2]+.45)*22050))
        u=raw[s0_:s1_].copy(); q=np.sqrt((u[:len(u)//FR*FR].reshape(-1,FR)**2).mean(1)) if len(u)>FR*8 else np.zeros(1); on=np.where(q>.04*max(1e-4,q.max()))[0]
        if len(on)<6: continue
        u=u[max(0,(on[0]-5)*FR):min(len(u),(on[-1]+10)*FR)]; u[:160]*=np.linspace(0,1,160); u[-330:]*=np.linspace(1,0,330)
        if len(u)<3500 or len(u)>22050*16: continue
        q16=np.interp(np.arange(0,len(u)/22050,1/16000),np.arange(len(u))/22050,u).astype(np.float32); h=''.join(v.text for v in tr(np.concatenate([np.zeros(3200,np.float32),q16,np.zeros(3200,np.float32)]))); A=want(J[k]); g=sy(cn(h)); e2=min(min([dist(A,g)]+[dist(sy(z),g) for z in alt(J[k]['p'])])/max(1,len(sy(J[k]['p']))),judge(J[k]['p'],h)[0])
        if e2>.45: continue
        fn=f'{k}~{rn}_{i}b'; o=wave.open(D('cl',fn+'.wav'),'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(22050); o.writeframes((np.clip(u,-1,1)*32767).astype(np.int16).tobytes()); o.close()
        old=best(k); K[k]=[c_ for c_ in K.get(k,[]) if c_['f']!=fn]+[{'f':fn,'e1':0,'e2':round(e2,2),'f0':round(f0(q16)),'d':round(len(on)/100,2),'h':h}]; add+=old>.1 and best(k)<=.1
    if N%40==0: S['seen4']=sorted(seen); json.dump(S,open(cf,'w',encoding='utf-8'),ensure_ascii=False); print(N,'cum',round(time.time()-t0),'s, cuu',add,flush=True)
S['seen4']=sorted(seen); json.dump(S,open(cf,'w',encoding='utf-8'),ensure_ascii=False); print('xem lai',N,'cum',round(time.time()-t0),'s; con',len(todo)-N,'| cuu duoc',add,'cau | dat',sum(best(k)<=.1 for k in J if k[:3]!='moc'),'/',len(J)-6)
