/* Khu Tiếng Anh: phát âm cho người Việt. Cách đọc ghi bằng IPA giọng Mỹ.
   window.EN_AM.pairs: bài tập tai và miệng, mỗi bài là các cặp từ chỉ khác nhau đúng một âm.  [mã, tên, hai âm, mẹo, cặp từ]
   .vow, .con: bảng âm [IPA, từ mẫu, mẹo so với tiếng Việt]   .end: âm cuối và đuôi -s, -ed   .stress: trọng âm [từ tách âm tiết, âm tiết nhấn]   .link: nói nối, nói lướt */
window.EN_AM = {
  pairs: [
    ['i', 'ship hay sheep', ['ɪ', 'i'], '“ɪ” ngắn và lỏng, miệng gần như “ê”. “i” dài, kéo khóe miệng ra như đang cười.', 'ship sheep|sit seat|fill feel|pick peak|bit beat|chip cheap|slip sleep|it eat|hit heat|rich reach'],
    ['e', 'bed hay bad', ['ɛ', 'æ'], '“ɛ” như “e” tiếng Việt. “æ” phải hạ hàm xuống thấp hơn, miệng bè ra, gần giữa “a” và “e”.', 'bed bad|men man|pen pan|said sad|head had|guess gas|send sand|lend land|dead dad|met mat'],
    ['u', 'full hay fool', ['ʊ', 'u'], '“ʊ” ngắn, môi hơi tròn, gần “ư”. “u” dài, môi chu ra.', 'full fool|pull pool|look Luke|could cooed|wood wooed|soot suit'],
    ['a', 'cut, cat hay cot', ['ʌ', 'æ'], '“ʌ” như “ơ” ngắn, gần “â”. “æ” há to và bè.', 'cut cat|cup cap|but bat|fun fan|much match|bug bag|hut hat|run ran|uncle ankle|truck track'],
    ['o', 'note hay not', ['oʊ', 'ɑ'], '“oʊ” bắt đầu bằng “ô” rồi khép thành “u”, đừng bỏ phần đuôi. “ɑ” há to như “a”.', 'note not|road rod|coat cot|hope hop|goat got|soak sock|own on|woke wok'],
    ['th', 'think hay sink', ['θ', 's'], '“θ”: thò đầu lưỡi giữa hai hàm răng rồi thổi hơi. Người Việt hay đọc thành “th” của “thầy”, người Đài Loan hay đọc thành “s”.', 'think sink|thick sick|mouth mouse|path pass|thing sing|thumb sum|worth worse|faith face|thought sought'],
    ['dh', 'they hay day', ['ð', 'd'], '“ð” là “θ” có rung cổ: vẫn thò lưỡi, vừa thổi vừa phát tiếng. Đừng đọc thành “đ” hay “z”.', 'they day|then den|those doze|there dare|though dough|breathe breed|than Dan'],
    ['sh', 'see hay she', ['s', 'ʃ'], '“s” lưỡi sát răng, tiếng xì sắc. “ʃ” chu môi, lưỡi lùi vào, tiếng trầm hơn.', 'see she|sip ship|seat sheet|sell shell|save shave|mess mesh|sign shine|so show|same shame|gas gash'],
    ['ch', 'share hay chair', ['ʃ', 'tʃ'], '“tʃ” có chặn hơi rồi mới bật, “ʃ” thì xì liên tục. “ch” tiếng Việt nhẹ hơn “tʃ” nhiều.', 'share chair|ship chip|shoes choose|sheep cheap|wash watch|cash catch|shop chop|wish witch|mash match'],
    ['z', 'price hay prize', ['s', 'z'], '“z” là “s” có rung cổ. Đặt tay lên cổ: “s” không rung, “z” rung. Nguyên âm trước “z” cũng dài hơn.', 'price prize|ice eyes|bus buzz|rice rise|loose lose|peace peas|place plays|race raise|advice advise|once ones'],
    ['l', 'light hay right', ['l', 'r'], '“l” chạm đầu lưỡi lên lợi. “r” cong lưỡi lơ lửng, không chạm đâu cả, môi hơi chu. Không rung lưỡi như “r” tiếng Việt.', 'light right|lamp ramp|long wrong|glass grass|fly fry|collect correct|play pray|lock rock|cloud crowd|load road'],
    ['v', 'vest hay west', ['v', 'w'], '“v” cắn môi dưới. “w” chu tròn môi, không chạm răng. Người Đài Loan hay lẫn hai âm này.', 'vest west|vine wine|very wary|vet wet|veil whale|verse worse|vent went|vow wow'],
    ['ng', 'sin hay sing', ['n', 'ŋ'], 'Giống “n” và “ng” cuối từ trong tiếng Việt. “ŋ” không bật thêm “g”.', 'sin sing|thin thing|ran rang|win wing|sun sung|ton tongue|ban bang|kin king']
  ],
  vow: [['i', 'see', 'Dài, kéo khóe miệng ra như đang cười.'], ['ɪ', 'sit', 'Ngắn, lỏng, hơi ngả về “ê”.'], ['eɪ', 'day', '“ê” trượt sang “i”. Đừng đọc cụt thành “ê”.'], ['ɛ', 'bed', 'Như “e”.'], ['æ', 'cat', 'Há to và bè, giữa “a” và “e”.'], ['ɑ', 'hot', 'Như “a”, họng mở rộng.'], ['ɔ', 'law', 'Như “o”, môi tròn. Nhiều vùng ở Mỹ đọc giống “ɑ”.'], ['oʊ', 'go', '“ô” trượt sang “u”.'], ['ʊ', 'book', 'Ngắn, gần “ư”, môi hơi tròn.'], ['u', 'food', 'Dài, chu môi.'], ['ʌ', 'cup', 'Như “â”, “ơ” ngắn, có nhấn.'], ['ə', 'about', 'Âm lướt, như “ơ” rất nhẹ. Âm gặp nhiều nhất trong tiếng Anh.'], ['ɝ', 'bird', '“ơ” có cong lưỡi.'], ['ɚ', 'teacher', 'Như “ɝ” nhưng nhẹ, không nhấn.'], ['aɪ', 'my', 'Như “ai”.'], ['aʊ', 'now', 'Như “ao”, khép môi lại ở cuối.'], ['ɔɪ', 'boy', 'Như “oi”.']],
  con: [['p', 'pen', 'Đầu từ phải bật hơi mạnh. Tiếng Việt không có “p” bật hơi.'], ['b', 'bad', 'Rung cổ, như “b”.'], ['t', 'tea', 'Bật hơi, gần “th” trong “thầy”, không phải “t” tiếng Việt.'], ['d', 'dog', 'Đầu lưỡi chạm lợi trên, rung cổ, như “đ”.'], ['k', 'key', 'Bật hơi, gần “kh” mà chặn lại trước.'], ['ɡ', 'go', 'Như “g” trong “gà” nhưng chặn hẳn rồi bật.'], ['f', 'five', 'Như “ph”.'], ['v', 'very', 'Cắn môi dưới, rung cổ.'], ['θ', 'think', 'Thò đầu lưỡi giữa hai hàm răng, thổi hơi.'], ['ð', 'this', 'Như θ nhưng rung cổ.'], ['s', 'see', 'Xì sắc, lưỡi sát răng.'], ['z', 'zoo', 'Như s nhưng rung cổ. “d” giọng Bắc gần giống.'], ['ʃ', 'she', 'Chu môi, xì trầm.'], ['ʒ', 'usually', 'Như ʃ nhưng rung cổ. Ít từ có.'], ['tʃ', 'chair', 'Chặn rồi bật thành ʃ.'], ['dʒ', 'job', 'Như tʃ nhưng rung cổ. Không phải “gi”.'], ['h', 'house', 'Như “h”.'], ['m', 'man', 'Như “m”.'], ['n', 'no', 'Như “n”.'], ['ŋ', 'sing', 'Như “ng” cuối từ.'], ['l', 'light', 'Đầu từ như “l”. Cuối từ (“feel”) lưỡi vẫn phải chạm lợi.'], ['r', 'red', 'Cong lưỡi, không chạm, không rung.'], ['w', 'wet', 'Chu tròn môi rồi mở ra.'], ['j', 'yes', 'Như “i” lướt nhanh sang nguyên âm.']],
  end: {
    tip: 'Tiếng Việt nuốt âm cuối, tiếng Anh thì không. Mất âm cuối là thành từ khác: “work” không có “k” chẳng ai hiểu. Đọc nhẹ cũng được, nhưng phải có.',
    pairs: 'cap cat|cap cab|bet bed|back bag|seat seed|rice right|wife wise|leaf leave|car card|fine find|ten tent|war warm|how house|no nose|see seat|why wide|four fork|play place',
    s: 'Đuôi -s có ba cách đọc. Sau p, t, k, f, θ đọc là “s”. Sau s, z, ʃ, tʃ, dʒ đọc là “ɪz”, thành thêm một âm tiết. Còn lại đọc là “z”.',
    sw: 'works:s|cups:s|cats:s|laughs:s|stops:s|parts:s|boxes:ɪz|watches:ɪz|buses:ɪz|changes:ɪz|switches:ɪz|uses:ɪz|dogs:z|cars:z|plays:z|phones:z|goes:z|loads:z',
    d: 'Đuôi -ed cũng có ba cách đọc. Sau p, k, f, s, ʃ, tʃ đọc là “t”. Sau t, d đọc là “ɪd”, thêm một âm tiết. Còn lại đọc là “d”.',
    dw: 'worked:t|stopped:t|watched:t|finished:t|asked:t|switched:t|wanted:ɪd|needed:ɪd|started:ɪd|decided:ɪd|tested:ɪd|added:ɪd|played:d|called:d|opened:d|lived:d|measured:d|tried:d'
  },
  stress: {
    tip: 'Tiếng Anh nhấn một âm tiết trong mỗi từ: to hơn, cao hơn, dài hơn, các âm còn lại lướt thành “ơ”. Nhấn sai chỗ thì người ta khó nhận ra từ, dù từng âm đều đúng.',
    w: 'en·gi·neer:3|com·pu·ter:2|pho·to·graph:1|pho·tog·ra·phy:2|ho·tel:2|in·ter·est·ing:1|de·vel·op:2|com·fort·a·ble:1|e·con·o·my:2|e·co·nom·ic:3|veg·e·ta·ble:1|ex·pe·ri·ence:2|ef·fi·cien·cy:2|tem·per·a·ture:1|ca·pac·i·tor:2|trans·form·er:2|fre·quen·cy:1|os·cil·lo·scope:2|e·lec·tric·i·ty:3|e·lec·tron·ics:3|me·chan·i·cal:2|u·ni·ver·si·ty:3|im·por·tant:2|cal·en·dar:1|be·gin·ning:2|Jap·a·nese:3|re·sult:2|a·nal·y·sis:2|a·nal·y·ze:1|con·trol:2|man·age·ment:1|ad·ver·tise·ment:3|con·ver·ter:2|re·sist·ance:2|vol·un·teer:3|nec·es·sar·y:1',
    nv: 'Cùng một chữ, danh từ nhấn đầu, động từ nhấn sau: a REcord (bản ghi) nhưng to reCORD (ghi lại); a PREsent (món quà) nhưng to preSENT (trình bày); an INcrease nhưng to inCREASE.'
  },
  link: [
    ['going to', 'gonna', 'I\'m going to call him tonight.', 'I\'m gonna call him tonight.', 'Tối nay tôi sẽ gọi anh ấy.', '我今天晚上會打給他。'],
    ['want to', 'wanna', 'Do you want to get some coffee?', 'You wanna get some coffee?', 'Muốn đi uống cà phê không?', '要不要去喝杯咖啡？'],
    ['got to', 'gotta', 'I\'ve got to go.', 'I gotta go.', 'Tôi phải đi đây.', '我得走了。'],
    ['have to', 'hafta', 'You have to see this.', 'You hafta see this.', 'Bạn phải xem cái này.', '你一定要看這個。'],
    ['let me', 'lemme', 'Let me check.', 'Lemme check.', 'Để tôi xem.', '我看一下。'],
    ['give me', 'gimme', 'Give me a second.', 'Gimme a sec.', 'Chờ tôi một giây.', '等我一下。'],
    ['kind of', 'kinda', 'It\'s kind of expensive.', 'It\'s kinda expensive.', 'Nó hơi đắt.', '有點貴。'],
    ['a lot of', 'a lotta', 'We have a lot of work.', 'We got a lotta work.', 'Chúng ta có nhiều việc lắm.', '我們有很多工作。'],
    ['don\'t know', 'dunno', 'I don\'t know why.', 'I dunno why.', 'Tôi không biết vì sao.', '我不知道為什麼。'],
    ['should have', 'shoulda', 'I should have asked.', 'I shoulda asked.', 'Đáng lẽ tôi nên hỏi.', '我應該先問的。'],
    ['what are you', 'whatcha', 'What are you doing?', 'Whatcha doing?', 'Bạn đang làm gì đấy?', '你在幹嘛？'],
    ['did you', 'didja', 'Did you eat yet?', 'Didja eat yet?', 'Bạn ăn chưa?', '你吃了沒？'],
    ['out of', 'outta', 'We\'re out of time.', 'We\'re outta time.', 'Ta hết giờ rồi.', '我們沒時間了。'],
    ['because', '\'cause', 'I left because I was tired.', 'I left \'cause I was tired.', 'Tôi về vì mệt.', '我因為累就先走了。']
  ],
  linkTip: 'Người bản xứ không đọc rời từng từ. Phụ âm cuối dính sang nguyên âm sau: “check it out” nghe như “che-ki-dout”. Chữ “t” kẹp giữa hai nguyên âm đọc gần như “đ”: “water”, “a lot of”. Chữ viết bên phải chỉ để nghe cho ra, đừng viết vào bài hay email công việc.'
};
