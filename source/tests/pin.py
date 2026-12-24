"""So pinyin cua trang voi pypinyin tren moi cau trong noi dung"""
from lib import *
import re, collections, sys
from pypinyin import pinyin, Style
u=serve()
JS='''()=>{const T=new Set(),A=x=>{if(typeof x==='string'&&/[\\u4e00-\\u9fff]/.test(x)&&!/[ạảãấầẩẫậắằẳẵặđẹẻẽếềểễệịỉĩọỏõốồổỗộớờởỡợụủũứừửữựỳỵỷỹ]/i.test(x))T.add(x)};
LESSONS.forEach(l=>{l.vocab.forEach(v=>{A(v[0]);A(v[1])});l.order.forEach(o=>A(Grader.parseParts(o.p).map(p=>p.t).join('')));l.type.forEach(t=>{t.a.forEach(A)});l.create.models.forEach(A)});
GRAMMAR.forEach(g=>{g.examples.forEach(e=>A(e.zh));A(g.breakdown.zh)});LISTENING.forEach(l=>l.lines.forEach(x=>A(x[1])));READING.forEach(r=>r.paras.forEach(p=>Core.cut(p).forEach(A)));WRITING.forEach(w=>{A(w.model);w.words.forEach(A)});TOPICS.forEach(t=>t.words.forEach(x=>{A(x[0]);A(x[4])}));PRO_TOPICS.forEach(t=>t.terms.forEach(x=>A(x[0])));
EXAMS.forEach(e=>e.parts.forEach(p=>p.items.forEach(it=>{(Array.isArray(it.audio)?it.audio.map(a=>a[1]):[it.audio]).forEach(A);Core.cut((it.text||'').replace(/（\\d）|＿＿/g,'，')).forEach(A);A(it.q);(it.opts||[]).forEach(A);(it.qs||[]).forEach(q=>{A(q.q);q.opts.forEach(A)});(it.blanks||[]).forEach(q=>q.opts.forEach(A))})));
const out=[];for(const t of T){const seg=Core.segment(t);out.push([t,seg.map(s=>[s.w,s.han?(s.py||(Core.lookup(s.w)||{}).py||''):null,!!s.known])])}return out}'''
norm=lambda s:s.lower().replace('ü','v')
M={'ā':'a1','á':'a2','ǎ':'a3','à':'a4','ē':'e1','é':'e2','ě':'e3','è':'e4','ī':'i1','í':'i2','ǐ':'i3','ì':'i4','ō':'o1','ó':'o2','ǒ':'o3','ò':'o4','ū':'u1','ú':'u2','ǔ':'u3','ù':'u4','ǖ':'v1','ǘ':'v2','ǚ':'v3','ǜ':'v4'}
def num(s):
    t='5'; o=''
    for ch in s.lower():
        if ch in M: o+=M[ch][0]; t=M[ch][1]
        else: o+='v' if ch=='ü' else ch
    return o+t
with sync_playwright() as p:
    b,c,g=ctx(p); g.goto(u+'#home'); g.wait_for_selector('#view h1'); D=g.evaluate(JS); b.close()
print(len(D),'cau/tu'); miss=collections.Counter(); diff=collections.defaultdict(list); cnt=0
for t,seg in D:
    ref=pinyin(t,style=Style.TONE3,neutral_tone_with_five=True,errors=lambda x:[[y] for y in x]); ref=[r[0] for r in ref]; i=0
    for w,py,kn in seg:
        L=len(w)
        if py is None: i+=L; continue
        hz=[ch for ch in w if '\u4e00'<=ch<='\u9fff']; sy=py.replace("'",' ').split()
        if not py or len(sy)!=len(hz): miss[w+' ['+py+']']+=1; i+=L; continue
        k=0
        for ch in w:
            if '\u4e00'<=ch<='\u9fff':
                cnt+=1; a=num(sy[k]); r=norm(ref[i]) if i<len(ref) else ''; k+=1
                if a!=r and not (a[:-1]==r[:-1] and '5' in (a[-1],r[-1])): diff[(w,ch,a,r)].append(t)
            i+=1
print('am tiet',cnt,'| khong co pinyin:',len(miss),miss.most_common(60)); print('khac nhau:',len(diff))
for (w,ch,a,r),L in sorted(diff.items(),key=lambda x:(x[0][1],x[0][0])): print(f'{w} {ch} trang={a} ref={r} x{len(L)} {L[0][:26]}')
