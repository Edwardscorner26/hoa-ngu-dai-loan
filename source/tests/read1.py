"""Cach doc dau tien cua tu dien, tu cua ngay, cau trong trang ghi am"""
from lib import *
u=serve(); R=[]
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
T='會huì 和hé 聽tīng 多duō 從cóng 玩wán 行xíng 罩zhào 令lìng 土豆tǔ,dòu 腳踏車jiǎo,tà,chē 琴酒qín,jiǔ 載具zài,jù 企業qì,yè 垃圾lè,sè 液體yì,tǐ 品質pǐn,zhí 危險wéi,xiǎn 微波wéi,bō 星期xīng,qí 法國Fà,guó 亞洲Yǎ,zhōu 研究yán,jiù 頭髮tóu,fǎ 血xiě 血液xiě,yì 俄羅斯È,luó,sī 矽晶片xì,jīng,piàn 週期zhōu,qí 攻擊gōng,jí 儲存chú,cún 休息xiū,xí 知識zhī,shì 認識rèn,shì 月亮yuè,liàng 葡萄pú,táo 眼睛yǎn,jīng 方法fāng,fǎ 法律fǎ,lǜ 應該yīng,gāi 直播zhí,bō 差不多chā,bù,duō 我們wǒ,men 桌子zhuō,zi 媽媽mā,ma 步驟bù,zòu 友誼yǒu,yí'.split() # cách đọc Đài Loan hiện trên trang từ
W='還hái 都dōu 結果jié,guǒ 重點zhòng,diǎn 覺得jué,de 為wèi 長cháng 行xíng 重zhòng 教jiāo 種zhǒng 調tiáo 相xiàng 量liáng 公差gōng,chā 東西dōng,xi 當時dāng,shí 便宜pián,yi 地方dì,fang 結jié 綜zōng 載zài 數shù 更gèng 好hǎo 幹gàn 發fā 得de 著zhe 了le 的de 告訴gào,su 多少duō,shao 倒車dào,chē 分子fēn,zǐ 降jiàng 應yīng'.split()
with sync_playwright() as p:
    b,c,g=ctx(p); g.goto(u+'#dict'); g.wait_for_selector('.wotd'); import re
    for x in W:
        m=re.match(r'([^a-zà-ǿāēīōūǎěǐǒǔǖǘǚǜ]+)(.+)',x); w,py=m[1],m[2].replace(',',' '); r=g.evaluate("w=>[Dict.mark(Dict.P[Dict.byW.get(w)[0]]),Dict.short(Dict.byW.get(w)[0])]",w);
        if r[0]!=py: ck(w,False,(py,r))
    for x in T:
        m=re.match(r'([\u3400-\u9fff]+)(.+)',x); w,py=m[1],m[2].replace(',',' '); r=g.evaluate("w=>Dict.entries(w).map(i=>Dict.twPy(i).py)",w)
        if not r or r[0].lower()!=py.lower(): ck('Dai Loan '+w,False,(py,r))
    M='那nà,nǎ 好hǎo,hào 中zhōng,zhòng 種zhǒng,zhòng 為wèi,wéi 教jiāo,jiào 間jiān,jiàn 少shǎo,shào 當dāng,dàng 假jiǎ,jià 行xíng,háng 長cháng,zhǎng'.split() # chữ nhiều cách đọc: phải hiện đủ
    for x in M:
        m=re.match(r'([\u3400-\u9fff]+)(.+)',x); w,py=m[1],m[2].split(','); r=g.evaluate("w=>Dict.entries(w).map(i=>Dict.twPy(i).py)",w)
        if not set(py)<=set(r): ck('nhieu cach doc '+w,False,(py,r))
    z=g.evaluate("()=>{const o=[];for(let i=0;i<Dict.T.length;i++){const p=Dict.parseMeaning(i);if(!p.senses.length&&!p.notes.length)o.push(Dict.T[i]);if(p.senses.some(s=>/LT:|CL:/.test(s)))o.push(Dict.T[i]+' LT')}return o}"); ck('tu nao cung co nghia, khong con ky hieu LT',not z,z[:8])
    g.evaluate("()=>Dict.prepare(true)"); g.wait_for_function('()=>Dict.idx'); q=g.evaluate("()=>[['yiti','液體'],['guaniu','蝸牛'],['lese','垃圾'],['yi4ti3','液體'],['xing1qi2','星期'],['yeti','液體'],['jianxi','間隙'],['xie3ye4','血液'],['xie3yi4','血液']].map(([k,w])=>[k,w,Dict.search(k).sections.some(s=>s.kind==='py'&&s.items.some(i=>Dict.T[i]===w))])"); ck('go pinyin kieu Dai Loan van ra',all(x[2] for x in q if x[0] not in ('xie3ye4','jianxi')),q)
    g.evaluate("()=>Dict.loadEn()"); g.wait_for_function("()=>!!Dict.E"); e=g.evaluate("()=>['水','海','書','王','高','和','柳','那'].map(w=>[w,App.enOf(w),Dict.enShort(Dict.entries(w)[0])])"); K=['water','sea|ocean','book','king','high|tall','and','willow','that']
    ck('nghia tieng Anh dung muc (khong phai ho nguoi)',all(re.search(k,a) and re.search(k,b_) for k,(w,a,b_) in zip(K,e)),e)
    x=g.evaluate("()=>Array.from(Core.LEX.keys()).filter(w=>/^(surname|variant of|abbr\\. for|see )|\\[[a-z:]+[1-5]|[^|]\\|/.test(LEX_EN[w]||'')||!LEX_EN[w])"); ck('tu khoa hoc deu co nghia tieng Anh dung',not x,x[:20])
    ck('nghia ngan khong con pinyin dang so',not re.search(r'\[[a-z:]+[1-5]',g.evaluate("()=>Dict.T.slice(0,20000).map((x,i)=>Dict.short(i)).join('\\n')")))
    ck('cach doc dau tien dung',all(R),len(W)+len(T)+len(M)); s=g.evaluate("[Dict.entries('结果').map(i=>Dict.P[i]),Dict.entries('发').slice(0,3).map(i=>Dict.T[i]+Dict.P[i])]"); ck('tra bang chu gian the',s[0][0]=='jie2 guo3',s)
    g.evaluate("h=>{location.hash=h}",'#w-7d50-679c'); g.wait_for_timeout(700); t=g.inner_text('#view'); ck('trang tu 結果: jié guǒ hien truoc','jié guǒ' in t and ('jiē guǒ' not in t or t.index('jié guǒ')<t.index('jiē guǒ')),t[:70].replace('\n',' / '))
    ds=g.evaluate("""async()=>{const D0=Date.now,o=[];for(let k=0;k<60;k++){Date.now=()=>D0()+k*864e5;location.hash='more';await new Promise(r=>setTimeout(r,8));location.hash='dict';document.querySelector('#dq')&&(document.querySelector('#dq').value='');await new Promise(r=>setTimeout(r,25));const w=document.querySelector('.wotd');o.push(w?w.innerText.split('\\n').filter(Boolean).slice(1).join(' · '):'?')}Date.now=D0;return o}"""); print('60 ngay toi:',' | '.join(ds)[:3500]); print(g.errs); print('TONG',sum(R),'/',len(R)); b.close()
