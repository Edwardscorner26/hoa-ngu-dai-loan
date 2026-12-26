"""mk.py BAN [kbps] : chon ban thu tot nhat cua moi cau, rut khoang lang dai, can cao do va do to, dong goi -> data/doi/<nhom>-<BAN>.mp3 + source/js/data-doi-clips.js.
Cau khong thu moi thi lay lai doan dang dung tren trang (LAI=1: bo het tieng cu). BAN = 0: chi in ra cac cau chua dat. Cau nao diem qua LIM (0.24) thi bo, trang tu dung giong cua may. YEU: so cau kem in ra de xem lai"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from duong import *; from cham import *; import lameenc, soundfile as sf
P=os.environ.get('OUT') or REPO; v=int(sys.argv[1]); BR=int(sys.argv[2]) if len(sys.argv)>2 else 32
LIM=float(os.environ.get('LIM','.24'))
if v==0: # chi in ra cac cau chua dat
    b=lambda j:min([score(j,c) for c in K.get(j['k'],[])]+[9]); m=[j['k'] for j in J if b(j)>.17 and j['k'] not in OLD['c']]; print('can thu',len(m),'/',len(J)); [print(' ',j['r'],j['p'],sep=' | ') for j in J if j['k'] in m]; sys.exit()
def squeeze(x,mx=28): # khoang lang giua cau dai qua 0,28 giay thi rut lai
    n=len(x)//220; e=np.sqrt((x[:n*220].reshape(n,220)**2).mean(1)); th=.02*np.percentile(e,95); keep=np.ones(n,bool); i=0
    while i<n:
        if e[i]<th:
            j=i
            while j<n and e[j]<th: j+=1
            if i>12 and j<n-12 and j-i>mx: keep[i+mx//2:j-mx//2]=False
            i=j
        else: i+=1
    return np.concatenate([x[:n*220].reshape(n,220)[keep].reshape(-1),x[n*220:]])
G={}; idx={}; miss=[]; tot=0; rates=[]; weak=[]
for j in J:
    c=sorted(K.get(j['k'],[]),key=lambda c:score(j,c)); s=score(j,c[0]) if c else 9
    if s>LIM and j['k'] in OLD['c']: # khong thu moi: lay lai dung doan dang dung
        d,rate=cu(j['k']); b=G.setdefault(j['g'],bytearray()); idx[j['k']]=[j['g'],len(b),len(d),rate]; b+=d; tot+=len(d)*8/BR/1000; continue
    if s>.17: miss.append(j['k'])
    if s>LIM: continue
    if s>.12: weak.append((round(s,2),j['r'],j['p'],c[0]['h']))
    x,r=sf.read(D('cl',c[0]['f']+'.wav'),dtype='float32'); x=squeeze(x); h=SH.get(role(j),1); x=np.interp(np.arange(0,len(x)-1,h),np.arange(len(x)),x).astype(np.float32); n=len(x)//220; e=np.sqrt((x[:n*220].reshape(n,220)**2).mean(1)); loud=e[e>.1*e.max()]; x=x*(10**(-19/20)/max(1e-4,np.sqrt((loud**2).mean()))); x=np.tanh(x*1.02)/1.02 if np.abs(x).max()>.9 else x; x=np.clip(x,-.97,.97)
    on=np.where(e>.05*e.max())[0]; sp=(on[-1]-on[0]+1)*220/r; x[:110]*=np.linspace(0,1,110); x[-1100:]*=np.linspace(1,0,1100); k=syl(j['T']); rate=round(min(1.35,max(1,5.6/(k/sp))),2); rates.append(k/sp)
    m=lameenc.Encoder(); m.set_bit_rate(BR); m.set_in_sample_rate(r); m.set_channels(1); m.set_quality(2); m.silence(); d=bytes(m.encode((x*32767).astype(np.int16).tobytes()))+bytes(m.flush())
    b=G.setdefault(j['g'],bytearray()); idx[j['k']]=[j['g'],len(b),len(d),rate]; b+=d; tot+=len(x)/r
os.makedirs(os.path.join(P,'data','doi'),exist_ok=True); os.makedirs(os.path.join(P,'source','js'),exist_ok=True); [os.remove(f) for f in glob.glob(os.path.join(P,'data','doi','*.mp3'))]; mb=0
for g,b in G.items(): open(os.path.join(P,'data','doi',f'{g}-{v}.mp3'),'wb').write(b); mb+=len(b)/1e6
open(os.path.join(P,'source','js','data-doi-clips.js'),'w',encoding='utf-8',newline='\n').write("/* Mục lục tiếng thu sẵn, do source/tools/giong tạo: { khóa: [nhóm, chỗ bắt đầu, độ dài, tốc độ khi “như thật”] }. Tệp tiếng: data/doi/<nhóm>-<v>.mp3 */\nwindow.DOI_CLIPS = "+json.dumps({'v':v,'mb':max(1,round(mb)),'c':idx},ensure_ascii=False,separators=(',',':'))+";\n")
print(f'{len(idx)}/{len(J)} cau, {len(G)} nhom, {mb:.1f} MB, {tot/60:.1f} phut; chua dat {len(miss)}; nhip {np.median(rates or [0]):.1f} at/s; tep lon nhat {max(len(b) for b in G.values())//1024} KB'); sys.stdout.reconfigure(encoding='utf-8'); print({r:round(x,2) for r,x in SH.items()}); [print('  yeu',*w,sep=' | ') for w in sorted(weak)[::-1][:int(os.environ.get('YEU','25'))]]
