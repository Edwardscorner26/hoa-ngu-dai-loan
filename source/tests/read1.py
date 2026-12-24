"""Cach doc dau tien cua tu dien, tu cua ngay, cau trong trang ghi am"""
from lib import *
u=serve(); R=[]
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
W='還hái 都dōu 結果jié,guǒ 重點zhòng,diǎn 覺得jué,de 為wèi 長cháng 行xíng 重zhòng 教jiāo 種zhǒng 調tiáo 相xiàng 量liáng 公差gōng,chā 東西dōng,xi 當時dāng,shí 便宜pián,yi 地方dì,fang 結jié 綜zōng 載zài 數shù 更gèng 好hǎo 幹gàn 發fā 得de 著zhe 了le 的de 告訴gào,su 多少duō,shao 倒車dào,chē 分子fēn,zǐ 降jiàng 應yīng'.split()
with sync_playwright() as p:
    b,c,g=ctx(p); g.goto(u+'#dict'); g.wait_for_selector('.wotd'); import re
    for x in W:
        m=re.match(r'([^a-zà-ǿāēīōūǎěǐǒǔǖǘǚǜ]+)(.+)',x); w,py=m[1],m[2].replace(',',' '); r=g.evaluate("w=>[Dict.mark(Dict.P[Dict.byW.get(w)[0]]),Dict.short(Dict.byW.get(w)[0])]",w);
        if r[0]!=py: ck(w,False,(py,r))
    ck('cach doc dau tien dung',all(R),len(W)); s=g.evaluate("[Dict.entries('结果').map(i=>Dict.P[i]),Dict.entries('发').slice(0,3).map(i=>Dict.T[i]+Dict.P[i])]"); ck('tra bang chu gian the',s[0][0]=='jie2 guo3',s)
    g.evaluate("h=>{location.hash=h}",'#w-7d50-679c'); g.wait_for_timeout(700); t=g.inner_text('#view'); ck('trang tu 結果: jié guǒ hien truoc','jié guǒ' in t and ('jiē guǒ' not in t or t.index('jié guǒ')<t.index('jiē guǒ')),t[:70].replace('\n',' / '))
    ds=g.evaluate("""async()=>{const D0=Date.now,o=[];for(let k=0;k<60;k++){Date.now=()=>D0()+k*864e5;location.hash='more';await new Promise(r=>setTimeout(r,8));location.hash='dict';document.querySelector('#dq')&&(document.querySelector('#dq').value='');await new Promise(r=>setTimeout(r,25));const w=document.querySelector('.wotd');o.push(w?w.innerText.split('\\n').filter(Boolean).slice(1).join(' · '):'?')}Date.now=D0;return o}"""); print('60 ngay toi:',' | '.join(ds)[:3500]); print(g.errs); print('TONG',sum(R),'/',len(R)); b.close()
