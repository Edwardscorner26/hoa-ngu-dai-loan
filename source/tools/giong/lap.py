"""lap.py VONG [NGUONG] : lap cum cho cac cau chua co ban thu dat. Moi cum 3-5 cau cung vai, cau dai xen cau ngan de may cat dung; het cau dai thi muon cau moc (viec/moc.json).
Cau da co tieng tren trang thi bo qua; dat LAI=1 de thu lai tat ca."""
import sys,os,json,random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from duong import *; from cham import *; rnd=int(sys.argv[1]); TH=float(sys.argv[2]) if len(sys.argv)>2 else .1
best=lambda j:min([score(j,c) for c in K.get(j['k'],[])]+[9]); bad=[j for j in J if best(j)>TH and j['k'] not in OLD['c']]; R=random.Random(rnd); C=[]; by={}
for j in bad: by.setdefault(role(j),[]).append(j)
MOC=['不好意思，今天比較忙，請你等我一下。','謝謝你喔，下次有空再來坐坐。','沒關係，慢慢來就好，不用緊張。','天氣這麼熱，記得要多喝水喔。','如果有問題，隨時都可以問我。','你先坐一下，我馬上就過去找你。']
json.dump([{'k':f'moc{i}','r':'moc','g':'moc','p':s,'T':[{'c':c,'zy':''} for c in s]} for i,s in enumerate(MOC)],open(D('moc.json'),'w',encoding='utf-8'),ensure_ascii=False)
L1,L2=(34,24) if rnd==1 else (24,13) # vong dau gom cum dai cho nhanh, cac vong sau cum ngan cho chac
for r,l in by.items():
    R.shuffle(l); lo=[j for j in l if syl(j['T'])>=8]; sh=[j for j in l if syl(j['T'])<8]; o=list(range(6)); R.shuffle(o); mi=0
    def moc():
        global mi_; mi_+=1; return f'moc{o[mi_%6]}'
    mi_=0
    while lo or sh:
        cur=[]; n=0
        if lo: j=lo.pop(); cur.append(j['k']); n+=syl(j['T'])
        else: cur.append(moc()); n+=12
        while len(cur)<5 and n<L1 and (lo or sh):
            if sh and len(cur)%2==1: j=sh.pop(); cur.append(j['k']); n+=syl(j['T'])
            if lo and n<L2: j=lo.pop(); cur.append(j['k']); n+=syl(j['T'])
            elif sh or len(cur)%2==0: cur.append(moc()); n+=12
            if not sh and not (lo and n<L2): break
        if cur[-1][:3]!='moc': cur.append(moc()) # luon co cau dem phia sau, neu khong cau cuoi bi ngat dot ngot
        C.append((r,cur))
R.shuffle(C); json.dump(C,open(D(f'chunks{rnd}.json'),'w',encoding='utf-8')); print(len(bad),'cau chua dat ->',len(C),'cum, trong do cau moc',sum(k[:3]=='moc' for _,c in C for k in c),'; so cau moi cum',sorted(len(c) for _,c in C)[::8])
S=set(k for _,c in C for k in c); assert all(j['k'] in S for j in bad)
