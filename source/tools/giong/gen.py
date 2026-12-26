"""gen.py VONG [vai,vai|-] [GIAY] : doc tung cum da lap (lap.py) mot hoi -> viec/ch/<vong>_<so>.wav. Dat EP=1 neu muon ghi chu am cho moi chu. Chay lai thi lam tiep"""
import sys, os, json, time, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from duong import *; from may import *; from text import build, syl; from voices import V; import soundfile as sf
rnd=int(sys.argv[1]); only=set(sys.argv[2].split(',')) if len(sys.argv)>2 and sys.argv[2]!='-' else None; LIM=float(sys.argv[3]) if len(sys.argv)>3 else 1e9
J=json.load(open(D('jobs.json'),encoding='utf-8')); cf=D(f'chunks{rnd}.json'); ROLE=__import__('voices').ALIAS; role=lambda j:ROLE.get(j['r'].split(':')[-1],j['r'].split(':')[-1])
if not os.path.exists(cf): sys.exit('Chua co cum: chay python lap.py %d truoc'%rnd)
C=json.load(open(cf,encoding='utf-8')); K={j['k']:j for j in J}; mo=D('moc.json'); K.update({j['k']:j for j in json.load(open(mo,encoding='utf-8'))} if os.path.exists(mo) else {}); d0=torch.load(os.path.join(HERE,'mau','p0.pt'),weights_only=True); B=os.path.join(HERE,'mau')
SRCV={'b':'b_1','r':'r_0','m':'m_2','g':'g_0','clerk':'clerk_1','mei':'mei_1','seller':'seller_2','granny':'granny_0','landlord':'landlord_1','nurse':'nurse_2','officer':'officer_2','a':'a_0','driver':'driver_1','uncle':'uncle_0','boss':'boss_0','y':'y_2','senior':'senior_0','s':'s_2','stylist':'stylist_1','courier':'courier_2','doctor':'doctor_1','t':'t_2','waiter':'waiter_0','prof':'prof_0'}
MALE={'y':'s_3','t':'stylist_5','s':'y_5','a':'a_0','driver':'driver_4','boss':'boss_5','uncle':'uncle_3','senior':'senior_4','waiter':'waiter_4','stylist':'stylist_5','prof':'prof_0','courier':'courier_2','doctor':'doctor_1'} # giong nam ap o buoc tao am
T=lambda s:torch.load(os.path.join(B,s+'.pt'),weights_only=True); PR={r:P(V[r]['say'],T(s),d0['e']) for r,s in SRCV.items()}; PR['l']=P(d0['t'],d0['k'],d0['e']); VO={r:Vo(mix(V[MALE[r].split('_')[0]]['mix']),T(MALE[r])[:,:170],os.path.join(B,MALE[r]+'.flac')) if r in MALE else Vo(mix(V[r]['mix'])) for r in list(SRCV)+['l']}; t0=time.time(); dur=0; n=0; rnd>1 and steps(7)
todo=[i for i,(r,ks) in enumerate(C) if (not only or r in only) and not os.path.exists(D('ch',f'{rnd}_{i}.wav'))]
for i in todo:
    if time.time()-t0>LIM: break
    r,ks=C[i]; txt=''.join(build(K[k]['T'],os.environ.get('EP')=='1') for k in ks); SY=sum(syl(K[k]['T']) for k in ks); TN=max(1,enc(txt).size(1)); x,_=say(txt,VO[r],PR[r],sd=rnd*1000+i,ratio=(14*SY+35*len(ks)+30)/TN,rmin=6*SY/TN); sf.write(D('ch',f'{rnd}_{i}.wav'),(np.clip(x,-1,1)*32767).astype(np.int16),22050); dur+=len(x)/22050; n+=1
    print(f"{n}/{len(todo)} #{i} {r} {len(x)/22050:.1f}s, {(time.time()-t0)/n:.1f}s/cum | {txt}",flush=True)
print('XONG vong',rnd,n,f'cum, {dur/60:.1f} phut tieng, {(time.time()-t0)/60:.1f} phut may, con {len(todo)-n}',flush=True)
