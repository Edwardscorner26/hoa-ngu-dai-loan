"""Phan hoi co nam trong tam nhin khong; nut co bi che khong"""
from lib import *
import sys
w,h=int(sys.argv[1]),int(sys.argv[2]); u=serve(); R=[]
def ck(n,ok,info=''): R.append(ok); print('OK ' if ok else 'LOI',n,info)
VIS='''s=>{const e=document.querySelector(s);if(!e)return 'khong co '+s;const r=e.getBoundingClientRect(),t=document.querySelector('.tabs'),b=innerHeight-(t&&getComputedStyle(t).display!=='none'?t.offsetHeight:0),p=document.querySelector('.topbar').offsetHeight;const v=Math.min(r.bottom,b)-Math.max(r.top,p);return v>=Math.min(r.height,60)-2?'':'chi thay '+Math.round(v)+'/'+Math.round(r.height)+'px'}'''
COVER='''()=>{const o=[];for(const e of document.querySelectorAll('#view button:not([disabled]),#view a,#view input,#view select,#view textarea')){const r0=e.getBoundingClientRect();if(!r0.width||e.closest('[hidden],details:not([open])')||e.type==='file'||e.classList.contains('sr'))continue;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||x>innerWidth)continue;const t=document.elementFromPoint(x,y);if(t&&t!==e&&!e.contains(t)&&!t.contains(e)&&!(e.labels&&[...e.labels].some(l=>l.contains(t)))){o.push((e.innerText||e.id||e.className).slice(0,22)+' <- '+(t.className||t.tagName))}if(r.height<28&&e.tagName==='BUTTON'&&!e.classList.contains('linkish'))window.__small=(window.__small||new Set()).add((e.className+'|'+Math.round(r.height)))}return o.slice(0,4)}'''
with sync_playwright() as p:
    b,c,g=ctx(p,w,h); g.set_default_timeout(6000); g.goto(u+'#home'); g.wait_for_selector('#view h1')
    vis=lambda n,s:(g.wait_for_timeout(450),ck(n,not g.evaluate(VIS,s),g.evaluate(VIS,s)))
    go=lambda q:(g.evaluate("h=>{location.hash='home';location.hash=h}",q),g.wait_for_timeout(300))
    g.evaluate("LESSONS.forEach(l=>{Core.Store.state.lessons[l.id]={step:0,max:99,done:true,results:{},errors:[]}});Core.Store.save()")
    def step(l,t):
        i=g.evaluate("([l,t])=>App.buildSteps(LESSONS.find(x=>x.id===l)).findIndex(s=>s.t===t)",[l,t]); go('#lesson-'+l); g.evaluate("i=>document.querySelector('[data-step=\"'+i+'\"]').click()",i); g.wait_for_timeout(330)
    for l in ('a1-1','b1-2'):
        step(l,'order'); n=len(g.query_selector_all('.bank .tile'))
        for _ in range(n): g.tap('.bank .tile')
        g.tap('[data-act=check]'); vis(l+' ghep cau: thay ket qua','.feedback .fb')
        step(l,'type'); g.fill('.ex-box .zh-input','我是學生'); g.tap('.ex-box [data-act=check]'); vis(l+' go cau: thay ket qua','.feedback .fb')
        step(l,'create'); g.fill('#createIn','我是越南人。'); g.tap('.step [data-act=check]'); vis(l+' tu dat cau: thay ket qua','.feedback .fb')
    x=g.evaluate('WRITING[0].id'); go('#write-'+x); g.fill('#wIn','我是學生。'); g.tap('#wCheck'); vis('bai viet: thay ket qua','#wFb .fb'); g.tap('#wModel'); vis('bai mau hien trong tam nhin','#wModelBox')
    r=g.evaluate("EXAMS.find(e=>e.skill!=='listen').id"); go('#exam-'+r); g.tap('[data-start=practice]'); g.tap('.xopt >> nth=0'); vis('de luyen: thay giai thich','.exam-q .fb'); g.tap('#submit'); vis('nop bai: thay o xac nhan','#subYes')
    t=g.evaluate('TOPICS[0].id'); go('#topic-'+t); g.tap('[data-mode=quiz]'); g.wait_for_timeout(330); g.tap('[data-o] >> nth=0'); vis('tro choi: thay nut Cau tiep','#gNext')
    go('#prefs'); g.tap('#exp'); vis('sao luu: thay o van ban','#bkTxt'); g.tap('#rst'); vis('xoa tien do: thay xac nhan','#rstYes')
    go('#dict'); g.fill('#dq','電壓'); g.keyboard.press('Enter'); g.wait_for_timeout(1500)
    for q in ('home','dict','notes','path','topics','review','grammar','vocab','listen','rec','read','viet','write','pro','exam','plan','errors','sync','prefs','more','offline','lesson-a1-1','grammar-shi','listen-'+g.evaluate('LISTENING[0].id'),'topic-'+t,'exam-'+r):
        go('#'+q); o=g.evaluate(COVER); 
        if o: ck('nut bi che o '+q,False,o)
    ck('khong loi trang',not g.errs,g.errs); print('nut thap:',g.evaluate("[...(window.__small||[])].slice(0,8)")); print('TONG',sum(R),'/',len(R)); b.close()
