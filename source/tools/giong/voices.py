"""Moi vai mot giong tong hop = tron vector cua cac giong mau di kem mo hinh. shift: keo cao do len xuong (1 = giu nguyen). say: cau mau de lay nhip noi."""
F1,F2,F3,F4='中文女','粤语女','英文女','韩语女'; M1,M2,M3='中文男','日语男','英文男'
V={
 'b':      dict(g='f',mix={F1:.8,F3:.2},shift=1.0,say='各位同學好，請翻到第三頁，我們一起唸這一段。'),
 'y':      dict(g='m',mix={M1:.7,M3:.3},shift=1.03,say='不好意思，我想請問一下，這邊可以刷卡嗎？'),
 'r':      dict(g='f',mix={F4:.6,F1:.4},shift=1.0,say='欸，我跟你講，我昨天去那家店，真的超好吃的啦。'),
 't':      dict(g='m',mix={M1:.5,M2:.5},shift=1.02,say='對啊，然後我就跟他說沒關係啦，下次再約就好。'),
 'm':      dict(g='f',mix={F4:.5,F3:.5},shift=1.03,say='真的喔？好啊，那我等一下過去找你喔。'),
 'g':      dict(g='f',mix={F2:.6,F1:.4},shift=.98,say='帥哥，這樣一共一百二喔，要不要袋子？'),
 's':      dict(g='m',mix={M2:.6,M1:.4},shift=1.0,say='沒有啦，我只是覺得他們家的東西很好吃啊。'),
 'a':      dict(g='m',mix={M2:.5,M3:.5},shift=.98,say='少年欸，你要去哪裡啊？這班車沒有到火車站喔。'),
 'l':      dict(g='f',mix={F1:.5,F3:.5},shift=1.0,say=''),
 'clerk':  dict(g='f',mix={F4:.45,F1:.55},shift=1.02,say='您好，歡迎光臨，今天第二件六折喔，要不要帶一個？'),
 'mei':    dict(g='f',mix={F4:.75,F3:.25},shift=1.03,say='欸，我跟你說，禮拜六我們要去爬山，你要不要一起來啊？'),
 'seller': dict(g='f',mix={F2:.7,F1:.3},shift=.98,say='帥哥，今天要吃什麼？蛋餅還是蘿蔔糕？都很好吃喔。'),
 'granny': dict(g='f',mix={F2:.6,F3:.4},shift=.92,say='哎呀，你回來囉？吃飽了沒？要不要來家裡坐一下啊？'),
 'landlord':dict(g='f',mix={F3:.5,F2:.5},shift=.95,say='這間採光很好喔，樓下就有公車站，生活很方便啦。'),
 'nurse':  dict(g='f',mix={F1:.4,F4:.3,F2:.3},shift=1.0,say='你好，請先抽號碼牌，前面大概還有五位喔。'),
 'officer':dict(g='f',mix={F1:.6,F3:.4},shift=.97,say='來，下一位。你這邊要簽名，然後旁邊寫今天的日期。'),
 'driver': dict(g='m',mix={M3:.5,M2:.5},shift=.94,say='你要到哪裡？前面那邊在塞車欸，我走旁邊那條好不好？'),
 'prof':   dict(g='m',mix={M3:.7,M1:.3},shift=.96,say='你先把這個部分講清楚，為什麼這裡的數據跟上次不一樣？'),
 'boss':   dict(g='m',mix={M2:.8,M3:.2},shift=.97,say='裡面還有位子喔，小菜自己拿，等一下再一起算啦。'),
 'uncle':  dict(g='m',mix={M2:.5,M3:.3,M1:.2},shift=.93,say='來喔來喔，好吃的臭豆腐，少年欸，要不要來一份啊？'),
 'senior': dict(g='m',mix={M1:.75,M2:.25},shift=1.03,say='欸，你昨天那個波形量得怎麼樣？要不要我幫你看一下？'),
 'courier':dict(g='m',mix={M1:.5,M3:.5},shift=1.0,say='喂，你好，我在你家樓下，有一個包裹要給你簽收喔。'),
 'waiter': dict(g='m',mix={M1:.9,M2:.1},shift=1.05,say='您好，這邊幫您帶位，請問等一下還有朋友要來嗎？'),
 'doctor': dict(g='m',mix={M3:.55,M1:.45},shift=1.0,say='來，嘴巴張開我看一下。喉嚨有一點紅，這兩天多喝水喔。'),
 'stylist':dict(g='m',mix={M2:.45,M1:.35,M3:.2},shift=1.04,say='今天想要剪短一點，還是修一下就好？我先幫你洗頭喔。'),
}
# nhan vat moi dung chung giong voi vai da co
ALIAS={'dealer':'boss','assistant':'officer','teller':'nurse','immig':'prof','staff':'waiter','telecom':'mei'}
