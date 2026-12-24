/* Bảng thuật ngữ điện tử công suất (cách gọi ở Đài Loan): chữ|pinyin|tiếng Việt|tiếng Anh.
   Dùng cho trang Học từ ghi âm: nhận ra thuật ngữ, sửa chữ đồng âm máy nghe nhầm, dịch đúng thuật ngữ.
   Tệp này cũng được ghi-am/server.py đọc, nên giữ đúng dạng mỗi dòng một mục. */
window.POWER_TERMS_TEXT = `
# Mạch và bộ chuyển đổi
電力電子|diàn lì diàn zǐ|điện tử công suất|power electronics
轉換器|zhuǎn huàn qì|bộ chuyển đổi|converter
整流器|zhěng liú qì|bộ chỉnh lưu|rectifier
同步整流|tóng bù zhěng liú|chỉnh lưu đồng bộ|synchronous rectification
橋式整流|qiáo shì zhěng liú|chỉnh lưu cầu|bridge rectification
逆變器|nì biàn qì|bộ nghịch lưu|inverter
變流器|biàn liú qì|bộ biến lưu|power converter
變頻器|biàn pín qì|biến tần|variable-frequency drive
降壓轉換器|jiàng yā zhuǎn huàn qì|bộ chuyển đổi giảm áp (buck)|buck converter
升壓轉換器|shēng yā zhuǎn huàn qì|bộ chuyển đổi tăng áp (boost)|boost converter
升降壓轉換器|shēng jiàng yā zhuǎn huàn qì|bộ chuyển đổi tăng giảm áp (buck-boost)|buck-boost converter
返馳式|fǎn chí shì|kiểu flyback|flyback
順向式|shùn xiàng shì|kiểu forward|forward converter
半橋|bàn qiáo|nửa cầu|half bridge
全橋|quán qiáo|toàn cầu (cầu H)|full bridge
相移全橋|xiàng yí quán qiáo|toàn cầu dịch pha|phase-shifted full bridge
雙主動橋|shuāng zhǔ dòng qiáo|cầu chủ động kép (DAB)|dual active bridge
圖騰柱|tú téng zhù|totem-pole|totem pole
無橋|wú qiáo|không cầu (bridgeless)|bridgeless
三電平|sān diàn píng|ba mức|three-level
多階層|duō jiē céng|đa mức|multilevel
交錯式|jiāo cuò shì|kiểu xen kẽ (interleaved)|interleaved
諧振轉換器|xié zhèn zhuǎn huàn qì|bộ chuyển đổi cộng hưởng|resonant converter
拓撲|tuò pū|cấu trúc mạch (topology)|topology
交換式電源|jiāo huàn shì diàn yuán|nguồn xung (SMPS)|switching power supply
電源供應器|diàn yuán gōng yìng qì|bộ nguồn|power supply unit
線性穩壓器|xiàn xìng wěn yā qì|bộ ổn áp tuyến tính|linear regulator
穩壓器|wěn yā qì|bộ ổn áp|voltage regulator
功率因數校正|gōng lǜ yīn shù jiào zhèng|hiệu chỉnh hệ số công suất (PFC)|power factor correction
功率因數|gōng lǜ yīn shù|hệ số công suất|power factor
前級|qián jí|tầng trước|front-end stage
後級|hòu jí|tầng sau|second stage
一次側|yí cì cè|phía sơ cấp|primary side
二次側|èr cì cè|phía thứ cấp|secondary side
隔離|gé lí|cách ly|isolation
非隔離|fēi gé lí|không cách ly|non-isolated
並聯|bìng lián|mắc song song|parallel connection
串聯|chuàn lián|mắc nối tiếp|series connection
均流|jūn liú|chia dòng đều|current sharing
# Linh kiện
功率元件|gōng lǜ yuán jiàn|linh kiện công suất|power device
功率模組|gōng lǜ mó zǔ|mô-đun công suất|power module
電晶體|diàn jīng tǐ|transistor|transistor
金氧半場效電晶體|jīn yǎng bàn chǎng xiào diàn jīng tǐ|MOSFET|MOSFET
絕緣閘雙極電晶體|jué yuán zhá shuāng jí diàn jīng tǐ|IGBT|IGBT
碳化矽|tàn huà xì|silicon carbide (SiC)|silicon carbide (SiC)
氮化鎵|dàn huà jiā|gallium nitride (GaN)|gallium nitride (GaN)
寬能隙|kuān néng xì|vùng cấm rộng|wide bandgap
二極體|èr jí tǐ|đi-ốt (diode)|diode
蕭特基二極體|xiāo tè jī èr jí tǐ|đi-ốt Schottky|Schottky diode
本體二極體|běn tǐ èr jí tǐ|đi-ốt thân (body diode)|body diode
飛輪二極體|fēi lún èr jí tǐ|đi-ốt hoàn năng lượng|freewheeling diode
閘極|zhá jí|cực cổng (gate)|gate
汲極|jí jí|cực máng (drain)|drain
源極|yuán jí|cực nguồn (source)|source
閘極驅動|zhá jí qū dòng|mạch lái cực cổng|gate drive
閘極電阻|zhá jí diàn zǔ|điện trở cổng|gate resistor
閘極電荷|zhá jí diàn hè|điện tích cổng|gate charge
閘極電壓|zhá jí diàn yā|điện áp cổng|gate voltage
驅動電路|qū dòng diàn lù|mạch lái (driver)|gate driver circuit
驅動器|qū dòng qì|bộ lái (driver)|driver
上臂|shàng bì|nhánh trên|high-side switch
下臂|xià bì|nhánh dưới|low-side switch
上下臂直通|shàng xià bì zhí tōng|trùng dẫn nhánh trên và dưới|shoot-through
直通|zhí tōng|trùng dẫn (shoot-through)|shoot-through
電容|diàn róng|tụ điện|capacitor
電解電容|diàn jiě diàn róng|tụ hóa|electrolytic capacitor
陶瓷電容|táo cí diàn róng|tụ gốm|ceramic capacitor
薄膜電容|bó mó diàn róng|tụ màng|film capacitor
輸出電容|shū chū diàn róng|tụ đầu ra|output capacitor
直流鏈電容|zhí liú liàn diàn róng|tụ DC-link|DC-link capacitor
諧振電容|xié zhèn diàn róng|tụ cộng hưởng|resonant capacitor
寄生電容|jì shēng diàn róng|điện dung ký sinh|parasitic capacitance
容值|róng zhí|giá trị điện dung|capacitance value
電感|diàn gǎn|cuộn cảm|inductor
感值|gǎn zhí|giá trị điện cảm|inductance value
諧振電感|xié zhèn diàn gǎn|cuộn cảm cộng hưởng|resonant inductor
共模電感|gòng mó diàn gǎn|cuộn cảm chế độ chung|common-mode choke
激磁電感|jī cí diàn gǎn|điện cảm từ hóa|magnetizing inductance
漏感|lòu gǎn|điện cảm rò|leakage inductance
寄生電感|jì shēng diàn gǎn|điện cảm ký sinh|parasitic inductance
變壓器|biàn yā qì|máy biến áp|transformer
磁芯|cí xīn|lõi từ|magnetic core
鐵芯|tiě xīn|lõi sắt|iron core
氣隙|qì xì|khe hở không khí|air gap
繞組|rào zǔ|cuộn dây|winding
匝數|zā shù|số vòng dây|number of turns
匝數比|zā shù bǐ|tỉ số vòng dây|turns ratio
磁通|cí tōng|từ thông|magnetic flux
磁通密度|cí tōng mì dù|mật độ từ thông|flux density
磁性元件|cí xìng yuán jiàn|linh kiện từ|magnetic component
電阻|diàn zǔ|điện trở|resistor
導通電阻|dǎo tōng diàn zǔ|điện trở dẫn (Rds(on))|on-resistance
保險絲|bǎo xiǎn sī|cầu chì|fuse
繼電器|jì diàn qì|rơ-le|relay
光耦合器|guāng ǒu hé qì|bộ ghép quang|optocoupler
緩衝電路|huǎn chōng diàn lù|mạch snubber|snubber circuit
電路板|diàn lù bǎn|bo mạch|printed circuit board
# Đại lượng, hiện tượng
輸入電壓|shū rù diàn yā|điện áp vào|input voltage
輸出電壓|shū chū diàn yā|điện áp ra|output voltage
輸入電流|shū rù diàn liú|dòng điện vào|input current
輸出電流|shū chū diàn liú|dòng điện ra|output current
輸出功率|shū chū gōng lǜ|công suất ra|output power
母線電壓|mǔ xiàn diàn yā|điện áp bus|bus voltage
直流鏈|zhí liú liàn|liên kết một chiều (DC-link)|DC link
額定電壓|é dìng diàn yā|điện áp định mức|rated voltage
額定電流|é dìng diàn liú|dòng điện định mức|rated current
額定功率|é dìng gōng lǜ|công suất định mức|rated power
峰值電流|fēng zhí diàn liú|dòng đỉnh|peak current
有效值|yǒu xiào zhí|giá trị hiệu dụng (RMS)|RMS value
平均值|píng jūn zhí|giá trị trung bình|average value
切換頻率|qiē huàn pín lǜ|tần số chuyển mạch|switching frequency
諧振頻率|xié zhèn pín lǜ|tần số cộng hưởng|resonant frequency
責任週期|zé rèn zhōu qí|chu kỳ nhiệm vụ (duty cycle)|duty cycle
佔空比|zhàn kōng bǐ|tỉ số đóng cắt (duty cycle)|duty cycle
死區時間|sǐ qū shí jiān|thời gian chết (dead time)|dead time
導通時間|dǎo tōng shí jiān|thời gian dẫn|on time
導通|dǎo tōng|dẫn (đóng)|to conduct; turn-on
關斷|guān duàn|ngắt|turn-off
截止|jié zhǐ|ngưng dẫn|cut-off
漣波|lián bō|gợn sóng|ripple
漣波電流|lián bō diàn liú|dòng gợn|ripple current
漣波電壓|lián bō diàn yā|điện áp gợn|ripple voltage
諧波|xié bō|sóng hài|harmonics
總諧波失真|zǒng xié bō shī zhēn|tổng méo hài (THD)|total harmonic distortion
突波|tú bō|xung đột biến (spike, surge)|surge; spike
湧入電流|yǒng rù diàn liú|dòng khởi động|inrush current
振鈴|zhèn líng|dao động tắt dần (ringing)|ringing
振盪|zhèn dàng|dao động|oscillation
過衝|guò chōng|vọt lố|overshoot
壓降|yā jiàng|sụt áp|voltage drop
飽和|bǎo hé|bão hòa|saturation
波形|bō xíng|dạng sóng|waveform
效率|xiào lǜ|hiệu suất|efficiency
功率密度|gōng lǜ mì dù|mật độ công suất|power density
損耗|sǔn hào|tổn hao|loss
切換損耗|qiē huàn sǔn hào|tổn hao chuyển mạch|switching loss
導通損耗|dǎo tōng sǔn hào|tổn hao dẫn|conduction loss
鐵損|tiě sǔn|tổn hao sắt|core loss
銅損|tóng sǔn|tổn hao đồng|copper loss
零電壓切換|líng diàn yā qiē huàn|chuyển mạch điện áp không (ZVS)|zero-voltage switching
零電流切換|líng diàn liú qiē huàn|chuyển mạch dòng không (ZCS)|zero-current switching
軟切換|ruǎn qiē huàn|chuyển mạch mềm|soft switching
硬切換|yìng qiē huàn|chuyển mạch cứng|hard switching
反向恢復|fǎn xiàng huī fù|phục hồi ngược|reverse recovery
滿載|mǎn zài|đầy tải|full load
輕載|qīng zài|tải nhẹ|light load
空載|kōng zài|không tải|no load
半載|bàn zài|nửa tải|half load
重載|zhòng zài|tải nặng|heavy load
負載|fù zài|tải|load
負載變動|fù zài biàn dòng|biến động tải|load transient
動態響應|dòng tài xiǎng yìng|đáp ứng động|dynamic response
暫態響應|zhàn tài xiǎng yìng|đáp ứng quá độ|transient response
暫態|zhàn tài|quá độ|transient
穩態|wěn tài|xác lập|steady state
# Điều khiển
控制器|kòng zhì qì|bộ điều khiển|controller
控制迴路|kòng zhì huí lù|vòng điều khiển|control loop
電壓迴路|diàn yā huí lù|vòng áp|voltage loop
電流迴路|diàn liú huí lù|vòng dòng|current loop
閉迴路|bì huí lù|vòng kín|closed loop
開迴路|kāi huí lù|vòng hở|open loop
回授|huí shòu|hồi tiếp|feedback
補償器|bǔ cháng qì|bộ bù|compensator
增益|zēng yì|hệ số khuếch đại|gain
增益邊限|zēng yì biān xiàn|độ dự trữ biên độ|gain margin
相位邊限|xiàng wèi biān xiàn|độ dự trữ pha|phase margin
頻寬|pín kuān|băng thông|bandwidth
交越頻率|jiāo yuè pín lǜ|tần số cắt|crossover frequency
轉移函數|zhuǎn yí hán shù|hàm truyền|transfer function
波德圖|bō dé tú|đồ thị Bode|Bode plot
脈寬調變|mò kuān tiáo biàn|điều chế độ rộng xung (PWM)|pulse-width modulation
電流模式|diàn liú mó shì|chế độ dòng|current mode
電壓模式|diàn yā mó shì|chế độ áp|voltage mode
斜率補償|xié lǜ bǔ cháng|bù độ dốc|slope compensation
連續導通模式|lián xù dǎo tōng mó shì|chế độ dẫn liên tục (CCM)|continuous conduction mode
不連續導通模式|bù lián xù dǎo tōng mó shì|chế độ dẫn gián đoạn (DCM)|discontinuous conduction mode
臨界導通模式|lín jiè dǎo tōng mó shì|chế độ dẫn tới hạn (CrM)|critical conduction mode
取樣|qǔ yàng|lấy mẫu|sampling
韌體|rèn tǐ|firmware|firmware
微控制器|wéi kòng zhì qì|vi điều khiển|microcontroller
緩啟動|huǎn qǐ dòng|khởi động mềm|soft start
# Nhiệt
接面溫度|jiē miàn wēn dù|nhiệt độ mối nối (junction)|junction temperature
環境溫度|huán jìng wēn dù|nhiệt độ môi trường|ambient temperature
殼溫|ké wēn|nhiệt độ vỏ|case temperature
溫升|wēn shēng|độ tăng nhiệt|temperature rise
熱阻|rè zǔ|nhiệt trở|thermal resistance
散熱|sàn rè|tản nhiệt|heat dissipation
散熱片|sàn rè piàn|tấm tản nhiệt|heatsink
散熱膏|sàn rè gāo|keo tản nhiệt|thermal paste
導熱墊|dǎo rè diàn|miếng dẫn nhiệt|thermal pad
熱影像|rè yǐng xiàng|ảnh nhiệt|thermal image
熱當機|rè dàng jī|treo do quá nhiệt|thermal shutdown
降額|jiàng é|giảm định mức (derating)|derating
降額曲線|jiàng é qū xiàn|đường cong giảm định mức|derating curve
# Bảo vệ, EMC, an toàn
過電流保護|guò diàn liú bǎo hù|bảo vệ quá dòng (OCP)|overcurrent protection
過電壓保護|guò diàn yā bǎo hù|bảo vệ quá áp (OVP)|overvoltage protection
過溫度保護|guò wēn dù bǎo hù|bảo vệ quá nhiệt (OTP)|overtemperature protection
短路保護|duǎn lù bǎo hù|bảo vệ ngắn mạch|short-circuit protection
過電流|guò diàn liú|quá dòng|overcurrent
過電壓|guò diàn yā|quá áp|overvoltage
短路|duǎn lù|ngắn mạch|short circuit
開路|kāi lù|hở mạch|open circuit
接地|jiē dì|nối đất|grounding
絕緣|jué yuán|cách điện|insulation
耐壓|nài yā|chịu áp, điện áp chịu đựng|withstand voltage
沿面距離|yán miàn jù lí|khoảng cách dò bề mặt|creepage distance
空間距離|kōng jiān jù lí|khoảng cách không khí|clearance
漏電流|lòu diàn liú|dòng rò|leakage current
電磁干擾|diàn cí gān rǎo|nhiễu điện từ (EMI)|electromagnetic interference
電磁相容|diàn cí xiāng róng|tương thích điện từ (EMC)|electromagnetic compatibility
共模雜訊|gòng mó zá xùn|nhiễu chế độ chung|common-mode noise
差模雜訊|chā mó zá xùn|nhiễu chế độ vi sai|differential-mode noise
雜訊|zá xùn|nhiễu|noise
濾波器|lǜ bō qì|bộ lọc|filter
濾波|lǜ bō|lọc|filtering
傳導測試|chuán dǎo cè shì|thử nhiễu dẫn|conducted emission test
輻射測試|fú shè cè shì|thử nhiễu bức xạ|radiated emission test
安規|ān guī|quy chuẩn an toàn|safety regulations
# Đo lường, thử nghiệm, sản xuất
示波器|shì bō qì|máy hiện sóng|oscilloscope
探棒|tàn bàng|đầu dò (probe)|probe
差動探棒|chā dòng tàn bàng|đầu dò vi sai|differential probe
電流探棒|diàn liú tàn bàng|đầu dò dòng|current probe
功率計|gōng lǜ jì|máy đo công suất|power meter
電子負載|diàn zǐ fù zài|tải điện tử|electronic load
雙脈衝測試|shuāng mò chōng cè shì|thử xung kép|double-pulse test
老化測試|lǎo huà cè shì|thử lão hóa|burn-in test
可靠度|kě kào dù|độ tin cậy|reliability
量測|liáng cè|đo đạc|measurement
模擬|mó nǐ|mô phỏng|simulation
樣機|yàng jī|mẫu thử (prototype)|prototype
規格|guī gé|thông số kỹ thuật|specification
規格書|guī gé shū|bảng thông số (datasheet)|datasheet
佈局|bù jú|bố trí mạch (layout)|layout
走線|zǒu xiàn|đường mạch|trace; routing
焊接|hàn jiē|hàn|soldering
良率|liáng lǜ|tỉ lệ đạt|yield
量產|liàng chǎn|sản xuất hàng loạt|mass production
試產|shì chǎn|sản xuất thử|pilot run
交期|jiāo qí|thời gian giao hàng|lead time
料號|liào hào|mã linh kiện|part number
替代料|tì dài liào|linh kiện thay thế|alternative part
改版|gǎi bǎn|sửa phiên bản|design revision
燒毀|shāo huǐ|cháy hỏng|burn out
失效|shī xiào|hỏng, mất tác dụng|failure
失效分析|shī xiào fēn xī|phân tích hỏng hóc|failure analysis
根本原因|gēn běn yuán yīn|nguyên nhân gốc|root cause
裕度|yù dù|độ dự trữ|margin
# Ứng dụng
儲能系統|chú néng xì tǒng|hệ thống lưu trữ năng lượng|energy storage system
電池管理系統|diàn chí guǎn lǐ xì tǒng|hệ thống quản lý pin (BMS)|battery management system
車載充電器|chē zài chōng diàn qì|bộ sạc trên xe (OBC)|on-board charger
充電樁|chōng diàn zhuāng|trụ sạc|charging station
不斷電系統|bú duàn diàn xì tǒng|bộ lưu điện (UPS)|uninterruptible power supply
資料中心|zī liào zhōng xīn|trung tâm dữ liệu|data center
伺服器電源|sì fú qì diàn yuán|nguồn máy chủ|server power supply
馬達驅動|mǎ dá qū dòng|điều khiển động cơ|motor drive
太陽能逆變器|tài yáng néng nì biàn qì|biến tần điện mặt trời|solar inverter
併網|bìng wǎng|hòa lưới|grid connection
電網|diàn wǎng|lưới điện|power grid
故障穿越|gù zhàng chuān yuè|vượt qua sự cố lưới (không ngắt kết nối)|fault ride-through
儲能|chú néng|tích trữ năng lượng|energy storage
雙向轉換器|shuāng xiàng zhuǎn huàn qì|bộ biến đổi hai chiều|bidirectional converter
機櫃|jī guì|tủ rack|rack
電池備援|diàn chí bèi yuán|pin dự phòng|battery backup
固態變壓器|gù tài biàn yā qì|biến áp bán dẫn (SST)|solid-state transformer
能量回收|néng liàng huí shōu|thu hồi năng lượng|energy recovery
模組化|mó zǔ huà|mô-đun hóa|modular
`;
/* Từ tiếng Anh kỹ sư hay nói xen vào câu tiếng Hoa: từ|tiếng Việt */
window.POWER_EN_TEXT = `
PFC|hiệu chỉnh hệ số công suất
MOSFET|transistor hiệu ứng trường MOS
IGBT|transistor lưỡng cực cổng cách ly
SiC|silicon carbide
GaN|gallium nitride
LLC|bộ chuyển đổi cộng hưởng LLC
DAB|cầu chủ động kép
buck|mạch giảm áp
boost|mạch tăng áp
flyback|mạch flyback
PWM|điều chế độ rộng xung
ZVS|chuyển mạch điện áp không
ZCS|chuyển mạch dòng không
EMI|nhiễu điện từ
EMC|tương thích điện từ
OCP|bảo vệ quá dòng
OVP|bảo vệ quá áp
OTP|bảo vệ quá nhiệt
THD|tổng méo hài
CCM|chế độ dẫn liên tục
DCM|chế độ dẫn gián đoạn
VDS|điện áp máng – nguồn
VGS|điện áp cổng – nguồn
dead time|thời gian chết
duty|chu kỳ nhiệm vụ
ripple|gợn sóng
layout|bố trí mạch
gate|cực cổng
driver|mạch lái
snubber|mạch dập xung
derating|giảm định mức
datasheet|bảng thông số
spec|thông số kỹ thuật
margin|độ dự trữ
sample|mẫu
issue|vấn đề
schedule|lịch trình
review|xem xét
bug|lỗi
debug|gỡ lỗi
firmware|phần mềm nhúng
PCB|bo mạch in
BOM|danh sách vật tư
DSP|bộ xử lý tín hiệu số
MCU|vi điều khiển
BMS|hệ thống quản lý pin
OBC|bộ sạc trên xe
UPS|bộ lưu điện
`;
