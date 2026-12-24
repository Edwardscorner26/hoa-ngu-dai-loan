from lib import *
import sys
u=serve(); w,h,scheme,lv=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
OUT=os.environ.get('OUT','.')+'/'
with sync_playwright() as p:
    b,c,g=ctx(p,w,h,color_scheme=scheme); g.add_init_script("localStorage.setItem('hn-viet',JSON.stringify({guide:true,lv:'%s'}))"%lv)
    g.goto(u+'#viet-6211'); g.wait_for_selector('.wp-msg:has-text("Nét 1/7")',timeout=20000)
    g.screenshot(path=OUT+f'w{w}-{scheme}-{lv}.png')
    med=g.evaluate("Dict.strokeData('我').then(d=>d.medians)")
    def write(m,dx=0,dy=0):
        x=g.query_selector('.wp-box').bounding_box(); k=x['width']/1104
        P=[(x['x']+(a+40+dx)*k, x['y']+(940-b_+dy)*k) for a,b_ in m]
        g.mouse.move(*P[0]); g.mouse.down(); [g.mouse.move(*q,steps=3) for q in P[1:]]; g.mouse.up(); g.wait_for_timeout(60)
    # viet sai nhieu lan: phai co giup
    said=[]
    for k in range(6):
        if g.evaluate("document.querySelector('.wp-msg').textContent.includes('viết giúp')"): break
        write([[100,100],[120,300],[90,120],[300,90]]); said.append(g.inner_text('.wp-msg'))
    print(w,h,scheme,lv,'sai lien tuc:',said)
    g.click('[data-wp=again]'); 
    for m in med: write(m,25,-20)
    print('  ket qua:',g.inner_text('.wp-msg') if g.query_selector('.wp-msg') else g.inner_text('h1'))
    g.wait_for_timeout(900); print('  sau do:',g.inner_text('#view')[:60].replace('\n',' / '))
    # tra bang viet tay
    g.goto(u+'#dict'); g.wait_for_timeout(600); hw=g.query_selector('#hwBtn,[data-hw],button[aria-label*="iết tay"]')
    print('  nut viet tay',bool(hw)); hw and hw.click(); g.wait_for_selector('#hwBox canvas',timeout=15000); g.wait_for_timeout(1200)
    for m in med:
        x=g.query_selector('#hwBox').bounding_box(); k=x['width']/1104; P=[(x['x']+(a+40)*k,x['y']+(940-b_)*k) for a,b_ in m]
        g.mouse.move(*P[0]); g.mouse.down(); [g.mouse.move(*q,steps=3) for q in P[1:]]; g.mouse.up()
    g.wait_for_timeout(900); print('  ung vien:',g.eval_on_selector_all('.hw-c','a=>a.slice(0,5).map(x=>x.innerText)'),'loi',g.errs); b.close()
