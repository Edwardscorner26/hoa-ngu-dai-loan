"""Cham diem tung ban thu: may nghe co ra dung cau khong, co lech thanh khong, cao do co dung giong vai do khong. score(cau, ban) cang nho cang tot; 0 la nghe dung tung chu"""
import sys,os,json,glob; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from duong import *; import numpy as np
from text import syl; from diem import judge
J=json.load(open(D('jobs.json'),encoding='utf-8')); K=(json.load(open(D('cand.json'),encoding='utf-8'))['c'] if os.path.exists(D('cand.json')) else {}); ROLE=__import__('voices').ALIAS; role=lambda j:ROLE.get(j['r'].split(':')[-1],j['r'].split(':')[-1])
TO={'y':114,'t':120,'s':112,'a':112,'driver':108,'boss':106,'uncle':98,'senior':120,'waiter':126,'stylist':124,'prof':128,'courier':134,'doctor':138,'granny':200,'landlord':198,'officer':202,'b':204,'g':206,'seller':210,'nurse':214,'clerk':222,'mei':230,'r':226,'m':234,'l':208}; F={}; CL=D('cl')
for j in J:
    for c in K.get(j['k'],[]):
        if c['e2']<=.12 and c['f0']: F.setdefault(role(j),[]).append(c['f0'])
# cao do quen thuoc cua tung vai, do tu 1.300 cau da thu; thu them vai cau van can theo moc nay
MED=json.load(open(os.path.join(HERE,'mau','cao_do.json'))) if os.path.exists(os.path.join(HERE,'mau','cao_do.json')) else {}
MED.update({r:float(np.median(f)) for r,f in F.items() if r not in MED}); SH={r:float(np.clip(TO[r]/m,.93,1.09)) for r,m in MED.items()}
# tieng dang dung tren trang: khoa -> [nhom, cho bat dau, do dai, toc do]; cau nao da co thi khong phai thu lai
OLD=json.loads(open(os.path.join(REPO,'source','js','data-doi-clips.js'),encoding='utf-8').read().split('window.DOI_CLIPS = ')[1].rstrip().rstrip(';')) if os.environ.get('LAI')!='1' and '"c"' in open(os.path.join(REPO,'source','js','data-doi-clips.js'),encoding='utf-8').read() else {'v':0,'c':{}}
def cu(k): # doan mp3 cua cau k trong bo dang dung
    g,o,l,r=OLD['c'][k]; b=PK.get(g) or PK.setdefault(g,open(os.path.join(REPO,'data','doi',f"{g}-{OLD['v']}.mp3"),'rb').read()); return b[o:o+l],r
PK={}
import wave; ACT={}
def act(f): # do dai phan co tieng, khoang lang dai chi tinh 0,25 giay
    if f in ACT: return ACT[f]
    try: w=wave.open(os.path.join(CL,f+'.wav')); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32); w.close()
    except OSError: x=np.zeros(0,np.float32)
    n=len(x)//220; e=np.sqrt((x[:n*220].reshape(n,220)**2).mean(1)) if n else np.zeros(1); z=np.where(e>.04*max(1e-4,e.max()))[0]; t=0
    if len(z)>3:
        on=e[z[0]:z[-1]+1]>.04*e.max(); t=len(on); k=0
        for b in on.tolist()+[True]:
            if not b: k+=1
            else: t-=max(0,k-25); k=0
    ACT[f]=t/100; return ACT[f]
EDGE={}
def edge(f): # dau, duoi con vang to: cat vao giua am, hoac cum het ngay khi vua noi xong
    if f in EDGE: return EDGE[f]
    try: w=wave.open(os.path.join(CL,f+'.wav')); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32); w.close()
    except OSError: x=np.zeros(0,np.float32)
    n=len(x)//110; e=np.sqrt((x[:n*110].reshape(n,110)**2).mean(1)) if n>20 else np.zeros(20); r=np.percentile(e,90)+1e-6; EDGE[f]=(e[2:8].max()/r,e[-9:-4].max()/r); return EDGE[f]
def score(j,c):
    r=role(j); off=abs(np.log2(c['f0']/MED[r])) if c['f0'] and r in MED else 0; rate=syl(j['T'])/max(.1,c['d']); q=judge(j['p'],c['h']); n=syl(j['T']); cham=n>=4 and 0<act(c['f']) and n/act(c['f'])<2.7; h,t_=edge(c['f']); return (.11 if cham else 0)+(.11 if t_>.5 or h>.7 else 0)+min(c['e2'],q[0])+(.5*q[1] if q[0]<=c['e2']+.01 else 0)+.12*min(1,c['e1'])+(.35 if off>.55 else .1*off)+(.25 if rate<1.4 or rate>8.8 else 0)
