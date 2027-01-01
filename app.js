let __lucideRafId = 0;
function scheduleLucideIcons() {
  if (!window.lucide) return;
  if (__lucideRafId) return;
  __lucideRafId = requestAnimationFrame(() => {
    __lucideRafId = 0;
    if (window.lucide) window.lucide.createIcons();
  });
}

const RATES_TO_USD = {
USD: 1,
HKD: 7.8344,
MOP: 8.0982,
CNY: 6.6612
};
const CURRENCY_SYMBOL = {
MOP: 'MOP$',
HKD: 'HK$',
USD: 'US$',
CNY: 'CN¥'
};
const I18N = {
'zh-TW': {
modeProto: '互動原型',
modeFlow: '核心頁面流程',
tabOverview: '總覽',
tabLedger: '記帳',
tabBudget: '預算',
tabGoals: '目標',
tabPortfolio: '投資',
tabSettings: '設定',
titleOverview: '資產總覽',
titleLedger: '日常記帳',
titleBudget: '預算與分析',
titleGoals: '儲蓄與定投',
titlePortfolio: '投資組合',
titleSettings: '設定中心',
basePrefix: '基準：',
netWorth: '總資產淨值',
cashAccounts: '現金帳戶',
portfolioLabel: '投資組合',
origWallets: '原幣別帳戶',
defaultCurrency: '預設顯示幣別',
defaultCurrencyDesc: '切換全站總資產與圖表的換算基準',
langTitle: '介面語言',
langDesc: '切換 App 介面顯示語言',
setThemeTitle: '個性化介面',
setThemeDesc: '暱稱、頭像、結算日與 AI 語氣',
setSecTitle: '生物辨識 / 密碼鎖定',
setSecDesc: '生物辨識與 4 位數備用 PIN 碼',
setCloudTitle: '雲端跨平台同步',
setCloudDesc: 'Google 帳號 Firebase 即時同步',
setDataTitle: '資料備份 / 清空',
setDataDesc: '匯出還原 JSON 與歸零示範帳本',
setSpecTitle: '顯示 / 隱藏頁面規格',
setSpecDesc: '切換 UX 設計規格說明欄'
},
'zh-CN': {
modeProto: '互动原型',
modeFlow: '核心页面流程',
tabOverview: '总览',
tabLedger: '记账',
tabBudget: '预算',
tabGoals: '目标',
tabPortfolio: '投资',
tabSettings: '设置',
titleOverview: '资产总览',
titleLedger: '日常记账',
titleBudget: '预算与分析',
titleGoals: '储蓄与定投',
titlePortfolio: '投资组合',
titleSettings: '设置中心',
basePrefix: '基准：',
netWorth: '总资产净值',
cashAccounts: '现金账户',
portfolioLabel: '投资组合',
origWallets: '原币别账户',
defaultCurrency: '默认显示币别',
defaultCurrencyDesc: '切换全站总资产与图表的换算基准',
langTitle: '界面语言',
langDesc: '切换 App 界面显示语言',
setThemeTitle: '个性化界面',
setThemeDesc: '昵称、头像、结算日与 AI 语气',
setSecTitle: '生物识别 / 密码锁定',
setSecDesc: '生物识别与 4 位数备用 PIN 码',
setCloudTitle: '云端跨平台同步',
setCloudDesc: 'Google 账号 Firebase 实时同步',
setDataTitle: '数据备份 / 清空',
setDataDesc: '导出还原 JSON 与归零示范账本',
setSpecTitle: '显示 / 隐藏页面规格',
setSpecDesc: '切换 UX 设计规格说明栏'
},
'en': {
modeProto: 'Prototype',
modeFlow: 'Page Flow',
tabOverview: 'Home',
tabLedger: 'Ledger',
tabBudget: 'Budget',
tabGoals: 'Goals',
tabPortfolio: 'Invest',
tabSettings: 'Settings',
titleOverview: 'Overview',
titleLedger: 'Transactions',
titleBudget: 'Budget & Analytics',
titleGoals: 'Goals & DCA',
titlePortfolio: 'Portfolio',
titleSettings: 'Settings',
basePrefix: 'Base: ',
netWorth: 'Total Net Worth',
cashAccounts: 'Cash Accounts',
portfolioLabel: 'Portfolio',
origWallets: 'Currency Wallets',
defaultCurrency: 'Default Currency',
defaultCurrencyDesc: 'Base currency for net worth & charts',
langTitle: 'Interface Language',
langDesc: 'Switch app display language',
setThemeTitle: 'Appearance',
setThemeDesc: 'Nickname, avatar, cycle day & AI tone',
setSecTitle: 'Biometrics / Passcode',
setSecDesc: 'Biometric unlock & 4-digit PIN',
setCloudTitle: 'Cloud Sync',
setCloudDesc: 'Google Account Firebase real-time sync',
setDataTitle: 'Backup / Reset',
setDataDesc: 'Export or restore JSON & clear demo',
setSpecTitle: 'Toggle UX Spec Panel',
setSpecDesc: 'Show or hide design specifications'
}
};
function t(key) {
const lang = state.language || 'zh-TW';
return (I18N[lang] && I18N[lang][key]) || I18N['zh-TW'][key] || key;
}
async function fetchWithTimeout(url, options = {}, timeoutMs = 6500) {
const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), timeoutMs);
try {
return await fetch(url, { ...options, signal: controller.signal });
} finally {
clearTimeout(timer);
}
}
function buildCuratedMarketStocks100() {
  // Compact schema: [symbol, kind, name, sector, currency, price, changePct, pe, divYield, low52, high52, marketCap, [val, gro, def], fitFor, reason]
  const raw = [
    // === ETF (35 檔): 美股大盤與成長 (9) ===
    ['VOO','etf','Vanguard 標普500指數 ETF','美股大盤 ETF','USD',558.40,0.42,23.5,1.30,468.20,572.10,'ETF',[78,76,96],'懶人長期定投','分散持有美國前 500 大企業，超低費用率 0.03%，長期複利核心首選。'],
    ['VTI','etf','Vanguard 美國全市場 ETF','全市場指數 ETF','USD',296.80,0.35,23.0,1.35,246.50,305.40,'ETF',[80,78,95],'一檔買下全美股','橫跨大中小型美股逾 3,600 家企業，市場涵蓋度比標普 500 更全面。'],
    ['SPY','etf','SPDR 標普500指數 ETF','美股大盤 ETF','USD',605.20,0.38,23.6,1.25,508.10,618.90,'ETF',[77,76,95],'高流動性大盤','全球成交量最大的標普 500 ETF，流動性極佳、進出價差極小。'],
    ['QQQ','etf','Invesco 納斯達克100 ETF','科技成長 ETF','USD',524.60,0.68,28.8,0.58,423.40,540.80,'ETF',[74,90,78],'科技指數配置','一籃子囊括美國百大非金融科技龍頭，適合中長線定投分享 AI 紅利。'],
    ['QQQM','etf','Invesco 納指100迷你版 ETF','科技成長 ETF','USD',216.10,0.65,28.8,0.62,174.30,223.00,'ETF',[76,91,79],'低費率納指定投','與 QQQ 追蹤相同指數但費用率更低 (0.15%) 且單價親民，長抱定投更划算。'],
    ['VT','etf','Vanguard 全世界股票 ETF','全球配置 ETF','USD',121.40,0.22,19.8,1.95,103.50,125.60,'ETF',[83,72,94],'一檔分散全球','涵蓋美股、歐洲、日本及新興市場近萬檔股票，極致分散單一國家風險。'],
    ['VXUS','etf','Vanguard 美國以外全球 ETF','國際股票 ETF','USD',63.80,0.18,14.8,3.10,56.20,66.90,'ETF',[88,65,86],'國際估值分散','補足美股以外的歐亞已開發與新興市場，估值相對偏低且股息率較高。'],
    ['SCHG','etf','Schwab 美國大型成長股 ETF','美股成長 ETF','USD',27.85,0.54,31.2,0.42,22.10,29.40,'ETF',[78,93,76],'低費率成長定投','0.04% 超低費用率聚焦美國大型成長龍頭，單價親民適合小資分批累積。'],
    ['VUG','etf','Vanguard 美國成長股 ETF','美股成長 ETF','USD',412.30,0.58,31.8,0.48,332.00,428.50,'ETF',[75,91,77],'大型藍籌成長','由 Vanguard 發行的大型成長股指數，兼顧科技巨頭與高品質成長企業。'],
    // === ETF: 高股息與現金流 (6) ===
    ['SCHD','etf','Schwab 美國紅利高股息 ETF','高股息 ETF','USD',28.60,0.32,16.8,3.55,24.80,29.75,'ETF',[88,66,92],'現金流配息族','嚴選連續 10 年穩定配息且財務健康的高息藍籌，兼顧殖利率與股息成長。'],
    ['VYM','etf','Vanguard 美國高股息 ETF','高股息 ETF','USD',131.50,0.25,17.2,2.95,112.40,135.20,'ETF',[86,64,91],'穩健價值收息','分散持有逾 500 檔高股息美股，產業涵蓋金融、消費與能源，波動低。'],
    ['VIG','etf','Vanguard 股息成長 ETF','股息成長 ETF','USD',198.40,0.28,21.5,1.72,171.20,204.60,'ETF',[82,74,93],'進可攻退可守','鎖定連續 10 年以上調升股息的績優股，牛市跟漲、熊市抗跌力佳。'],
    ['JEPI','etf','JPMorgan 標普溢價月配 ETF','高息月配 ETF','USD',58.90,0.14,19.5,7.40,54.20,60.40,'ETF',[83,56,92],'低波動月配息','以防禦型標普成分股搭配選擇權溢價策略，每月發放現金流且波動低。'],
    ['JEPQ','etf','JPMorgan 納指溢價月配 ETF','高息月配 ETF','USD',56.40,0.45,24.5,9.20,49.80,59.10,'ETF',[84,68,86],'高息月配現金流','結合納斯達克 100 與掩護性買權，提供高頻月配息與部分科技成長性。'],
    ['DGRO','etf','iShares 股息成長核心 ETF','股息成長 ETF','USD',63.20,0.26,18.9,2.28,54.50,65.30,'ETF',[85,72,91],'平衡股息成長','兼顧殖利率與 5 年連續增息門檻，有效排除高息陷阱，適合長期核心配息。'],
    // === ETF: 債券與避險 (7) ===
    ['SGOV','etf','iShares 0-3月超短美債 ETF','短債避險 ETF','USD',100.48,0.02,0,4.55,100.22,100.75,'ETF',[82,40,99],'類現金停泊避險','極短天期美國國庫券 ETF，幾乎無利率波動風險，閒置美元停泊領息首選。'],
    ['BIL','etf','SPDR 1-3月美國國庫券 ETF','短債避險 ETF','USD',91.56,0.01,0,4.48,91.32,91.84,'ETF',[81,40,99],'美元活期替代','高流動性 1-3 個月美債 ETF，適合作為股市回調前保留的現金彈藥庫。'],
    ['TLT','etf','iShares 20年期以上長債 ETF','長天期美債 ETF','USD',90.25,-0.35,0,4.15,85.40,101.60,'ETF',[84,48,82],'降息循環避險','長天期美國公債對降息高度敏感，可作為股市大幅修正時的資產對沖工具。'],
    ['BND','etf','Vanguard 美國總體債券 ETF','綜合債券 ETF','USD',72.80,0.08,0,3.85,70.10,75.40,'ETF',[80,45,94],'股債平衡核心','一檔涵蓋美國公債與投資級公司債逾萬檔債券，經典股債配置基石。'],
    ['AGG','etf','iShares 美國核心綜合債 ETF','綜合債券 ETF','USD',98.40,0.06,0,3.82,94.80,101.90,'ETF',[80,45,94],'穩健收息配置','追蹤彭博美國綜合債券指數，月配息穩定且信用評級高，降低組合波動。'],
    ['GLD','etf','SPDR 黃金信託避險 ETF','黃金避險 ETF','USD',248.60,0.52,0,0,188.40,258.90,'ETF',[72,66,92],'通膨與地緣避險','全球規模最大實物黃金 ETF，對沖地緣政治與貨幣貶值風險的經典工具。'],
    ['IAU','etf','iShares 黃金信託低費率 ETF','黃金避險 ETF','USD',50.85,0.50,0,0,38.50,52.95,'ETF',[75,66,93],'長抱黃金首選','同樣持有實物黃金但年費僅 0.25%（較 GLD 低），更適合長期資產避險配置。'],
    // === ETF: 產業主題 (9) ===
    ['SMH','etf','VanEck 半導體產業龍頭 ETF','半導體 ETF','USD',251.40,1.15,29.5,0.48,186.20,283.10,'ETF',[77,94,68],'AI 晶片核心','重倉輝達、台積電與博通等前 25 大半導體巨頭，AI 算力趨勢最直接受惠。'],
    ['SOXX','etf','iShares 半導體指數 ETF','半導體 ETF','USD',224.80,0.92,28.4,0.68,182.50,260.40,'ETF',[78,90,70],'均衡半導體配置','單一持股上限較 SMH 分散，涵蓋美國上市主要晶片設計與設備廠。'],
    ['XLK','etf','SPDR 美國科技類股 ETF','科技類股 ETF','USD',236.50,0.64,30.2,0.66,192.40,244.80,'ETF',[74,89,78],'純美股科技核心','聚焦標普 500 資訊科技板塊，重倉微軟、蘋果與輝達，純度高於 QQQ。'],
    ['XLF','etf','SPDR 美國金融類股 ETF','金融類股 ETF','USD',49.85,0.34,16.4,1.42,38.20,51.60,'ETF',[84,72,82],'金融復甦價值','涵蓋波克夏、摩根大通與 Visa 等金融巨頭，估值相對大盤偏低。'],
    ['XLE','etf','SPDR 美國能源類股 ETF','能源股息 ETF','USD',91.40,-0.28,13.5,3.25,81.90,98.60,'ETF',[86,62,80],'抗通膨能源收息','聚焦埃克森美孚與雪佛龍等能源巨頭，具高自由現金流與通膨對沖屬性。'],
    ['XLV','etf','SPDR 美國醫療保健 ETF','醫療防禦 ETF','USD',144.20,0.19,20.4,1.58,136.80,159.40,'ETF',[83,72,90],'景氣抗跌防禦','醫療需求具剛性不受景氣循環影響，結合禮來與聯合健康等藥企龍頭。'],
    ['XLP','etf','SPDR 美國必需消費防禦 ETF','必需消費 ETF','USD',81.60,0.12,21.8,2.55,72.40,84.50,'ETF',[79,60,94],'熊市避風港','網羅好市多、沃爾瑪、寶僑與可口可樂，市場震盪時防守力表現突出。'],
    ['ARKK','etf','ARK 新興顛覆創新 ETF','主題成長 ETF','USD',56.80,1.85,48.0,0,39.50,64.20,'ETF',[62,86,44],'高彈性衛星倉','主動聚焦自駕、基因與新興科技題材，波動極大僅適合小比例衛星配置。'],
    ['IBIT','etf','iShares 比特幣現貨 ETF','數位資產 ETF','USD',54.20,2.10,0,0,26.80,61.50,'ETF',[64,92,42],'合規加密資產','貝萊德發行之比特幣現貨 ETF，免管理冷錢包即可在券商帳戶小額配置。'],
    // === ETF: 港股常用 ETF (4) ===
    ['2800.HK','etf','盈富基金 Tracker Fund','港股大盤 ETF','HKD',22.42,-0.55,10.5,3.42,17.80,24.90,'126B',[92,62,86],'港澳港幣收息首選','追蹤香港恒生指數，估值僅約 10.5x 且殖利率逾 3.4%，港幣買入零匯損。'],
    ['3033.HK','etf','南方東英恆生科技 ETF','港股科技 ETF','HKD',4.86,1.12,17.8,0.45,3.25,5.68,'38B',[85,84,62],'一鍵佈局中概科技','涵蓋騰訊、阿里、美團、小米等 30 大科技股，低門檻捕捉港股科技反彈。'],
    ['2828.HK','etf','恆生中國企業指數 ETF','港股國企 ETF','HKD',78.50,-0.40,9.4,3.65,60.20,86.40,'32B',[90,60,84],'低估值國企指數','聚焦香港上市核心中資龍頭與大型國企，本益比不到 10 倍具估值保護。'],
    ['3110.HK','etf','Global X 恆生高股息率 ETF','港股高息 ETF','HKD',26.40,0.28,7.6,7.85,21.50,27.90,'4.8B',[91,52,88],'高息港幣現金流','精選 50 檔香港高股息藍籌與內銀公用股，股息率近 7.8%，適合收息族。'],

    // === 美股 (40 檔): 科技與 AI 龍頭 (19) ===
    ['AAPL','stock','Apple 蘋果','消費電子生態系','USD',242.80,0.35,33.2,0.42,164.08,248.90,'3.68T',[68,76,88],'高護城河核心','軟硬體生態黏著度全球第一，服務營收毛利高且回購力道強勁。'],
    ['MSFT','stock','Microsoft 微軟','雲端與企業 AI','USD',442.50,0.48,31.5,0.75,385.58,468.35,'3.29T',[82,88,89],'穩健核心成長','Azure 雲端與 Copilot 企業級 AI 現金流極度穩健，兼具防禦與成長。'],
    ['NVDA','stock','NVIDIA 輝達','AI 運算晶片','USD',138.60,1.45,42.5,0.03,75.60,152.89,'3.40T',[82,97,65],'AI 算力絕對霸主','全球資料中心 GPU 市佔逾 8 成，CUDA 護城河深厚，適合逢回分批佈局。'],
    ['GOOGL','stock','Alphabet 谷歌','搜尋與雲端 AI','USD',186.40,0.82,22.4,0.44,140.50,196.80,'2.28T',[93,86,85],'低估值 AI 巨頭','本益比在美股七雄中最具性價比，搜尋、YouTube 與雲端三引擎齊發。'],
    ['AMZN','stock','Amazon 亞馬遜','電商與 AWS 雲端','USD',224.80,0.95,38.4,0,151.61,231.20,'2.36T',[84,91,82],'雲端電商雙引擎','AWS 雲端市佔領先全球且廣告業務高毛利快速擴張，獲利能力持續攀升。'],
    ['META','stock','Meta Platforms','社群廣告與 AI','USD',618.40,0.72,26.8,0.32,414.50,638.40,'1.56T',[86,89,78],'高利潤 AI 廣告','AI 演算法大幅提升社群廣告變現效率，自由現金流極為充沛。'],
    ['TSLA','stock','Tesla 特斯拉','電動車與自駕 AI','USD',388.50,-1.25,95.0,0,138.80,425.00,'1.24T',[52,92,50],'高波動題材觀察','FSD 自駕、機器人與儲能想像空間龐大，但估值與波動高宜控制倉位。'],
    ['AVGO','stock','Broadcom 博通','客製化 AI 晶片','USD',182.40,1.65,36.8,1.28,119.75,198.50,'852B',[78,92,76],'ASIC 與網通龍頭','雲端巨頭客製化 AI 晶片 (ASIC) 核心供應商，兼具股息成長與高毛利。'],
    ['TSM','stock','台積電 ADR','晶圓代工龍頭','USD',198.60,0.88,26.4,1.35,125.78,212.60,'1.03T',[86,91,80],'先進製程無可取代','全球所有頂級 AI 晶片皆仰賴其先進製程代工，護城河極深且估值合理。'],
    ['AMD','stock','AMD 超微半導體','AI 與伺服器晶片','USD',136.20,-0.65,34.5,0,121.80,227.30,'221B',[84,88,66],'AI 晶片二哥','資料中心 CPU 市佔穩步提升，股價回調至 52 週低檔區具反彈潛力。'],
    ['ASML','stock','ASML 艾司摩爾','半導體微影設備','USD',712.50,0.52,32.8,0.95,645.20,1110.09,'281B',[85,86,78],'獨佔 EUV 設備','全球唯一極紫外光 (EUV) 曝光機壟斷供應商，回檔後浮現中長線價值。'],
    ['NFLX','stock','Netflix 網飛','串流媒體龍頭','USD',912.40,0.78,44.2,0,542.01,936.50,'390B',[68,86,76],'串流現金牛','付費會員規模與廣告方案持續帶動獲利創高，內容定價權領先同業。'],
    ['ORCL','stock','Oracle 甲骨文','雲端資料庫 AI','USD',176.80,0.44,29.6,0.90,112.10,198.31,'492B',[78,86,80],'企業雲端翻身','OCI 雲端基礎設施受惠 AI 算力大單高速成長，傳統資料庫現金流穩定。'],
    ['CRM','stock','Salesforce 賽富時','企業 SaaS 與 AI','USD',348.20,0.36,33.5,0.46,212.00,369.00,'334B',[77,82,78],'AI 代理軟體領袖','全球 CRM 龍頭，推動 Agentforce 企業級 AI 代理開啟新一輪訂閱變現。'],
    ['ADBE','stock','Adobe 奧多比','創意軟體訂閱','USD',478.60,-0.82,25.4,0,433.97,638.25,'211B',[85,80,78],'高毛利訂閱護城河','創意與文件軟體訂閱制毛利逾 88%，回調至 52 週偏低區間具估值優勢。'],
    ['PLTR','stock','Palantir 帕蘭泰爾','政府與企業 AI','USD',72.40,2.35,145.0,0,20.33,80.91,'164B',[48,95,54],'AI 軟體明星股','AIP 企業 AI 平台落地強勁並納入標普 500，但本益比極高僅宜小額追勢。'],
    ['QCOM','stock','Qualcomm 高通','邊緣 AI 晶片','USD',162.80,0.28,15.8,2.10,148.50,230.63,'181B',[90,78,76],'低估值邊緣 AI','手機與車用晶片龍頭，本益比不到 16x 並配發逾 2% 股息，估值安全邊際高。'],
    ['INTC','stock','Intel 英特爾','傳統晶片與代工','USD',22.40,-1.10,45.0,0,18.51,46.63,'96B',[76,54,58],'轉型谷底觀察','正處於晶圓代工重組與縮減開支陣痛期，股價深跌僅適合高風險逆向觀察。'],
    ['MU','stock','Micron 美光科技','HBM 記憶體','USD',104.50,1.20,16.5,0.44,84.12,157.54,'116B',[86,85,62],'AI 記憶體受惠','AI 伺服器對高頻寬記憶體 (HBM) 需求倍增，循環回調後估值具吸引力。'],
    // === 美股: 消費與金融護城河 (13) ===
    ['BRK.B','stock','Berkshire Hathaway 波克夏','綜合價值旗艦','USD',468.50,0.30,21.5,0,382.10,491.67,'1.01T',[84,72,96],'抗跌價值防禦','巴菲特旗艦坐擁龐大現金與保險實業護城河，市場震盪時抗跌力極佳。'],
    ['JPM','stock','JPMorgan 摩根大通','美國金融龍頭','USD',244.20,0.42,13.6,2.05,176.40,254.31,'689B',[88,74,85],'全美最強銀行','資產品質與獲利能力居華爾街之冠，估值合理且股息穩定成長。'],
    ['V','stock','Visa 威士卡','全球支付網路','USD',312.40,0.38,29.2,0.76,252.70,318.20,'614B',[78,82,91],'印鈔級支付壟斷','全球刷卡手續費抽成生意，營業利潤率逾 65% 且不受信用呆帳風險影響。'],
    ['MA','stock','Mastercard 萬事達卡','全球支付網路','USD',526.80,0.41,34.5,0.58,428.86,537.70,'485B',[76,84,90],'跨境消費受惠','與 Visa 雙寡頭壟斷全球支付網路，跨境旅遊與數位支付長期順風。'],
    ['COST','stock','Costco 好市多','會員制必需消費','USD',978.40,0.55,52.8,0.48,708.10,998.50,'434B',[60,79,93],'優質消費護城河','會員續費率逾 92% 現金流極穩健，但目前估值偏高建議逢回分批配置。'],
    ['WMT','stock','Walmart 沃爾瑪','零售量販霸主','USD',94.60,0.40,36.2,0.88,58.56,96.18,'760B',[70,76,94],'抗通膨零售王','平價日用消費與電商廣告成長雙收，景氣好壞皆能維持強勁客流。'],
    ['KO','stock','Coca-Cola 可口可樂','股息王防禦消費','USD',63.40,0.12,22.4,3.06,57.93,73.53,'273B',[84,58,95],'連增 60 年股息','全球飲料龍頭具強大定價權，連續逾 60 年調高股息，經典防守收息股。'],
    ['PEP','stock','PepsiCo 百事公司','零食飲料防禦','USD',158.20,-0.15,19.4,3.42,154.10,183.41,'217B',[88,60,93],'低檔高息消費','兼營零食與飲料，股價回落至 52 週低檔使殖利率升至 3.4% 以上。'],
    ['MCD','stock','McDonald\'s 麥當勞','全球餐飲特許','USD',294.50,0.22,24.8,2.40,243.53,317.90,'211B',[81,66,91],'收租型餐飲龍頭','以加盟權利金與黃金地段收租為核心獲利，毛利穩定且連續增息。'],
    ['SBUX','stock','Starbucks 星巴克','全球咖啡連鎖','USD',98.40,-0.30,28.5,2.48,71.55,107.66,'112B',[78,68,78],'品牌重塑觀察','新任執行長啟動門市體驗與營運改革，具品牌黏性但須追蹤同店銷售復甦。'],
    ['NKE','stock','Nike 耐吉','運動服飾龍頭','USD',78.60,-0.45,24.2,2.04,70.75,107.43,'117B',[84,64,78],'超跌品牌修復','運動鞋龍頭近年經歷庫存調整與換帥，股價位於 52 週低檔區等待拐點。'],
    ['PG','stock','Procter & Gamble 寶僑','日用消費品股息王','USD',171.20,0.15,25.2,2.36,154.25,180.43,'402B',[79,60,96],'極致日用防禦','旗下涵蓋洗護與家清日用品，需求極剛性，為熊市防禦資產標配。'],
    ['DIS','stock','Walt Disney 迪士尼','娛樂與主題樂園','USD',114.80,0.48,22.8,0.87,83.91,123.74,'208B',[82,72,76],'IP 樂園復甦','串流業務轉虧為盈加上主題樂園現金流穩健，估值修復空間浮現。'],
    // === 美股: 醫療與工業能源 (8) ===
    ['LLY','stock','Eli Lilly 禮來製藥','減重藥與創新醫藥','USD',798.50,0.92,48.5,0.66,680.10,972.53,'758B',[72,94,82],'醫藥成長霸主','GLP-1 減重與糖尿病神藥需求爆發，長線營收成長動能領先全球藥廠。'],
    ['UNH','stock','UnitedHealth 聯合健康','醫療保險龍頭','USD',562.40,-0.35,20.2,1.50,436.38,630.73,'518B',[86,78,89],'穩健醫療藍籌','全美最大醫保與健康服務集團，長期獲利複合成長穩定，回檔具防禦價值。'],
    ['JNJ','stock','Johnson & Johnson 嬌生','多元製藥與醫材','USD',151.80,0.14,15.2,3.26,143.13,168.85,'366B',[90,62,95],'AAA 評級高息防禦','少數獲 AAA 最高信評企業，本益比 15x 且股息率逾 3.2%，防禦性極強。'],
    ['XOM','stock','Exxon Mobil 埃克森美孚','能源石油巨頭','USD',115.60,-0.25,13.8,3.42,102.20,126.34,'508B',[87,64,84],'高息能源巨擘','全球最大上市石油公司之一，低成本油田帶來龐大現金流與穩定增息。'],
    ['CVX','stock','Chevron 雪佛龍','能源高股息龍頭','USD',158.40,-0.18,14.6,4.12,135.37,167.11,'285B',[88,62,85],'4% 高息抗通膨','逾 4% 殖利率搭配強勁庫藏股回購，是能源板塊兼顧現金流的防禦選股。'],
    ['CAT','stock','Caterpillar 卡特彼勒','基建與工業機械','USD',386.20,0.52,17.8,1.46,288.40,418.50,'187B',[82,78,80],'基建與資料中心受惠','重型工程機械龍頭並受惠 AI 資料中心備用發電設備需求，獲利穩健。'],
    ['BA','stock','Boeing 波音','航太國防製造','USD',168.50,-0.62,0,0,137.03,215.20,'126B',[66,64,56],'雙寡頭轉機觀察','全球民航雙寡頭在手訂單龐大，但產能與品質重整需耐心觀察基本面翻身。'],
    ['COIN','stock','Coinbase 加密交易所','數位金融平台','USD',296.40,2.85,42.0,0,114.51,349.75,'74B',[62,90,42],'加密週期高彈性','美國最大合規加密貨幣交易所，高度連動比特幣行情，波動劇烈宜嚴控倉位。'],

    // === 港股 (25 檔): 科技互聯網 (8) ===
    ['0700.HK','stock','騰訊控股 Tencent','港股科技龍頭','HKD',412.60,0.85,15.8,1.12,260.20,482.00,'3.82T',[91,82,82],'港股核心壓艙石','微信生態、遊戲與廣告現金流極強，持續大手筆回購註銷，港股首選龍頭。'],
    ['9988.HK','stock','阿里巴巴 Alibaba','電商與雲端 AI','HKD',86.40,0.62,11.2,1.85,64.60,118.70,'1.65T',[93,74,76],'低估值電商回購','本益比僅約 11x 且帳上現金龐大，積極派息回購並押注通義千問雲端 AI。'],
    ['3690.HK','stock','美團 Meituan','本地生活龍頭','HKD',164.80,1.25,21.5,0,61.15,217.00,'996B',[82,86,70],'外賣到店護城河','中國外賣與本地生活龍頭市佔穩固，獲利進入釋放期且積極拓展海外市場。'],
    ['1810.HK','stock','小米集團 Xiaomi','智慧家電與電車','HKD',30.85,1.65,28.4,0,12.12,32.40,'770B',[76,90,72],'人車家全生態成長','智慧手機穩居全球前三，小米汽車 SU7 銷量超預期打開全新成長曲線。'],
    ['9618.HK','stock','京東集團 JD.com','自營電商物流','HKD',146.20,0.75,10.8,2.15,81.55,192.30,'432B',[92,72,76],'低估家電消費受惠','自營供應鏈與物流體驗領先，受惠家電以舊換新政策且本益比僅約 11 倍。'],
    ['9999.HK','stock','網易 NetEase','遊戲研發現金牛','HKD',142.60,0.48,13.5,2.65,114.20,178.40,'458B',[90,74,80],'穩健遊戲高毛利','長青精品遊戲現金流極穩健，估值約 13.5x 搭配穩定派息與回購。'],
    ['9888.HK','stock','百度集團 Baidu','搜尋與無人駕駛','HKD',84.50,-0.40,9.8,0,75.20,116.80,'237B',[92,68,72],'超跌 AI 與自駕','核心搜尋面臨競爭但估值不到 10 倍，蘿蔔快跑無人車與文心 AI 具選擇權價值。'],
    ['1211.HK','stock','比亞迪股份 BYD','新能源車全球龍頭','HKD',272.40,1.10,19.6,1.25,167.80,320.80,'792B',[84,88,76],'電動車垂直霸主','全球新能源車銷量第一，自研電池與混動成本優勢領先並加速出海擴張。'],
    // === 港股: 高息收息與銀行 (11) ===
    ['0941.HK','stock','中國移動 China Mobile','高息電訊防禦','HKD',74.20,0.28,10.8,6.75,62.40,78.90,'1.59T',[91,60,96],'港澳穩健收息王','電訊壟斷現金流如印鈔機，股息率近 6.8% 且派息比率提升，防禦首選。'],
    ['0005.HK','stock','匯豐控股 HSBC','國際高息銀行','HKD',73.85,0.45,7.9,6.85,58.20,76.40,'1.33T',[92,62,88],'季配高息＋回購','港澳人最熟悉的老牌銀行，季度穩定派息近 7% 加上持續回購支撐股價。'],
    ['1299.HK','stock','友邦保險 AIA','港澳亞太保險龍頭','HKD',58.40,0.35,14.2,2.85,45.25,74.55,'642B',[88,76,84],'港澳訪客保單受惠','深耕港澳與東南亞高淨值壽險市場，新業務價值強勁且股價處中低檔區。'],
    ['0388.HK','stock','香港交易所 HKEX','金融基礎設施','HKD',306.40,0.95,30.5,2.88,212.20,397.80,'388B',[80,78,86],'獨佔港股收費站','獨佔香港股市與互聯互通交易結算，大市成交放大時獲利爆發力極強。'],
    ['0939.HK','stock','建設銀行 CCB','國有大行高息','HKD',6.18,0.16,4.5,7.15,4.42,6.42,'1.55T',[94,50,90],'7% 穩健收息內銀','四大國有銀行核心標的，本益比不到 5 倍、股息率逾 7%，適合長線收息。'],
    ['1398.HK','stock','工商銀行 ICBC','宇宙第一大行','HKD',4.82,0.20,4.6,6.95,3.62,5.02,'1.72T',[94,50,91],'超低估高息藍籌','資產規模全球最大銀行，派息紀錄極穩健，與港幣計價配置相得益彰。'],
    ['3988.HK','stock','中國銀行 BOC','跨境外匯大行','HKD',3.84,0.18,4.8,6.75,2.86,3.98,'1.13T',[93,52,90],'港澳背景穩健派息','海外與港澳業務比重最高的國有大行，低門檻即可累積高息現金流。'],
    ['2388.HK','stock','中銀香港 BOCHK','香港本地銀行','HKD',25.40,0.32,7.4,6.65,18.90,26.85,'268B',[91,58,90],'粵港澳大灣區銀行','資產質素優異的香港發鈔銀行，受惠大灣區跨境理財通並享逾 6.6% 高息。'],
    ['0883.HK','stock','中國海油 CNOOC','高息能源央企','HKD',18.96,-0.42,5.8,7.40,12.80,23.80,'901B',[93,64,84],'低成本高息油股','桶油開採成本全球極低，現金流豐厚且股息率逾 7%，兼具抗通膨特性。'],
    ['1088.HK','stock','中國神華 Shenhua','高息煤炭電力','HKD',33.60,0.25,10.2,7.20,26.50,40.30,'668B',[90,56,90],'高息派息典範','煤電一體化龍頭獲利穩定度高，長年維持高派息比率，為港股防禦收息名股。'],
    ['2318.HK','stock','中國平安 Ping An','綜合金融保險','HKD',46.80,0.65,7.2,5.65,29.80,59.80,'852B',[92,68,78],'低估高息保險','壽險改革見效並受惠陸港股市回暖，本益比約 7 倍、股息率逾 5.6%。'],
    // === 港股: 公用與本地藍籌 (6) ===
    ['0002.HK','stock','中電控股 CLP','香港電力公用','HKD',66.80,0.15,14.5,4.65,60.40,71.85,'168B',[85,54,95],'港人經典公用收息','香港九龍新界電力供應龍頭，季度派息穩定，公用股中的防禦核心。'],
    ['0003.HK','stock','香港中華煤氣 Towngas','香港燃氣公用','HKD',6.15,0.10,18.2,5.68,5.42,6.68,'115B',[82,52,92],'剛性燃氣收息','香港唯一管道煤氣供應商，現金流穩定且殖利率逾 5.6%，波動偏低。'],
    ['0006.HK','stock','電能實業 Power Assets','全球基建公用','HKD',51.90,0.22,18.0,5.45,41.60,55.20,'111B',[86,54,96],'零負債高息公用','業務遍佈英澳港電網基建，財務極為保守穩健，股息率逾 5.4% 抗跌力強。'],
    ['0016.HK','stock','新鴻基地產 SHKP','香港地產龍頭','HKD',78.40,0.38,10.6,4.85,65.65,91.10,'227B',[88,58,84],'優質收租物業龍頭','香港資產負債表最穩健的地產商，核心商場收租現金流厚實且估值折讓大。'],
    ['0001.HK','stock','長和 CK Hutchison','全球基建港口零售','HKD',41.20,0.24,6.8,6.10,35.60,45.80,'158B',[91,54,86],'多元跨國低估值','涵蓋港口、屈臣氏零售與歐亞基建，股價大幅折讓於資產淨值並配息逾 6%。'],
    ['0027.HK','stock','銀河娛樂 Galaxy Ent.','澳門綜合渡假村','HKD',35.60,0.82,16.5,2.80,27.90,46.40,'156B',[86,74,76],'澳門本土龍頭藍籌','澳門綜合旅遊休閒龍頭，財務零淨負債且受惠港澳旅客回升，恢復穩健派息。']
  ];
  return raw.map(([symbol, kind, name, sector, currency, price, changePct, pe, divYield, low52, high52, marketCap, sc, fitFor, reason]) => ({
    symbol,
    kind,
    ...(currency === 'HKD' ? { market: 'HK' } : {}),
    name,
    sector,
    currency,
    price,
    changePct,
    pe,
    divYield,
    low52,
    high52,
    marketCap,
    scores: { value: sc[0], growth: sc[1], defensive: sc[2] },
    fitFor,
    reason
  }));
}
const CURATED_MARKET_STOCKS_100 = buildCuratedMarketStocks100();
const state = {
mode: 'prototype', // 'prototype' | 'flow'
activeTab: 'overview', // 'overview' | 'ledger' | 'budget' | 'goals' | 'portfolio'
overviewSubTab: 'main', // 'main' | 'trend'
longTermYears: 3,
longTermReturn: 7,
ledgerSubTab: 'tx', // 'tx' | 'budget'
portfolioSubTab: 'holdings', // 'holdings' | 'ai' | 'goals'
marketSentiment: {
vix: 18.73,
vixChangePct: -2.75,
vixUpdated: '2026-12-02 收盤',
news: [
{
tag: '利率宏觀',
tone: 'cautious',
title: 'Fed 利率會議前夕，S&P 500 收復 Q4 跌幅 50%',
summary: '市場關注下週 FOMC 對 2027 年利率展望與非農數據，高估值板塊短線仍受利率預期牽動。',
source: 'FOREX.com',
url: 'https://www.forex.com/en-sg/news-and-analysis/sandp-500-grinds-higher-as-markets-look-ahead-to-the-fed/'
},
{
tag: 'AI 波動',
tone: 'volatile',
title: '七巨頭今年僅 Apple、Amazon 跑贏大盤，AI 股呈現分化',
summary: 'NVIDIA 年內回檔近 20%，受 AI 資本支出疑慮與國會聽證影響，晶片股短線波動加劇。',
source: 'Motley Fool',
url: 'https://www.fool.com/investing/2026/12/02/only-two-magnificent-seven-stocks-are-beating-the-s-and-p-500-this-year-are-the-losers-smart-buys-now/'
},
{
tag: '市場情緒',
tone: 'neutral',
title: 'VIX 由 11 月下旬 35.89 高位回落至 18.73',
summary: '恐慌情緒明顯降溫，但美股剛經歷連三月震盪，建議維持分批配置並保留現金緩衝。',
source: 'Cboe / MarketWatch',
url: 'https://www.cboe.com/tradable-products/vix/'
}
]
},
aiStrategy: 'balanced', // 'balanced' | 'value' | 'defensive' | 'growth'
aiRisk: 'moderate', // 'conservative' | 'moderate' | 'aggressive'
aiTypeFilter: 'all', // 'all' | 'etf' | 'stock'
baseCurrency: 'MOP',
language: 'zh-TW',
defaultPayService: 'boc_macau',
rates: { USD: 1, HKD: 7.8344, MOP: 8.0982, CNY: 6.6612 },
hkdParityMode: false,
rateMeta: { updatedAt: '2026-12-03 參考', isLive: false },
specVisible: true,
ledgerFilterType: 'all', // 'all' | 'expense' | 'income'
ledgerFilterCurrency: 'all', // 'all' | 'MOP' | 'HKD' | 'USD'
ledgerSearch: '',
monthlyBudgetMOP: 14000,
categoryBudgetsMOP: {
'餐飲美食': 4000,
'交通出行': 1000,
'日常購物': 3000,
'居住帳單': 4500,
'娛樂休閒': 1500
},
customExpenseCats: [
{ name: '餐飲美食', icon: '🍜' },
{ name: '交通出行', icon: '🚌' },
{ name: '日常購物', icon: '🛍️' },
{ name: '居住帳單', icon: '🏠' },
{ name: '娛樂休閒', icon: '🎉' }
],
customIncomeCats: [
{ name: '薪資收入', icon: '💼' },
{ name: '投資股息', icon: '📈' },
{ name: '兼職獎金', icon: '✨' },
{ name: '其他收入', icon: '🧧' }
],
accounts: [
{ id: 'acc_mop', name: '澳門日常帳戶', currency: 'MOP', balance: 28450 }
],
creditCards: [
{ id: 'cc_1', bank: '中銀澳門', name: 'Visa 白金卡', last4: '4829', currency: 'MOP', limit: 35000, used: 3860, dueDay: 5 }
],
sharedCreditPools: [],
liabilities: [
{ id: 'lib_1', name: '手機免息分期', currency: 'MOP', amount: 4800, monthlyDue: 800 }
],
subscriptions: [
{ id: 'sub_1', name: 'iCloud+ 雲端空間', currency: 'MOP', amount: 23, day: 15, category: '居住帳單' },
{ id: 'sub_2', name: 'Netflix 串流訂閱', currency: 'HKD', amount: 78, day: 8, category: '娛樂休閒' },
{ id: 'sub_3', name: '房租與管理費', currency: 'MOP', amount: 4200, day: 1, category: '居住帳單' }
],
merchantCatRules: {},
macauPayrollCfg: {
baseSalary2026: 11700,
annualRaiseMop: 500,
raiseStartMonth: 4,
fssFixedMop: 30,
cpfEmpRate: 0.05,
cpfErRate: 0.05,
expFamilyPre: 2000,
expFamilyPost: 3000,
expFoodPost: 600,
expTelecom: 176,
expCardDebt: 700,
expCousinDebt: 2000,
expPhoneInst: 2000,
cnyBonusEnabled: true,
cnyBonusMonths: 1,
cnyBonusOverrideMop: 0,
cashShareEnabled: true,
cashShareMop: 10000,
disabilityEnabled: true,
disabilityMop: 10000,
postedLog: {}
},
retire48Blueprint: {
mode: 'disciplined',
flexBufferMop: 784,
extraInvestRatio: 0.8,
startYm: '2027-06',
endYm: '2044-12',
birthYear: 1996,
schgCagr: 10,
cpfAnnualRate: 3.5,
qqqiWeightPct: 60,
qqqiGrossYieldPct: 14,
usWithholding30: true,
schgSell4Pct: false
},
security: { lockEnabled: false, pin: '', webauthnCredId: '' },
theme: {
darkMode: false, autoNightMode: false, nightStartHour: 19, nightEndHour: 7, hideAmounts: false,
nickname: '雄力', avatarDataUrl: '', billingCycleDay: 1, aiTone: 'gentle'
},
transactions: [
{ id: 't1', type: 'expense', amount: 145, currency: 'MOP', category: '餐飲美食', date: '2026-12-03', note: '茶餐廳午餐與咖啡' },
{ id: 't2', type: 'expense', amount: 320, currency: 'HKD', category: '日常購物', date: '2026-12-02', note: '日用品補貨', methodLabel: 'Visa •••• 4829' },
{ id: 't3', type: 'income', amount: 85, currency: 'USD', category: '投資股息', date: '2026-12-01', note: 'VOO 季度配息' },
{ id: 't4', type: 'expense', amount: 4200, currency: 'MOP', category: '居住帳單', date: '2026-12-01', note: '12 月房租與水電' },
{ id: 't5', type: 'expense', amount: 68, currency: 'MOP', category: '交通出行', date: '2026-11-30', note: '的士與出行車資' },
{ id: 't6', type: 'income', amount: 24500, currency: 'MOP', category: '薪資收入', date: '2026-11-28', note: '11 月薪資入帳' },
{ id: 't7', type: 'expense', amount: 540, currency: 'HKD', category: '娛樂休閒', date: '2026-11-25', note: '週末聚餐與電影' }
],
savedFromWishlistMOP: 680,
wishlist: [
{ id: 'w_1', name: '法式小眾托特包', amount: 1280, currency: 'MOP', createdAt: Date.now() - 26 * 3600 * 1000 }
],
goals: [
{ id: 'g1', title: '緊急預備金（6 個月）', currency: 'MOP', current: 68000, target: 90000 },
{ id: 'g2', title: '2027 日本關西旅行', currency: 'HKD', current: 14500, target: 22000 },
{ id: 'g3', title: '美股長期投資儲備', currency: 'USD', current: 4200, target: 10000 }
],
dcaPlans: [
{ id: 'd1', name: 'S&P 500 指數 ETF (VOO)', amount: 400, currency: 'USD', dayOfMonth: 5, active: true },
{ id: 'd2', name: '盈富基金 (2800.HK)', amount: 2500, currency: 'HKD', dayOfMonth: 15, active: true },
{ id: 'd3', name: '澳門元貨幣基金', amount: 1500, currency: 'MOP', dayOfMonth: 25, active: false }
],
holdings: [
{ id: 'h1', symbol: 'VOO', name: 'Vanguard S&P 500 ETF', assetClass: '美股 ETF', currency: 'USD', value: 14800, cost: 12600 },
{ id: 'h2', symbol: 'QQQM', name: 'Invesco Nasdaq 100', assetClass: '美股 ETF', currency: 'USD', value: 6450, cost: 5800 },
{ id: 'h3', symbol: '2800.HK', name: '盈富基金 Tracker Fund', assetClass: '港股', currency: 'HKD', value: 38400, cost: 36000 },
{ id: 'h4', symbol: 'BOND', name: '短期美債 ETF (SGOV)', assetClass: '債券/現金', currency: 'USD', value: 5120, cost: 5000 }
],
monthlyHistoryMOP: [
{ month: '7月', income: 25200, expense: 12400 },
{ month: '8月', income: 24800, expense: 13900 },
{ month: '9月', income: 26500, expense: 11800 },
{ month: '10月', income: 24500, expense: 14600 },
{ month: '11月', income: 25900, expense: 12950 },
{ month: '12月', income: 682, expense: 4675 }
],
marketStocks: CURATED_MARKET_STOCKS_100.map(s => JSON.parse(JSON.stringify(s))),
monthlySnapshots: [],
lastBackupAt: 0,
lastBackupFileName: ''
};
const PERSIST_KEYS = [
'baseCurrency', 'language', 'rates', 'rateMeta', 'monthlyBudgetMOP', 'categoryBudgetsMOP', 'customExpenseCats', 'customIncomeCats', 'accounts', 'creditCards', 'sharedCreditPools', 'liabilities',
'macauCpf', 'financeRules', 'macauPayrollCfg', 'retire48Blueprint', 'customQuickPresets', 'security', 'theme', 'transactions', 'savedFromWishlistMOP', 'wishlist', 'goals', 'dcaPlans', 'holdings', 'marketStocks', 'subscriptions', 'merchantCatRules', 'monthlySnapshots', 'lastBackupAt', 'lastBackupFileName', 'hkdParityMode', 'longTermYears', 'longTermReturn', 'longTermExtraMonthly'
];
function pickPersistable(src) {
const out = {};
PERSIST_KEYS.forEach(k => {
if (src[k] !== undefined) out[k] = JSON.parse(JSON.stringify(src[k]));
});
return out;
}
const INITIAL_DEMO_SNAPSHOT = pickPersistable(state);
function ensureCuratedStocksLoaded() {
if (!Array.isArray(state.marketStocks)) state.marketStocks = [];
const existingMap = new Map(state.marketStocks.map(s => [s.symbol, s]));
(CURATED_MARKET_STOCKS_100 || []).forEach(st => {
const cur = existingMap.get(st.symbol);
if (!cur) {
const copy = JSON.parse(JSON.stringify(st));
state.marketStocks.push(copy);
existingMap.set(st.symbol, copy);
} else if (!cur.isCustom) {
cur.name = st.name;
cur.sector = st.sector;
cur.fitFor = st.fitFor;
if (st.market) cur.market = st.market;
}
});
}
const BUCKIE_IDOL_DAY_AVATAR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwQDAwQEBAQFBQQFBwsHBwYGBw4KCggLEA4RERAOEA8SFBoWEhMYEw8QFh8XGBsbHR0dERYgIh8cIhocHRz/2wBDAQUFBQcGBw0HBw0cEhASHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBz/wAARCAEAAQADASIAAhEBAxEB/8QAHAAAAgMBAQEBAAAAAAAAAAAABQYDBAcCAQAI/8QAThAAAgEDAgMEBgcEBgcHBAMAAQIDBAURAAYSITETQVFhBxQiMnGBFSNCUmKRoXKCscEkM0NTkqIlY3ODstHhFhc0o7PC8CY1VJNEZPH/xAAaAQADAQEBAQAAAAAAAAAAAAACAwQBBQAG/8QAMREAAgIBBAEDAwIEBwEAAAAAAQIAAxEEEiExQRMiUQVhcTLwFCOhsRVCgZHB0eEz/9oADAMBAAIRAxEAPwD9hpGI53ycgchrmo4Q6hSA7HQqkqKiSsdWB4CeumFLck6ZbPEOh1IrbhxO9YPTPuMlp4hEnJuZ66G1VXUpUBQCUJ1ZheUOYiM8JxnV2NoslWwCPHXmGYoHackZktM8whzw55dNCKhmnqDkcLE4xovS3OjPEonTiHdnSFuq9VUtxMVujJKnmwHI61mCjMCrlzxHNKQU8JweZ66WKwVSVoKFuEnUdBW3yaJFqAqr3nv00pErQqxxnGh/WPiPRjUcnnMptQR1tKY5eXEuCdKNPZbdYpn7NQ8jvheXEzMegA6k6ajPIcqD7Op9rWuKe4VldInE1PJ2MWegPCC5+OW4fl5nTAMwXs9MFjF8VTyzR00sNXSl3EavPA0as33QxGM+Hj3Z0bntwpYGERJlIxk9dNtdbqa40stNURK8Mq8LDpkaVLVFURV9XQVcrSz02CkjnJliOQrH8QIKnxIz368y5iq9Vv8AtieWKmqIOIykk+ehm7lrrjH6ojGGI9WHfpijrI4Z3ifljv1RvNXHKAqcz46WE4xG5L2biIh02yKZcGeV5G8zo/brHR0BzFEOLx66sISTqGlpv+0M8ySO8dmgcxSdmxVqyQcmQMOYjU8mI5s2RkAHJBFHQjWbaMmTUl0o2qZFpaaouEyHhZaRAUQ+DSMQgPlnPlqC5btktMvZVS0FPMRkUz3EGXH7KxnGpK+qavuC2O1OKKhowq1dRTqF7EEZWCIYwrkEEtj2QR3sMM1JbbVbKEwUtHTpEw9ocAYue8sTksT4kk63AEndzkFhmK9BuSivFTFTVEMtLUyHCCXBSQ+AYd/gCBnuzpnki9TjUxgDWebzsNPbadqy2xiFJm7JqaPkolb+rZB9k8eAQOXMHAIOXySSVsCVgWAGcdM9+vYEa4GAVPHxOHLOxZ+uvgxU69yG1yVxrcwZ32gA58vM6HxXqlqwGgjq5omBImjpZGjYDvDYwR5jr3Z1G1I+4LsLRjFvjjEta2f6wHPDD8CBlvLA+0dPscMUKLGiKqKMAAdNGIi20IcCJhSOojSSNldHHErKcgg9DqnLTY5jRCvpxbb69NHkUtXC1SiHojhgHC+R4gxHcTy665dc69nEfW25QRBDRY1GVI0Rki1A0Y7xow0cJU13Dwdqnae7nnrpo/DUJUjRZnsZjhNXUkVGQHGOHAA0nNguTz19z8dctnWIAsGuoJHj6ORVJAAPXQRtwGGaSmZOEr9rTFVTMISoXmRjSpVWl2kDnmWPPy1M+R+mL021/wD6w1bKyOZOLlk9+gm7KmplUU9BE5qG7xojSwCgjGcc+/ROnkiJEjcOfHXsbhgwXwrblGZiv0XfaKs7WSKRueSMnTPRbnNIoFRQFT3tjWjcKTSM3CMHx1HNaqece1CjZ8tLFRX9JmG4H9QinHuy3zAZyh8xq1HeKSoAWOoHwzrqOzU93ci22+OWHJBrJTww5HI8OOb8/DA89Wf+7OjkjLSVs6Tkg5gAVQO8AHP5nnogLPMz1617kfEgUtxDHjnVza1xC0G4JYmVxT1DOq9+TEjHPkTn9dALvtaoscbNJVtLbCQDUdHgzyzIBy4fxDGO8YydW9r2drFcq2hmk+rulKeBuLlxoTn58MgPwB0xSc4Ig3MlleQYSo6uptVfTzSVUs1PO6xVCyMSAWOFcZ6YYgHHLB8hr3dRlt98tVdCwCzn1OVSObByOEg+IZR8idCK2Z6m1T+1wydk3P7rgfyYaJ7rqxW7attwxhz2FUCPse0jE/IZ+WtU5GJtteyxWHmQSku5L9TqrNCVBYc9G66hyzMg5ZONCySh4X6a8ftKK3B5gqsq2pbbW1KD6yCCSVfiqEj9RqwKqCwbaMsZDQ22j4uHPvcKZOfNjk/E6tS0sE8EgkA7F1KuT04SMHn8NZvVVLT7dulGs6zVNNC9JMYnDB2jXkeX3lCt+9rB1HogsbiOlpo3t9vhilPFUsDLO56vK/tOx+LE/IDw1fE8g+0ca7orlaL+oe23OiqXccYSKdWbnz90HOhtbeLVbpjDU3WhimHIxvUIGHyzka2KByYTFQGKl1VuBgy8Qzg+I89Xo6lZBz66WotwWapcJFdqB3PRRUpk/InRIErg9M9D46wieKQqyg81OuQxBAOcE6px1BXv1xeavsbJcp1bgeKmlZWHUEIcfrjWYg4xL2wHL2WpvdWyK1wY1bcI5RR8I4V8+FFXJ7znQinudzq5EvL1MyO7CVKbiIRIiRhCvQnh6k88/LRGrP0V6OVgiUxM8cVHjOTHxssZ5+QJ1XThlnpaZek8yIMfdzk/5VOjY+BFUIDvsYfaFNwEvumjQsCsVDKwUDmC0iDJ+IXA+B1wV1SnroXu+4bpNMsdJA6UwmkOFVYl9vB8ON2HmQdTUFpu98zPLK9poW/qo1RTUyDuZ+IERjv4cE+JHTXjyYFbiusbp0yZzqvJGcaJS7Vr6deKjuzTycOClegKsc9QUCle/uI8tC2nqKWpjpLlSGlqZOUbK3HDMcZwj8snAJ4SAeXQ6HBEbXcj8AyBlxqNl1faMN56jaA5xjlrQ0pEHsuuDy7tEzQSv7qEjXBtkwPNcaINNyvzGwhgqBueOp1VvDpSUpfOD3aIsMg6ry2pa2MmYkr3DSsnGBOWrAEFuoDr39YokVDzfvGu7fS9nDwyEk6JRQUsEfY8sL46oVCtFKezb6s68fmVK+4bBL0Mg6A9NQVitdrlTWkO60zRNPVdmxUlMhVQkcwGPF05kKR0zqKGTh1BPVVFrua3GCnnqIJoRDOkCh3Uq2Ubh6kYZwcZ7uWtUjMTah8Ryp6eKlgjggiSKGJQqRoMKoHQAd2o6ysiooWlldVVQWJY4AA6k+AGlgb3iqkC0tPWyyEdIqOXOfuksoCn4kY79Ca2xXW/kSXGq9UCe1HS07CZWbxm4gBIPwAADrknGDLASVKST7ziTWfej1InevhIoKp2aGXvjjPJeNT0BHPPdnn46D3lvoJCgeMpTN67boyxBidOUkHLnwMrHHcOIjoBri3W2rmvKWMiKCQRGaaopGDxCLPDns2yYnY8guSvJuuNahb7dTW2mihpo+FI0CBmPE2B4k89YpJ7lN71VkbB34mb3GguM7S1dNbqxqaqTt0iKYZHK5KsM8jnB8Mk6m3M8ke3KWgBy1NDBTNwfbYsiso+PMfPWmZBJGRkc8aXt1WSjudvkNRAHCkMRkrnB5HI5gg8we7WhcQV1ZsKq44EEXLc1JZou0rJQqyOUiRQXklbuVEGSx8gDoI1Tcro3FUMlkp392Ngs9Y4/Z5pH8PbPw0oxRzWS+1FPW1NTXXWZV9VmjXiq6qNiR2S/cClcNwcIPJmIzpiprDUOC9zdYg3/wDBpJDwjyklHtOfEKQvm2sxiXCpR0eTOJI9u085SSBrlWL1Naz1cg/3YyF+SjQu/dg08FVSItDVxrwdjLStBDUJnPCSVCqwJJDHpkg8jycVq6Cz0LdoIaSjiHMLiONfkO/9Tpdfd9JVSGKktdXUp0yuFJ/d6/njWCOqVg2QIAttyoZ4Ba6+io6pKfKwx1cCtIqdeDJBIZOnXmvCQTz0Whva2ylZ6d6C0UCHhHZxKpPhyGBk+HM6kq9s264mOVoeENhhHMg4kPX5alks8VGhqnp6itlj5RxwKA2T1wSeXx0Uq2UgZIlY7hW5IVmorjXxHqz20shHwcZ/TXFHTWeWUpbaia21Y5mGmZoD84HHCR+789SUu6qGlm7Gutc9AO+Rm7THmwwGA8wDplnp6K50qcaQVdM4DoTh1I7ip7viDrxinwP8sD/SFfbl4quEV9KOtRRRkSqPFocnPxQn9nU9fW0102xcZqSRKunmpJuAwtkOQh5A+Oe7qDqrW2eupFMtuaaqjXmadnHbqPwMeUn7L8/Bj00t2WnG6b1Vy09Q0VFDwi4tT8UfrznOIpF5FXUD2jybBCnkdZtimC7S2eo/VL1F32jJRwKamoIgqYuDl2uGVjj4gEgeeNDUju23KCvvE1vqHalh4aZJBgcTdXbvVQMZPXHFgdNaRZLVSWigp4KWBYkSNVCqPdAHIDwA0RVl4mAYcS4yAeYz00eOczl/xhVWrUcEzJLClE8UEz1EUlms54Uck4lnXBlnYHoQzEKDzyWPXh0Un9IMy3minaD1a0OTA3bEh+JvcZh0QEjh58wWGcdNN24duU1/o5IGZ6eUssgnhwGDrzUkdG59x8NZXT2iruNfW2toqUVdFIYaqWsUSjmoIMMHIFWUghnPiOeDoSY+g0WqTZ3++ZtFPUR1MfaRtkHqD1HkdQXO1Ul4pDTVsCzQ8QcA8irDmGUjmGB6EcxrPbbR3XZ1NHFRy1F1o4h7s0v9KUd4GfZkHgpKkdATy0Vb0jQKOBqWuE5xwxmgnDvn7q8PP8+WtBzJG07BvZK1EJYZa6hnleSooZjEXkGGkQgMjnxyD1HUg6IUsTSSgN01RtQqKyor7nWQyQz1rrwRS4444kXCBgCQDkux5n3sd2jEf1ZyOulkDM6AZgmD3CixqigDXEsQkQr46qetN46kSqHfosybYw5hFsEa5DPw8PFy18HyOWvs6TuiMSjVUoZSR36FsChIJONMWA3I6GVtMQSQNezKabPBg4HGrEUuDqsRg66TJIA/LQypgCJdrrtBbaKSrqnbs0wAFBZnYnCoq9WYkgADqToRJS1FwUS35nQSD2LRTzFY4wenbSLgyN4gEIOmG94x2k/S9fJe5PaoKF2gtyHpJIMrJP8AnlF8g5+1oZuS9SUz9hTjtK+UcSgnAQdOJj8eg78fE6YoxEU0eq+B1PUukOy9ibi3RabPTmSSrbgggjwvBG4hBYLzwCrE9/Mk6daPc6vTWM1dJU09VdoFlEXZErCeAMyu3LGM9/PloV6Op0q9nWFCRGyUcXsIcc+EcXzznPnnTTVWmhuEyzVVNHO6rwqJfaUeYU8s+eM92nYkN2FYhh5P/kTabY9VH6TZt4x3p2oZ6XsvUQvViqjPFnBT2QwGORJx10b3ZefUqWKkp4DVXGsbs6emVsGRhzJJ+yoHNm7h4kgEjebvS2K3zVM7BY4ULEAZ5DwA/IDvOBoJYaCoDzXa4pi8ViDKE59Vi6rCPPvY97eQGM6nly2Hbx1BlFavogyyzTCpu068NRV8OAB17KMfYjHh1PUknUFyr4LZSSVNSxEadw5sxPRQO8nRSfkGdzgDLMxOAPPSrb4Tf6sXacH1OMkUMTDqvfKR4t3eAx4nQ9zr0qAINgsVVuOoS4XktHCpzBRI3KMeJPj4nr8By0wUsEaymko4khpoeTlRjLfdH8/jqe51L0VE7xANUuRFCp6GRjhc+XefIHUU+LTaJjGSxp4WYM3VmAJyfMnn89aI4uTxIaSRJqySQ8w5aOEDoEU4Zvm2fko0Tkh+qdRKUcgFWUZwdCqGn9WuMdN1FLRRJnzJbJ/y6MAa2CfzBL08d3hkp66BGkiOGXwPcynrg9Qfl3aBpb6rZ0rz0naVNnYlp6cc3i8XUfxHf8eem1ocTpMvI44G8x1H5H+J1OU5cxrMwhZgYPUggmiqoI5oXWSGRQyOpyGB6HVaqtkhqJK+3Kv0i4HawluFaxQOQJ6CQD3X+TZGMC4P/py7rT4xaq9/q/CnmPd5K5/Jsfe00heAgkcxz1vUVasNbfvMF5tcM9OScDgZWHCyMORVh1DAggjuI0rbR9H9Vtjem6dx1d8eqhvMoMNO68IgDMDgsT7RyAq4wAB4nVi6CTbNc24KUE0coAucQH2RyFQB95eQbxXn1Xm5K1LdKQq6xTQyL7UbgMCPMa3uch8rkr0Yo7u9IBsexLruO2Wyqq5qGXsTTzQuhDCQIzEdSq5J5dcdRoPuOlobtdtqXi42SlaW7UDwzRVSZeFwizIAeRBX6wZGDz1odLbqO3rOtJAsCzHiZYyQufEDoPljWfelOsegtVrjpmR6k3SmKcZ5rzJYjH4A2fInWwtMoewKo8/0MlNPUWdGqaB6qut8YzNb5WMs8K97QsfacD+7Ykke6c+yT9EIrlSw1NLMs1LOgeOSM5V1PQjS3t68LWKCD2dVFgsmenmPEHx0QoqkbevaKq8NnvMjcCjpTVhyxUeCygEj8YP39LIlt6PScCMkVvVRz1FPBwdBy1YevReh1SmuCty0ORJ09QnJkRhJzjUTKyHpq/SMJgdTPTKdezGertODOKefi5HkR3HVnOdVY6TtCX4yCfDV+lg4h7R0soZPYVHMj15IokUg6IerpjprgU6Di4jjw1m0xPqiLlTTlSeWgG4pqiOhjo6NzHcLnMtFA46xl88Un7iB2/dGnSaEODpUpYBcN8yuecNkpQg8O3n5n5iJF/8A2axRky1bvbCFyal27Zo44YuGkoolihhXqeQVEHmeQ/M6ULTZZKt3rq1uJ5W42I5cZ8vBR0HkNHb7m7XuOkBPqtCOOXzkYfyX/j13X1cVDRyzSMsUUSElj0RQOZ+QGnZlWnyiADsxP+nItj3gUks3+iK2R5IeBctSSe84IHMxEnOQPZJweRGGeDf1rrYh2G4be6uM49aQHHwJyNZlBBPeKqoukwKvInEA39hCD7KfE5yfFj5DQenWI3itr5KaOZKbjpowUDF3ULkA46l24flogxlj6FH5J5mvWyup913RKmGojqrPbCJWljbiSep/s0B6EIPbPmU8NNUdz4HIK55Zz4nQSzWsWCzUlsyrSxAvUOowHmY5c/DJwPIDVgnnjx14mc4VK2T48QbuqZ7lNSWGJvbr/rasj7MAPu/vH2fgG0wrbeCniESDgA4QB3Du0j7bqTda6vuuSTXSlIT92BPZGPj1/wB5p4WucnBOFxyUDkO7XodqPWAq+O4BkpzXbnpKQc0o4HqmA++fYT9OPXl/jC2iqyOWFB+HEudTbWqEqNxbiqSRwxNDTg+AVOL/AN+iW4UhuNkuKQAdvJCyjlg5AyP1GtmNYy2bT9oJMXBuKrH36aMj5SSA/wARoisedUp6qKers1xiH1ddA8Z/aIEq/wDCw0yJRQSKH4mA7xnlrxmG7aBmCjT9sDGORcEZHdqpaZHrqGCRh9YfYfycEgj8wdHVlhjqn90R8IKkd3dpdsMgjr79RZwI6kuvlxorj9S2vTwsJB4k16sgulsqKOWMhynEMHBx/wAxqttW4tcbWBW4eton9XqccixHR/mCG+ZHdo9PWl2jcIOKPn8fEaTe1S1bwR05Ut3iMZHd2igsh/LjH5a2Gm50Kt+f+46G5K5KGMGMjGG558iPA9NIsN5pto10lnrLhFSwKBJb3nlCCSnbogY8iUOU+HB46ZDJ4aWN82yO4Wda5oxJNaWNQFxnihIxKuO/2faHmg14TUoXOD0Zfq/SPa4UYSbgosjlwRzq7nuwFXJJ+A0q2K8LvK9i5VnFHbqOSSCio5U4X7QjhaWYHmGIJCr3K2TktySKGOKz3+sWCKNYqxnlBjUDLIVU4x4qVP7ujE4Nmr47tESKWQBKtR04O6T4qTn4Fh4a0zop9PSvkHmOtxtktnqkuFApZIz/AFee49UPke7wONNZpIdy2KekWUpHXRB4Jh1ikGGR/IqwU/LVWgqFraMFgDkcDjxOvrCfo64TW9j9S/8ASIM93P2h+Zz+8dBI9Rl0OexPrVdnu9rp6qROzqCCk8f93MpKyL8mVh8MamZjqgIxbd23ei6Q16Jc4R+I/VzAfvKjfv6vMNJbgwaiCoMtUteYOWrguxOgpGvska9ma1CMcmHKGvYqIihBPedGYJGRQCdBaV4qwpLHlVHcdF1IONMJnOuAz1L8U3FyOpJEDjVKNsHV5G4lGs4MhcbTkSt2OD5aS9m1EbWKpvU2R9L1U9eSe6LJWP8A8qNNMW9LgbVtO91iHEsVJJ2eOvGVIX/MRoHV0i2yzW+zxclhihox8AAp/RTrAuJRQC/E6tlvl+izVOuKmqkNRJn8XP8ATkPlpG3/AFhmSitCE/0tjJMB/dIQSP3m4R8M60g1TPBUL9kKFUeAzrOKGEXzd9dWsOKCnYQp4cMZI/WQsflohOrpCQxZ+hPa6nSy2iGKTlJJmonJ7gozj5f89AdhW31qXb6TIGaNWutRn7xPEoPxkcH9zVv0j1TepXoofajpWhX4sOH+LaN7CpwtJca/Hszz+qQHxigyuR5GQyfkNFK7GIp+7f8AP/kbSTzJ5k9+gO76+S37cr5YTiokQQRHweQhFPyLZ+WjZOSNJvpBqOFLJTD+0rDMw8RFGzf8RXWRNS7nCwxtekSlolWMYjjUQR/sr1/X+GjEk4QTlesS5+eM/wDL89DqF47bZIZJm4Y4oe0dvlk6Xdx3Oog2wKdWMd0vDCGPxRpOZP7kYJ/d1uZpUu5/M+9GNxa5wbhqP7OS5P2Z+8gjQKfmBn56eEfIDKeukjZUcdqvN5tkadnEvYPGngvYqo/9M/lpotlR2tFGxPNC0Z+IYjXgcjM9cvvJgpRJBT1toQZqKNxWUQ+8obiCj4Esh8mGmOnrFq6WKaGQtBKgdOfUEctCb3bpqtYKqjcR3GkbjhY9G8UPkRy/6gapWG8U4lamwYUmclIX96CU5Lwn4nLKehBIHTGt7EUyg+4Q7PV9nV0sR/tg4HyGf+egtuqwu9L3BxDieCmcjz4XGf8ALr681hS/2CFOZd5j8uzOk6qq3tnpFqruxIpS9PbJ/AEx8aN/icr/ALwa9nEalWR+R/zNQjn7WJWHz8iOukveoenoppYh9fRMK6D91uIj81I+DaPU1YsV1qaMsMSqKmE+IPJh8iM/var7lgWSlilYeyj8D+aMMH9ca0dzaV2uMwjFOlTFHNCQYpVDofFSMj9DrtXCOCyhl6Mp6Ed40C2RK0+1LWH5vBGaZvjExj/9ujjLz1k8QMlTMWvVKLPWQUzE/wCiq4UvF96F/ZQn4pJH8xpgp1WoonjYcSDKMD4H/wCHQ/0t0zUwnq4xgVlAxz/rqY8Y+ZQj/Boht1hWVEsQ6VMZZPiPaH6Z0U6NbZqDHxC3o5rn4ai1TMWmpG7IZ6soGUPzU4+KnTlcoXpUp7gUI9UlDNyxlDyf/KSflrPbcxte7qCq5qtSPV5P2lyyf+8fPWt1swqVlgkwYZo8fDI0J7nP1pK2DaODAe7FMNVt25j+wrDRSkf3dQvCP/MWLVhxqje0luOxLki59ZipGkTHXtYTxr/mj1dhqI66mhqoucU6LKp8mGR+h0mzxJKeMqZwRrzUhA1ydLlQMNQRcS4iHDjw1cpoZOfE3MctURUyRuyKQADq3S1fCMN18dbY6ngTmOGxLZDRnrnVqCbx1W9qSPjweDx1yrhDoASJMV3CAPSRU9pbbNbRzN0u9JTkfgWQSv8A5YyPnqW4/X1sbnorM36Y/mdL25K36R9Ie26QENHbXMh/2rxyN+YSP/zNHZnzNIB9k4/TVCniU6evaBK11r/o62VdTn+pjLgeJAOB+eNBNn0P0fZo2f339pmPfjqfzyfnqTdjNJb4aRPfq50jx5A8R/hq5cP6FaJlT+zi4F+PT+eixL1HswPJmZbwmqKq0VRpozLV1M8KxRj7btOnCPzxrR7fSxWmKhs8B4o6GmClvvHoW+JYsfnpMsjwTVr3apdUtVr4jFI5AWWcAhnB6cMYyM9OIn7ujmzbuNw/Sd0RWWBp+whLDBdVAPFjuBLcvIDx1sfaMn7D+8aVb2+HvAzpC30/a7lscHclNUyEeZaJf+enZHzXTJ4Rof1bWf72ON40bOSEW3MRjr/XDP8AAa8BzPacfzRDd7rRUSUFohjkqWCpNUxxY5IuOFWJOF4mx17gdBLFbrv6RL19NR1UFBbaQPDSOE7YyAt7cq5AHtFQAce6uejc46CmqLzUybfolKtVkPcpozjsISPZhDdzMvXvCknqy616gW3Wu2wxUrwrSxrwqYhleXI44c9MYx3Yx3aFj4ETqbvQG1e5lV3slz29u6jYXmVzWQmPt5IFOWTLqpHhgy9OfLR3btYxq77bpWBmp5+0XAxlXRXBx8S35aI709W3JaJBZ6ynlu1CwqIUDe0GQ5GV64PMHl0Y6QEvIpty2u/xhkpLnSLT1CN1jdJCF4vNWk4D+0PDXkPgw6XN1XPc1GCcTRhh17xpZqrFT3m4XKF3eGpikWRJUODwsoOPkwJ0RpqtYp3CnMbHP59NVK2oNv3BTVfMxVUBjIHeUPL9H/TRiEqEN7fMW6uuuC76tVqaqp5aumo55/WezPMcUaAsn3ubdDg6iteyrhvWx3mt+mZkir6qdlXsFIlAPCrjBGDhFIx4DVW2Ce6Xm63inGay5RrRUJxnk0jAOPL2Hk+GNa1baqz7ao6SypWQK9NGIxCjcbjA7wuT+egcwNRcagAn6pkVPd7vQ28VVwkp5q+wyFatQpjcR4HEw7ipXhkHkMdx07Vt1p7tZ6hEzFUdmHMMnJh5juZfMZGud7WaJJRfbbGk8pXsaimJ4fWYznKYOPa5kr8SDybIQts3UQQGyTsZYIVY0EzghjFg4XnzV0wVYdcLz6HRK2eDH1EXAOsddgv/AKNuMeeUdxnx5cXC/wD79Mz82I8NKPo/cCK+JnPDXjn/ALiLTYG4qmRfBVP8daYu0YsaJ3pItv0rtC79khkqbaDVKg6sAjcaj4xs4+IGljatQKcWaoDZXs4ST4gqB/PTdetxxbY3TSrWYWhuUPD2re6sisFCt8eIY8eY7xpHlpfoG4vaFOaYAy0Emc8cGfcz96MnhP4eE950SyrT5wVPR/ZjXvSkekLVEA9oETx/toeLHzx+unukqkrKOnnjOUkjDKfEEZH6HQWvp/pWzK4GZOzWVPjjOu9qSh7JBH30+YceAU8v0xoTJ7PdWCexGK3IoaWJhmN5CSPJuv8APSvsSRn2nRQOfrKBpaB89xhkaP8Ago/PTHFJ2c6+DAj5jnpS2vP6tf8AcdvPJJquaqiH4g/DIPyMTfvHSrB7ZJjDGNBGudSa+EbN0GpwYzIhSqpgg4l1VVyNFiO0jwdC5IyjkHSyZHU2RgyzHXTCLsg3seGvJa+Olp5aipkEcEKNJI56KoGSfkBqunI6WN31a1b09kHtRyj1qtH/APXRvZQ/7STC/sq+iTLECb6YJwB3BG3ZJa3dtsq50KVFUKy4So3VOKJVRD+yjIvxB06K3G0r/edj+uP5aR9l9rX7x+l5XJhlttQade5o+3iUy4/Gytj8Kjx050zE06N3sM/mdWfiPIG8geMCDqr+lbjoYjzWlheZv2mOB/A6Ebx+nJ4JIVgoktbMFYipdZZfIkLlR48PPzGjNpUVFbcK0fbkEKn8KD/mTqru2bgpaeMH3pCT8h/10Q7j1X+Yq/EzHc1LUVVlmSsmR4ooSkNJTp2dPGApAHD1bHdnkPDTt6LT2uybfUf/AJTyzEnvzIwH6AaWbiVlp51bmA4B/TTT6Lo+z2DYowSeCOVRnylcfy0RleqwKwB8w+tQse4DCx5y04I+R/66Vt92etuW5bDFb3SKaqp54TM/PswrxvkL9psZwDy7zyGCR3LU/RlztFxPuK5hkPgG6frgfPVbf9HcbjBZJrTdmtcwqxAK1IhI0QnQxBhkjHtMvPzBHTQn5k3KFXX4mM759O1y9FNyrNj7SsNJU3wVHZC5JO1cXdueOyCqzVGeqsSAfHoMp2/aPSTVPW3iorrnaaGurZe0qvX56eA1XF9Y6pTYTIYEHAxkN1wTrfPQZ6Iha79ueO5QBNz29uzWZzxFYnUkSxk9e0bOW64UjxBUqKzbpu/ontNuu1bIbFTGLhpOEBlU5DSFgAcBjgZzjibyx0vp9CWcmc+45tYDnGMn5/EF2D0lb+2xc6Ohv/8A9UWuokKxJNN6xUKQOL6qfhEqvwgkA8WcHW23azx1Vqo9x0KNVbfuKipmjYBmUOvBKTjqGQnix9pVbvOMUh9GtRQ0tkvdNWTh6a5wPBG5JJxUKFYE+PMcv56/akNDBQQtSQxosIZjwhQASTknHidK+o6ZKHBQ9zw1BqI2iY+klRYp6emqJDUgrmmqM5FZCRkc+naAc/xjJHMkC1uR1r7AZIpiqRsJO1QZZYz7MpHmEZj8VGtHm29bJ7b9HPSRmjGeGLHJMnOF8Bnu7tLFX6Pnhy9quDRMfegqF7SJ/wCYPmDrnbpVVrEYjfwYqbiqabYViqr9NSTS9q60Nqt9KSGdeEIgyOY4go5jnjkOZOvzDet3+lHd9PDWy1NZt/bFTJJHTLQs9BTScJIODEOOTBB5luev2RJY7hS7NucNXDF65a6Opa3yxv2hX6luEDIBBXoD1xgZ65/ORs99uHo5sFpu1+qHslKgEEKYRYQIwFXiAyQQWxnPTA64PT+nadbTufoSU2byR3j+3jEzOCp9J2ztz0F2sl3qLtMIpFp4hWSXBDHw8UkRgqCWJKgthSGwDg8sa1b0dekGP053iaJbTHZLxTQdtUSQVYMVUQRh4kI4wy/eOcD2W4gdCKT0YXi0X3ZtySoqS0tyoSE5loS0qrg55j2SfhzGmrePojqF9N0D7aqVtdZ6uLjXV8IxHSMHYCYgfakUHKfaIJPIk6L6jp66mBrMPTtsswDg4moejqlngtt5apdJJTdZ0Lxrwq3AETIHd7vTxzo/RVgnuV0UdIXSL8lBP8dCNiyvQ7Ht09dOkk9SJa6WXs+zDGWRpM8OTjkw5d2rOz0aptbV7Ah6+Z6jB+6x9n9Ma50tyTuZokenSOOWx0vbKrI/HHwsMg81bB/w6FC2VAoEpoagVNIrdpDDVOwkpmBIBimXLDHgwbkcdOWiHpuZpbLYFB/rbisZ8wVb/lrm2y5gpB3yRk/wOjEvoXNQjnsuovj0kUd0govV414Y54ZiZGA5e0nCAD5gj4DROzqtHdLlRgYRisyD48j/AAGuNqntLe2eqSEfng6nriKW70FQOQkJgY/EZH8NDjmRMPcywrI3A0Jz9sD8+X89IE1YaDcV8q0BL2uu9ZdQObQvBGZR/gYt8Yxp5rG+oZvuFW/IjSFdVks++rtdlyaST1FKlTzVQ6ukch8uJDG37a+GvYBHMUoHnzx/aaUwUqHVgykZDLzBHcRqxTzqgAIGlvasop1qbExJNvCvSljzekfPZ/EoQ0Z/YHjpgMLeGoWyrYk5wRhoSpZeJRnUlTSNJGZVXkvXQ+mk4Wx3aKJITGVycHqNLGD3JnBRsiAa6up7ZRVFbVyCOlpo2lkc/ZUDJ+Pw79Z4aSsvVYlvmV4LleiKy44PtUdKPZWLPcwUhB+NpG7jo7u+5U7VrwT5+i7RwVldwjJmlzmCADvJOHI7/qx9rRba9onoKaetrwPpe4sJqrBz2fLCRA+CA48yWPfpyn013eTKVbaN0pRGOn3VeuyRY4KCzUsCIowqBpJmAHhyVf01flmFFbTI55RxAk/LQZX46/eMw/taymol/cgjJ/WQ6+3XUF4qS2xn6yslSHl3Bjg/pxH5aorHAjKEyP38Qpt2JorLR8YxJInat8XPF/PQfdzFpqWPwUn8z/001DhUAKMKOQHgNJ255wK6Rz7sMeT8hk6Ne4+j3WZidM3HR1T+LSMPkx/5aY/RnXqm1LYh6R19TSn51D4/4hpbpQTRQo45tGOL4kc/4682RWiKzbjolb6223NZ/gJEjfP5o+jlmoXcoH3mi7ltqXG01NPKpOAcgdfPHn3/ABA0s2qsk3HYa3b9TKIrlGnZrJ09se1HIPLiVWHwI6g6fpys3ZVA9ydQ/wA+8fnrMt505sa1Vyo2CVVHEZonOccGcsjgdV5E+IwCMHQyakh02GalY7s1fQUl6hp4UuMkPA6y5HZsGxJGSOfJ1YY8RpfpEqdu3ZjT2Kor7VUySTRwxzwq9EznidDxsA0ZYllI5jJBGMHSjYN9pb6uaa6QSUlJVTyRz9r/AFcdSh4GkVxyKNwjiHIg4bGGYh/SZ5lEiPxRuAVZTkEHoQe8Y5/MaFbmqyFkJ0mGOZ9KldfL7QTy29LbaqUrNJGZ1eWpdTmNCEyoQNhiSSSVAAHM6cUkLnJOSeul+jWQuCc4xnRyAYA0D2tZ+qTW1qnUsIpdsKMnXpGMg8j3g6jd5kjc05QTYwvae788a7ZizEk5JOh4xJ+cyKSQRnoGHQqehHeDpAs9PX7Veqo/otLpQBv6NOtSiSrCBhI3R8DKAcIIOCADyPLTxVZxy0vVTSCRuRz3D/54n9Bpld7V52+ZVTUGgq21FyrL21bLapKGip5OOno5ZY2DzcJUTyMrEcK5PCiknJLHBCjVreK9tZKikgEcN03BItIzxeLLiV8nmQkSvgnpgeOuausittNJVVlRHT00Qy0krcIH/Xy89ZTuf0jVGJrlQUryTOklNRPMCIKeMKZJGY/bdggLBMhQEUsCTnWta05aUJpAXysO7tuC1tRFt23riEqBN2f2IB7IX4tjgHlxHu0/UKCgpIoTjEUeWx05ddJ+x7TDHPJI7NLNGRJLJJzeWUj3m+GOQHIAADkNM+45xSWS51GcYhMQPmR/10QHiX3YBFQmX+lSdamh2gnXjqXqP8EDH+LjXcCdj9Hr04WVD81K/wASNUN8cdTuDbFAAeCnopXPkXdFUf4Y21crJezppJR1hxKP3SG/lo5dSMJj8x/2i/sVcfmrY/Mav7lUpZ5ahRl6VknHwVhn/LnQ3brCK5SoD7MiHh/iP00zzQJUQyQyjMcqlGHkRg/x0J4M59522ZkMrCeikccw8ZI/LQemSnrt1VNHUxLLS3SxKJI26OEmZSPym19tapee1+qTH+kUpaBwfFSVP6jPzGqlFIYt17WlPLtaWvoj8QIpB/6Z0Fn6TEXJhSIKia4WWt7OQyVF226TIpx7Vwt8nvY8Wwuf9pF4MNahBXQVdNDUwSLLBMgkjkTo6kZBHkQdL+7LXUVMNPc7anFeLYTJCgOO3Q47SAn8QAI8HVT46B7Ou8EdQLfA+bXXo1da2IxwrnM0GO4ox4gvcrkfYOp2O9Nw7ESw9T3GPCjB5a4u16FmtclQsXb1LERU9ODgzTMcInzPU9wBPdqxwYOkS518963CkFDJwvE8lHRyDmInAxVVXn2akRL+NmHfqesZPMUw3SzYrE9wuAkml7ejtU7SyzYwK24n35MfdjzwqO5sD+zGnNeZxqzb6Kmt1BT0VLGI6aBBGi5zgDxPee8nvJJ1FOy0oeZziOMFyfADmf4a1yWbMWHz3M/tLipinkzyrLzWVGfwpKYwfyj15bQb1u56g5MNuhMn+8kyiD5KHP7w0Ds9SaSwW4yvwcNIJJGP2S+ZHP8AnOm7ZlG9Pt9auZClTdJDVup6qpACL8kCj451cowJ02HpVAfMO6zfdVT2tNcGB51DCBf32C/wzrQa2b1ekmk71U4+PdrL78S1TbKXqzM9Sw+A4E/Viflo1jNKOcyHkTy5Du1Btq3rBc71NnhhvM81vY+EscEcsZ+JVpvy1PUkRTyIDyQ8P5aN7Vs0182luNKbAr47uamkZugmiihK/IkFT5MdY52jMbqn2KD9xL+xtyfTm1abtWBqIVPGPCRCUlX/ABKTqpvWgFZDGrAmCrjko5CO7jU8J/4h8xpd22RablUV9MGS2V1WGdCMerzSc04h3BzxwnweJfvafaqKOut09GXCCRcwyf3bA5U/Iga3IiQQrFli36J4poxHbb3LBWw7iokuVHKYuDimiRYqmJlyRx4CNy5HDHA560+hsFFa6cU9DSxU1OCSI4l4VHwA5D5azHbNLLf7JcLNBP8AR97stf8ASNunK8XqsjlmGR9pBJ28bDvRsd41o21N1puJZ6Srpvo/cNEo9etjtkxeEkZ/tIW6q4+BwQQEZzkeROXezpYxMLxUoQjVa/X+27UtUtzutR2FHEyoXCM5LMwVVCqCSSSAANFtA93bei3Xt24WiV+z9ZQdnLjPZyKQyN8mAPwzrAIjduYbuoCofSjarovHSiKNfCvrIqZ/8DEnUFb6XbHbJFSs5gnBaiqI6vh+KoeL8gdKlvpPUf6HPbxQ1cXKSFl7+9lb7anqGHd4HI1xcdvpuUNa6OlWaumHD2wX2aUH+1dh0x1C9WOAB1IHeTxidb/D9Oo3s52zX6CvpL1bqavoZ0no6qNZYZU6OhGQRrySiDnONSWq2U9ltlFbqVStNRwpBED91VAHz5atkjRETkhyp9sCVG36GueN6qlhmaI5QyIG4fMZHLWIb+pardd8raujnhgsdvnhsEK9mXeoleRJKnhJOFUKoQtzPsMBjmdahu7ds8tcdq7akSTcdQgaabHFHbIT/bS+f3E6ufIE6UdwWqmpLjtzZ1o41pbZTtPI7Nlu0l4l7Rz3twdvIT9518deX9QWWad23gn9iFdt4o7TLXyAgVMjSqPFfdX8wM/PS/vy/N/oeyKcz3CtjhYD49pIfgEUj4sNMdyrIgEjhCx0lKoCAnAAA5H4AD9NZrUU1bcbrQXCnDGvrwVtkbj3UfKRykd3Ge1mP+rhTx1USF5M6gKg77OzCdyjWrq6G7EApWVdXFAfGKnijiB+BcSn56+eNZEZGHsuCp+B5HTBv22QWOk2ZQ0uRTUfb0qZ6kCAHJ8zwZPmToJRgSzLGejgr+YOl1NvXdD0jk1bj8mGtp1jPSWepY+0EEMn7Sngb+GtBJ7tZbthj2d2o/twTLVIPwuPa/zBtaXSy+sU8Uo+2oJ+Pfo3itSOcxamb6G3XITkQV6CoXw4hhJB/wCm3zOuLi3qt4sMvT1e9IufwzxSR/xddXN7UrGzLcolLTWuT1gqBzaLGJV/wEn4qNLl/qS1jmq0biNN2FUrDv7GVJAf8KnWEZWLx6lZ+RxNS5nWf7is0luuWaV1giuFQKqjnYezSXEA8iPuTDiBHeS46uNaJJjiJX3c8seGqFyttPeKCooatC8E68LAHBHeCD3EEAg9xAOudW+xpEreZHvG5yWi1v6tKkNdVt6vTyP7sTEEtKfwxoryH9nz0L2RZEoqEXAxPE1VGiU8cnvw0q/1an8TZMj+LOfDQ+7Eby37HbV9u30hankA6FEKtUn95+xg+Ak89aVUQ5y3fpjLhcCTb9oAPmVoH7tBN+1ZpNn3eRDiWSA08Z/HKRGv6vowPZOkz0k1oKWO38QAlqWrJcnkEgXIz5do8f5aVXywEOtN9igeTFn6L+mbhQ2SIfUTHiqMfZpo8cQ/ePCn7x8NaXUHmOQCD2Rjy0ubGpfV7ZLeJ0K1NzAaFWGClOuezHkWyXP7Y8NNcVRFxKjLkKMBj3nvOuhKr7Sz5AyBF++ZeKmpRyeZuNvJF1nUEn0jue41OMwUrCmj/cHP/Ozf4dOm57t9HUNyu2OKTh7GmT7xzgD95yBpPtlH9D2VY2bjlVC0jnqznqfmST89Gsu0wwmYLq5Rxg98soUfMk/y1pXosTg23VSH+2uVU2fHDhP/AG6yWsqF+lrPSA+1JJJKR+FIyM/m41sXo2jKbGtDkc51kqP/ANkrv/AjSNUcJF/UT7FH3lLclkhs9yqLv6r6zY7ijQXekCFgqP1mCjmQGAZscx7TDqdAamGt2rULFXTNVWiYgUtzZshgfdSZuiydwf3ZBjo2QdXVseWvDBC0DU7QxtTspRoigKMp6gr0I8tTJeR3ObXc1ZyJk80h27fINzQI8kcSmG4wIuWenOMuF72ThVsd4U9+tAvVgtm54KOq7V0qYR2tDc6GXgmg4hnijkHVWGMqcqw6g6DV+wTB7dgrzQ46Uk4MsA/Z58cfwBI/Dqvtm0bo25L6qKSgltTOWMCVeBCSckxEoCATk8BGM9COmjscN7lPMZcyW+9Tz8S6N1XraoCbmo3rrcnL6btkBPCPGop1yyebx8S95C6cbdcKS70MNdb6uCropxxRz08geNx5MOWqF3vFJt+3y3CskdIYSo+rQu7OzBVVVHNmZmAAHUnWCWqgmWvv96sctbYqt7tVh/VZE+/xASxgtFJ73n8dajlhkyeuj1WKrxP0fNBHMAHXOOnlrqKNIV4UUKM55ayGi9Kd/tUYS62WK7KB/wCItciwyH9qGQ8P+F/lqhcvSNu++qY7fSUm3aY9ZZmFZVkeSjESH4l/hotwjBo7iduJr97v9r27R+uXavgo6cnhVpmxxt3Ko6s3koJ0oVdx3Ju/6q3Rz7csjcmrqmMevzr/AKqE5EIP35Mt4IOusn+jvobc+1b7VQ3C81/0lxPPNKJqtwsExwhcqqgHB4V4QcchnW8267Ut4tUFytzesU9RH2kOcoW8jkZU5BBBGQQc9NBZYQOIL0ei2CcmBIqGx+jnblVNFEaahhzPPJkyTVEh5cTMctJK5IAySSSANIFmkq6f6RvF3ZY7lc5DPUAsOGmTACwhvBVVQT3kaZK+xbq3Dcoaq4U9uhjpmLUsBq2eGBjy7ThVMvJgkcRIAyeEDJJJ0WwKISpUXiY3OdDxLE6cFMh7iIsniI8XLeQGvVutWWJyZZTZXUCzckxYoKCPdELV9w4odpQjtJGdSGuOOiKvXss9T1k5Kvsklmba9jqJrjWblvEBhuVcSIKV8Zo4MAKhxy4yqrnHTGO85a2wxBIBIOQSOh8dfddKe8vEvYzsWMQfSxCfUNvzj+yuYU/vwSr/ABxpLp5gssTg8lYH8jrRPShT9rs+SUdaSrpqjPgBMoP6MdZRa6gSTXOlJ+spakqf2XUOv/ER8tWaUgpidLQHNZH3jJARad2Uc7D+jVuaaTw9vmP8wx+/rQrMpWOppeZanbiHmh79Z9c6R7pZ/qzwzqoeNvusOYP5gH5addt3dK6G13eMYWdRFMv3SfH4MCumk5E9qclciMECh24XAKSZUg8xrMZLd6i9y27JkRRK0UWe+CRSEPyGU/c1qlVUxsTGigDPFkD7Wk/etEJYIb7ED2lACKgL1anYjiP7hAf4BvHXhJNPYVfLcAw5tSua67Ys9WxzJJSxiT9sDhYf4lOjAGNKHo7qQKS7W0kZoqxpIwP7qYdovy4jIPlpwI1y7BtYiIcbWK/EXPRfY4qKlrq1HaVC/qUEz82kjiJ45D5vM0rH5afZOanVHb9pSw2O3WuNuJaOBIi/32A9pvmcn56IMOR1U5yZz3fe5aDmHM6yy5QLvbf9bQZJttujSmqnHQRqeOVM+MkhWP4RPp93jfztmyy1UMJqblM601DSL71RUvyjQeWeZPcqse7S/tyxLsvbyULTCruc7masqu+oqWOWP7IJOB4ayhOd0soz2O/H/cNzTGoqGwAETuHQHuHyGuZCSOFThm5Z8NeQx9lGFzk9SfE6Hbgu0dltstS68cnuxxjrI55Ko8ycD/8AzVWJWqdKsUNzVQu+4qa3Rf8AgrWomm8DKR7C/Jct811Vu83BTBQebt+g56+ttK9LTkzP2lVM5lnk++7HJPw7h5AaFbgrmpleSOMzSRqFiiHWSViAiD4sVHz0QnTRQgx8RVlkJ3HW3Ak8NDb5Y4x3cXEOI/NgV/c1+l7JQfRVitlBjHqlLFCR5qgB/UawKot1Ja65qWqlL09NUU1BPKiljN2J7SoYAcyWlaYAd5IGtjqd9w0Uh+lbDuK2Rk/11RbjJEPi0LPj56l1AZwNonK11wcoP9Yza7GTqrarhRXulSqttXBWUznAkp3DjPhy6HyPPVW97w29tghLteKOlnPu07ScUzfCJcufkNRhCZAWHQhXQy/bjtm2aIVl1rEp4nbgjXBaSZ+5I0XLO3koJ1n9+9L088sVDt+zzRT1AZvXruvZRwQr783YA9owGQAG4OJmUd50u223zRVz3W51NRX3eflJV1ZBkjj/ALtAMLGuOqoAM5znrpyUEn3SmrTPYeeITrN2XLfO5aO2mzG32i2FblM1ROGqGkwy06Oi5WPJLScPEzfVjOM6Hx26XY01S1HSyT7dqpnqZUgUtLQyNjiYIObwnGcL7Sc+TL7pH0aSw1mzaC5ICZ7oXrahyPaaVnIIP7IVUA7go01MuMEd2uqmnT09kT6vpWHZF+OChutLFWUssctPMOJJ4HDI48QRyOoqxbfZKOSurZ4oaeL35qhgqr4D4nuHU92gl8gFHfpjYJKe3XER+s1sssvZ0krN/VpKnQu+GJcYcKAcnIGpdtUq1F8d7y0VxvEKesUdWH44AnIOIE92NkYgEjLFWQluZAl/gzuxniXfxuEzjmdQ2io3lX2+vuVLLSWe3y+s0lNMCk9TLwlRJIv2IwGOIz7THBYAAKbVNvK47Ev1bZnsb19mmZ7jTS0kw9ZVJHzMqxMAJAkpJwrBsSLyOnBV0qekiSnoduR3WVCZ7bVwSwsvvDjkWORfg0bMCPAZ7hql9Mnp7JELfUsBfzNHsV/tu5rctfaayKrpSxQsmQUYdUdThkYd6sAR4aInWG1VGaW5i722qnt9zjPDLVUoBaaMcuGRD7MoHUBufLAK5zo9a/TBLSzT0W5bNIk1MwD1tozUwOjDKS9l/WKjrzGA4GGGcqdcqygqfbzKbNO6HAGZqWNejpoNYt22Lc3K0XeirJO+KKUdqvxjOGHzGiFzudFZaU1VyrIKOnB4eOdwoJ8B3k+QydT7TnGIgnHcqbqtxu217zRKMyT0kqp+1wkr/mA1+e6N+x3Oa0P/AEe7UcBK+EntlT8wCvzGt8g3f6yO0t23Nx3GEe0JYqDskYDwMzIT8hrDIKOG6T01JQS+xUvPQUkrjh4WYiekYg9PaSFSPxkav06sincJVorgN4Hjn/uO9qm46Xh70Yj+ere12W2XartknKlruKog8m5dov8ABvm2l7bNxSuijmVTGKhMmNusbjkyHzUhlPmNG66CSaJJICFqoGEsLn7LjpnyPMHyJ1TOk6hgR8zQjnOT7x6nUDSdhPwMoaKbPIjkT3g+RH89V7Pcku9uhqUBUsMMjdUYcip8wQR8tWZ4u3iK5w3VT4EdNeE523B2tETb8TbQ3/DbZHPqdwpzT07MffQEvDz8UPaRH9pPHWqFdI+6LI27LD2VNItNeKR/WKGoP9jUKQQD+EkAH5Hu0z7OvibtsUFw7I09Tloaulb3qaoQ4kjPwbp4gg9+pNTUSdwiNQSDuMaxqGrq4KGlnqqqaOGmgRpJZZG4VRQMkk9wA1MWABJIAHMk92kZ6tN5TR1r89s00geljPS5SqciUjvhUjKj7bDi6Bc6i7pzlUscCeUaS3i5JuOuieMiNo7VSyrhqeJvemcHpLIMcuqphepbXcf9LqTP/ZR5WPzPedSXOqcoRxHtZjjPgO867gjEUKIBjA6aoAx1OpVX6a/edMyxqWY4UczrPq6rbcF1FST/AEOmJWnHcT0aT+Kj5nvGiG6LyaqRrZSuRGOU8inp+EHx/wCuq3ZLR0iJgKzAeyO4dw0fQnQpr2jcezKs8gTiboqjOhNidTcrhuGqj47bthDUcJ6T1zL9VGPHhDA/tSJ4a4vVXUs9NbrfEJ7pXSCGnhPRnPMcXgoALMe5VPlohuZaHblDb9p09Rx0toX6QulU3IzTnLgt5k8UpHd9WPDS3OfaPMzUNnFK9t3+PMCWy2ueOsqm7WGxvRTVUnc001bE0jfJFdvg+v1TMyJDIzrxIoJIxnI1h8NHFtn0U1gudE9RX38ENRIcSTT1IEcUIPcVXgBP2eBj3a0X0cXurv206dLnIrXigLUNc6A8LzR8jIufsuOGQeTjRUvuJnz/ANRY2PvHQ4iNuyzWO77ns0VvE9M9wNQbilNNJTvNFFFkJJwEFl43Q889MA4JGh1RtG1bPtlZWwPT0FHAhklaOnCsR8V9piTgAcySQOp0xX2ie3+ka0gz9sotdY65QKVzNTDHLr01RqXe/wB4ryqpJTbY7OcUp5mesZOOJ2UczHGp4h95845x69aQGJj9Paaqt4MUbXsyvnkmqahVjuExSWriZs9hjnDS5HL6sHjfxkfyGpdw01XaLLcaieEhY6aUhlIIyEbGtDtsEFNRRRwS9sjDtDPnPbMxyZCe/iJJ+elf0pow9H242H2aKY8v2G0A+J0KbWxhvMX9kSXCezNBY6ahS1ERcFTcGbjSVY1SbgiTBKF04gXZeZYgEEHRC6QXK2CM1m6Qkkp9iOC1xHPyYscfE6oW+ph2ZfrrFX1EdNbDSxXFJHPCqRyA8Q+UscmP2wNBtx+llGlhpqC3Dtpjw0/rkXFPKcEgx0/JugJy5QAAk8tS233iwoDwJlOkRgGUZBl7YFhoLrQ12677K1W09Q8hZsJzyAqqo5IAioMDvB68sB90RpY7xbr1ap1tzNWdnJGidqAkn1eGRjzbDg8zyKju5Cptq77jtbrSCkjrYLrNNUJTwyIpieP23PPhQgF+RXlk8OGwG0OvUt/qbms8NHHA9qqlLU0rLI7yFA6E8yuCGBGW9ojGUxz5fp6r+I9UZxnuMSld5Ru/j7TTrSblc4mlpN0rM6Y445rbFhSfEKVP66Eb/mub2eSmvNJQeoikqhDUW9m+sqWhZYzLG54lUAsAVZxxOM4wDoftz0pwStLDX0EaPCeGd7ehLQkde1gP1iYz1HGPlqbcTLui6yeryia20Nqqbl2kbZR8xmOEgjqC0jt/ux4a61GouawITAv0lagvjGIbt1orLrSU9TDHiKZFcOxwDkZ1Quey62jnhqKYCeso43kghiB4qmnzxTUwHe6/1kfmCOhOnjYwL7OsLH/8KD/010TuqRrQvK84pnhIljqD/ZOp9lvz5Y7wSO/VJzNuvcjC9iK0GwtvbioqSulMNxpZ0WaGYRD2lIyCre8vyII0R2TbrLaL/uD14T1M1tqYYqFqmV6mWOGSBH4FZyWChuPvHnnlqO3zPYb/AA0HZLDR36GS4xUgPtUc4KmdQOojcuHHg5cfaA0Q2jbZa30gbocVHZRpBb5CoQMWPDMvf05KNHUwY5nO1LmyrexmrK4aNWAwpweYxga/JZs1QtmtNbTns2u9I1ZSOeWJ4p2aM/NGgPwQ63z0tXSrodoT2y1zpFeryGoKSWQ8oiyMWkOOYCoGOR0JGkm4GDdnozt9faaF6We1oskdA3v07wAxTUx8wokTzIU6y6zaQDE/Tia3Dno8RQupiprtQ3yjTgtO5k9diUdIavGZ4j4cWC37SyaZKeRZFVhzVhy0G2tFS7ltty2jUVHZRV2blaqteZhmBDMV8wxWQDvDyDpnXNirJ/r6CuiFPcqKQw1EAPJHHXHipBDKe9WGlrx7T4nfobGaW7X+3iHqCqNluLOf/CVJAkHcj9A/wPIH4A+OnIMGAIPI6T3iFVTsMBiAcg947xq/t658PDQzvlv7JyfeHgfPRg5mW17huEKy4paoOeUU3JvJu46pTSSbWu81/pInkpagKt1pYlLNIqjC1CKOsiDkQObJy5lV0Uq4hPTumM8sjUdDO00IBJ7WPkT/AAOi7EldA6YM9rJf+2oZe0K7TU4kZTg3Uj7Cn+4z1P8AadB7OSxCSQzPnAVFHCqqMBQOgA7tdTS9sQAAsagKqryCgdwGqFwl7ODhHvScvl36BVAGBEU07e+5ViY1laZPsDko/CP+Z1Q3Te2ttOKenP8ATaj2U/CPHRCKaK3UEtXMeFFGfkO75nSGkr3OuqK+XmWYqngPHH8Plo1HmdCpAzZPQlm1UaIxeQ5jiHEzH7R1DdrpHTxT1c7qkMalizHAAHPnqy78EIiXpniY+J/6aXnraGS5rVXJGntNtmxHRx4L3KtXDCFQeXZx+y8jH2QeEHoRrT8x9lgX3nn4EM2IjZdsk3feYOPcN2Q09otsnJ44zhvaH2S2A8h+ygVevIitp7fl3buNKOpc1MMcguN3qGH9cxbiWM+HGy+73Rx47xqpW1F13Pe1qpkWsvleewpqdGIjjX3uzUnmI1953PM4yefCNbns/aUO0rNHQQydtUyOZampK4M8zY4mx3DkAB3KAO7U9jbBnyZzr3NCksf5jf0EGzD6c9ItLA/t0u3aQ1bg9DV1HFHH81iWU/70a82nQ1C7m3nJbqgxRU/q9EsfAGLOE7Uuc9SFlVB5Lzzy1PsFhXUd3vfU3i5Tzo3+pjPYRfLgh4v3tVam4PsPeVTdZo2ew3zsY6t0GTSzr7CS470YMqNjmOFD04sHRhcCchtxVlX94lKriqot+0MlfJWSM9qqVVqrhHSaAnhCgADmNebhsVRXVEN1s9UbffqRCkNUq8QdM5MUi5AeMn7J6HmCp56i37uWlPpE27TQMXlMFVRtj3Q7vTnhz97AJx3DUl2vNZLcZLNt2mjrrsgBnklYrTUCkZDTuOeccxGvtN+Ee1o7eDz1LNOQKgWgOh3pTQs6TUclJfzJwzWSHL+tuT/W0mcZBPNs4C8+PhPtMN9J0VRUbJ3ELk0slctBNJ6hQynsaMcBIMj5HG/x5fdXHtFqslpSjaeelqpKu41K8FVfZlUSSj7kCe6kYPTHs9/tn2tV9522OLYu4KanThDUVQepJZjG2SSeZJ7yeZ0pQSftDqBLccCMNx9GVk39ZrDVXJJRU0kYaKSKV4yQTxBTwkZAOCPAgEYOswptnWqtrblW2mKOntyu1FQvGuDIobE9STkly7qVUkn2Yx3MdaZdr5UQei2x09BMYbnfIIKKmlXrEZEy8o80jDuPNRoVFBTWykhpYYhBRUsSxonQRxqMD8lGvayzA2jzB+neoXLE8DqAfR1boLp6SrnTJCPUbBQ09KinmOKRjK4/ywg/A693ha6a1eklre6Ypr7bmYAdzwOCpHnwTMP93ox6DY1P03eJiqPcoYK+QsccHayTuAc9MIYx8tR+mmJYL7t+8hh/oyFqksO+Pt4Y5Pl2czn5aaav5Gz7RQ1JOt3RWqtn2hr1a6m7UsT0le6UFVOAVennJxTzo64ZcseybBHvx593T7Ueja0bB2Luk27tmeekleSSaRnbCq7BQWJIGWY46ZY+Oh9zt8Nzt1XbakMYaiNoXKe8AeXEPMHBB8QNELtuWovPoRv9VWFRdaWgqaStC9BURoyOfINgOPJhpejsyNp7Eb9QWxXUg+0mLeyu3pNr2NLUsvrKUELSWurk5TqI1y8EhJAYd654T3hPe14+7Y6urjWki+kdwcZEFrcMkdsIJHaVXLIk64Xr9zlmTTFZrXG1gtdPICOygi4SpwyMFADKRzBHiNcXW2JNVQ1klX9H3mJRFT3pIwUkXuiqY+QZSfh+EoeRwg556hWjaeeROrDthLZNU3KtnauvtaoFVWyDBKjmI1A5JGuThRy7+ZJJq2uSrXfm5PUDXB0pbepNIAw5ic+0GBBHTVq332eavez3el+j70ilux4+KKojHIywOQONOfMcmXowHImv6Jb1FVbr3Z2+VqJZaalTi6MYYBxKD4gueXhz8dPq7yIvUHNJYciXNy0U/wD3gbUluM3bJcKSek7MqB2ckZEuVAPIOuQ3+zTV2304su+bvRKvDTXmBbtCMchOhWKoA+I7B/izapWitf0g7xp9zJG8VitMMsFtD8mqGkIEk5H2QQoVFPPh4iccQAJ7zPqNTtq8qMeo3JKeZs9IakGFvkHaI/u6TcA2ZKNwVVP7/fEyXc1jm2juB6SlkNKokNwtFQBkR88tHjv4GYgr3xuB46KX2X/tbaYt5WanKXy1qILvbY/ad4x7R4R9pkyXQ/bQsvXkNM3htOPdlnakaQQVkTdtSVHDnsJgCASO9SCVYd6kjw1idBWXLbV4NZTJ6neaJuwqqSViUcdTE5HVD7yOOYyGH2hoK29QAjsTrUOb1BU/zF/qIz2i6RVEMFZTuslPKodWU5BB55Gu7lTCOQPC2Ef242HcdL619BT3I1NtUw2i6SkGlfAa3VhBZoWA5cEnN0I5EhgO4aYFcyQ9k3ceJT4HvGnj5E6Fb7vd/uIxWC9C6U/BJyq4uTr4+f8A8/nqXi9TuGekbcj8D/yOkozSWurirYR7SnDD7w8Pn0/LTnJPDcqCnraduOJwCCPA+PwOiirKwjcdGGgAAAOg7tCa1jNV8C8+H2R8dFeMdnx92M6Xqq4RWykrblUZ7KkieZvPA6fE9NZiTVjnMWd7XrtayOzUzexShXmI73I9hfkPaPxXXtLAIKaKMfZUfnpTtMc1TWvLVHiqp5i85/1h5sPgM8I8lGnInR4xOiE2KFgq/VFTTW6UUIU1sg4IeP3VY/abyHXzxjv0s0VuFsipYF7etrpAKaIIuZZ2OW7ONegySzHuGSzHqdG5pai53OCgt9O1XX1BIgp1OMge87N9hBkZY+IAySAdj2XsCl2svrlS61l8lTglqyuFjU8zHEp9xP1bqxPcDuFkuq1aacY7aVfR/sY7Zp3rrh2ct8qkCytGeJKePORDGe8A82bq7c+gUA5uy7GwbYvN0QZko6SWaMeLhTwj5tgfPR0r4aU984qaazWphkXO508TjxjjJnk+XDDj56i5duZ881jWNuY5JhDbtoFh29abUCD6hSxU5I72VAGPzOT89L/pIpqqSxR1VHTGrmoKiGsFKOs/ZSrIYx5sFIH4iunLi4uZ6nmfjpW3VuiGgWe3Uiw1NzMJkdJH4YaWLvmnf7CDn+JsYUE9KByeIaHacmZ/LPbtybs2NVWx0qKKP1y6pIgxxIIxGMjuPaTDIPMMhB5g6KbYkVdtpb3jXhorxU0NwXGO2kZmaOV/vcQeInPXi8tLvout0B3du+4xI5VEpqftpFKNPLIGnllMfSMtxRewOYVV4iWzpgaAUPpAq7ZI3Z0O76EiN+6OupxlT8TGc/7kaK455+JUUwn4jjy5YGANU7vT+t2mup8Z7WB0/NSNd0NS1VSxySLwTc1lT7kgOGX5MDqxyIwe/WSkeDA+0NqUO/8A0YbFmr3nWSkoIyphnkjyTEEYNwMCRyPLOkrc+1rlYrleNvbcp3qbZU0SLUqJMLQvOxjEicR6cAkZ1zy4VZebMDp/oVPB6O7fS/aop6qkI8OzqJFH6Aav0zi07+u0Mqu63aijqouBeLnD9XIpHdyeMjxy3hqhkVxgiccXvVYwH3gO2bfa71V9t+UphALf2PGgliZYwzKGTI4kOOnI/pqtuDbi0tRbbCXWaGez19PK7gIirJLDxEKOijiwqjOAAO7OmPakkMm5dy+rrIkI9VAjkUqU9hsgA9Br7cFRT0u9bPLUxTyIbfVKFhRnJPawdQO7TPMUGIf9/Ey7bVguO9blSW7c1NJQiG3pNBTtK2Kl1PZyzsUI5huHhTOAsgY+0cKy7+2pR7K9EO7qahkqHatQs7TTPIS7hIhguSQMBRjPdpup6gXj0h5hRkhsluaKTjHCWkqWjdQAe4JDzPTLY6g4F+ml+02pRUOf/uF2oafHiDOjH9FOlqioMKI4XvdaoY+RPY0EUaRjogCj5a6IDgqQGDDBBGQR4a+znnqpcZpIqVhT49amIhg/2jHCn5dfgDpBnXbgZMXdwyCah29QQgcdXfk9SPVoIYAWmZD1AIR05d0mOhxoXQ3Kh2Xdd7TVORDHc47jwgcTydvDHwIg72MkbqoHPJ1w90p29JFSgFSbXtajS105ippZQahwskzZRTzC9kp8w2gm6JbZXekK1V8M0qStbpF7WSmlDUssUgZJeyYL2ilJZVbHtcPEVII57Q2ORJ9gKYPnnH7+01f0aW2rtm06WKtRY6mZ5KiSNDlY2kdnZR5AsV+Wie87W152je6GIZqJqSQwEd0qjjjPydV1V2zuaOu7O21caUl1jiD9iHDJNH3SxOOUkZ7mHwIU8tMvH2bBuvCc40GCDzJHO5iRKlouSXq00Fzi/qq6njqV+DqG/npV9IGxzuSFa+2mOK+UycKFzhKmPOexkPcM5Kt9knvBYG76PVNLYJbUetnrKmgAPciSEx/+W8emwDUeSj8TEc1tuU8iflmptn0hHUwuKiirEzBKrDhlgcENwuveQQGHdyDKeh022aonqbdC1WEWsQcE3B7pYfaHkev6a0zeexKfdCisppFor5CnBFVhcrIo59nKo99M/vL1UjmDkEFVUWu6T0FxpmpK6DCzwM3FgH3XVvtocZDDrzBwQQLq7BYPvO/pdUupGOmhyoi7eJ07mGNV9mXg0lwmstQ31FWGkgJPuyD30+Y9oeYbV0eI0nXuGWGsV6ZglVFMJIGJ5CQc1z5HBU+THTB8SzbvXaZt1V7FMw8gNZ7vqp/otDblP/jakPKPGOIcRHzYoPnrRrmnDGcdGIOsm3TIajdJj+zS08cY/akYs36KmvSLSAMQYP20e2ljlPVjJIfmx0YvVatJSAZPHMwjULzPPw89CNtJ2csUfeqSr+T41U3NWuaqtdOf0fTEoP8AWsCR/Afno/MtON01j0I2Mwbeqb/Uovr14nZlbrwU8bFYkB+7yZvMvnWocOqFgtaWOxWy2JgLRU0UAx+FQP5atVlXFQUs9XO4SCnRpZGPcqjJP5DUbAlsz4+6022M58xMofSZb6y+tb2oquCikqmoqa5OUME0ysUK4B4kBcFVZhhiMcsrlSbeUd335Q10yV0lHR0dU1FR0tBNK7l3WMSEhSGZlWQjGFVSOZJOMmuNxudq2zYqObEVBWwKKufAMkJbjmYqScB8DAODhufUDTFsmuqLzaoaG8Vt6VKSmXEHrTQU0afZQiLh42CkcTMTxHiPLpryso5M67fSnXDJ8czSL3uC/VBSKVJNv00wykKBKi6VC/gjBMcI/G5bHgDoQtskajkg9XSlooyahoA5laSTr2k0jc5pOnM8hjkOQOhPo5cVO4NytQdr9BK8cUYlkaTMyAiRlLEkDLBSM4yh89P9egWhqBjHsHTgwx7ZtWnWtvdyYp+inE9v3FWDrV3uqIPisfDCv6RaMb8s9VdbC0ttwt4tsqV9Ax7p4zxKPg3NT5MdJ/oeuXYWJIJW9ioqqt1J7mNVL/HWqcQOgY8xliFW5gW13ilvUNvvdCCtuv8AAKlFbrFOBiSM+DYXmPGN9F8aRLXTGw7ouW1WkEFvvrtdLPOfdp61falj+DY7QDv+tHfp0oav12mSUxmKTJSSI9YnU4ZD8CCP179YpxxJ09hNZ/0/E69EkoiO8LcT7VJe5ZFHgs0ccw/V20UruOb0kUi0bOHS1SrVyAAiFTKph68uJisnLwUnuGlzYswoPSZuikJwtfRUdWo8WUyxn9FXTFbSlFv/AHNDVSCM11LS1MJY440UPG+D+FsZ8OMeOq16E5WpXbc0r2+4JYL3uWWvnmqZC9HEnCgMkrshCqqqBkkn+JJxqeonF+3FY6ugq56ZWoqxGbswGUrLCGVlYciGUg+Y1DZaC3Xm9bopJGiraPNJ7SN0ZUJBDKeTAgHIIwdd3enttp3Bt6i4oaKjjo6oJxD2F9uDrnlkk9W7/PRCK/zfv4liyTOm/dwwVb4qGpKQ02VA7WBQ+XyOpEjuCO4cPjoB6VJPWdw7Dto5hrhNWOPww074/wA0i6YnlirvSLQ+rkOaC1TmdkwQBNLF2YPx7Fz8tJu6KgXD0v0EQOUtlmmf4NLMi/wibQscAx+lXdcph06AXm/xWGmue4J4+2p7LGY4IAedTWSYVYx5+0qfGQ+Gilwq3pab6hBJVSsIoIz0eRuSg+XefIHSZUUse494UdkhkM1i2i3a1Mh6VdycE5Pj2auWP45T9zUjc8TqP7yK/wDf8Qxsy2bl2/t+npmuFqNXMz1VVI9HIzSTysXkYkSgH2mOOXQDS76Qqaup73tS+3Ctp5p1uCUIFPA0SqkkM458TsSSxXw6a0cvwjmRjWZelC4rWU9qhjOVgvFC2fFu2A/gTolAzkRlVOX3CMNxtJjiCJTiqoA/apAJDFJTueslPKOcT+P2W7wMkktYr3eYOKNeK/UsYyygLBcoB/rISQkn7aEZ7l0RpQJKaEnvRT+msv8ASSkQ3dt+K6dr9CVEcsCBJXjRaluEoWKEE5VZFAJx8yNFuGOeYLadbWwvB/pHSj3Qtu3xcHgFQtvuXqj1NLV0kkEkMrHsO0HEo+7DkHkQcg5GCYb0n2032moYqOqlt09UKEXRSnYduSVVQM8TKXHBxgcPEQBkcxiu9Zp9t2KqoKGtv3qU0XHU0sVS80bQKQz8DS8XZSYUlXTGDjx1St16q6nbdc7NFLb7NPE0FRCoBnjpp0fiwOWeCPuGMg41O+1+QJo+lN7i58cYn6vzy5ay/wBNljNRt6mv9MAK6zTq5b+8p3YJLGx+7zVvIoDrUVZZRxoQyP7SkdCD0Ohu4rUl6sN0tjjKVtNLAf3lIH6kaTXlWBnKptNbq48TFLJUiposEnjhPZsG6jwz8tAtzns52k/u2jf/ADDUO07izTUbSH/7hSK5/wBqoBP6E/4dTbo+tnmj55ZYl/NhrpjufWr+qf/Z";
const BUCKIE_IDOL_NIGHT_AVATAR = "data:image/jpeg;base64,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";
const BUCKIE_IDOL_CELEBRATE_AVATAR = "data:image/jpeg;base64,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";
const BUCKIE_IDOL_POUT_AVATAR = "data:image/jpeg;base64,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";
function computeMascotMood() {
if (window.__buckieMoodOverride) return window.__buckieMoodOverride;
try {
const { monthExpense, budgetLimit, monthIncome, netWorth } = getTotals();
const { totalLiabilities: mLiab, cashTotal: mCash } = getTotals();
if (netWorth < 0 || (mLiab > 0 && mLiab >= mCash)) return 'pout';
if (budgetLimit > 0 && monthExpense / budgetLimit >= 0.85) return 'pout';
const todayD = new Date().getDate();
const urgentCard = (state.creditCards || []).some(c => Number(c.used) > 0 && Math.abs((Number(c.dueDay) || 5) - todayD) <= 3);
if (urgentCard) return 'pout';
if (state.theme && state.theme.darkMode) return 'night';
const todayStr = getLocalIsoDate();
const todayExpCount = (state.transactions || []).filter(t => t.type === 'expense' && t.date === todayStr).length;
if (todayExpCount === 0 && (monthIncome > 0 || netWorth > 0)) return 'celebrate';
} catch (e) {}
return (state.theme && state.theme.darkMode) ? 'night' : 'day';
}
function getMascotAvatarUrl(moodOverride) {
const mood = moodOverride || computeMascotMood();
if (mood === 'celebrate') return BUCKIE_IDOL_CELEBRATE_AVATAR;
if (mood === 'pout') return BUCKIE_IDOL_POUT_AVATAR;
if (mood === 'night') return BUCKIE_IDOL_NIGHT_AVATAR;
return BUCKIE_IDOL_DAY_AVATAR;
}
function getMascotName() {
return '布可醬';
}
function getBuckieInteractiveLine() {
const nick = (state.theme && state.theme.nickname && state.theme.nickname.trim()) ? state.theme.nickname.trim() : '雄力';
const tone = (state.theme && state.theme.aiTone) || 'gentle';
const { monthExpense, budgetLimit, totalLiabilities } = getTotals();
const todayStr = getLocalIsoDate();
const todayExp = (state.transactions || []).filter(tx => tx.type === 'expense' && tx.date === todayStr).length;
const h = new Date().getHours();
const pools = {
gentle: [
  todayExp === 0 ? `${nick}～今天還沒花錢耶！守住零消費日我幫你記一顆小星星 ✨` : `辛苦啦 ${nick}，每一筆記帳都是在幫未來的自己存底氣喔 🌸`,
  h >= 19 ? `星月夜空模式開啟中～晚上喝杯熱茶，順手看一眼今日餘額吧 🌙` : `早安 ${nick}！今天也要一起優雅守住預算，喝杯喜歡的拿鐵嗎 ☕`,
  totalLiabilities > 0 ? `小小提醒：手頭寬裕時優先清掉卡數，自由進度條會跳得更快喔！` : `目前零卡債超輕盈～要不要去「財富」看看長線複利進度？ 💎`,
  `點一下「一句話秒記」，直接用語音唸給我聽就能 2 秒入帳囉！`
],
strict: [
  budgetLimit > 0 && monthExpense > budgetLimit ? `${nick}，本月已超支！今天開始非必要消費一律按暫停。` : `紀律就是自由的入場券。${nick}，今天的每一筆花費都記清楚了嗎？`,
  `先存再花、先還債再投資，這條鐵律不能破。`
],
analyst: [
  `即時脈動：本月已累計支出 ${formatMoney(monthExpense, state.baseCurrency || 'MOP')}，建議維持每週一次現金流復盤。`,
  `複利曲線的關鍵在於持續投入與低波動回撤，歡迎切到「長線走勢」檢視 FIRE 進度。`
]
};
const list = pools[tone] || pools.gentle;
window.__buckieLineIdx = ((window.__buckieLineIdx || 0) + 1) % list.length;
return list[window.__buckieLineIdx];
}
function normalizeMerchantKey(raw) {
  const s = String(raw || '')
    .toLowerCase()
    .replace(/[#@()（）\[\]【】"'`.,，。!！?？:：;；\/\\\-_+*]+/g, ' ')
    .replace(/\b(?:mop|hkd|usd|cny|rmb)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length < 2) return '';
  const genericSet = new Set([
    '餐飲美食', '交通出行', '日常購物', '居住帳單', '娛樂休閒',
    '薪資收入', '投資股息', '兼職獎金', '其他收入',
    '雲端背景記帳', '背景自動入帳', '快速記帳', '轉帳', '消費', '支出', '收入'
  ]);
  if (genericSet.has(s)) return '';
  return s.slice(0, 40);
}

function rememberMerchantCategory(note, category, txType = 'expense') {
  const key = normalizeMerchantKey(note);
  const cat = String(category || '').trim();
  if (!key || !cat || key === cat.toLowerCase()) return false;
  if (!state.merchantCatRules || typeof state.merchantCatRules !== 'object' || Array.isArray(state.merchantCatRules)) {
    state.merchantCatRules = {};
  }
  const prev = state.merchantCatRules[key];
  state.merchantCatRules[key] = cat;
  const keys = Object.keys(state.merchantCatRules);
  if (keys.length > 200) {
    delete state.merchantCatRules[keys[0]];
  }
  return prev !== cat;
}

function lookupMerchantCategory(note, txType = 'expense') {
  const rules = state && state.merchantCatRules;
  if (!rules || typeof rules !== 'object') return '';
  const key = normalizeMerchantKey(note);
  if (!key) return '';
  const incNames = new Set((state.customIncomeCats || []).map(c => c.name));
  const isValidForType = (cat) => {
    if (!cat) return false;
    if (txType === 'income') return incNames.size ? incNames.has(cat) : true;
    return !incNames.has(cat);
  };
  if (rules[key] && isValidForType(rules[key])) {
    return rules[key];
  }
  let bestKey = '';
  let bestCat = '';
  Object.keys(rules).forEach(rk => {
    if (rk.length < 2) return;
    const rc = rules[rk];
    if (!isValidForType(rc)) return;
    if ((key.includes(rk) || rk.includes(key)) && rk.length > bestKey.length) {
      bestKey = rk;
      bestCat = rc;
    }
  });
  return bestCat;
}

function parseSmartQuickLog(rawText) {
let text = String(rawText || '').trim();
if (!text) return null;
let moodTag = '';
const tagMatch = text.match(/#([\u4e00-\u9fa5A-Za-z0-9_]+)/);
if (tagMatch) {
moodTag = '#' + tagMatch[1];
text = text.replace(tagMatch[0], '').trim();
}
let rebate = 0;
const rebMatch = text.match(/(?:立減|回贈|返現|優惠|減|折)\s*(\d+(?:\.\d{1,2})?)/);
if (rebMatch) {
rebate = parseFloat(rebMatch[1]) || 0;
text = text.replace(rebMatch[0], '').trim();
}
const numMatch = text.match(/(\d+(?:\.\d{1,2})?)/);
if (!numMatch) return null;
const rawAmt = parseFloat(numMatch[1]);
if (!isFinite(rawAmt) || rawAmt <= 0) return null;
let type = 'expense';
if (/發薪|出糧|薪資|人工|獎金|雙糧|股息|配息|收入|退稅|紅包|進帳|賺/.test(text)) type = 'income';
const amount = (type === 'expense' && rebate > 0) ? Math.max(0.1, Number((rawAmt - rebate).toFixed(2))) : rawAmt;
let currency = state.baseCurrency || 'MOP';
if (/人民幣|人仔|rmb|cny|¥|￥|拱北|珠海|內地|大陸|淘寶|拼多多|美團/i.test(text)) currency = 'CNY';
else if (/港幣|港元|hkd|hk\$|香港/i.test(text)) currency = 'HKD';
else if (/美金|美元|usd|us\$/i.test(text)) currency = 'USD';
else if (/澳門幣|葡幣|mop/i.test(text)) currency = 'MOP';
let note = text
  .replace(numMatch[0], '')
  .replace(/人民幣|人仔|澳門幣|葡幣|港幣|港元|美金|美元|rmb|cny|hkd|usd|mop|hk\$|us\$|\$|¥|￥|蚊|元|塊|剛才|剛剛|在|去|買了|吃了|喝了|搭了/gi, '')
  .replace(/\s+/g, ' ')
  .trim();
const rememberedCat = lookupMerchantCategory(note || text, type);
let category = rememberedCat || (type === 'income' ? '其他收入' : '日常購物');
if (!rememberedCat) {
if (type === 'income') {
if (/薪|糧|人工|獎金/.test(text)) category = '薪資收入';
else if (/股息|配息|投資/.test(text)) category = '投資股息';
} else {
if (/餐|飯|麵|拉麵|茶|咖啡|奶茶|酒|宵夜|早|午|晚|食|外賣|麥當勞|星巴克|麵包|壽司|火鍋|燒烤/.test(text)) category = '餐飲美食';
else if (/巴|車|的士|輕軌|地鐵|船|機票|油|停車|過關|uber|搭/i.test(text)) category = '交通出行';
else if (/電費|水費|寬頻|ctm|cem|租|管理費|煤氣|電話費|帳單/i.test(text)) category = '居住帳單';
else if (/電影|遊戲|唱|旅行|聚會|酒吧|演唱會|按摩|spa/i.test(text)) category = '娛樂休閒';
else if (/超市|7-11|來來|新苗|百佳|萬寧|屈臣氏|買|淘寶|日用|藥|衫|鞋|化妝/i.test(text)) category = '日常購物';
}
}
if (!note) note = category;
return { type, amount, rebate, moodTag, currency, category, note };
}
window.drawRoundedBox = (ctx, x, y, w, h, r) => {
ctx.beginPath();
ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
};
window.presentPosterInModal = (dataUrl, title, filename) => {
window.__activePosterFilename = filename || `Buckme_6.0_${getLocalIsoDate()}.png`;
const titleEl = document.getElementById('posterModalTitle');
if (titleEl) titleEl.textContent = title || 'Buckme 7.0 理財圖卡';
const imgEl = document.getElementById('monthlyPosterImg');
if (imgEl) imgEl.src = dataUrl;
const modalEl = document.getElementById('posterModal');
if (modalEl) modalEl.classList.remove('hidden');
};
window.exportBuckieWeeklyPoster = (stats) => {
try {
const cvs = document.createElement('canvas');
cvs.width = 720;
cvs.height = 980;
const ctx = cvs.getContext('2d');
const dark = !!(state.theme && state.theme.darkMode);
const renderAll = (avatarImg) => {
const grad = ctx.createLinearGradient(0, 0, 720, 980);
if (dark) {
grad.addColorStop(0, '#1c1033'); grad.addColorStop(0.55, '#2b164a'); grad.addColorStop(1, '#140b24');
} else {
grad.addColorStop(0, '#fff0f7'); grad.addColorStop(0.55, '#fdf4ff'); grad.addColorStop(1, '#eef2ff');
}
ctx.fillStyle = grad; ctx.fillRect(0, 0, 720, 980);
ctx.fillStyle = dark ? 'rgba(244,114,182,0.16)' : 'rgba(244,114,182,0.20)';
ctx.beginPath(); ctx.arc(620, 110, 165, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = dark ? 'rgba(167,139,250,0.16)' : 'rgba(167,139,250,0.18)';
ctx.beginPath(); ctx.arc(95, 860, 185, 0, Math.PI * 2); ctx.fill();

window.drawRoundedBox(ctx, 46, 54, 628, 872, 40);
ctx.fillStyle = dark ? 'rgba(36,20,60,0.90)' : 'rgba(255,255,255,0.93)';
ctx.fill();
ctx.strokeStyle = dark ? 'rgba(216,180,254,0.24)' : 'rgba(244,114,182,0.26)';
ctx.lineWidth = 2; ctx.stroke();

// Avatar + Header
if (avatarImg) {
ctx.save();
ctx.beginPath(); ctx.arc(128, 134, 36, 0, Math.PI * 2); ctx.closePath(); ctx.clip();
ctx.drawImage(avatarImg, 92, 98, 72, 72);
ctx.restore();
ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.arc(128, 134, 38, 0, Math.PI * 2); ctx.stroke();
}
const hx = avatarImg ? 184 : 92;
ctx.fillStyle = dark ? '#f9a8d4' : '#db2777';
ctx.font = '800 20px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText('BUCKME 7.0 · WEEKLY REVIEW', hx, 124);
ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
ctx.font = '800 30px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`${stats.nickName} 的每週財務復盤`, hx, 162);

// Hero spend card
window.drawRoundedBox(ctx, 88, 206, 544, 178, 28);
const heroG = ctx.createLinearGradient(88, 206, 632, 384);
if (dark) {
heroG.addColorStop(0, '#4c1d95'); heroG.addColorStop(1, '#9d174d');
} else {
heroG.addColorStop(0, '#f472b6'); heroG.addColorStop(1, '#a78bfa');
}
ctx.fillStyle = heroG; ctx.fill();
ctx.fillStyle = 'rgba(255,255,255,0.85)';
ctx.font = '600 18px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`近 7 日總支出 · ${stats.rangeLabel}`, 120, 250);
ctx.fillStyle = '#ffffff';
ctx.font = '800 54px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(stats.thisWeekStr, 120, 316);
ctx.fillStyle = 'rgba(255,255,255,0.95)';
ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(stats.deltaText, 120, 356);

// 3 Metric cards
const boxes = [
  { t: '本週零消費天數', v: `${stats.zeroDays} / 7 天`, c: dark ? '#6ee7b7' : '#059669' },
  { t: '近 7 日記帳筆數', v: `${stats.txCount} 筆`, c: dark ? '#c4b5fd' : '#7c3aed' },
  { t: '本週最高單筆消費', v: stats.maxTxLabel, c: dark ? '#fda4af' : '#e11d48' }
];
boxes.forEach((b, i) => {
  const y = 412 + i * 102;
  window.drawRoundedBox(ctx, 88, y, 544, 84, 22);
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : '#fff6fa';
  ctx.fill();
  ctx.fillStyle = dark ? '#c4b5fd' : '#64748b';
  ctx.font = '600 17px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
  ctx.fillText(b.t, 116, y + 32);
  ctx.fillStyle = b.c;
  ctx.font = '800 24px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
  ctx.fillText(b.v, 116, y + 66);
});

// Buckie quote
window.drawRoundedBox(ctx, 88, 730, 544, 118, 24);
ctx.fillStyle = dark ? 'rgba(244,114,182,0.14)' : '#fdf2f8';
ctx.fill();
ctx.fillStyle = dark ? '#f9a8d4' : '#be185d';
ctx.font = '800 19px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`${getMascotName()}悄悄話`, 116, 768);
ctx.fillStyle = dark ? '#f3e8ff' : '#334155';
ctx.font = '600 19px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
const q = String(stats.quote || '');
ctx.fillText(q.slice(0, 24), 116, 804);
if (q.length > 24) ctx.fillText(q.slice(24, 48), 116, 832);

ctx.fillStyle = dark ? 'rgba(216,180,254,0.65)' : '#94a3b8';
ctx.font = '600 15px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`Buckme 7.0 · ${getLocalIsoDate()}`, 88, 892);

window.presentPosterInModal(
  cvs.toDataURL('image/png'),
  `${getMascotName()}每週復盤圖卡`,
  `Buckme_6.0_週報_${getLocalIsoDate()}.png`
);
};
const img = new Image();
img.onload = () => renderAll(img);
img.onerror = () => renderAll(null);
img.src = (state.theme && state.theme.avatarDataUrl) ? state.theme.avatarDataUrl : getMascotAvatarUrl();
} catch (err) {
showToast('週報圖卡生成失敗，請稍後再試');
}
};
function getLocalIsoDate(d = new Date()) {
const yr = d.getFullYear();
const mo = String(d.getMonth() + 1).padStart(2, '0');
const da = String(d.getDate()).padStart(2, '0');
return `${yr}-${mo}-${da}`;
}
function computeShouldBeNight(startHour = 19, endHour = 7) {
const h = new Date().getHours();
const s = Number.isFinite(Number(startHour)) ? Number(startHour) : 19;
const e = Number.isFinite(Number(endHour)) ? Number(endHour) : 7;
return s > e ? (h >= s || h < e) : (h >= s && h < e);
}
function getAppearanceMode() {
  const m = state && state.theme && state.theme.appearanceMode;
  if (m === 'light' || m === 'dark' || m === 'system') return m;
  return (state && state.theme && state.theme.darkMode) ? 'dark' : 'light';
}
function resolveIsDarkFromMode(mode) {
  if (mode === 'dark') return true;
  if (mode === 'system') return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  return false;
}
function setAppearanceMode(mode, toastMsg) {
  const validMode = (mode === 'dark' || mode === 'system') ? mode : 'light';
  state.theme = state.theme || {};
  state.theme.appearanceMode = validMode;
  state.theme.autoNightMode = false;
  state.theme.darkMode = resolveIsDarkFromMode(validMode);
  try { localStorage.setItem('buckme_theme_pref_v1', validMode); } catch (e) {}
  if (toastMsg) showToast(toastMsg);
  renderApp();
}
if (!window.__bmSystemThemeBound && window.matchMedia) {
  window.__bmSystemThemeBound = true;
  try {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSysChange = () => {
      if (typeof state !== 'undefined' && getAppearanceMode() === 'system') {
        state.theme.darkMode = !!mq.matches;
        renderApp();
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onSysChange);
    else if (mq.addListener) mq.addListener(onSysChange);
  } catch (e) {}
}
function syncAutoNightMode(silent = true) {
if (!state.theme) return false;
const mode = getAppearanceMode();
if (mode === 'system') {
  const sysDark = resolveIsDarkFromMode('system');
  if (!!state.theme.darkMode !== sysDark) {
    state.theme.darkMode = sysDark;
    if (!silent) renderApp();
    return true;
  }
  return false;
}
if (!state.theme.autoNightMode) return false;
const startH = Number(state.theme.nightStartHour ?? 19);
const endH = Number(state.theme.nightEndHour ?? 7);
const shouldBeDark = computeShouldBeNight(startH, endH);
if (!!state.theme.darkMode !== shouldBeDark) {
state.theme.darkMode = shouldBeDark;
if (!silent) {
showToast(shouldBeDark ? '🌙 已依時段自動切換深色櫻花夜空模式' : '☀️ 已依時段自動切換淺色櫻花粉模式');
renderApp();
}
return true;
}
return false;
}
const STORAGE_KEY = 'buckme_wealth_state_v1';
const GEMINI_CFG_KEY = 'buckme_gemini_key_v1';
const FINNHUB_CFG_KEY = 'buckme_finnhub_key_v1';
const TWELVE_CFG_KEY = 'buckme_twelve_key_v1';
const EXPENSE_CATEGORIES = ['餐飲美食', '交通出行', '日常購物', '居住帳單', '娛樂休閒'];
const INCOME_CATEGORIES = ['薪資收入', '投資股息', '兼職獎金', '其他收入'];
function launchSparkleBurst(cx, cy) {
const emojis = ['✨', '🌸', '💫', '⭐', '💖'];
const x0 = cx || window.innerWidth / 2;
const y0 = cy || window.innerHeight * 0.42;
for (let i = 0; i < 12; i++) {
const el = document.createElement('span');
el.className = 'buckme-sparkle';
el.textContent = emojis[i % emojis.length];
const angle = (Math.PI * 2 * i) / 12 + (Math.random() * 0.3);
const dist = 42 + Math.random() * 58;
el.style.left = x0 + 'px';
el.style.top = y0 + 'px';
el.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
el.style.setProperty('--dy', Math.round(Math.sin(angle) * dist - 20) + 'px');
document.body.appendChild(el);
setTimeout(() => el.remove(), 800);
}
}
window.launchSparkleBurst = launchSparkleBurst;
function triggerHaptic(ms = 12) {
try {
if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
navigator.vibrate(ms);
}
} catch (_) {}
}
window.triggerHaptic = triggerHaptic;
window.__deferredInstallPrompt = null;
window.__pwaInstalled = false;
function isRunningStandalonePwa() {
try {
return !!(
window.__pwaInstalled ||
(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
window.navigator.standalone === true
);
} catch (_) {
return false;
}
}
function canShowAndroidInstallBtn() {
if (isRunningStandalonePwa()) return false;
const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
const isAndroidChrome = /Android/i.test(ua) && /(Chrome|SamsungBrowser)/i.test(ua);
return !!(window.__deferredInstallPrompt || isAndroidChrome);
}
window.canShowAndroidInstallBtn = canShowAndroidInstallBtn;
window.triggerAndroidPwaInstall = async () => {
triggerHaptic(12);
const evt = window.__deferredInstallPrompt;
if (evt && typeof evt.prompt === 'function') {
try {
evt.prompt();
const choice = await evt.userChoice;
window.__deferredInstallPrompt = null;
if (choice && choice.outcome === 'accepted') {
window.__pwaInstalled = true;
showToast('✨ 正在將 Buckme 安裝至桌面...');
} else {
showToast('已取消安裝，隨時可再點此按鈕安裝');
}
if (typeof renderApp === 'function') renderApp();
return;
} catch (_) {}
}
showToast('📲 請點瀏覽器右上角「⋮」→「加到主畫面 / 安裝應用程式」');
};
window.addEventListener('beforeinstallprompt', (e) => {
e.preventDefault();
window.__deferredInstallPrompt = e;
if (typeof state !== 'undefined' && state && state.activeTab === 'settings' && typeof renderApp === 'function') {
renderApp();
}
});
window.addEventListener('appinstalled', () => {
window.__deferredInstallPrompt = null;
window.__pwaInstalled = true;
triggerHaptic(12);
if (typeof showToast === 'function') showToast('✨ Buckme 已安裝至手機桌面！');
if (typeof state !== 'undefined' && state && state.activeTab === 'settings' && typeof renderApp === 'function') {
renderApp();
}
});
if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
window.addEventListener('load', () => {
const hadSwController = !!navigator.serviceWorker.controller;
let swRefreshing = false;
let pendingWaitingSw = null;
const showPwaUpdateBanner = (worker) => {
if (!worker) return;
pendingWaitingSw = worker;
const banner = document.getElementById('pwaUpdateBanner');
if (banner) banner.classList.remove('hidden');
};
window.__triggerPwaUpdatePromptForTest = (worker) => showPwaUpdateBanner(worker || { postMessage: () => {} });
document.getElementById('pwaUpdateActionBtn')?.addEventListener('click', () => {
if (pendingWaitingSw && typeof pendingWaitingSw.postMessage === 'function') {
pendingWaitingSw.postMessage({ type: 'SKIP_WAITING' });
} else if (typeof window.forceReloadLatestVersion === 'function') {
window.forceReloadLatestVersion();
}
});
navigator.serviceWorker.addEventListener('controllerchange', () => {
if (!hadSwController || swRefreshing) return;
swRefreshing = true;
window.location.reload();
});
navigator.serviceWorker.register('./sw.js').then(reg => {
if (reg.waiting && navigator.serviceWorker.controller) {
showPwaUpdateBanner(reg.waiting);
}
reg.addEventListener('updatefound', () => {
const installing = reg.installing;
if (!installing) return;
installing.addEventListener('statechange', () => {
if (installing.state === 'installed' && navigator.serviceWorker.controller) {
showPwaUpdateBanner(installing);
}
});
});
}).catch(() => {});
});
}
function idbOpen() {
return new Promise((resolve, reject) => {
try {
if (!window.indexedDB) return reject();
const req = indexedDB.open('BuckmeDB', 1);
req.onupgradeneeded = () => {
if (!req.result.objectStoreNames.contains('kv')) req.result.createObjectStore('kv');
};
req.onsuccess = () => resolve(req.result);
req.onerror = () => reject(req.error);
} catch (e) { reject(e); }
});
}
function idbSaveState(payload) {
idbOpen().then(db => {
const tx = db.transaction('kv', 'readwrite');
tx.objectStore('kv').put(payload, STORAGE_KEY);
}).catch(() => {});
}
function idbLoadState() {
return idbOpen().then(db => new Promise(res => {
const tx = db.transaction('kv', 'readonly');
const req = tx.objectStore('kv').get(STORAGE_KEY);
req.onsuccess = () => res(req.result || null);
req.onerror = () => res(null);
})).catch(() => null);
}
function saveStateToStorage() {
  let payload = null;
  try {
    payload = pickPersistable(state);
    idbSaveState(payload);
  } catch (err) {}
  try {
    if (payload) localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {}
  if (typeof window.scheduleCloudAutoSync === 'function') {
    window.scheduleCloudAutoSync();
  }
}
function loadStateFromStorage() {
try {
const raw = localStorage.getItem(STORAGE_KEY);
if (!raw) return;
const parsed = JSON.parse(raw);
if (!parsed || typeof parsed !== 'object') return;
const defTheme = JSON.parse(JSON.stringify(state.theme || {}));
PERSIST_KEYS.forEach(k => {
if (parsed[k] !== undefined) state[k] = parsed[k];
});
state.theme = Object.assign({}, defTheme, state.theme || {});
if (!state.theme.nickname || !String(state.theme.nickname).trim()) state.theme.nickname = '雄力';
} catch (err) {
}
}
function getGeminiKey() {
try {
return (localStorage.getItem(GEMINI_CFG_KEY) || '').trim();
} catch (err) {
return '';
}
}
function getGeminiEndpoint(key, model = 'gemini-3.8-flash') {
const k = String(key || '').trim();
if (!k) return '';
return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
}
function getVertexExpressEndpoint(key, model = 'gemini-3.8-flash') {
const k = String(key || '').trim();
if (!k) return '';
return `https://aiplatform.googleapis.com/v1beta1/publishers/google/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(k)}`;
}
function getGeminiHeaders(key) {
const headers = { 'Content-Type': 'application/json' };
const k = String(key || '').trim();
if (k) headers['x-goog-api-key'] = k;
return headers;
}
async function readGeminiErrorMessage(res) {
let detail = '';
try {
const errJson = await res.json();
detail = (typeof errJson?.error === 'string' ? errJson.error : (errJson?.error?.message || errJson?.message || ''));
} catch (e) {
try {
const txt = (await res.text() || '').trim();
if (txt) detail = txt.slice(0, 160);
} catch (e2) {}
}
const isRegionBlocked = /location is not supported|not available in your|country|region/i.test(detail);
const regionHint = isRegionBlocked ? '（目前連線地區受限，建議開啟 VPN 或設定雲端小秘書代理）' : '';
return detail ? `HTTP ${res.status}：${detail}${regionHint}` : `HTTP ${res.status}`;
}
async function callGeminiGenerateContent(bodyObj, opts = {}) {
const key = String(opts.key !== undefined ? opts.key : getGeminiKey()).trim();
const proxy = String(opts.proxy !== undefined ? opts.proxy : getProxyUrl()).trim();
const model = opts.model || 'gemini-3.8-flash';
const timeoutMs = opts.timeoutMs || 12000;
if (proxy) {
const parts = bodyObj?.contents?.[0]?.parts || [];
const textPart = parts.find(p => p && typeof p.text === 'string');
const imgPart = parts.find(p => p && p.inlineData);
const proxyPayload = {
prompt: opts.prompt !== undefined ? String(opts.prompt) : (textPart ? textPart.text : ''),
imageBase64: opts.imageBase64 !== undefined ? String(opts.imageBase64) : (imgPart?.inlineData?.data || ''),
mimeType: opts.mimeType !== undefined ? String(opts.mimeType) : (imgPart?.inlineData?.mimeType || ''),
jsonMode: opts.jsonMode !== undefined ? !!opts.jsonMode : (bodyObj?.generationConfig?.responseMimeType === 'application/json')
};
const proxyRes = await fetchWithTimeout(proxy, {
method: 'POST',
redirect: 'follow',
headers: { 'Content-Type': 'text/plain;charset=utf-8' },
body: JSON.stringify(proxyPayload)
}, Math.max(timeoutMs, 25000));
if (!proxyRes.ok) throw new Error(await readGeminiErrorMessage(proxyRes));
let proxyData = null;
try {
proxyData = await proxyRes.json();
} catch (parseErr) {
throw new Error('雲端小秘書回傳非 JSON 格式，請確認代理網址與部署權限設定正確');
}
if (proxyData && proxyData.ok === true) {
const proxyText = String(proxyData.text || '');
return {
ok: true,
status: 200,
json: async () => ({
ok: true,
text: proxyText,
reply: proxyText,
candidates: [{ content: { parts: [{ text: proxyText }] } }]
})
};
}
throw new Error((proxyData && proxyData.error) ? String(proxyData.error) : '雲端小秘書回傳錯誤');
}
if (!key) {
throw new Error('尚未設定雲端小秘書網址或 Gemini API Key');
}
const bodyStr = JSON.stringify(bodyObj);
const doReq = (url, headers) => fetchWithTimeout(url, { method: 'POST', headers, body: bodyStr }, timeoutMs);
const primaryUrl = getGeminiEndpoint(key, model);
let res;
let primaryErr = '';
try {
res = await doReq(primaryUrl, getGeminiHeaders(key));
if (res.ok || !key.startsWith('AQ.')) return res;
primaryErr = await readGeminiErrorMessage(res);
} catch (e) {
if (!key.startsWith('AQ.')) throw e;
primaryErr = e && e.message ? e.message : '網路連線失敗';
}
const vertexUrl = getVertexExpressEndpoint(key, model);
try {
const retryRes = await doReq(vertexUrl, { 'Content-Type': 'application/json' });
if (retryRes.ok) return retryRes;
const retryErr = await readGeminiErrorMessage(retryRes);
const err = new Error(`Vertex AI 端點失敗（${retryErr}）；主端點：${primaryErr}`);
err.isGeminiCombined = true;
throw err;
} catch (retryEx) {
if (retryEx && retryEx.isGeminiCombined) throw retryEx;
const retryMsg = retryEx && retryEx.message ? retryEx.message : '網路連線失敗';
throw new Error(`Vertex AI 端點無法連線（${retryMsg}）；主端點：${primaryErr}`);
}
}
function getLocalApiKeysObj() {
return {
gemini: getGeminiKey(),
finnhub: getFinnhubKey(),
twelve: getTwelveKey(),
proxyUrl: getProxyUrl()
};
}
function applySyncedApiKeys(keys, allowClear = false) {
if (!keys || typeof keys !== 'object') return false;
let changed = false;
const pairs = [
['gemini', GEMINI_CFG_KEY],
['finnhub', FINNHUB_CFG_KEY],
['twelve', TWELVE_CFG_KEY],
['proxyUrl', 'buckme_proxy_url']
];
pairs.forEach(([field, storageKey]) => {
if (keys[field] === undefined) return;
const nextVal = String(keys[field] || '').trim();
let curVal = '';
try { curVal = (localStorage.getItem(storageKey) || '').trim(); } catch (e) {}
if (nextVal) {
if (curVal !== nextVal) {
try { localStorage.setItem(storageKey, nextVal); } catch (e) {}
changed = true;
}
} else if (allowClear && curVal) {
try { localStorage.removeItem(storageKey); } catch (e) {}
changed = true;
}
});
return changed;
}
function getFinnhubKey() {
try {
return localStorage.getItem(FINNHUB_CFG_KEY) || '';
} catch (err) {
return '';
}
}
function getTwelveKey() {
try {
return localStorage.getItem(TWELVE_CFG_KEY) || '';
} catch (err) {
return '';
}
}
function getProxyUrl() {
try {
return (localStorage.getItem('buckme_proxy_url') || '').replace(/\/+$/, '');
} catch (err) {
return '';
}
}
function safeEvalAmount(raw) {
const s = String(raw || '').replace(/,/g, '').replace(/×/g, '*').replace(/÷/g, '/').trim();
if (!s) return NaN;
if (/^[0-9]+(\.[0-9]+)?$/.test(s)) return parseFloat(s);
if (!/^[0-9.+\-*/()\s]+$/.test(s)) return NaN;
try {
const val = Function('"use strict";return (' + s + ')')();
return (typeof val === 'number' && isFinite(val) && val > 0) ? Number(val.toFixed(2)) : NaN;
} catch (e) { return NaN; }
}
function convertCurrency(amount, fromCurr, toCurr) {
const numAmt = Number(amount);
if (!Number.isFinite(numAmt)) return 0;
if (fromCurr === toCurr) return numAmt;
if (state && state.hkdParityMode && ((fromCurr === 'HKD' && toCurr === 'MOP') || (fromCurr === 'MOP' && toCurr === 'HKD'))) {
return numAmt;
}
const r = (state && state.rates) ? state.rates : RATES_TO_USD;
const rawFrom = Number((r && r[fromCurr]) || RATES_TO_USD[fromCurr]);
const rawTo = Number((r && r[toCurr]) || RATES_TO_USD[toCurr]);
const fromRate = (Number.isFinite(rawFrom) && rawFrom > 0) ? rawFrom : 1;
const toRate = (Number.isFinite(rawTo) && rawTo > 0) ? rawTo : 1;
const inUsd = numAmt / fromRate;
const res = inUsd * toRate;
return Number.isFinite(res) ? res : 0;
}
function convertTxAmount(tx, toCurr) {
if (!tx) return 0;
if (tx.currency === toCurr) return tx.amount;
const r = tx.lockedRates;
if (r && r[tx.currency] && r[toCurr]) {
if (r.hkdParity && ((tx.currency === 'HKD' && toCurr === 'MOP') || (tx.currency === 'MOP' && toCurr === 'HKD'))) return tx.amount;
return (tx.amount / r[tx.currency]) * r[toCurr];
}
return convertCurrency(tx.amount, tx.currency, toCurr);
}
function getCardCycleSplit(cc) {
const used = Number(cc?.used) || 0;
if (used <= 0) return { billed: 0, unbilled: 0, stmtDay: Number(cc?.statementDay) || 20 };
const dueDay = Number(cc?.dueDay) || 5;
const stmtDay = Number(cc?.statementDay) || (dueDay > 15 ? dueDay - 15 : dueDay + 15);
const now = new Date();
let lastStmt = new Date(now.getFullYear(), now.getMonth(), stmtDay);
if (now.getDate() < stmtDay) lastStmt = new Date(now.getFullYear(), now.getMonth() - 1, stmtDay);
const stmtIso = lastStmt.toISOString().slice(0, 10);
let unbilled = 0;
(state.transactions || []).forEach(tx => {
if (tx.type === 'expense' && tx.methodLabel && cc.last4 && tx.methodLabel.includes(cc.last4) && (tx.date || '') > stmtIso) {
unbilled += convertCurrency(tx.amount, tx.currency, cc.currency);
}
});
unbilled = Math.min(used, Math.round(unbilled * 100) / 100);
const billed = Math.max(0, Math.round((used - unbilled) * 100) / 100);
return { billed, unbilled, stmtDay };
}
function formatMoney(amount, currency, showDecimals = false) {
if ((state.theme && state.theme.hideAmounts) || state.privacyMode) {
return `${CURRENCY_SYMBOL[currency] || currency} ••••••`;
}
const num = Number(amount) || 0;
const isNeg = num < 0;
const absNum = Math.abs(num);
const hasDecimals = showDecimals || (absNum > 0 && absNum < 1) || (Math.abs(absNum - Math.round(absNum)) >= 0.005);
const symbol = CURRENCY_SYMBOL[currency] || currency;
const formatted = absNum.toLocaleString('en-US', {
minimumFractionDigits: hasDecimals ? 2 : 0,
maximumFractionDigits: hasDecimals ? 2 : 0
});
return `${isNeg ? '-' : ''}${symbol} ${formatted}`;
}
function formatMoneyRich(amount, currency, showDecimals = false, forceSign = false) {
const symbol = CURRENCY_SYMBOL[currency] || currency;
if ((state.theme && state.theme.hideAmounts) || state.privacyMode) {
return `<span class="bm-money-prefix">${symbol}</span>••••••`;
}
const num = Number(amount) || 0;
const isNeg = num < 0;
const sign = isNeg ? '-' : (forceSign && num > 0 ? '+' : '');
const absNum = Math.abs(num);
const hasDecimals = showDecimals || (absNum > 0 && absNum < 1) || (Math.abs(absNum - Math.round(absNum)) >= 0.005);
const formatted = absNum.toLocaleString('en-US', {
minimumFractionDigits: hasDecimals ? 2 : 0,
maximumFractionDigits: hasDecimals ? 2 : 0
});
const dotIdx = formatted.indexOf('.');
const intPart = dotIdx >= 0 ? formatted.slice(0, dotIdx) : formatted;
const decPart = dotIdx >= 0 ? `<span class="bm-money-dec">${formatted.slice(dotIdx)}</span>` : '';
return `${sign}<span class="bm-money-prefix">${symbol}</span>${intPart}${decPart}`;
}
let undoActionFn = null;
let toastClickFn = null;
function showToast(msg, undoFn = null, onClickFn = null) {
const toast = document.getElementById('appToast');
const txt = document.getElementById('appToastText');
const undoBtn = document.getElementById('appToastUndoBtn');
if (!toast) return;
if (!window.__toastClickBound) {
window.__toastClickBound = true;
toast.addEventListener('click', e => {
if (undoBtn && (e.target === undoBtn || undoBtn.contains(e.target))) return;
if (typeof toastClickFn === 'function') {
const fn = toastClickFn;
toastClickFn = null;
undoActionFn = null;
toast.classList.add('hidden');
toast.classList.remove('cursor-pointer');
clearTimeout(window.__toastTimer);
fn();
}
});
}
if (txt) txt.textContent = msg;
undoActionFn = typeof undoFn === 'function' ? undoFn : null;
toastClickFn = typeof onClickFn === 'function' ? onClickFn : null;
toast.classList.toggle('cursor-pointer', !!toastClickFn);
if (undoBtn) {
undoBtn.classList.toggle('hidden', !undoActionFn);
}
toast.classList.remove('hidden');
clearTimeout(window.__toastTimer);
window.__toastTimer = setTimeout(() => {
toast.classList.add('hidden');
toast.classList.remove('cursor-pointer');
undoActionFn = null;
toastClickFn = null;
}, undoActionFn ? 5000 : (toastClickFn ? 4500 : 2400));
}
function computeLoggingStreak() {
const dates = new Set((state.transactions || []).map(t => t.date).filter(Boolean));
if (!dates.size) return { streak: 0, loggedToday: false };
const today = new Date();
const toIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const todayStr = toIso(today);
const loggedToday = dates.has(todayStr);
let streak = 0;
const cursor = new Date(today);
if (!loggedToday) cursor.setDate(cursor.getDate() - 1);
while (dates.has(toIso(cursor))) {
streak += 1;
cursor.setDate(cursor.getDate() - 1);
}
return { streak, loggedToday };
}
let categoryChartInstance = null;
let trendChartInstance = null;
let allocationChartInstance = null;
let retire48ChartInstance = null;
let realNetWorthChartInstance = null;
function destroyCharts() {
if (categoryChartInstance) { categoryChartInstance.destroy(); categoryChartInstance = null; }
if (trendChartInstance) { trendChartInstance.destroy(); trendChartInstance = null; }
if (allocationChartInstance) { allocationChartInstance.destroy(); allocationChartInstance = null; }
if (retire48ChartInstance) { retire48ChartInstance.destroy(); retire48ChartInstance = null; }
if (realNetWorthChartInstance) { realNetWorthChartInstance.destroy(); realNetWorthChartInstance = null; }
}
// =========================================================================
// === Module 1 & 2 Core Engine: Macau Payroll, Holidays, 3-Stage Expenses ===
// === & 48-Year-Old SCHG -> QQQI Monthly Compounding Retirement Blueprint ===
// =========================================================================
const DEFAULT_MACAU_PAYROLL_CFG = {
  baseSalary2026: 11700,
  annualRaiseMop: 500,
  raiseStartMonth: 4,
  fssFixedMop: 30,
  cpfEmpRate: 0.05,
  cpfErRate: 0.05,
  expFamilyPre: 2000,
  expFamilyPost: 3000,
  expFoodPost: 600,
  expTelecom: 176,
  expCardDebt: 700,
  expCousinDebt: 2000,
  expPhoneInst: 2000,
  cnyBonusEnabled: true,
  cnyBonusMonths: 1,
  cnyBonusOverrideMop: 0,
  cashShareEnabled: true,
  cashShareMop: 10000,
  disabilityEnabled: true,
  disabilityMop: 10000,
  debtClearBaselineMop: 33496.60,
  postedLog: {},
  dismissedLog: {}
};
const DEFAULT_RETIRE48_CFG = {
  mode: 'disciplined',
  flexBufferMop: 784,
  extraInvestRatio: 0.8,
  startYm: '2027-06',
  endYm: '2044-12',
  birthYear: 1996,
  schgCagr: 10,
  cpfAnnualRate: 3.5,
  qqqiWeightPct: 60,
  qqqiGrossYieldPct: 14,
  usWithholding30: true,
  schgSell4Pct: false,
  realPurchasingPower: false
};
function getFinanceRules() {
  const legacy = (state && state.macauPayrollCfg && typeof state.macauPayrollCfg === 'object') ? state.macauPayrollCfg : {};
  const cur = (state && state.financeRules && typeof state.financeRules === 'object') ? state.financeRules : legacy;
  const merged = Object.assign({}, DEFAULT_MACAU_PAYROLL_CFG, cur);
  merged.postedLog = Object.assign({}, cur.postedLog || legacy.postedLog || {});
  merged.dismissedLog = Object.assign({}, cur.dismissedLog || legacy.dismissedLog || {});
  if (state) {
    state.financeRules = merged;
    state.macauPayrollCfg = merged;
  }
  return merged;
}
function getMacauPayrollCfg() {
  return getFinanceRules();
}
window.getFinanceRules = getFinanceRules;
function getRetire48Cfg() {
  const cur = (state && state.retire48Blueprint && typeof state.retire48Blueprint === 'object') ? state.retire48Blueprint : {};
  const merged = Object.assign({}, DEFAULT_RETIRE48_CFG, cur);
  if (state) state.retire48Blueprint = merged;
  return merged;
}

const MACAU_OFFICIAL_HOLIDAYS = {
  2026: [
    ['01-01', '元旦'], ['02-17', '農曆正月初一'], ['02-18', '農曆正月初二'], ['02-19', '農曆正月初三'],
    ['04-05', '清明節'], ['05-01', '勞動節'], ['09-26', '中秋節翌日'], ['10-01', '國慶日'],
    ['10-18', '重陽節'], ['12-20', '澳門回歸紀念日']
  ],
  2027: [
    ['01-01', '元旦'], ['02-06', '農曆正月初一'], ['02-07', '農曆正月初二'], ['02-08', '農曆正月初三'],
    ['04-05', '清明節'], ['05-01', '勞動節'], ['09-16', '中秋節翌日'], ['10-01', '國慶日'],
    ['10-08', '重陽節'], ['12-20', '澳門回歸紀念日']
  ],
  2028: [
    ['01-01', '元旦'], ['01-26', '農曆正月初一'], ['01-27', '農曆正月初二'], ['01-28', '農曆正月初三'],
    ['04-04', '清明節'], ['05-01', '勞動節'], ['10-01', '國慶日'], ['10-04', '中秋節翌日'],
    ['10-26', '重陽節'], ['12-20', '澳門回歸紀念日']
  ]
};
const __macauHolidayYearCache = {};
let __macauChineseFmt = null;
function getMacauLunarMonthDay(year, month, day) {
  try {
    if (!__macauChineseFmt) {
      __macauChineseFmt = new Intl.DateTimeFormat('en-u-ca-chinese', {
        timeZone: 'Asia/Macau',
        month: 'numeric',
        day: 'numeric'
      });
    }
    const dUtc = new Date(Date.UTC(year, month - 1, day, 4, 0, 0)); // 12:00 Asia/Macau
    const parts = __macauChineseFmt.formatToParts(dUtc);
    const mPart = parts.find(p => p.type === 'month');
    const dPart = parts.find(p => p.type === 'day');
    return {
      month: mPart ? String(mPart.value).trim() : '',
      day: dPart ? String(dPart.value).trim() : ''
    };
  } catch (_) {
    return { month: '', day: '' };
  }
}
function getMacauMandatoryHolidays(year) {
  const yr = parseInt(year, 10);
  if (!Number.isFinite(yr) || yr < 2000 || yr > 2150) return [];
  if (__macauHolidayYearCache[yr]) return __macauHolidayYearCache[yr];
  if (MACAU_OFFICIAL_HOLIDAYS[yr]) {
    const official = MACAU_OFFICIAL_HOLIDAYS[yr].map(([md, name]) => ({
      date: `${yr}-${md}`,
      name
    }));
    __macauHolidayYearCache[yr] = official;
    return official;
  }
  const items = [
    { date: `${yr}-01-01`, name: '元旦' },
    { date: `${yr}-05-01`, name: '勞動節' },
    { date: `${yr}-10-01`, name: '國慶日' },
    { date: `${yr}-12-20`, name: '澳門回歸紀念日' }
  ];
  const yy = yr % 100;
  const qmDay = Math.floor(yy * 0.2422 + 4.81) - Math.floor(yy / 4);
  items.push({ date: `${yr}-04-${String(qmDay).padStart(2, '0')}`, name: '清明節' });

  const pad2 = n => String(n).padStart(2, '0');
  const addDaysIso = (baseYr, baseMo, baseDa, delta) => {
    const dt = new Date(Date.UTC(baseYr, baseMo - 1, baseDa + delta, 4, 0, 0));
    return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
  };

  // Scan Jan 18 - Feb 24 for Chinese New Year Day 1 (lunar month '1', day '1')
  let cnyFound = null;
  for (let m = 1; m <= 2 && !cnyFound; m++) {
    const startD = m === 1 ? 18 : 1;
    const endD = m === 1 ? 31 : 24;
    for (let d = startD; d <= endD; d++) {
      const ld = getMacauLunarMonthDay(yr, m, d);
      if (ld.month === '1' && ld.day === '1') {
        cnyFound = { m, d };
        break;
      }
    }
  }
  if (cnyFound) {
    items.push({ date: addDaysIso(yr, cnyFound.m, cnyFound.d, 0), name: '農曆正月初一' });
    items.push({ date: addDaysIso(yr, cnyFound.m, cnyFound.d, 1), name: '農曆正月初二' });
    items.push({ date: addDaysIso(yr, cnyFound.m, cnyFound.d, 2), name: '農曆正月初三' });
  }

  // Scan Sep 1 - Nov 15 for Mid-Autumn Next Day (lunar 8/16) & Chung Yeung (lunar 9/9)
  let foundMid = false, foundCy = false;
  for (let m = 9; m <= 11 && (!foundMid || !foundCy); m++) {
    const dim = new Date(yr, m, 0).getDate();
    const maxD = m === 11 ? 15 : dim;
    for (let d = 1; d <= maxD; d++) {
      const ld = getMacauLunarMonthDay(yr, m, d);
      if (!foundMid && ld.month === '8' && ld.day === '16') {
        items.push({ date: `${yr}-${pad2(m)}-${pad2(d)}`, name: '中秋節翌日' });
        foundMid = true;
      }
      if (!foundCy && ld.month === '9' && ld.day === '9') {
        items.push({ date: `${yr}-${pad2(m)}-${pad2(d)}`, name: '重陽節' });
        foundCy = true;
      }
    }
  }

  items.sort((a, b) => a.date.localeCompare(b.date));
  __macauHolidayYearCache[yr] = items;
  return items;
}
function getMacauCnyDay1(year) {
  const hols = getMacauMandatoryHolidays(year);
  const cny = hols.find(h => h.name === '農曆正月初一');
  return cny ? cny.date : `${year}-02-01`;
}
function shiftIsoDateDays(iso, deltaDays) {
  const [y, m, d] = String(iso || '').split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays, 4, 0, 0));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}
function getMacauBaseSalary(year, month) {
  const cfg = getMacauPayrollCfg();
  const base2026 = Math.max(0, Number(cfg.baseSalary2026) || 11700);
  const raiseAmt = Math.max(0, Number(cfg.annualRaiseMop) || 0);
  const raiseMo = Math.min(12, Math.max(1, parseInt(cfg.raiseStartMonth, 10) || 4));
  // 2026 stays at 2026 base; every April starting 2027 adds +annualRaiseMop
  const raises = Math.max(0, (year - 2027) + (month >= raiseMo ? 1 : 0));
  return Math.round(base2026 + raises * raiseAmt);
}
function getMacauPayday(year, month) {
  const lastDay = new Date(year, month, 0);
  const dow = lastDay.getDay();
  if (dow === 6) lastDay.setDate(lastDay.getDate() - 1);
  else if (dow === 0) lastDay.setDate(lastDay.getDate() - 2);
  return `${lastDay.getFullYear()}-${String(lastDay.getMonth() + 1).padStart(2, '0')}-${String(lastDay.getDate()).padStart(2, '0')}`;
}
function getMacauMonthlyPayroll(ym) {
  const cfg = getMacauPayrollCfg();
  const [year, month] = String(ym || getActiveMonthKey()).split('-').map(Number);
  const baseSalary = getMacauBaseSalary(year, month);
  const holidays = getMacauMandatoryHolidays(year).filter(h => h.date.startsWith(`${year}-${String(month).padStart(2, '0')}`));
  const holidayCount = holidays.length;
  const triplePayExtra = Math.round((baseSalary / 30) * 2 * holidayCount);
  const fssDeduction = Math.max(0, Number(cfg.fssFixedMop ?? 30));
  const cpfEmpRate = Math.max(0, Number(cfg.cpfEmpRate ?? 0.05));
  const cpfErRate = Math.max(0, Number(cfg.cpfErRate ?? 0.05));
  const cpfEmpDeduction = Math.round(baseSalary * cpfEmpRate);
  const cpfErContrib = Math.round(baseSalary * cpfErRate);
  const totalDeduction = fssDeduction + cpfEmpDeduction;
  const baseNetSalary = Math.max(0, baseSalary - totalDeduction);
  const netSalary = Math.max(0, baseSalary + triplePayExtra - totalDeduction);
  const payday = getMacauPayday(year, month);
  return {
    ym: `${year}-${String(month).padStart(2, '0')}`,
    year, month,
    baseSalary,
    holidays,
    holidayCount,
    triplePayExtra,
    fssDeduction,
    cpfEmpDeduction,
    cpfErContrib,
    totalDeduction,
    baseNetSalary,
    netSalary,
    payday
  };
}
function getMonthlyExpenses(ym) {
  const cfg = getMacauPayrollCfg();
  const key = String(ym || getActiveMonthKey()).slice(0, 7);
  if (key < '2027-01') {
    return { stage: 0, stageLabel: '2027-01 起自動啟用 3 階段固定支出', total: 0, items: [] };
  }
  const famPre = Math.max(0, Number(cfg.expFamilyPre ?? 2000));
  const famPost = Math.max(0, Number(cfg.expFamilyPost ?? 3000));
  const foodPost = Math.max(0, Number(cfg.expFoodPost ?? 600));
  const telecom = Math.max(0, Number(cfg.expTelecom ?? 176));
  const cardDebt = Math.max(0, Number(cfg.expCardDebt ?? 700));
  const cousinDebt = Math.max(0, Number(cfg.expCousinDebt ?? 2000));
  const phoneInst = Math.max(0, Number(cfg.expPhoneInst ?? 2000));
  if (key >= '2027-01' && key <= '2027-03') {
    const items = [
      { name: '家用', category: '居住帳單', amount: famPre },
      { name: '通訊費', category: '居住帳單', amount: telecom },
      { name: '卡債分期', category: '居住帳單', amount: cardDebt },
      { name: '表哥欠款', category: '居住帳單', amount: cousinDebt },
      { name: '手機分期', category: '日常購物', amount: phoneInst }
    ].filter(x => x.amount > 0);
    return { stage: 1, stageLabel: '階段 1（2027-01～03 · 含手機分期）', total: items.reduce((s, x) => s + x.amount, 0), items };
  }
  if (key >= '2027-04' && key <= '2027-05') {
    const items = [
      { name: '家用', category: '居住帳單', amount: famPre },
      { name: '通訊費', category: '居住帳單', amount: telecom },
      { name: '卡債分期', category: '居住帳單', amount: cardDebt },
      { name: '表哥欠款', category: '居住帳單', amount: cousinDebt }
    ].filter(x => x.amount > 0);
    return { stage: 2, stageLabel: '階段 2（2027-04～05 · 手機已結清）', total: items.reduce((s, x) => s + x.amount, 0), items };
  }
  const items = [
    { name: '家用', category: '居住帳單', amount: famPost },
    { name: '伙食', category: '餐飲美食', amount: foodPost },
    { name: '通訊月費', category: '居住帳單', amount: telecom }
  ].filter(x => x.amount > 0);
  return { stage: 3, stageLabel: '階段 3（2027-06 起 · 分期全清零）', total: items.reduce((s, x) => s + x.amount, 0), items };
}
function getMacauExtraIncomesForYear(year) {
  const cfg = getMacauPayrollCfg();
  const yr = parseInt(year, 10);
  const cnyDay1 = getMacauCnyDay1(yr);
  const cnyDate = shiftIsoDateDays(cnyDay1, -7);
  const cnyMonth = parseInt(cnyDate.slice(5, 7), 10) || 2;
  const cnyBase = getMacauBaseSalary(yr, cnyMonth);
  const cnyAmt = Number(cfg.cnyBonusOverrideMop) > 0
    ? Math.round(Number(cfg.cnyBonusOverrideMop))
    : Math.round(cnyBase * (Number(cfg.cnyBonusMonths) || 1));
  return [
    {
      id: 'cny',
      postKey: `cny_${yr}`,
      icon: '🧧',
      shortTag: '🧧花紅',
      title: '農曆新年前酌情花紅',
      category: '兼職獎金',
      date: cnyDate,
      defaultAmount: cnyAmt,
      enabled: cfg.cnyBonusEnabled !== false
    },
    {
      id: 'cashshare',
      postKey: `cashshare_${yr}`,
      icon: '🏛️',
      shortTag: '🏛️分享',
      title: '澳門 7 月現金分享',
      category: '其他收入',
      date: `${yr}-07-02`,
      defaultAmount: Math.max(0, Math.round(Number(cfg.cashShareMop ?? 10000))),
      enabled: cfg.cashShareEnabled !== false
    },
    {
      id: 'disability',
      postKey: `disability_${yr}`,
      icon: '🎗️',
      shortTag: '🎗️津貼',
      title: `10 月殘疾津貼（${Number(cfg.disabilityMop) >= 20000 ? '特別' : '普通'}）`,
      category: '其他收入',
      date: `${yr}-10-16`,
      defaultAmount: Math.max(0, Math.round(Number(cfg.disabilityMop ?? 10000))),
      enabled: cfg.disabilityEnabled !== false
    }
  ];
}
function isRuleAlreadyPosted(postKey) {
  if (!postKey) return false;
  const cfg = getMacauPayrollCfg();
  const hasTx = (state.transactions || []).some(tx => tx.rulePostKey === postKey);
  if (hasTx) return true;
  if (cfg.postedLog && cfg.postedLog[postKey]) {
    // If the user deleted the posted tx manually, clear stale log so prompt can reappear
    const txId = cfg.postedLog[postKey];
    if ((state.transactions || []).some(tx => tx.id === txId)) return true;
    delete cfg.postedLog[postKey];
  }
  return false;
}
function isRulePromptDismissed(postKey) {
  if (!postKey) return false;
  const cfg = getMacauPayrollCfg();
  return !!(cfg.dismissedLog && cfg.dismissedLog[postKey]);
}
function ensureMonthlySnapshot(refDateIso) {
  if (!state) return null;
  if (!Array.isArray(state.monthlySnapshots)) state.monthlySnapshots = [];
  const todayIso = refDateIso || getLocalIsoDate();
  const curYm = todayIso.slice(0, 7);
  const existing = state.monthlySnapshots.find(s => s && s.ym === curYm);
  if (existing) return existing;
  const { cashTotal, overdraftDebt, portfolioTotal, totalAssets, totalLiabilities, netWorth } = getTotals();
  const cpfInfo = getMacauCpfData();
  const snap = {
    ym: curYm,
    date: todayIso,
    currency: state.baseCurrency || 'MOP',
    cashTotal,
    overdraftDebt,
    portfolioTotal,
    totalAssets,
    totalLiabilities,
    netWorth,
    cpfMop: Number(cpfInfo.totalMop) || 0,
    createdAt: Date.now()
  };
  state.monthlySnapshots.push(snap);
  state.monthlySnapshots.sort((a, b) => String(a.ym || '').localeCompare(String(b.ym || '')));
  saveStateToStorage();
  return snap;
}
window.ensureMonthlySnapshot = ensureMonthlySnapshot;
window.getMonthlySnapshots = () => Array.isArray(state?.monthlySnapshots) ? state.monthlySnapshots : [];
function getSafeToSpendStats(refDateIso) {
  const base = state.baseCurrency || 'MOP';
  const todayIso = refDateIso || getLocalIsoDate();
  const curYm = todayIso.slice(0, 7);
  const { cashTotal, overdraftDebt } = getTotals();
  const pr = getMacauMonthlyPayroll(curYm);
  const exp = getMonthlyExpenses(curYm);
  const salaryPosted = isRuleAlreadyPosted(`salary_${curYm}`);
  const expPosted = isRuleAlreadyPosted(`exp_${curYm}`);
  const pendingSalaryBase = salaryPosted ? 0 : convertCurrency(pr.netSalary, 'MOP', base);
  const pendingExpBase = (exp.total > 0 && !expPosted) ? convertCurrency(exp.total, 'MOP', base) : 0;
  const safeToSpend = Number((cashTotal + pendingSalaryBase - pendingExpBase - overdraftDebt).toFixed(2));
  return {
    ym: curYm,
    posCashBase: cashTotal,
    pendingSalaryBase: Number(pendingSalaryBase.toFixed(2)),
    pendingExpBase: Number(pendingExpBase.toFixed(2)),
    overdraftBase: overdraftDebt,
    safeToSpend
  };
}
window.getSafeToSpendStats = getSafeToSpendStats;
function getPreferredMopAccount() {
  const accs = Array.isArray(state && state.accounts) ? state.accounts : [];
  return accs.find(a => a.currency === 'MOP' && /出糧|出粮|中銀|中银|現金|现金/i.test(`${a.name || ''} ${a.bank || ''}`))
    || accs.find(a => a.currency === 'MOP')
    || accs[0]
    || null;
}
function getPendingRulePrompts(refDateIso) {
  const todayIso = refDateIso || getLocalIsoDate();
  const curYm = todayIso.slice(0, 7);
  const curYr = parseInt(todayIso.slice(0, 4), 10);
  const prompts = [];
  const payroll = getMacauMonthlyPayroll(curYm);
  const salaryKey = `salary_${curYm}`;
  if (todayIso >= payroll.payday && !isRuleAlreadyPosted(salaryKey) && !isRulePromptDismissed(salaryKey)) {
    prompts.push({
      kind: 'salary',
      postKey: salaryKey,
      ym: curYm,
      date: payroll.payday,
      icon: '💰',
      title: `${curYm} 月薪已發薪`,
      subtitle: `底薪 ${formatMoney(payroll.baseSalary, 'MOP')}${payroll.triplePayExtra > 0 ? ` + 3工 ${formatMoney(payroll.triplePayExtra, 'MOP')}` : ''} − 扣款 ${formatMoney(payroll.totalDeduction, 'MOP')}`,
      amount: payroll.netSalary,
      btnLabel: '一鍵入帳實領淨額'
    });
  }
  // Annual extra income confirmation cards: default to items on/after 2027-01-01 only
  const extraYears = [curYr];
  if (curYm.endsWith('-12')) extraYears.push(curYr + 1);
  extraYears.forEach(yr => {
    getMacauExtraIncomesForYear(yr).forEach(ex => {
      if (!ex.enabled || ex.defaultAmount <= 0) return;
      if (ex.date < '2027-01-01') return;
      if (ex.date <= todayIso && ex.date.startsWith(String(curYr)) && !isRuleAlreadyPosted(ex.postKey) && !isRulePromptDismissed(ex.postKey)) {
        prompts.push({
          kind: 'extra',
          extraId: ex.id,
          postKey: ex.postKey,
          date: ex.date,
          icon: ex.icon,
          title: `${yr} ${ex.title}`,
          subtitle: `預計發放日 ${ex.date} · 預設 ${formatMoney(ex.defaultAmount, 'MOP')}（可確認實收金額）`,
          category: ex.category,
          amount: ex.defaultAmount,
          btnLabel: '確認入帳'
        });
      }
    });
  });
  const expInfo = getMonthlyExpenses(curYm);
  const expKey = `exp_${curYm}`;
  if (expInfo.total > 0 && expInfo.items.length > 0 && !isRuleAlreadyPosted(expKey) && !isRulePromptDismissed(expKey)) {
    prompts.push({
      kind: 'expenses',
      postKey: expKey,
      ym: curYm,
      date: todayIso,
      icon: '📋',
      title: `${curYm} 固定與分期支出尚未記帳`,
      subtitle: `${expInfo.items.map(i => `${i.name} ${i.amount.toLocaleString()}`).join(' + ')}`,
      amount: expInfo.total,
      stageLabel: expInfo.stageLabel,
      btnLabel: '一鍵記帳本月固定支出'
    });
  }
  return prompts;
}
function getCurrentUsSchgHoldingsMop() {
  const holds = Array.isArray(state && state.holdings) ? state.holdings : [];
  let sumMop = 0;
  holds.forEach(h => {
    const sym = String(h.symbol || '').toUpperCase();
    const cls = String(h.assetClass || '');
    const curr = String(h.currency || 'USD').toUpperCase();
    if (sym === 'SCHG' || curr === 'USD' || /美股|US|ETF/i.test(cls)) {
      sumMop += convertCurrency(Number(h.value) || 0, curr, 'MOP');
    }
  });
  return Math.max(0, Math.round(sumMop));
}
function computeRetire48Blueprint() {
  const bp = getRetire48Cfg();
  const startYm = /^\d{4}-\d{2}$/.test(bp.startYm || '') ? bp.startYm : '2027-06';
  const endYm = /^\d{4}-\d{2}$/.test(bp.endYm || '') ? bp.endYm : '2044-12';
  const [sY, sM] = startYm.split('-').map(Number);
  const [eY, eM] = endYm.split('-').map(Number);
  const totalMonths = Math.max(1, (eY - sY) * 12 + (eM - sM) + 1);
  const birthYear = parseInt(bp.birthYear, 10) || 1996;
  const schgCagrRaw = Number(bp.schgCagr ?? 10);
  const schgCagr = Math.min(18, Math.max(0, Number.isFinite(schgCagrRaw) ? schgCagrRaw : 10));
  const monthlyRet = Math.pow(1 + schgCagr / 100, 1 / 12) - 1;
  const cpfAnnualRaw = Number(bp.cpfAnnualRate ?? 3.5);
  const cpfAnnualRate = Math.max(0, Number.isFinite(cpfAnnualRaw) ? cpfAnnualRaw : 3.5);
  const cpfMonthlyRet = Math.pow(1 + cpfAnnualRate / 100, 1 / 12) - 1;
  const flexRaw = Number(bp.flexBufferMop ?? 784);
  const flexBuffer = bp.mode === 'allin' ? 0 : Math.max(0, Number.isFinite(flexRaw) ? flexRaw : 784);
  const extraRaw = Number(bp.extraInvestRatio ?? 0.8);
  const extraRatio = bp.mode === 'allin' ? 1 : Math.min(1, Math.max(0, Number.isFinite(extraRaw) ? extraRaw : 0.8));

  const openingMop = getCurrentUsSchgHoldingsMop();
  const cpfInitMop = Math.max(0, Number(getMacauCpfData().totalMop) || 0);
  let investBal = openingMop;
  let principal = openingMop;
  let cpfBal = cpfInitMop;

  const qqqiWeightRaw = Number(bp.qqqiWeightPct ?? 60);
  const qqqiWeight = Math.min(100, Math.max(0, Number.isFinite(qqqiWeightRaw) ? qqqiWeightRaw : 60)) / 100;
  const schgWeight = 1 - qqqiWeight;
  const qqqiYieldRaw = Number(bp.qqqiGrossYieldPct ?? 14);
  const qqqiGrossYield = Math.max(0, Number.isFinite(qqqiYieldRaw) ? qqqiYieldRaw : 14) / 100;
  const effectiveQqqiYield = qqqiGrossYield * (bp.usWithholding30 !== false ? 0.70 : 1.0);
  const schgSell4 = !!bp.schgSell4Pct;

  const calcMonthlyIncomeAt = (assetsMop) => {
    const divM = (assetsMop * qqqiWeight * effectiveQqqiYield) / 12;
    const sellM = schgSell4 ? (assetsMop * schgWeight * 0.04) / 12 : 0;
    return Math.round(divM + sellM);
  };

  // Pre-build extra incomes per year across [sY..eY+1]
  const extraByYm = {};
  for (let yr = sY; yr <= eY + 1; yr++) {
    getMacauExtraIncomesForYear(yr).forEach(ex => {
      if (!ex.enabled || ex.defaultAmount <= 0) return;
      const ymKey = ex.date.slice(0, 7);
      extraByYm[ymKey] = (extraByYm[ymKey] || 0) + ex.defaultAmount;
    });
  }

  let firstMonthDca = 0;
  let totalExtraInvested = 0;
  const points = [];
  const realMode = !!bp.realPurchasingPower;
  const inflRate = 0.025;
  const nowRef = new Date();
  const nowMonthsIdx = nowRef.getFullYear() * 12 + nowRef.getMonth();
  const discountByYm = (val, ymStr) => {
    const safeVal = Number.isFinite(Number(val)) ? Number(val) : 0;
    if (!realMode) return Math.round(safeVal);
    const [yy, mm] = String(ymStr || startYm).split('-').map(Number);
    const safeY = Number.isFinite(yy) ? yy : sY;
    const safeM = Number.isFinite(mm) && mm >= 1 && mm <= 12 ? mm : 1;
    const elapsedYrs = Math.max(0, ((safeY * 12 + (safeM - 1)) - nowMonthsIdx) / 12);
    const disc = safeVal / Math.pow(1 + inflRate, elapsedYrs);
    return Number.isFinite(disc) ? Math.round(disc) : Math.round(safeVal);
  };
  const calcAgeHalf = (yr, mo) => Math.round(((yr - birthYear) + (mo - 12) / 12) * 2) / 2;
  const startAge = calcAgeHalf(sY, sM);
  points.push({
    label: '起跑',
    ageText: `起跑 ${startAge}歲 (${startYm})`,
    ym: startYm,
    principal: discountByYm(principal, startYm),
    totalAssets: discountByYm(investBal, startYm),
    cpfBalance: discountByYm(cpfBal, startYm),
    monthlyIncome: discountByYm(calcMonthlyIncomeAt(investBal), startYm)
  });

  for (let i = 0; i < totalMonths; i++) {
    const curDate = new Date(sY, (sM - 1) + i, 1);
    const y = curDate.getFullYear();
    const m = curDate.getMonth() + 1;
    const ym = `${y}-${String(m).padStart(2, '0')}`;
    const pr = getMacauMonthlyPayroll(ym);
    const exp = getMonthlyExpenses(ym);
    const regSurplus = Math.max(0, pr.baseNetSalary - exp.total);
    const monthlyDca = Math.max(0, regSurplus - flexBuffer);
    if (i === 0) firstMonthDca = monthlyDca;
    const irregularMop = pr.triplePayExtra + (extraByYm[ym] || 0);
    const irregularInvest = Math.round(irregularMop * extraRatio);
    totalExtraInvested += irregularInvest;
    const contrib = monthlyDca + irregularInvest;
    principal += contrib;
    investBal = investBal * (1 + monthlyRet) + contrib;
    cpfBal = cpfBal * (1 + cpfMonthlyRet) + pr.cpfEmpDeduction + pr.cpfErContrib;

    const isEnd = (i === totalMonths - 1);
    if (m === 12 || isEnd) {
      const ageExact = calcAgeHalf(y, m);
      const ageDisp = `${ageExact}歲`;
      points.push({
        label: ageDisp,
        ageText: `${ageDisp} (${ym})`,
        ym,
        principal: discountByYm(principal, ym),
        totalAssets: discountByYm(investBal, ym),
        cpfBalance: discountByYm(cpfBal, ym),
        monthlyIncome: discountByYm(calcMonthlyIncomeAt(investBal), ym)
      });
    }
  }

  const finalAssetsMop = discountByYm(investBal, endYm);
  const finalPrincipalMop = discountByYm(principal, endYm);
  const finalCpfMop = discountByYm(cpfBal, endYm);
  const finalNetWithCpfMop = finalAssetsMop + finalCpfMop;
  const compoundGainMop = Math.max(0, finalAssetsMop - finalPrincipalMop);
  const compoundSharePct = finalAssetsMop > 0 ? Math.round((compoundGainMop / finalAssetsMop) * 100) : 0;
  const monthlyIncomeMop = discountByYm(calcMonthlyIncomeAt(investBal), endYm);
  const qqqiMonthlyDivMop = discountByYm((investBal * qqqiWeight * effectiveQqqiYield) / 12, endYm);
  const schgMonthlySellMop = schgSell4 ? discountByYm((investBal * schgWeight * 0.04) / 12, endYm) : 0;

  const targetAge = calcAgeHalf(eY, eM);
  const targetAgeLabel = `${targetAge} 歲`;
  const achievePctRaw = finalAssetsMop > 0 ? (openingMop / finalAssetsMop) * 100 : 0;
  const achievePctText = achievePctRaw < 1 && achievePctRaw > 0 ? achievePctRaw.toFixed(2) : achievePctRaw.toFixed(1);
  const nextMillionMop = (Math.floor(openingMop / 1000000) + 1) * 1000000;
  const gapToNextMillionMop = Math.max(0, nextMillionMop - openingMop);

  // Countdown to 2027-06-01
  const nowD = new Date();
  const todayMid = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate());
  const startDt = new Date(sY, sM - 1, 1);
  const diffDaysToStart = Math.ceil((startDt.getTime() - todayMid.getTime()) / 86400000);
  const monthsToStart = Math.max(0, (sY - nowD.getFullYear()) * 12 + ((sM - 1) - nowD.getMonth()));
  const countdownText = diffDaysToStart > 0
    ? `距離 ${startYm} 清債起跑倒數 ${monthsToStart > 0 ? `${monthsToStart} 個月（${diffDaysToStart} 天）` : `${diffDaysToStart} 天`}`
    : `🚀 已進入 ${startYm} 全力複利累積期`;

  return {
    cfg: bp,
    startYm, endYm, totalMonths,
    targetAge, targetAgeLabel,
    openingMop,
    firstMonthDca,
    totalExtraInvested,
    finalAssetsMop,
    finalPrincipalMop,
    finalCpfMop,
    finalNetWithCpfMop,
    compoundGainMop,
    compoundSharePct,
    effectiveQqqiYieldPct: Number((effectiveQqqiYield * 100).toFixed(2)),
    monthlyIncomeMop,
    qqqiMonthlyDivMop,
    schgMonthlySellMop,
    achievePctRaw: Math.min(100, Math.max(0, achievePctRaw)),
    achievePctText,
    nextMillionMop,
    gapToNextMillionMop,
    countdownText,
    points
  };
}
window.getMacauMandatoryHolidays = getMacauMandatoryHolidays;
window.getMacauMonthlyPayroll = getMacauMonthlyPayroll;
window.getMonthlyExpenses = getMonthlyExpenses;
window.getMacauExtraIncomesForYear = getMacauExtraIncomesForYear;
window.getPendingRulePrompts = getPendingRulePrompts;
window.computeRetire48Blueprint = computeRetire48Blueprint;
function getActiveMonthKey() {
return (state && state.selectedMonth) || new Date().toISOString().slice(0, 7);
}
function shiftSelectedMonth(delta) {
const cur = getActiveMonthKey();
const [y, m] = cur.split('-').map(Number);
const d = new Date(y, (m - 1) + delta, 1);
state.selectedMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
ensureCuratedStocksLoaded();
renderApp();
}

let editingSubId = null;

function getEffectiveBillingDay(billingDay, year, monthZeroBased) {
const raw = parseInt(billingDay, 10);
const safeDay = Math.min(31, Math.max(1, Number.isFinite(raw) ? raw : 1));
const daysInTargetMonth = new Date(year, monthZeroBased + 1, 0).getDate();
return Math.min(safeDay, daysInTargetMonth);
}

function formatYmDayIso(year, monthZeroBased, day) {
return `${year}-${String(monthZeroBased + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getSubscriptionScheduleInfo(sb, refDate = new Date(), viewYm = getActiveMonthKey()) {
const rawParsed = parseInt(sb && sb.day, 10);
const rawDay = Math.min(31, Math.max(1, Number.isFinite(rawParsed) ? rawParsed : 1));
const curYear = refDate.getFullYear();
const curMonth = refDate.getMonth();
const todayDay = refDate.getDate();
const curMonthDays = new Date(curYear, curMonth + 1, 0).getDate();
const curMonthBillDay = getEffectiveBillingDay(rawDay, curYear, curMonth);

let nextYear = curYear;
let nextMonth = curMonth;
let nextBillDay = curMonthBillDay;
let diffDays = curMonthBillDay - todayDay;
if (diffDays < 0) {
nextMonth = curMonth + 1;
if (nextMonth > 11) {
nextMonth = 0;
nextYear += 1;
}
nextBillDay = getEffectiveBillingDay(rawDay, nextYear, nextMonth);
diffDays = (curMonthDays - todayDay) + nextBillDay;
}

const ymParts = String(viewYm || '').split('-');
const viewYearParsed = parseInt(ymParts[0], 10);
const viewMonthParsed = parseInt(ymParts[1], 10);
const viewYear = Number.isFinite(viewYearParsed) ? viewYearParsed : curYear;
const viewMonth = (Number.isFinite(viewMonthParsed) && viewMonthParsed >= 1 && viewMonthParsed <= 12) ? (viewMonthParsed - 1) : curMonth;
const viewMonthBillDay = getEffectiveBillingDay(rawDay, viewYear, viewMonth);
const isViewedCurrentMonth = viewYear === curYear && viewMonth === curMonth;

return {
rawDay,
curMonthBillDay,
viewMonthBillDay,
isViewedCurrentMonth,
isMonthEndClamped: viewMonthBillDay < rawDay,
diffDays,
nextYear,
nextMonth,
nextBillDay,
curMonthDueIso: formatYmDayIso(curYear, curMonth, curMonthBillDay),
viewMonthDueIso: formatYmDayIso(viewYear, viewMonth, viewMonthBillDay),
nextDateIso: formatYmDayIso(nextYear, nextMonth, nextBillDay)
};
}

function isSubscriptionPaidForMonth(sb, ym) {
if (!sb || !ym) return false;
return (state.transactions || []).some(tx =>
tx.type === 'expense' &&
(tx.date || '').startsWith(ym) &&
(tx.subId === sb.id || (tx.note || '').includes(sb.name) || (tx.methodLabel === '固定帳單' && tx.note === sb.name))
);
}

function logSubscriptionTransaction(sb, dateStr = getLocalIsoDate(), { isAuto = false } = {}) {
if (!sb) return null;
const acc = (state.accounts || []).find(a => a.currency === sb.currency) || (state.accounts || [])[0];
if (acc) {
const debit = convertCurrency(sb.amount, sb.currency, acc.currency);
acc.balance = Math.round((Number(acc.balance || 0) - debit) * 100) / 100;
}
const tx = {
id: 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
type: 'expense',
amount: Number(sb.amount),
currency: sb.currency || 'MOP',
category: sb.category || '居住帳單',
date: dateStr,
note: sb.name,
methodLabel: isAuto ? '固定帳單（自動）' : '固定帳單',
subId: sb.id,
...(acc ? { accountId: acc.id } : {})
};
state.transactions = state.transactions || [];
state.transactions.unshift(tx);
return tx;
}

function processDueAutoSubscriptions(refDate = new Date()) {
const subs = Array.isArray(state && state.subscriptions) ? state.subscriptions : [];
if (!subs.length) return [];
const year = refDate.getFullYear();
const month = refDate.getMonth();
const curYm = `${year}-${String(month + 1).padStart(2, '0')}`;
const todayDay = refDate.getDate();
const posted = [];
subs.forEach(sb => {
if (!sb || !sb.autoPost) return;
if (sb.autoPostStartYm && curYm < sb.autoPostStartYm) return;
const effectiveBillDay = getEffectiveBillingDay(sb.day, year, month);
if (todayDay >= effectiveBillDay && !isSubscriptionPaidForMonth(sb, curYm)) {
const dueIso = formatYmDayIso(year, month, effectiveBillDay);
const tx = logSubscriptionTransaction(sb, dueIso, { isAuto: true });
if (tx) posted.push(sb);
}
});
if (posted.length > 0 && typeof saveStateToStorage === 'function') {
saveStateToStorage();
}
return posted;
}

function updateSubDayHint() {
const dayEl = document.getElementById('subDayInput');
const hintEl = document.getElementById('subDayHint');
if (!dayEl || !hintEl) return;
const parsed = parseInt(dayEl.value, 10);
const now = new Date();
const ym = typeof getActiveMonthKey === 'function' ? getActiveMonthKey() : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
const parts = String(ym).split('-');
const y = parseInt(parts[0], 10) || now.getFullYear();
const mIdx = (parseInt(parts[1], 10) || (now.getMonth() + 1)) - 1;
if (!Number.isFinite(parsed) || parsed < 1) {
hintEl.textContent = '請輸入 1–31 日；設 29–31 日遇小月或 2 月會自動順應當月最後一天。';
return;
}
const safeDay = Math.min(31, Math.max(1, parsed));
const effDay = getEffectiveBillingDay(safeDay, y, mIdx);
const febSample = getEffectiveBillingDay(safeDay, y, 1);
if (safeDay >= 29) {
const febNormal = getEffectiveBillingDay(safeDay, 2026, 1);
const febLeap = getEffectiveBillingDay(safeDay, 2024, 1);
hintEl.textContent = mIdx === 1
  ? `月底自動順應當月天數：本年 2 月對齊 ${effDay} 日（平年 ${febNormal} 日／閏年 ${febLeap} 日）。`
  : `月底自動順應當月天數：${mIdx + 1} 月為 ${effDay} 日、2 月自動對齊 ${febSample} 日。`;
} else {
hintEl.textContent = `每月固定 ${safeDay} 日扣款（支援 1–31 日，或點「月底 (31日)」）。`;
}
}

window.openSubModal = function (subId = null) {
const modal = document.getElementById('addSubModal');
const titleEl = document.getElementById('subModalTitle');
const formEl = document.getElementById('addSubForm');
const nameEl = document.getElementById('subNameInput');
const amtEl = document.getElementById('subAmtInput');
const currEl = document.getElementById('subCurrSelect');
const dayEl = document.getElementById('subDayInput');
const autoEl = document.getElementById('subAutoPostToggle');
const delBtn = document.getElementById('deleteSubBtn');
const submitBtn = document.getElementById('subSubmitBtn');
if (!modal || !nameEl || !amtEl || !currEl || !dayEl) return;

const sb = subId ? (state.subscriptions || []).find(x => x.id === subId) : null;
editingSubId = sb ? sb.id : null;
if (sb) {
if (titleEl) titleEl.textContent = '編輯訂閱 / 固定帳單';
if (submitBtn) submitBtn.textContent = '儲存變更';
nameEl.value = sb.name || '';
amtEl.value = sb.amount != null ? sb.amount : '';
currEl.value = sb.currency || 'MOP';
dayEl.value = Math.min(31, Math.max(1, parseInt(sb.day, 10) || 15));
if (autoEl) autoEl.checked = !!sb.autoPost;
if (delBtn) delBtn.classList.remove('hidden');
} else {
if (titleEl) titleEl.textContent = '新增訂閱 / 固定帳單';
if (submitBtn) submitBtn.textContent = '儲存固定帳單';
if (formEl) formEl.reset();
currEl.value = state.baseCurrency && ['MOP', 'HKD', 'USD', 'CNY'].includes(state.baseCurrency) ? state.baseCurrency : 'MOP';
dayEl.value = 15;
if (autoEl) autoEl.checked = false;
if (delBtn) delBtn.classList.add('hidden');
}
updateSubDayHint();
modal.classList.remove('hidden');
};
function getMacauCpfData() {
const c = state.macauCpf || { govSub: 0, contribSub: 0, preservedSub: 0, monthlyContrib: 0, currentAge: 30, includeInNetWorth: false };
const govSub = Math.max(0, Number(c.govSub) || 0);
const contribSub = Math.max(0, Number(c.contribSub) || 0);
const preservedSub = Math.max(0, Number(c.preservedSub) || 0);
const monthlyContrib = Math.max(0, Number(c.monthlyContrib) || 0);
const currentAge = Math.min(65, Math.max(18, Number(c.currentAge) || 30));
const includeInNetWorth = !!c.includeInNetWorth;
const totalMop = govSub + contribSub + preservedSub;
const years = Math.max(0, 65 - currentAge);
const rate = 0.032725;
let projected65Mop = totalMop;
if (years > 0) {
const growthFactor = Math.pow(1 + rate, years);
projected65Mop = Math.round(totalMop * growthFactor + (monthlyContrib * 12) * ((growthFactor - 1) / rate));
}
return { govSub, contribSub, preservedSub, monthlyContrib, currentAge, includeInNetWorth, totalMop, years, projected65Mop, ratePct: 3.2725 };
}
function getQuickPresets() {
const def = [
{ label: '咖啡', emoji: '☕', amt: 38, cat: '餐飲美食', note: '咖啡小確幸' },
{ label: '午餐', emoji: '🍜', amt: 55, cat: '餐飲美食', note: '茶餐廳午餐' },
{ label: '巴士', emoji: '🚌', amt: 6, cat: '交通通勤', note: '澳門巴士' },
{ label: '超市', emoji: '🛒', amt: 120, cat: '日常購物', note: '超市補貨' }
];
return (Array.isArray(state.customQuickPresets) && state.customQuickPresets.length === 4) ? state.customQuickPresets : def;
}
function getTotals() {
const base = (state && state.baseCurrency) || 'MOP';
let cashTotal = 0;
let overdraftDebt = 0;
(Array.isArray(state?.accounts) ? state.accounts : []).forEach(acc => {
  if (!acc) return;
  const val = convertCurrency(acc.balance, acc.currency || base, base);
  if (val >= 0) cashTotal += val;
  else overdraftDebt += Math.abs(val);
});
cashTotal = Number(cashTotal.toFixed(2));
overdraftDebt = Number(overdraftDebt.toFixed(2));
const holds = Array.isArray(state?.holdings) ? state.holdings : [];
const portfolioTotal = holds.reduce((sum, h) => sum + (h ? convertCurrency(h.value, h.currency || base, base) : 0), 0);
const portfolioCost = holds.reduce((sum, h) => sum + (h ? convertCurrency(h.cost, h.currency || base, base) : 0), 0);
const cpfInfo = getMacauCpfData();
const cpfTotal = cpfInfo.includeInNetWorth ? convertCurrency(cpfInfo.totalMop, 'MOP', base) : 0;
const totalAssets = Number(Math.max(0, cashTotal + portfolioTotal + cpfTotal).toFixed(2));
const cardDebtTotal = (Array.isArray(state?.creditCards) ? state.creditCards : []).reduce((sum, cc) => sum + (cc ? Math.max(0, convertCurrency(cc.used, cc.currency || base, base)) : 0), 0);
const customDebtTotal = (Array.isArray(state?.liabilities) ? state.liabilities : []).reduce((sum, lb) => sum + (lb ? Math.max(0, convertCurrency(lb.amount, lb.currency || base, base)) : 0), 0);
const totalLiabilities = Number(Math.max(0, cardDebtTotal + customDebtTotal + overdraftDebt).toFixed(2));
const netWorth = Number((totalAssets - totalLiabilities).toFixed(2));
const portfolioPnL = portfolioTotal - portfolioCost;
const txList = Array.isArray(state?.transactions) ? state.transactions : [];
const currentMonthTx = txList.filter(t => t && (t.date || '').startsWith(getActiveMonthKey()));
const monthExpense = currentMonthTx
.filter(t => t.type === 'expense')
.reduce((sum, t) => sum + convertTxAmount(t, base), 0);
const monthIncome = currentMonthTx
.filter(t => t.type === 'income')
.reduce((sum, t) => sum + convertTxAmount(t, base), 0);
const budgetLimit = convertCurrency(Number(state?.monthlyBudgetMOP) || 0, 'MOP', base);
return { cashTotal, overdraftDebt, portfolioTotal, portfolioCost, portfolioPnL, totalAssets, totalLiabilities, netWorth, monthExpense, monthIncome, budgetLimit };
}
function getBespokeCatIcon(cat, type) {
const name = String(cat || '');
const wrap = (bg, cls, svg) => `<div class="bm-cat-icon-box w-10 h-10 rounded-[14px] border ${bg} ${cls} flex items-center justify-center shrink-0 shadow-[0_6px_14px_-8px_rgba(157,78,128,0.28)]">${svg}</div>`;
if (/校準|調整/.test(name)) {
return wrap('bg-gradient-to-br from-cyan-50/95 via-white to-indigo-50/90 border-cyan-100/90', 'text-cyan-600',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-2.5 5a3 3 0 0 0 5 0L5 7Z"/><path d="M19 7l-2.5 5a3 3 0 0 0 5 0L19 7Z"/><path d="M8 21h8"/></svg>');
}
if (type === 'transfer' || /轉帳/.test(name)) {
return wrap('bg-gradient-to-br from-indigo-50/95 via-white to-purple-50/90 border-indigo-100/90', 'text-indigo-500',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3l4 4-4 4"/><path d="M3 7h18"/><path d="M7 21l-4-4 4-4"/><path d="M21 17H3"/></svg>');
}
if (/餐飲|咖啡|美食|午|晚|早|茶|麵|飯/.test(name)) {
return wrap('bg-gradient-to-br from-pink-50/95 via-white to-rose-50/90 border-pink-100/90', 'text-pink-500',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" fill="currentColor" fill-opacity="0.16"/><line x1="6" y1="2.5" x2="6" y2="4.5"/><line x1="10" y1="2.5" x2="10" y2="4.5"/><line x1="14" y1="2.5" x2="14" y2="4.5"/></svg>');
}
if (/購物|日常|血拼|超市/.test(name)) {
return wrap('bg-gradient-to-br from-purple-50/95 via-white to-fuchsia-50/90 border-purple-100/90', 'text-purple-500',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" fill="currentColor" fill-opacity="0.14"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>');
}
if (/交通|通勤|出行|巴士/.test(name)) {
return wrap('bg-gradient-to-br from-sky-50/95 via-white to-indigo-50/90 border-sky-100/90', 'text-sky-500',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="3" fill="currentColor" fill-opacity="0.14"/><path d="M4 11h16"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/><path d="M7 17v3"/><path d="M17 17v3"/></svg>');
}
if (/居住|帳單|房租|水電/.test(name)) {
return wrap('bg-gradient-to-br from-amber-50/95 via-white to-orange-50/90 border-amber-100/90', 'text-amber-500',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" fill="currentColor" fill-opacity="0.14"/><path d="M9 21v-6h6v6"/></svg>');
}
if (/娛樂|休閒|旅遊/.test(name)) {
return wrap('bg-gradient-to-br from-violet-50/95 via-white to-pink-50/90 border-violet-100/90', 'text-violet-500',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor" fill-opacity="0.16"/></svg>');
}
if (/股息|投資/.test(name)) {
return wrap('bg-gradient-to-br from-emerald-50/95 via-white to-teal-50/90 border-emerald-100/90', 'text-emerald-500',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>');
}
if (/薪資|獎金|收入|雙糧|現金分享/.test(name) || type === 'income') {
return wrap('bg-gradient-to-br from-emerald-50/95 via-white to-amber-50/90 border-emerald-100/90', 'text-emerald-600',
  '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.14"/><path d="M14.5 9.5c0-1.1-1.1-2-2.5-2s-2.5.9-2.5 2 1.1 2 2.5 2 2.5.9 2.5 2-1.1 2-2.5 2-2.5-.9-2.5-2"/><path d="M12 6v1.5M12 16.5V18"/></svg>');
}
const fallbackBg = type === 'income' ? 'bg-gradient-to-br from-emerald-50 to-white border-emerald-100' : 'bg-gradient-to-br from-pink-50/95 to-white border-pink-100';
return `<div class="bm-cat-icon-box w-10 h-10 rounded-[14px] border ${fallbackBg} flex items-center justify-center shrink-0 text-base shadow-[0_6px_14px_-8px_rgba(157,78,128,0.28)]"><span>${getCategoryEmoji(cat, type)}</span></div>`;
}
function getCategoryEmoji(cat, type) {
if (type === 'transfer') return '🔄';
const all = [...(state.customExpenseCats || []), ...(state.customIncomeCats || [])];
const found = all.find(c => c.name === cat);
if (found && found.icon) return found.icon;
const map = {
'餐飲美食': '🍜', '交通出行': '🚕', '日常購物': '🛍️', '居住帳單': '🏠',
'娛樂休閒': '🎮', '薪資獎金': '💼', '投資股息': '📈', '其他收入': '✨', '帳戶轉帳': '🔄'
};
return map[cat] || (type === 'income' ? '💰' : '🧾');
}
let lastHeroNetWorthVal = null;
let lastHeroNetWorthBase = null;
let heroNetWorthRafId = null;
function animateHeroNetWorthDisplay(targetVal, baseCurr) {
const el = document.getElementById('heroNetWorthValue');
const isHidden = !!(state.privacyMode || (state.theme && state.theme.hideAmounts));
if (heroNetWorthRafId) {
cancelAnimationFrame(heroNetWorthRafId);
heroNetWorthRafId = null;
}
if (!el || isHidden || !Number.isFinite(targetVal)) {
lastHeroNetWorthVal = targetVal;
lastHeroNetWorthBase = baseCurr;
return;
}
const fromVal = lastHeroNetWorthVal;
const sameCurr = lastHeroNetWorthBase === baseCurr;
lastHeroNetWorthVal = targetVal;
lastHeroNetWorthBase = baseCurr;
if (fromVal === null || !sameCurr || Math.abs(targetVal - fromVal) < 0.005) {
el.innerHTML = formatMoneyRich(targetVal, baseCurr);
return;
}
const duration = 250;
const startTs = performance.now();
const step = (nowTs) => {
const progress = Math.min(1, (nowTs - startTs) / duration);
const eased = 1 - Math.pow(1 - progress, 3);
const curVal = fromVal + (targetVal - fromVal) * eased;
el.innerHTML = formatMoneyRich(curVal, baseCurr);
if (progress < 1) {
heroNetWorthRafId = requestAnimationFrame(step);
} else {
el.innerHTML = formatMoneyRich(targetVal, baseCurr);
heroNetWorthRafId = null;
}
};
el.innerHTML = formatMoneyRich(fromVal, baseCurr);
heroNetWorthRafId = requestAnimationFrame(step);
}
function renderOverview(container) {
const base = state.baseCurrency;
const { cashTotal, overdraftDebt, portfolioTotal, totalAssets, totalLiabilities, portfolioPnL, netWorth, monthExpense, monthIncome, budgetLimit } = getTotals();
const goalsSavedTotal = (state.goals || []).reduce((s, g) => s + convertCurrency(g.current, g.currency, base), 0);
const goalsTargetTotal = (state.goals || []).reduce((s, g) => s + convertCurrency(g.target || 0, g.currency, base), 0);
const goalsAvgPct = goalsTargetTotal > 0 ? Math.min(100, Math.round((goalsSavedTotal / goalsTargetTotal) * 100)) : 0;
const monthNet = monthIncome - monthExpense;
const savingsRate = monthIncome > 0 ? Math.max(0, Math.round((monthNet / monthIncome) * 100)) : 0;
const remainingBudget = budgetLimit - monthExpense;
const now = new Date();
const hour = now.getHours();
const baseGreet = hour < 12 ? '早安' : hour < 18 ? '午安' : '晚安';
const nickName = (state.theme && state.theme.nickname && state.theme.nickname.trim()) ? state.theme.nickname.trim() : '雄力';
const greeting = `${baseGreet}，${nickName}`;
const todayStr = getLocalIsoDate(now);
const todayTxs = (state.transactions || []).filter(tx => tx.date === todayStr);
const todayTxCount = todayTxs.length;
const todayExpense = todayTxs
.filter(tx => tx.type === 'expense')
.reduce((s, tx) => s + convertTxAmount(tx, base), 0);
const isPrivacy = !!((state.theme && state.theme.hideAmounts) || state.privacyMode);
const homeTodayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
const homeWeekLoggedDays = new Set();
const homeWeekExpDays = new Set();
let homeWeekExpTotal = 0;
(state.transactions || []).forEach(tx => {
  if (!tx.date) return;
  const tMs = new Date(tx.date + 'T00:00:00').getTime();
  if (isNaN(tMs)) return;
  const diffD = Math.floor((homeTodayMid - tMs) / 86400000);
  if (diffD >= 0 && diffD < 7) {
    homeWeekLoggedDays.add(tx.date);
    if (tx.type === 'expense') {
      homeWeekExpDays.add(tx.date);
      homeWeekExpTotal += convertTxAmount(tx, base);
    }
  }
});
const homeWeekZeroDays = Math.max(0, 7 - homeWeekExpDays.size);
const companionText = todayExpense > 0
  ? `本週已記 ${Math.max(1, homeWeekLoggedDays.size)} 天 · 共消費 ${formatMoney(homeWeekExpTotal, base)}`
  : `✨ 今日目前零消費 · 近 7 日守住 ${homeWeekZeroDays} 天`;

const homeTopHeaderHtml = `
<!-- Block 1: Buckme 7.0 Top Greeting Row with Dynamic Companion Pill -->
<div class="relative">
  <div class="home-top-header flex items-center justify-between gap-2 px-0.5 pt-0.5">
    <div class="flex items-center gap-2.5 min-w-0">
      <button type="button" id="heroMascotTapBtn" title="點擊查看布可醬今日語錄" class="mascot-aura tap-scale w-10 h-10 rounded-full ring-2 ${remainingBudget < 0 ? 'ring-amber-300/80' : (todayExpense === 0 ? 'ring-emerald-300/70' : 'ring-pink-300/75')} shadow-md flex items-center justify-center shrink-0 overflow-hidden cursor-pointer">
        ${state.theme?.avatarDataUrl ? `<img src="${state.theme.avatarDataUrl}" alt="頭像" class="w-full h-full object-cover" />` : (state.theme?.avatarEmoji ? `<span class="text-base">${state.theme.avatarEmoji}</span>` : `<img src="${getMascotAvatarUrl()}" alt="布可醬" class="w-full h-full object-cover" />`)}
      </button>
      <div class="min-w-0 flex flex-col items-start gap-0.5">
        <span class="text-[15px] font-black tracking-tight text-slate-900 truncate leading-tight">${greeting}</span>
        <button type="button" id="homeCompanionPillBtn" class="home-companion-pill tap-scale inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold leading-none max-w-full truncate transition">${companionText}</button>
      </div>
    </div>
    <div class="flex items-center gap-1.5 shrink-0">
      ${(() => {
        const bound = !!window.__fbCurrentUser;
        const label = bound ? '已同步' : '未同步';
        const dotCls = bound ? 'bg-emerald-400' : 'bg-slate-400';
        return `<button type="button" id="heroCloudSyncBtn" title="${bound ? '點擊立即同步最新帳本' : '點擊設定雲端同步'}" class="home-sync-pill tap-scale h-8 inline-flex items-center gap-1.5 px-3 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap transition"><span class="w-1.5 h-1.5 rounded-full ${dotCls}"></span><span>${label}</span></button>`;
      })()}
      <button type="button" id="heroPrivacyBtn" title="${isPrivacy ? '顯示金額' : '隱藏金額'}" class="home-header-chip tap-scale w-8 h-8 rounded-full flex items-center justify-center transition">${isPrivacy ? '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>' : '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'}</button>
      <button type="button" id="heroThemeToggleBtn" title="${(state.theme && state.theme.darkMode) ? '切換淺色櫻花粉模式' : '切換深色櫻花夜空模式'}" aria-label="切換深淺色主題" class="home-header-chip tap-scale w-8 h-8 rounded-full flex items-center justify-center text-xs transition">${(state.theme && state.theme.darkMode) ? '☀️' : '🌙'}</button>
    </div>
  </div>
  <!-- On-demand Mascot Quote Popover Bubble (hidden by default) -->
  <div id="heroMascotBubble" class="hero-mascot-popover hidden mt-2 px-3.5 py-2.5 rounded-2xl text-[11px] font-semibold leading-relaxed"></div>
</div>`;

function getFinancialPulse() {
const cycleDay = Math.min(28, Math.max(1, Number(state.theme?.billingCycleDay) || 1));
let nextCycle = new Date(now.getFullYear(), now.getMonth(), cycleDay);
if (now.getDate() >= cycleDay) nextCycle = new Date(now.getFullYear(), now.getMonth() + 1, cycleDay);
const daysLeft = Math.max(1, Math.ceil((nextCycle - now) / (1000 * 60 * 60 * 24)));
const dailySafe = Math.max(0, remainingBudget) / daysLeft;
return { daysLeft, dailySafe };
}
const { daysLeft, dailySafe } = getFinancialPulse();
const grossBalanceScale = Math.max(0, totalAssets) + Math.max(0, totalLiabilities);
const cashRatioPct = grossBalanceScale > 0 ? Math.max(0, Math.round((cashTotal / grossBalanceScale) * 100)) : 0;
const debtRatioPct = grossBalanceScale > 0 ? Math.max(0, Math.round((totalLiabilities / grossBalanceScale) * 100)) : 0;
const quickPresets = getQuickPresets();
const safeStats = getSafeToSpendStats(todayStr);
const isDarkHome = !!(state.theme && state.theme.darkMode);
const payrollCfgHome = getMacauPayrollCfg();
const debtBaselineMop = Math.max(0.01, Number(payrollCfgHome.debtClearBaselineMop) || 33496.60);
const debtBaselineBase = convertCurrency(debtBaselineMop, 'MOP', base);
const debtClearedBase = Math.max(0, debtBaselineBase - totalLiabilities);
const debtClearPct = debtBaselineBase > 0 ? Math.min(100, Math.max(0, Math.round((debtClearedBase / debtBaselineBase) * 100))) : 0;
const debtFreeTargetDate = new Date(2027, 5, 1);
const daysToDebtFree2706 = Math.max(0, Math.ceil((debtFreeTargetDate.getTime() - homeTodayMid) / 86400000));
const showDebtClearBar = totalLiabilities > 0 && todayStr < '2027-06-01';

const heroMode = Number(window.__heroViewMode) || 0;
const heroModes = [
  {
    label: '實盤總淨資產',
    value: formatMoneyRich(netWorth, base),
    isNegative: netWorth < 0,
    subHtml: `總資產 ${formatMoney(totalAssets, base)} <span class="opacity-45 mx-1.5">·</span> 負債 ${formatMoney(totalLiabilities, base)}`,
    showBudgetLink: budgetLimit <= 0,
    budgetLinkText: '設預算 →'
  },
  {
    label: '今日可花額度',
    value: budgetLimit > 0 ? formatMoneyRich(dailySafe, base) : '未設預算',
    isNegative: false,
    subHtml: budgetLimit > 0 ? `今日已花 ${formatMoney(todayExpense, base)} <span class="opacity-45 mx-1.5">·</span> 距結算 ${daysLeft} 天` : '設定月預算即可即時計算每日可花額度',
    showBudgetLink: true,
    budgetLinkText: budgetLimit > 0 ? '調預算 →' : '設預算 →'
  },
  {
    label: '本月淨收支',
    value: formatMoneyRich(monthNet, base, false, true),
    isNegative: monthNet < 0,
    subHtml: `收 +${formatMoney(monthIncome, base)} <span class="opacity-45 mx-1.5">·</span> 支 -${formatMoney(monthExpense, base)} <span class="opacity-45 mx-1.5">·</span> 儲蓄率 ${savingsRate}%`,
    showBudgetLink: false,
    budgetLinkText: ''
  }
];
const curHeroView = heroModes[heroMode] || heroModes[0];

container.innerHTML = `
${homeTopHeaderHtml}

<div class="space-y-4 md:space-y-0 md:grid md:grid-cols-12 md:gap-5 items-start">
<div class="md:col-span-7 space-y-4 min-w-0">

<!-- Block 2: Buckme 7.0 Flagship Hero Card (Day: Sakura Petal Pearl Glass / Night: Starlight Aurora Glass) -->
<div class="hero-aurora-card relative overflow-hidden rounded-[28px] px-6 py-6">
  <div class="hero-starfield pointer-events-none absolute inset-0"></div>
  <!-- Day-only subtle Sakura Petal Shimmer Ornament (No Moon Watermark in Day Mode) -->
  <svg class="hero-sakura-ornament pointer-events-none absolute right-3 top-2 w-24 h-24 text-pink-300 opacity-[0.32]" viewBox="0 0 96 96" fill="none">
    <path d="M58 22c6-6 16-4 17 4-6 3-11 7-14 14-5-6-6-13-3-18Z" fill="currentColor" opacity="0.65"/>
    <path d="M72 44c7 1 11 9 6 15-6-2-12-3-18-1 2-7 6-13 12-14Z" fill="currentColor" opacity="0.45"/>
    <path d="M44 16c4-4 11-2 11 3-4 2-7 5-9 9-3-4-4-9-2-12Z" fill="#f9a8d4" opacity="0.55"/>
    <circle cx="67" cy="27" r="2" fill="#f472b6" opacity="0.5"/>
    <circle cx="80" cy="40" r="1.4" fill="#c084fc" opacity="0.55"/>
  </svg>
  <!-- Night-only Starlight Crescent Moon Ornament -->
  <svg class="hero-crescent-ornament pointer-events-none absolute right-4 top-3 w-20 h-20 text-white opacity-[0.15]" viewBox="0 0 80 80" fill="none">
    <path d="M51 16A22 22 0 1 0 64 52a17 17 0 1 1-13-36Z" fill="currentColor"/>
    <circle cx="62" cy="20" r="2.2" fill="currentColor" opacity="0.85"/>
    <circle cx="34" cy="16" r="1.3" fill="currentColor" opacity="0.7"/>
  </svg>

  <div class="relative z-10 space-y-2.5">
    <!-- Layer 1: Metric Label + Mode Dots + Top-Right Currency Switch -->
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2 min-w-0">
        <span class="hero-muted-copy text-[11px] font-bold tracking-[0.06em]">${curHeroView.label}</span>
        <div class="flex items-center gap-1" aria-hidden="true">
          ${[0, 1, 2].map(i => {
            const isDkH = !!(state.theme && state.theme.darkMode);
            const bgCol = heroMode === i
              ? (isDkH ? 'rgba(255,255,255,0.92)' : '#ec4899')
              : (isDkH ? 'rgba(255,255,255,0.30)' : 'rgba(126,100,120,0.22)');
            return `<span class="h-1 rounded-full transition-all ${heroMode === i ? 'w-3.5' : 'w-1'}" style="background:${bgCol}"></span>`;
          }).join('')}
        </div>
      </div>
      <button type="button" id="heroSwitchCurrBtn" title="點擊切換顯示幣別" class="hero-curr-pill tap-scale px-3 py-1 rounded-full text-[10.5px] font-extrabold tracking-wider shrink-0 backdrop-blur-md bg-white/70 dark:bg-white/10 border border-white/85 dark:border-white/15 shadow-xs transition">${base} ▾</button>
    </div>

    <!-- Layer 2: Fluid High-Contrast Tabular Amount -->
    <div>
      <button type="button" id="heroCycleViewBtn" title="點擊金額切換：總淨資產 / 今日額度 / 本月收支" class="tap-scale block w-full text-left px-0.5 py-0.5 focus:outline-none">
        <span id="heroNetWorthValue" class="hero-amount-fluid bm-amount-transition ${curHeroView.isNegative ? 'is-negative' : ''} block font-black tracking-tight tabular-nums truncate">${curHeroView.value}</span>
      </button>
    </div>

    <!-- Layer 3: Single Clean Summary Line + Subtle Optional Budget Link -->
    <div class="hero-muted-copy flex items-center justify-between gap-2 text-[11px] font-medium tabular-nums">
      <span class="truncate">${curHeroView.subHtml}</span>
      ${curHeroView.showBudgetLink ? `<button type="button" id="heroSetBudgetLink" class="hero-budget-link tap-scale shrink-0 text-[10px] font-extrabold underline-offset-2 hover:underline transition whitespace-nowrap">${curHeroView.budgetLinkText}</button>` : ''}
    </div>

    <!-- Layer 4: Safe-to-Spend Capsule -->
    <div class="pt-0.5">
      <div id="heroSafeToSpendPill" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-bold tabular-nums max-w-full ${isDarkHome ? 'bg-white/10 border border-white/15 text-purple-100' : 'bg-[#FAF7FA] border border-pink-100/80 text-[#1E1B2E]'}">
        <span class="shrink-0">🪄 本月自由可動用</span>
        <span class="font-black ${safeStats.safeToSpend >= 0 ? (isDarkHome ? 'text-emerald-300' : 'text-[#10B981]') : (isDarkHome ? 'text-rose-300' : 'text-[#F43F5E]')}">${formatMoneyRich(safeStats.safeToSpend, base)}</span>
      </div>
    </div>

    <!-- Layer 5: Streamlined 3-Tile Summary Strip (Available Cash / Portfolio / Total Liabilities) -->
    <div class="grid grid-cols-3 gap-2.5 pt-2 border-t ${isDarkHome ? 'border-white/12' : 'border-pink-100/70'}">
      <button type="button" id="nwCashCardBtn" class="tap-scale min-w-0 min-h-[68px] flex flex-col justify-between text-left rounded-[20px] p-3 transition ${isDarkHome ? 'bg-[#282438]/70 hover:bg-[#282438]/90 border border-white/10' : 'bg-[#FAF7FA]/90 hover:bg-pink-50/50 border border-white/85 shadow-2xs'}">
        <div class="flex items-center justify-between gap-1 text-[11px] font-bold ${isDarkHome ? 'text-[#A89EC9]' : 'text-[#6B7280]'}">
          <span class="truncate">可用現金</span>
          <span class="tabular-nums shrink-0 ${isDarkHome ? 'text-[#34D399]' : 'text-[#10B981]'}">${cashRatioPct}%</span>
        </div>
        <div class="asset-tile-amount bm-amount-transition text-[14px] font-black tabular-nums tracking-tight truncate mt-1.5 ${isDarkHome ? 'text-[#F8F5FF]' : 'text-[#1E1B2E]'}">${formatMoneyRich(cashTotal, base)}</div>
      </button>
      <button type="button" id="nwStockCardBtn" class="tap-scale min-w-0 min-h-[68px] flex flex-col justify-between text-left rounded-[20px] p-3 transition ${isDarkHome ? 'bg-[#282438]/70 hover:bg-[#282438]/90 border border-white/10' : 'bg-[#FAF7FA]/90 hover:bg-pink-50/50 border border-white/85 shadow-2xs'}">
        <div class="flex items-center justify-between gap-1 text-[11px] font-bold ${isDarkHome ? 'text-[#A89EC9]' : 'text-[#6B7280]'}">
          <span class="truncate">投資持倉</span>
          ${(() => {
            const costBase = portfolioTotal - portfolioPnL;
            const pctVal = costBase > 0 ? Math.round((portfolioPnL / costBase) * 1000) / 10 : 0;
            return `<span class="tabular-nums shrink-0 ${pctVal >= 0 ? (isDarkHome ? 'text-[#34D399]' : 'text-[#10B981]') : (isDarkHome ? 'text-[#FB7185]' : 'text-[#F43F5E]')}">${pctVal >= 0 ? '+' : ''}${pctVal}%</span>`;
          })()}
        </div>
        <div class="asset-tile-amount bm-amount-transition text-[14px] font-black tabular-nums tracking-tight truncate mt-1.5 ${isDarkHome ? 'text-[#F8F5FF]' : 'text-[#1E1B2E]'}">${formatMoneyRich(portfolioTotal, base)}</div>
      </button>
      <button type="button" id="openLiabilityHeroBtn" class="tap-scale min-w-0 min-h-[68px] flex flex-col justify-between text-left rounded-[20px] p-3 transition ${isDarkHome ? 'bg-[#282438]/70 hover:bg-[#282438]/90 border border-white/10' : 'bg-[#FAF7FA]/90 hover:bg-pink-50/50 border border-white/85 shadow-2xs'}">
        <div class="flex items-center justify-between gap-1 text-[11px] font-bold ${isDarkHome ? 'text-[#A89EC9]' : 'text-[#6B7280]'}">
          <span class="truncate">總負債</span>
          <span class="tabular-nums shrink-0 ${totalLiabilities > 0 ? (isDarkHome ? 'text-[#FB7185]' : 'text-[#F43F5E]') : (isDarkHome ? 'text-[#34D399]' : 'text-[#10B981]')}">${totalLiabilities > 0 ? `${debtRatioPct}%` : '零負債'}</span>
        </div>
        <div class="asset-tile-amount bm-amount-transition text-[14px] font-black tabular-nums tracking-tight truncate mt-1.5 ${totalLiabilities > 0 ? (isDarkHome ? 'text-[#FB7185]' : 'text-[#F43F5E]') : (isDarkHome ? 'text-[#34D399]' : 'text-[#10B981]')}">${totalLiabilities > 0 ? '-' : ''}${formatMoneyRich(totalLiabilities, base)}</div>
      </button>
    </div>

    ${showDebtClearBar ? `
    <!-- Layer 6: Integrated Debt Clear Progress Bar inside Hero Card -->
    <button type="button" id="debtClearProgressBtn" class="tap-scale w-full text-left pt-2.5 mt-1 border-t space-y-2 transition ${isDarkHome ? 'border-white/10' : 'border-pink-100/70'}">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] font-extrabold ${isDarkHome ? 'text-[#F8F5FF]' : 'text-[#1E1B2E]'}">🎯 清債破關進度</span>
        <span class="text-[11px] font-bold tabular-nums shrink-0 ${isDarkHome ? 'text-[#A89EC9]' : 'text-[#6B7280]'}">剩餘 ${formatMoney(totalLiabilities, base)} ›</span>
      </div>
      <div class="relative h-[10px] rounded-full overflow-hidden ${isDarkHome ? 'bg-white/10' : 'bg-pink-100/80'}">
        <div class="bm-debt-shimmer relative h-full rounded-full overflow-hidden bg-gradient-to-r from-pink-400 via-fuchsia-400 to-emerald-400 transition-all duration-500" style="width:${Math.max(4, debtClearPct)}%"></div>
        <span class="pointer-events-none absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/75" style="left:25%"></span>
        <span class="pointer-events-none absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/75" style="left:50%"></span>
        <span class="pointer-events-none absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/75" style="left:75%"></span>
      </div>
      <div class="flex items-center justify-between gap-2 text-[11px] font-bold tabular-nums">
        <span class="${isDarkHome ? 'text-pink-300' : 'text-pink-600'}">已還 ${debtClearPct}%</span>
        <span class="${isDarkHome ? 'text-[#A89EC9]' : 'text-[#6B7280]'}">距 2027-06 無債起跑倒數 ${daysToDebtFree2706} 天</span>
      </div>
    </button>` : ''}
  </div>
</div>

<!-- Block 3: Pure Single Quick-Log Capsule (Presets Reveal on Focus) -->
<div>
  <div class="quicklog-capsule-bar rounded-full pl-2 pr-1.5 py-1.5 flex items-center gap-2">
    <span class="w-8 h-8 rounded-full bg-white/10 text-pink-400 flex items-center justify-center shrink-0">
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
    </span>
    <input id="smartNlpInput" type="text" placeholder="記一筆支出：如「咖啡 38」..." class="flex-1 min-w-0 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none" />
    <button type="button" id="qaAddBtn" title="輸入文字直接秒記，空白時開啟詳細記帳" class="quicklog-glow-plus tap-scale w-9 h-9 rounded-full text-white flex items-center justify-center shrink-0 transition">
      <i data-lucide="plus" class="w-4 h-4"></i>
    </button>
  </div>
  <div id="smartNlpPreview" class="hidden mt-1.5 px-3 text-[10px] font-semibold text-pink-400 flex items-center gap-1.5 flex-wrap"></div>
  <div id="quickPresetsDrawer" class="quick-presets-drawer flex items-center gap-1.5 overflow-x-auto no-scrollbar px-1">
    ${quickPresets.map(p => `
    <button type="button" data-quick-preset-amt="${p.amt}" data-quick-preset-cat="${p.cat}" data-quick-preset-note="${p.note || p.label}" class="quicklog-preset-chip tap-scale shrink-0 px-2.5 py-1 rounded-full text-[10px] font-medium transition flex items-center gap-1">
      <span>${p.emoji}</span><span>${p.label}</span><span class="opacity-65 tabular-nums">$${p.amt}</span>
    </button>
    `).join('')}
    <button type="button" id="openEditPresetsBtn" title="自訂快記按鈕" class="quicklog-preset-chip tap-scale shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition">✎</button>
  </div>
</div>
</div>

<div class="md:col-span-5 space-y-4 min-w-0">
<section class="bm-sys-card rounded-[28px] p-4 space-y-3">
  <div class="flex items-start justify-between gap-2">
    <div class="flex items-start gap-2.5 min-w-0 flex-1">
      <span class="bm-sys-icon w-9 h-9 rounded-2xl text-pink-500 flex items-center justify-center shrink-0 mt-0.5">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
      </span>
      <div class="min-w-0 flex-1">
        <h2 class="text-[13px] font-extrabold leading-tight ${state.theme?.darkMode ? 'text-[#F8F5FF]' : 'text-slate-900'}">我的錢包 <span class="text-[10px] font-semibold ${state.theme?.darkMode ? 'text-[#A89EC9]' : 'text-slate-400'}">(${(state.accounts || []).length})</span></h2>
        <div class="flex flex-wrap items-center gap-1.5 mt-1">
          <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${state.theme?.darkMode ? 'bg-emerald-500/15 text-[#34D399] border border-emerald-400/20' : 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'}">可用 ${formatMoney(cashTotal, base)}</span>
          ${overdraftDebt > 0 ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${state.theme?.darkMode ? 'bg-rose-500/15 text-[#FB7185] border border-rose-400/20' : 'bg-rose-50 text-rose-600 border border-rose-200/60'}">透支 -${formatMoney(overdraftDebt, base)}</span>` : ''}
        </div>
      </div>
    </div>
    <div class="flex items-center gap-1.5 shrink-0">
      <button type="button" id="openAddAccountModalBtn" class="tap-scale h-7 px-2.5 rounded-full text-[10px] font-bold transition whitespace-nowrap ${state.theme?.darkMode ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-[#34D399]' : 'bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/70 text-emerald-700'}">+ 帳戶</button>
      <button type="button" id="qaTransferBtn" class="tap-scale h-7 px-2.5 rounded-full text-[10px] font-bold transition whitespace-nowrap ${state.theme?.darkMode ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-purple-200' : 'bg-purple-50 hover:bg-purple-100 border border-purple-200/70 text-purple-700'}">⇄ 轉帳</button>
    </div>
  </div>

  <div class="pt-0.5 space-y-1">
    ${(() => {
      const allAccs = Array.isArray(state.accounts) ? state.accounts : [];
      if (!allAccs.length) {
        return `<div class="py-5 text-center text-xs ${state.theme?.darkMode ? 'text-[#A89EC9]' : 'text-slate-400'}">尚未新增帳戶，點右上角「+ 帳戶」開始建立 ✨</div>`;
      }
      const orderedAccs = [...allAccs].sort((a, b) => {
        const aActive = Math.abs(Number(a.balance) || 0) > 0 ? 1 : 0;
        const bActive = Math.abs(Number(b.balance) || 0) > 0 ? 1 : 0;
        return bActive - aActive;
      });
      const canCollapse = orderedAccs.length > 4;
      const expanded = !!window.__walletExpanded;
      const visibleAccs = (canCollapse && !expanded) ? orderedAccs.slice(0, 4) : orderedAccs;
      const rowsHtml = visibleAccs.map(acc => {
      const isDk = !!(state.theme && state.theme.darkMode);
      const eq = acc.currency !== base ? convertCurrency(acc.balance, acc.currency, base) : null;
      const isOverdraft = Number(acc.balance) < 0;
      const brandHay = `${acc.name || ''} ${acc.bank || ''}`;
      let brandGrad = 'from-purple-400 to-indigo-500';
      let brandSvg = '<svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>';
      if (/微信|wechat|中銀內地|內地中銀/i.test(brandHay)) {
        brandGrad = 'from-emerald-500 to-teal-600';
        brandSvg = '<svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
      } else if (/中銀|boc/i.test(brandHay)) {
        brandGrad = 'from-rose-700 to-red-900';
        brandSvg = '<svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-3 7 3"/><path d="M4 10v11"/><path d="M20 10v11"/><path d="M8 14v3"/><path d="M12 14v3"/><path d="M16 14v3"/></svg>';
      } else if (/工銀|icbc/i.test(brandHay)) {
        brandGrad = 'from-red-500 to-rose-700';
        brandSvg = '<svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-3 7 3"/><path d="M4 10v11"/><path d="M20 10v11"/><path d="M8 14v3"/><path d="M12 14v3"/><path d="M16 14v3"/></svg>';
      } else if (/mpay|澳門通/i.test(brandHay)) {
        brandGrad = 'from-amber-400 to-orange-500';
        brandSvg = '<svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
      } else if (/螞蟻|ant/i.test(brandHay)) {
        brandGrad = 'from-sky-500 to-blue-600';
        brandSvg = '<svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/></svg>';
      }
      return `
      <button type="button" data-open-account="${acc.id}" class="ledger-tx-row tap-scale w-full py-2.5 px-1.5 flex items-center justify-between gap-2.5 text-left transition rounded-[20px] ${isDk ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <span class="w-10 h-10 rounded-2xl bg-gradient-to-br ${brandGrad} shadow-sm flex items-center justify-center shrink-0">
            ${brandSvg}
          </span>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="text-[14px] font-extrabold truncate ${isDk ? 'text-[#F8F5FF]' : 'text-slate-900'}">${acc.name}</span>
              <span class="text-[11px] font-bold px-1.5 py-0.5 rounded-full shrink-0 tracking-wide ${isDk ? 'bg-white/10 text-purple-200/90 border border-white/10' : 'bg-pink-50/90 text-slate-600 border border-pink-100/80'}">${acc.currency}</span>
            </div>
            ${(acc.bank || acc.last4) ? `<div class="text-[11px] truncate mt-0.5 ${isDk ? 'text-[#A89EC9]' : 'text-slate-400'}">${[acc.bank, acc.last4 ? `••${acc.last4}` : ''].filter(Boolean).join(' · ')}</div>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <div class="text-right">
            <div class="flex items-center justify-end gap-1">
              ${isOverdraft ? `<span class="text-[11px] font-extrabold px-1.5 py-0.5 rounded-full ${isDk ? 'bg-rose-500/20 text-[#FB7185] border border-rose-400/25' : 'bg-rose-50 text-rose-600 border border-rose-200/70'}">透支</span>` : ''}
              <span class="text-[14px] font-black tabular-nums tracking-tight ${isOverdraft ? (isDk ? 'text-[#FB7185]' : 'text-[#F43F5E]') : (isDk ? 'text-[#F8F5FF]' : 'text-slate-900')}">${formatMoneyRich(acc.balance, acc.currency)}</span>
            </div>
            ${eq !== null ? `<div class="text-[11px] tabular-nums ${isDk ? 'text-[#A89EC9]' : 'text-slate-400'}">≈ ${formatMoney(eq, base)}</div>` : ''}
          </div>
          <span class="text-sm font-bold leading-none ${isDk ? 'text-slate-500' : 'text-slate-300'}">›</span>
        </div>
      </button>`;
      }).join('');
      const expandBtnHtml = canCollapse ? `
      <button type="button" id="toggleWalletExpandBtn" class="tap-scale w-full mt-1.5 py-2 rounded-full text-[11px] font-bold transition ${state.theme?.darkMode ? 'bg-white/5 hover:bg-white/10 text-[#A89EC9] border border-white/10' : 'bg-pink-50/70 hover:bg-pink-100/70 text-pink-700 border border-pink-100/80'}">
        ${expanded ? '收合部分帳戶 ▴' : `展開全部帳戶（共 ${orderedAccs.length} 個）▾`}
      </button>` : '';
      return rowsHtml + expandBtnHtml;
    })()}
  </div>
</section>
</div>
</div>
`;
if ((Number(window.__heroViewMode) || 0) === 0) {
  animateHeroNetWorthDisplay(netWorth, base);
}
const fitAssetTiles = () => {
  const scope = document.getElementById('appScreenBody');
  if (!scope) return;
  scope.querySelectorAll('.asset-tile-amount').forEach(el => {
    el.style.fontSize = '';
    if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth) {
      const curPx = parseFloat(getComputedStyle(el).fontSize) || 16.8;
      const ratio = (el.clientWidth - 2) / el.scrollWidth;
      el.style.fontSize = Math.max(12, Math.floor(curPx * ratio * 10) / 10) + 'px';
    }
  });
};
fitAssetTiles();
requestAnimationFrame(fitAssetTiles);
if (!window.__fitAssetTilesBound) {
  window.__fitAssetTilesBound = true;
  window.addEventListener('resize', fitAssetTiles, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitAssetTiles).catch(() => {});
  }
}
}
function renderLedgerRulePromptsHtml(isDark) {
  const prompts = getPendingRulePrompts();
  if (!prompts.length) return '';
  return `
  <div class="space-y-2">
    ${prompts.map(p => `
    <div class="bm-sys-card rounded-[20px] px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${isDark ? 'border-pink-400/25' : 'border-pink-200/80'}">
      <div class="flex items-center gap-2.5 min-w-0 flex-1">
        <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center text-base shrink-0">${p.icon}</span>
        <div class="min-w-0 flex-1">
          <div class="text-[12px] font-extrabold leading-snug ${isDark ? 'text-white' : 'text-[#2d1b2e]'}">${p.title}</div>
          <div class="text-[10px] leading-snug tabular-nums mt-0.5 ${isDark ? 'text-purple-200/70' : 'text-slate-500'}">${p.subtitle}</div>
        </div>
      </div>
      <div class="flex items-center justify-end gap-1.5 shrink-0">
      <button type="button" data-dismiss-rule-prompt="${p.postKey}" class="tap-scale px-2.5 py-1.5 rounded-full text-[10.5px] font-bold whitespace-nowrap transition ${isDark ? 'text-purple-200/55 hover:text-purple-100 hover:bg-white/10' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100/80'}" title="略過並不再生提醒">略過</button>
      ${p.kind === 'salary'
        ? `<button type="button" data-post-rule-salary="${p.ym}" class="bm-primary-pill tap-scale px-3.5 py-1.5 rounded-full text-white text-[11px] font-bold shrink-0 whitespace-nowrap tabular-nums">${p.btnLabel} · ${formatMoney(p.amount, 'MOP')}</button>`
        : (p.kind === 'extra'
          ? `<button type="button" data-open-extra-confirm="${p.postKey}" data-extra-title="${p.title.replace(/"/g, '&quot;')}" data-extra-icon="${p.icon}" data-extra-date="${p.date}" data-extra-cat="${p.category}" data-extra-amt="${p.amount}" class="bm-primary-pill tap-scale px-3.5 py-1.5 rounded-full text-white text-[11px] font-bold shrink-0 whitespace-nowrap">${p.btnLabel}</button>`
          : `<button type="button" data-post-rule-expenses="${p.ym}" class="tap-scale px-3.5 py-1.5 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap tabular-nums transition ${isDark ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/35' : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'}">${p.btnLabel} · ${formatMoney(p.amount, 'MOP')}</button>`)}
      </div>
    </div>`).join('')}
  </div>`;
}
function renderLedgerCalendar(container, prefixHtml = '') {
const base = state.baseCurrency;
const isDarkC = !!(state.theme && state.theme.darkMode);
const activeYm = getActiveMonthKey();
const [year, month] = activeYm.split('-').map(Number);
const firstDay = new Date(year, month - 1, 1);
const daysInMonth = new Date(year, month, 0).getDate();
const startWeekday = firstDay.getDay();
const todayIso = getLocalIsoDate();

// Module 1: Macau Payroll, 10 Mandatory Holidays, 3-Stage Fixed Expenses & 3 Annual Extra Incomes
const calPayroll = getMacauMonthlyPayroll(activeYm);
const calExpenses = getMonthlyExpenses(activeYm);
const calAvailableNetMop = calPayroll.netSalary - calExpenses.total;
const holByDate = {};
getMacauMandatoryHolidays(year).forEach(h => {
  if (holByDate[h.date]) holByDate[h.date] = { date: h.date, name: `${holByDate[h.date].name}／${h.name}` };
  else holByDate[h.date] = h;
});
const extraByDate = {};
[year, month === 12 ? year + 1 : null].filter(Boolean).forEach(yr => {
  getMacauExtraIncomesForYear(yr).forEach(ex => {
    if (ex.enabled && ex.date.startsWith(activeYm)) extraByDate[ex.date] = ex;
  });
});

const dayMap = {};
let mInc = 0, mExp = 0;
(state.transactions || []).forEach(tx => {
if (!(tx.date || '').startsWith(activeYm)) return;
const v = convertTxAmount(tx, base);
if (!dayMap[tx.date]) dayMap[tx.date] = { inc: 0, exp: 0, items: [] };
dayMap[tx.date].items.push(tx);
if (tx.type === 'income') { dayMap[tx.date].inc += v; mInc += v; }
else if (tx.type === 'expense') { dayMap[tx.date].exp += v; mExp += v; }
});
const mNet = mInc - mExp;

let selDate = state.calendarSelectedDate || '';
if (!selDate.startsWith(activeYm)) {
if (todayIso.startsWith(activeYm)) selDate = todayIso;
else {
const activeDates = Object.keys(dayMap).sort((a, b) => b.localeCompare(a));
selDate = activeDates[0] || calPayroll.payday || `${activeYm}-01`;
}
state.calendarSelectedDate = selDate;
}

const fmtShortAmt = (n) => {
const abs = Math.abs(Math.round(n));
if (abs >= 10000) return (abs / 1000).toFixed(1) + 'k';
return abs.toLocaleString();
};
const fmtSignedBase = (n) => {
const abs = Math.abs(n);
return `${n < 0 ? '-' : (n > 0 ? '+' : '')}${formatMoney(abs, base)}`;
};

let zeroSpendDays = 0;
const cells = [];
for (let i = 0; i < startWeekday; i++) {
cells.push('<div class="h-[66px]"></div>');
}
for (let d = 1; d <= daysInMonth; d++) {
const iso = `${activeYm}-${String(d).padStart(2, '0')}`;
const info = dayMap[iso];
const isSelected = selDate === iso;
const isToday = iso === todayIso;
const hasExp = info && info.exp > 0;
const hasInc = info && info.inc > 0;
const isPastOrToday = iso <= todayIso;
const isZeroSpend = isPastOrToday && !hasExp;
if (isZeroSpend && !hasInc) zeroSpendDays += 1;
const highSpend = info && info.exp >= convertCurrency(500, 'MOP', base);
const isPayday = iso === calPayroll.payday;
const holObj = holByDate[iso] || null;
const extraObj = extraByDate[iso] || null;

const cellWrapCls = isSelected
  ? (isDarkC ? 'bg-pink-500/20 ring-1 ring-pink-400/60 shadow-xs' : 'bg-pink-50/90 ring-1 ring-pink-300 shadow-xs')
  : (isPayday
    ? (isDarkC ? 'bg-amber-500/14 hover:bg-amber-500/22 ring-1 ring-amber-400/30' : 'bg-amber-50/80 hover:bg-amber-100/70 ring-1 ring-amber-200/80')
    : (highSpend
      ? (isDarkC ? 'bg-rose-500/14 hover:bg-rose-500/20' : 'bg-rose-50/75 hover:bg-rose-100/60')
      : ((hasExp || hasInc || holObj || extraObj)
        ? (isDarkC ? 'bg-white/5 hover:bg-white/10' : 'bg-[#fff9fb] hover:bg-pink-50/60')
        : (isDarkC ? 'bg-transparent hover:bg-white/5' : 'bg-transparent hover:bg-pink-50/40'))));

const dayNumCls = isSelected
  ? 'w-5 h-5 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 text-white shadow-xs flex items-center justify-center'
  : (isToday
    ? (isDarkC ? 'w-5 h-5 rounded-full bg-pink-500/25 text-pink-200 flex items-center justify-center' : 'w-5 h-5 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center')
    : (isDarkC ? 'h-5 flex items-center justify-center text-purple-100' : 'h-5 flex items-center justify-center text-slate-700'));

const calTagBadges = [];
if (isPayday) calTagBadges.push(`<span class="px-1 rounded text-[7.5px] font-black leading-tight whitespace-nowrap ${isDarkC ? 'bg-amber-500/25 text-amber-200' : 'bg-amber-100 text-amber-800'}">💰發薪</span>`);
if (holObj) calTagBadges.push(`<span class="px-1 rounded text-[7.5px] font-black leading-tight whitespace-nowrap ${isDarkC ? 'bg-fuchsia-500/25 text-fuchsia-200' : 'bg-pink-100 text-pink-700'}" title="${holObj.name}">3工</span>`);
if (extraObj) calTagBadges.push(`<span class="px-1 rounded text-[7.5px] font-black leading-tight whitespace-nowrap ${isDarkC ? 'bg-emerald-500/25 text-emerald-200' : 'bg-emerald-100 text-emerald-800'}">${extraObj.shortTag}</span>`);

cells.push(`
<button type="button" data-cal-date="${iso}" class="tap-scale h-[66px] rounded-2xl py-1 px-0.5 flex flex-col items-center justify-between transition ${cellWrapCls}">
<span class="text-[11px] font-extrabold leading-none ${dayNumCls}">${d}</span>
<div class="w-full text-center leading-tight space-y-0.5 overflow-hidden flex flex-col items-center">
${calTagBadges.length ? `<div class="flex items-center justify-center gap-0.5 flex-wrap max-w-full">${calTagBadges.slice(0, 2).join('')}</div>` : ''}
${hasInc ? `<div class="text-[8.5px] font-bold tabular-nums truncate text-emerald-600">+${fmtShortAmt(info.inc)}</div>` : ''}
${hasExp ? `<div class="text-[8.5px] font-bold tabular-nums truncate text-rose-500">-${fmtShortAmt(info.exp)}</div>` : ''}
${(!hasInc && !hasExp && !calTagBadges.length && isPastOrToday) ? `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400/90 inline-block mb-1"></span>` : ''}
</div>
</button>
`);
}

const selInfo = dayMap[selDate] || { inc: 0, exp: 0, items: [] };
const selNet = selInfo.inc - selInfo.exp;
const weekNames = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
const selDateObj = new Date(selDate + 'T00:00:00');
const selDayLabel = isNaN(selDateObj.getTime()) ? selDate : `${selDate} · ${weekNames[selDateObj.getDay()]}`;

const selIsPayday = selDate === calPayroll.payday;
const selHol = holByDate[selDate] || null;
const selExtra = extraByDate[selDate] || null;
const salaryPostedNow = isRuleAlreadyPosted(`salary_${activeYm}`);
const expPostedNow = isRuleAlreadyPosted(`exp_${activeYm}`);
const selDayRuleBannerHtml = (selIsPayday || selHol || selExtra) ? `
<div class="space-y-2 pb-2 border-b ${isDarkC ? 'border-white/10' : 'border-pink-100/70'}">
  ${selIsPayday ? `
  <div class="rounded-2xl p-3 space-y-1.5 ${isDarkC ? 'bg-amber-500/12 border border-amber-400/25' : 'bg-amber-50/75 border border-amber-200/80'}">
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-extrabold ${isDarkC ? 'text-amber-200' : 'text-amber-900'}">💰 ${activeYm} 發薪日收支結算</span>
      ${!salaryPostedNow && selDate <= todayIso
        ? `<button type="button" data-post-rule-salary="${activeYm}" class="bm-primary-pill tap-scale px-2.5 py-1 rounded-full text-white text-[10px] font-bold whitespace-nowrap">一鍵入帳實領</button>`
        : (salaryPostedNow ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${isDarkC ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-100 text-emerald-700'}">✓ 已入帳</span>` : `<span class="text-[10px] font-bold opacity-70">預估試算</span>`)}
    </div>
    <div class="text-[11px] font-extrabold tabular-nums ${isDarkC ? 'text-white' : 'text-[#2d1b2e]'}">
      ${calExpenses.total > 0
        ? `實領淨額 ${formatMoney(calPayroll.netSalary, 'MOP')} − 固定支出 ${formatMoney(calExpenses.total, 'MOP')} = <span class="${calAvailableNetMop >= 0 ? (isDarkC ? 'text-emerald-300' : 'text-emerald-700') : 'text-rose-500'}">${formatMoney(calAvailableNetMop, 'MOP')}</span>`
        : `實領淨額 <span class="${isDarkC ? 'text-emerald-300' : 'text-emerald-700'}">${formatMoney(calPayroll.netSalary, 'MOP')}</span> · 本月無固定支出排程`}
    </div>
    <div class="text-[10px] tabular-nums ${isDarkC ? 'text-purple-200/75' : 'text-slate-500'}">
      底薪 ${formatMoney(calPayroll.baseSalary, 'MOP')}${calPayroll.triplePayExtra > 0 ? ` + 3工(${calPayroll.holidayCount}日) ${formatMoney(calPayroll.triplePayExtra, 'MOP')}` : ''} − 社保 ${calPayroll.fssDeduction} − 央積金 ${calPayroll.cpfEmpDeduction}
    </div>
    <div class="text-[10px] tabular-nums ${isDarkC ? 'text-purple-200/70' : 'text-slate-500'}">
      ${calExpenses.items.length > 0 ? `${calExpenses.stageLabel}：${calExpenses.items.map(i => `${i.name} ${i.amount.toLocaleString()}`).join(' + ')}` : calExpenses.stageLabel}
    </div>
  </div>` : ''}
  ${selHol ? `
  <div class="rounded-2xl px-3 py-2 flex items-center justify-between gap-2 ${isDarkC ? 'bg-fuchsia-500/12 border border-fuchsia-400/25' : 'bg-pink-50/80 border border-pink-200/80'}">
    <div class="min-w-0">
      <div class="text-xs font-extrabold ${isDarkC ? 'text-pink-200' : 'text-pink-700'}">✨ 澳門強制性假日 · ${selHol.name}</div>
      <div class="text-[10px] ${isDarkC ? 'text-purple-200/75' : 'text-slate-500'}">當日出勤 3 工補薪（額外 2 倍日薪）</div>
    </div>
    <span class="text-xs font-black tabular-nums shrink-0 ${isDarkC ? 'text-emerald-300' : 'text-emerald-600'}">+${formatMoney(Math.round((calPayroll.baseSalary / 30) * 2), 'MOP')}</span>
  </div>` : ''}
  ${selExtra ? `
  <div class="rounded-2xl px-3 py-2 flex items-center justify-between gap-2 ${isDarkC ? 'bg-emerald-500/12 border border-emerald-400/25' : 'bg-emerald-50/80 border border-emerald-200/80'}">
    <div class="min-w-0">
      <div class="text-xs font-extrabold ${isDarkC ? 'text-emerald-200' : 'text-emerald-800'}">${selExtra.icon} ${selExtra.title}</div>
      <div class="text-[10px] tabular-nums ${isDarkC ? 'text-purple-200/75' : 'text-slate-500'}">預設金額 ${formatMoney(selExtra.defaultAmount, 'MOP')}</div>
    </div>
    ${!isRuleAlreadyPosted(selExtra.postKey)
      ? `<button type="button" data-open-extra-confirm="${selExtra.postKey}" data-extra-title="${year} ${selExtra.title.replace(/"/g, '&quot;')}" data-extra-icon="${selExtra.icon}" data-extra-date="${selExtra.date}" data-extra-cat="${selExtra.category}" data-extra-amt="${selExtra.defaultAmount}" class="bm-primary-pill tap-scale px-2.5 py-1 rounded-full text-white text-[10px] font-bold shrink-0">確認入帳</button>`
      : `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${isDarkC ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-100 text-emerald-700'}">✓ 已入帳</span>`}
  </div>` : ''}
</div>` : '';

const dayItemsHtml = selInfo.items.length ? selInfo.items.map(tx => {
const isExp = tx.type === 'expense';
const isTrf = tx.type === 'transfer';
const isCal = !!(tx.isCalibration || tx.category === '餘額校準');
const calPos = (Number(tx.calibrationDelta) || 0) >= 0;
const converted = convertTxAmount(tx, base);
const amtCls = isCal
  ? (calPos ? (isDarkC ? 'text-emerald-300' : 'text-emerald-600') : (isDarkC ? 'text-rose-300' : 'text-rose-500'))
  : (isTrf
    ? (isDarkC ? 'text-indigo-300' : 'text-indigo-600')
    : (isExp ? (isDarkC ? 'text-white' : 'text-[#2d1629]') : (isDarkC ? 'text-emerald-300' : 'text-emerald-600')));
const sign = isCal ? (calPos ? '+' : '-') : (isTrf ? '' : (isExp ? '-' : '+'));
return `
<div class="ledger-tx-row py-2.5 flex items-center justify-between gap-2">
<button type="button" data-edit-tx="${tx.id}" class="flex items-center gap-2.5 min-w-0 flex-1 text-left">
${getBespokeCatIcon(tx.category, tx.type)}
<div class="min-w-0">
<div class="text-[13px] font-extrabold truncate ${isDarkC ? 'text-white' : 'text-[#2d1629]'}">${tx.note || tx.category}</div>
<div class="text-[10px] truncate ${isDarkC ? 'text-purple-200/65' : 'text-slate-400'}">${tx.category}${tx.methodLabel ? ` · ${tx.methodLabel}` : ''}</div>
</div>
</button>
<div class="flex items-center gap-1.5 shrink-0">
<div class="text-right">
<div class="text-[13px] font-black tabular-nums ${amtCls}">${sign}${formatMoney(tx.amount, tx.currency)}</div>
${tx.currency !== base ? `<div class="text-[9px] tabular-nums ${isDarkC ? 'text-purple-200/55' : 'text-slate-400'}">≈ ${formatMoney(converted, base)}</div>` : ''}
</div>
<button type="button" data-delete-tx="${tx.id}" class="p-1 rounded-full transition ${isDarkC ? 'text-purple-200/40 hover:text-rose-400 hover:bg-rose-500/15' : 'text-slate-300 hover:text-rose-500 hover:bg-rose-50'}" title="刪除紀錄">
<i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
</button>
</div>
</div>
`;
}).join('') : `
<div class="py-5 text-center space-y-1.5">
<img src="${getMascotAvatarUrl()}" alt="${getMascotName()}" class="w-12 h-12 rounded-full mx-auto object-cover ring-2 ring-pink-200/70 shadow-xs" />
<div class="text-xs font-extrabold ${isDarkC ? 'text-white' : 'text-slate-800'}">${selDate <= todayIso ? '🌟 星光守衛日達成！' : '這天尚未排定收支'}</div>
<div class="text-[10px] ${isDarkC ? 'text-purple-200/65' : 'text-slate-400'}">點右上角「+ 補記這天」即可快速補登</div>
</div>
`;

container.innerHTML = `
${prefixHtml}
${renderLedgerRulePromptsHtml(isDarkC)}
<div class="space-y-4 md:space-y-0 md:grid md:grid-cols-12 md:gap-5 items-start">
<div class="md:col-span-7 space-y-4 min-w-0">
<div class="ledger-hero-card relative overflow-hidden rounded-[24px] p-4 space-y-3">
<div class="flex items-center justify-between gap-2">
<div class="flex items-center gap-1.5">
<div class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-extrabold ${isDarkC ? 'bg-white/10 border border-white/15 text-white' : 'bg-[#FAF7FA] border border-pink-100 text-[#1E1B2E]'}">
<button type="button" id="calPrevMonthBtn" class="px-1 hover:text-pink-400 transition" title="上個月">‹</button>
<span class="tabular-nums px-1">${year} 年 ${month} 月</span>
<button type="button" id="calNextMonthBtn" class="px-1 hover:text-pink-400 transition" title="下個月">›</button>
</div>
<button type="button" id="calTodayBtn" class="tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold transition ${isDarkC ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-purple-100' : 'bg-white border border-pink-100 text-[#6B7280] hover:bg-pink-50'}">今天</button>
</div>
<button type="button" id="calOpenPayrollRulesBtn" class="tap-scale text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap transition ${isDarkC ? 'bg-white/10 hover:bg-white/15 text-pink-200 border border-white/15' : 'bg-pink-50 hover:bg-pink-100 text-pink-600 border border-pink-100'}">🇲🇴 薪資規則</button>
</div>
<div>
<div class="text-[11px] font-bold ${isDarkC ? 'text-purple-200/70' : 'text-[#6B7280]'}">本月淨結餘 (${base})</div>
<div class="bm-amount-transition text-[32px] font-black tabular-nums tracking-tight leading-tight whitespace-nowrap mt-0.5 ${mNet < 0 ? (isDarkC ? 'text-rose-300' : 'text-[#F43F5E]') : (isDarkC ? 'text-white' : 'text-[#1E1B2E]')}">${formatMoneyRich(mNet, base, false, true)}</div>
</div>
<div class="ledger-hairline w-full"></div>
<div class="flex items-center gap-3 flex-wrap">
<div class="inline-flex items-center gap-1.5">
<span class="text-[11px] font-semibold ${isDarkC ? 'text-purple-200/70' : 'text-slate-500'}">收入</span>
<span class="ledger-inc-pill px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums">+${formatMoney(mInc, base)}</span>
</div>
<div class="inline-flex items-center gap-1.5">
<span class="text-[11px] font-semibold ${isDarkC ? 'text-purple-200/70' : 'text-slate-500'}">支出</span>
<span class="ledger-exp-pill px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums">-${formatMoney(mExp, base)}</span>
</div>
</div>
</div>

<!-- Calendar Payroll & 3-Stage Fixed Expenses Summary Bar -->
<button type="button" id="calJumpPaydaySummaryBtn" data-cal-jump-payday="${calPayroll.payday}" class="bm-sys-card tap-scale w-full text-left rounded-[22px] p-3.5 space-y-1.5 transition">
  <div class="flex items-center justify-between gap-2">
    <span class="text-[11px] font-extrabold ${isDarkC ? 'text-white' : 'text-[#2d1b2e]'}">💰 ${year}年${month}月 ${calExpenses.total > 0 ? '薪資與固定支出試算' : '薪資試算'}（${calPayroll.payday.slice(5)} 發薪）</span>
    <span class="text-[9.5px] font-bold px-2 py-0.5 rounded-full shrink-0 ${calExpenses.stage > 0 ? (isDarkC ? 'bg-pink-500/20 text-pink-200' : 'bg-pink-50 text-pink-600') : (isDarkC ? 'bg-white/10 text-slate-300' : 'bg-slate-100 text-slate-500')}">${calExpenses.stage > 0 ? `階段 ${calExpenses.stage}` : '2027-01 起算支出'}</span>
  </div>
  <div class="text-[12px] font-black tabular-nums flex items-center flex-wrap gap-x-1.5 gap-y-0.5 ${isDarkC ? 'text-purple-100' : 'text-slate-800'}">
    ${calExpenses.total > 0 ? `
    <span>實領 <b class="${isDarkC ? 'text-emerald-300' : 'text-emerald-600'}">${formatMoney(calPayroll.netSalary, 'MOP')}</b></span>
    <span class="opacity-50">−</span>
    <span>固定/分期 <b class="${isDarkC ? 'text-rose-300' : 'text-rose-500'}">${formatMoney(calExpenses.total, 'MOP')}</b></span>
    <span class="opacity-50">=</span>
    <span>可用淨結餘 <b class="${calAvailableNetMop >= 0 ? (isDarkC ? 'text-pink-300' : 'text-pink-600') : 'text-rose-500'}">${formatMoney(calAvailableNetMop, 'MOP')}</b></span>
    ` : `
    <span>實領淨額 <b class="${isDarkC ? 'text-emerald-300' : 'text-emerald-600'}">${formatMoney(calPayroll.netSalary, 'MOP')}</b></span>
    <span class="text-[10.5px] font-semibold ${isDarkC ? 'text-purple-200/65' : 'text-slate-400'}">· 本月不計固定支出</span>
    `}
  </div>
  <div class="text-[10px] tabular-nums flex items-center justify-between gap-2 flex-wrap ${isDarkC ? 'text-slate-400' : 'text-slate-500'}">
    <span>底薪 ${formatMoney(calPayroll.baseSalary, 'MOP')}${calPayroll.holidayCount > 0 ? ` · 3工 ${calPayroll.holidayCount} 日 (+${formatMoney(calPayroll.triplePayExtra, 'MOP')})` : ''} · 扣除 ${formatMoney(calPayroll.totalDeduction, 'MOP')}</span>
    ${calExpenses.total > 0 ? (!expPostedNow ? `<span class="font-bold ${isDarkC ? 'text-amber-300' : 'text-amber-700'}">尚待入帳支出</span>` : `<span class="font-bold ${isDarkC ? 'text-emerald-300' : 'text-emerald-600'}">✓ 固定支出已記</span>`) : ''}
  </div>
</button>

<div class="ledger-surface-card rounded-[24px] p-3.5 space-y-2">
<div class="grid grid-cols-7 gap-1 text-center text-[10px] font-bold pb-1 ${isDarkC ? 'text-purple-200/65' : 'text-slate-400'}">
<span class="text-rose-400">日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span class="text-rose-400">六</span>
</div>
<div class="grid grid-cols-7 gap-1">
${cells.join('')}
</div>
<div class="flex items-center justify-between pt-2 border-t ${isDarkC ? 'border-white/10 text-purple-200/70' : 'border-pink-100/70 text-slate-400'} text-[10px] flex-wrap gap-1">
<span class="font-bold ${isDarkC ? 'text-emerald-300' : 'text-emerald-600'}">🌿 本月 ${zeroSpendDays} 零消費日 · 3工 ${calPayroll.holidayCount} 天</span>
<div class="flex items-center gap-2">
<span class="inline-flex items-center gap-0.5">💰發薪</span>
<span class="inline-flex items-center gap-0.5 ${isDarkC ? 'text-fuchsia-300' : 'text-pink-600'}">3工假日</span>
</div>
</div>
</div>

</div>
<div class="md:col-span-5 min-w-0 pb-10">
<div class="ledger-surface-card rounded-[24px] p-4 space-y-2">
<div class="flex items-center justify-between gap-2 pb-2 border-b ${isDarkC ? 'border-white/10' : 'border-pink-100/70'}">
<div>
<div class="text-xs font-extrabold ${isDarkC ? 'text-white' : 'text-[#2d1629]'}">${selDayLabel}</div>
<div class="text-[10px] tabular-nums mt-0.5 ${isDarkC ? 'text-purple-200/65' : 'text-slate-400'}">
收入 +${formatMoney(selInfo.inc, base)} · 支出 -${formatMoney(selInfo.exp, base)} · 淨額 <span class="font-bold ${selNet >= 0 ? (isDarkC ? 'text-emerald-300' : 'text-emerald-600') : (isDarkC ? 'text-rose-300' : 'text-rose-500')}">${fmtSignedBase(selNet)}</span>
</div>
</div>
<button type="button" id="calAddForDayBtn" data-cal-add-date="${selDate}" class="bm-primary-pill tap-scale px-3 py-1.5 rounded-full text-white text-[10px] font-bold shadow-xs shrink-0">+ 補記這天</button>
</div>
${selDayRuleBannerHtml}
<div>${dayItemsHtml}</div>
</div>
</div>
</div>
`;
}

function renderLedger(container) {
const isDarkL = !!(state.theme && state.theme.darkMode);
const subSeg = `
<div class="v6-seg-bar grid grid-cols-3 gap-1 p-1 rounded-2xl">
<button type="button" data-ledger-subtab="tx" class="py-1.5 rounded-xl text-xs font-bold transition ${state.ledgerSubTab === 'tx' ? (isDarkL ? 'bg-white/15 text-white shadow-sm' : 'bg-white text-pink-600 shadow-sm') : (isDarkL ? 'text-purple-200/75 hover:text-white' : 'text-slate-500 hover:text-slate-800')}">收支明細</button>
<button type="button" data-ledger-subtab="calendar" class="py-1.5 rounded-xl text-xs font-bold transition ${state.ledgerSubTab === 'calendar' ? (isDarkL ? 'bg-white/15 text-white shadow-sm' : 'bg-white text-pink-600 shadow-sm') : (isDarkL ? 'text-purple-200/75 hover:text-white' : 'text-slate-500 hover:text-slate-800')}">收支月曆</button>
<button type="button" data-ledger-subtab="budget" class="py-1.5 rounded-xl text-xs font-bold transition ${state.ledgerSubTab === 'budget' ? (isDarkL ? 'bg-white/15 text-white shadow-sm' : 'bg-white text-pink-600 shadow-sm') : (isDarkL ? 'text-purple-200/75 hover:text-white' : 'text-slate-500 hover:text-slate-800')}">預算與訂閱</button>
</div>
`;
if (state.ledgerSubTab === 'calendar') {
renderLedgerCalendar(container, subSeg);
return;
}
if (state.ledgerSubTab === 'budget') {
renderBudget(container, subSeg);
return;
}
const base = state.baseCurrency;
const activeYm = getActiveMonthKey();
const fmtSigned = (n) => `${n < 0 ? '-' : (n > 0 ? '+' : '')}${formatMoney(Math.abs(n), base)}`;
const todayIso = getLocalIsoDate();
const yestDate = new Date();
yestDate.setDate(yestDate.getDate() - 1);
const yestIso = getLocalIsoDate(yestDate);

const monthBaseList = state.transactions.filter(tx => {
  if (!state.ledgerAllMonths && !(tx.date || '').startsWith(activeYm)) return false;
  return true;
});
const catTotalsMap = {};
let periodTotalExp = 0;
monthBaseList.forEach(t => {
  if (t.type === 'expense') {
    const v = convertTxAmount(t, base);
    catTotalsMap[t.category] = (catTotalsMap[t.category] || 0) + v;
    periodTotalExp += v;
  }
});
const topCats = Object.entries(catTotalsMap).sort((a, b) => b[1] - a[1]).slice(0, 3);
const catColors = ['#f472b6', '#a78bfa', '#38bdf8'];

const filtered = monthBaseList.filter(tx => {
  if (state.ledgerFilterType !== 'all' && tx.type !== state.ledgerFilterType) return false;
  if (state.ledgerFilterCurrency !== 'all' && tx.currency !== state.ledgerFilterCurrency) return false;
  if (state.ledgerFilterCategory && tx.category !== state.ledgerFilterCategory) return false;
  if (state.ledgerFilterTag && tx.moodTag !== state.ledgerFilterTag) return false;
  if (state.ledgerSearch.trim()) {
    const q = state.ledgerSearch.trim().toLowerCase();
    const match = (tx.note || '').toLowerCase().includes(q) || tx.category.toLowerCase().includes(q) || (tx.methodLabel || '').toLowerCase().includes(q);
    if (!match) return false;
  }
  return true;
});

let filtInc = 0, filtExp = 0;
const groups = {};
filtered.forEach(t => {
  const v = convertTxAmount(t, base);
  if (t.type === 'income') filtInc += v;
  else if (t.type === 'expense') filtExp += v;
  const dKey = t.date || '未知日期';
  if (!groups[dKey]) groups[dKey] = { items: [], net: 0, exp: 0, inc: 0 };
  groups[dKey].items.push(t);
  if (t.type === 'income') { groups[dKey].net += v; groups[dKey].inc += v; }
  else if (t.type === 'expense') { groups[dKey].net -= v; groups[dKey].exp += v; }
});
const filtNet = filtInc - filtExp;
const sortedDates = Object.keys(groups).sort((a, b) => b.localeCompare(a));
const weekShort = ['日', '一', '二', '三', '四', '五', '六'];
const formatDateGroupHeader = (dStr) => {
  const d = new Date(dStr + 'T00:00:00');
  if (isNaN(d.getTime())) return dStr;
  const prefix = dStr === todayIso ? '今天 ' : (dStr === yestIso ? '昨天 ' : '');
  return `${prefix}${d.getMonth() + 1}月${d.getDate()}日 (${weekShort[d.getDay()]})`;
};

const renderTxRow = (tx) => {
  const isExp = tx.type === 'expense';
  const isTrf = tx.type === 'transfer';
  const isCal = !!(tx.isCalibration || tx.category === '餘額校準');
  const calPos = (Number(tx.calibrationDelta) || 0) >= 0;
  const converted = convertTxAmount(tx, base);
  const amtCls = isCal
    ? (calPos ? (isDarkL ? 'text-emerald-300' : 'text-emerald-600') : (isDarkL ? 'text-rose-300' : 'text-rose-500'))
    : (isTrf
      ? (isDarkL ? 'text-indigo-300' : 'text-indigo-600')
      : (isExp ? (isDarkL ? 'text-white' : 'text-[#2d1629]') : (isDarkL ? 'text-emerald-300' : 'text-emerald-600')));
  const sign = isCal ? (calPos ? '+' : '-') : (isTrf ? '' : (isExp ? '-' : '+'));
  const subParts = [tx.category];
  if (tx.methodLabel) subParts.push(tx.methodLabel);
  if (tx.time) subParts.push(tx.time);
  return `
  <div class="ledger-tx-row py-3 px-1 flex items-center justify-between gap-2.5 transition">
    <button type="button" data-edit-tx="${tx.id}" class="flex items-center gap-3 min-w-0 flex-1 text-left group">
      ${getBespokeCatIcon(tx.category, tx.type)}
      <div class="min-w-0 flex-1">
        <div class="text-[13px] font-extrabold leading-snug truncate ${isDarkL ? 'text-white' : 'text-[#2d1629]'}">${tx.note || tx.category}</div>
        <div class="flex items-center gap-1.5 mt-0.5 flex-wrap">
          <span class="text-[11px] font-medium truncate ${isDarkL ? 'text-purple-200/65' : 'text-slate-400'}">${subParts.join(' · ')}</span>
          ${tx.moodTag ? `<span class="text-[9px] px-1.5 py-0.5 rounded-full font-bold ${isDarkL ? 'bg-purple-500/20 text-purple-200' : 'bg-purple-50 text-purple-600'}">${tx.moodTag}</span>` : ''}
          ${Number(tx.rebate) > 0 ? `<span class="text-[9px] px-1.5 py-0.5 rounded-full font-bold ${isDarkL ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-50 text-emerald-700'}">省 ${formatMoney(tx.rebate, tx.currency)}</span>` : ''}
        </div>
      </div>
    </button>
    <div class="flex items-center gap-1.5 shrink-0">
      <div class="text-right">
        <div class="text-[14px] font-black tabular-nums tracking-tight ${amtCls}">${sign}${formatMoney(tx.amount, tx.currency)}</div>
        ${tx.currency !== base ? `<div class="text-[9px] tabular-nums ${isDarkL ? 'text-purple-200/55' : 'text-slate-400'}">≈ ${formatMoney(converted, base)}${tx.lockedRates ? ' 🔒' : ''}</div>` : ''}
      </div>
      <div class="flex items-center gap-0.5 pl-0.5">
        <button type="button" data-repeat-tx="${tx.id}" class="tap-scale px-1.5 py-0.5 rounded-full text-[9px] font-bold transition ${isDarkL ? 'bg-white/10 hover:bg-white/15 text-pink-300' : 'bg-pink-50 hover:bg-pink-100 text-pink-600'}" title="再記一筆相同紀錄">+1</button>
        <button type="button" data-delete-tx="${tx.id}" class="p-1 rounded-full transition ${isDarkL ? 'text-purple-200/40 hover:text-rose-400 hover:bg-rose-500/15' : 'text-slate-300 hover:text-rose-500 hover:bg-rose-50'}" title="刪除紀錄">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    </div>
  </div>
  `;
};

const isAmountSort = state.ledgerSort === 'amount';
const listHtml = !filtered.length ? `
<div class="ledger-surface-card text-center py-10 px-4 rounded-[24px] space-y-2.5">
  <img src="${getMascotAvatarUrl()}" alt="布可兔" class="w-14 h-14 rounded-full mx-auto object-cover ring-2 ring-pink-200/70 shadow-xs" />
  <div class="text-xs font-extrabold ${isDarkL ? 'text-white' : 'text-slate-700'}">這頁手帳還是空白的 ✨</div>
  <div class="text-[11px] ${isDarkL ? 'text-purple-200/65' : 'text-slate-400'}">點上方「+ 記一筆」或清除篩選條件即可查看紀錄</div>
</div>
` : (isAmountSort ? `
<div class="space-y-2 pb-4">
  <div class="px-1 flex items-center justify-between text-[11px]">
    <span class="font-extrabold ${isDarkL ? 'text-white' : 'text-[#2d1629]'}">🏆 依金額由高到低（${filtered.length} 筆）</span>
    <span class="${isDarkL ? 'text-purple-200/60' : 'text-slate-400'}">點任一筆可編輯</span>
  </div>
  <div class="px-1">${[...filtered].sort((a, b) => convertTxAmount(b, base) - convertTxAmount(a, base)).map(renderTxRow).join('')}</div>
</div>
` : `
<div class="space-y-4 pb-6">
  ${sortedDates.map(dKey => {
    const g = groups[dKey];
    const headerLabel = formatDateGroupHeader(dKey);
    const daySummaryText = g.exp > 0 ? `支出 ${formatMoney(g.exp, base)}` : `收入 +${formatMoney(g.inc, base)}`;
    return `
    <div class="space-y-1">
      <div class="px-1 flex items-center justify-between gap-2">
        <span class="text-[12px] font-extrabold tracking-tight ${isDarkL ? 'text-purple-100' : 'text-[#3b2035]'}">${headerLabel}</span>
        <span class="text-[11px] font-bold tabular-nums ${isDarkL ? 'text-purple-200/65' : 'text-slate-400'}">${daySummaryText}</span>
      </div>
      <div class="px-0.5">${g.items.map(renderTxRow).join('')}</div>
    </div>
    `;
  }).join('')}
</div>
`);

const cnyExp = filtered.filter(t => t.type === 'expense' && t.currency === 'CNY').reduce((s, t) => s + t.amount, 0);
const mopToCny = ((state.rates?.CNY || 6.6612) / (state.rates?.MOP || 8.0982)).toFixed(3);
const ymDisplay = activeYm.replace('-', ' / ');

// Weekly Buckie Review calculations (preserved for weekly poster card)
const nowD = new Date();
const dayMs = 86400000;
const todayIsoL = getLocalIsoDate(nowD);
const todayMid = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate()).getTime();
let thisWeekExp = 0, lastWeekExp = 0, thisWeekCount = 0, todayExpLedger = 0;
const activeDays = new Set();
const loggedDays7 = new Set();
let maxTx = null, maxTxVal = 0;
(state.transactions || []).forEach(tx => {
  if (!tx.date) return;
  const tMs = new Date(tx.date + 'T00:00:00').getTime();
  if (isNaN(tMs)) return;
  const diffD = Math.floor((todayMid - tMs) / dayMs);
  if (diffD >= 0 && diffD < 7) loggedDays7.add(tx.date);
  if (tx.type !== 'expense') return;
  const v = convertTxAmount(tx, base);
  if (tx.date === todayIsoL) todayExpLedger += v;
  if (diffD >= 0 && diffD < 7) {
    thisWeekExp += v;
    thisWeekCount += 1;
    activeDays.add(tx.date);
    if (v > maxTxVal) { maxTxVal = v; maxTx = tx; }
  } else if (diffD >= 7 && diffD < 14) {
    lastWeekExp += v;
  }
});
const zeroDays = Math.max(0, 7 - activeDays.size);
const deltaPct = lastWeekExp > 0 ? Math.round(((thisWeekExp - lastWeekExp) / lastWeekExp) * 100) : 0;
const weekSavedBase = Math.max(0, lastWeekExp - thisWeekExp);
const monthRebateSaved = monthBaseList.reduce((s, t) => s + convertCurrency(Number(t.rebate) || 0, t.currency || 'MOP', base), 0);
const badgeSavedVal = weekSavedBase > 0 ? weekSavedBase : monthRebateSaved;
const deltaText = lastWeekExp > 0
  ? (deltaPct <= 0 ? `較上週省下 ${Math.abs(deltaPct)}%` : `較上週增加 +${deltaPct}%`)
  : (thisWeekCount > 0 ? `近 7 日共記帳 ${thisWeekCount} 筆` : '本週還沒有消費紀錄');
const headlineInsight = todayExpLedger > 0
  ? `本週已記 ${Math.max(1, loggedDays7.size)} 天 · 共消費 ${formatMoney(thisWeekExp, base)}`
  : `✨ 今日目前零消費 · 近 7 日守住 ${zeroDays} 天`;
const quote = thisWeekCount === 0
  ? '新的一週剛開始，用一句話秒記輕鬆維持好習慣吧！'
  : (todayExpLedger === 0 ? `今日目前零消費！近 7 日守住 ${zeroDays} 天，荷包君超開心。` : (deltaPct <= 0 && lastWeekExp > 0 ? '本週花費比上週更克制，穩穩往目標前進中！' : `本週已記 ${Math.max(1, loggedDays7.size)} 天，最高消費是「${maxTx ? (maxTx.note || maxTx.category) : ''}」，持續掌握現金流！`));
window.__buckieWeeklyStats = {
  rangeLabel: '近 7 日復盤',
  nickName: (state.theme && state.theme.nickname) || '雄力',
  thisWeekStr: formatMoney(thisWeekExp, base),
  deltaPct,
  deltaText,
  zeroDays,
  txCount: thisWeekCount,
  maxTxLabel: maxTx ? `${(maxTx.note || maxTx.category).slice(0, 10)} · ${formatMoney(maxTxVal, base)}` : '尚無消費',
  quote
};

const allTags = [...new Set((state.transactions || []).map(t => t.moodTag).filter(Boolean))];
const activeTag = state.ledgerFilterTag || '';

container.innerHTML = `
${subSeg}
<div class="flex items-center justify-end px-0.5 -mt-1">
  <button type="button" id="ledgerPullPendingBtn" class="tap-scale inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${isDarkL ? 'bg-white/10 hover:bg-white/15 text-purple-100 border border-white/15' : 'bg-white/80 hover:bg-pink-50 text-slate-600 border border-pink-100/90 shadow-2xs'}">🔄 同步背景帳單</button>
</div>
${renderLedgerRulePromptsHtml(isDarkL)}
<div class="space-y-4 md:space-y-0 md:grid md:grid-cols-12 md:gap-5 items-start">
  <div class="md:col-span-5 space-y-3.5 min-w-0">
    <!-- 1. De-noised Net Balance Hero Card -->
    <div class="ledger-hero-card rounded-[24px] p-5 space-y-3.5">
      <div class="flex items-center justify-between gap-2">
        <div class="inline-flex items-center gap-1.5 text-[12px] font-bold ${isDarkL ? 'text-purple-200/80' : 'text-slate-500'}">
          <span class="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.7)]"></span>
          <span>${state.ledgerAllMonths ? '期間淨結餘' : '本月淨結餘'} (${base})</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <div class="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold ${isDarkL ? 'bg-white/10 border border-white/15 text-purple-100' : 'bg-pink-50/80 border border-pink-100/90 text-slate-700'}">
            <button type="button" id="ledgerPrevMonthBtn" class="px-1 hover:text-pink-400 transition" title="上個月">‹</button>
            <span class="tabular-nums px-0.5">${state.ledgerAllMonths ? '全部' : ymDisplay}</span>
            <button type="button" id="ledgerNextMonthBtn" class="px-1 hover:text-pink-400 transition" title="下個月">›</button>
          </div>
          <button type="button" id="ledgerAllMonthsBtn" class="px-2 py-0.5 rounded-full text-[10px] font-bold transition ${state.ledgerAllMonths ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white' : (isDarkL ? 'bg-white/10 text-purple-200/80 hover:bg-white/15' : 'bg-slate-100 text-slate-500 hover:bg-slate-200')}">${state.ledgerAllMonths ? '單月' : '全部'}</button>
        </div>
      </div>

      <!-- Giant High-Contrast Tabular Net Amount -->
      <div class="pt-0.5">
        <div class="bm-amount-transition text-[36px] leading-none font-black tabular-nums tracking-tight ${filtNet < 0 ? (isDarkL ? 'text-rose-300' : 'text-[#F43F5E]') : (isDarkL ? 'text-white' : 'text-[#1E1B2E]')}">${formatMoneyRich(filtNet, base, false, true)}</div>
      </div>

      <!-- Single Crisp Hairline Divider -->
      <div class="ledger-hairline w-full"></div>

      <!-- Clean Side-by-Side Income & Expense Soft Pills -->
      <div class="flex items-center gap-3 flex-wrap">
        <div class="inline-flex items-center gap-1.5">
          <span class="text-[11px] font-semibold ${isDarkL ? 'text-purple-200/70' : 'text-slate-500'}">收入</span>
          <span class="ledger-inc-pill px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums">+${formatMoney(filtInc, base)}</span>
        </div>
        <div class="inline-flex items-center gap-1.5">
          <span class="text-[11px] font-semibold ${isDarkL ? 'text-purple-200/70' : 'text-slate-500'}">支出</span>
          <span class="ledger-exp-pill px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums">-${formatMoney(filtExp, base)}</span>
        </div>
      </div>

      ${cnyExp > 0 ? `
      <div class="text-[10px] ${isDarkL ? 'text-purple-200/60' : 'text-slate-400'} tabular-nums">
        🇲🇴↔🇨🇳 北上消費 <b class="${isDarkL ? 'text-purple-100' : 'text-slate-600'}">${formatMoney(cnyExp, 'CNY')}</b> · 1 MOP ≈ ${mopToCny} CNY
      </div>` : ''}
    </div>

    <!-- 2. Unified h-8 Frosted Glass Search & Filter Row -->
    <div class="space-y-2">
      <div class="flex items-center gap-1.5">
        <div class="relative flex-1 min-w-0">
          <i data-lucide="search" class="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${isDarkL ? 'text-purple-200/55' : 'text-slate-400'}"></i>
          <input id="ledgerSearchInput" type="text" value="${state.ledgerSearch}" placeholder="搜尋交易及類別..." class="ledger-search-input compact-pill-input w-full h-8 pl-8 pr-3 rounded-full text-[11px] font-medium focus:outline-none focus:ring-2 focus:ring-pink-300/70" />
        </div>
        <button type="button" id="ledgerAddBtn" class="bm-primary-pill tap-scale h-8 px-3.5 rounded-full text-white text-[11px] font-bold inline-flex items-center justify-center gap-1 shrink-0 whitespace-nowrap transition">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i><span>記一筆</span>
        </button>
        <details class="relative shrink-0">
          <summary class="ledger-ctrl-btn tap-scale list-none cursor-pointer w-8 h-8 rounded-full inline-flex items-center justify-center text-xs font-extrabold transition" title="帳單 CSV 匯入／匯出">⋯</summary>
          <div class="absolute right-0 mt-1.5 w-32 rounded-2xl p-1.5 shadow-xl z-20 space-y-1 ${isDarkL ? 'bg-[#1a132c]/95 border border-white/15 backdrop-blur-xl' : 'bg-white/95 border border-pink-100 backdrop-blur-xl'}">
            <label for="importCsvInput" class="tap-scale w-full px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition ${isDarkL ? 'text-purple-100 hover:bg-white/10' : 'text-slate-700 hover:bg-pink-50'}">
              <i data-lucide="file-spreadsheet" class="w-3.5 h-3.5 text-purple-400"></i><span>匯入 CSV</span>
              <input id="importCsvInput" type="file" accept=".csv,text/csv" class="hidden" />
            </label>
            <button type="button" id="exportLedgerCsvBtn" class="tap-scale w-full px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition ${isDarkL ? 'text-emerald-300 hover:bg-white/10' : 'text-emerald-700 hover:bg-emerald-50'}">
              <i data-lucide="download" class="w-3.5 h-3.5"></i><span>匯出 CSV</span>
            </button>
          </div>
        </details>
      </div>

      <div class="flex items-center justify-between gap-1.5 flex-wrap">
        <div class="ledger-type-pills h-8 inline-flex items-center rounded-full p-0.5 text-[11px]">
          ${['all:全部', 'expense:支出', 'income:收入', 'transfer:轉帳'].map(item => {
            const [val, label] = item.split(':');
            const active = state.ledgerFilterType === val;
            return `<button type="button" data-filter-type="${val}" class="ledger-type-pill tap-scale px-2.5 h-7 inline-flex items-center justify-center rounded-full font-bold whitespace-nowrap transition ${active ? 'is-active' : ''}">${label}</button>`;
          }).join('')}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" id="ledgerSortBtn" class="ledger-ctrl-btn tap-scale h-8 px-2.5 rounded-full text-[11px] leading-none font-bold inline-flex items-center justify-center whitespace-nowrap transition">${isAmountSort ? '金額高→低' : '最新優先'}</button>
          <select id="ledgerCurrencySelect" class="compact-pill-select h-8 px-2.5 rounded-full text-[11px] leading-none font-bold align-middle">
            <option value="all" ${state.ledgerFilterCurrency === 'all' ? 'selected' : ''}>全部幣別</option>
            <option value="MOP" ${state.ledgerFilterCurrency === 'MOP' ? 'selected' : ''}>MOP</option>
            <option value="HKD" ${state.ledgerFilterCurrency === 'HKD' ? 'selected' : ''}>HKD</option>
            <option value="USD" ${state.ledgerFilterCurrency === 'USD' ? 'selected' : ''}>USD</option>
            <option value="CNY" ${state.ledgerFilterCurrency === 'CNY' ? 'selected' : ''}>CNY</option>
          </select>
        </div>
      </div>

      ${(topCats.length || allTags.length || activeTag) ? `
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
        ${topCats.map(([cat, amt], i) => {
          const pct = periodTotalExp > 0 ? Math.round((amt / periodTotalExp) * 100) : 0;
          const activeCat = state.ledgerFilterCategory === cat;
          return `<button type="button" data-ledger-cat="${activeCat ? '' : cat}" class="tap-scale shrink-0 h-7 px-2.5 rounded-full border text-[10px] font-bold inline-flex items-center gap-1 transition ${activeCat ? 'bg-gradient-to-r from-pink-400 to-purple-400 border-transparent text-white shadow-xs' : (isDarkL ? 'bg-white/5 border-white/15 text-purple-100 hover:bg-white/10' : 'bg-white/105 border-pink-100 text-slate-600 hover:bg-pink-50/70')}">
            <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:${activeCat ? '#fff' : catColors[i % catColors.length]}"></span>
            <span>${cat}</span>
            <span class="tabular-nums opacity-70">${pct}%</span>
          </button>`;
        }).join('')}
        ${state.ledgerFilterCategory ? `<button type="button" data-ledger-cat="" class="shrink-0 text-[10px] font-bold text-pink-500 px-1.5">清除 ✕</button>` : ''}
        ${allTags.map(tg => `<button type="button" data-ledger-tag="${activeTag === tg ? '' : tg}" class="tap-scale shrink-0 h-7 px-2.5 rounded-full text-[10px] font-bold border transition ${activeTag === tg ? 'bg-purple-500 border-purple-500 text-white' : (isDarkL ? 'bg-purple-500/15 border-purple-400/25 text-purple-200' : 'bg-purple-50/90 border-purple-100 text-purple-600')}">#${tg}</button>`).join('')}
      </div>
      ` : ''}
      ${activeTag ? `<div class="rounded-2xl px-3 py-1.5 flex items-center justify-between text-[10px] ${isDarkL ? 'bg-purple-500/15 border border-purple-400/25 text-purple-100' : 'bg-purple-50/70 border border-purple-100 text-purple-700'}"><span class="font-bold">🏷️ ${activeTag} · 共 ${filtered.length} 筆</span><span class="font-extrabold tabular-nums">支出 -${formatMoney(filtExp, base)}</span></div>` : ''}
    </div>

    <!-- 3. Slimmed-Down Buckie Weekly Review Horizontal Frosted Strip -->
    <div class="ledger-weekly-strip rounded-[22px] px-3.5 py-2.5 flex items-center justify-between gap-2.5">
      <div class="flex items-center gap-2.5 min-w-0 flex-1">
        <img src="${getMascotAvatarUrl()}" alt="${getMascotName()}" class="w-10 h-10 rounded-full object-cover shrink-0 ${isDarkL ? 'ring-2 ring-pink-400/40' : 'ring-2 ring-pink-100 shadow-xs'}" />
        <div class="min-w-0 flex-1 space-y-1">
          <div class="text-[12px] font-extrabold leading-tight truncate ${isDarkL ? 'text-white' : 'text-[#2d1629]'}">${headlineInsight}</div>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${badgeSavedVal > 0
              ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold tabular-nums shadow-xs">省 ${formatMoney(badgeSavedVal, base)}</span>`
              : (todayExpLedger > 0
                ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${isDarkL ? 'bg-pink-500/20 text-pink-200 border border-pink-400/30' : 'bg-pink-100 text-pink-700'}">今日已支出 ${formatMoney(todayExpLedger, base)}</span>`
                : `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${isDarkL ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' : 'bg-emerald-500 text-white'}">今日零消費 ✨</span>`)}
            <span class="text-[10px] font-medium tabular-nums truncate ${isDarkL ? 'text-purple-200/65' : 'text-slate-400'}">${todayExpLedger > 0 ? `近 7 日 ${thisWeekCount} 筆` : `近 7 日 ${formatMoney(thisWeekExp, base)}`}</span>
          </div>
        </div>
      </div>
      <button type="button" id="exportWeeklyReportCardBtn" class="tap-scale h-7 px-2.5 rounded-full text-[10px] font-bold shrink-0 whitespace-nowrap inline-flex items-center gap-1 transition ${isDarkL ? 'bg-white/10 hover:bg-white/20 text-pink-200 border border-white/15' : 'bg-pink-50 hover:bg-pink-100 text-pink-600 border border-pink-100'}">
        <span>週報圖卡</span><span class="opacity-70">›</span>
      </button>
    </div>
  </div>

  <!-- 4. Magazine-Style Grouped Transaction List -->
  <div class="md:col-span-7 min-w-0">${listHtml}</div>
</div>
`;
}
function renderBudget(container, prefixHtml = '') {
const { monthExpense, budgetLimit } = getTotals();
const base = state.baseCurrency;
const isDark = !!(state.theme && state.theme.darkMode);
const activeYm = getActiveMonthKey();
const activeMonthNum = Number(activeYm.split('-')[1]) || (new Date().getMonth() + 1);
const activeYearNum = Number(activeYm.split('-')[0]) || new Date().getFullYear();
const daysInMonth = new Date(activeYearNum, activeMonthNum, 0).getDate();
const nowDate = new Date();
const isCurrentMonth = nowDate.getFullYear() === activeYearNum && (nowDate.getMonth() + 1) === activeMonthNum;
const daysLeft = isCurrentMonth ? Math.max(1, daysInMonth - nowDate.getDate() + 1) : daysInMonth;
const todayDay = nowDate.getDate();

const pct = budgetLimit > 0 ? Math.round((monthExpense / budgetLimit) * 100) : 0;
const clampedPct = Math.min(100, pct);
const remaining = budgetLimit - monthExpense;
const dailyRemain = remaining > 0 ? Math.round(remaining / daysLeft) : 0;

const expenseCats = getExpenseCategoryObjs();
const catBudgetSumMOP = expenseCats.reduce((sum, cat) => sum + ((state.categoryBudgetsMOP && state.categoryBudgetsMOP[cat.name]) || 2000), 0);
const catBudgetSumBase = convertCurrency(catBudgetSumMOP, 'MOP', base);
const showBudgetEditor = !!state.budgetEditOpen || budgetLimit <= 0;

const budgetPresets = [
  { label: `對齊分類 (${Math.round(catBudgetSumMOP / 1000 * 10) / 10}k)`, val: catBudgetSumMOP, special: true },
  { label: '8k', val: 8000 },
  { label: '12k', val: 12000 },
  { label: '15k', val: 15000 },
  { label: '20k', val: 20000 }
];

const catCardsHtml = expenseCats.map(cat => {
  const spentMOP = state.transactions
    .filter(t => t.type === 'expense' && t.category === cat.name && (t.date || '').startsWith(activeYm))
    .reduce((sum, t) => sum + convertCurrency(t.amount, t.currency, 'MOP'), 0);
  const capMOP = (state.categoryBudgetsMOP && state.categoryBudgetsMOP[cat.name]) || 2000;
  const spentBase = convertCurrency(spentMOP, 'MOP', base);
  const capBase = convertCurrency(capMOP, 'MOP', base);
  const remBase = capBase - spentBase;
  const cpct = capMOP > 0 ? Math.min(100, Math.round((spentMOP / capMOP) * 100)) : 0;
  const barCls = cpct >= 100 ? 'bg-rose-500' : (cpct >= 80 ? 'bg-amber-400' : 'bg-gradient-to-r from-pink-400 to-purple-400');
  const pctCls = cpct >= 100
    ? (isDark ? 'bg-rose-500/20 text-rose-300' : 'bg-rose-100 text-rose-700')
    : (cpct >= 80
      ? (isDark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-700')
      : (isDark ? 'bg-pink-500/15 text-pink-300' : 'bg-pink-50 text-pink-600'));
  return `
  <button type="button" data-edit-cat-budget="${cat.name}" class="budget-cat-card tap-scale text-left rounded-[20px] p-3.5 flex flex-col justify-between gap-2.5 transition ${isDark ? 'bg-white/5 border border-white/10 hover:border-white/20' : 'card-soft'}">
    <div class="flex items-start justify-between gap-2">
      ${getBespokeCatIcon(cat.name, 'expense')}
      <div class="flex items-center gap-1 shrink-0">
        <span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${pctCls}">${cpct}%</span>
        <span class="w-5 h-5 rounded-full flex items-center justify-center ${isDark ? 'bg-white/10 text-slate-400' : 'bg-slate-100/80 text-slate-400'}"><i data-lucide="sliders-horizontal" class="w-2.5 h-2.5"></i></span>
      </div>
    </div>
    <div class="min-w-0">
      <div class="text-xs font-extrabold truncate ${isDark ? 'text-white' : 'text-slate-900'}">${cat.name}</div>
      <div class="text-[12px] font-black tabular-nums mt-0.5 truncate ${isDark ? 'text-purple-100' : 'text-slate-800'}">${formatMoney(spentBase, base)}</div>
      <div class="text-[10px] tabular-nums truncate ${isDark ? 'text-slate-400' : 'text-slate-400'}">上限 ${formatMoney(capBase, base)}</div>
    </div>
    <div class="space-y-1">
      <div class="h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-pink-100/70'}">
        <div class="h-full rounded-full transition-all ${barCls}" style="width:${cpct}%"></div>
      </div>
      <div class="text-[9px] font-semibold tabular-nums truncate ${remBase < 0 ? (isDark ? 'text-rose-300' : 'text-rose-500') : (isDark ? 'text-slate-400' : 'text-slate-400')}">
        ${remBase >= 0 ? `剩餘 ${formatMoney(remBase, base)}` : `超支 ${formatMoney(Math.abs(remBase), base)}`}
      </div>
    </div>
  </button>`;
}).join('');

// Subscriptions paid / unpaid summary for current month
const subsList = Array.isArray(state.subscriptions) ? state.subscriptions : [];
let subPaidCount = 0;
let subPaidBase = 0;
let subUnpaidCount = 0;
let subUnpaidBase = 0;
const subRowsData = subsList.map(sb => {
  const amtBase = convertCurrency(sb.amount, sb.currency, base);
  const isPaid = isSubscriptionPaidForMonth(sb, activeYm);
  if (isPaid) { subPaidCount += 1; subPaidBase += amtBase; }
  else { subUnpaidCount += 1; subUnpaidBase += amtBase; }
  const sched = getSubscriptionScheduleInfo(sb, nowDate, activeYm);
  return { sb, amtBase, isPaid, ...sched };
});

const subsHtml = subRowsData.length ? subRowsData.map(({ sb, isPaid, rawDay, viewMonthBillDay, isViewedCurrentMonth, isMonthEndClamped, diffDays }) => {
  const dayLabel = rawDay === 31
    ? `月底 (${viewMonthBillDay}日)`
    : (isMonthEndClamped ? `本月 ${viewMonthBillDay} 日` : `每月 ${rawDay} 日`);
  const dueBadge = isPaid
    ? '本月已繳 ✓'
    : (isViewedCurrentMonth
      ? (diffDays === 0
        ? (isMonthEndClamped ? `今日扣款 (${viewMonthBillDay}日)` : '今日扣款')
        : (diffDays <= 3 ? `${diffDays} 天後` : dayLabel))
      : dayLabel);
  const dueTone = isPaid
    ? (isDark ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' : 'bg-emerald-50 text-emerald-700 border-emerald-200/80')
    : (isViewedCurrentMonth && diffDays <= 3
      ? (isDark ? 'bg-rose-500/20 text-rose-300 border-rose-400/30' : 'bg-rose-50 text-rose-600 border-rose-200/80')
      : (isDark ? 'bg-purple-500/15 text-purple-200 border-purple-400/25' : 'bg-purple-50 text-purple-600 border-purple-200/70'));
  return `
  <div class="rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-pink-50/40 border border-pink-100/80'}">
    <div class="min-w-0 flex-1 cursor-pointer" data-edit-sub="${sb.id}">
      <div class="flex items-center gap-1.5">
        <span class="text-xs font-extrabold truncate ${isDark ? 'text-white' : 'text-slate-900'}">${sb.name}</span>
        <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full border shrink-0 ${dueTone}">${dueBadge}</span>
      </div>
      <div class="text-[10px] tabular-nums mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}">${formatMoney(sb.amount, sb.currency)} / 月${sb.autoPost ? ' · 自動入帳' : ''}</div>
    </div>
    <div class="flex items-center gap-1.5 shrink-0">
      <button type="button" data-log-sub="${sb.id}" class="tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${isPaid ? (isDark ? 'bg-white/10 hover:bg-white/15 text-slate-300 border border-white/15' : 'bg-white hover:bg-slate-100 text-slate-500 border border-slate-200') : 'bm-primary-pill text-white shadow-xs'}">${isPaid ? '再入帳' : '入帳'}</button>
      <button type="button" data-edit-sub="${sb.id}" class="p-1.5 rounded-full transition ${isDark ? 'text-slate-400 hover:text-purple-200 hover:bg-white/10' : 'text-slate-400 hover:text-pink-600 hover:bg-pink-50'}" title="編輯訂閱"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
      <button type="button" data-del-sub="${sb.id}" class="p-1.5 rounded-full transition ${isDark ? 'text-slate-500 hover:text-rose-400 hover:bg-rose-500/15' : 'text-slate-300 hover:text-rose-500 hover:bg-rose-50'}" title="刪除訂閱"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
    </div>
  </div>`;
}).join('') : `
<div class="rounded-2xl border border-dashed py-5 px-4 text-center space-y-1 ${isDark ? 'border-white/15 bg-white/5' : 'border-pink-200/80 bg-pink-50/25'}">
  <div class="text-xs font-bold ${isDark ? 'text-purple-100' : 'text-slate-700'}">尚無固定訂閱帳單</div>
  <div class="text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-400'}">加入房租、電話費、Netflix 或 iCloud，每月一鍵入帳</div>
</div>`;

container.innerHTML = `
${prefixHtml}
<div class="space-y-4">
  <!-- 1. Streamlined Monthly Total Budget Progress Card -->
  <div class="ledger-hero-card rounded-[24px] p-5 space-y-3.5">
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <div class="text-xs font-extrabold ${isDark ? 'text-white' : 'text-[#2d1629]'}">${activeMonthNum} 月總預算進度</div>
        <div class="text-[10px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}">${budgetLimit > 0 ? `本月尚餘 ${daysLeft} 天 · 日均可用 ${formatMoney(dailyRemain, base)}` : '尚未設定月預算，請從下方快速設定'}</div>
      </div>
      <button type="button" id="toggleBudgetEditBtn" class="tap-scale h-7 px-3 rounded-full text-[10px] font-bold whitespace-nowrap shrink-0 transition ${isDark ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-pink-200' : 'bg-pink-50 hover:bg-pink-100 border border-pink-100 text-pink-600'}">${showBudgetEditor ? '收合' : '調整預算'}</button>
    </div>

    <div class="flex items-end justify-between gap-2">
      <div class="min-w-0">
        <div class="text-[10px] font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}">${budgetLimit <= 0 ? '尚未設定目標' : (remaining >= 0 ? '剩餘可用額度' : '已超出預算')}</div>
        <div class="text-[30px] leading-tight font-black tabular-nums tracking-tight truncate ${remaining < 0 && budgetLimit > 0 ? (isDark ? 'text-rose-300' : 'text-rose-600') : (isDark ? 'text-white' : 'text-[#2d1629]')}">${budgetLimit > 0 ? formatMoney(Math.abs(remaining), base) : formatMoney(0, base)}</div>
      </div>
      <div class="text-right shrink-0">
        <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums ${pct >= 100 ? (isDark ? 'bg-rose-500/20 text-rose-300' : 'bg-rose-100 text-rose-700') : pct >= 80 ? (isDark ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-700') : (isDark ? 'bg-pink-500/20 text-pink-200' : 'bg-pink-100 text-pink-700')}">${pct}%</span>
        <div class="text-[10px] tabular-nums mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}">目標 ${formatMoney(budgetLimit, base)}</div>
      </div>
    </div>

    <div class="h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-pink-100/80'}">
      <div class="h-full rounded-full transition-all ${pct >= 100 ? 'bg-rose-500' : pct >= 80 ? 'bg-amber-400' : 'bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400'}" style="width:${clampedPct}%"></div>
    </div>

    ${showBudgetEditor ? `
    <div class="pt-3 border-t space-y-2.5 ${isDark ? 'border-white/10' : 'border-pink-100/80'}">
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        ${budgetPresets.map(p => {
          const isSel = Number(state.monthlyBudgetMOP) === Number(p.val);
          return `<button type="button" data-budget-preset="${p.val}" class="tap-scale shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold border transition whitespace-nowrap ${isSel ? 'bg-gradient-to-r from-pink-400 to-purple-400 border-transparent text-white shadow-xs' : (isDark ? 'bg-white/10 border-white/15 text-purple-100 hover:bg-white/15' : (p.special ? 'bg-purple-50 border-purple-200/80 text-purple-700 hover:bg-purple-100' : 'bg-pink-50/70 border-pink-100 text-slate-600 hover:bg-pink-100/70'))}">${p.label}</button>`;
        }).join('')}
      </div>
      <div class="flex items-center gap-2">
        <div class="flex-1 relative">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold ${isDark ? 'text-slate-400' : 'text-slate-400'}">MOP$</span>
          <input id="customBudgetInput" type="number" min="0" step="500" value="${state.monthlyBudgetMOP}" placeholder="自訂月預算" class="compact-pill-input w-full pl-12 pr-3 h-8 rounded-xl border text-xs font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-300 ${isDark ? 'bg-white/10 border-white/15 text-white' : 'border-pink-100 bg-[#FFFDF9] text-slate-800'}" />
        </div>
        <button type="button" id="applyCustomBudgetBtn" class="bm-primary-pill tap-scale h-8 px-4 rounded-full text-white text-[11px] font-bold shrink-0 whitespace-nowrap transition">套用</button>
      </div>
    </div>` : ''}
  </div>

  <!-- 2. Category Budget 2-Column Card Wall -->
  <div class="bm-sys-card rounded-[24px] p-4 space-y-3">
    <div class="flex items-center justify-between gap-2">
      <div>
        <div class="text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}">分類預算卡片牆</div>
        <div class="text-[10px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}">合計上限 ${formatMoney(catBudgetSumBase, base)} · 點擊卡片調整額度</div>
      </div>
      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${isDark ? 'bg-white/10 text-pink-200' : 'bg-pink-50 text-pink-600'}">${expenseCats.length} 類</span>
    </div>
    <div class="grid grid-cols-2 gap-2.5">${catCardsHtml}</div>
  </div>

  <!-- 3. Standalone Digital Subscriptions & Extra Monthly Bills Card -->
  <div class="bm-sys-card rounded-[24px] p-4 space-y-3">
    <div class="flex items-center justify-between gap-2">
      <div class="min-w-0">
        <div class="text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}">數位訂閱與額外月費</div>
        <div class="text-[10px] mt-0.5 tabular-nums truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}">
          ${subsList.length ? `本月待繳 ${subUnpaidCount} 筆 (${formatMoney(subUnpaidBase, base)}) · 已繳 ${subPaidCount} 筆` : '管理 iCloud、Netflix、串流等數位訂閱扣款'}
        </div>
      </div>
      <button type="button" id="openAddSubBtn" class="tap-scale h-7 px-3 rounded-full text-[10px] font-bold shrink-0 whitespace-nowrap transition ${isDark ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-pink-200' : 'bg-pink-50 hover:bg-pink-100 border border-pink-100 text-pink-600'}">+ 新增訂閱</button>
    </div>
    <div class="rounded-2xl px-3 py-2 flex items-center justify-between gap-2 text-[10px] ${isDark ? 'bg-white/5 border border-white/10 text-purple-200/75' : 'bg-pink-50/50 border border-pink-100/80 text-slate-500'}">
      <span class="truncate">🇲🇴 家用／通訊／分期已由「澳門薪資與收支規則」管理，免重複建卡</span>
      <button type="button" id="budgetOpenPayrollRulesBtn" class="tap-scale font-bold shrink-0 whitespace-nowrap ${isDark ? 'text-pink-300 hover:text-pink-200' : 'text-pink-600 hover:text-pink-700'}">查看規則 ›</button>
    </div>
    ${subsList.length ? `
    <div class="grid grid-cols-2 gap-2">
      <div class="rounded-2xl px-3 py-2 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-rose-50/55 border border-rose-100/80'}">
        <div class="text-[9px] font-semibold ${isDark ? 'text-slate-400' : 'text-rose-600/80'}">本月待繳 (${subUnpaidCount})</div>
        <div class="text-xs font-black tabular-nums mt-0.5 truncate ${isDark ? 'text-rose-300' : 'text-rose-600'}">${formatMoney(subUnpaidBase, base)}</div>
      </div>
      <div class="rounded-2xl px-3 py-2 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-emerald-50/55 border border-emerald-100/80'}">
        <div class="text-[9px] font-semibold ${isDark ? 'text-slate-400' : 'text-emerald-700/80'}">本月已繳 (${subPaidCount})</div>
        <div class="text-xs font-black tabular-nums mt-0.5 truncate ${isDark ? 'text-emerald-300' : 'text-emerald-700'}">${formatMoney(subPaidBase, base)}</div>
      </div>
    </div>` : ''}
    <div class="space-y-2">${subsHtml}</div>
  </div>
</div>
`;
}
function getBespokeHoldingIcon(h) {
const ac = (h.assetClass || '') + ' ' + (h.symbol || '');
if (/債|BOND|SGOV|TLT|現金/i.test(ac)) {
return `<div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-100 to-rose-100 border border-amber-200/80 flex items-center justify-center shrink-0 shadow-xs">
<svg class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
</div>`;
}
if (/\.HK|港股/i.test(ac)) {
return `<div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 border border-indigo-200/80 flex items-center justify-center shrink-0 shadow-xs">
<svg class="w-5 h-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><path d="M8 12h.01M16 12h.01"/></svg>
</div>`;
}
if (/ETF|VOO|QQQ|SCH|VTI|JEP/i.test(ac)) {
return `<div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 border border-emerald-200/80 flex items-center justify-center shrink-0 shadow-xs">
<svg class="w-5 h-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
</div>`;
}
return `<div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 border border-pink-200/80 flex items-center justify-center shrink-0 shadow-xs">
<svg class="w-5 h-5 text-pink-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
</div>`;
}
function getMiniSparklineSvg(positive) {
const stroke = positive ? '#10b981' : '#f43f5e';
const pts = positive ? '2,18 14,15 24,16 36,9 48,11 60,4' : '2,6 14,9 24,8 36,14 48,13 60,18';
return `<svg class="w-14 h-5 shrink-0" viewBox="0 0 62 22" fill="none"><polyline points="${pts}" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function getSavingsJarSvg(pct, idSuffix) {
const p = Math.min(100, Math.max(6, Number(pct) || 0));
const fillH = Math.round((p / 100) * 34);
const yPos = 44 - fillH;
return `<svg class="w-12 h-14 shrink-0" viewBox="0 0 48 56" fill="none">
<defs>
  <clipPath id="jarClip_${idSuffix}"><rect x="8" y="10" width="32" height="36" rx="10"/></clipPath>
  <linearGradient id="jarGrad_${idSuffix}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#f9a8d4"/><stop offset="100%" stop-color="#c084fc"/>
  </linearGradient>
</defs>
<rect x="14" y="3" width="20" height="6" rx="3" fill="#fbcfe8" stroke="#f472b6" stroke-width="1.5"/>
<rect x="8" y="10" width="32" height="36" rx="10" fill="#fff5fa" stroke="#f9a8d4" stroke-width="2"/>
<g clip-path="url(#jarClip_${idSuffix})">
  <rect x="6" y="${yPos}" width="36" height="${fillH + 4}" fill="url(#jarGrad_${idSuffix})" opacity="0.88"/>
  <path d="M6 ${yPos} Q 15 ${yPos - 3} 24 ${yPos} T 42 ${yPos} L 42 ${yPos + 6} L 6 ${yPos + 6} Z" fill="#fce7f3" opacity="0.55"/>
</g>
<text x="24" y="33" text-anchor="middle" font-size="10" font-weight="800" fill="${p >= 55 ? '#ffffff' : '#be185d'}">${Math.round(Number(pct) || 0)}%</text>
</svg>`;
}
function renderGoals(container, prefixHtml = '') {
const base = (state && state.baseCurrency) || 'MOP';
const goalsList = Array.isArray(state?.goals) ? state.goals : [];
const totalSavedBase = goalsList.reduce((s, g) => s + (g ? convertCurrency(g.current, g.currency || base, base) : 0), 0);
const totalTargetBase = goalsList.reduce((s, g) => s + (g ? convertCurrency(g.target || 0, g.currency || base, base) : 0), 0);
const overallPct = totalTargetBase > 0 ? Math.min(100, Math.max(0, Math.round((totalSavedBase / totalTargetBase) * 100))) : 0;
const wishlistSavedBase = convertCurrency(Number(state?.savedFromWishlistMOP) || 0, 'MOP', base);
const ringR = 26, ringC = 2 * Math.PI * ringR;
const ringOff = ringC * (1 - Math.max(0.04, overallPct / 100));

const goalsHtml = goalsList.length ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${goalsList.map((g, idx) => {
const gCur = Number(g.current) || 0;
const gTar = Number(g.target) || 0;
const gCurrCode = g.currency || base;
const pct = gTar > 0 ? Math.min(100, Math.max(0, Math.round((gCur / gTar) * 100))) : 0;
return `
<div class="bg-white/95 rounded-[22px] border border-pink-100/90 p-3.5 card-soft flex flex-col justify-between gap-2.5">
<div class="flex items-center gap-3">
${getSavingsJarSvg(pct, (g.id || 'goal') + '_' + idx)}
<div class="min-w-0 flex-1">
<div class="text-xs font-extrabold text-slate-900 truncate">${g.title || '儲蓄目標'}</div>
<div class="text-[11px] text-slate-500 tabular-nums mt-0.5">
<span class="font-extrabold text-pink-600">${formatMoney(gCur, gCurrCode)}</span>
<span class="text-[10px]"> / ${formatMoney(gTar, gCurrCode)}</span>
</div>
<div class="text-[10px] text-slate-400 mt-0.5 truncate">
${gCur >= gTar ? '🎉 存錢罐滿了！恭喜達標' : `還差 ${formatMoney(Math.max(0, gTar - gCur), gCurrCode)}`}
</div>
</div>
</div>
<div class="flex items-center justify-between gap-1.5 pt-1 border-t border-pink-50">
<button type="button" data-edit-goal="${g.id}" class="tap-scale px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold transition">編輯</button>
<button type="button" data-deposit-goal="${g.id}" class="tap-scale px-3 py-1 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white text-[10px] font-bold shadow-xs transition">+ 投幣 1,000 ${gCurrCode}</button>
</div>
</div>
`;
}).join('')}</div>` : `
<div class="text-center py-7 px-4 bg-white/95 rounded-[22px] border border-pink-100/90 card-soft space-y-3">
<img src="${getMascotAvatarUrl()}" alt="布可兔" class="w-14 h-14 rounded-full mx-auto object-cover ring-2 ring-pink-100 shadow-xs" />
<div class="space-y-1">
<div class="text-xs font-extrabold text-slate-800">${getMascotName()}心願星願瓶還是空的 ✨</div>
<div class="text-[11px] text-slate-400">點下方範本立刻放一個專屬存錢罐，看著水位慢慢滿起來</div>
</div>
<div class="flex flex-wrap justify-center gap-1.5 pt-0.5">
<button type="button" data-quick-goal-title="🛡️ 緊急預備金" data-quick-goal-target="30000" class="tap-scale px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold transition">+ 緊急預備金 MOP$30,000</button>
<button type="button" data-quick-goal-title="✈️ 日本旅遊基金" data-quick-goal-target="15000" class="tap-scale px-3 py-1.5 rounded-full bg-pink-50 hover:bg-pink-100 text-pink-700 text-[11px] font-bold transition">+ 旅遊基金 MOP$15,000</button>
</div>
</div>
`;

container.innerHTML = `
${prefixHtml}
<div class="space-y-4 md:space-y-0 md:grid md:grid-cols-12 md:gap-5 items-start">
<div class="md:col-span-5 space-y-4 min-w-0">
<div class="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#fff0f6] via-[#fdf2ff] to-[#f3e8ff] border border-pink-200/80 p-4 card-soft space-y-3">
<div class="flex items-center justify-between gap-2">
<span class="text-xs font-extrabold text-pink-700 flex items-center gap-1.5"><span>🎀</span><span>夢想存錢玻璃罐</span></span>
<button type="button" id="openAddGoalBtn" class="tap-scale px-3 py-1 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white text-[11px] font-bold shadow-xs flex items-center gap-1 transition">
<i data-lucide="plus" class="w-3 h-3"></i><span>新增存錢罐</span>
</button>
</div>
<div class="flex items-center gap-3.5">
<div class="relative w-16 h-16 shrink-0 flex items-center justify-center">
<svg class="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
<circle cx="32" cy="32" r="${ringR}" stroke="#fce7f3" stroke-width="6" fill="none" />
<circle cx="32" cy="32" r="${ringR}" stroke="#ec4899" stroke-width="6" stroke-linecap="round" fill="none" stroke-dasharray="${ringC.toFixed(1)}" stroke-dashoffset="${ringOff.toFixed(1)}" />
</svg>
<span class="absolute text-xs font-extrabold text-pink-600 tabular-nums">${overallPct}%</span>
</div>
<div class="min-w-0 flex-1">
<div class="text-[10px] font-semibold text-slate-400">已存入夢想總額 (${base})</div>
<div class="text-2xl font-extrabold text-slate-900 tabular-nums tracking-tight truncate">${formatMoney(totalSavedBase, base)}</div>
<div class="text-[10px] text-slate-500 mt-0.5 tabular-nums">共 ${(state.goals || []).length} 個存錢罐 · 心願單已省 <b class="text-emerald-600">${formatMoney(wishlistSavedBase, base)}</b></div>
</div>
</div>
</div>
</div>

<div class="md:col-span-7 space-y-4 min-w-0">
${goalsHtml}
</div>
</div>
`;
}
const POPULAR_TICKER_CATALOG = [
...CURATED_MARKET_STOCKS_100.map(s => ({ symbol: s.symbol, kind: s.kind, name: s.name, sector: s.sector })),
{ symbol: 'O', kind: 'stock', name: 'Realty Income 不動產信託', sector: '月配息 REIT' },
{ symbol: 'SCHX', kind: 'etf', name: 'Schwab 美國大盤 ETF', sector: '美股大盤 ETF' }
];
function computeAiScore(stock) {
const weights = {
balanced: { value: 0.35, growth: 0.35, defensive: 0.30 },
value: { value: 0.60, growth: 0.20, defensive: 0.20 },
defensive: { value: 0.25, growth: 0.15, defensive: 0.60 },
growth: { value: 0.20, growth: 0.65, defensive: 0.15 }
};
const w = weights[state.aiStrategy] || weights.balanced;
const risks = {
conservative: { defensive: 1.2, growth: 0.85 },
moderate: { defensive: 1.0, growth: 1.0 },
aggressive: { defensive: 0.8, growth: 1.2 }
};
const riskAdj = risks[state.aiRisk] || risks.moderate;
const sc = (stock && stock.scores) ? stock.scores : { value: 75, growth: 75, defensive: 75 };
const raw = sc.value * w.value
+ sc.growth * w.growth * riskAdj.growth
+ sc.defensive * w.defensive * riskAdj.defensive;
let adj = raw;
const vix = (state.marketSentiment && Number(state.marketSentiment.vix)) || 18.73;
if (vix >= 25) {
if (stock.kind === 'etf' || stock.divYield >= 2.5) adj += 6;
else if (state.aiRisk !== 'aggressive') adj -= 4;
} else if (vix >= 18) {
if (stock.kind === 'etf') adj += 2;
}
return Math.max(55, Math.min(99, Math.round(adj)));
}
function getFilteredRankedAiStocks() {
  if ((state.marketStocks || []).length < CURATED_MARKET_STOCKS_100.length) {
    ensureCuratedStocksLoaded();
  }
  const starredSet = new Set(Array.isArray(state.aiStarredSymbols) ? state.aiStarredSymbols : ['VOO', 'SCHG']);
  const rawQ = (state.aiSearchQuery || '').trim();
  const qLow = rawQ.toLowerCase();
  const qUp = rawQ.toUpperCase();
  const filteredStocks = (state.marketStocks || []).filter(st => {
    if (state.aiTypeFilter === 'starred' && !starredSet.has(st.symbol)) return false;
    if (state.aiTypeFilter === 'etf' && st.kind !== 'etf') return false;
    if (state.aiTypeFilter === 'stock' && !(st.kind === 'stock' && st.currency !== 'HKD')) return false;
    if (state.aiTypeFilter === 'hk' && !(st.currency === 'HKD' || (st.symbol || '').endsWith('.HK'))) return false;
    if (qLow) {
      const hay = `${st.symbol || ''} ${st.name || ''} ${st.sector || ''} ${st.fitFor || ''} ${st.reason || ''}`.toLowerCase();
      if (!hay.includes(qLow)) return false;
    }
    return true;
  });
  const ranked = filteredStocks
    .map(st => ({ ...st, aiScore: computeAiScore(st), isStarred: starredSet.has(st.symbol) }))
    .sort((a, b) => {
      if (qUp) {
        const aExact = a.symbol === qUp ? 2 : (a.symbol.startsWith(qUp) ? 1 : 0);
        const bExact = b.symbol === qUp ? 2 : (b.symbol.startsWith(qUp) ? 1 : 0);
        if (bExact !== aExact) return bExact - aExact;
      }
      if (b.isStarred !== a.isStarred) return b.isStarred ? 1 : -1;
      return b.aiScore - a.aiScore;
    });
  return { ranked, starredSet, rawQ };
}
function buildAiStockCardsHtml(ranked, starredSet, rawQ, base) {
  const isDarkA = !!(state.theme && state.theme.darkMode);
  const limit = Math.max(15, Number(state.aiVisibleLimit) || 15);
  const visible = ranked.slice(0, limit);
  const remaining = Math.max(0, ranked.length - visible.length);
  if (!ranked.length) {
    if (rawQ) {
      const safeQ = rawQ.replace(/[<>"'&]/g, '');
      const cleanCode = rawQ.toUpperCase().replace(/[^A-Z0-9.\-]/g, '');
      return `
      <div class="bg-white/95 rounded-[22px] border border-pink-100/80 p-6 card-soft text-center space-y-3">
        <img src="${getMascotAvatarUrl()}" alt="布可醬" class="w-14 h-14 rounded-full mx-auto object-cover border-2 border-pink-100 shadow-sm" />
        <div class="text-xs font-extrabold ${isDarkA ? 'text-white' : 'text-slate-800'}">100 檔精選庫中找不到「${safeQ}」</div>
        <p class="text-[11px] ${isDarkA ? 'text-slate-400' : 'text-slate-500'}">可改搜中文名稱、代碼（如 騰訊、0700、高息），或直接自訂新增並抓取報價。</p>
        <div class="flex items-center justify-center gap-2 flex-wrap">
          <button type="button" id="aiClearSearchBtn" class="ledger-ctrl-btn tap-scale px-3.5 py-1.5 rounded-full text-[11px] font-bold transition">清除搜尋</button>
          ${cleanCode ? `<button type="button" id="aiQuickAddUnknownBtn" data-quick-add-sym="${cleanCode}" class="bm-primary-pill tap-scale px-4 py-1.5 rounded-full text-white text-[11px] font-bold transition">+ 追蹤 ${cleanCode}</button>` : ''}
        </div>
      </div>`;
    }
    return `
    <div class="bg-white/95 rounded-[20px] border border-pink-100/80 p-6 card-soft text-center space-y-2.5">
      <img src="${getMascotAvatarUrl()}" alt="布可兔" class="w-16 h-16 rounded-full mx-auto object-cover border-2 border-pink-100 shadow-sm" />
      <div class="text-xs font-bold text-slate-800">關注清單目前空空的 ✨</div>
      <p class="text-[11px] text-slate-500">點選任意標的右上角的 ☆ 星號，即可把心儀 ETF、美股或港股置頂追蹤。</p>
      <button type="button" data-ai-type="all" class="tap-scale px-4 py-1.5 rounded-full bg-pink-500 text-white text-[11px] font-bold shadow-sm">查看全部標的</button>
    </div>`;
  }
  const cards = visible.map((st, idx) => {
    const priceBase = convertCurrency(st.price, st.currency, base);
    const pos = st.changePct >= 0;
    const low52 = Number(st.low52) || st.price * 0.8;
    const high52 = Number(st.high52) || st.price * 1.2;
    const range52 = Math.max(0.01, high52 - low52);
    const pos52Pct = Math.min(100, Math.max(0, Math.round(((st.price - low52) / range52) * 100)));
    const pos52Label = pos52Pct <= 30 ? '近 52 週低檔' : (pos52Pct >= 75 ? '近 52 週高檔' : '52 週中位');
    const pos52Cls = pos52Pct <= 30 ? 'text-emerald-600 bg-emerald-50' : (pos52Pct >= 75 ? 'text-amber-600 bg-amber-50' : 'text-slate-500 bg-slate-100');
    const isStarred = starredSet.has(st.symbol);
    return `
    <div class="wealth-stock-card rounded-[24px] ${idx === 0 ? 'ring-1 ring-pink-300/60' : ''} p-4 card-soft space-y-3">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${idx === 0 ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white' : 'bg-slate-100 text-slate-600'}">#${idx + 1}</span>
            <span class="text-base font-black text-slate-900 tracking-tight">${st.symbol}</span>
            <span class="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full tabular-nums">AI ${st.aiScore}</span>
            ${isStarred ? `<span class="text-[9px] font-extrabold text-amber-600 bg-amber-50 border border-amber-200/70 px-1.5 py-0.5 rounded-full">★ 關注</span>` : ''}
          </div>
          <div class="text-xs font-semibold text-slate-600 truncate">${st.name}</div>
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-[10px] px-2 py-0.5 rounded-full bg-pink-50/70 text-slate-600 font-semibold">${st.kind === 'etf' ? 'ETF' : (st.currency === 'HKD' ? '港股' : '美股')} · ${st.fitFor || st.sector}</span>
            ${st.marketCap && st.marketCap !== '-' ? `<span class="text-[10px] text-slate-400">市值 ${st.marketCap}</span>` : ''}
          </div>
        </div>
        <div class="text-right shrink-0 space-y-1">
          <div class="text-xl font-black text-slate-900 tabular-nums tracking-tight leading-none">${formatMoney(st.price, st.currency, true)}</div>
          <div class="flex items-center justify-end gap-1.5">
            <span class="text-[11px] font-extrabold tabular-nums px-2 py-0.5 rounded-full ${pos ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}">${pos ? '▲ +' : '▼ '}${st.changePct}%</span>
            <button type="button" data-star-stock="${st.symbol}" title="${isStarred ? '取消關注' : '加入關注'}" class="tap-scale w-6 h-6 rounded-full border ${isStarred ? 'bg-amber-50 border-amber-200 text-amber-500' : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-amber-500'} flex items-center justify-center text-xs transition">${isStarred ? '★' : '☆'}</button>
            ${st.isCustom ? `<button type="button" data-remove-stock="${st.symbol}" title="移除自選" class="tap-scale w-6 h-6 rounded-full bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-500 flex items-center justify-center text-[10px] transition">✕</button>` : ''}
          </div>
          ${st.currency !== base ? `<div class="text-[10px] text-slate-400 tabular-nums">≈ ${formatMoney(priceBase, base)}</div>` : ''}
        </div>
      </div>

      <details class="group pt-1 border-t border-pink-100/60">
        <summary class="cursor-pointer list-none flex items-center justify-between text-[10px] font-bold text-slate-500 py-0.5">
          <span class="tabular-nums">${st.pe > 0 ? `P/E ${st.pe}x · ` : ''}殖利率 ${st.divYield}% · <span class="${pos52Pct <= 30 ? 'text-emerald-600' : (pos52Pct >= 75 ? 'text-amber-600' : 'text-slate-500')}">${pos52Label}</span></span>
          <span class="text-pink-500 group-open:hidden shrink-0">詳情 ▾</span>
          <span class="text-slate-400 hidden group-open:inline shrink-0">收合 ▴</span>
        </summary>
        <div class="space-y-3 pt-2.5">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-[10px]">
              <span class="text-slate-400 tabular-nums">52週低 $${Math.round(low52)}</span>
              <span class="px-2 py-0.5 rounded-full font-semibold ${pos52Cls}">${pos52Label} (${pos52Pct}%)</span>
              <span class="text-slate-400 tabular-nums">高 $${Math.round(high52)}</span>
            </div>
            <div class="relative h-1.5 rounded-full bg-slate-100">
              <div class="h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-rose-400 opacity-75" style="width:${pos52Pct}%"></div>
              <div class="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-slate-900 border-2 border-white shadow" style="left:calc(${pos52Pct}% - 5px)"></div>
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2.5">
            <div>
              <div class="flex justify-between text-[10px] text-slate-500 mb-0.5"><span>成長</span><span class="font-bold tabular-nums">${st.scores.growth}</span></div>
              <div class="h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full bg-emerald-400" style="width:${st.scores.growth}%"></div></div>
            </div>
            <div>
              <div class="flex justify-between text-[10px] text-slate-500 mb-0.5"><span>防禦</span><span class="font-bold tabular-nums">${st.scores.defensive}</span></div>
              <div class="h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full bg-sky-400" style="width:${st.scores.defensive}%"></div></div>
            </div>
          </div>
          <p class="text-[11px] text-slate-600 leading-relaxed">${st.reason}</p>
        </div>
      </details>

      <div class="pt-1">
        <button type="button" data-simulate-buy="${st.symbol}" class="bm-primary-pill tap-scale w-full py-2 px-3 rounded-full text-white text-[11px] font-bold transition">+ 納入我的持倉</button>
      </div>
    </div>`;
  }).join('');
  const loadMoreBtn = remaining > 0 ? `
  <button type="button" id="aiLoadMoreBtn" class="bm-sys-card tap-scale w-full py-3 px-4 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${isDarkA ? 'text-pink-200 hover:bg-white/10' : 'text-pink-600 hover:bg-pink-50/70'}">
    <span>展開更多標的（顯示剩餘 ${remaining} 檔）</span>
    <span class="opacity-70">▾</span>
  </button>` : '';
  return cards + loadMoreBtn;
}
function renderPortfolio(container) {
const { portfolioTotal, portfolioCost, totalLiabilities } = getTotals();
const base = (state && state.baseCurrency) || 'MOP';
const holdings = Array.isArray(state?.holdings) ? state.holdings : [];
const isDarkP = !!(state.theme && state.theme.darkMode);
const gain = portfolioTotal - portfolioCost;
const gainPct = portfolioCost > 0 ? ((gain / portfolioCost) * 100).toFixed(1) : '0.0';
const healthMsg = holdings.length === 0
? `尚未建立投資持倉，點下方「+ 新增」或到「AI 診斷」挑一檔核心 ETF 開始複利 ✨`
: (gain >= 0
? `組合穩健獲利中 ✨（總報酬 +${gainPct}%，持續保持定期定額節奏）`
: `短期市場微幅回檔（${gainPct}%），維持紀律定投可平滑成本`);
if (state.portfolioSubTab === 'fire') state.portfolioSubTab = 'holdings';
if (!['holdings', 'goals', 'ai'].includes(state.portfolioSubTab)) state.portfolioSubTab = 'holdings';
const subTabsHtml = `
<div class="v6-seg-bar mb-[14px] grid grid-cols-3 gap-1 bg-pink-50/90 p-1 rounded-2xl border border-pink-100">
<button type="button" data-port-subtab="holdings" class="py-1.5 rounded-xl text-[11px] font-bold transition whitespace-nowrap ${state.portfolioSubTab === 'holdings' ? 'bg-white text-pink-600 shadow-sm' : 'text-slate-600'}">持倉</button>
<button type="button" data-port-subtab="goals" class="py-1.5 rounded-xl text-[11px] font-bold transition whitespace-nowrap ${state.portfolioSubTab === 'goals' ? 'bg-white text-pink-600 shadow-sm' : 'text-slate-600'}">儲蓄目標</button>
<button type="button" data-port-subtab="ai" class="py-1.5 rounded-xl text-[11px] font-bold transition whitespace-nowrap flex items-center justify-center gap-0.5 ${state.portfolioSubTab === 'ai' ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm' : 'text-slate-600'}">
<i data-lucide="sparkles" class="w-3 h-3 shrink-0"></i><span>AI 診斷</span>
</button>
</div>
`;
const sentTop = state.marketSentiment || { vix: 18.73, vixChangePct: -2.75 };
const vixTop = Number(sentTop.vix) || 18.73;
const vixEmojiTop = vixTop >= 25 ? '🔴' : (vixTop < 15 ? '🟢' : '🟡');
if (state.portfolioSubTab === 'goals') {
renderGoals(container, subTabsHtml);
return;
}
if (state.portfolioSubTab === 'holdings') {
const sortBy = state.holdingsSort || 'value';
const sortedHoldings = [...holdings].filter(Boolean).sort((a, b) => {
const aVal = Number(a.value) || 0;
const aCost = Number(a.cost) || 0;
const bVal = Number(b.value) || 0;
const bCost = Number(b.cost) || 0;
if (sortBy === 'return') {
const ra = aCost > 0 ? (aVal - aCost) / aCost : 0;
const rb = bCost > 0 ? (bVal - bCost) / bCost : 0;
return rb - ra;
}
return convertCurrency(bVal, b.currency || base, base) - convertCurrency(aVal, a.currency || base, base);
});
let estAnnualDivBase = 0;
let maxHoldSym = '', maxHoldVal = 0;
holdings.forEach(h => {
if (!h) return;
const vb = convertCurrency(h.value, h.currency || base, base);
if (vb > maxHoldVal) { maxHoldVal = vb; maxHoldSym = h.symbol || ''; }
const matched = (state.marketStocks || []).find(m => m.symbol === h.symbol);
const yPct = matched ? (Number(matched.divYield) || 0) : (h.assetClass && h.assetClass.includes('ETF') ? 1.8 : 1.0);
estAnnualDivBase += vb * (yPct / 100);
});
const maxHoldPct = portfolioTotal > 0 ? Math.min(100, Math.max(0, Math.round((maxHoldVal / portfolioTotal) * 100))) : 0;

const holdingsHtml = sortedHoldings.length ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2.5">${sortedHoldings.map(h => {
const hVal = Number(h.value) || 0;
const hCost = Number(h.cost) || 0;
const hCurr = h.currency || base;
const valBase = convertCurrency(hVal, hCurr, base);
const weightPct = portfolioTotal > 0 ? Math.min(100, Math.max(0, Math.round((valBase / portfolioTotal) * 100))) : 0;
const hGainAmt = hVal - hCost;
const hGainPct = hCost > 0 ? ((hGainAmt / hCost) * 100).toFixed(1) : '0.0';
const positive = hGainAmt >= 0;
const matchedQuote = (state.marketStocks || []).find(m => String(m.symbol || '').toUpperCase() === String(h.symbol || '').toUpperCase());
const liveUnitPrice = Number(h.livePrice) || (matchedQuote && matchedQuote.isLiveQuote ? Number(matchedQuote.price) : 0);
const rawDayPct = typeof h.dayChangePct === 'number' ? h.dayChangePct : (matchedQuote && matchedQuote.isLiveQuote && typeof matchedQuote.changePct === 'number' ? matchedQuote.changePct : null);
const liveDayPct = (rawDayPct !== null && Number.isFinite(rawDayPct)) ? rawDayPct : null;
return `
<div class="wealth-stock-card rounded-[22px] p-4 space-y-3">
<div class="flex items-start justify-between gap-2">
<button type="button" data-edit-holding="${h.id}" class="flex items-center gap-2.5 min-w-0 flex-1 text-left">
${getBespokeHoldingIcon(h)}
<div class="min-w-0">
<div class="flex items-center gap-1.5 flex-nowrap">
<span class="text-sm font-black text-slate-900 tracking-tight truncate">${h.symbol || ''}</span>
<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-white border border-pink-100 text-slate-500 font-bold whitespace-nowrap shrink-0">${h.assetClass || '投資'}</span>
</div>
<div class="text-[11px] text-slate-500 truncate mt-0.5">${h.name || h.symbol || ''}</div>
${liveUnitPrice > 0 ? `<div class="text-[10px] tabular-nums mt-0.5 flex items-center gap-1.5"><span class="text-slate-400">現價 ${formatMoney(liveUnitPrice, hCurr, true)}</span>${liveDayPct !== null ? `<span class="font-bold ${liveDayPct >= 0 ? 'text-emerald-600' : 'text-rose-500'}">今日 ${liveDayPct >= 0 ? '+' : ''}${liveDayPct.toFixed(2)}%</span>` : ''}</div>` : ''}
</div>
</button>
${getMiniSparklineSvg(positive)}
</div>

<div class="flex items-end justify-between gap-2">
<div>
<div class="text-lg font-black text-slate-900 tabular-nums tracking-tight">${formatMoney(hVal, hCurr)}</div>
${hCurr !== base ? `<div class="text-[10px] text-slate-400 tabular-nums">≈ ${formatMoney(valBase, base)}</div>` : ''}
</div>
<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full tabular-nums ${positive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}">
${positive ? '▲ +' : '▼ '}${hGainPct}%
</span>
</div>

<div class="flex items-center justify-between gap-2 pt-1">
<div class="flex items-center gap-1.5 flex-1">
<div class="flex-1 h-1.5 rounded-full bg-white/80 overflow-hidden"><div class="holding-weight-fill h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" style="width:${weightPct}%"></div></div>
<span class="text-[10px] font-bold text-slate-400 tabular-nums shrink-0">${weightPct}%</span>
</div>
<div class="flex items-center gap-1 shrink-0">
<button type="button" data-edit-holding="${h.id}" class="tap-scale px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[10px] font-bold transition" title="加碼或編輯現值">+ 加碼</button>
<button type="button" data-delete-holding="${h.id}" class="p-1 rounded-full text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition" title="移除持倉">
<i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
</button>
</div>
</div>
</div>
`;
}).join('')}</div>` : `<div class="py-8 text-center space-y-2.5"><img src="${getMascotAvatarUrl()}" alt="布可兔" class="w-14 h-14 rounded-full mx-auto object-cover ring-2 ring-pink-100 shadow-xs" /><div class="text-xs font-semibold text-slate-500">目前尚無持倉，點右上角「+ 新增」或到 AI 選股加入標的</div></div>`;

const radarHtml = holdings.length ? `
<div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] ${maxHoldPct >= 45 ? 'text-amber-700' : 'text-emerald-700'}">
<span>${maxHoldPct >= 45 ? `⚠️ 集中度提醒：<b>${maxHoldSym}</b> 佔比 ${maxHoldPct}%，可適度分散至大盤 ETF` : `🛡️ 配置健康：最高單一標的 <b>${maxHoldSym}</b> 佔 ${maxHoldPct}%，分散度良好 ✨`}</span>
</div>` : '';

container.innerHTML = `
${subTabsHtml}
<div class="space-y-5 md:space-y-0 md:grid md:grid-cols-12 md:gap-5 items-start">
<div class="md:col-span-5 space-y-5 min-w-0">
<div class="v6-hero-glass relative overflow-hidden rounded-[24px] wealth-night-hero bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 text-white p-5 shadow-md space-y-3.5">
<div class="pointer-events-none absolute -right-8 -top-8 w-32 h-32 rounded-full wealth-night-orb bg-emerald-400/15 blur-2xl"></div>
<div class="flex items-center justify-between gap-2">
<span class="text-xs font-bold text-emerald-100 tracking-wide">🏛️ 財富總市值 (${base})</span>
<button type="button" id="vixJumpAiBtn" class="tap-scale text-[10px] px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur border border-white/15 text-emerald-100 font-bold flex items-center gap-1 transition shrink-0">
<span>${vixEmojiTop} VIX ${vixTop.toFixed(2)}</span>
<span class="opacity-80">· 選股 →</span>
</button>
</div>
<div>
<div class="bm-amount-transition text-3xl font-extrabold tabular-nums tracking-tight">${formatMoneyRich(portfolioTotal, base)}</div>
<div class="text-[11px] text-emerald-100/80 mt-1">${healthMsg}</div>
</div>
<div class="grid grid-cols-3 gap-2">
<div class="rounded-[16px] bg-white/10 backdrop-blur border border-white/15 px-2.5 py-2">
<div class="text-[10px] text-emerald-200/80">累積損益</div>
<div class="text-xs font-extrabold tabular-nums mt-0.5 truncate ${gain >= 0 ? 'text-emerald-300' : 'text-rose-300'}">${gain >= 0 ? '+' : ''}${formatMoney(gain, base)}</div>
<div class="text-[9px] font-bold tabular-nums ${gain >= 0 ? 'text-emerald-300/90' : 'text-rose-300/90'}">${gain >= 0 ? '▲' : '▼'} ${gain >= 0 ? '+' : ''}${gainPct}%</div>
</div>
<div class="rounded-[16px] bg-white/10 backdrop-blur border border-white/15 px-2.5 py-2">
<div class="text-[10px] text-emerald-200/80">投入成本</div>
<div class="text-xs font-extrabold tabular-nums mt-0.5 truncate text-white">${formatMoney(portfolioCost, base)}</div>
<div class="text-[9px] text-emerald-200/70 mt-0.5">共 ${holdings.length} 檔標的</div>
</div>
<div class="rounded-[16px] bg-white/10 backdrop-blur border border-white/15 px-2.5 py-2">
<div class="text-[10px] text-emerald-200/80">預估年領息</div>
<div class="text-xs font-extrabold tabular-nums mt-0.5 truncate text-amber-200">${formatMoney(Math.round(estAnnualDivBase), base)}</div>
<div class="text-[9px] text-emerald-200/70 mt-0.5">約 ${formatMoney(Math.round(estAnnualDivBase / 12), base)}/月</div>
</div>
</div>
</div>

<!-- Compact Credit Card & Liability Center Entry in Wealth -->
<button type="button" id="openLiabilityLinkBtn" class="bm-sys-card tap-scale w-full rounded-[22px] p-3.5 flex items-center justify-between gap-3 text-left transition">
<div class="flex items-center gap-3 min-w-0">
<span class="bm-sys-icon w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 text-base">💳</span>
<div class="min-w-0">
<div class="text-xs font-extrabold truncate ${isDarkP ? 'text-white' : 'text-[#2d1b2e]'}">信用卡與負債清零中心</div>
<div class="text-[10px] truncate mt-0.5 ${isDarkP ? 'text-slate-400' : 'text-slate-500'}">${(state.creditCards || []).length} 張信用卡 · ${(state.liabilities || []).length} 筆分期貸款</div>
</div>
</div>
<div class="flex items-center gap-1.5 shrink-0">
<span class="text-sm font-black tabular-nums ${totalLiabilities > 0 ? (isDarkP ? 'text-rose-300' : 'text-rose-600') : (isDarkP ? 'text-emerald-300' : 'text-emerald-600')}">${totalLiabilities > 0 ? '-' : ''}${formatMoney(totalLiabilities, base)}</span>
<span class="text-sm font-bold ${isDarkP ? 'text-slate-500' : 'text-slate-300'}">›</span>
</div>
</button>

${holdings.length ? `
<div class="bg-white/95 rounded-[20px] border border-pink-100/80 p-4 card-soft">
<div class="flex items-center justify-between mb-2">
<h3 class="text-xs font-extrabold text-slate-800">資產配置比例（${base}）</h3>
<span class="text-[10px] font-semibold text-slate-400">共 ${holdings.length} 檔標的</span>
</div>
<div class="relative h-44">
<canvas id="allocationChart"></canvas>
</div>
${radarHtml}
</div>
` : ''}

</div>
<div class="md:col-span-7 min-w-0">
<div class="bg-white/95 rounded-[20px] border border-pink-100/80 p-4 card-soft">
<div class="flex items-center justify-between gap-2 flex-wrap mb-1">
<div class="flex items-center gap-2">
<h3 class="text-xs font-extrabold text-slate-800">多幣別持倉明細</h3>
<button type="button" id="holdingsSortBtn" class="tap-scale px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[10px] font-bold text-slate-600 transition">${sortBy === 'return' ? '📈 報酬高→低' : '💎 市值高→低'}</button>
</div>
<div class="flex items-center gap-1.5">
<button type="button" id="syncHoldingsQuoteBtn" class="tap-scale text-[10px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-full flex items-center gap-1 transition">
<i data-lucide="refresh-cw" class="w-3 h-3"></i><span>同步報價</span>
</button>
<button type="button" id="openAddHoldingBtn" class="wealth-night-btn tap-scale text-[10px] font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 px-2.5 py-1 rounded-full flex items-center gap-0.5 shadow-xs transition">
<i data-lucide="plus" class="w-3 h-3"></i><span>新增</span>
</button>
</div>
</div>
<div>${holdingsHtml}</div>
</div>
</div>
</div>

${(() => {
  const bp = computeRetire48Blueprint();
  const cfg = bp.cfg;
  const cpfNow = getMacauCpfData();
  const openCfg = !!state.retire48SettingsOpen;
  const isAllIn = cfg.mode === 'allin';
  const qqqiPct = Math.round(Number(cfg.qqqiWeightPct ?? 60));
  const schgPct = Math.max(0, 100 - qqqiPct);
  const tax30On = cfg.usWithholding30 !== false;
  const sell4On = !!cfg.schgSell4Pct;
  const lastPt = bp.points[bp.points.length - 1] || { ageText: `${bp.targetAgeLabel} (${bp.endYm})`, totalAssets: bp.finalAssetsMop, principal: bp.finalPrincipalMop, cpfBalance: bp.finalCpfMop, monthlyIncome: bp.monthlyIncomeMop };
  const selIdx = typeof state.retire48SelectedIdx === 'number' && bp.points[state.retire48SelectedIdx] ? state.retire48SelectedIdx : (bp.points.length - 1);
  const selPt = bp.points[selIdx] || lastPt;
  const quickAges = bp.points.filter((p, idx) => idx === 0 || idx === bp.points.length - 1 || ['35歲', '40歲', '45歲'].includes(p.label));
  return `
  <section id="retire48BlueprintCard" class="mt-5 bm-sys-card rounded-[24px] p-4 sm:p-5 space-y-4">
    <!-- Card Header -->
    <div class="flex items-start justify-between gap-2 flex-wrap">
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-1.5 flex-wrap">
          <h3 class="text-[15px] font-extrabold tracking-tight ${isDarkP ? 'text-white' : 'text-[#2d1b2e]'}">🎯 ${bp.targetAgeLabel} SCHG → QQQI 退休藍圖</h3>
          <span class="text-[9.5px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${isAllIn ? (isDarkP ? 'bg-fuchsia-500/20 text-fuchsia-200 border border-fuchsia-400/30' : 'bg-purple-50 text-purple-700 border border-purple-200/80') : (isDarkP ? 'bg-pink-500/20 text-pink-200 border border-pink-400/30' : 'bg-pink-50 text-pink-600 border border-pink-200/80')}">${isAllIn ? '極致全投' : '高紀律實戰'}</span>
        </div>
        <p class="text-[10.5px] tabular-nums mt-0.5 ${isDarkP ? 'text-purple-200/70' : 'text-slate-500'}">${bp.startYm} ～ ${bp.endYm}（共 ${bp.totalMonths} 個月 · 起投 ${formatMoney(bp.firstMonthDca, 'MOP')}/月 · 年化 ${cfg.schgCagr}%${cfg.realPurchasingPower ? ' · 今日購買力 2.5% 折現' : ''}）</p>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <div class="inline-flex items-center rounded-full p-0.5 ${isDarkP ? 'bg-white/10 border border-white/15' : 'bg-pink-50/90 border border-pink-200/70'}" role="group" aria-label="名目或購買力切換">
          <button type="button" data-r48-real-power="0" class="tap-scale px-2 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${!cfg.realPurchasingPower ? 'bm-primary-pill text-white shadow-xs' : (isDarkP ? 'text-purple-200/75 hover:text-white' : 'text-slate-500')}">名目</button>
          <button type="button" data-r48-real-power="1" class="tap-scale px-2 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${cfg.realPurchasingPower ? 'bm-primary-pill text-white shadow-xs' : (isDarkP ? 'text-purple-200/75 hover:text-white' : 'text-slate-500')}">今日購買力</button>
        </div>
        <button type="button" id="toggleRetire48CfgBtn" class="tap-scale h-8 px-3 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition ${openCfg ? 'bm-primary-pill text-white shadow-xs' : (isDarkP ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-pink-200' : 'bg-pink-50 hover:bg-pink-100 border border-pink-200/80 text-pink-700')}">
          <span>⚙️</span><span>${openCfg ? '收合' : '調整藍圖'}</span>
        </button>
      </div>
    </div>

    <!-- Collapsible 2-Phase Parameter Panel (Default Collapsed) -->
    ${openCfg ? `
    <div class="rounded-[20px] p-3.5 space-y-3.5 ${isDarkP ? 'bg-white/5 border border-white/10' : 'bg-[#fff7fb]/90 border border-pink-200/70'}">
      <!-- Mode 2-way Capsule -->
      <div class="space-y-1.5">
        <div class="text-[11px] font-extrabold ${isDarkP ? 'text-purple-100' : 'text-[#2d1b2e]'}">⚡ 快捷投入模式</div>
        <div class="grid grid-cols-2 gap-1.5 p-1 rounded-full ${isDarkP ? 'bg-black/30 border border-white/10' : 'bg-white border border-pink-100'}">
          <button type="button" data-r48-mode="disciplined" class="tap-scale py-1.5 px-2.5 rounded-full text-[11px] font-bold transition whitespace-nowrap ${!isAllIn ? 'bm-primary-pill text-white shadow-xs' : (isDarkP ? 'text-purple-200/75 hover:text-white' : 'text-slate-500')}">高紀律實戰（預設）</button>
          <button type="button" data-r48-mode="allin" class="tap-scale py-1.5 px-2.5 rounded-full text-[11px] font-bold transition whitespace-nowrap ${isAllIn ? 'bm-primary-pill text-white shadow-xs' : (isDarkP ? 'text-purple-200/75 hover:text-white' : 'text-slate-500')}">極致全投</button>
        </div>
        <div class="text-[10px] tabular-nums leading-relaxed ${isDarkP ? 'text-purple-200/70' : 'text-slate-500'}">
          ${isAllIn
            ? '月結餘全投（2027-06 起投 MOP$ 7,784，每年 4 月自動隨加薪實領 +475），3工/花紅/現金分享/津貼 100% 投入。'
            : '2027-06 起每月保留 MOP$ 784 彈性零用（起投 MOP$ 7,000，每年 4 月自動隨加薪實領 +475），非固定收入投入 80%。'}
        </div>
      </div>

      <!-- Phase 1: Accumulation -->
      <div class="pt-2.5 border-t space-y-2.5 ${isDarkP ? 'border-white/10' : 'border-pink-200/60'}">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-extrabold ${isDarkP ? 'text-purple-100' : 'text-[#2d1b2e]'}">📈 累積期設定（${bp.startYm} 起跑）</span>
          <span class="text-[10px] tabular-nums ${isDarkP ? 'text-emerald-300' : 'text-emerald-700'}">央積金 5%+5% · 年化 3.5%</span>
        </div>
        <div class="flex items-center gap-1.5 flex-wrap">
          ${[
            ['2032-05', '35.5歲／5年'],
            ['2041-12', '45歲 (2041-12)'],
            ['2044-12', '48歲退休 (2044-12)']
          ].map(([ymVal, lbl]) => `
            <button type="button" data-r48-end="${ymVal}" class="tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold transition whitespace-nowrap ${bp.endYm === ymVal ? 'bm-primary-pill text-white shadow-xs' : (isDarkP ? 'bg-white/10 text-purple-100 border border-white/10' : 'bg-white text-slate-600 border border-pink-100')}">${lbl}</button>
          `).join('')}
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[10px] font-bold mb-1 ${isDarkP ? 'text-slate-400' : 'text-slate-500'}" for="r48StartYmInput">起始年月</label>
            <input id="r48StartYmInput" type="month" value="${bp.startYm}" class="w-full px-2.5 py-1.5 rounded-xl border text-xs font-bold tabular-nums ${isDarkP ? 'bg-white/10 border-white/15 text-white' : 'bg-white border-pink-200 text-slate-800'}" />
          </div>
          <div>
            <label class="block text-[10px] font-bold mb-1 ${isDarkP ? 'text-slate-400' : 'text-slate-500'}" for="r48EndYmInput">目標結束年月</label>
            <input id="r48EndYmInput" type="month" value="${bp.endYm}" class="w-full px-2.5 py-1.5 rounded-xl border text-xs font-bold tabular-nums ${isDarkP ? 'bg-white/10 border-white/15 text-white' : 'bg-white border-pink-200 text-slate-800'}" />
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10.5px] font-bold ${isDarkP ? 'text-purple-100' : 'text-slate-700'}">SCHG 預估年化報酬率：<b id="r48CagrLabel" class="tabular-nums text-pink-500">${cfg.schgCagr}%</b></span>
            <div class="inline-flex items-center gap-1">
              ${[[7, '7% 保守'], [10, '10% 中性'], [13, '13% 樂觀']].map(([v, l]) => `
                <button type="button" data-r48-cagr="${v}" class="tap-scale px-2 py-0.5 rounded-full text-[9.5px] font-bold whitespace-nowrap ${Number(cfg.schgCagr) === v ? 'bm-primary-pill text-white' : (isDarkP ? 'bg-white/10 text-purple-200' : 'bg-white text-slate-600 border border-pink-100')}">${l}</button>
              `).join('')}
            </div>
          </div>
          <input id="r48CagrSlider" type="range" min="0" max="18" step="0.5" value="${cfg.schgCagr}" class="w-full accent-pink-500 cursor-pointer" />
        </div>
      </div>

      <!-- Phase 2: 48-yr Dividend Phase -->
      <div class="pt-2.5 border-t space-y-2.5 ${isDarkP ? 'border-white/10' : 'border-pink-200/60'}">
        <div class="text-[11px] font-extrabold ${isDarkP ? 'text-purple-100' : 'text-[#2d1b2e]'}">💸 ${bp.targetAgeLabel}領息期設定（SCHG → QQQI 轉換）</div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10.5px] font-bold ${isDarkP ? 'text-purple-100' : 'text-slate-700'}">QQQI 配置：<b id="r48QqqiLabel" class="tabular-nums text-pink-500">${qqqiPct}%</b> · SCHG 留倉 <b id="r48SchgRemainLabel" class="tabular-nums">${schgPct}%</b></span>
            <div class="inline-flex items-center gap-1">
              <button type="button" data-r48-qqqi="60" class="tap-scale px-2 py-0.5 rounded-full text-[9.5px] font-bold whitespace-nowrap ${qqqiPct === 60 ? 'bm-primary-pill text-white' : (isDarkP ? 'bg-white/10 text-purple-200' : 'bg-white text-slate-600 border border-pink-100')}">60/40 推薦</button>
              <button type="button" data-r48-qqqi="100" class="tap-scale px-2 py-0.5 rounded-full text-[9.5px] font-bold whitespace-nowrap ${qqqiPct === 100 ? 'bm-primary-pill text-white' : (isDarkP ? 'bg-white/10 text-purple-200' : 'bg-white text-slate-600 border border-pink-100')}">100% QQQI</button>
            </div>
          </div>
          <input id="r48QqqiSlider" type="range" min="0" max="100" step="5" value="${qqqiPct}" class="w-full accent-pink-500 cursor-pointer" />
        </div>
        <div class="flex items-center justify-between gap-2">
          <label class="text-[10.5px] font-bold ${isDarkP ? 'text-purple-100' : 'text-slate-700'}" for="r48GrossYieldInput">QQQI 稅前年化配息率 (%)</label>
          <div class="flex items-center gap-1.5">
            <input id="r48GrossYieldInput" type="number" min="1" max="30" step="0.5" value="${cfg.qqqiGrossYieldPct}" class="w-20 px-2.5 py-1 rounded-xl border text-xs font-bold text-center tabular-nums ${isDarkP ? 'bg-white/10 border-white/15 text-white' : 'bg-white border-pink-200 text-slate-800'}" />
            <span class="text-[10px] font-bold tabular-nums ${isDarkP ? 'text-emerald-300' : 'text-emerald-600'}">實領 ${bp.effectiveQqqiYieldPct}%</span>
          </div>
        </div>
        <label class="flex items-center justify-between gap-2 cursor-pointer py-0.5">
          <span class="text-[11px] font-bold ${isDarkP ? 'text-purple-100' : 'text-slate-700'}">🇺🇸 澳門非美居民 30% 美國預扣稅</span>
          <input id="r48Tax30Toggle" type="checkbox" ${tax30On ? 'checked' : ''} class="w-4 h-4 accent-pink-500 shrink-0" />
        </label>
        <label class="flex items-center justify-between gap-2 cursor-pointer py-0.5">
          <span class="text-[11px] font-bold ${isDarkP ? 'text-purple-100' : 'text-slate-700'}">✨ ${schgPct}% SCHG 每年免稅賣出 4% 提領</span>
          <input id="r48SchgSell4Toggle" type="checkbox" ${sell4On ? 'checked' : ''} class="w-4 h-4 accent-pink-500 shrink-0" />
        </label>
      </div>

      <!-- Integrated Macau CPF Management (Unified inside Wealth Blueprint) -->
      <div class="pt-2.5 border-t space-y-2 ${isDarkP ? 'border-white/10' : 'border-pink-200/60'}">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-extrabold ${isDarkP ? 'text-emerald-200' : 'text-emerald-800'}">🇲🇴 澳門央積金現值：${formatMoney(cpfNow.totalMop, 'MOP')}</span>
          <button type="button" id="openMacauCpfModalBtn" class="tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${isDarkP ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/30' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'}">編輯央積金 ✎</button>
        </div>
        <div class="flex items-center gap-1.5 flex-wrap">
          <button type="button" id="cpfAdd7000Btn" class="tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${isDarkP ? 'bg-white/10 hover:bg-white/15 text-emerald-200 border border-white/10' : 'bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200/80'}">+ MOP$ 7,000 預算盈餘</button>
          <button type="button" id="cpfAdd10000Btn" class="tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${isDarkP ? 'bg-white/10 hover:bg-white/15 text-amber-200 border border-white/10' : 'bg-white hover:bg-amber-50 text-amber-700 border border-amber-200/80'}">+ MOP$ 10,000 鼓勵款</button>
        </div>
        <label class="flex items-center justify-between gap-2 cursor-pointer pt-0.5">
          <span class="text-[10.5px] font-bold ${isDarkP ? 'text-purple-200/85' : 'text-slate-600'}">將央積金結餘計入首頁總淨資產</span>
          <input id="cpfIncludeNwToggle" type="checkbox" ${cpfNow.includeInNetWorth ? 'checked' : ''} class="w-4 h-4 accent-emerald-500 shrink-0" />
        </label>
      </div>
    </div>` : ''}

    <!-- Top 2 Core KPI Bento Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div class="rounded-[16px] p-3.5 space-y-1 ${isDarkP ? 'bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-indigo-500/15 border border-pink-400/25' : 'bg-[#FAF7FA] border border-white'}">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-extrabold ${isDarkP ? 'text-pink-200' : 'text-pink-700'}">🌸 ${bp.targetAgeLabel} 預估投資資產</span>
          <span class="text-[9.5px] font-bold px-2 py-0.5 rounded-full tabular-nums ${isDarkP ? 'bg-pink-500/20 text-pink-200' : 'bg-pink-100/80 text-pink-700'}">複利佔 ${bp.compoundSharePct}%</span>
        </div>
        <div class="bm-amount-transition text-[24px] sm:text-[26px] font-black tabular-nums tracking-tight leading-tight ${isDarkP ? 'text-white' : 'text-[#1E1B2E]'}">${formatMoneyRich(bp.finalAssetsMop, 'MOP')}</div>
        <div class="text-[10px] tabular-nums leading-snug flex items-center justify-between gap-1.5 flex-wrap ${isDarkP ? 'text-purple-200/75' : 'text-[#6B7280]'}">
          <span>含央積金總淨值約 <b class="${isDarkP ? 'text-emerald-300' : 'text-[#10B981]'}">${formatMoney(bp.finalNetWithCpfMop, 'MOP')}</b></span>
          <button type="button" data-open-macau-cpf="1" class="tap-scale text-[9.5px] font-bold underline underline-offset-2 whitespace-nowrap ${isDarkP ? 'text-emerald-300/90 hover:text-emerald-200' : 'text-[#10B981] hover:opacity-80'}">央積金 ${formatMoney(cpfNow.totalMop, 'MOP')} ✎</button>
        </div>
      </div>

      <div class="rounded-[16px] p-3.5 space-y-1 ${isDarkP ? 'bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-sky-500/15 border border-emerald-400/25' : 'bg-[#FAF7FA] border border-white'}">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-extrabold ${isDarkP ? 'text-emerald-200' : 'text-[#10B981]'}">💰 ${bp.targetAgeLabel} 預估稅後月領息</span>
          <span class="text-[9.5px] font-bold px-2 py-0.5 rounded-full tabular-nums ${isDarkP ? 'bg-emerald-500/20 text-emerald-200' : 'bg-emerald-100/80 text-[#10B981]'}">實領 ${bp.effectiveQqqiYieldPct}%</span>
        </div>
        <div class="bm-amount-transition text-[24px] sm:text-[26px] font-black tabular-nums tracking-tight leading-tight ${isDarkP ? 'text-emerald-300' : 'text-[#10B981]'}">${formatMoneyRich(bp.monthlyIncomeMop, 'MOP')}<span class="text-xs font-bold opacity-75">/月</span></div>
        <div class="text-[10px] tabular-nums leading-snug ${isDarkP ? 'text-purple-200/75' : 'text-[#6B7280]'}">
          ${qqqiPct}% QQQI ${tax30On ? '稅後' : '稅前'} + ${schgPct}% SCHG ${sell4On ? `年賣4% (+${formatMoney(bp.schgMonthlySellMop, 'MOP')})` : '抗通膨'}
        </div>
      </div>
    </div>

    <!-- Real-time Achievement Progress Bar & Milestones -->
    <div class="rounded-[16px] p-3 space-y-2 ${isDarkP ? 'bg-white/5 border border-white/10' : 'bg-[#FAF7FA] border border-white'}">
      <div class="flex items-center justify-between gap-2 text-[11px]">
        <span class="font-extrabold ${isDarkP ? 'text-white' : 'text-[#2d1b2e]'}">🚀 SCHG／美股現值達成進度</span>
        <span class="font-black tabular-nums ${isDarkP ? 'text-pink-300' : 'text-pink-600'}">${bp.achievePctText}%</span>
      </div>
      <div class="h-2.5 rounded-full overflow-hidden ${isDarkP ? 'bg-white/10' : 'bg-white border border-pink-100'}">
        <div class="h-full rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-500 transition-all duration-500" style="width:${Math.max(bp.openingMop > 0 ? 2 : 0, bp.achievePctRaw)}%"></div>
      </div>
      <div class="flex items-center justify-between gap-2 flex-wrap text-[10px] tabular-nums ${isDarkP ? 'text-purple-200/75' : 'text-slate-500'}">
        <span>已持有 <b class="${isDarkP ? 'text-white' : 'text-slate-800'}">${formatMoney(bp.openingMop, 'MOP')}</b> · 距下個百萬 (${formatMoney(bp.nextMillionMop, 'MOP')}) 差 <b>${formatMoney(bp.gapToNextMillionMop, 'MOP')}</b></span>
        <span class="font-bold ${isDarkP ? 'text-amber-300' : 'text-amber-700'}">⏳ ${bp.countdownText}</span>
      </div>
    </div>

    <!-- 31 ~ 48 Age Dual-Curve Compound Chart -->
    <div class="space-y-2.5">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-xs font-extrabold ${isDarkP ? 'text-white' : 'text-[#2d1b2e]'}">📊 31 歲 ～ ${bp.targetAgeLabel} 累計本金 vs. 預估總資產</span>
        <span class="text-[10px] ${isDarkP ? 'text-purple-200/65' : 'text-slate-400'}">點擊曲線節點查看該歲數月領息</span>
      </div>
      <div class="relative h-56 w-full">
        <canvas id="retire48Chart"></canvas>
      </div>
      <!-- Quick Age Pills & Clickable Node Inspector -->
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        ${quickAges.map(pt => {
          const pIdx = bp.points.indexOf(pt);
          const active = pIdx === selIdx;
          return `<button type="button" data-r48-node-idx="${pIdx}" class="tap-scale shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold tabular-nums transition ${active ? 'bm-primary-pill text-white shadow-xs' : (isDarkP ? 'bg-white/10 text-purple-200 hover:bg-white/15' : 'bg-pink-50 text-slate-600 border border-pink-100 hover:bg-pink-100/70')}">${pt.label}</button>`;
        }).join('')}
      </div>
      <div id="retire48NodeDetail" class="rounded-[18px] px-3.5 py-2.5 flex items-center justify-between gap-2 flex-wrap ${isDarkP ? 'bg-white/8 border border-white/12' : 'bg-[#fff9fc] border border-pink-200/70'}">
        <div class="min-w-0">
          <div class="text-[11px] font-extrabold ${isDarkP ? 'text-pink-200' : 'text-pink-700'}">✨ ${selPt.ageText} ${cfg.realPurchasingPower ? '今日購買力切片' : '預估切片'}</div>
          <div class="text-[10px] tabular-nums mt-0.5 ${isDarkP ? 'text-purple-200/75' : 'text-slate-500'}">
            累計本金 ${formatMoney(selPt.principal, 'MOP')} · 央積金 ${formatMoney(selPt.cpfBalance, 'MOP')}
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-xs font-black tabular-nums ${isDarkP ? 'text-white' : 'text-[#2d1b2e]'}">資產 ${formatMoney(selPt.totalAssets, 'MOP')}</div>
          <div class="text-[10.5px] font-extrabold tabular-nums ${isDarkP ? 'text-emerald-300' : 'text-emerald-600'}">預估月領息 ${formatMoney(selPt.monthlyIncome, 'MOP')}/月</div>
        </div>
      </div>
    </div>

    <!-- Real Historical Net Worth Climb Curve (from Monthly Snapshots) -->
    <div class="pt-3 border-t space-y-2 ${isDarkP ? 'border-white/10' : 'border-pink-200/60'}">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-extrabold ${isDarkP ? 'text-white' : 'text-[#2d1b2e]'}">📈 歷史真實淨值爬坡曲線</span>
        <span class="text-[10px] font-bold tabular-nums ${isDarkP ? 'text-emerald-300/85' : 'text-emerald-700'}">已記錄 ${(state.monthlySnapshots || []).length} 個月快照</span>
      </div>
      <div class="relative h-36 w-full">
        <canvas id="realNetWorthHistoryChart"></canvas>
      </div>
      <div class="text-[10px] ${isDarkP ? 'text-purple-200/60' : 'text-slate-400'}">每月開啟 App 自動快照一次，真實記錄從負債歸零到資產累積的每一步</div>
    </div>
  </section>`;
})()}
`;
const alloc = {};
holdings.forEach(h => {
if (!h) return;
const val = convertCurrency(h.value, h.currency || base, base);
const cls = h.assetClass || '其他';
alloc[cls] = (alloc[cls] || 0) + val;
});
const allocCanvas = document.getElementById('allocationChart');
if (allocCanvas && typeof Chart !== 'undefined') {
const isDarkAlloc = !!(state.theme && state.theme.darkMode);
const allocPalette = isDarkAlloc ? ['#c084fc', '#f472b6', '#38bdf8', '#fbbf24'] : ['#10b981', '#6366f1', '#f472b6', '#f59e0b'];
const ctxAlloc = allocCanvas.getContext('2d');
allocationChartInstance = new Chart(ctxAlloc, {
type: 'doughnut',
data: {
labels: Object.keys(alloc).length ? Object.keys(alloc) : ['尚無資料'],
datasets: [{
data: Object.keys(alloc).length ? Object.values(alloc).map(v => Math.round(v)) : [1],
backgroundColor: Object.keys(alloc).length ? allocPalette : [isDarkAlloc ? '#3b2458' : '#e2e8f0'],
borderColor: isDarkAlloc ? 'rgba(28, 17, 48, 0.9)' : '#ffffff',
borderWidth: 2,
hoverOffset: 5
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
cutout: '68%',
plugins: {
legend: { position: 'right', labels: { boxWidth: 10, padding: 12, color: isDarkAlloc ? '#f3e8ff' : '#475569', font: { size: 11, weight: '600' } } }
}
}
});
}
const r48Canvas = document.getElementById('retire48Chart');
if (r48Canvas && typeof Chart !== 'undefined') {
const bpChart = computeRetire48Blueprint();
window.__lastRetire48Points = bpChart.points;
const isDarkR48 = !!(state.theme && state.theme.darkMode);
const ctxR48 = r48Canvas.getContext('2d');
const gradFill = ctxR48.createLinearGradient(0, 0, 0, 220);
gradFill.addColorStop(0, isDarkR48 ? 'rgba(244, 114, 182, 0.34)' : 'rgba(244, 114, 182, 0.28)');
gradFill.addColorStop(1, isDarkR48 ? 'rgba(167, 139, 250, 0.02)' : 'rgba(167, 139, 250, 0.02)');
const initActiveIdx = typeof state.retire48SelectedIdx === 'number' && bpChart.points[state.retire48SelectedIdx] ? state.retire48SelectedIdx : (bpChart.points.length - 1);
const retire48CrosshairPlugin = {
  id: 'retire48Crosshair',
  afterDatasetsDraw(chart) {
    const idx = typeof chart.__activeIdx === 'number' ? chart.__activeIdx : initActiveIdx;
    const meta = chart.getDatasetMeta(0);
    const ptEl = meta && meta.data && meta.data[idx];
    if (!ptEl || !chart.chartArea) return;
    const { top, bottom } = chart.chartArea;
    const c = chart.ctx;
    c.save();
    c.beginPath();
    c.setLineDash([4, 4]);
    c.lineWidth = 1;
    c.strokeStyle = isDarkR48 ? 'rgba(244, 114, 182, 0.72)' : 'rgba(236, 72, 153, 0.65)';
    c.moveTo(ptEl.x, top);
    c.lineTo(ptEl.x, bottom);
    c.stroke();
    c.restore();
  }
};
retire48ChartInstance = new Chart(ctxR48, {
type: 'line',
plugins: [retire48CrosshairPlugin],
data: {
labels: bpChart.points.map(p => p.label),
datasets: [
{
label: bpChart.cfg.realPurchasingPower ? '今日購買力資產 (MOP)' : '預估總資產 (MOP)',
data: bpChart.points.map(p => p.totalAssets),
borderColor: isDarkR48 ? '#f472b6' : '#ec4899',
backgroundColor: gradFill,
borderWidth: 2.5,
fill: true,
tension: 0.34,
pointRadius: 3,
pointHoverRadius: 6,
pointBackgroundColor: isDarkR48 ? '#fbcfe8' : '#ec4899',
pointBorderColor: isDarkR48 ? '#181028' : '#ffffff',
pointBorderWidth: 1.5
},
{
label: '累計本金 (MOP)',
data: bpChart.points.map(p => p.principal),
borderColor: isDarkR48 ? '#67e8f9' : '#8b5cf6',
backgroundColor: 'transparent',
borderWidth: 2,
borderDash: [5, 4],
fill: false,
tension: 0.25,
pointRadius: 2,
pointHoverRadius: 5,
pointBackgroundColor: isDarkR48 ? '#67e8f9' : '#8b5cf6'
}
]
},
options: {
responsive: true,
maintainAspectRatio: false,
interaction: { mode: 'index', intersect: false },
onHover: (evt, elements) => {
if (!elements || !elements.length) return;
const idx = elements[0].index;
if (retire48ChartInstance && retire48ChartInstance.__activeIdx !== idx) {
  if (window.selectRetire48Node) window.selectRetire48Node(idx, true);
}
},
onClick: (evt, elements) => {
if (!elements || !elements.length) return;
const idx = elements[0].index;
if (window.selectRetire48Node) window.selectRetire48Node(idx, true);
},
plugins: {
legend: {
position: 'top',
align: 'end',
labels: {
boxWidth: 10,
boxHeight: 10,
usePointStyle: true,
color: isDarkR48 ? '#F8F5FF' : '#475569',
font: { size: 10.5, weight: '700' }
}
},
tooltip: {
enabled: true,
backgroundColor: isDarkR48 ? 'rgba(30, 27, 43, 0.92)' : 'rgba(255, 255, 255, 0.96)',
titleColor: isDarkR48 ? '#F8F5FF' : '#1E1B2E',
bodyColor: isDarkR48 ? '#A89EC9' : '#475569',
borderColor: isDarkR48 ? 'rgba(255, 255, 255, 0.12)' : 'rgba(236, 72, 153, 0.18)',
borderWidth: 1,
padding: 10,
cornerRadius: 12
}
},
scales: {
x: {
grid: { display: false },
ticks: {
color: isDarkR48 ? '#A89EC9' : '#64748b',
font: { size: 10, weight: '700', family: "'Plus Jakarta Sans', sans-serif" },
maxRotation: 0,
autoSkip: true,
maxTicksLimit: 8
}
},
y: {
border: { dash: [4, 4] },
grid: { color: isDarkR48 ? 'rgba(255, 255, 255, 0.10)' : 'rgba(236, 72, 153, 0.08)' },
ticks: {
color: isDarkR48 ? '#A89EC9' : '#64748b',
font: { size: 10, weight: '700', family: "'Plus Jakarta Sans', sans-serif" },
callback: (v) => {
const num = Number(v) || 0;
if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
if (num >= 1000) return Math.round(num / 1000) + 'k';
return num;
}
}
}
}
}
});
retire48ChartInstance.__activeIdx = initActiveIdx;
retire48ChartInstance.draw();
}
const realNwCanvas = document.getElementById('realNetWorthHistoryChart');
if (realNwCanvas && typeof Chart !== 'undefined') {
const snaps = (Array.isArray(state.monthlySnapshots) && state.monthlySnapshots.length)
  ? state.monthlySnapshots
  : [{ ym: getActiveMonthKey(), netWorth: getTotals().netWorth, totalLiabilities: getTotals().totalLiabilities }];
const isDarkHist = !!(state.theme && state.theme.darkMode);
const ctxHist = realNwCanvas.getContext('2d');
const histGrad = ctxHist.createLinearGradient(0, 0, 0, 140);
histGrad.addColorStop(0, isDarkHist ? 'rgba(52, 211, 153, 0.28)' : 'rgba(16, 185, 129, 0.22)');
histGrad.addColorStop(1, 'rgba(16, 185, 129, 0.01)');
realNetWorthChartInstance = new Chart(ctxHist, {
type: 'line',
data: {
labels: snaps.map(s => s.ym),
datasets: [
{
label: '真實淨資產',
data: snaps.map(s => Math.round(Number(s.netWorth) || 0)),
borderColor: isDarkHist ? '#34d399' : '#10b981',
backgroundColor: histGrad,
borderWidth: 2.2,
fill: true,
tension: 0.3,
pointRadius: 4,
pointBackgroundColor: isDarkHist ? '#6ee7b7' : '#10b981'
},
{
label: '總負債',
data: snaps.map(s => Math.round(Number(s.totalLiabilities) || 0)),
borderColor: isDarkHist ? '#fb7185' : '#f43f5e',
backgroundColor: 'transparent',
borderWidth: 1.8,
borderDash: [4, 4],
fill: false,
tension: 0.3,
pointRadius: 3,
pointBackgroundColor: isDarkHist ? '#fda4af' : '#f43f5e'
}
]
},
options: {
responsive: true,
maintainAspectRatio: false,
plugins: {
legend: {
position: 'top',
align: 'end',
labels: { boxWidth: 8, boxHeight: 8, usePointStyle: true, color: isDarkHist ? '#F8F5FF' : '#475569', font: { size: 10, weight: '700' } }
},
tooltip: {
enabled: true,
backgroundColor: isDarkHist ? 'rgba(30, 27, 43, 0.92)' : 'rgba(255, 255, 255, 0.96)',
titleColor: isDarkHist ? '#F8F5FF' : '#1E1B2E',
bodyColor: isDarkHist ? '#A89EC9' : '#475569',
borderColor: isDarkHist ? 'rgba(255, 255, 255, 0.12)' : 'rgba(236, 72, 153, 0.18)',
borderWidth: 1,
padding: 8,
cornerRadius: 10
}
},
scales: {
x: { grid: { display: false }, ticks: { color: isDarkHist ? '#A89EC9' : '#64748b', font: { size: 9.5, weight: '700' } } },
y: {
border: { dash: [4, 4] },
grid: { color: isDarkHist ? 'rgba(255, 255, 255, 0.10)' : 'rgba(236,72,153,0.08)' },
ticks: {
color: isDarkHist ? '#A89EC9' : '#64748b',
font: { size: 9.5, weight: '700' },
callback: (v) => {
const n = Number(v) || 0;
if (Math.abs(n) >= 1000) return Math.round(n / 1000) + 'k';
return n;
}
}
}
}
}
});
}
} else {
const { ranked, starredSet, rawQ } = getFilteredRankedAiStocks();
const strategies = [
['balanced', '綜合最優'],
['value', '價值低估'],
['defensive', '穩健防禦'],
['growth', '成長動能']
];
const risks = [
['conservative', '保守'],
['moderate', '平衡'],
['aggressive', '積極']
];
const sent = state.marketSentiment || { vix: 18.73, vixChangePct: -2.75, vixUpdated: '2026-12-02 收盤', news: [] };
const vixVal = Number(sent.vix) || 18.73;
const vixPctBar = Math.min(100, Math.max(8, Math.round((vixVal / 40) * 100)));
const vixZone = vixVal >= 25 ? '市場較恐慌 · 先守現金與防禦股' : (vixVal < 15 ? '市場偏樂觀 · 留意追高風險' : '情緒平穩 · 適合分批慢慢買');
const vixDot = vixVal >= 25 ? '🔴' : (vixVal < 15 ? '🟢' : '🟡');
const newsHtml = (sent.news || []).slice(0, 3).map(n => `
<a href="${n.url}" target="_blank" rel="noopener noreferrer" class="block rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 p-2.5 transition">
<div class="flex items-center justify-between gap-2">
<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 text-emerald-100">${n.tag}</span>
<span class="text-[10px] text-emerald-200/80 flex items-center gap-0.5">${n.source} <i data-lucide="external-link" class="w-2.5 h-2.5"></i></span>
</div>
<div class="text-[11px] font-bold text-white mt-1 leading-snug">${n.title}</div>
<div class="text-[10px] text-emerald-100/80 mt-0.5 leading-relaxed">${n.summary}</div>
</a>
`).join('');

const cardsHtml = buildAiStockCardsHtml(ranked, starredSet, rawQ, base);

const activeMood = (state.aiStrategy === 'defensive' && state.aiRisk === 'conservative') ? 'steady' : ((state.aiStrategy === 'value' && state.aiRisk === 'aggressive') ? 'dip' : ((state.aiStrategy === 'balanced' && state.aiRisk === 'moderate') ? 'growth' : ''));

container.innerHTML = `
${subTabsHtml}
<div class="space-y-5 md:space-y-0 md:grid md:grid-cols-12 md:gap-5 items-start">
<div class="md:col-span-5 space-y-5 min-w-0">
<div class="v6-hero-glass relative overflow-hidden rounded-[24px] wealth-night-hero bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 text-white p-5 shadow-md space-y-3.5">
<div class="flex items-center justify-between gap-2">
<div class="flex items-center gap-1.5">
<span class="text-sm">${vixDot}</span>
<span class="text-xs font-bold tracking-wide text-emerald-100">AI 市場氣象 · VIX 恐慌指數</span>
</div>
<button type="button" id="refreshStocksBtn" class="tap-scale text-[11px] px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold transition flex items-center gap-1 shrink-0 backdrop-blur">
<i data-lucide="refresh-cw" class="w-3 h-3"></i><span>更新報價</span>
</button>
</div>

<div class="flex items-end justify-between gap-3">
<div>
<div class="flex items-baseline gap-2">
<span class="text-3xl font-extrabold tabular-nums tracking-tight">${vixVal.toFixed(2)}</span>
<span class="text-xs font-bold tabular-nums ${sent.vixChangePct <= 0 ? 'text-emerald-300' : 'text-rose-300'}">${sent.vixChangePct >= 0 ? '+' : ''}${sent.vixChangePct}%</span>
</div>
<div class="text-[10px] text-emerald-200/75 mt-0.5">CBOE VIX · ${sent.vixUpdated || '最新收盤'}</div>
</div>
<span class="text-[11px] font-bold px-3 py-1 rounded-full bg-white/15 text-emerald-100 border border-white/15">${vixZone}</span>
</div>

<div class="space-y-1">
<div class="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
<div class="h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-rose-400" style="width:${vixPctBar}%"></div>
</div>
<div class="flex justify-between text-[9px] text-emerald-200/70">
<span>0 低波動</span><span>15 正常</span><span>25 警戒</span><span>40+ 恐慌</span>
</div>
</div>

<details class="group pt-1 border-t border-white/10">
<summary class="cursor-pointer list-none flex items-center justify-between text-[11px] font-semibold text-emerald-100/90 hover:text-white transition">
<span>📰 展開近期財經新聞與風險摘要 (${(sent.news || []).slice(0, 3).length} 則)</span>
<span class="text-[10px] opacity-75 group-open:rotate-180 transition-transform">▼</span>
</summary>
<div class="space-y-2 mt-2.5">
${newsHtml}
</div>
</details>
</div>

<div class="bg-white/95 rounded-[24px] border border-pink-100/80 p-4.5 p-4 card-soft space-y-3.5">
<div class="grid grid-cols-3 gap-2.5">
<button type="button" data-ai-mood="steady" class="tap-scale py-2.5 px-2 rounded-2xl border text-center transition ${activeMood === 'steady' ? 'bg-sky-50 border-sky-300 ring-1 ring-sky-200' : 'bg-[#fff9fb] border-pink-100/70 hover:bg-sky-50/50'}">
<div class="text-sm">🛡️</div>
<div class="text-[11px] font-bold text-slate-800 mt-0.5">穩穩領息</div>
</button>
<button type="button" data-ai-mood="growth" class="tap-scale py-2.5 px-2 rounded-2xl border text-center transition ${activeMood === 'growth' ? 'bg-pink-50 border-pink-300 ring-1 ring-pink-200' : 'bg-[#fff9fb] border-pink-100/70 hover:bg-pink-50/50'}">
<div class="text-sm">🌸</div>
<div class="text-[11px] font-bold text-slate-800 mt-0.5">長線複利</div>
</button>
<button type="button" data-ai-mood="dip" class="tap-scale py-2.5 px-2 rounded-2xl border text-center transition ${activeMood === 'dip' ? 'bg-amber-50 border-amber-300 ring-1 ring-amber-200' : 'bg-[#fff9fb] border-pink-100/70 hover:bg-amber-50/50'}">
<div class="text-sm">💎</div>
<div class="text-[11px] font-bold text-slate-800 mt-0.5">趁低撿便宜</div>
</button>
</div>

<div class="flex items-center justify-between gap-2 flex-wrap">
<div class="ledger-type-pills h-8 inline-flex items-center rounded-full p-0.5 text-[11px]">
<button type="button" data-ai-type="all" class="ledger-type-pill px-2.5 h-7 inline-flex items-center justify-center rounded-full font-semibold transition ${state.aiTypeFilter === 'all' ? 'is-active' : ''}">全部</button>
<button type="button" data-ai-type="etf" class="ledger-type-pill px-2.5 h-7 inline-flex items-center justify-center rounded-full font-semibold transition ${state.aiTypeFilter === 'etf' ? 'is-active' : ''}">ETF</button>
<button type="button" data-ai-type="stock" class="ledger-type-pill px-2.5 h-7 inline-flex items-center justify-center rounded-full font-semibold transition ${state.aiTypeFilter === 'stock' ? 'is-active' : ''}">美股</button>
<button type="button" data-ai-type="hk" class="ledger-type-pill px-2.5 h-7 inline-flex items-center justify-center rounded-full font-semibold transition ${state.aiTypeFilter === 'hk' ? 'is-active' : ''}">港股</button>
<button type="button" data-ai-type="starred" class="ledger-type-pill px-2.5 h-7 inline-flex items-center justify-center rounded-full font-semibold transition ${state.aiTypeFilter === 'starred' ? 'is-active' : ''}">★ ${starredSet.size}</button>
</div>
<span id="aiStockCountBadge" class="text-[10px] font-semibold text-slate-400 tabular-nums">${ranked.length} 檔標的</span>
</div>

<div class="relative w-full min-w-0">
<div class="flex items-center gap-2 w-full min-w-0">
<input id="customTickerInput" type="text" autocomplete="off" maxlength="24" value="${(state.aiSearchQuery || '').replace(/"/g, '&quot;')}" placeholder="搜代碼、中文名或高息（如 騰訊 / 0700）" class="ledger-search-input compact-pill-input flex-1 min-w-0 w-full h-8 px-3.5 rounded-full border border-pink-100 bg-[#fff9fb] text-xs focus:outline-none focus:ring-2 focus:ring-pink-300" />
<button type="button" id="addCustomTickerBtn" class="bm-primary-pill tap-scale h-8 px-4 rounded-full text-white text-[11px] font-bold shrink-0 whitespace-nowrap transition">+ 追蹤</button>
</div>
<div id="tickerSuggestBox" class="hidden absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-pink-200 shadow-xl z-30 max-h-56 overflow-y-auto divide-y divide-pink-50"></div>
</div>

<details class="group pt-2.5 border-t border-pink-100/70">
<summary class="cursor-pointer list-none flex items-center justify-between text-[11px] font-bold text-slate-600">
<span>⚙️ 細部調整：${(strategies.find(([k]) => k === state.aiStrategy) || strategies[0])[1]} · ${(risks.find(([k]) => k === state.aiRisk) || risks[1])[1]}型</span>
<span class="text-[10px] text-pink-500 group-open:hidden">展開</span>
<span class="text-[10px] text-slate-400 hidden group-open:inline">收合</span>
</summary>
<div class="pt-3 space-y-2.5">
<div class="flex flex-wrap gap-1.5">
${strategies.map(([k, label]) => `
<button type="button" data-ai-strategy="${k}" class="px-3 py-1 rounded-full text-[11px] font-semibold transition ${state.aiStrategy === k ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
${label}
</button>
`).join('')}
</div>
<div class="flex items-center justify-between">
<span class="text-[11px] font-medium text-slate-500">投資性格</span>
<div class="ledger-type-pills h-8 inline-flex items-center rounded-full p-0.5">
${risks.map(([k, label]) => `
<button type="button" data-ai-risk="${k}" class="ledger-type-pill px-2.5 h-7 inline-flex items-center justify-center rounded-full text-[11px] font-semibold transition ${state.aiRisk === k ? 'is-active' : ''}">
${label}
</button>
`).join('')}
</div>
</div>
</div>
</details>
</div>

<div class="ai-diagnosis-glass rounded-[24px] p-4">
<div class="flex items-center justify-between gap-2.5">
<div class="flex items-center gap-2.5 min-w-0">
<span class="w-8 h-8 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 text-white flex items-center justify-center shrink-0 shadow-sm">
<i data-lucide="sparkles" class="w-4 h-4"></i>
</span>
<div class="min-w-0">
<div class="text-xs font-extrabold text-slate-900 truncate">AI 個人化投資診斷</div>
<div class="text-[10px] text-slate-400 truncate">${(getGeminiKey() || getProxyUrl()) ? 'Gemini 雲端 · 結合淨資產與負債比' : '本機智慧引擎 · 結合負債與 VIX'}</div>
</div>
</div>
<div class="flex items-center gap-1.5 shrink-0">
${(!getGeminiKey() && !getProxyUrl()) ? `<button type="button" id="openGeminiModalFromAiBtn" class="ledger-ctrl-btn tap-scale h-8 px-2.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600 text-[10px] font-bold whitespace-nowrap transition">綁定 Key</button>` : ''}
<button type="button" id="runGeminiAnalysisBtn" class="bm-primary-pill tap-scale h-8 px-3.5 rounded-full text-white text-[11px] font-bold transition whitespace-nowrap">
✨ 一鍵診斷
</button>
</div>
</div>
<div id="geminiAnalysisOutput" class="${state.lastGeminiAdvice ? '' : 'hidden '}mt-3.5 text-xs text-slate-700 leading-relaxed whitespace-pre-line bg-white/75 rounded-2xl p-3.5 border border-pink-100/80">${state.lastGeminiAdvice || ''}</div>
</div>

${(() => {
const allSt = state.marketStocks || [];
if (allSt.length < 2) return '';
const leftSym = state.pkLeft || allSt[0].symbol;
const rightSym = state.pkRight || allSt[1].symbol;
const sL = allSt.find(s => s.symbol === leftSym) || allSt[0];
const sR = allSt.find(s => s.symbol === rightSym) || allSt[1];
const scoreL = computeAiScore(sL);
const scoreR = computeAiScore(sR);
const fv = (score) => {
const r = score >= 88 ? 0.095 : 0.075;
return Math.round(500 * ((Math.pow(1 + r / 12, 60) - 1) / (r / 12)));
};
const winner = scoreL === scoreR ? '平手' : (scoreL > scoreR ? `${sL.symbol} 勝出` : `${sR.symbol} 勝出`);
return `
<details class="bg-white/95 rounded-[20px] border border-pink-100/80 p-4 card-soft group" ${state.pkOpen ? 'open' : ''}>
<summary id="pkDetailsSummary" class="cursor-pointer list-none flex items-center justify-between">
<div class="flex items-center gap-2">
<span class="text-xs font-extrabold text-slate-900">⚖️ 雙標的 PK 對比</span>
<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">${sL.symbol} vs ${sR.symbol} · ${winner}</span>
</div>
<span class="text-[10px] text-slate-400 group-open:rotate-180 transition-transform">▼</span>
</summary>
<div class="space-y-2.5 mt-3">
<div class="grid grid-cols-2 gap-2">
<select id="pkLeftSelect" class="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800">
${allSt.map(s => `<option value="${s.symbol}" ${s.symbol === sL.symbol ? 'selected' : ''}>${s.symbol} · ${s.name.slice(0, 8)}</option>`).join('')}
</select>
<select id="pkRightSelect" class="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800">
${allSt.map(s => `<option value="${s.symbol}" ${s.symbol === sR.symbol ? 'selected' : ''}>${s.symbol} · ${s.name.slice(0, 8)}</option>`).join('')}
</select>
</div>
<div class="grid grid-cols-2 gap-2 text-[11px]">
<div class="rounded-2xl bg-[#fff9fb] border ${scoreL >= scoreR ? 'border-emerald-200' : 'border-pink-100'} p-3 space-y-1">
<div class="font-extrabold text-slate-900 flex items-center justify-between"><span>${sL.symbol}</span><span class="text-emerald-700">${scoreL} 分</span></div>
<div class="tabular-nums font-bold text-slate-900">${formatMoney(sL.price, sL.currency, true)} <span class="text-[10px] ${sL.changePct >= 0 ? 'text-emerald-600' : 'text-rose-500'}">${sL.changePct >= 0 ? '+' : ''}${sL.changePct}%</span></div>
<div class="text-[10px] text-slate-500">P/E ${sL.pe}x · 殖利率 ${sL.divYield}%</div>
<div class="text-[10px] font-semibold text-emerald-700">月存$500 五年 ≈ $${fv(scoreL).toLocaleString()}</div>
</div>
<div class="rounded-2xl bg-[#fff9fb] border ${scoreR >= scoreL ? 'border-emerald-200' : 'border-pink-100'} p-3 space-y-1">
<div class="font-extrabold text-slate-900 flex items-center justify-between"><span>${sR.symbol}</span><span class="text-emerald-700">${scoreR} 分</span></div>
<div class="tabular-nums font-bold text-slate-900">${formatMoney(sR.price, sR.currency, true)} <span class="text-[10px] ${sR.changePct >= 0 ? 'text-emerald-600' : 'text-rose-500'}">${sR.changePct >= 0 ? '+' : ''}${sR.changePct}%</span></div>
<div class="text-[10px] text-slate-500">P/E ${sR.pe}x · 殖利率 ${sR.divYield}%</div>
<div class="text-[10px] font-semibold text-emerald-700">月存$500 五年 ≈ $${fv(scoreR).toLocaleString()}</div>
</div>
</div>
</div>
</details>`;
})()}

</div>
<div class="md:col-span-7 space-y-4 min-w-0">
<div id="aiStockCardsWrap" class="space-y-4">${cardsHtml}</div>
<p class="text-[10px] text-slate-400 text-center px-2 leading-relaxed">
內建 100 檔精選 ETF／美股／港股（已串接雲端免 Key 即時美股／港股報價）；AI 評分僅供個人研究參考，不構成投資建議。
</p>
</div>
</div>
`;
}
}
function renderSettings(container) {
const currOpts = [
['MOP', '🇲🇴 MOP'],
['HKD', '🇭🇰 HKD'],
['USD', '🇺🇸 USD'],
['CNY', '🇨🇳 CNY']
];
const curAccentInfo = { name: '櫻花粉', dots: ['#f472b6', '#f9a8d4', '#c084fc'] };
const hasGemini = !!(getGeminiKey() || getProxyUrl());
const hasFinnhub = !!(getFinnhubKey() || getTwelveKey() || getProxyUrl());
const lockOn = !!(state.security && state.security.lockEnabled);
const nickDisplay = (state.theme?.nickname && state.theme.nickname.trim()) ? state.theme.nickname.trim() : '雄力';
const txCount = (state.transactions || []).length;
const activeDays = new Set((state.transactions || []).map(tx => tx.date).filter(Boolean)).size;
const isFbSignedIn = !!window.__fbCurrentUser;
const isCloudAuto = isFbSignedIn;
const currFlag = (currOpts.find(([c]) => c === state.baseCurrency) || ['MOP', '🇲🇴 MOP'])[1];
const base = state.baseCurrency || 'MOP';
const subTab = state.settingsSubTab === 'system' ? 'system' : 'space';
const { cashTotal, totalAssets, totalLiabilities, monthIncome, monthExpense } = getTotals();
const sr = monthIncome > 0 ? Math.round(((monthIncome - monthExpense) / monthIncome) * 100) : 0;
const stInfo = computeLoggingStreak();
const todayStr = getLocalIsoDate();
const todayExpCount = (state.transactions || []).filter(t => t.type === 'expense' && t.date === todayStr).length;
const hasNlpOr10 = txCount >= 10 || (state.transactions || []).some(t => (t.methodLabel || '').includes('一句話'));
const emergencyFloorBase = convertCurrency(30000, 'MOP', base);
const goalsPctAvg = (state.goals || []).length ? Math.round((state.goals.reduce((s, g) => s + Math.min(1, (g.current || 0) / Math.max(1, g.target || 1)), 0) / state.goals.length) * 100) : 0;
const uniqueCurrencies = new Set([...(state.accounts || []).map(a => a.currency), ...(state.holdings || []).map(h => h.currency)].filter(Boolean));
const cpfInfo = getMacauCpfData();

const isDarkSp = !!(state.theme && state.theme.darkMode);
const badges = [
  { group: '財富與澳門', icon: '🪶', glyph: 'feather', theme: 'rose', name: '零債輕盈', ok: totalLiabilities <= 0 && totalAssets > 0, desc: '擁有正資產且維持零卡債', prog: totalLiabilities <= 0 ? '零負債' : '清債中', quote: '無債一身輕，所有收入都能為自己累積！' },
  { group: '習慣養成', icon: '🌟', glyph: 'shieldStar', theme: 'lavender', name: '星光守衛日', ok: todayExpCount === 0 && txCount >= 1, desc: '達成當日零消費守衛', prog: todayExpCount === 0 ? '今日達成' : '明日再戰', quote: '今天零消費，荷包君跟布可醬都超開心！' },
  { group: '財富與澳門', icon: '📈', glyph: 'chartUp', theme: 'aqua', name: '複利種子', ok: (state.holdings || []).length >= 1, desc: '建立第 1 筆股票或 ETF 持倉', prog: `${(state.holdings || []).length} 檔`, quote: '讓優質資產替你 24 小時打工！' },
  { group: '儲蓄防守', icon: '💎', glyph: 'piggy', theme: 'coral', name: '儲蓄 20%+', ok: sr >= 20, desc: '本月儲蓄率達 20% 以上', prog: `${Math.max(0, sr)}%`, quote: '穩穩存下兩成以上收入，財富雪球啟動！' },
  { group: '習慣養成', icon: '🔥', glyph: 'flameCal', theme: 'amber', name: '7 天約定', ok: stInfo.streak >= 7, desc: '連續 7 天與布可醬記帳', prog: `${Math.min(7, stInfo.streak)}/7 天`, quote: '連續一週不間斷，這份自律超迷人！' },
  { group: '財富與澳門', icon: '🏛️', glyph: 'lotus', theme: 'orchid', name: '澳門央積金', ok: (cpfInfo.totalMop || 0) > 0, desc: '建立並追蹤澳門央積金專戶', prog: cpfInfo.totalMop > 0 ? '已追蹤' : '待設定', quote: '把澳門退休福利也算進長線藍圖超專業！' },
  { group: '習慣養成', icon: '🌸', glyph: 'blossom', theme: 'rose', name: '初次記帳', ok: txCount >= 1, desc: '記錄第 1 筆收支帳目', prog: `${Math.min(1, txCount)}/1 筆`, quote: '萬事起頭難，你已經踏出最棒的第一步！' },
  { group: '習慣養成', icon: '⚡', glyph: 'bolt', theme: 'amber', name: '快記達人', ok: hasNlpOr10, desc: '累計 10 筆帳目或使用一句話秒記', prog: `${Math.min(10, txCount)}/10 筆`, quote: '記帳速度像閃電一樣俐落！' },
  { group: '儲蓄防守', icon: '🛡️', glyph: 'vault', theme: 'aqua', name: '預備金盾牌', ok: cashTotal >= emergencyFloorBase, desc: '可用現金達 MOP$ 30,000 以上', prog: cashTotal >= emergencyFloorBase ? '已達成' : '累積中', quote: '手裡有緊急預備金，遇事完全不慌！' },
  { group: '儲蓄防守', icon: '🎀', glyph: 'hourglass', theme: 'lavender', name: '冷靜大師', ok: (state.savedFromWishlistMOP || 0) > 0, desc: '透過 48h 心願單成功省下一筆消費', prog: formatMoney(convertCurrency(state.savedFromWishlistMOP || 0, 'MOP', base), base), quote: '克制住衝動消費的你最閃耀！' },
  { group: '儲蓄防守', icon: '🫧', glyph: 'jar', theme: 'coral', name: '星願瓶進度', ok: goalsPctAvg >= 50 || (state.goals || []).some(g => g.current >= g.target && g.target > 0), desc: '儲蓄星願瓶平均進度達 50%', prog: `${goalsPctAvg}%`, quote: '星願瓶慢慢裝滿的感覺太療癒啦！' },
  { group: '財富與澳門', icon: '🌍', glyph: 'globe', theme: 'orchid', name: '多幣別玩家', ok: uniqueCurrencies.size >= 2, desc: '同時管理 2 種以上貨幣資產', prog: `${uniqueCurrencies.size} 幣別`, quote: '跨幣別配置視野拉滿，格局打開！' }
];
window.__buckmeBadgesCache = badges;
const unlocked = badges.filter(b => b.ok).length;
const xpPct = Math.min(100, Math.round((unlocked / badges.length) * 100));
const lvNum = unlocked >= 10 ? 5 : unlocked >= 7 ? 4 : unlocked >= 4 ? 3 : unlocked >= 2 ? 2 : 1;
const lv = unlocked >= 10 ? `Lv.5 星月自由家 👑` : unlocked >= 7 ? `Lv.4 閃耀理財家 ✨` : unlocked >= 4 ? `Lv.3 星光守護者 🌟` : unlocked >= 2 ? `Lv.2 奶油小管家 🎀` : `Lv.1 見習存錢員 🌸`;

const lastBk = Number(state.lastBackupAt) || 0;
const daysSince = lastBk ? Math.floor((Date.now() - lastBk) / 86400000) : null;
const needBackup30Dot = (daysSince === null && txCount >= 1) || (daysSince !== null && daysSince >= 30);
const lastBkTimeStr = lastBk ? new Date(lastBk).toLocaleString('zh-TW', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
const lastBkFile = state.lastBackupFileName ? String(state.lastBackupFileName) : '';
const backupStatusLine = lastBk
  ? `最後備份：${lastBkTimeStr}${lastBkFile ? ` · ${lastBkFile}` : ''}`
  : '尚未建立備份，建議備份至 Google Drive 或本機 JSON';

const ruleCount = Object.keys(state.merchantCatRules || {}).length;

const profileBentoHtml = `
<!-- Top Profile Bento Card (Buckme 7.0 Japanese Flagship) -->
<div class="bm-profile-bento p-4 flex items-center justify-between gap-3">
  <div class="flex items-center gap-3 min-w-0 flex-1">
    <button type="button" id="openThemeModalBtn" class="relative tap-scale shrink-0 group" title="點擊編輯個人檔案與頭像" aria-label="編輯個人檔案與頭像">
      <div class="w-14 h-14 rounded-full p-[2.5px] ${isDarkSp ? 'bg-gradient-to-br from-pink-400/80 via-purple-400/70 to-cyan-300/65 shadow-[0_0_20px_rgba(244,114,182,0.32)]' : 'bg-gradient-to-br from-pink-300 via-white to-purple-300 shadow-sm'}">
        <div class="w-full h-full rounded-full overflow-hidden flex items-center justify-center ${isDarkSp ? 'bg-[#1a112b]' : 'bg-white'}">
          ${state.theme?.avatarDataUrl ? `<img src="${state.theme.avatarDataUrl}" alt="頭像" class="w-full h-full object-cover" />` : (state.theme?.avatarEmoji ? `<span class="text-2xl">${state.theme.avatarEmoji}</span>` : `<img src="${getMascotAvatarUrl()}" alt="${getMascotName()}" class="w-full h-full object-cover" />`)}
        </div>
      </div>
      <span class="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[9px] shadow-xs ${isDarkSp ? 'bg-[#2a1945] text-pink-200 border border-pink-300/40' : 'bg-white text-pink-500 border border-pink-200'}">✎</span>
    </button>
    <div class="min-w-0 flex-1 space-y-1">
      <div class="flex items-center gap-1.5 min-w-0">
        <span class="text-[17px] font-black tracking-tight truncate ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">${nickDisplay}</span>
        <span class="px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wide shrink-0 ${isDarkSp ? 'bg-pink-500/20 text-pink-200 border border-pink-400/30' : 'bg-pink-100/90 text-pink-600 border border-pink-200/70'}">Buckme 7.0</span>
      </div>
      <div class="flex items-center gap-1.5 flex-wrap">
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${isDarkSp ? 'bg-white/10 text-purple-100 border border-white/10' : 'bg-white/85 text-slate-600 border border-pink-100'}">${stInfo.streak >= 1 ? `✨ 連續記帳 ${stInfo.streak} 天` : `✨ 星願等級 Lv.${lvNum}`}</span>
      </div>
    </div>
  </div>
  <button type="button" id="profileSyncStatusBtn" class="tap-scale inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-extrabold shrink-0 whitespace-nowrap transition ${isFbSignedIn ? (isDarkSp ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35' : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80') : (isDarkSp ? 'bg-white/10 text-slate-300 border border-white/15' : 'bg-white/85 text-slate-500 border border-pink-100')}" title="管理雲端即時同步">
    <span class="${isFbSignedIn ? 'bm-sync-dot' : 'w-1.5 h-1.5 rounded-full bg-slate-400'}"></span>
    <span>${isFbSignedIn ? '已同步' : '未同步'}</span>
  </button>
</div>`;

const settingsSeg = `
${profileBentoHtml}
<div class="v6-seg-bar grid grid-cols-2 gap-1.5 rounded-full p-1 ${isDarkSp ? 'bg-white/8 border border-white/12' : 'bg-pink-50/90 border border-pink-100'}">
<button type="button" data-settings-subtab="space" class="tap-scale py-1.5 rounded-full text-xs font-extrabold transition ${subTab === 'space' ? (isDarkSp ? 'bg-gradient-to-r from-pink-500/85 to-purple-500/85 text-white shadow-sm' : 'bg-white text-pink-600 shadow-sm') : (isDarkSp ? 'text-purple-200/75 hover:text-white' : 'text-slate-500 hover:text-slate-800')}">✨ ${getMascotName()}空間</button>
<button type="button" data-settings-subtab="system" class="tap-scale py-1.5 rounded-full text-xs font-extrabold transition ${subTab === 'system' ? (isDarkSp ? 'bg-gradient-to-r from-pink-500/85 to-purple-500/85 text-white shadow-sm' : 'bg-white text-purple-600 shadow-sm') : (isDarkSp ? 'text-purple-200/75 hover:text-white' : 'text-slate-500 hover:text-slate-800')}">⚙️ 系統與安全</button>
</div>
`;

const crystalPalettes = {
  rose:     { c1: '#fbcfe8', c2: '#f472b6', c3: '#fce7f3', inner1: '#fff5fa', inner2: '#fbcfe8', rim: '#f472b6', ink: '#be185d', inkDark: '#fbcfe8', shadow: 'rgba(244,114,182,0.34)' },
  lavender: { c1: '#ddd6fe', c2: '#a78bfa', c3: '#ede9fe', inner1: '#f8f7ff', inner2: '#ddd6fe', rim: '#8b5cf6', ink: '#6d28d9', inkDark: '#ddd6fe', shadow: 'rgba(139,92,246,0.34)' },
  aqua:     { c1: '#a5f3fc', c2: '#22d3ee', c3: '#cffafe', inner1: '#f0fdfa', inner2: '#a5f3fc', rim: '#06b6d4', ink: '#0e7490', inkDark: '#a5f3fc', shadow: 'rgba(6,182,212,0.34)' },
  coral:    { c1: '#fecdd3', c2: '#fb7185', c3: '#ffe4e6', inner1: '#fff5f6', inner2: '#fecdd3', rim: '#f43f5e', ink: '#be123c', inkDark: '#fecdd3', shadow: 'rgba(244,63,94,0.32)' },
  amber:    { c1: '#fde68a', c2: '#f59e0b', c3: '#fef3c7', inner1: '#fffbeb', inner2: '#fde68a', rim: '#f59e0b', ink: '#b45309', inkDark: '#fde68a', shadow: 'rgba(245,158,11,0.32)' },
  orchid:   { c1: '#e9d5ff', c2: '#c084fc', c3: '#f3e8ff', inner1: '#faf5ff', inner2: '#e9d5ff', rim: '#a855f7', ink: '#7e22ce', inkDark: '#e9d5ff', shadow: 'rgba(168,85,247,0.34)' }
};
const lockedPalette = isDarkSp
  ? { c1: 'rgba(148,163,184,0.28)', c2: 'rgba(100,116,139,0.22)', c3: 'rgba(71,85,105,0.24)', inner1: 'rgba(30,24,52,0.72)', inner2: 'rgba(51,42,78,0.68)', rim: 'rgba(203,213,225,0.24)', ink: '#94a3b8', inkDark: '#94a3b8', shadow: 'rgba(0,0,0,0.4)' }
  : { c1: '#e2e8f0', c2: '#cbd5e1', c3: '#f1f5f9', inner1: '#f8fafc', inner2: '#e2e8f0', rim: '#cbd5e1', ink: '#94a3b8', inkDark: '#94a3b8', shadow: 'rgba(100,116,139,0.16)' };

const renderBadgeGlyph = (glyph, stroke) => {
  const s = `stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  switch (glyph) {
    case 'feather':
      return `<path ${s} d="M35 61 C36 47 45 36 58 34 C57 44 50 52 40 54 L35 61 Z"/><path ${s} d="M35 61 L48 45"/><circle ${s} cx="55.5" cy="56.5" r="7" fill="${stroke}" fill-opacity="0.12"/><text x="55.5" y="59.8" text-anchor="middle" font-size="9.5" font-weight="800" fill="${stroke}">$</text>`;
    case 'shieldStar':
      return `<path ${s} d="M46 33 L58 38 V49 C58 57 52.5 62.5 46 65.5 C39.5 62.5 34 57 34 49 V38 Z" fill="${stroke}" fill-opacity="0.10"/><path ${s} d="M46 42 L48 46.5 L53 47 L49.2 50.3 L50.4 55 L46 52.5 L41.6 55 L42.8 50.3 L39 47 L44 46.5 Z"/>`;
    case 'chartUp':
      return `<path ${s} d="M34 59 H58"/><rect ${s} x="36" y="51" width="4.5" height="8" rx="1" fill="${stroke}" fill-opacity="0.15"/><rect ${s} x="43.8" y="46.5" width="4.5" height="12.5" rx="1" fill="${stroke}" fill-opacity="0.15"/><rect ${s} x="51.5" y="42" width="4.5" height="17" rx="1" fill="${stroke}" fill-opacity="0.15"/><path ${s} d="M35 46 L43 40 L48 42.5 L57 35"/><path ${s} d="M52.5 35 H57 V39.5"/>`;
    case 'piggy':
      return `<ellipse ${s} cx="46" cy="53" rx="11" ry="8" fill="${stroke}" fill-opacity="0.11"/><path ${s} d="M57 52 H60 V55.5 H57"/><path ${s} d="M40 59.5 V62.5 M51 59.5 V62.5"/><path ${s} d="M38 46.5 L35 43.5 L40 44.5"/><circle cx="51" cy="51" r="1.1" fill="${stroke}"/><circle ${s} cx="46" cy="39" r="4.2" fill="${stroke}" fill-opacity="0.14"/>`;
    case 'flameCal':
      return `<path ${s} d="M42 61 C36 59.5 34 53.5 37 47.5 C38 45 41 42.5 41.5 38.5 C45 41.5 46.5 45.5 46 49" fill="${stroke}" fill-opacity="0.12"/><rect ${s} x="45.5" y="45" width="13.5" height="13.5" rx="2.5" fill="${stroke}" fill-opacity="0.10"/><path ${s} d="M45.5 49.5 H59 M49 43 V46.5 M55.5 43 V46.5 M49.5 54 L51.8 56 L55.5 52"/>`;
    case 'lotus':
      return `<path ${s} d="M46 36 C49.5 41 49.5 46.5 46 50 C42.5 46.5 42.5 41 46 36 Z" fill="${stroke}" fill-opacity="0.15"/><path ${s} d="M46 50 C40 48.5 36.5 44 36.5 39.5 C41 40 44.5 43.5 46 50 Z"/><path ${s} d="M46 50 C52 48.5 55.5 44 55.5 39.5 C51 40 47.5 43.5 46 50 Z"/><ellipse ${s} cx="41" cy="56" rx="5.5" ry="2.6" fill="${stroke}" fill-opacity="0.12"/><ellipse ${s} cx="52" cy="57.5" rx="5.5" ry="2.6" fill="${stroke}" fill-opacity="0.12"/><path ${s} d="M35.5 56 V60 C35.5 61.5 38 62.5 41 62.5 C44 62.5 46.5 61.5 46.5 60 V56"/>`;
    case 'blossom':
      return `<circle ${s} cx="46" cy="40" r="5" fill="${stroke}" fill-opacity="0.12"/><circle ${s} cx="54.5" cy="46.5" r="5" fill="${stroke}" fill-opacity="0.12"/><circle ${s} cx="51" cy="56" r="5" fill="${stroke}" fill-opacity="0.12"/><circle ${s} cx="41" cy="56" r="5" fill="${stroke}" fill-opacity="0.12"/><circle ${s} cx="37.5" cy="46.5" r="5" fill="${stroke}" fill-opacity="0.12"/><circle cx="46" cy="49" r="3" fill="${stroke}" fill-opacity="0.35"/>`;
    case 'bolt':
      return `<path ${s} d="M48 34 L36 51.5 H45.5 L43.5 64 L56 46.5 H46.5 Z" fill="${stroke}" fill-opacity="0.14"/>`;
    case 'vault':
      return `<path ${s} d="M46 34 L58 39 V49.5 C58 57.5 52.5 63 46 65.5 C39.5 63 34 57.5 34 49.5 V39 Z" fill="${stroke}" fill-opacity="0.10"/><path ${s} d="M41.5 49.5 L44.8 53 L51.5 45.5"/>`;
    case 'hourglass':
      return `<path ${s} d="M38 36 H54 M38 62 H54 M40 36 C40 44 46 47 46 49 C46 47 52 44 52 36 M40 62 C40 54 46 51 46 49 C46 51 52 54 52 62" fill="${stroke}" fill-opacity="0.11"/>`;
    case 'jar':
      return `<rect ${s} x="40" y="36" width="12" height="4" rx="1.5"/><path ${s} d="M39 40 H53 L55 45 V58 C55 60.5 53 62 50.5 62 H41.5 C39 62 37 60.5 37 58 V45 Z" fill="${stroke}" fill-opacity="0.10"/><path ${s} d="M46 47 L47.3 50 L50.5 50.4 L48.1 52.5 L48.8 55.6 L46 54 L43.2 55.6 L43.9 52.5 L41.5 50.4 L44.7 50 Z"/>`;
    case 'globe':
    default:
      return `<circle ${s} cx="46" cy="49" r="12.5" fill="${stroke}" fill-opacity="0.10"/><ellipse ${s} cx="46" cy="49" rx="5.5" ry="12.5"/><path ${s} d="M34 49 H58 M36.5 42.5 H55.5 M36.5 55.5 H55.5"/>`;
  }
};

const renderCrystalHexBadge = (b, idx) => {
  const pal = b.ok ? (crystalPalettes[b.theme] || crystalPalettes.rose) : lockedPalette;
  const gId = `cHexGrad_${idx}`;
  const iId = `cHexInner_${idx}`;
  const iconStroke = isDarkSp ? pal.inkDark : pal.ink;
  const outerFill = isDarkSp && b.ok
    ? `stop-color="${pal.c2}" stop-opacity="0.34"`
    : `stop-color="${pal.c1}" stop-opacity="0.92"`;
  const outerFill2 = isDarkSp && b.ok
    ? `stop-color="${pal.c1}" stop-opacity="0.18"`
    : `stop-color="${pal.c2}" stop-opacity="0.72"`;
  const innerStop1 = isDarkSp && b.ok ? 'rgba(255,255,255,0.16)' : pal.inner1;
  const innerStop2 = isDarkSp && b.ok ? 'rgba(20,14,38,0.72)' : pal.inner2;
  return `
  <button type="button" data-badge-idx="${idx}" class="bm-crystal-btn ${b.ok ? '' : 'is-locked-btn'}">
    <div class="bm-crystal-hex ${b.ok ? '' : 'is-locked'}" style="--hex-shadow:${pal.shadow}">
      <svg viewBox="0 0 92 100" class="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="${gId}" x1="12%" y1="6%" x2="88%" y2="94%">
            <stop offset="0%" ${outerFill} />
            <stop offset="100%" ${outerFill2} />
          </linearGradient>
          <linearGradient id="${iId}" x1="18%" y1="8%" x2="82%" y2="92%">
            <stop offset="0%" stop-color="${innerStop1}" stop-opacity="${isDarkSp && b.ok ? '0.9' : '0.96'}" />
            <stop offset="100%" stop-color="${innerStop2}" stop-opacity="${isDarkSp && b.ok ? '0.85' : '0.78'}" />
          </linearGradient>
        </defs>
        <!-- Outer 3D Crystal Rim -->
        <polygon points="46,5 85,27.5 85,72.5 46,95 7,72.5 7,27.5" fill="url(#${gId})" stroke="${pal.rim}" stroke-opacity="${b.ok ? (isDarkSp ? '0.75' : '0.58') : '0.35'}" stroke-width="2.2" stroke-linejoin="round" />
        <!-- Top Specular Glass Facet -->
        <polygon points="46,6 84,27.5 74,34 46,18 18,34 8,27.5" fill="#ffffff" fill-opacity="${b.ok ? (isDarkSp ? '0.24' : '0.56') : '0.18'}" />
        <!-- Bottom Refraction Facet -->
        <polygon points="84,72.5 46,94 8,72.5 18,66 46,82 74,66" fill="${pal.c2}" fill-opacity="${b.ok ? '0.24' : '0.10'}" />
        <!-- Inner Frosted Crystal Prism -->
        <polygon points="46,16.5 74.5,33 74.5,67 46,83.5 17.5,67 17.5,33" fill="url(#${iId})" stroke="#ffffff" stroke-opacity="${b.ok ? (isDarkSp ? '0.45' : '0.92') : '0.28'}" stroke-width="1.35" stroke-linejoin="round" />
        <!-- Bespoke Vector Emblem -->
        ${renderBadgeGlyph(b.glyph, iconStroke)}
      </svg>
    </div>
    <div class="bm-crystal-title truncate max-w-full">${b.name}</div>
    ${b.ok ? '' : `<div class="text-[9px] font-bold px-1.5 py-0.5 rounded-full tabular-nums ${isDarkSp ? 'bg-white/5 text-purple-200/55' : 'bg-slate-100/90 text-slate-400'}">${b.prog}</div>`}
  </button>`;
};

const badgeHallHtml = `
<div class="grid grid-cols-3 gap-x-2.5 gap-y-4 pt-1">
  ${badges.map((b, i) => renderCrystalHexBadge(b, i)).join('')}
</div>`;

if (subTab === 'space') {
const nowMs = Date.now();
const dayMs = 86400000;
const todayMid = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()).getTime();
let weekTxCount = 0;
const weekExpDays = new Set();
(state.transactions || []).forEach(tx => {
  if (!tx.date) return;
  const tMs = new Date(tx.date + 'T00:00:00').getTime();
  if (isNaN(tMs)) return;
  const diffD = Math.floor((todayMid - tMs) / dayMs);
  if (diffD >= 0 && diffD < 7) {
    weekTxCount += 1;
    if (tx.type === 'expense') weekExpDays.add(tx.date);
  }
});
const zeroDays7 = Math.max(0, 7 - weekExpDays.size);
const activeYm = getActiveMonthKey();
const foodCapMOP = (state.categoryBudgetsMOP && state.categoryBudgetsMOP['餐飲美食']) || 4000;
const foodSpentMOP = (state.transactions || [])
  .filter(t => t.type === 'expense' && t.category === '餐飲美食' && (t.date || '').startsWith(activeYm))
  .reduce((s, t) => s + convertCurrency(t.amount, t.currency, 'MOP'), 0);
const quests = [
  { title: '星光守衛日（零消費 2 天）', cur: `${Math.min(2, zeroDays7)} / 2 天`, ok: zeroDays7 >= 2 },
  { title: '本週記帳習慣（近 7 日 5 筆）', cur: `${Math.min(5, weekTxCount)} / 5 筆`, ok: weekTxCount >= 5 },
  { title: '餐飲預算守衛（未超支上限）', cur: `${Math.round((foodSpentMOP / Math.max(1, foodCapMOP)) * 100)}%`, ok: foodSpentMOP <= foodCapMOP }
];
const qDone = quests.filter(q => q.ok).length;
const wishList = Array.isArray(state.wishlist) ? state.wishlist : [];
const savedWishBase = convertCurrency(state.savedFromWishlistMOP || 0, 'MOP', base);
const activeWish = wishList[0] || null;
const totalCoolMs = 48 * 3600000;
const remCoolMs = activeWish ? Math.max(0, totalCoolMs - (nowMs - (activeWish.createdAt || nowMs))) : totalCoolMs;
const cHrs = Math.floor(remCoolMs / 3600000);
const cMin = Math.floor((remCoolMs % 3600000) / 60000);
const cSec = Math.floor((remCoolMs % 60000) / 1000);
const coolTimerText = `${String(cHrs).padStart(2, '0')}:${String(cMin).padStart(2, '0')}:${String(cSec).padStart(2, '0')}`;
const coolRingR = 39;
const coolRingC = 2 * Math.PI * coolRingR;
const coolRingPct = activeWish ? Math.max(4, Math.min(100, Math.round((remCoolMs / totalCoolMs) * 100))) : 100;
const coolRingOffset = (coolRingC * (1 - coolRingPct / 100)).toFixed(2);
const promiseDays = Math.max(1, stInfo.streak || activeDays || 1);

container.innerHTML = `
${settingsSeg}
<div class="pb-32 space-y-4 md:space-y-0 md:grid md:grid-cols-12 md:gap-5 items-start">
  <div class="md:col-span-5 space-y-4 min-w-0">
    <!-- Starlight Wish Passport Card -->
    <div class="bm-passport-card p-5 space-y-3.5">
      <div class="bm-passport-frame"></div>
      <div class="bm-passport-stamp">PASSPORT<br/>NO.${String(promiseDays).padStart(4, '0')}</div>
      <div class="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full ${isDarkSp ? 'bg-pink-500/15' : 'bg-pink-200/35'} blur-2xl"></div>
      <div class="pointer-events-none absolute -left-8 -bottom-10 w-32 h-32 rounded-full ${isDarkSp ? 'bg-purple-500/15' : 'bg-purple-200/35'} blur-2xl"></div>

      <div class="relative z-10 space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="bm-passport-title text-[17px] font-black tracking-tight leading-snug truncate">${nickDisplay} 的星願護照</div>
        </div>

        <div class="space-y-1.5">
          <div class="bm-passport-pill inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums">
            <span>星願等級 Lv.${lvNum}</span>
            <span class="opacity-45">·</span>
            <span>完成進度 ${xpPct}%</span>
          </div>
          <div class="h-1.5 rounded-full overflow-hidden ${isDarkSp ? 'bg-white/10' : 'bg-pink-100/90'}">
            <div class="h-full rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 transition-all" style="width:${Math.max(8, xpPct)}%"></div>
          </div>
        </div>
      </div>

      <!-- Compact Passport Stats & Actions -->
      <div class="relative z-10 grid grid-cols-3 gap-2 text-center pt-1">
        <div class="bm-passport-pill rounded-2xl py-1.5 px-1">
          <div class="text-[9px] opacity-70">累計記帳</div>
          <div class="text-xs font-black tabular-nums">${txCount} 筆</div>
        </div>
        <div class="bm-passport-pill rounded-2xl py-1.5 px-1">
          <div class="text-[9px] opacity-70">稱號等級</div>
          <div class="text-[10px] font-extrabold truncate px-1">${lv.replace(/^Lv\.\d+\s*/, '')}</div>
        </div>
        <div class="bm-passport-pill rounded-2xl py-1.5 px-1">
          <div class="text-[9px] opacity-70">已解鎖徽章</div>
          <div class="text-xs font-black tabular-nums">${unlocked} / ${badges.length}</div>
        </div>
      </div>

      <div class="relative z-10">
        <button type="button" id="settingsPosterBtn" class="tap-scale bm-passport-pill w-full py-2 px-3 rounded-2xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition">
          <span>✨ 生成本月理財成就月報圖卡</span>
        </button>
      </div>
    </div>

    <!-- 48h Wish Cooling Room with Circular Countdown Progress Ring -->
    <div class="bm-cooling-card p-4 space-y-3.5">
      <div class="flex items-center gap-3.5">
        <!-- SVG Circular Countdown Progress Ring -->
        <div class="relative w-[92px] h-[92px] shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 92 92" class="w-full h-full -rotate-90" aria-label="48 小時冷靜倒數進度環">
            <defs>
              <linearGradient id="coolRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f472b6" />
                <stop offset="52%" stop-color="#a78bfa" />
                <stop offset="100%" stop-color="#5eead4" />
              </linearGradient>
            </defs>
            <circle cx="46" cy="46" r="${coolRingR}" fill="none" stroke="${isDarkSp ? 'rgba(255,255,255,0.09)' : 'rgba(236,72,153,0.12)'}" stroke-width="6.5" />
            <circle cx="46" cy="46" r="${coolRingR}" fill="none" stroke="url(#coolRingGrad)" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="${coolRingC.toFixed(2)}" stroke-dashoffset="${coolRingOffset}" />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <div id="spaceCoolingCountdown" class="text-[13px] font-black tabular-nums tracking-tight ${isDarkSp ? 'text-white' : 'text-slate-900'}">${coolTimerText}</div>
            <div class="text-[8.5px] font-bold mt-0.5 ${isDarkSp ? 'text-purple-200/70' : 'text-slate-400'}">${activeWish ? (remCoolMs > 0 ? '冷靜倒計時' : '冷靜完成') : '隨時開啟'}</div>
          </div>
        </div>

        <!-- Right Info & Emerald Saved Badge -->
        <div class="min-w-0 flex-1 space-y-1.5">
          <div class="flex items-center gap-1.5">
            <span class="text-base leading-none">⏳</span>
            <span class="text-[14px] font-black tracking-tight ${isDarkSp ? 'text-white' : 'text-slate-900'}">48 小時心願冷靜室</span>
          </div>
          <div class="text-[11px] font-medium truncate ${isDarkSp ? 'text-purple-200/75' : 'text-slate-500'}">
            ${activeWish ? `當前冷靜中 · ${activeWish.title || activeWish.name || '心願好物'}` : '想買先放進來冷靜 48h，忍住就省下'}
          </div>
          <div class="pt-0.5">
            <span class="bm-cooling-saved-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tabular-nums">
              <span>💰</span>
              <span>累計省下 ${formatMoney(savedWishBase, base)}</span>
            </span>
          </div>
        </div>
      </div>

      <!-- Quick Add Wish Input Row -->
      <div class="flex items-center gap-1.5 pt-1 border-t ${isDarkSp ? 'border-white/10' : 'border-pink-100/80'}">
        <input id="spaceWishNameInput" type="text" maxlength="24" placeholder="想買什麼？（如：手沖咖啡機）" class="flex-1 min-w-0 px-3 py-1.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-pink-300 ${isDarkSp ? 'bg-white/5 border-white/15 text-white placeholder:text-purple-200/45' : 'border-pink-100 bg-[#FFFDF9] text-slate-800'}" />
        <input id="spaceWishAmtInput" type="number" min="1" step="10" placeholder="金額" class="w-20 px-2.5 py-1.5 rounded-xl border text-xs font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-300 ${isDarkSp ? 'bg-white/5 border-white/15 text-white placeholder:text-purple-200/45' : 'border-pink-100 bg-[#FFFDF9] text-slate-800'}" />
        <button type="button" id="spaceWishAddBtn" class="tap-scale px-3 py-1.5 rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 text-white text-[11px] font-bold shrink-0 whitespace-nowrap shadow-xs">冷靜</button>
      </div>

      ${wishList.length ? `
      <div class="space-y-2">
        ${wishList.slice(0, 5).map(w => {
          const hrsLeft = Math.max(0, Math.ceil((48 * 3600000 - (nowMs - (w.createdAt || nowMs))) / 3600000));
          const wAmtBase = convertCurrency(w.amount || 0, w.currency || 'MOP', base);
          return `
          <div class="rounded-2xl px-3 py-2 flex items-center justify-between gap-2 ${isDarkSp ? 'bg-white/5 border border-white/10' : 'bg-pink-50/40 border border-pink-100/80'}">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-bold truncate ${isDarkSp ? 'text-white' : 'text-slate-900'}">${w.title || w.name || '心願項目'}</span>
                <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${hrsLeft > 0 ? (isDarkSp ? 'bg-purple-500/20 text-purple-200' : 'bg-purple-50 text-purple-600') : (isDarkSp ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-50 text-emerald-600')}">${hrsLeft > 0 ? `剩 ${hrsLeft}h` : '冷靜完成'}</span>
              </div>
              <div class="text-[10px] tabular-nums mt-0.5 ${isDarkSp ? 'text-purple-200/65' : 'text-slate-400'}">${formatMoney(wAmtBase, base)}</div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${(state.goals && state.goals.length) ? `<button type="button" data-space-wish-goal="${w.id}" class="tap-scale px-2 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-bold whitespace-nowrap transition" title="不買並自動存入儲蓄目標">存罐 🎯</button>` : ''}
              <button type="button" data-space-wish-save="${w.id}" class="tap-scale px-2 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${isDarkSp ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/25' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'}">省下</button>
              <button type="button" data-space-wish-buy="${w.id}" class="tap-scale px-2 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${isDarkSp ? 'bg-pink-500/20 text-pink-200 border border-pink-400/25' : 'bg-pink-50 hover:bg-pink-100 text-pink-700'}">買了</button>
              <button type="button" data-space-wish-del="${w.id}" class="p-1 rounded-full text-slate-300 hover:text-rose-400 transition" title="移除"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
            </div>
          </div>`;
        }).join('')}
      </div>` : `<div class="text-[10px] text-center py-1 ${isDarkSp ? 'text-purple-200/55' : 'text-slate-400'}">目前冷靜室空空的，遇到心動好物先放進來冷靜 48 小時吧 ✨</div>`}
    </div>
  </div>

  <!-- Right / Main Column: 3D Hexagonal Crystal Achievement Hall + Weekly Quests -->
  <div class="md:col-span-7 space-y-4 min-w-0">
    <div class="bm-cooling-card p-4 space-y-3.5">
      <div class="flex items-center justify-between gap-2 px-0.5">
        <div class="flex items-center gap-2">
          <span class="text-base leading-none">🏆</span>
          <div>
            <div class="text-[14px] font-black tracking-tight ${isDarkSp ? 'text-white' : 'text-slate-900'}">星願成就殿堂</div>
            <div class="text-[10px] ${isDarkSp ? 'text-purple-200/65' : 'text-slate-400'}">點擊水晶徽章查看進度與${getMascotName()}專屬評語</div>
          </div>
        </div>
        <span class="text-[11px] font-extrabold tabular-nums shrink-0 ${isDarkSp ? 'text-pink-300' : 'text-slate-500'}">已解鎖 ${unlocked}/${badges.length} ›</span>
      </div>
      ${badgeHallHtml}
      <div class="rounded-2xl px-3.5 py-2.5 text-[10px] flex items-center justify-between gap-2 ${isDarkSp ? 'bg-white/5 border border-white/10 text-purple-100/80' : 'bg-pink-50/60 border border-pink-100/80 text-slate-600'}">
        <span>${unlocked >= badges.length ? '👑 已全制霸所有水晶星願成就，你是真正的星月自由家！' : `✨ 再解鎖 ${badges.length - unlocked} 枚水晶徽章，即可達成全制霸榮譽稱號！`}</span>
        <span class="font-extrabold tabular-nums shrink-0 ${isDarkSp ? 'text-pink-300' : 'text-pink-600'}">${xpPct}%</span>
      </div>
    </div>

    <!-- Weekly Quests Card -->
    <div class="bm-cooling-card p-4 space-y-3">
      <div class="flex items-center justify-between gap-2">
        <div>
          <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-slate-900'}">📋 ${getMascotName()}本週小任務</div>
          <div class="text-[10px] ${isDarkSp ? 'text-purple-200/65' : 'text-slate-400'}">完成 3 件日常小事，穩穩累積好習慣</div>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${qDone === 3 ? (isDarkSp ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-50 text-emerald-600') : (isDarkSp ? 'bg-pink-500/20 text-pink-200' : 'bg-pink-50 text-pink-600')}">${qDone} / 3</span>
      </div>
      <div class="space-y-2">
        ${quests.map(q => `
        <div class="rounded-2xl px-3 py-2 border flex items-center justify-between gap-2 ${q.ok ? (isDarkSp ? 'bg-emerald-500/12 border-emerald-400/25' : 'bg-emerald-50/45 border-emerald-100') : (isDarkSp ? 'bg-white/5 border-white/10' : 'bg-pink-50/35 border-pink-100/80')}">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${q.ok ? 'bg-emerald-500 text-white' : (isDarkSp ? 'bg-white/10 border border-white/20 text-purple-200' : 'bg-white border border-pink-200 text-slate-400')}">${q.ok ? '✓' : '·'}</span>
            <span class="text-[11px] font-bold truncate ${isDarkSp ? 'text-purple-50' : (q.ok ? 'text-slate-700' : 'text-slate-800')}">${q.title}</span>
          </div>
          <span class="text-[10px] font-extrabold tabular-nums shrink-0 ${q.ok ? (isDarkSp ? 'text-emerald-300' : 'text-emerald-600') : (isDarkSp ? 'text-pink-300' : 'text-pink-500')}">${q.cur}</span>
        </div>`).join('')}
      </div>
    </div>
  </div>
</div>
`;
return;
}

const usdMopDisp = (state.rates?.MOP || 8.0982).toFixed(4);
const hkdMopDisp = ((state.rates?.MOP || 8.0982) / (state.rates?.HKD || 7.8344)).toFixed(4);
const cnyMopDisp = ((state.rates?.MOP || 8.0982) / (state.rates?.CNY || 6.6612)).toFixed(4);
const mopCnyDisp = ((state.rates?.CNY || 6.6612) / (state.rates?.MOP || 8.0982)).toFixed(4);

container.innerHTML = `
${settingsSeg}
<div class="pb-36 space-y-5 md:space-y-0 md:grid md:grid-cols-12 md:gap-5 items-start">
  <!-- Left Column: 組別 A + 組別 B -->
  <div class="md:col-span-6 space-y-5 min-w-0">
    <!-- 組別 A：外觀與隱私安全 -->
    <div class="space-y-2">
      <div class="bm-sys-section-label">外觀與隱私安全</div>
      <div class="bm-sys-card overflow-hidden">
        <!-- Row A1: 外觀模式 -->
        <div class="px-4 py-3.5 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-3 min-w-0">
              <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-purple-300' : 'text-purple-600'}"><i data-lucide="moon-star" class="w-4 h-4"></i></span>
              <div class="min-w-0">
                <div class="text-xs font-extrabold ${isDarkSp ? 'text-[#F8F5FF]' : 'text-[#2d1b2e]'}">外觀模式</div>
                <div class="text-[10px] truncate ${isDarkSp ? 'text-[#A89EC9]' : 'text-slate-500'}">${getAppearanceMode() === 'system' ? '跟隨系統外觀設定' : (state.theme?.darkMode ? '深色櫻花夜空模式' : '淺色櫻花粉模式')}</div>
              </div>
            </div>
            <div class="inline-flex items-center rounded-full p-0.5 shrink-0 ${isDarkSp ? 'bg-white/10 border border-white/10' : 'bg-pink-50/90 border border-pink-100'}">
              ${(() => {
                const curMode = getAppearanceMode();
                return [
                  ['light', '淺色', curMode === 'light'],
                  ['dark', '深色', curMode === 'dark'],
                  ['system', '跟隨系統', curMode === 'system']
                ].map(([mode, label, active]) => `<button type="button" data-appearance-mode="${mode}" class="tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold transition whitespace-nowrap ${active ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-xs' : (isDarkSp ? 'text-[#A89EC9] hover:text-[#F8F5FF]' : 'text-slate-500 hover:text-slate-800')}">${label}</button>`).join('');
              })()}
            </div>
          </div>
          ${state.theme?.autoNightMode ? `
          <div class="flex items-center justify-between gap-2 rounded-2xl px-3 py-1.5 text-[10px] ${isDarkSp ? 'bg-white/5 border border-white/10' : 'bg-pink-50/55 border border-pink-100'}">
            <div class="flex items-center gap-1.5">
              <span class="font-semibold ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">夜</span>
              <button type="button" data-night-start-delta="-1" class="tap-scale w-5 h-5 rounded-full font-bold flex items-center justify-center leading-none ${isDarkSp ? 'bg-white/10 hover:bg-white/20 text-white border border-white/15' : 'bg-white border border-pink-200 text-slate-600'}">−</button>
              <span class="font-extrabold tabular-nums ${isDarkSp ? 'text-white' : 'text-slate-800'}">${String(state.theme?.nightStartHour ?? 19).padStart(2,'0')}:00</span>
              <button type="button" data-night-start-delta="1" class="tap-scale w-5 h-5 rounded-full font-bold flex items-center justify-center leading-none ${isDarkSp ? 'bg-white/10 hover:bg-white/20 text-white border border-white/15' : 'bg-white border border-pink-200 text-slate-600'}">+</button>
            </div>
            <span class="opacity-30">·</span>
            <div class="flex items-center gap-1.5">
              <span class="font-semibold ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">日</span>
              <button type="button" data-night-end-delta="-1" class="tap-scale w-5 h-5 rounded-full font-bold flex items-center justify-center leading-none ${isDarkSp ? 'bg-white/10 hover:bg-white/20 text-white border border-white/15' : 'bg-white border border-pink-200 text-slate-600'}">−</button>
              <span class="font-extrabold tabular-nums ${isDarkSp ? 'text-white' : 'text-slate-800'}">${String(state.theme?.nightEndHour ?? 7).padStart(2,'0')}:00</span>
              <button type="button" data-night-end-delta="1" class="tap-scale w-5 h-5 rounded-full font-bold flex items-center justify-center leading-none ${isDarkSp ? 'bg-white/10 hover:bg-white/20 text-white border border-white/15' : 'bg-white border border-pink-200 text-slate-600'}">+</button>
            </div>
          </div>` : ''}
        </div>

        <!-- Row A2: 隱私金額遮罩 -->
        <div class="bm-sys-divider border-t px-4 py-3.5 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-pink-300' : 'text-pink-600'}"><i data-lucide="eye-off" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">隱私金額遮罩</div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">外出開啟 App 時自動隱藏所有餘額</div>
            </div>
          </div>
          <label class="relative inline-flex items-center cursor-pointer shrink-0">
            <input id="settingsPrivacyToggle" type="checkbox" ${(state.privacyMode || (state.theme && state.theme.hideAmounts)) ? 'checked' : ''} class="sr-only peer" />
            <div class="w-10 h-5 rounded-full peer after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5 ${isDarkSp ? 'bg-white/15 peer-checked:bg-pink-400' : 'bg-pink-100 peer-checked:bg-pink-400'}"></div>
          </label>
        </div>

        <!-- Row A3: 生物辨識 / 密碼鎖定 -->
        <button type="button" id="openSecurityModalBtn" class="bm-oneui-row bm-sys-divider border-t w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-indigo-300' : 'text-indigo-600'}"><i data-lucide="fingerprint" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">生物辨識 / 密碼鎖定</div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">${lockOn ? '已保護 · 指紋／臉部與 4 位 PIN 碼' : '未開啟 · 保護個人帳本隱私'}</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="text-[10px] px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${lockOn ? (isDarkSp ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25' : 'bg-emerald-50 text-emerald-700') : (isDarkSp ? 'bg-white/10 text-slate-400' : 'bg-slate-100 text-slate-500')}">${lockOn ? '已啟用' : '未開啟'}</span>
            <i data-lucide="chevron-right" class="w-4 h-4 ${isDarkSp ? 'text-slate-500' : 'text-pink-300'}"></i>
          </div>
        </button>
      </div>
    </div>

    <!-- 組別 B：澳門帳務與智慧規則 -->
    <div class="space-y-2">
      <div class="bm-sys-section-label">澳門帳務與智慧規則</div>
      <div class="bm-sys-card overflow-hidden">
        <!-- Row B1: 幣別與澳門即時匯率 -->
        <details class="group">
          <summary class="bm-oneui-row list-none cursor-pointer px-4 py-3.5 flex items-center justify-between gap-2 ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
            <div class="flex items-center gap-3 min-w-0 flex-1">
              <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-rose-300' : 'text-rose-500'}"><i data-lucide="globe" class="w-4 h-4"></i></span>
              <div class="min-w-0">
                <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">幣別與澳門即時匯率</div>
                <div class="text-[10px] tabular-nums truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">${currFlag} · 1 USD = ${usdMopDisp} MOP${state.rateMeta?.isLive ? ' · 即時' : ''}</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" id="quickRefreshRatesPill" class="tap-scale px-2 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 whitespace-nowrap ${isDarkSp ? 'bg-white/10 hover:bg-white/18 text-pink-200 border border-white/15' : 'bg-pink-50 hover:bg-pink-100 text-pink-600 border border-pink-100'}" title="立即刷新澳門幣即時匯率">
                <i data-lucide="refresh-cw" class="w-2.5 h-2.5"></i><span>刷新</span>
              </button>
              <i data-lucide="chevron-down" class="w-4 h-4 transition-transform group-open:rotate-180 ${isDarkSp ? 'text-slate-500' : 'text-pink-300'}"></i>
            </div>
          </summary>
          <div class="px-4 pb-4 pt-1 space-y-3">
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-bold ${isDarkSp ? 'text-white' : 'text-slate-900'}">${t('defaultCurrency')}</span>
              </div>
              <div class="grid grid-cols-4 gap-1.5">
                ${currOpts.map(([code, label]) => {
                  const active = state.baseCurrency === code;
                  return `<button type="button" data-currency="${code}" class="currency-btn tap-scale py-2 px-1 rounded-full text-[11px] font-bold transition ${active ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-sm' : (isDarkSp ? 'bg-white/10 text-slate-300 hover:text-white border border-white/10' : 'bg-pink-50/70 text-slate-600 hover:text-slate-900')}">${label}</button>`;
                }).join('')}
              </div>
              <div class="text-[10px] mt-1.5 tabular-nums space-y-0.5 ${isDarkSp ? 'text-slate-400' : 'text-slate-400'}">
                <div>1 USD = ${usdMopDisp} MOP · 1 HKD = ${hkdMopDisp} MOP · 1 CNY = ${cnyMopDisp} MOP</div>
                <div>1 MOP ≈ ${mopCnyDisp} CNY${state.rateMeta?.updatedAt ? ` · 更新於 ${state.rateMeta.updatedAt}` : ''}</div>
              </div>
            </div>
            <label class="flex items-center justify-between rounded-2xl px-3.5 py-2.5 cursor-pointer ${isDarkSp ? 'bg-white/5 border border-white/10' : 'bg-[#fff5fa] border border-pink-100'}">
              <div>
                <div class="text-xs font-bold ${isDarkSp ? 'text-white' : 'text-slate-800'}">澳門商戶港幣 1:1 模式</div>
                <div class="text-[10px] ${isDarkSp ? 'text-slate-400' : 'text-slate-400'}">HKD 與 MOP 按 1:1 等值換算</div>
              </div>
              <input id="hkdParityToggle" type="checkbox" ${state.hkdParityMode ? 'checked' : ''} class="w-4 h-4 accent-pink-400" />
            </label>
          </div>
        </details>

        <!-- Row B2: 自訂收支分類 -->
        <button type="button" id="openCategoriesModalBtn" class="bm-oneui-row bm-sys-divider border-t w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-amber-300' : 'text-amber-600'}"><i data-lucide="tags" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">自訂收支分類</div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">共 ${getExpenseCategoryObjs().length + getIncomeCategoryObjs().length} 個支出與收入分類項目</div>
            </div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 shrink-0 ${isDarkSp ? 'text-slate-500' : 'text-pink-300'}"></i>
        </button>

        <!-- Row B3: 商戶自動分類記憶 -->
        <button type="button" id="openMerchantRulesModalBtn" class="bm-oneui-row bm-sys-divider border-t w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-fuchsia-300' : 'text-fuchsia-600'}"><i data-lucide="sparkles" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">商戶自動分類記憶</div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">${ruleCount > 0 ? `已記憶 ${ruleCount} 條商戶分類規則 · 點擊管理` : '記帳修改分類時自動學習並套用'}</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span class="text-[10px] px-2 py-0.5 rounded-full font-bold tabular-nums ${isDarkSp ? 'bg-white/10 text-fuchsia-200' : 'bg-fuchsia-50 text-fuchsia-600'}">${ruleCount} 條</span>
            <i data-lucide="chevron-right" class="w-4 h-4 ${isDarkSp ? 'text-slate-500' : 'text-pink-300'}"></i>
          </div>
        </button>

        <!-- Row B4: 財務規則設定 (Single Source of Truth: financeRules) -->
        <button type="button" id="openPayrollRulesFromSettingsBtn" class="bm-oneui-row bm-sys-divider border-t w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 text-sm">🇲🇴</span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">財務規則設定</div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">底薪加薪、3 階段固定支出、清債基準與年度收入</div>
            </div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 shrink-0 ${isDarkSp ? 'text-slate-500' : 'text-pink-300'}"></i>
        </button>
      </div>
    </div>
  </div>

  <!-- Right Column: 資料備份 + 雲端同步與系統維護 -->
  <div class="md:col-span-6 space-y-5 min-w-0">
    <!-- Dedicated 資料備份 Section (Google Drive Cloud Backup + Local JSON Export/Restore + 30-day Gentle Dot) -->
    <div id="dataBackupSectionCard" class="space-y-2">
      <div class="flex items-center justify-between px-1">
        <div class="bm-sys-section-label flex items-center gap-1.5">
          <span>資料備份</span>
          ${needBackup30Dot ? `<span id="backup30DayDot" class="w-2 h-2 rounded-full bg-rose-500 animate-pulse" title="距離上次備份已超過 30 天"></span>` : ''}
        </div>
        ${needBackup30Dot ? `<span class="text-[10px] font-bold ${isDarkSp ? 'text-rose-300' : 'text-rose-500'}">${daysSince === null ? '建議建立首份備份' : `已 ${daysSince} 天未備份`}</span>` : ''}
      </div>
      <div class="bm-sys-card p-4 space-y-3">
        <div class="flex items-center justify-between gap-2.5">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-teal-300' : 'text-teal-600'}"><i data-lucide="hard-drive-download" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">雲端與本機雙重備份</div>
              <div id="backupMetaStatusText" class="text-[10px] truncate tabular-nums ${needBackup30Dot ? (isDarkSp ? 'text-rose-300 font-semibold' : 'text-rose-600 font-semibold') : (isDarkSp ? 'text-slate-400' : 'text-slate-500')}">${backupStatusLine}</div>
            </div>
          </div>
        </div>
        <button type="button" id="cloudDriveBackupBtn" class="bm-primary-pill tap-scale w-full py-2.5 px-4 rounded-full text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition">
          <span>☁️</span><span>立即備份至 Google Drive</span>
        </button>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" id="quickJsonBackupBtn" class="tap-scale py-2 px-3 rounded-full text-[11px] font-bold transition whitespace-nowrap ${isDarkSp ? 'bg-white/10 hover:bg-white/15 text-purple-100 border border-white/15' : 'bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-100'}">下載本機 JSON 備份</button>
          <button type="button" id="quickRestoreDataBtn" class="tap-scale py-2 px-3 rounded-full text-[11px] font-bold transition whitespace-nowrap ${isDarkSp ? 'bg-white/10 hover:bg-white/15 text-slate-200 border border-white/15' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}">匯入還原</button>
        </div>
      </div>
    </div>

    <div class="space-y-2">
      <div class="bm-sys-section-label">雲端同步與系統維護</div>
      <div class="bm-sys-card overflow-hidden">
        <!-- Row C1: Google 帳號與雲端中轉同步（統一入口） -->
        <button type="button" id="openCloudModalBtn" class="bm-oneui-row w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-emerald-300' : 'text-emerald-600'}"><i data-lucide="cloud" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">Google 帳號與雲端中轉同步</div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">${isFbSignedIn ? 'Firebase 同步中 · 支援免 Key 報價與背景記帳' : '登入 Google 同步帳本，或設定專屬雲端中轉'}</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${isCloudAuto
              ? `<span class="inline-flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${isDarkSp ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30' : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'}"><span class="bm-sync-dot"></span><span>已同步</span></span>`
              : `<span class="text-[10px] px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${isDarkSp ? 'bg-white/10 text-slate-400' : 'bg-slate-100 text-slate-500'}">未綁定</span>`}
            <i data-lucide="chevron-right" class="w-4 h-4 ${isDarkSp ? 'text-slate-500' : 'text-pink-300'}"></i>
          </div>
        </button>

        <!-- Row C3: 複製捷徑／背景自動入帳連結 -->
        <button type="button" id="copyShortcutUrlBtn" class="bm-oneui-row bm-sys-divider border-t w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-amber-300' : 'text-amber-600'}"><i data-lucide="zap" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">複製捷徑／背景自動入帳連結</div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">支援 iOS 捷徑與 MacroDroid 自動記帳</div>
            </div>
          </div>
          <span class="text-[10px] px-2.5 py-1 rounded-full font-bold shrink-0 ${isDarkSp ? 'bg-white/10 text-amber-200 border border-white/15' : 'bg-amber-50 text-amber-700 border border-amber-100'}">複製</span>
        </button>

        ${canShowAndroidInstallBtn() ? `
        <!-- Row C4 (Conditional): 安裝至三星桌面 -->
        <button type="button" id="installAndroidPwaBtn" class="bm-oneui-row bm-sys-divider border-t w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-emerald-300' : 'text-emerald-600'}"><i data-lucide="smartphone" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">📲 安裝至三星桌面</div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">獨立全螢幕 App 體驗・無瀏覽器網址列</div>
            </div>
          </div>
          <span class="bm-primary-pill text-[10px] px-2.5 py-1 rounded-full font-bold text-white shrink-0">一鍵安裝</span>
        </button>` : ''}

        <!-- Row C5: 檢查／強制更新版本 -->
        <button type="button" id="forceUpdateVersionBtn" class="bm-oneui-row bm-sys-divider border-t w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${isDarkSp ? 'hover:bg-white/5' : 'hover:bg-pink-50/40'}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="bm-sys-icon w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${isDarkSp ? 'text-pink-300' : 'text-pink-600'}"><i data-lucide="refresh-cw" class="w-4 h-4"></i></span>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <div class="text-xs font-extrabold ${isDarkSp ? 'text-white' : 'text-[#2d1b2e]'}">檢查／強制更新版本</div>
                <span class="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${isDarkSp ? 'bg-pink-500/20 text-pink-200 border border-pink-400/25' : 'bg-pink-50 text-pink-600 border border-pink-100'}">Buckme 7.0</span>
              </div>
              <div class="text-[10px] truncate ${isDarkSp ? 'text-slate-400' : 'text-slate-500'}">清除快取並帶時間參數重整（保留帳本資料）</div>
            </div>
          </div>
          <span class="text-[10px] px-2.5 py-1 rounded-full font-bold shrink-0 ${isDarkSp ? 'bg-white/10 text-pink-200 border border-white/15' : 'bg-pink-50 text-pink-600 border border-pink-100'}">立即更新</span>
        </button>
      </div>
    </div>
  </div>
</div>
`;
}
function renderApp() {
if (typeof Chart !== 'undefined' && !window.__bmChartFontApplied) {
  window.__bmChartFontApplied = true;
  Chart.defaults.font.family = "'Plus Jakarta Sans', 'Huninn', -apple-system, sans-serif";
}
saveStateToStorage();
destroyCharts();
const phoneEl = document.querySelector('.phone-frame');
if (phoneEl && state.theme) {
const curPrefMode = getAppearanceMode();
const isDarkNow = curPrefMode === 'system' ? resolveIsDarkFromMode('system') : !!state.theme.darkMode;
state.theme.darkMode = isDarkNow;
try { localStorage.setItem('buckme_theme_pref_v1', curPrefMode); } catch (e) {}
document.documentElement.classList.toggle('dark', isDarkNow);
phoneEl.classList.toggle('phone-dark', isDarkNow);
document.body.classList.toggle('dark-mode', isDarkNow);
document.documentElement.setAttribute('data-space-tone', 'sakura');
const statusBg = isDarkNow ? '#13111C' : '#FDF2F8';
const metaTheme = document.getElementById('theme-color-meta');
if (metaTheme) metaTheme.setAttribute('content', statusBg);
document.documentElement.style.backgroundColor = statusBg;
const mainWrap = document.querySelector('main');
if (mainWrap) mainWrap.style.backgroundColor = statusBg;
document.body.style.backgroundColor = statusBg;
document.body.style.background = isDarkNow
  ? 'linear-gradient(180deg, #13111C 0%, #13111C 36px, rgba(19, 17, 28, 0) 96px), radial-gradient(circle at 18% 24%, rgba(244, 114, 182, 0.14) 0%, transparent 48%), radial-gradient(circle at 86% 30%, rgba(167, 139, 250, 0.12) 0%, transparent 46%), #13111C'
  : 'linear-gradient(180deg, #FDF2F8 0%, #FDF2F8 36px, #FAF7FA 140px)';
try {
if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.StatusBar) {
window.Capacitor.Plugins.StatusBar.setOverlaysWebView({ overlay: true });
window.Capacitor.Plugins.StatusBar.setStyle({ style: isDarkNow ? 'DARK' : 'LIGHT' });
}
} catch (e) {}
}
document.title = 'Buckme 7.0 個人理財';
const navAvatarWrap = document.getElementById('navProfileAvatarWrap');
if (navAvatarWrap) {
if (state.theme && state.theme.avatarDataUrl) {
navAvatarWrap.innerHTML = `<img src="${state.theme.avatarDataUrl}" alt="頭像" class="w-4 h-4 object-cover rounded-full ring-1 ring-pink-300" />`;
} else if (state.theme.avatarEmoji) {
navAvatarWrap.innerHTML = `<span class="text-xs leading-none">${state.theme.avatarEmoji}</span>`;
} else {
navAvatarWrap.innerHTML = `<img src="${getMascotAvatarUrl()}" alt="布可兔" class="w-4 h-4 object-cover rounded-full ring-1 ring-pink-300" />`;
}
}
const tabLabelMap = {
overview: state.language === 'en' ? 'Home' : '首頁',
ledger: state.language === 'en' ? 'Ledger' : (state.language === 'zh-CN' ? '账本' : '帳本'),
portfolio: state.language === 'en' ? 'Wealth' : (state.language === 'zh-CN' ? '财富' : '財富'),
settings: state.language === 'en' ? 'Me' : '我的'
};
document.querySelectorAll('.nav-tab').forEach(btn => {
const lbl = btn.querySelector('.nav-tab-label');
if (lbl && tabLabelMap[btn.dataset.tab]) lbl.textContent = tabLabelMap[btn.dataset.tab];
});
document.querySelectorAll('.nav-tab').forEach(btn => {
const isActive = btn.dataset.tab === state.activeTab;
btn.classList.toggle('text-pink-600', isActive);
btn.classList.toggle('bg-pink-100/80', isActive);
btn.classList.toggle('is-active', isActive);
btn.classList.toggle('shadow-sm', isActive);
btn.classList.toggle('text-slate-600', !isActive);
});
const bNavShow = document.querySelector('.app-bottomnav');
if (bNavShow) bNavShow.classList.remove('nav-hidden');
const scrollerInit = document.getElementById('appScreenBody');
window.__navLastScrollY = scrollerInit ? Math.max(0, scrollerInit.scrollTop) : 0;
if (!window.__scrollNavBound) {
window.__scrollNavBound = true;
const scroller = document.getElementById('appScreenBody');
if (scroller) {
scroller.addEventListener('scroll', () => {
const bNav = document.querySelector('.app-bottomnav');
if (!bNav) return;
const rawY = scroller.scrollTop;
const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
if (rawY <= 20) {
bNav.classList.remove('nav-hidden');
window.__navLastScrollY = Math.max(0, rawY);
return;
}
if (maxScroll > 0 && rawY >= maxScroll) {
window.__navLastScrollY = maxScroll;
return;
}
const lastY = Number(window.__navLastScrollY) || 0;
const diff = rawY - lastY;
if (rawY > 40 && diff > 8) {
bNav.classList.add('nav-hidden');
window.__navLastScrollY = rawY;
} else if (diff < -4) {
bNav.classList.remove('nav-hidden');
window.__navLastScrollY = rawY;
}
}, { passive: true });
}
}
if (!window.__staticModalsBound) {
window.__staticModalsBound = true;
const undoBtnEl = document.getElementById('appToastUndoBtn');
if (undoBtnEl) {
undoBtnEl.addEventListener('click', () => {
if (undoActionFn) {
const fn = undoActionFn;
undoActionFn = null;
document.getElementById('appToast').classList.add('hidden');
fn();
}
});
}
const txNoteInput = document.getElementById('txNote');
if (txNoteInput) {
txNoteInput.addEventListener('input', e => {
const rawVal = (e.target.value || '').trim();
const val = rawVal.toLowerCase();
if (!val) return;
const catSel = document.getElementById('txCategory');
if (!catSel) return;
let matchedCat = lookupMerchantCategory(rawVal, quickAddType);
if (!matchedCat && quickAddType === 'expense') {
if (/餐|飯|麵|茶|咖啡|奶茶|酒|宵夜|早|午|晚|食|外賣|麥當勞|星巴克/.test(val)) matchedCat = '餐飲美食';
else if (/巴|車|的士|輕軌|地鐵|船|機票|油|停車|過關/.test(val)) matchedCat = '交通出行';
else if (/電|水|網|ctm|cem|租|管理費|煤氣|電話/.test(val)) matchedCat = '居住帳單';
else if (/電影|遊戲|唱|旅行|聚會|酒吧|演唱會/.test(val)) matchedCat = '娛樂休閒';
else if (/買|超市|淘寶|日用|藥|衫|鞋|化妝/.test(val)) matchedCat = '日常購物';
}
if (matchedCat && catSel.value !== matchedCat) { catSel.value = matchedCat; populateTxCategories(); }
});
}
const liabilityModal = document.getElementById('liabilityModal');
function getEffectiveSharedCreditPools() {
  const cards = Array.isArray(state.creditCards) ? state.creditCards : [];
  const cardById = new Map(cards.map(c => [c.id, c]));
  const rawPools = Array.isArray(state.sharedCreditPools) ? state.sharedCreditPools : [];
  const validPools = rawPools
    .map(p => ({
      ...p,
      cardIds: (Array.isArray(p.cardIds) ? p.cardIds : []).filter(id => cardById.has(id)),
      subLimits: (p && typeof p.subLimits === 'object' && p.subLimits) ? p.subLimits : {}
    }))
    .filter(p => p.cardIds.length >= 2);
  if (validPools.length > 0) return validPools;
  // Auto-detect ICBC dual-card shared pool (..1501 Visa MOP + ..1289 UnionPay CNY)
  const c1501 = cards.find(c => String(c.last4 || '').trim() === '1501');
  const c1289 = cards.find(c => String(c.last4 || '').trim() === '1289');
  if (c1501 && c1289 && c1501.id !== c1289.id) {
    const inferredLimit = Math.max(
      convertCurrency(Number(c1501.limit) || 0, c1501.currency || 'MOP', 'MOP'),
      convertCurrency(Number(c1289.limit) || 0, c1289.currency || 'MOP', 'MOP'),
      30000
    );
    const subLimits = {};
    if (Number(c1289.limit) > 0) {
      subLimits[c1289.id] = { limit: Number(c1289.limit), currency: c1289.currency || 'CNY' };
    }
    return [{
      id: 'pool_icbc_shared',
      name: '工銀雙卡共享額度池',
      cardIds: [c1501.id, c1289.id],
      sharedLimitMop: Math.round(inferredLimit),
      subLimits,
      bankCalibratedUsedMop: null,
      calibratedAt: 0,
      isAutoDetected: true
    }];
  }
  return [];
}
window.getEffectiveSharedCreditPools = getEffectiveSharedCreditPools;
function getNearestDueDayInfo(poolCards) {
  const now = new Date();
  const todayDay = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  let best = null;
  (poolCards || []).forEach(c => {
    const dd = Math.min(31, Math.max(1, parseInt(c.dueDay, 10) || 5));
    const effectiveDd = Math.min(dd, daysInMonth);
    let diff = effectiveDd - todayDay;
    if (diff < 0) diff += daysInMonth;
    if (!best || diff < best.daysLeft) {
      best = { dueDay: dd, daysLeft: diff, last4: c.last4 };
    }
  });
  return best || { dueDay: 5, daysLeft: 0, last4: '' };
}
function renderLiabilityList() {
const base = state.baseCurrency || 'MOP';
const { cashTotal, overdraftDebt, totalLiabilities } = getTotals();
const cardDebt = (state.creditCards || []).reduce((s, c) => s + convertCurrency(c.used, c.currency, base), 0);
const otherDebt = (state.liabilities || []).reduce((s, l) => s + convertCurrency(l.amount, l.currency, base), 0);
const debtRatio = cashTotal > 0 ? Math.round((totalLiabilities / cashTotal) * 100) : (totalLiabilities > 0 ? 100 : 0);
const totEl = document.getElementById('libTotalDebtDisplay');
if (totEl) totEl.textContent = totalLiabilities > 0 ? ('-' + formatMoney(totalLiabilities, base)) : formatMoney(0, base);
const badgeEl = document.getElementById('libHealthBadge');
if (badgeEl) {
badgeEl.textContent = totalLiabilities <= 0 ? '✨ 零負債超輕盈' : (debtRatio >= 50 ? `⚠️ 負債佔現金 ${debtRatio}% · 優先清零` : `🌸 負債佔現金 ${debtRatio}% · 現金充足`);
}
const splitEl = document.getElementById('libSplitRow');
if (splitEl) {
const hasOverdraft = overdraftDebt > 0;
splitEl.className = hasOverdraft
  ? 'grid grid-cols-3 gap-2 relative z-10 text-center'
  : 'grid grid-cols-2 gap-2 relative z-10 text-center';
splitEl.innerHTML = `
<div class="rounded-2xl bg-white/15 backdrop-blur border border-white/15 py-1.5 px-2">
<div class="text-[9px] text-white/80">信用卡應繳</div>
<div class="text-xs font-extrabold tabular-nums">${formatMoney(cardDebt, base)}</div>
</div>
<div class="rounded-2xl bg-white/15 backdrop-blur border border-white/15 py-1.5 px-2">
<div class="text-[9px] text-white/80">分期與貸款</div>
<div class="text-xs font-extrabold tabular-nums">${formatMoney(otherDebt, base)}</div>
</div>` + (hasOverdraft ? `
<div class="rounded-2xl bg-rose-500/25 backdrop-blur border border-rose-200/35 py-1.5 px-2">
<div class="text-[9px] text-rose-100">帳戶透支</div>
<div class="text-xs font-extrabold tabular-nums">${formatMoney(overdraftDebt, base)}</div>
</div>` : '');
}
const repaySel = document.getElementById('libRepayAccountSelect');
if (repaySel) {
const accs = Array.isArray(state?.accounts) ? state.accounts : [];
const prevVal = repaySel.value;
repaySel.innerHTML = accs.map(a => `<option value="${a.id}" class="text-slate-900">${a.name || '帳戶'} (${a.currency || base} · ${formatMoney(a.balance, a.currency || base)})</option>`).join('');
if (prevVal && accs.some(a => a.id === prevVal)) repaySel.value = prevVal;
else {
const defAcc = accs.find(a => a.currency === base) || accs[0];
if (defAcc) repaySel.value = defAcc.id;
}
}
const isDarkLib = !!(state.theme && state.theme.darkMode);
const listEl = document.getElementById('liabilityModalList');
const effectivePools = getEffectiveSharedCreditPools();
const cardPoolMap = {};
effectivePools.forEach(p => { (p.cardIds || []).forEach(id => { cardPoolMap[id] = p; }); });
const sharedPoolsHtml = effectivePools.map(pool => {
  const poolCards = (pool.cardIds || []).map(id => (state.creditCards || []).find(c => c.id === id)).filter(Boolean);
  if (poolCards.length < 2) return '';
  const sharedLimitMop = Math.max(1, Number(pool.sharedLimitMop) || 30000);
  const poolUsedMop = Math.max(0, Math.round(poolCards.reduce((s, c) => s + Math.max(0, convertCurrency(Number(c.used) || 0, c.currency || 'MOP', 'MOP')), 0) * 100) / 100);
  const poolAvailMop = Math.max(0, Math.round((sharedLimitMop - poolUsedMop) * 100) / 100);
  const poolUsagePct = Math.max(0, Math.min(100, Math.round((poolUsedMop / sharedLimitMop) * 100)));
  const nearestDue = getNearestDueDayInfo(poolCards);
  const allDueDaysText = poolCards.map(c => `${c.dueDay || 5}日`).join(' / ');
  const subBarsHtml = poolCards.map(c => {
    const subCfg = pool.subLimits && pool.subLimits[c.id];
    const subLim = subCfg && Number(subCfg.limit) > 0 ? Number(subCfg.limit) : 0;
    if (!subLim) return '';
    const subCurr = subCfg.currency || c.currency || 'CNY';
    const subUsed = Math.max(0, convertCurrency(Number(c.used) || 0, c.currency || 'MOP', subCurr));
    const subAvail = Math.max(0, Math.round((subLim - subUsed) * 100) / 100);
    const subPct = Math.max(0, Math.min(100, Math.round((subUsed / subLim) * 100)));
    return `
    <div class="space-y-1 pt-1">
      <div class="flex items-center justify-between gap-2 text-[10px] tabular-nums">
        <span class="font-bold truncate ${isDarkLib ? 'text-purple-200/85' : 'text-[#6B7280]'}">••${c.last4} ${c.name} 子額度上限 (${subCurr})</span>
        <span class="font-extrabold shrink-0 ${subPct > 80 ? (isDarkLib ? 'text-rose-300' : 'text-[#F43F5E]') : (isDarkLib ? 'text-emerald-300' : 'text-[#10B981]')}">可用 ${formatMoney(subAvail, subCurr)} · ${subPct}%</span>
      </div>
      <div class="h-1 w-full rounded-full overflow-hidden ${isDarkLib ? 'bg-white/10' : 'bg-pink-100/80'}">
        <div class="h-full rounded-full transition-all duration-300 ${subPct > 80 ? 'bg-rose-400' : 'bg-gradient-to-r from-sky-400 to-purple-400'}" style="width:${subPct}%"></div>
      </div>
    </div>`;
  }).join('');
  const hasCalib = pool.bankCalibratedUsedMop !== null && pool.bankCalibratedUsedMop !== undefined && pool.bankCalibratedUsedMop !== '' && !isNaN(Number(pool.bankCalibratedUsedMop));
  const calibUsedMop = hasCalib ? Number(pool.bankCalibratedUsedMop) : 0;
  const calibDiff = hasCalib ? Math.round((poolUsedMop - calibUsedMop) * 100) / 100 : 0;
  const calibAlertHtml = hasCalib ? `
    <div class="rounded-[16px] px-3 py-2 text-[10.5px] font-semibold tabular-nums flex items-start gap-2 ${Math.abs(calibDiff) < 0.01 ? (isDarkLib ? 'bg-emerald-500/12 border border-emerald-400/25 text-emerald-200' : 'bg-emerald-50/80 border border-emerald-200/70 text-emerald-800') : (isDarkLib ? 'bg-amber-500/12 border border-amber-400/25 text-amber-200' : 'bg-[#FAF7FA] border border-pink-200/70 text-[#1E1B2E]')}">
      <span class="shrink-0">${Math.abs(calibDiff) < 0.01 ? '✨' : '🔍'}</span>
      <span class="leading-snug">${Math.abs(calibDiff) < 0.01
        ? `銀行已佔用額度（${formatMoney(calibUsedMop, 'MOP')}）與系統待還完全一致`
        : (calibDiff > 0
          ? `系統待還比銀行已佔用多出 <b>${formatMoney(calibDiff, 'MOP')}</b>，應為剛記帳但銀行尚未入帳之消費`
          : `銀行已佔用比系統待還多出 <b>${formatMoney(Math.abs(calibDiff), 'MOP')}</b>，可能有未補記之刷卡或預授權`)}</span>
    </div>` : '';
  return `
  <div id="sharedCreditPoolDashboard" class="rounded-[24px] p-4 space-y-3 ${isDarkLib ? 'bg-white/6 border border-white/12 border-t-white/20 shadow-lg' : 'bg-white border border-white shadow-[0_8px_24px_rgba(236,72,153,0.06)]'}">
    <div class="flex items-start justify-between gap-2 flex-wrap">
      <div class="min-w-0">
        <div class="text-xs font-extrabold tracking-tight ${isDarkLib ? 'text-white' : 'text-[#1E1B2E]'}">💳 ${pool.name}（${poolCards.map(c => c.last4).join(' + ')} 共用）</div>
        <div class="text-[10px] mt-0.5 ${isDarkLib ? 'text-purple-200/65' : 'text-[#6B7280]'}">多卡共用總授信額度 · 實時精算扣除</div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" data-edit-shared-pool="${pool.id}" class="tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${isDarkLib ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-purple-100' : 'bg-[#FAF7FA] hover:bg-pink-50 border border-pink-100 text-[#1E1B2E]'}">校準額度 / 設定</button>
        <button type="button" data-repay-shared-pool="${pool.id}" class="bm-primary-pill tap-scale px-2.5 py-1 rounded-full text-[10px] font-bold text-white whitespace-nowrap transition">信用卡還款</button>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-2">
      <div class="rounded-[16px] px-3 py-2.5 ${isDarkLib ? 'bg-white/5 border border-white/10' : 'bg-[#FAF7FA] border border-white'}">
        <div class="text-[9.5px] font-bold ${isDarkLib ? 'text-purple-200/70' : 'text-[#6B7280]'}">共享總額度</div>
        <div class="text-sm font-black tabular-nums mt-0.5 ${isDarkLib ? 'text-white' : 'text-[#1E1B2E]'}">${formatMoneyRich(sharedLimitMop, 'MOP')}</div>
      </div>
      <div class="rounded-[16px] px-3 py-2.5 ${isDarkLib ? 'bg-white/5 border border-white/10' : 'bg-[#FAF7FA] border border-white'}">
        <div class="text-[9.5px] font-bold ${isDarkLib ? 'text-purple-200/70' : 'text-[#6B7280]'}">實時可用額度</div>
        <div class="text-sm font-black tabular-nums mt-0.5 ${isDarkLib ? 'text-emerald-300' : 'text-[#10B981]'}">${formatMoneyRich(poolAvailMop, 'MOP')}</div>
      </div>
      <div class="rounded-[16px] px-3 py-2.5 ${isDarkLib ? 'bg-white/5 border border-white/10' : 'bg-[#FAF7FA] border border-white'}">
        <div class="text-[9.5px] font-bold ${isDarkLib ? 'text-purple-200/70' : 'text-[#6B7280]'}">${poolCards.length === 2 ? '雙卡待還總負債' : '多卡待還總負債'}</div>
        <div class="text-sm font-black tabular-nums mt-0.5 ${poolUsedMop > 0 ? (isDarkLib ? 'text-rose-300' : 'text-[#F43F5E]') : (isDarkLib ? 'text-emerald-300' : 'text-[#10B981]')}">${poolUsedMop > 0 ? '-' : ''}${formatMoneyRich(poolUsedMop, 'MOP')}</div>
      </div>
      <div class="rounded-[16px] px-3 py-2.5 ${isDarkLib ? 'bg-white/5 border border-white/10' : 'bg-[#FAF7FA] border border-white'}">
        <div class="text-[9.5px] font-bold ${isDarkLib ? 'text-purple-200/70' : 'text-[#6B7280]'}">近期還款日 (${allDueDaysText})</div>
        <div class="text-xs font-black tabular-nums mt-1 ${isDarkLib ? 'text-pink-200' : 'text-[#1E1B2E]'}">每月 ${nearestDue.dueDay} 日 · ${nearestDue.daysLeft === 0 ? '今日到期' : `${nearestDue.daysLeft} 天後`}</div>
      </div>
    </div>

    <div class="space-y-1.5">
      <div class="flex items-center justify-between gap-2 text-[10.5px] tabular-nums">
        <span class="font-bold ${isDarkLib ? 'text-purple-100' : 'text-[#1E1B2E]'}">總共用額度使用率 <b class="${poolUsagePct > 80 ? (isDarkLib ? 'text-rose-300' : 'text-[#F43F5E]') : (isDarkLib ? 'text-pink-300' : 'text-pink-600')}">${poolUsagePct}%</b></span>
        <span class="text-[10px] ${isDarkLib ? 'text-purple-200/70' : 'text-[#6B7280]'}">已佔用 ${formatMoney(poolUsedMop, 'MOP')} / ${formatMoney(sharedLimitMop, 'MOP')}</span>
      </div>
      <div class="h-2 w-full rounded-full overflow-hidden ${isDarkLib ? 'bg-white/10' : 'bg-pink-100/80'}">
        <div class="h-full rounded-full transition-all duration-300 ${poolUsagePct > 80 ? 'bg-rose-500' : 'bg-gradient-to-r from-pink-400 to-purple-500'}" style="width:${poolUsagePct}%"></div>
      </div>
      ${subBarsHtml}
    </div>

    ${calibAlertHtml}
  </div>`;
}).join('');

const cardsSection = `
<div class="space-y-2.5">
<div class="flex items-center justify-between gap-2">
<span class="text-xs font-bold ${isDarkLib ? 'text-white' : 'text-[#1E1B2E]'}">💳 已綁定信用卡 (${(state.creditCards || []).length})</span>
<div class="flex items-center gap-1.5">
${(state.creditCards || []).length >= 2 && !effectivePools.length ? `<button type="button" data-create-shared-pool="1" class="tap-scale px-2.5 py-0.5 rounded-full text-[10px] font-bold transition ${isDarkLib ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-purple-200' : 'bg-[#FAF7FA] hover:bg-pink-50 text-[#6B7280] border border-pink-100'}">+ 共享額度池</button>` : ''}
<button type="button" data-lib-add-cc="1" class="tap-scale px-2.5 py-0.5 rounded-full text-[10px] font-bold transition ${isDarkLib ? 'bg-white/10 hover:bg-white/15 border border-white/15 text-pink-200' : 'bg-pink-50 hover:bg-pink-100 text-pink-600 border border-pink-100'}">+ 綁定信用卡</button>
</div>
</div>
${sharedPoolsHtml}
<div id="libSharedPoolCardsAnchor" class="space-y-2">
${(state.creditCards || []).length ? state.creditCards.map(c => {
const pct = c.limit > 0 ? Math.min(100, Math.round((c.used / c.limit) * 100)) : 0;
const sp = getCardCycleSplit(c);
const isSharedCard = !!cardPoolMap[c.id];
const usedMopEquiv = c.currency !== 'MOP' && Number(c.used) > 0 ? convertCurrency(c.used, c.currency, 'MOP') : 0;
return `
<div class="rounded-[24px] p-3.5 space-y-2.5 ${isDarkLib ? 'bg-white/5 border border-white/10' : 'bg-white border border-white shadow-[0_8px_24px_rgba(236,72,153,0.06)]'}">
<div class="flex items-start justify-between gap-2">
<div class="flex items-center gap-2.5 min-w-0">
<span class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${isDarkLib ? 'bg-purple-500/20 text-purple-200 border border-purple-400/25' : 'bg-purple-100/70 text-purple-600'}">
<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
</span>
<div class="min-w-0">
<div class="flex items-center gap-1.5">
<span class="text-xs font-extrabold truncate ${isDarkLib ? 'text-white' : 'text-[#1E1B2E]'}">${c.bank} ${c.name}</span>
<span class="text-[10px] font-mono shrink-0 ${isDarkLib ? 'text-slate-400' : 'text-[#6B7280]'}">••${c.last4}</span>
</div>
<div class="text-[10px] mt-0.5 tabular-nums ${isDarkLib ? 'text-slate-400' : 'text-[#6B7280]'}">本期 ${formatMoney(sp.billed, c.currency)}${sp.unbilled > 0 ? ` · 未出帳 ${formatMoney(sp.unbilled, c.currency)}` : ''} · 每月 ${c.dueDay || 5} 日還款</div>
</div>
</div>
<div class="text-right shrink-0">
<div class="text-sm font-extrabold tabular-nums ${c.used > 0 ? (isDarkLib ? 'text-rose-300' : 'text-[#F43F5E]') : (isDarkLib ? 'text-emerald-300' : 'text-[#10B981]')}">
${c.used > 0 ? '-' + formatMoneyRich(c.used, c.currency) : '已繳清 ✨'}
</div>
${usedMopEquiv > 0 ? `<div class="text-[9px] tabular-nums ${isDarkLib ? 'text-purple-200/70' : 'text-[#6B7280]'}">≈ ${formatMoney(usedMopEquiv, 'MOP')}</div>` : ''}
${isSharedCard
  ? `<div class="inline-block mt-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold ${isDarkLib ? 'bg-purple-500/20 text-purple-200 border border-purple-400/25' : 'bg-pink-50 text-pink-600 border border-pink-100'}">共用額度中</div>`
  : `<div class="text-[9px] tabular-nums ${isDarkLib ? 'text-slate-400' : 'text-[#6B7280]'}">額度用 ${pct}%</div>`}
</div>
</div>
${isSharedCard ? '' : `
<div class="h-1.5 w-full rounded-full overflow-hidden ${isDarkLib ? 'bg-white/10' : 'bg-pink-100/80'}">
<div class="h-full rounded-full ${pct > 80 ? 'bg-rose-500' : 'bg-gradient-to-r from-pink-400 to-purple-500'}" style="width:${pct}%"></div>
</div>`}
<div class="grid grid-cols-3 gap-1.5">
<button type="button" data-lib-charge-cc="${c.id}" class="tap-scale px-1.5 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap truncate transition ${isDarkLib ? 'bg-pink-500/15 border border-pink-400/25 hover:bg-pink-500/25 text-pink-200' : 'bg-pink-50 border border-pink-200 hover:bg-pink-100 text-pink-600'}">刷卡記帳</button>
<button type="button" data-lib-edit-cc="${c.id}" class="tap-scale px-1.5 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap truncate transition ${isDarkLib ? 'bg-white/10 border border-white/15 hover:bg-white/15 text-slate-200' : 'bg-[#FAF7FA] hover:bg-slate-200 text-[#6B7280]'}">編輯調額</button>
<button type="button" data-lib-pay-cc="${c.id}" ${c.used <= 0 ? 'disabled' : ''} class="tap-scale px-1.5 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap truncate transition ${c.used > 0 ? 'bg-[#10B981] hover:opacity-90 text-white shadow-xs' : (isDarkLib ? 'bg-white/5 text-slate-500 opacity-60' : 'bg-slate-100 text-slate-400 opacity-60')}">一鍵繳清</button>
</div>
</div>
`;
}).join('') : `<div class="text-center py-4 text-xs rounded-2xl ${isDarkLib ? 'text-slate-400 bg-white/5 border border-white/10' : 'text-slate-400 bg-[#fff9fb] border border-pink-100'}">尚未綁定信用卡，點上方「+ 綁定信用卡」新增 ✨</div>`}
</div>
</div>
`;
const libsSection = `
<div class="space-y-2">
<div class="text-xs font-bold ${isDarkLib ? 'text-white' : 'text-slate-800'}">🧾 分期與其他負債 (${(state.liabilities || []).length})</div>
${(state.liabilities || []).length ? state.liabilities.map(lb => {
const remPeriods = lb.monthlyDue > 0 ? Math.max(1, Math.ceil(lb.amount / lb.monthlyDue)) : 0;
return `
<div class="rounded-[20px] p-3.5 space-y-2 ${isDarkLib ? 'bg-white/5 border border-white/10' : 'bg-[#fff9fb] border border-rose-100'}">
<div class="flex items-center justify-between gap-2">
<div class="min-w-0">
<div class="text-xs font-extrabold truncate ${isDarkLib ? 'text-white' : 'text-slate-900'}">${lb.name}</div>
<div class="text-[10px] mt-0.5 tabular-nums ${isDarkLib ? 'text-slate-400' : 'text-slate-400'}">${lb.monthlyDue > 0 ? `每期 ${formatMoney(lb.monthlyDue, lb.currency)} · 約剩 ${remPeriods} 期清零` : '一次性 / 彈性還款'}</div>
</div>
<div class="text-sm font-extrabold tabular-nums shrink-0 ${isDarkLib ? 'text-rose-300' : 'text-rose-600'}">-${formatMoney(lb.amount, lb.currency)}</div>
</div>
<div class="flex items-center gap-1.5 justify-end">
${lb.monthlyDue > 0 ? `<button type="button" data-pay-installment="${lb.id}" class="tap-scale px-3 py-1 rounded-full text-[10px] font-bold ${isDarkLib ? 'bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 border border-indigo-400/25' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'}">還一期</button>` : ''}
<button type="button" data-payoff-lib="${lb.id}" class="tap-scale px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-bold shadow-xs">全部結清</button>
<button type="button" data-del-lib="${lb.id}" class="px-2 py-1 rounded-full text-slate-400 hover:text-rose-400 text-[10px] font-semibold">刪除</button>
</div>
</div>
`;
}).join('') : `<div class="text-center py-3 text-xs rounded-2xl ${isDarkLib ? 'text-slate-400 bg-white/5 border border-white/10' : 'text-slate-400 bg-[#fff9fb] border border-pink-100'}">目前沒有分期或貸款負債，很棒喔 ✨</div>`}
</div>
`;
listEl.innerHTML = cardsSection + libsSection;
listEl.querySelectorAll('[data-edit-shared-pool]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.openSharedPoolModal && window.openSharedPoolModal(btn.dataset.editSharedPool);
  });
});
listEl.querySelectorAll('[data-create-shared-pool]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.openSharedPoolModal && window.openSharedPoolModal(null);
  });
});
listEl.querySelectorAll('[data-repay-shared-pool]').forEach(btn => {
  btn.addEventListener('click', () => {
    const pool = getEffectiveSharedCreditPools().find(p => p.id === btn.dataset.repaySharedPool);
    const poolCards = pool ? (pool.cardIds || []).map(id => (state.creditCards || []).find(c => c.id === id)).filter(Boolean) : [];
    const totalUsedMop = poolCards.reduce((s, c) => s + convertCurrency(Number(c.used) || 0, c.currency || 'MOP', 'MOP'), 0);
    if (totalUsedMop <= 0) {
      showToast('✨ 共享額度雙卡目前皆已繳清，無待還負債');
      return;
    }
    const anchor = document.getElementById('libSharedPoolCardsAnchor');
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (repaySel) {
      repaySel.classList.add('ring-2', 'ring-pink-400');
      setTimeout(() => repaySel.classList.remove('ring-2', 'ring-pink-400'), 1400);
    }
    showToast('請確認「還款扣款帳戶」後，點選下方附卡的「一鍵繳清」');
  });
});
listEl.querySelectorAll('[data-lib-add-cc]').forEach(btn => {
  btn.addEventListener('click', () => {
    liabilityModal.classList.add('hidden');
    window.openBindCardModal && window.openBindCardModal();
  });
});
const getRepayAcc = () => {
const selId = (document.getElementById('libRepayAccountSelect') || {}).value;
return state.accounts.find(a => a.id === selId) || state.accounts[0];
};
listEl.querySelectorAll('[data-lib-charge-cc]').forEach(btn => {
btn.addEventListener('click', () => {
const cc = state.creditCards.find(x => x.id === btn.dataset.libChargeCc);
liabilityModal.classList.add('hidden');
openQuickAddModal({ type: 'expense', currency: cc ? cc.currency : base });
setTimeout(() => {
const mSel = document.getElementById('txMethod');
if (mSel && cc) { mSel.value = 'cc:' + cc.id; syncQaMethodPillLabel(); }
}, 50);
});
});
listEl.querySelectorAll('[data-lib-edit-cc]').forEach(btn => {
btn.addEventListener('click', () => {
liabilityModal.classList.add('hidden');
window.openBindCardModal && window.openBindCardModal(btn.dataset.libEditCc);
});
});
listEl.querySelectorAll('[data-lib-pay-cc]').forEach(btn => {
btn.addEventListener('click', () => {
const cc = state.creditCards.find(x => x.id === btn.dataset.libPayCc);
if (!cc || cc.used <= 0) return;
const acc = getRepayAcc();
const paid = cc.used;
if (acc) acc.balance -= convertCurrency(paid, cc.currency, acc.currency);
cc.used = 0;
state.transactions.unshift({
id: 't_' + Date.now(),
type: 'expense',
amount: paid,
currency: cc.currency,
category: '居住帳單',
date: getLocalIsoDate(),
note: `繳清 ${cc.bank} Visa •••• ${cc.last4}`,
accountId: acc ? acc.id : '',
methodLabel: acc ? acc.name : ''
});
renderLiabilityList();
showToast(`已從 ${acc ? acc.name : '帳戶'} 繳清卡費 ${formatMoney(paid, cc.currency)}`);
renderApp();
});
});
listEl.querySelectorAll('[data-pay-installment]').forEach(btn => {
btn.addEventListener('click', () => {
const lb = state.liabilities.find(x => x.id === btn.dataset.payInstallment);
if (!lb) return;
const payAmt = Math.min(lb.amount, lb.monthlyDue || lb.amount);
const acc = getRepayAcc();
if (acc) acc.balance -= convertCurrency(payAmt, lb.currency, acc.currency);
lb.amount = Math.max(0, Number((lb.amount - payAmt).toFixed(2)));
state.transactions.unshift({
id: 't_' + Date.now(),
type: 'expense',
amount: payAmt,
currency: lb.currency,
category: '居住帳單',
date: getLocalIsoDate(),
note: `分期還款：${lb.name}`,
accountId: acc ? acc.id : '',
methodLabel: acc ? acc.name : ''
});
if (lb.amount <= 0) {
state.liabilities = state.liabilities.filter(x => x.id !== lb.id);
showToast(`「${lb.name}」已全數繳清 ✨`);
} else {
showToast(`已從 ${acc ? acc.name : '帳戶'} 還款 ${formatMoney(payAmt, lb.currency)}`);
}
renderLiabilityList();
renderApp();
});
});
listEl.querySelectorAll('[data-payoff-lib]').forEach(btn => {
btn.addEventListener('click', () => {
const lb = state.liabilities.find(x => x.id === btn.dataset.payoffLib);
if (!lb) return;
const payAmt = Number(lb.amount || 0);
const acc = getRepayAcc();
if (acc && payAmt > 0) acc.balance -= convertCurrency(payAmt, lb.currency, acc.currency);
if (payAmt > 0) {
  const now = new Date();
  state.transactions.unshift({
    id: 't_' + Date.now(),
    type: 'expense',
    amount: payAmt,
    currency: lb.currency,
    category: '居住帳單',
    date: getLocalIsoDate(now),
    time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
    note: `結清負債：${lb.name}`,
    accountId: acc ? acc.id : '',
    methodLabel: acc ? acc.name : ''
  });
}
state.liabilities = state.liabilities.filter(x => x.id !== lb.id);
renderLiabilityList();
showToast(`已從 ${acc ? acc.name : '帳戶'} 結清「${lb.name}」`);
renderApp();
});
});
listEl.querySelectorAll('[data-del-lib]').forEach(btn => {
btn.addEventListener('click', () => {
state.liabilities = state.liabilities.filter(x => x.id !== btn.dataset.delLib);
renderLiabilityList();
showToast('已移除該筆負債項目');
renderApp();
});
});
}
window.renderLiabilityList = renderLiabilityList;
window.openLiabilityModal = () => {
renderLiabilityList();
liabilityModal.classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('closeLiabilityModalBtn').addEventListener('click', () => {
liabilityModal.classList.add('hidden');
});
document.getElementById('libAddCardShortcutBtn').addEventListener('click', () => {
liabilityModal.classList.add('hidden');
window.openBindCardModal && window.openBindCardModal();
});
document.getElementById('addLiabilityForm').addEventListener('submit', e => {
e.preventDefault();
const name = document.getElementById('libNameInput').value.trim();
const currency = document.getElementById('libCurrSelect').value;
const amount = parseFloat(document.getElementById('libAmtInput').value);
const monthlyDue = parseFloat(document.getElementById('libMonthlyInput').value) || 0;
if (!name || !amount) return;
state.liabilities.push({ id: 'lib_' + Date.now(), name, currency, amount, monthlyDue });
document.getElementById('addLiabilityForm').reset();
renderLiabilityList();
showToast(`已新增負債「${name}」`);
renderApp();
});
document.querySelectorAll('.amt-add-btn').forEach(btn => {
btn.addEventListener('click', () => {
const inp = document.getElementById('txAmount');
if (!inp) return;
const cur = parseFloat(inp.value) || 0;
inp.value = Number((cur + Number(btn.dataset.amtAdd || 0)).toFixed(2));
});
});

const txAmtInputEl = document.getElementById('txAmount');
if (txAmtInputEl) {
txAmtInputEl.addEventListener('blur', () => {
if (/[+\-*/]/.test(txAmtInputEl.value)) {
const res = safeEvalAmount(txAmtInputEl.value);
if (!isNaN(res)) {
txAmtInputEl.value = res;
txAmtInputEl.dispatchEvent(new Event('input'));
showToast(`🧮 已自動算出金額 ${res}`);
}
}
});
}
document.getElementById('txAmount').addEventListener('input', updateTxConvertedPreview);
document.getElementById('txCurrency').addEventListener('change', updateTxConvertedPreview);

document.getElementById('closeSubModalBtn').addEventListener('click', () => {
editingSubId = null;
document.getElementById('addSubModal').classList.add('hidden');
});
const subMonthEndBtn = document.getElementById('subMonthEndBtn');
if (subMonthEndBtn) {
subMonthEndBtn.addEventListener('click', () => {
const dayEl = document.getElementById('subDayInput');
if (dayEl) {
dayEl.value = '31';
updateSubDayHint();
dayEl.focus();
}
});
}
const subDayInputEl = document.getElementById('subDayInput');
if (subDayInputEl) {
subDayInputEl.addEventListener('input', updateSubDayHint);
}
const deleteSubBtn = document.getElementById('deleteSubBtn');
if (deleteSubBtn) {
deleteSubBtn.addEventListener('click', () => {
if (!editingSubId) return;
state.subscriptions = (state.subscriptions || []).filter(x => x.id !== editingSubId);
editingSubId = null;
document.getElementById('addSubModal').classList.add('hidden');
showToast('已移除該項訂閱');
renderApp();
});
}
document.getElementById('addSubForm').addEventListener('submit', e => {
e.preventDefault();
const name = document.getElementById('subNameInput').value.trim();
const amount = parseFloat(document.getElementById('subAmtInput').value);
const currency = document.getElementById('subCurrSelect').value;
const rawParsed = parseInt(document.getElementById('subDayInput').value, 10);
const day = Math.min(31, Math.max(1, Number.isFinite(rawParsed) ? rawParsed : 15));
const autoEl = document.getElementById('subAutoPostToggle');
const autoPost = !!(autoEl && autoEl.checked);
if (!name || !(amount > 0)) return;
state.subscriptions = state.subscriptions || [];
const now = new Date();
const curYm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
if (editingSubId) {
const idx = state.subscriptions.findIndex(x => x.id === editingSubId);
if (idx !== -1) {
const prev = state.subscriptions[idx];
state.subscriptions[idx] = {
...prev,
name,
amount,
currency,
day,
autoPost,
...(autoPost ? { autoPostStartYm: prev.autoPostStartYm || curYm } : {})
};
if (!autoPost) delete state.subscriptions[idx].autoPostStartYm;
}
editingSubId = null;
document.getElementById('addSubForm').reset();
document.getElementById('addSubModal').classList.add('hidden');
const posted = autoPost ? processDueAutoSubscriptions(now) : [];
showToast(posted.length ? `已更新「${name}」並自動入帳到期款項` : `已更新固定帳單「${name}」`);
} else {
state.subscriptions.push({
id: 'sub_' + Date.now(),
name,
amount,
currency,
day,
category: '居住帳單',
autoPost,
...(autoPost ? { autoPostStartYm: curYm } : {})
});
document.getElementById('addSubForm').reset();
document.getElementById('addSubModal').classList.add('hidden');
const posted = autoPost ? processDueAutoSubscriptions(now) : [];
showToast(posted.length ? `已新增「${name}」並自動入帳到期款項` : `已新增固定帳單「${name}」`);
}
renderApp();
});

document.getElementById('receiptOcrInput').addEventListener('change', e => {
const file = e.target.files && e.target.files[0];
if (!file) return;
const key = getGeminiKey();
const proxy = getProxyUrl();
if (!key && !proxy) {
showToast('請先在「我的 → 進階 API」綁定 Gemini 金鑰，或填寫雲端小秘書網址');
e.target.value = '';
return;
}
showToast('📷 AI 正在辨識收據內容...');
const reader = new FileReader();
reader.onload = async ev => {
try {
const dataUrl = ev.target.result;
const [meta, b64] = dataUrl.split(',');
const mimeType = (meta.match(/data:(.*?);/) || [])[1] || 'image/jpeg';
const res = await callGeminiGenerateContent({
contents: [{
role: 'user',
parts: [
{ text: '請辨識這張收據，並只回傳純 JSON（不要 markdown）：{"amount": 數字, "currency": "MOP或HKD或USD或CNY", "category": "餐飲美食或交通出行或日常購物或居住帳單或娛樂休閒", "note": "簡短商戶名稱"}' },
{ inlineData: { mimeType, data: b64 } }
]
}]
}, { key, proxy, proxyPath: '/ai', jsonMode: true, timeoutMs: 25000 });
if (!res.ok) throw new Error(await readGeminiErrorMessage(res));
const data = await res.json();
const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
const jsonMatch = txt.match(/\{[\s\S]*\}/);
if (!jsonMatch) throw new Error('No JSON');
const parsed = JSON.parse(jsonMatch[0]);
const qaModalEl = document.getElementById('quickAddModal');
if (qaModalEl && qaModalEl.classList.contains('hidden')) {
openQuickAddModal({ type: 'expense' });
}
if (parsed.amount) document.getElementById('txAmount').value = parsed.amount;
if (parsed.currency && ['MOP','HKD','USD','CNY'].includes(parsed.currency)) document.getElementById('txCurrency').value = parsed.currency;
if (parsed.category && EXPENSE_CATEGORIES.includes(parsed.category)) document.getElementById('txCategory').value = parsed.category;
if (parsed.note) document.getElementById('txNote').value = parsed.note;
populateTxCategories();
showToast('✨ 收據辨識完成，請確認金額後儲存');
} catch (err) {
const reason = err && err.message ? err.message : '網路或金鑰錯誤';
showToast(`收據辨識失敗（${reason}）`);
}
};
reader.readAsDataURL(file);
e.target.value = '';
});
const categoriesModal = document.getElementById('categoriesModal');
function renderCategoriesManagerList() {
const wrap = document.getElementById('categoriesListWrap');
const expRows = getExpenseCategoryObjs().map(c => `
<div class="flex items-center justify-between bg-pink-50/50 rounded-xl px-3 py-2 border border-pink-100">
<span class="text-xs font-semibold text-slate-800">${c.icon} ${c.name} <span class="text-[10px] text-rose-500 ml-1">支出</span></span>
<button type="button" data-del-cat="exp:${c.name}" class="text-slate-400 hover:text-rose-500 p-1"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
</div>
`).join('');
const incRows = getIncomeCategoryObjs().map(c => `
<div class="flex items-center justify-between bg-emerald-50/50 rounded-xl px-3 py-2 border border-emerald-100">
<span class="text-xs font-semibold text-slate-800">${c.icon} ${c.name} <span class="text-[10px] text-emerald-600 ml-1">收入</span></span>
<button type="button" data-del-cat="inc:${c.name}" class="text-slate-400 hover:text-rose-500 p-1"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
</div>
`).join('');
wrap.innerHTML = expRows + incRows;
wrap.querySelectorAll('[data-del-cat]').forEach(btn => {
btn.addEventListener('click', () => {
const [kind, name] = btn.dataset.delCat.split(':');
if (kind === 'exp' && state.customExpenseCats.length > 1) {
state.customExpenseCats = state.customExpenseCats.filter(x => x.name !== name);
} else if (kind === 'inc' && state.customIncomeCats.length > 1) {
state.customIncomeCats = state.customIncomeCats.filter(x => x.name !== name);
} else {
showToast('至少需保留 1 個分類');
return;
}
renderCategoriesManagerList();
renderApp();
});
});
scheduleLucideIcons();
}
window.openCategoriesModal = () => {
renderCategoriesManagerList();
categoriesModal.classList.remove('hidden');
};
document.getElementById('closeCategoriesModalBtn').addEventListener('click', () => categoriesModal.classList.add('hidden'));
document.querySelectorAll('.new-cat-type-btn').forEach(btn => {
btn.addEventListener('click', () => {
const val = btn.dataset.newCatType || 'expense';
const inp = document.getElementById('newCatType');
if (inp) inp.value = val;
document.querySelectorAll('.new-cat-type-btn').forEach(b => {
const act = b.dataset.newCatType === val;
b.classList.toggle('bg-white', act);
b.classList.toggle('text-pink-600', act);
b.classList.toggle('shadow-xs', act);
b.classList.toggle('text-slate-500', !act);
});
});
});
document.querySelectorAll('.pick-cat-emoji-btn').forEach(btn => {
btn.addEventListener('click', () => {
const em = btn.dataset.pickCatEmoji || '🧋';
const inp = document.getElementById('newCatIcon');
if (inp) inp.value = em;
document.querySelectorAll('.pick-cat-emoji-btn').forEach(b => b.classList.toggle('ring-2', b === btn));
document.querySelectorAll('.pick-cat-emoji-btn').forEach(b => b.classList.toggle('ring-pink-400', b === btn));
});
});
document.getElementById('addCategoryForm').addEventListener('submit', e => {
e.preventDefault();
const kind = document.getElementById('newCatType').value;
const icon = document.getElementById('newCatIcon').value;
const name = document.getElementById('newCatName').value.trim();
if (!name) return;
if (kind === 'expense') {
state.customExpenseCats.push({ name, icon });
state.categoryBudgetsMOP[name] = 2000;
} else {
state.customIncomeCats.push({ name, icon });
}
document.getElementById('newCatName').value = '';
renderCategoriesManagerList();
showToast(`已新增分類「${icon} ${name}」`);
renderApp();
});
let editingCatBudgetName = '';
const catBudgetModal = document.getElementById('catBudgetModal');
window.openCatBudgetModal = (catName) => {
editingCatBudgetName = catName;
document.getElementById('catBudgetModalTitle').textContent = `調整「${catName}」月預算`;
document.getElementById('catBudgetInput').value = (state.categoryBudgetsMOP && state.categoryBudgetsMOP[catName]) || 2000;
catBudgetModal.classList.remove('hidden');
};
document.getElementById('closeCatBudgetBtn').addEventListener('click', () => catBudgetModal.classList.add('hidden'));
document.getElementById('catBudgetForm').addEventListener('submit', e => {
e.preventDefault();
const val = parseFloat(document.getElementById('catBudgetInput').value);
if (!editingCatBudgetName || !val) return;
state.categoryBudgetsMOP = state.categoryBudgetsMOP || {};
state.categoryBudgetsMOP[editingCatBudgetName] = val;
catBudgetModal.classList.add('hidden');
showToast(`已更新「${editingCatBudgetName}」預算為 MOP$ ${val}`);
renderApp();
});
['transferModal', 'accountDetailModal', 'bankAccountModal', 'quickAddModal', 'addGoalModal', 'addHoldingModal', 'categoriesModal', 'merchantRulesModal', 'payrollRulesModal', 'extraIncomeConfirmModal', 'fixedExpConfirmModal', 'catBudgetModal', 'bindCardModal', 'sharedPoolModal', 'liabilityModal', 'addSubModal', 'editPresetsModal', 'macauCpfModal', 'posterModal', 'dataModal', 'themeModal', 'securityModal', 'cloudModal'].forEach(mid => {
const el = document.getElementById(mid);
if (el) {
el.addEventListener('click', ev => {
if (ev.target === el) el.classList.add('hidden');
});
}
});
}
document.querySelectorAll('.lang-btn').forEach(btn => {
btn.addEventListener('click', () => {
state.language = btn.dataset.lang;
const label = btn.textContent.trim();
showToast(`已切換語言：${label}`);
renderApp();
});
});
document.querySelectorAll('.currency-btn').forEach(btn => {
const isActive = btn.dataset.currency === state.baseCurrency;
btn.classList.toggle('bg-emerald-600', isActive);
btn.classList.toggle('text-white', isActive);
btn.classList.toggle('shadow-sm', isActive);
btn.classList.toggle('text-slate-600', !isActive);
});
const body = document.getElementById('appScreenBody');
body.classList.remove('screen-fade', 'swipe-in-right', 'swipe-in-left');
void body.offsetWidth;
if (window.__swipeDir === 'next') body.classList.add('swipe-in-right');
else if (window.__swipeDir === 'prev') body.classList.add('swipe-in-left');
else body.classList.add('screen-fade');
window.__swipeDir = null;
try {
if (state.activeTab === 'overview') renderOverview(body);
else if (state.activeTab === 'ledger') renderLedger(body);
else if (state.activeTab === 'portfolio') renderPortfolio(body);
else if (state.activeTab === 'settings') renderSettings(body);
} catch (renderErr) {
console.error('Buckme render error:', renderErr);
const errMsg = String((renderErr && renderErr.message) || renderErr || 'Unknown error');
const errStack3 = String((renderErr && renderErr.stack) || '').split('\n').slice(0, 3).join('\n');
const errCopyText = errStack3 ? `${errMsg}\n${errStack3}` : errMsg;
const escErrHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
window.__lastRenderErrText = errCopyText;
body.innerHTML = `<div class="rounded-3xl bg-white/95 dark:bg-[#1E1B2B]/85 dark:backdrop-blur-xl border border-rose-200 dark:border-white/10 p-6 text-center space-y-2.5 mt-6">
  <div class="text-sm font-extrabold text-rose-600 dark:text-[#FB7185]">畫面載入遇到小狀況</div>
  <div class="text-xs text-slate-500 dark:text-[#A89EC9]">已自動保護你的帳本資料，點下方按鈕即可返回首頁</div>
  <button type="button" onclick="state.activeTab='overview';renderApp();" class="mt-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold shadow-sm">返回首頁</button>
  <details class="mt-3 pt-2.5 border-t border-rose-100/80 dark:border-white/10 text-left">
    <summary class="cursor-pointer list-none text-[11px] font-semibold text-slate-400 dark:text-[#A89EC9] hover:text-slate-600 dark:hover:text-[#F8F5FF] text-center select-none">查看技術錯誤訊息 ▾</summary>
    <div class="mt-2 rounded-2xl bg-slate-50 dark:bg-[#282438]/75 border border-slate-200/80 dark:border-white/10 p-3 space-y-2">
      <pre class="text-[10px] leading-relaxed text-rose-700 dark:text-[#FB7185] font-mono whitespace-pre-wrap break-all max-h-36 overflow-y-auto">${escErrHtml(errCopyText)}</pre>
      <div class="flex justify-end">
        <button type="button" onclick="(function(){var t=window.__lastRenderErrText||'';if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){if(typeof showToast==='function')showToast('已複製技術錯誤訊息');}).catch(function(){});}else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');if(typeof showToast==='function')showToast('已複製技術錯誤訊息');}catch(_){}document.body.removeChild(ta);}})()" class="px-2.5 py-1 rounded-full bg-white dark:bg-[#1E1B2B] border border-slate-200 dark:border-white/15 text-[10px] font-bold text-slate-600 dark:text-[#F8F5FF] hover:bg-slate-100 dark:hover:bg-white/10 transition">複製錯誤</button>
      </div>
    </div>
  </details>
</div>`;
}
attachScreenListeners();
scheduleLucideIcons();
}
function attachScreenListeners() {
const smartNlpInput = document.getElementById('smartNlpInput');
const smartNlpPreview = document.getElementById('smartNlpPreview');
const quickPresetsDrawer = document.getElementById('quickPresetsDrawer');
if (smartNlpInput) {
const updateNlpPreview = () => {
if (!smartNlpPreview) return;
const parsed = parseSmartQuickLog(smartNlpInput.value);
if (!parsed) {
smartNlpPreview.classList.add('hidden');
smartNlpPreview.innerHTML = '';
return;
}
smartNlpPreview.classList.remove('hidden');
smartNlpPreview.innerHTML = `<span class="px-1.5 py-0.5 rounded-full bg-pink-50 text-pink-600">${parsed.type === 'income' ? '收入' : '支出'}</span><span>${parsed.category}</span><span class="font-extrabold tabular-nums">${formatMoney(parsed.amount, parsed.currency)}</span>${parsed.rebate > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-bold">立減 ${parsed.rebate}</span>` : ''}${parsed.moodTag ? `<span class="px-1.5 py-0.5 rounded-full bg-purple-50 text-purple-600 font-bold">${parsed.moodTag}</span>` : ''}<span class="text-slate-400 truncate">· ${parsed.note}</span>`;
};
const submitNlp = () => {
const parsed = parseSmartQuickLog(smartNlpInput.value);
if (!parsed) {
showToast('請輸入金額與項目，例如：咖啡 38 或 拱北拉麵 68 人民幣');
return;
}
const defAcc = (state.accounts || []).find(a => a.currency === parsed.currency) || (state.accounts || [])[0] || null;
const prevBal = defAcc ? defAcc.balance : null;
const txId = 'tx_nlp_' + Date.now();
state.transactions.unshift({
id: txId,
type: parsed.type,
amount: Number(parsed.amount.toFixed(2)),
currency: parsed.currency,
category: parsed.category,
note: parsed.note,
moodTag: parsed.moodTag || '',
rebate: parsed.rebate || 0,
date: getLocalIsoDate(),
accountId: defAcc ? defAcc.id : null,
methodLabel: '⚡ 一句話秒記',
lockedRates: { ...(state.rates || {}), hkdParity: !!state.hkdParityMode }
});
if (defAcc) {
const delta = convertCurrency(parsed.amount, parsed.currency, defAcc.currency);
defAcc.balance = Number((parsed.type === 'income' ? defAcc.balance + delta : defAcc.balance - delta).toFixed(2));
}
smartNlpInput.value = '';
triggerHaptic(12);
renderApp();
showToast(`⚡ 已秒記：${parsed.note} ${formatMoney(parsed.amount, parsed.currency)}`, () => {
state.transactions = state.transactions.filter(t => t.id !== txId);
if (defAcc && prevBal !== null) defAcc.balance = prevBal;
renderApp();
showToast('已復原該筆秒記');
});
};
window.__submitHomeSmartNlp = submitNlp;
smartNlpInput.addEventListener('input', updateNlpPreview);
smartNlpInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submitNlp(); } });
if (quickPresetsDrawer) {
  let presetCollapseTimer = null;
  smartNlpInput.addEventListener('focus', () => {
    clearTimeout(presetCollapseTimer);
    quickPresetsDrawer.classList.add('is-open');
  });
  smartNlpInput.addEventListener('blur', () => {
    presetCollapseTimer = setTimeout(() => {
      if (document.activeElement !== smartNlpInput && !smartNlpInput.value.trim()) {
        quickPresetsDrawer.classList.remove('is-open');
      }
    }, 220);
  });
}
}
const exportWeeklyBtn = document.getElementById('exportWeeklyReportCardBtn');
if (exportWeeklyBtn) {
exportWeeklyBtn.addEventListener('click', () => {
if (window.exportBuckieWeeklyPoster && window.__buckieWeeklyStats) {
window.exportBuckieWeeklyPoster(window.__buckieWeeklyStats);
}
});
}
const heroMascotTapBtn = document.getElementById('heroMascotTapBtn');
if (heroMascotTapBtn) {
heroMascotTapBtn.addEventListener('click', (e) => {
const line = getBuckieInteractiveLine();
const bubble = document.getElementById('heroMascotBubble');
if (bubble) {
bubble.textContent = `${getMascotName()}：「${line}」`;
bubble.classList.remove('hidden');
clearTimeout(window.__buckieBubbleTimer);
window.__buckieBubbleTimer = setTimeout(() => { bubble.classList.add('hidden'); }, 5500);
}
if (typeof launchSparkleBurst === 'function') launchSparkleBurst(e.clientX, e.clientY);
});
}
document.querySelectorAll('[data-settings-subtab]').forEach(btn => {
btn.addEventListener('click', () => {
state.settingsSubTab = btn.dataset.settingsSubtab || 'space';
renderApp();
});
});
document.querySelectorAll('[data-badge-idx]').forEach(btn => {
btn.addEventListener('click', (e) => {
const idx = Number(btn.dataset.badgeIdx);
const b = (window.__buckmeBadgesCache || [])[idx];
if (!b) return;
if (b.ok) {
showToast(`${b.icon} ${b.name}（已解鎖）· ${getMascotName()}：「${b.quote}」`);
if (typeof launchSparkleBurst === 'function') launchSparkleBurst(e.clientX, e.clientY);
} else {
showToast(`${b.icon} ${b.name}（${b.prog}）· 條件：${b.desc}`);
}
});
});
const spaceWishAddBtn = document.getElementById('spaceWishAddBtn');
if (spaceWishAddBtn) {
spaceWishAddBtn.addEventListener('click', () => {
const nameEl = document.getElementById('spaceWishNameInput');
const amtEl = document.getElementById('spaceWishAmtInput');
const title = (nameEl?.value || '').trim();
const amt = parseFloat(amtEl?.value || '0');
if (!title || !isFinite(amt) || amt <= 0) {
showToast('請輸入想買的項目與金額喔');
return;
}
state.wishlist = Array.isArray(state.wishlist) ? state.wishlist : [];
state.wishlist.unshift({ id: 'w_' + Date.now(), title, amount: Math.round(amt), currency: state.baseCurrency || 'MOP', createdAt: Date.now() });
showToast(`🧊 已將「${title}」放進 48h 冷靜室`);
renderApp();
});
}
document.querySelectorAll('[data-space-wish-goal]').forEach(btn => {
btn.addEventListener('click', (e) => {
const id = btn.dataset.spaceWishGoal;
const item = (state.wishlist || []).find(w => w.id === id);
const goal = (state.goals || [])[0];
if (!item || !goal) return;
const label = item.title || item.name || '心願項目';
const addAmt = convertCurrency(item.amount || 0, item.currency || 'MOP', goal.currency);
goal.current = Number((goal.current + addAmt).toFixed(2));
state.savedFromWishlistMOP = Math.round((Number(state.savedFromWishlistMOP) || 0) + convertCurrency(item.amount || 0, item.currency || 'MOP', 'MOP'));
state.wishlist = (state.wishlist || []).filter(w => w.id !== id);
if (typeof launchSparkleBurst === 'function') launchSparkleBurst(e.clientX, e.clientY);
showToast(`🎯 省下「${label}」並已自動存入「${goal.title}」(+${formatMoney(addAmt, goal.currency)}) ✨`);
renderApp();
});
});
document.querySelectorAll('[data-space-wish-save]').forEach(btn => {
btn.addEventListener('click', (e) => {
const id = btn.dataset.spaceWishSave;
const item = (state.wishlist || []).find(w => w.id === id);
if (!item) return;
const label = item.title || item.name || '心願項目';
const addMop = convertCurrency(item.amount || 0, item.currency || 'MOP', 'MOP');
state.savedFromWishlistMOP = Math.round((Number(state.savedFromWishlistMOP) || 0) + addMop);
state.wishlist = (state.wishlist || []).filter(w => w.id !== id);
if (typeof launchSparkleBurst === 'function') launchSparkleBurst(e.clientX, e.clientY);
showToast(`✨ 太棒了！忍住沒買「${label}」，成功省下 ${formatMoney(item.amount, item.currency || 'MOP')}`);
renderApp();
});
});
document.querySelectorAll('[data-space-wish-buy]').forEach(btn => {
btn.addEventListener('click', () => {
const id = btn.dataset.spaceWishBuy;
const item = (state.wishlist || []).find(w => w.id === id);
if (!item) return;
const label = item.title || item.name || '心願項目';
state.wishlist = (state.wishlist || []).filter(w => w.id !== id);
renderApp();
openQuickAddModal({ type: 'expense', amount: item.amount, currency: item.currency || 'MOP', note: label });
});
});
document.querySelectorAll('[data-space-wish-del]').forEach(btn => {
btn.addEventListener('click', () => {
const id = btn.dataset.spaceWishDel;
state.wishlist = (state.wishlist || []).filter(w => w.id !== id);
showToast('已從冷靜室移除');
renderApp();
});
});
document.querySelectorAll('[data-ledger-tag]').forEach(btn => {
btn.addEventListener('click', () => {
state.ledgerFilterTag = btn.dataset.ledgerTag || '';
renderApp();
});
});
const toggleBudgetEditBtn = document.getElementById('toggleBudgetEditBtn');
if (toggleBudgetEditBtn) {
toggleBudgetEditBtn.addEventListener('click', () => {
state.budgetEditOpen = !state.budgetEditOpen;
renderApp();
});
}
const heroCloudSyncBtn = document.getElementById('heroCloudSyncBtn');
if (heroCloudSyncBtn) {
heroCloudSyncBtn.addEventListener('click', () => {
if (window.triggerQuickCloudSync) window.triggerQuickCloudSync();
});
}
const searchInput = document.getElementById('ledgerSearchInput');
if (searchInput) {
searchInput.addEventListener('input', e => {
state.ledgerSearch = e.target.value;
renderApp();
const newInput = document.getElementById('ledgerSearchInput');
if (newInput) {
newInput.focus();
newInput.setSelectionRange(newInput.value.length, newInput.value.length);
}
});
}
const ledgerAddBtn = document.getElementById('ledgerAddBtn');
if (ledgerAddBtn) ledgerAddBtn.addEventListener('click', openQuickAddModal);
document.querySelectorAll('[data-filter-type]').forEach(btn => {
btn.addEventListener('click', () => {
state.ledgerFilterType = btn.dataset.filterType;
renderApp();
});
});
const csvInput = document.getElementById('importCsvInput');
if (csvInput) {
csvInput.addEventListener('change', e => {
const file = e.target.files && e.target.files[0];
if (!file) return;
const reader = new FileReader();
reader.onload = ev => {
const lines = (ev.target.result || '').split(/\r?\n/).filter(l => l.trim());
let imported = 0;
for (let i = 0; i < lines.length; i++) {
const cols = lines[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
if (cols.length < 2) continue;
if (i === 0 && /date|日期|amount|金額/i.test(cols.join(' '))) continue;
let amt = NaN;
let note = '';
let dateStr = getLocalIsoDate();
let curr = state.baseCurrency;
cols.forEach(col => {
if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}/.test(col)) {
dateStr = col.slice(0, 10).replace(/\//g, '-');
} else if (/^(MOP|HKD|USD|CNY)$/i.test(col)) {
curr = col.toUpperCase();
} else if (/^-?\d+(\.\d+)?$/.test(col.replace(/,/g, ''))) {
amt = parseFloat(col.replace(/,/g, ''));
} else if (col && !note) {
note = col;
}
});
if (isNaN(amt) || amt === 0) continue;
const isExp = amt < 0 || !/薪|息|獎|退|income/i.test(note);
const absAmt = Math.abs(amt);
let cat = isExp ? '日常購物' : '其他收入';
if (isExp) {
if (/餐|飯|茶|咖啡|奶茶|麥當勞|星巴克/.test(note)) cat = '餐飲美食';
else if (/巴|車|的士|輕軌|船/.test(note)) cat = '交通出行';
else if (/電|水|網|ctm|cem|租/.test(note)) cat = '居住帳單';
}
state.transactions.unshift({
id: 'csv_' + Date.now() + '_' + i,
type: isExp ? 'expense' : 'income',
amount: absAmt,
currency: curr,
category: cat,
date: dateStr,
note: note || 'CSV 匯入紀錄',
methodLabel: 'CSV 帳單'
});
imported += 1;
}
if (imported > 0) {
showToast(`已成功匯入 ${imported} 筆對帳單明細`);
renderApp();
} else {
showToast('未偵測到有效交易列，請確認 CSV 格式（日期,摘要,金額）');
}
};
reader.readAsText(file);
e.target.value = '';
});
}
document.querySelectorAll('[data-edit-cat-budget]').forEach(btn => {
btn.addEventListener('click', () => {
window.openCatBudgetModal && window.openCatBudgetModal(btn.dataset.editCatBudget);
});
});
const sCats = document.getElementById('openCategoriesModalBtn');
if (sCats) sCats.addEventListener('click', () => window.openCategoriesModal && window.openCategoriesModal());
const currSel = document.getElementById('ledgerCurrencySelect');
if (currSel) {
currSel.addEventListener('change', e => {
state.ledgerFilterCurrency = e.target.value;
renderApp();
});
}
document.querySelectorAll('[data-edit-tx]').forEach(btn => {
btn.addEventListener('click', () => {
const tx = state.transactions.find(t => t.id === btn.dataset.editTx);
if (!tx) return;
openQuickAddModal({
editId: tx.id,
type: tx.type,
amount: tx.amount,
currency: tx.currency,
note: tx.note,
methodLabel: tx.methodLabel || ''
});
document.getElementById('txCategory').value = tx.category;
document.getElementById('txDate').value = tx.date;
});
});
document.querySelectorAll('[data-open-account]').forEach(btn => {
btn.addEventListener('click', () => {
window.openAccountDetailModal && window.openAccountDetailModal(btn.dataset.openAccount);
});
});
const addAccBtn = document.getElementById('openAddAccountModalBtn');
if (addAccBtn) addAccBtn.addEventListener('click', () => window.openBankAccountModal && window.openBankAccountModal());
document.getElementById('toggleWalletExpandBtn')?.addEventListener('click', () => {
triggerHaptic(10);
window.__walletExpanded = !window.__walletExpanded;
renderApp();
});
document.querySelectorAll('[data-repeat-tx]').forEach(btn => {
btn.addEventListener('click', () => {
const orig = state.transactions.find(t => t.id === btn.dataset.repeatTx);
if (!orig) return;
const today = getLocalIsoDate();
const copyTx = {
...orig,
id: 't_' + Date.now(),
date: today
};
if (orig.type === 'expense' || orig.type === 'income') {
const acc = orig.accountId
? state.accounts.find(a => a.id === orig.accountId)
: state.accounts.find(a => a.currency === orig.currency);
if (acc) {
const delta = convertCurrency(orig.amount, orig.currency, acc.currency);
acc.balance += orig.type === 'income' ? delta : -delta;
}
}
state.transactions.unshift(copyTx);
showToast(`已再記一筆「${orig.note || orig.category}」✨`);
renderApp();
});
});
document.querySelectorAll('[data-delete-tx]').forEach(btn => {
btn.addEventListener('click', () => {
const id = btn.dataset.deleteTx;
const idx = state.transactions.findIndex(t => t.id === id);
if (idx === -1) return;
const removed = state.transactions[idx];
state.transactions.splice(idx, 1);
const acc = removed.accountId ? (state.accounts || []).find(a => a.id === removed.accountId) : null;
const toAcc = removed.toAccountId ? (state.accounts || []).find(a => a.id === removed.toAccountId) : null;
const prevBal = acc ? acc.balance : null;
const prevToBal = toAcc ? toAcc.balance : null;
if (acc) {
if (removed.isCalibration && typeof removed.calibrationDelta === 'number') {
acc.balance = Number((acc.balance - removed.calibrationDelta).toFixed(2));
} else if (removed.type === 'transfer') {
const deltaOut = convertCurrency(removed.amount, removed.currency, acc.currency);
acc.balance = Number((acc.balance + deltaOut).toFixed(2));
if (toAcc) {
const inAmt = Number(removed.toAmount) > 0 ? Number(removed.toAmount) : convertCurrency(removed.amount, removed.currency, toAcc.currency);
toAcc.balance = Number((toAcc.balance - inAmt).toFixed(2));
}
} else {
const delta = convertCurrency(removed.amount, removed.currency, acc.currency);
if (removed.type === 'expense') acc.balance = Number((acc.balance + delta).toFixed(2));
else if (removed.type === 'income') acc.balance = Number((acc.balance - delta).toFixed(2));
}
}
triggerHaptic(15);
saveStateToStorage();
renderApp();
showToast(`已刪除「${removed.note || removed.category}」`, () => {
state.transactions.splice(idx, 0, removed);
if (acc && prevBal !== null) acc.balance = prevBal;
if (toAcc && prevToBal !== null) toAcc.balance = prevToBal;
saveStateToStorage();
renderApp();
showToast('✨ 已復原該筆紀錄與帳戶餘額');
});
});
});
const openAddSubBtn = document.getElementById('openAddSubBtn');
if (openAddSubBtn) {
openAddSubBtn.addEventListener('click', () => {
window.openSubModal(null);
});
}
document.querySelectorAll('[data-edit-sub]').forEach(btn => {
btn.addEventListener('click', () => {
window.openSubModal(btn.dataset.editSub);
});
});
document.querySelectorAll('[data-log-sub]').forEach(btn => {
btn.addEventListener('click', () => {
const sb = (state.subscriptions || []).find(x => x.id === btn.dataset.logSub);
if (!sb) return;
logSubscriptionTransaction(sb, getLocalIsoDate(), { isAuto: false });
showToast(`已入帳「${sb.name}」-${formatMoney(sb.amount, sb.currency)}`);
renderApp();
});
});
document.querySelectorAll('[data-del-sub]').forEach(btn => {
btn.addEventListener('click', () => {
state.subscriptions = (state.subscriptions || []).filter(x => x.id !== btn.dataset.delSub);
showToast('已移除該項訂閱');
renderApp();
});
});

document.querySelectorAll('[data-budget-preset]').forEach(btn => {
btn.addEventListener('click', () => {
const val = Math.max(0, Math.round(Number(btn.dataset.budgetPreset) || 0));
state.monthlyBudgetMOP = val;
if (val > 0) state.budgetEditOpen = false;
showToast(`已設定月預算為 ${formatMoney(val, 'MOP')}`);
renderApp();
});
});
const applyCustomBudgetBtn = document.getElementById('applyCustomBudgetBtn');
const customBudgetInput = document.getElementById('customBudgetInput');
if (applyCustomBudgetBtn && customBudgetInput) {
const applyBudgetFn = () => {
const val = Math.max(0, Math.round(Number(customBudgetInput.value) || 0));
state.monthlyBudgetMOP = val;
if (val > 0) state.budgetEditOpen = false;
showToast(`已更新月預算為 ${formatMoney(val, 'MOP')}`);
renderApp();
};
applyCustomBudgetBtn.addEventListener('click', applyBudgetFn);
customBudgetInput.addEventListener('keydown', e => { if (e.key === 'Enter') applyBudgetFn(); });
}
document.querySelectorAll('[data-deposit-goal]').forEach(btn => {
btn.addEventListener('click', () => {
const g = state.goals.find(item => item.id === btn.dataset.depositGoal);
if (g) {
g.current = Math.min(g.target, g.current + 1000);
showToast(`已存入 1,000 ${g.currency} 至「${g.title}」`);
renderApp();
}
});
});
const nwCashBtn = document.getElementById('nwCashCardBtn');
if (nwCashBtn) nwCashBtn.addEventListener('click', () => {
if (state.accounts[0] && window.openAccountDetailModal) window.openAccountDetailModal(state.accounts[0].id);
});
const nwStockBtn = document.getElementById('nwStockCardBtn');
if (nwStockBtn) nwStockBtn.addEventListener('click', () => {
state.activeTab = 'portfolio';
state.portfolioSubTab = 'holdings';
renderApp();
});
const nwGoalBtn = document.getElementById('nwGoalCardBtn');
if (nwGoalBtn) nwGoalBtn.addEventListener('click', () => {
state.activeTab = 'portfolio';
state.portfolioSubTab = 'goals';
renderApp();
});
['openLiabilityHeroBtn', 'openLiabilityLinkBtn', 'debtClearProgressBtn'].forEach(bid => {
const el = document.getElementById(bid);
if (el) el.addEventListener('click', () => window.openLiabilityModal && window.openLiabilityModal());
});
const qaAddBtn = document.getElementById('qaAddBtn');
if (qaAddBtn) qaAddBtn.addEventListener('click', () => {
  triggerHaptic(12);
  const inp = document.getElementById('smartNlpInput');
  if (inp && inp.value.trim() && typeof window.__submitHomeSmartNlp === 'function') {
    window.__submitHomeSmartNlp();
  } else {
    openQuickAddModal();
  }
});
const qaTransferBtn = document.getElementById('qaTransferBtn');
if (qaTransferBtn) qaTransferBtn.addEventListener('click', () => window.openTransferModal && window.openTransferModal());
document.querySelectorAll('[data-ledger-subtab]').forEach(btn => {
btn.addEventListener('click', () => {
state.ledgerSubTab = btn.dataset.ledgerSubtab;
renderApp();
});
});
const ledgerPullPendingBtn = document.getElementById('ledgerPullPendingBtn');
if (ledgerPullPendingBtn) {
ledgerPullPendingBtn.addEventListener('click', async () => {
if (ledgerPullPendingBtn.disabled) return;
ledgerPullPendingBtn.disabled = true;
const origText = ledgerPullPendingBtn.textContent;
ledgerPullPendingBtn.textContent = '⏳ 同步中...';
try {
if (typeof window.pullCloudPendingReceipts === 'function') {
await window.pullCloudPendingReceipts('manual');
}
} finally {
ledgerPullPendingBtn.disabled = false;
ledgerPullPendingBtn.textContent = origText;
}
});
}
const heroCurrBtn = document.getElementById('heroSwitchCurrBtn');
if (heroCurrBtn) {
  heroCurrBtn.addEventListener('click', () => {
    const order = ['MOP', 'HKD', 'USD', 'CNY'];
    const idx = order.indexOf(state.baseCurrency || 'MOP');
    state.baseCurrency = order[(idx + 1) % order.length];
    saveStateToStorage();
    renderApp();
    showToast(`💱 已切換顯示幣別：${state.baseCurrency}`);
  });
}
const homeCompanionPillBtn = document.getElementById('homeCompanionPillBtn');
if (homeCompanionPillBtn) {
  homeCompanionPillBtn.addEventListener('click', () => {
    const tapBtn = document.getElementById('heroMascotTapBtn');
    if (tapBtn) tapBtn.click();
  });
}
const heroCycleViewBtn = document.getElementById('heroCycleViewBtn');
if (heroCycleViewBtn) {
  heroCycleViewBtn.addEventListener('click', () => {
    window.__heroViewMode = ((Number(window.__heroViewMode) || 0) + 1) % 3;
    renderApp();
  });
}
const heroSetBudgetLink = document.getElementById('heroSetBudgetLink');
if (heroSetBudgetLink) {
  heroSetBudgetLink.addEventListener('click', () => {
    state.activeTab = 'ledger';
    state.ledgerSubTab = 'budget';
    state.budgetEditOpen = true;
    renderApp();
  });
}
document.querySelectorAll('[data-port-subtab]').forEach(btn => {
btn.addEventListener('click', () => {
state.portfolioSubTab = btn.dataset.portSubtab;
renderApp();
if ((state.portfolioSubTab === 'holdings' || state.portfolioSubTab === 'ai') && typeof window.fetchLiveStocks === 'function') {
  if ((Date.now() - (window.__lastLiveQuoteSyncAt || 0)) > 180000) {
    window.fetchLiveStocks(false);
  }
}
});
});
document.querySelectorAll('[data-ai-strategy]').forEach(btn => {
btn.addEventListener('click', () => {
state.aiStrategy = btn.dataset.aiStrategy;
state.aiVisibleLimit = 15;
renderApp();
});
});
document.querySelectorAll('[data-ai-risk]').forEach(btn => {
btn.addEventListener('click', () => {
state.aiRisk = btn.dataset.aiRisk;
state.aiVisibleLimit = 15;
renderApp();
});
});
document.querySelectorAll('[data-ai-mood]').forEach(btn => {
btn.addEventListener('click', () => {
const mood = btn.dataset.aiMood;
state.aiVisibleLimit = 15;
if (mood === 'steady') {
state.aiStrategy = 'defensive';
state.aiRisk = 'conservative';
state.aiTypeFilter = 'etf';
showToast('已切換至「穩穩領息」防禦型 ETF 組合');
} else if (mood === 'growth') {
state.aiStrategy = 'balanced';
state.aiRisk = 'moderate';
state.aiTypeFilter = 'all';
showToast('已切換至「長線複利」平衡成長組合');
} else if (mood === 'dip') {
state.aiStrategy = 'value';
state.aiRisk = 'aggressive';
state.aiTypeFilter = 'stock';
showToast('已切換至「趁低撿便宜」高估值潛力個股');
}
renderApp();
});
});
document.querySelectorAll('[data-ai-type]').forEach(btn => {
btn.addEventListener('click', () => {
state.aiTypeFilter = btn.dataset.aiType;
state.aiVisibleLimit = 15;
renderApp();
});
});
function addTickerToWatchlist(sym, meta) {
const cleanSym = (sym || '').trim().toUpperCase();
if (!cleanSym) return;
const existed = state.marketStocks.find(m => m.symbol === cleanSym);
if (existed) {
if (!Array.isArray(state.aiStarredSymbols)) state.aiStarredSymbols = ['VOO', 'SCHG'];
if (!state.aiStarredSymbols.includes(cleanSym)) {
state.aiStarredSymbols.unshift(cleanSym);
saveStateToStorage();
showToast(`★ 已將 ${cleanSym} 加入關注並置頂`);
} else {
showToast(`${cleanSym} 已在關注追蹤清單中`);
}
state.aiSearchQuery = '';
state.aiVisibleLimit = 15;
renderApp();
return;
}
const preset = meta || POPULAR_TICKER_CATALOG.find(item => item.symbol === cleanSym);
const kind = preset ? preset.kind : (/ETF|VOO|QQQ|SCH|SPY|VTI|SGOV|TLT|BND|JEP/i.test(cleanSym) ? 'etf' : 'stock');
const name = preset ? preset.name : `${cleanSym}（自訂追蹤）`;
const sector = preset ? preset.sector : '自選觀察';
state.marketStocks.unshift({
symbol: cleanSym, kind, name, sector, currency: cleanSym.endsWith('.HK') ? 'HKD' : 'USD', isCustom: true,
price: 100, changePct: 0, pe: 20, divYield: 0,
low52: 80, high52: 120, marketCap: '-',
scores: { value: 75, growth: 80, defensive: 75 },
fitFor: sector, reason: '已加入自訂追蹤，已透過雲端免 Key 同步最新美股／港股報價。'
});
if (!Array.isArray(state.aiStarredSymbols)) state.aiStarredSymbols = ['VOO', 'SCHG'];
if (!state.aiStarredSymbols.includes(cleanSym)) state.aiStarredSymbols.unshift(cleanSym);
state.aiSearchQuery = '';
state.aiVisibleLimit = 15;
saveStateToStorage();
showToast(`已將 ${cleanSym} 加入追蹤清單並置頂`);
if (window.fetchLiveStocks) {
window.fetchLiveStocks(true, [cleanSym]);
} else {
renderApp();
}
}
const customTickerInp = document.getElementById('customTickerInput');
const tickerSuggestBox = document.getElementById('tickerSuggestBox');
const aiCardsWrapEl = document.getElementById('aiStockCardsWrap');
const aiCountBadgeEl = document.getElementById('aiStockCountBadge');
let tickerSearchTimer = null;
function refreshAiStockCardsInPlace() {
if (!aiCardsWrapEl) return;
const baseNow = state.baseCurrency || 'MOP';
const { ranked, starredSet, rawQ } = getFilteredRankedAiStocks();
if (aiCountBadgeEl) aiCountBadgeEl.textContent = `${ranked.length} 檔標的`;
aiCardsWrapEl.innerHTML = buildAiStockCardsHtml(ranked, starredSet, rawQ, baseNow);
}
function renderTickerSuggestions(items) {
if (!tickerSuggestBox) return;
if (!items || !items.length) {
tickerSuggestBox.classList.add('hidden');
tickerSuggestBox.innerHTML = '';
return;
}
tickerSuggestBox.innerHTML = items.slice(0, 6).map(it => `
<button type="button" data-pick-ticker="${it.symbol}" data-pick-name="${(it.name || '').replace(/"/g, '&quot;')}" data-pick-kind="${it.kind || 'stock'}" class="w-full px-3 py-2 text-left hover:bg-pink-50 flex items-center justify-between gap-2 transition">
<div class="min-w-0">
<div class="text-xs font-bold text-slate-900">${it.symbol} <span class="font-normal text-slate-500">· ${it.name}</span></div>
<div class="text-[10px] text-slate-400">${it.sector || '美股 / ETF'}</div>
</div>
<span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${it.kind === 'etf' ? 'bg-pink-50 text-pink-600' : 'bg-indigo-50 text-indigo-600'}">${it.kind === 'etf' ? 'ETF' : '個股'}</span>
</button>
`).join('');
tickerSuggestBox.classList.remove('hidden');
tickerSuggestBox.querySelectorAll('[data-pick-ticker]').forEach(btn => {
btn.addEventListener('click', () => {
const sym = btn.dataset.pickTicker;
const name = btn.dataset.pickName;
const kind = btn.dataset.pickKind;
tickerSuggestBox.classList.add('hidden');
if (customTickerInp) customTickerInp.value = sym;
addTickerToWatchlist(sym, { symbol: sym, name, kind, sector: kind === 'etf' ? '美股 ETF' : '精選個股' });
});
});
}
if (customTickerInp) {
customTickerInp.addEventListener('input', () => {
const q = customTickerInp.value.trim();
state.aiSearchQuery = customTickerInp.value;
state.aiVisibleLimit = 15;
refreshAiStockCardsInPlace();
if (!q) {
renderTickerSuggestions([]);
return;
}
const qLow = q.toLowerCase();
const existingSyms = new Set((state.marketStocks || []).map(x => x.symbol));
const fKey = getFinnhubKey();
if (fKey && q.length >= 2) {
clearTimeout(tickerSearchTimer);
tickerSearchTimer = setTimeout(async () => {
try {
const res = await fetchWithTimeout(`https://finnhub.io/api/v1/search?q=${encodeURIComponent(q)}&token=${encodeURIComponent(fKey)}`);
if (!res.ok) return;
const data = await res.json();
const remote = (data.result || []).filter(r => r.symbol && !r.symbol.includes('.') && !existingSyms.has(r.symbol)).slice(0, 5).map(r => ({
symbol: r.symbol,
name: r.description || r.symbol,
kind: (r.type || '').toUpperCase().includes('ETP') ? 'etf' : 'stock',
sector: r.type || 'Finnhub 自訂新增'
}));
if (customTickerInp.value.trim().toLowerCase() === qLow) {
renderTickerSuggestions(remote);
}
} catch (err) {}
}, 320);
} else {
renderTickerSuggestions([]);
}
});
customTickerInp.addEventListener('keydown', e => {
if (e.key === 'Enter') {
e.preventDefault();
const sym = customTickerInp.value.trim().toUpperCase();
if (sym && !state.marketStocks.some(m => m.symbol === sym) && /^[A-Z0-9.\-]{1,12}$/.test(sym)) {
if (tickerSuggestBox) tickerSuggestBox.classList.add('hidden');
addTickerToWatchlist(sym);
}
}
});
}
const addCustomBtn = document.getElementById('addCustomTickerBtn');
if (addCustomBtn) {
addCustomBtn.addEventListener('click', () => {
const rawVal = (customTickerInp ? customTickerInp.value : '').trim();
if (!rawVal) {
showToast('請輸入想追蹤的代碼（如 NVDA、0700.HK 或 O）');
return;
}
const sym = rawVal.toUpperCase();
if (tickerSuggestBox) tickerSuggestBox.classList.add('hidden');
addTickerToWatchlist(sym);
});
}
if (aiCardsWrapEl) {
aiCardsWrapEl.addEventListener('click', (e) => {
const loadMoreBtn = e.target.closest('#aiLoadMoreBtn');
if (loadMoreBtn) {
const curLim = Math.max(15, Number(state.aiVisibleLimit) || 15);
const { ranked } = getFilteredRankedAiStocks();
const remAfter = ranked.length - (curLim + 20);
state.aiVisibleLimit = remAfter <= 10 ? ranked.length : (curLim + 20);
refreshAiStockCardsInPlace();
return;
}
const clearBtn = e.target.closest('#aiClearSearchBtn');
if (clearBtn) {
state.aiSearchQuery = '';
state.aiVisibleLimit = 15;
if (customTickerInp) customTickerInp.value = '';
renderTickerSuggestions([]);
refreshAiStockCardsInPlace();
return;
}
const quickAddUnknown = e.target.closest('#aiQuickAddUnknownBtn');
if (quickAddUnknown) {
const sym = quickAddUnknown.dataset.quickAddSym;
if (sym) addTickerToWatchlist(sym);
return;
}
const resetTypeBtn = e.target.closest('[data-ai-type]');
if (resetTypeBtn) {
state.aiTypeFilter = resetTypeBtn.dataset.aiType;
state.aiVisibleLimit = 15;
renderApp();
return;
}
const starBtn = e.target.closest('[data-star-stock]');
if (starBtn) {
const sym = starBtn.dataset.starStock;
if (!Array.isArray(state.aiStarredSymbols)) state.aiStarredSymbols = ['VOO', 'SCHG'];
if (state.aiStarredSymbols.includes(sym)) {
state.aiStarredSymbols = state.aiStarredSymbols.filter(s => s !== sym);
showToast(`已將 ${sym} 移出關注清單`);
} else {
state.aiStarredSymbols.unshift(sym);
showToast(`★ 已關注 ${sym} 並置頂`);
}
saveStateToStorage();
renderApp();
return;
}
const remBtn = e.target.closest('[data-remove-stock]');
if (remBtn) {
const sym = remBtn.dataset.removeStock;
state.marketStocks = state.marketStocks.filter(s => s.symbol !== sym);
if (Array.isArray(state.aiStarredSymbols)) {
state.aiStarredSymbols = state.aiStarredSymbols.filter(s => s !== sym);
}
showToast(`已移除自選標的 ${sym}`);
saveStateToStorage();
renderApp();
return;
}
const buyBtn = e.target.closest('[data-simulate-buy]');
if (buyBtn) {
const sym = buyBtn.dataset.simulateBuy;
const st = state.marketStocks.find(item => item.symbol === sym);
if (!st) return;
document.getElementById('holdSymbol').value = st.symbol;
document.getElementById('holdName').value = st.name;
document.getElementById('holdClass').value = st.currency === 'HKD' ? '港股' : (st.kind === 'etf' ? '美股 ETF' : '美股個股');
document.getElementById('holdCurrency').value = st.currency;
document.getElementById('holdValue').value = st.currency === 'HKD' ? 10000 : 1000;
document.getElementById('holdCost').value = st.currency === 'HKD' ? 10000 : 1000;
document.getElementById('addHoldingModal').classList.remove('hidden');
return;
}
});
}
document.querySelectorAll('.currency-btn').forEach(btn => {
btn.addEventListener('click', () => {
state.baseCurrency = btn.dataset.currency;
showToast(`已將預設幣別切換為 ${state.baseCurrency}`);
renderApp();
});
});
const quickRefreshRatesPill = document.getElementById('quickRefreshRatesPill');
if (quickRefreshRatesPill) {
quickRefreshRatesPill.addEventListener('click', (e) => {
e.preventDefault();
e.stopPropagation();
window.fetchLiveRates && window.fetchLiveRates(true);
});
}
const profileSyncStatusBtn = document.getElementById('profileSyncStatusBtn');
if (profileSyncStatusBtn) {
profileSyncStatusBtn.addEventListener('click', () => window.openCloudModalFromTab && window.openCloudModalFromTab());
}
const quickRestoreDataBtn = document.getElementById('quickRestoreDataBtn');
if (quickRestoreDataBtn) {
quickRestoreDataBtn.addEventListener('click', () => window.openDataModalFromTab && window.openDataModalFromTab());
}
const openMerchantRulesBtn = document.getElementById('openMerchantRulesModalBtn');
if (openMerchantRulesBtn) {
openMerchantRulesBtn.addEventListener('click', () => window.openMerchantRulesModal && window.openMerchantRulesModal());
}
const hkdParityToggle = document.getElementById('hkdParityToggle');
if (hkdParityToggle) {
hkdParityToggle.addEventListener('change', e => {
state.hkdParityMode = e.target.checked;
showToast(state.hkdParityMode ? '已開啟港幣 1:1 等值換算' : '已切換回即時匯率換算');
renderApp();
});
}
const sTheme = document.getElementById('openThemeModalBtn');
if (sTheme) sTheme.addEventListener('click', () => window.openThemeModalFromTab && window.openThemeModalFromTab());
document.querySelectorAll('[data-appearance-mode]').forEach(btn => {
btn.addEventListener('click', () => {
const mode = btn.dataset.appearanceMode;
triggerHaptic(10);
if (mode === 'light' || mode === 'day') {
  setAppearanceMode('light', '☀️ 已切換淺色櫻花粉模式');
} else if (mode === 'dark' || mode === 'night') {
  setAppearanceMode('dark', '🌙 已切換深色櫻花夜空模式');
} else {
  setAppearanceMode('system', '📱 已設定跟隨系統外觀');
}
});
});
document.getElementById('heroThemeToggleBtn')?.addEventListener('click', () => {
triggerHaptic(10);
const nextDark = !(state.theme && state.theme.darkMode);
setAppearanceMode(nextDark ? 'dark' : 'light', nextDark ? '🌙 已切換深色櫻花夜空模式' : '☀️ 已切換淺色櫻花粉模式');
});
document.querySelectorAll('[data-night-start-delta]').forEach(btn => {
btn.addEventListener('click', () => {
state.theme = state.theme || {};
const cur = Number(state.theme.nightStartHour ?? 19);
const next = Math.min(23, Math.max(17, cur + Number(btn.dataset.nightStartDelta || 0)));
state.theme.nightStartHour = next;
if (state.theme.autoNightMode) state.theme.darkMode = computeShouldBeNight(next, state.theme.nightEndHour ?? 7);
renderApp();
});
});
document.querySelectorAll('[data-night-end-delta]').forEach(btn => {
btn.addEventListener('click', () => {
state.theme = state.theme || {};
const cur = Number(state.theme.nightEndHour ?? 7);
const next = Math.min(10, Math.max(5, cur + Number(btn.dataset.nightEndDelta || 0)));
state.theme.nightEndHour = next;
if (state.theme.autoNightMode) state.theme.darkMode = computeShouldBeNight(state.theme.nightStartHour ?? 19, next);
renderApp();
});
});
const sSec = document.getElementById('openSecurityModalBtn');
if (sSec) sSec.addEventListener('click', () => window.openSecurityModalFromTab && window.openSecurityModalFromTab());
const sInstPwa = document.getElementById('installAndroidPwaBtn');
if (sInstPwa) sInstPwa.addEventListener('click', () => window.triggerAndroidPwaInstall && window.triggerAndroidPwaInstall());
const sForceUpd = document.getElementById('forceUpdateVersionBtn');
if (sForceUpd) sForceUpd.addEventListener('click', () => window.forceReloadLatestVersion && window.forceReloadLatestVersion());
const runGemBtn = document.getElementById('runGeminiAnalysisBtn');
if (runGemBtn) {
runGemBtn.addEventListener('click', () => {
window.runGeminiStockAnalysis && window.runGeminiStockAnalysis();
});
}
const openGemFromAiBtn = document.getElementById('openGeminiModalFromAiBtn');
if (openGemFromAiBtn) {
openGemFromAiBtn.addEventListener('click', () => {
window.openGeminiModal && window.openGeminiModal();
});
}
const pkSummary = document.getElementById('pkDetailsSummary');
if (pkSummary) {
pkSummary.addEventListener('click', () => {
state.pkOpen = !state.pkOpen;
});
}
const vixJumpBtn = document.getElementById('vixJumpAiBtn');
if (vixJumpBtn) vixJumpBtn.addEventListener('click', () => { state.portfolioSubTab = 'ai'; renderApp(); });
const syncHoldBtn = document.getElementById('syncHoldingsQuoteBtn');
if (syncHoldBtn) {
syncHoldBtn.addEventListener('click', () => {
window.fetchLiveStocks && window.fetchLiveStocks(true);
});
}
const pkL = document.getElementById('pkLeftSelect');
if (pkL) pkL.addEventListener('change', e => { state.pkLeft = e.target.value; renderApp(); });
const pkR = document.getElementById('pkRightSelect');
if (pkR) pkR.addEventListener('change', e => { state.pkRight = e.target.value; renderApp(); });
const openAddHoldingBtn = document.getElementById('openAddHoldingBtn');
if (openAddHoldingBtn) {
openAddHoldingBtn.addEventListener('click', () => {
window.openHoldingModal && window.openHoldingModal(null);
});
}
document.querySelectorAll('[data-edit-holding]').forEach(btn => {
btn.addEventListener('click', () => {
window.openHoldingModal && window.openHoldingModal(btn.dataset.editHolding);
});
});
document.querySelectorAll('[data-delete-holding]').forEach(btn => {
btn.addEventListener('click', () => {
const id = btn.dataset.deleteHolding;
const idx = state.holdings.findIndex(h => h.id === id);
if (idx === -1) return;
const removed = state.holdings[idx];
state.holdings.splice(idx, 1);
saveStateToStorage();
renderApp();
showToast(`已移除持倉 ${removed.symbol}`, () => {
state.holdings.splice(idx, 0, removed);
saveStateToStorage();
renderApp();
showToast(`✨ 已復原持倉 ${removed.symbol}`);
});
});
});
const rStocksBtn = document.getElementById('refreshStocksBtn');
if (rStocksBtn) {
rStocksBtn.addEventListener('click', () => {
window.fetchLiveStocks && window.fetchLiveStocks(true);
});
}
const sCloud = document.getElementById('openCloudModalBtn');
if (sCloud) sCloud.addEventListener('click', () => window.openCloudModalFromTab && window.openCloudModalFromTab());
document.getElementById('ledgerPrevMonthBtn')?.addEventListener('click', () => { state.ledgerAllMonths = false; shiftSelectedMonth(-1); });
document.getElementById('calPrevMonthBtn')?.addEventListener('click', () => { state.ledgerAllMonths = false; shiftSelectedMonth(-1); });
document.getElementById('calNextMonthBtn')?.addEventListener('click', () => { state.ledgerAllMonths = false; shiftSelectedMonth(1); });
document.getElementById('calTodayBtn')?.addEventListener('click', () => {
const nowIso = getLocalIsoDate();
state.selectedMonth = nowIso.slice(0, 7);
state.calendarSelectedDate = nowIso;
state.ledgerAllMonths = false;
renderApp();
});
['calOpenPayrollRulesBtn', 'openPayrollRulesFromSettingsBtn', 'budgetOpenPayrollRulesBtn'].forEach(btnId => {
document.getElementById(btnId)?.addEventListener('click', () => {
if (window.openPayrollRulesModal) window.openPayrollRulesModal();
});
});
document.getElementById('calJumpPaydaySummaryBtn')?.addEventListener('click', (e) => {
const pd = e.currentTarget.dataset.calJumpPayday;
if (pd) {
state.calendarSelectedDate = pd;
renderApp();
}
});
document.querySelectorAll('[data-post-rule-salary]').forEach(btn => {
btn.addEventListener('click', (e) => {
const ym = btn.dataset.postRuleSalary;
if (!ym) return;
const postKey = `salary_${ym}`;
if (isRuleAlreadyPosted(postKey)) {
showToast('本月薪資已入帳，不重複寫入');
return;
}
const pr = getMacauMonthlyPayroll(ym);
const acc = getPreferredMopAccount();
const txId = 'tx_sal_' + Date.now();
const txObj = {
id: txId,
type: 'income',
amount: pr.netSalary,
currency: 'MOP',
category: '薪資收入',
note: `${ym} 澳門實領月薪（底薪 ${pr.baseSalary.toLocaleString()}${pr.triplePayExtra > 0 ? ` + 3工 ${pr.triplePayExtra.toLocaleString()}` : ''} − 扣款 ${pr.totalDeduction.toLocaleString()}）`,
date: pr.payday,
accountId: acc ? acc.id : null,
methodLabel: acc ? acc.name : '澳門出糧戶口',
rulePostKey: postKey,
lockedRates: { ...(state.rates || {}) }
};
state.transactions.unshift(txObj);
const prevBal = acc ? acc.balance : null;
if (acc) {
const delta = convertCurrency(pr.netSalary, 'MOP', acc.currency);
acc.balance = Number((acc.balance + delta).toFixed(2));
}
const cfg = getMacauPayrollCfg();
cfg.postedLog = { ...(cfg.postedLog || {}), [postKey]: txId };
triggerHaptic(15);
if (typeof launchSparkleBurst === 'function') launchSparkleBurst(e.clientX, e.clientY);
saveStateToStorage();
renderApp();
showToast(`💰 已一鍵入帳 ${ym} 實領月薪 ${formatMoney(pr.netSalary, 'MOP')}`, () => {
state.transactions = state.transactions.filter(t => t.id !== txId);
if (acc && prevBal !== null) acc.balance = prevBal;
if (cfg.postedLog) delete cfg.postedLog[postKey];
saveStateToStorage();
renderApp();
showToast('已復原該筆月薪入帳');
});
});
});
document.querySelectorAll('[data-post-rule-expenses]').forEach(btn => {
btn.addEventListener('click', () => {
const ym = btn.dataset.postRuleExpenses;
if (!ym) return;
if (window.openFixedExpConfirmModal) window.openFixedExpConfirmModal(ym);
});
});
document.querySelectorAll('[data-open-extra-confirm]').forEach(btn => {
btn.addEventListener('click', () => {
if (window.openExtraIncomeConfirmModal) {
window.openExtraIncomeConfirmModal({
postKey: btn.dataset.openExtraConfirm || '',
title: btn.dataset.extraTitle || '額外收入',
icon: btn.dataset.extraIcon || '🎁',
date: btn.dataset.extraDate || getLocalIsoDate(),
category: btn.dataset.extraCat || '其他收入',
amount: Number(btn.dataset.extraAmt) || 0
});
}
});
});
document.querySelectorAll('[data-dismiss-rule-prompt]').forEach(btn => {
btn.addEventListener('click', () => {
const postKey = btn.dataset.dismissRulePrompt || '';
if (!postKey) return;
const cfg = getMacauPayrollCfg();
cfg.dismissedLog = { ...(cfg.dismissedLog || {}), [postKey]: true };
triggerHaptic(8);
saveStateToStorage();
renderApp();
showToast('已略過此提醒，不再顯示', () => {
if (cfg.dismissedLog) delete cfg.dismissedLog[postKey];
saveStateToStorage();
renderApp();
showToast('✨ 已恢復顯示該提醒');
});
});
});
// Module 2: Retire 48 SCHG -> QQQI Blueprint Interactive Listeners
window.selectRetire48Node = (idx, redrawChart = false) => {
const pts = window.__lastRetire48Points || computeRetire48Blueprint().points;
const safeIdx = Math.max(0, Math.min(pts.length - 1, Number(idx) || 0));
state.retire48SelectedIdx = safeIdx;
const pt = pts[safeIdx];
const detailEl = document.getElementById('retire48NodeDetail');
if (pt && detailEl) {
const isDarkD = !!(state.theme && state.theme.darkMode);
const isReal = !!getRetire48Cfg().realPurchasingPower;
detailEl.innerHTML = `
<div class="min-w-0">
  <div class="text-[11px] font-extrabold ${isDarkD ? 'text-pink-200' : 'text-pink-700'}">✨ ${pt.ageText} ${isReal ? '今日購買力切片' : '預估切片'}</div>
  <div class="text-[10px] tabular-nums mt-0.5 ${isDarkD ? 'text-purple-200/75' : 'text-slate-500'}">
    累計本金 ${formatMoney(pt.principal, 'MOP')} · 央積金 ${formatMoney(pt.cpfBalance, 'MOP')}
  </div>
</div>
<div class="text-right shrink-0">
  <div class="text-xs font-black tabular-nums ${isDarkD ? 'text-white' : 'text-[#2d1b2e]'}">資產 ${formatMoney(pt.totalAssets, 'MOP')}</div>
  <div class="text-[10.5px] font-extrabold tabular-nums ${isDarkD ? 'text-emerald-300' : 'text-emerald-600'}">預估月領息 ${formatMoney(pt.monthlyIncome, 'MOP')}/月</div>
</div>`;
}
document.querySelectorAll('[data-r48-node-idx]').forEach(b => {
const isDarkD = !!(state.theme && state.theme.darkMode);
const active = Number(b.dataset.r48NodeIdx) === safeIdx;
b.className = `tap-scale shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold tabular-nums transition ${active ? 'bm-primary-pill text-white shadow-xs' : (isDarkD ? 'bg-white/10 text-purple-200 hover:bg-white/15' : 'bg-pink-50 text-slate-600 border border-pink-100 hover:bg-pink-100/70')}`;
});
if (redrawChart && retire48ChartInstance) {
  retire48ChartInstance.__activeIdx = safeIdx;
  retire48ChartInstance.draw();
}
};
document.querySelectorAll('[data-r48-real-power]').forEach(btn => {
btn.addEventListener('click', () => {
const bpCfg = getRetire48Cfg();
bpCfg.realPurchasingPower = btn.dataset.r48RealPower === '1';
saveStateToStorage();
triggerHaptic(8);
renderApp();
});
});
document.getElementById('toggleRetire48CfgBtn')?.addEventListener('click', () => {
state.retire48SettingsOpen = !state.retire48SettingsOpen;
triggerHaptic(8);
renderApp();
});
document.querySelectorAll('[data-r48-mode]').forEach(btn => {
btn.addEventListener('click', () => {
const bpCfg = getRetire48Cfg();
const nextMode = btn.dataset.r48Mode === 'allin' ? 'allin' : 'disciplined';
bpCfg.mode = nextMode;
bpCfg.flexBufferMop = nextMode === 'allin' ? 0 : 784;
bpCfg.extraInvestRatio = nextMode === 'allin' ? 1.0 : 0.8;
saveStateToStorage();
triggerHaptic(10);
renderApp();
});
});
document.querySelectorAll('[data-r48-end]').forEach(btn => {
btn.addEventListener('click', () => {
const bpCfg = getRetire48Cfg();
const val = btn.dataset.r48End;
if (val && /^\d{4}-\d{2}$/.test(val)) {
bpCfg.endYm = val;
state.retire48SelectedIdx = null;
saveStateToStorage();
triggerHaptic(10);
renderApp();
}
});
});
document.getElementById('r48StartYmInput')?.addEventListener('change', (e) => {
const val = String(e.target.value || '').trim();
if (!/^\d{4}-\d{2}$/.test(val)) return;
const bpCfg = getRetire48Cfg();
bpCfg.startYm = val;
if (bpCfg.endYm < val) bpCfg.endYm = val;
state.retire48SelectedIdx = null;
saveStateToStorage();
renderApp();
});
document.getElementById('r48EndYmInput')?.addEventListener('change', (e) => {
const val = String(e.target.value || '').trim();
if (!/^\d{4}-\d{2}$/.test(val)) return;
const bpCfg = getRetire48Cfg();
bpCfg.endYm = val < bpCfg.startYm ? bpCfg.startYm : val;
state.retire48SelectedIdx = null;
saveStateToStorage();
renderApp();
});
document.querySelectorAll('[data-r48-cagr]').forEach(btn => {
btn.addEventListener('click', () => {
const bpCfg = getRetire48Cfg();
bpCfg.schgCagr = Math.min(18, Math.max(0, Number(btn.dataset.r48Cagr) || 10));
saveStateToStorage();
triggerHaptic(8);
renderApp();
});
});
document.getElementById('r48CagrSlider')?.addEventListener('input', (e) => {
const lbl = document.getElementById('r48CagrLabel');
if (lbl) lbl.textContent = `${e.target.value}%`;
});
document.getElementById('r48CagrSlider')?.addEventListener('change', (e) => {
const bpCfg = getRetire48Cfg();
bpCfg.schgCagr = Math.min(18, Math.max(0, Number(e.target.value) || 0));
saveStateToStorage();
renderApp();
});
document.querySelectorAll('[data-r48-qqqi]').forEach(btn => {
btn.addEventListener('click', () => {
const bpCfg = getRetire48Cfg();
bpCfg.qqqiWeightPct = Math.min(100, Math.max(0, Number(btn.dataset.r48Qqqi) || 60));
saveStateToStorage();
triggerHaptic(8);
renderApp();
});
});
document.getElementById('r48QqqiSlider')?.addEventListener('input', (e) => {
const v = Math.min(100, Math.max(0, Number(e.target.value) || 0));
const lblQ = document.getElementById('r48QqqiLabel');
const lblS = document.getElementById('r48SchgRemainLabel');
if (lblQ) lblQ.textContent = `${v}%`;
if (lblS) lblS.textContent = `${100 - v}%`;
});
document.getElementById('r48QqqiSlider')?.addEventListener('change', (e) => {
const bpCfg = getRetire48Cfg();
bpCfg.qqqiWeightPct = Math.min(100, Math.max(0, Number(e.target.value) || 0));
saveStateToStorage();
renderApp();
});
document.getElementById('r48GrossYieldInput')?.addEventListener('change', (e) => {
const bpCfg = getRetire48Cfg();
const v = Math.min(30, Math.max(1, Number(e.target.value) || 14));
bpCfg.qqqiGrossYieldPct = v;
saveStateToStorage();
renderApp();
});
document.getElementById('r48Tax30Toggle')?.addEventListener('change', (e) => {
const bpCfg = getRetire48Cfg();
bpCfg.usWithholding30 = !!e.target.checked;
saveStateToStorage();
triggerHaptic(8);
renderApp();
});
document.getElementById('r48SchgSell4Toggle')?.addEventListener('change', (e) => {
const bpCfg = getRetire48Cfg();
bpCfg.schgSell4Pct = !!e.target.checked;
saveStateToStorage();
triggerHaptic(8);
renderApp();
});
document.querySelectorAll('[data-r48-node-idx]').forEach(btn => {
btn.addEventListener('click', () => {
window.selectRetire48Node && window.selectRetire48Node(Number(btn.dataset.r48NodeIdx), true);
});
});
document.querySelectorAll('[data-cal-date]').forEach(btn => {
btn.addEventListener('click', () => {
state.calendarSelectedDate = btn.dataset.calDate;
renderApp();
});
});
document.getElementById('calAddForDayBtn')?.addEventListener('click', (e) => {
const targetDate = e.currentTarget.dataset.calAddDate || getLocalIsoDate();
if (window.openQuickAddModal) window.openQuickAddModal();
setTimeout(() => {
const dateEl = document.getElementById('txDate');
if (dateEl) dateEl.value = targetDate;
}, 30);
});
document.getElementById('openEditPresetsBtn')?.addEventListener('click', () => {
const rowsEl = document.getElementById('editPresetsRows');
const cur = getQuickPresets();
const cats = getExpenseCategoryObjs().map(c => c.name);
if (rowsEl) {
rowsEl.innerHTML = cur.map((p, idx) => `
<div class="grid grid-cols-12 gap-1.5 items-center bg-[#fff9fb] p-2 rounded-2xl border border-pink-100">
<input type="text" data-preset-idx="${idx}" data-preset-field="emoji" value="${p.emoji}" maxlength="4" class="col-span-2 px-1.5 py-1.5 rounded-xl border border-slate-200 bg-white text-center text-sm" />
<input type="text" data-preset-idx="${idx}" data-preset-field="label" value="${p.label}" maxlength="8" placeholder="名稱" class="col-span-4 px-2 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold" />
<input type="number" data-preset-idx="${idx}" data-preset-field="amt" value="${p.amt}" min="1" step="1" placeholder="MOP" class="col-span-3 px-2 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold tabular-nums" />
<select data-preset-idx="${idx}" data-preset-field="cat" class="col-span-3 px-1 py-1.5 rounded-xl border border-slate-200 bg-white text-[10px] font-semibold">
${cats.map(c => `<option value="${c}" ${c === p.cat ? 'selected' : ''}>${c}</option>`).join('')}
</select>
</div>
`).join('');
}
document.getElementById('editPresetsModal')?.classList.remove('hidden');
});
document.getElementById('heroPrivacyBtn')?.addEventListener('click', () => {
state.theme = state.theme || {};
const nextPriv = !((state.theme && state.theme.hideAmounts) || state.privacyMode);
state.privacyMode = nextPriv;
state.theme.hideAmounts = nextPriv;
showToast(nextPriv ? '🙈 已開啟隱私模式，隱藏所有金額' : '👁️ 已恢復顯示金額');
saveStateToStorage();
renderApp();
});
document.querySelectorAll('[data-quick-preset-amt]').forEach(btn => {
btn.addEventListener('click', (e) => {
const amt = parseFloat(btn.dataset.quickPresetAmt) || 0;
const cat = btn.dataset.quickPresetCat || '餐飲美食';
const note = btn.dataset.quickPresetNote || cat;
if (amt <= 0) return;
const defAcc = (state.accounts || []).find(a => a.currency === 'MOP') || (state.accounts || [])[0] || null;
const txId = 'tx_' + Date.now();
const newTx = {
id: txId,
type: 'expense',
amount: amt,
currency: 'MOP',
category: cat,
note,
date: getLocalIsoDate(),
accountId: defAcc ? defAcc.id : null,
methodLabel: defAcc ? defAcc.name : '澳門日常',
lockedRates: { ...(state.rates || {}) }
};
state.transactions.unshift(newTx);
let prevBal = null;
if (defAcc) {
prevBal = defAcc.balance;
const deduct = convertCurrency(amt, 'MOP', defAcc.currency);
defAcc.balance = Number((defAcc.balance - deduct).toFixed(2));
}
if (typeof launchSparkleBurst === 'function') launchSparkleBurst(e.clientX, e.clientY);
saveStateToStorage();
renderApp();
showToast(`✨ 已一鍵快記「${note}」MOP$ ${amt}`, () => {
state.transactions = state.transactions.filter(t => t.id !== txId);
if (defAcc && prevBal !== null) defAcc.balance = prevBal;
saveStateToStorage();
renderApp();
showToast('已復原該筆快記');
});
});
});
document.querySelectorAll('[data-ledger-cat]').forEach(btn => {
btn.addEventListener('click', () => {
state.ledgerFilterCategory = btn.dataset.ledgerCat || '';
renderApp();
});
});
const openMacauCpfFn = () => {
const cpf = getMacauCpfData();
const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
setV('cpfGovInput', cpf.govSub);
setV('cpfContribInput', cpf.contribSub);
setV('cpfPreservedInput', cpf.preservedSub);
setV('cpfAgeInput', cpf.currentAge);
setV('cpfMonthlyInput', cpf.monthlyContrib);
document.getElementById('macauCpfModal')?.classList.remove('hidden');
};
document.getElementById('openMacauCpfModalBtn')?.addEventListener('click', openMacauCpfFn);
document.querySelectorAll('[data-open-macau-cpf]').forEach(btn => {
btn.addEventListener('click', openMacauCpfFn);
});
document.getElementById('cpfAdd7000Btn')?.addEventListener('click', () => {
const cur = getMacauCpfData();
state.macauCpf = { ...cur, govSub: cur.govSub + 7000 };
saveStateToStorage();
renderApp();
showToast('🇲🇴 已入帳 2026 央積金預算盈餘特別分配 MOP$ 7,000', () => {
state.macauCpf = cur;
saveStateToStorage();
renderApp();
showToast('已復原央積金入帳');
});
});
document.getElementById('cpfAdd10000Btn')?.addEventListener('click', () => {
const cur = getMacauCpfData();
state.macauCpf = { ...cur, govSub: cur.govSub + 10000 };
saveStateToStorage();
renderApp();
showToast('🎉 已入帳央積金一次性鼓勵性基本款項 MOP$ 10,000', () => {
state.macauCpf = cur;
saveStateToStorage();
renderApp();
showToast('已復原央積金入帳');
});
});
document.getElementById('cpfIncludeNwToggle')?.addEventListener('change', (e) => {
const cur = getMacauCpfData();
state.macauCpf = { ...cur, includeInNetWorth: !!e.target.checked };
saveStateToStorage();
renderApp();
showToast(state.macauCpf.includeInNetWorth ? '已將央積金計入總淨資產（不影響日常現金）' : '已改為獨立顯示央積金');
});
document.querySelectorAll('[data-quick-goal-title]').forEach(btn => {
btn.addEventListener('click', () => {
const title = btn.dataset.quickGoalTitle;
const target = Number(btn.dataset.quickGoalTarget) || 15000;
state.goals.unshift({
id: 'g_' + Date.now(),
title,
target,
current: 0,
currency: 'MOP'
});
showToast(`✨ 已建立目標「${title}」`);
saveStateToStorage();
renderApp();
});
});
document.getElementById('settingsPrivacyToggle')?.addEventListener('change', (e) => {
state.theme = state.theme || {};
const nextPriv = !!e.target.checked;
state.privacyMode = nextPriv;
state.theme.hideAmounts = nextPriv;
showToast(nextPriv ? '🙈 已開啟隱私模式，隱藏所有金額' : '👁️ 已恢復顯示金額');
saveStateToStorage();
renderApp();
});
document.getElementById('cloudDriveBackupBtn')?.addEventListener('click', async () => {
const btn = document.getElementById('cloudDriveBackupBtn');
if (btn && btn.disabled) return;
const origHtml = btn ? btn.innerHTML : '';
if (btn) {
btn.disabled = true;
btn.innerHTML = '<span>⏳</span><span>正在備份至 Google Drive...</span>';
}
try {
const rawProxy = typeof getProxyUrl === 'function' ? String(getProxyUrl() || '').trim() : '';
const workerUrl = typeof getCloudMarketWorkerUrl === 'function'
  ? getCloudMarketWorkerUrl()
  : ((rawProxy && /^https?:\/\//i.test(rawProxy)) ? rawProxy : (typeof DEFAULT_PULL_PENDING_URL !== 'undefined' ? DEFAULT_PULL_PENDING_URL : 'https://buckme-ai.honglekjp96.workers.dev/'));
const resp = await fetch(workerUrl, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({
action: 'backup_snapshot',
secret: 'buckme2026',
payload: pickPersistable(state)
})
});
const data = await resp.json().catch(() => ({}));
if (!resp.ok || data.ok === false) {
throw new Error(data.error || `HTTP ${resp.status}`);
}
const fName = data.fileName || data.filename || data.name || `Buckme_Backup_${getLocalIsoDate()}.json`;
state.lastBackupAt = Date.now();
state.lastBackupFileName = fName;
saveStateToStorage();
triggerHaptic(15);
renderApp();
showToast(`☁️ 已備份至 Google Drive：${fName}`);
} catch (err) {
showToast(`Google Drive 備份失敗：${err && err.message ? err.message : '網路異常'}`);
} finally {
if (btn) {
btn.disabled = false;
btn.innerHTML = origHtml;
}
}
});
document.getElementById('quickJsonBackupBtn')?.addEventListener('click', () => {
try {
const fName = `Buckme_Backup_${getLocalIsoDate()}.json`;
const blob = new Blob([JSON.stringify(pickPersistable(state), null, 2)], { type: 'application/json' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = fName;
document.body.appendChild(a);
a.click();
a.remove();
setTimeout(() => URL.revokeObjectURL(url), 1000);
state.lastBackupAt = Date.now();
state.lastBackupFileName = fName;
saveStateToStorage();
triggerHaptic(15);
renderApp();
showToast(`🛡️ 已下載本機備份檔：${fName}`);
} catch (err) {
showToast('備份失敗，請到「匯入還原」手動匯出');
}
});
document.getElementById('holdingsSortBtn')?.addEventListener('click', () => {
state.holdingsSort = (state.holdingsSort || 'value') === 'value' ? 'return' : 'value';
renderApp();
});
document.getElementById('ledgerSortBtn')?.addEventListener('click', () => {
state.ledgerSort = state.ledgerSort === 'amount' ? 'date' : 'amount';
renderApp();
});
document.getElementById('ledgerNextMonthBtn')?.addEventListener('click', () => { state.ledgerAllMonths = false; shiftSelectedMonth(1); });
document.getElementById('ledgerAllMonthsBtn')?.addEventListener('click', () => { state.ledgerAllMonths = !state.ledgerAllMonths; renderApp(); });
document.getElementById('exportLedgerCsvBtn')?.addEventListener('click', () => {
const ym = getActiveMonthKey();
const rows = (state.transactions || []).filter(tx => state.ledgerAllMonths || (tx.date || '').startsWith(ym));
const header = ['日期','類型','分類','金額','幣別','帳戶','心情標籤','備註'];
const esc = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
const csvLines = [header.map(esc).join(',')].concat(rows.map(t => [t.date, t.type === 'income' ? '收入' : (t.type === 'transfer' ? '轉帳' : '支出'), t.category, t.amount, t.currency, t.methodLabel || '', t.moodTag || '', t.note || ''].map(esc).join(',')));
const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = `Buckme_${state.ledgerAllMonths ? 'All' : ym}.csv`;
a.click();
URL.revokeObjectURL(url);
showToast(`📊 已匯出 ${rows.length} 筆 Excel 對帳單 (CSV)`);
});
document.getElementById('settingsPosterBtn')?.addEventListener('click', () => window.openMonthlyPosterModal && window.openMonthlyPosterModal());
document.getElementById('copyShortcutUrlBtn')?.addEventListener('click', async () => {
const baseUrl = window.location.origin + window.location.pathname;
const sampleUrl = `${baseUrl}?action=quickadd&amount=48&note=Starbucks&currency=${state.baseCurrency || 'MOP'}&autosave=1`;
try {
await navigator.clipboard.writeText(sampleUrl);
showToast('🔗 已複製 iOS 捷徑自動入帳連結（含 autosave=1）！');
} catch (e) {
try {
const ta = document.createElement('textarea');
ta.value = sampleUrl;
document.body.appendChild(ta);
ta.select();
document.execCommand('copy');
ta.remove();
showToast('🔗 已複製 iOS 捷徑自動入帳連結（含 autosave=1）！');
} catch (err) {
showToast('捷徑參數：?action=quickadd&amount=金額&note=商戶&autosave=1');
}
}
});
document.querySelectorAll('[data-edit-goal]').forEach(btn => {
btn.addEventListener('click', () => {
window.openGoalModal && window.openGoalModal(btn.dataset.editGoal);
});
});
const openAddGoalBtn = document.getElementById('openAddGoalBtn');
if (openAddGoalBtn) {
openAddGoalBtn.addEventListener('click', () => {
window.openGoalModal && window.openGoalModal();
});
}
}
let quickAddType = 'expense';
function updateTxConvertedPreview() {
const el = document.getElementById('txConvertedPreview');
if (!el) return;
const amt = safeEvalAmount(document.getElementById('txAmount')?.value) || 0;
const curr = document.getElementById('txCurrency')?.value || state.baseCurrency;
if (amt > 0 && curr === 'HKD' && state.baseCurrency === 'MOP') {
const realMop = (amt / (state.rates?.HKD || 7.8344)) * (state.rates?.MOP || 8.0982);
const spread = Math.max(0, realMop - amt);
el.textContent = `≈ MOP$ ${realMop.toFixed(1)}（澳門 1:1 付港幣暗虧 MOP$ ${spread.toFixed(1)}）`;
} else if (amt > 0 && curr !== state.baseCurrency) {
el.textContent = '≈ ' + formatMoney(convertCurrency(amt, curr, state.baseCurrency), state.baseCurrency);
} else {
el.textContent = '';
}
}
function getExpenseCategoryObjs() {
return (state.customExpenseCats && state.customExpenseCats.length)
? state.customExpenseCats
: EXPENSE_CATEGORIES.map(n => ({ name: n, icon: '📌' }));
}
function getIncomeCategoryObjs() {
return (state.customIncomeCats && state.customIncomeCats.length)
? state.customIncomeCats
: INCOME_CATEGORIES.map(n => ({ name: n, icon: '💰' }));
}
function populateTxCategories() {
if (!window.__txMerchantMemoryBound) {
window.__txMerchantMemoryBound = true;
const noteEl = document.getElementById('txNote');
if (noteEl) {
noteEl.addEventListener('input', () => {
const q = noteEl.value.trim().toLowerCase();
const hintEl = document.getElementById('txNoteAutoCatHint');
if (q.length < 2) {
if (hintEl) hintEl.classList.add('hidden');
return;
}
const match = (state.transactions || []).find(tx => tx.type === quickAddType && (tx.note || '').trim().toLowerCase().includes(q));
if (match && match.category) {
const pill = document.querySelector(`#txCategoryPills [data-pick-cat="${match.category}"]`);
if (pill) pill.click();
if (hintEl) {
hintEl.textContent = `✨ 已自動記憶「${match.category}」分類`;
hintEl.classList.remove('hidden');
}
} else if (hintEl) {
hintEl.classList.add('hidden');
}
});
}
}
const sel = document.getElementById('txCategory');
const pillsWrap = document.getElementById('txCategoryPills');
const objs = quickAddType === 'expense' ? getExpenseCategoryObjs() : getIncomeCategoryObjs();
const list = objs.map(o => o.name);
const prevVal = sel.value;
sel.innerHTML = list.map(c => `<option value="${c}">${c}</option>`).join('');
if (list.includes(prevVal)) sel.value = prevVal;
if (pillsWrap) {
const cur = sel.value || list[0];
const isDkQa = !!(state.theme && state.theme.darkMode);
pillsWrap.innerHTML = objs.map(o => {
const active = o.name === cur;
return `<button type="button" data-pick-cat="${o.name}" class="tap-scale shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-[11px] font-bold transition ${active ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-xs' : (isDkQa ? 'bg-white/10 text-purple-100 border border-white/10 hover:bg-white/15' : 'bg-pink-50/80 text-slate-700 border border-pink-100/80 hover:bg-pink-100/70')}">${o.icon} ${o.name}</button>`;
}).join('');
pillsWrap.querySelectorAll('[data-pick-cat]').forEach(btn => {
btn.addEventListener('click', () => {
sel.value = btn.dataset.pickCat;
populateTxCategories();
});
});
}
updateTxConvertedPreview();
const methodSel = document.getElementById('txMethod');
if (methodSel) {
const prevMethod = methodSel.value;
const accOpts = state.accounts.map(a => `<option value="acc:${a.id}">${a.name} (${a.currency})</option>`).join('');
const ccOpts = quickAddType === 'expense'
? state.creditCards.map(c => `<option value="cc:${c.id}">Visa •••• ${c.last4} (${c.bank})</option>`).join('')
: '';
methodSel.innerHTML = accOpts + ccOpts;
if (prevMethod && Array.from(methodSel.options).some(o => o.value === prevMethod)) {
  methodSel.value = prevMethod;
}
syncQaMethodPillLabel();
}
}
function syncQaMethodPillLabel() {
  const methodSel = document.getElementById('txMethod');
  const txtEl = document.getElementById('qaMethodPillText');
  const icoEl = document.getElementById('qaMethodPillIcon');
  if (!methodSel || !txtEl) return;
  const val = methodSel.value || '';
  if (val.startsWith('cc:')) {
    const cc = (state.creditCards || []).find(c => c.id === val.slice(3));
    if (icoEl) icoEl.textContent = '💳';
    txtEl.textContent = cc ? `${cc.bank} •••• ${cc.last4}` : '信用卡';
  } else if (val.startsWith('acc:')) {
    const acc = (state.accounts || []).find(a => a.id === val.slice(4));
    if (icoEl) icoEl.textContent = /mpay|支付寶|alipay|wechat|微信/i.test(acc ? acc.name : '') ? '📱' : '🏦';
    txtEl.textContent = acc ? `${acc.name} (${acc.currency})` : '選擇帳戶';
  } else {
    if (icoEl) icoEl.textContent = '🏦';
    const opt = methodSel.options[methodSel.selectedIndex];
    txtEl.textContent = opt ? opt.textContent : '選擇帳戶';
  }
}
function styleQaTypeTabs() {
  const isDkQa = !!(state.theme && state.theme.darkMode);
  const expBtn = document.getElementById('txTypeExpense');
  const incBtn = document.getElementById('txTypeIncome');
  if (!expBtn || !incBtn) return;
  const activeExp = quickAddType === 'expense';
  expBtn.className = activeExp
    ? (isDkQa ? 'px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-xs transition' : 'px-4 py-1 rounded-full text-xs font-bold bg-white text-rose-600 shadow-xs transition')
    : (isDkQa ? 'px-4 py-1 rounded-full text-xs font-bold text-slate-300 transition' : 'px-4 py-1 rounded-full text-xs font-bold text-slate-500 transition');
  incBtn.className = !activeExp
    ? (isDkQa ? 'px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-emerald-400 to-teal-400 text-white shadow-xs transition' : 'px-4 py-1 rounded-full text-xs font-bold bg-white text-emerald-600 shadow-xs transition')
    : (isDkQa ? 'px-4 py-1 rounded-full text-xs font-bold text-slate-300 transition' : 'px-4 py-1 rounded-full text-xs font-bold text-slate-500 transition');
}
let pendingPayMethodLabel = '';
let pendingMoodTag = '';
let editingTxId = null;
function openQuickAddModal(prefill) {
const opts = (prefill && typeof prefill === 'object' && !prefill.target) ? prefill : {};
editingTxId = opts.editId || null;
const modalTitle = document.querySelector('#quickAddModal h3');
if (modalTitle) modalTitle.textContent = editingTxId ? '編輯收支紀錄' : '快速記一筆';
quickAddType = opts.type || 'expense';
styleQaTypeTabs();
document.getElementById('txDate').value = opts.date || getLocalIsoDate();
document.getElementById('txCurrency').value = opts.currency || state.baseCurrency;
document.getElementById('txNote').value = opts.note || '';
document.getElementById('txAmount').value = opts.amount || '';
const rebEl = document.getElementById('txRebate');
if (rebEl) rebEl.value = opts.rebate || '';
pendingPayMethodLabel = opts.methodLabel || '';
pendingMoodTag = opts.moodTag || '';
document.querySelectorAll('[data-mood-tag]').forEach(b => {
const active = b.dataset.moodTag === pendingMoodTag;
b.classList.toggle('ring-2', active);
b.classList.toggle('ring-pink-400', active);
});
const moreSec = document.getElementById('qaMoreSection');
const moreLbl = document.getElementById('toggleQaMoreLabel');
const shouldOpenMore = !!(opts.moodTag || opts.rebate);
if (moreSec) moreSec.classList.toggle('hidden', !shouldOpenMore);
if (moreLbl) moreLbl.textContent = shouldOpenMore ? '－ 收合進階選項' : '＋ 標籤、立減與日期';
populateTxCategories();
if (opts.accountId) {
const mSel = document.getElementById('txMethod');
if (mSel) mSel.value = 'acc:' + opts.accountId;
}
syncQaMethodPillLabel();
document.getElementById('quickAddModal').classList.remove('hidden');
setTimeout(() => {
const amtEl = document.getElementById('txAmount');
if (amtEl) amtEl.focus();
}, 120);
}
function closeQuickAddModal() {
document.getElementById('quickAddModal').classList.add('hidden');
}
document.addEventListener('DOMContentLoaded', () => {
loadStateFromStorage();
const syncQaRepayHint = () => {
  const hintBox = document.getElementById('qaRepayHint');
  const mSel = document.getElementById('txMethod');
  if (!hintBox || !mSel) return;
  const val = mSel.value || '';
  const acc = val.startsWith('acc:') ? (state.accounts || []).find(a => a.id === val.slice(4)) : null;
  const noteTxt = (document.getElementById('txNote')?.value || '').trim();
  const catTxt = (document.getElementById('txCategory')?.value || '').trim();
  const isNegTarget = !!(acc && Number(acc.balance) < 0);
  const isRepayIntent = quickAddType === 'income' || /還款|卡數|清卡|還債/i.test(`${noteTxt} ${catTxt}`);
  hintBox.classList.toggle('hidden', !(isNegTarget && isRepayIntent));
};
document.getElementById('txMethod')?.addEventListener('change', () => { syncQaMethodPillLabel(); syncQaRepayHint(); });
document.getElementById('txNote')?.addEventListener('input', syncQaRepayHint);
document.getElementById('txCategory')?.addEventListener('change', syncQaRepayHint);
document.getElementById('qaSwitchToTransferBtn')?.addEventListener('click', () => {
  const val = document.getElementById('txMethod')?.value || '';
  const toAccId = val.startsWith('acc:') ? val.slice(4) : '';
  closeQuickAddModal();
  window.openTransferModal && window.openTransferModal({ toAccId });
});
document.getElementById('toggleQaMoreBtn').addEventListener('click', () => {
const sec = document.getElementById('qaMoreSection');
const lbl = document.getElementById('toggleQaMoreLabel');
if (!sec) return;
const nowHidden = sec.classList.toggle('hidden');
if (lbl) lbl.textContent = nowHidden ? '＋ 標籤、立減與日期' : '－ 收合進階選項';
});
document.querySelectorAll('.nav-tab').forEach(btn => {
btn.addEventListener('click', () => {
triggerHaptic(12);
state.activeTab = btn.dataset.tab;
if (state.activeTab === 'overview') state.overviewSubTab = 'main';
renderApp();
if (state.activeTab === 'portfolio' && typeof window.fetchLiveStocks === 'function') {
  if ((Date.now() - (window.__lastLiveQuoteSyncAt || 0)) > 180000) {
    window.fetchLiveStocks(false);
  }
}
});
});
document.getElementById('closeQuickAddBtn').addEventListener('click', closeQuickAddModal);
document.getElementById('txTypeExpense').addEventListener('click', () => {
quickAddType = 'expense';
styleQaTypeTabs();
populateTxCategories();
});
document.getElementById('txTypeIncome').addEventListener('click', () => {
quickAddType = 'income';
styleQaTypeTabs();
populateTxCategories();
});

document.getElementById('quickAddForm').addEventListener('submit', e => {
e.preventDefault();
const amount = safeEvalAmount(document.getElementById('txAmount').value);
if (!amount || amount <= 0) return;
const currency = document.getElementById('txCurrency').value;
const category = document.getElementById('txCategory').value;
const date = document.getElementById('txDate').value || getLocalIsoDate();
const note = document.getElementById('txNote').value.trim();
const methodVal = document.getElementById('txMethod').value || '';
let methodLabel = pendingPayMethodLabel || '';
pendingPayMethodLabel = '';
let targetCc = null;
let targetAcc = null;
let prevCcUsed = null;
let prevAccBal = null;
let finalTxType = quickAddType;
let finalCategory = category;
if (methodVal.startsWith('cc:') && quickAddType === 'expense') {
const ccId = methodVal.slice(3);
targetCc = state.creditCards.find(c => c.id === ccId) || null;
if (targetCc) {
prevCcUsed = targetCc.used;
targetCc.used += convertCurrency(amount, currency, targetCc.currency);
methodLabel = `Visa •••• ${targetCc.last4}`;
}
} else {
targetAcc = (methodVal.startsWith('acc:')
? state.accounts.find(a => a.id === methodVal.slice(4))
: state.accounts.find(a => a.currency === currency)) || null;
if (targetAcc) {
prevAccBal = targetAcc.balance;
const isNegTarget = Number(targetAcc.balance) < 0;
const isRepayIntent = /還款|卡數|清卡|還債/i.test(`${note} ${category}`);
if (isNegTarget && isRepayIntent) {
finalTxType = 'transfer';
finalCategory = '還款轉帳';
const repayAmt = convertCurrency(amount, currency, targetAcc.currency);
targetAcc.balance = Number((targetAcc.balance + repayAmt).toFixed(2));
} else {
const delta = convertCurrency(amount, currency, targetAcc.currency);
targetAcc.balance = Number((targetAcc.balance + (quickAddType === 'income' ? delta : -delta)).toFixed(2));
}
if (!methodLabel) methodLabel = targetAcc.name;
}
}
const selectedAccId = targetAcc ? targetAcc.id : '';
let learnedRule = false;
let undoFn = null;
if (editingTxId) {
const idx = state.transactions.findIndex(t => t.id === editingTxId);
if (idx !== -1) {
const prevSnap = { ...state.transactions[idx] };
const prevCat = prevSnap.category;
state.transactions[idx] = {
...prevSnap,
type: finalTxType,
amount,
currency,
category: finalCategory,
date,
note: note || finalCategory
};
if (note && (prevCat !== finalCategory || normalizeMerchantKey(note))) {
learnedRule = rememberMerchantCategory(note, finalCategory, finalTxType);
}
undoFn = () => {
state.transactions[idx] = prevSnap;
if (targetCc && prevCcUsed !== null) targetCc.used = prevCcUsed;
if (targetAcc && prevAccBal !== null) targetAcc.balance = prevAccBal;
saveStateToStorage();
renderApp();
showToast('✨ 已復原該筆修改');
};
}
editingTxId = null;
} else {
const rebateInputVal = Math.max(0, parseFloat(document.getElementById('txRebate')?.value || '0') || 0);
const finalTxAmount = (finalTxType === 'expense' && rebateInputVal > 0) ? Math.max(0.1, Number((amount - rebateInputVal).toFixed(2))) : amount;
const newTxId = 't_' + Date.now();
state.transactions.unshift({
id: newTxId,
type: finalTxType,
amount: finalTxAmount,
rebate: rebateInputVal,
currency,
category: finalCategory,
date,
note: note || finalCategory,
moodTag: pendingMoodTag,
accountId: selectedAccId,
methodLabel
});
if (note) {
learnedRule = rememberMerchantCategory(note, finalCategory, finalTxType);
}
undoFn = () => {
state.transactions = state.transactions.filter(t => t.id !== newTxId);
if (targetCc && prevCcUsed !== null) targetCc.used = prevCcUsed;
if (targetAcc && prevAccBal !== null) targetAcc.balance = prevAccBal;
saveStateToStorage();
renderApp();
showToast('✨ 已復原該筆紀錄與餘額');
};
}
document.getElementById('quickAddForm').reset();
closeQuickAddModal();
triggerHaptic(15);
saveStateToStorage();
showToast(
  finalTxType === 'transfer'
    ? `💳 已記錄還款轉帳 ${formatMoney(amount, currency)}（不計入支出）`
    : (learnedRule ? `已記帳並記住「${note.slice(0, 12)}」→ ${finalCategory} ✨` : `已記帳 ${formatMoney(amount, currency)}`),
  undoFn
);
renderApp();
if (learnedRule && typeof pushToFirestoreNow === 'function' && fbCurrentUser && fbDb) {
pushToFirestoreNow(true);
}
});
document.getElementById('closeHoldingModalBtn').addEventListener('click', () => {
document.getElementById('addHoldingModal').classList.add('hidden');
});
let editingHoldingId = null;
window.openHoldingModal = (holdingId) => {
const h = holdingId ? (state.holdings || []).find(x => x.id === holdingId) : null;
editingHoldingId = h ? h.id : null;
document.getElementById('holdingModalTitle').textContent = h ? `編輯 / 加碼 ${h.symbol}` : '新增投資持倉';
document.getElementById('holdSubmitBtn').textContent = h ? '儲存 / 確認加碼' : '加入我的持倉';
document.getElementById('holdTopupWrap').classList.toggle('hidden', !h);
document.getElementById('holdTopupInput').value = '';
document.getElementById('holdSymbol').value = h ? h.symbol : '';
document.getElementById('holdClass').value = h ? h.assetClass : '美股 ETF';
document.getElementById('holdName').value = h ? h.name : '';
document.getElementById('holdValue').value = h ? h.value : '';
document.getElementById('holdCost').value = h ? h.cost : '';
document.getElementById('holdCurrency').value = h ? h.currency : 'USD';
document.getElementById('addHoldingModal').classList.remove('hidden');
};
document.getElementById('addHoldingForm').addEventListener('submit', e => {
e.preventDefault();
const symbol = document.getElementById('holdSymbol').value.trim().toUpperCase();
const assetClass = document.getElementById('holdClass').value;
const name = document.getElementById('holdName').value.trim();
let value = parseFloat(document.getElementById('holdValue').value);
let cost = parseFloat(document.getElementById('holdCost').value);
const topup = parseFloat(document.getElementById('holdTopupInput')?.value || '0') || 0;
const currency = document.getElementById('holdCurrency').value;
if (!symbol || !name || isNaN(value) || isNaN(cost)) return;
const matchedHoldStock = (state.marketStocks || []).find(m => String(m.symbol || '').toUpperCase() === symbol);
if (editingHoldingId) {
const h = state.holdings.find(x => x.id === editingHoldingId);
if (h) {
if (topup > 0) { value += topup; cost += topup; }
h.symbol = symbol; h.assetClass = assetClass; h.name = name;
h.value = Number(value.toFixed(2)); h.cost = Number(cost.toFixed(2)); h.currency = currency;
h.lastQuotePrice = matchedHoldStock && Number(matchedHoldStock.price) > 0 ? Number(matchedHoldStock.price) : 0;
showToast(topup > 0 ? `⚡ 已為 ${symbol} 加碼 ${formatMoney(topup, currency)}！` : `已更新持倉 ${symbol}`);
}
} else {
state.holdings.push({
id: 'h_' + Date.now(), symbol, name, assetClass, currency, value, cost,
lastQuotePrice: matchedHoldStock && Number(matchedHoldStock.price) > 0 ? Number(matchedHoldStock.price) : 0
});
showToast(`已新增持倉 ${symbol}`);
}
editingHoldingId = null;
document.getElementById('addHoldingForm').reset();
document.getElementById('addHoldingModal').classList.add('hidden');
renderApp();
if (window.fetchLiveStocks) {
window.fetchLiveStocks(false, [symbol]);
}
});
document.getElementById('closeGoalModalBtn').addEventListener('click', () => {
document.getElementById('addGoalModal').classList.add('hidden');
});
let editingGoalId = null;
window.openGoalModal = (goalId) => {
const g = goalId ? (state.goals || []).find(x => x.id === goalId) : null;
editingGoalId = g ? g.id : null;
document.getElementById('goalModalTitle').textContent = g ? '編輯儲蓄目標' : '新增儲蓄目標';
document.getElementById('goalTitle').value = g ? g.title : '';
document.getElementById('goalCurrent').value = g ? g.current : 0;
document.getElementById('goalTarget').value = g ? g.target : '';
document.getElementById('goalCurrency').value = g ? g.currency : (state.baseCurrency || 'MOP');
document.getElementById('deleteGoalBtn').classList.toggle('hidden', !g);
document.getElementById('addGoalModal').classList.remove('hidden');
};
document.getElementById('deleteGoalBtn').addEventListener('click', () => {
if (!editingGoalId) return;
state.goals = (state.goals || []).filter(g => g.id !== editingGoalId);
editingGoalId = null;
document.getElementById('addGoalModal').classList.add('hidden');
showToast('已刪除該儲蓄目標');
renderApp();
});
document.getElementById('addGoalForm').addEventListener('submit', e => {
e.preventDefault();
const title = document.getElementById('goalTitle').value.trim();
const current = Math.max(0, parseFloat(document.getElementById('goalCurrent').value) || 0);
const target = parseFloat(document.getElementById('goalTarget').value);
const currency = document.getElementById('goalCurrency').value;
if (!title || !target) return;
if (editingGoalId) {
const g = state.goals.find(x => x.id === editingGoalId);
if (g) { g.title = title; g.current = current; g.target = target; g.currency = currency; }
showToast(`已更新目標「${title}」`);
} else {
state.goals.push({
id: 'g_' + Date.now(),
title,
currency,
current,
target
});
showToast(`已建立目標「${title}」`);
}
editingGoalId = null;
document.getElementById('addGoalForm').reset();
document.getElementById('addGoalModal').classList.add('hidden');
renderApp();
});
let editingCardId = null;
window.openBindCardModal = (ccId) => {
const cc = ccId ? (state.creditCards || []).find(c => c.id === ccId) : null;
editingCardId = cc ? cc.id : null;
document.getElementById('bindCardModalTitle').textContent = cc ? '編輯 Visa 信用卡' : '綁定 Visa 信用卡';
document.getElementById('cardBank').value = cc ? cc.bank : '';
document.getElementById('cardLast4').value = cc ? cc.last4 : '';
document.getElementById('cardName').value = cc ? cc.name : '';
document.getElementById('cardLimit').value = cc ? cc.limit : '';
document.getElementById('cardUsed').value = cc ? cc.used : 0;
document.getElementById('cardCurrency').value = cc ? cc.currency : (state.baseCurrency || 'MOP');
document.getElementById('cardDueDay').value = cc ? (cc.dueDay || 5) : 5;
document.getElementById('deleteBindCardBtn').classList.toggle('hidden', !cc);
document.getElementById('bindCardModal').classList.remove('hidden');
};
document.querySelectorAll('[data-card-bank]').forEach(btn => {
btn.addEventListener('click', () => {
document.getElementById('cardBank').value = btn.dataset.cardBank;
});
});
document.getElementById('deleteBindCardBtn').addEventListener('click', () => {
if (!editingCardId) return;
state.creditCards = (state.creditCards || []).filter(c => c.id !== editingCardId);
editingCardId = null;
document.getElementById('bindCardModal').classList.add('hidden');
showToast('已移除該張信用卡');
renderApp();
});
document.getElementById('closeBindCardBtn').addEventListener('click', () => {
document.getElementById('bindCardModal').classList.add('hidden');
});
document.getElementById('bindCardForm').addEventListener('submit', e => {
e.preventDefault();
const bank = document.getElementById('cardBank').value.trim();
const last4 = document.getElementById('cardLast4').value.trim();
const name = document.getElementById('cardName').value.trim();
const limit = parseFloat(document.getElementById('cardLimit').value);
const used = Math.max(0, parseFloat(document.getElementById('cardUsed').value) || 0);
const currency = document.getElementById('cardCurrency').value;
const dueDay = parseInt(document.getElementById('cardDueDay').value, 10) || 5;
if (!bank || !last4 || !name || !limit) return;
if (editingCardId) {
const cc = state.creditCards.find(c => c.id === editingCardId);
if (cc) {
cc.bank = bank; cc.last4 = last4; cc.name = name;
cc.limit = limit; cc.used = used; cc.currency = currency; cc.dueDay = dueDay;
}
showToast(`已更新 ${bank} Visa •••• ${last4}`);
} else {
state.creditCards.push({
id: 'cc_' + Date.now(),
bank, name, last4, currency, limit, used, dueDay
});
showToast(`已成功綁定 ${bank} Visa •••• ${last4}`);
}
editingCardId = null;
document.getElementById('bindCardForm').reset();
document.getElementById('bindCardModal').classList.add('hidden');
renderApp();
});
let editingSharedPoolId = null;
window.openSharedPoolModal = (poolId) => {
  const effectivePools = typeof window.getEffectiveSharedCreditPools === 'function' ? window.getEffectiveSharedCreditPools() : [];
  const pool = poolId ? effectivePools.find(p => p.id === poolId) : null;
  editingSharedPoolId = pool ? pool.id : null;
  const isDarkM = !!(state.theme && state.theme.darkMode);
  const titleEl = document.getElementById('sharedPoolModalTitle');
  if (titleEl) titleEl.textContent = pool ? '💳 編輯與校準共享額度池' : '💳 建立共享額度池';
  const nameIn = document.getElementById('sharedPoolNameInput');
  const limitIn = document.getElementById('sharedPoolLimitInput');
  const bankUsedIn = document.getElementById('sharedPoolBankUsedInput');
  const pickList = document.getElementById('sharedPoolCardsPickList');
  const delBtn = document.getElementById('deleteSharedPoolBtn');
  if (nameIn) nameIn.value = pool ? pool.name : '工銀雙卡共享額度池';
  if (limitIn) limitIn.value = pool ? (pool.sharedLimitMop || 30000) : 30000;
  if (bankUsedIn) bankUsedIn.value = (pool && pool.bankCalibratedUsedMop !== null && pool.bankCalibratedUsedMop !== undefined && pool.bankCalibratedUsedMop !== '') ? pool.bankCalibratedUsedMop : '';
  const selectedIds = new Set(pool ? (pool.cardIds || []) : (state.creditCards || []).slice(0, 2).map(c => c.id));
  const subLimits = (pool && pool.subLimits) ? pool.subLimits : {};
  if (pickList) {
    pickList.innerHTML = (state.creditCards || []).map(c => {
      const checked = selectedIds.has(c.id);
      const subVal = subLimits[c.id] && Number(subLimits[c.id].limit) > 0 ? subLimits[c.id].limit : '';
      return `
      <div class="rounded-[16px] p-2.5 space-y-1.5 ${isDarkM ? 'bg-white/5 border border-white/10' : 'bg-[#FAF7FA] border border-pink-100/80'}">
        <label class="flex items-center justify-between gap-2 cursor-pointer">
          <span class="flex items-center gap-2 min-w-0">
            <input type="checkbox" data-pool-card-chk="${c.id}" ${checked ? 'checked' : ''} class="w-4 h-4 accent-pink-500 shrink-0" />
            <span class="text-xs font-extrabold truncate ${isDarkM ? 'text-white' : 'text-[#1E1B2E]'}">${c.bank} ${c.name} · ••${c.last4}</span>
          </span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums shrink-0 ${isDarkM ? 'bg-white/10 text-purple-200' : 'bg-white text-[#6B7280] border border-pink-100'}">${c.currency}</span>
        </label>
        <div class="flex items-center gap-2 pl-6">
          <span class="text-[10px] shrink-0 ${isDarkM ? 'text-purple-200/70' : 'text-[#6B7280]'}">子額度上限 (${c.currency}, 選填)</span>
          <input type="number" min="0" step="100" data-pool-sublimit="${c.id}" data-pool-subcurr="${c.currency}" value="${subVal}" placeholder="無獨立上限" class="flex-1 min-w-0 px-2.5 py-1 rounded-xl border border-pink-100 text-xs font-bold tabular-nums" />
        </div>
      </div>`;
    }).join('');
  }
  if (delBtn) delBtn.classList.toggle('hidden', !pool || !!pool.isAutoDetected);
  document.getElementById('sharedPoolModal')?.classList.remove('hidden');
  scheduleLucideIcons();
};
document.getElementById('closeSharedPoolModalBtn')?.addEventListener('click', () => {
  document.getElementById('sharedPoolModal')?.classList.add('hidden');
});
document.getElementById('deleteSharedPoolBtn')?.addEventListener('click', () => {
  if (!editingSharedPoolId) return;
  state.sharedCreditPools = (state.sharedCreditPools || []).filter(p => p.id !== editingSharedPoolId);
  editingSharedPoolId = null;
  document.getElementById('sharedPoolModal')?.classList.add('hidden');
  saveStateToStorage();
  if (typeof window.renderLiabilityList === 'function') window.renderLiabilityList();
  renderApp();
  showToast('已移除共享額度群組');
});
document.getElementById('sharedPoolForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = (document.getElementById('sharedPoolNameInput')?.value || '').trim() || '共享額度池';
  const sharedLimitMop = Math.max(100, parseFloat(document.getElementById('sharedPoolLimitInput')?.value) || 30000);
  const rawBankUsed = (document.getElementById('sharedPoolBankUsedInput')?.value || '').trim();
  const bankCalibratedUsedMop = rawBankUsed === '' ? null : Math.max(0, parseFloat(rawBankUsed) || 0);
  const cardIds = [];
  document.querySelectorAll('[data-pool-card-chk]:checked').forEach(chk => {
    if (chk.dataset.poolCardChk) cardIds.push(chk.dataset.poolCardChk);
  });
  if (cardIds.length < 2) {
    showToast('請至少勾選 2 張信用卡組成共享額度池');
    return;
  }
  const subLimits = {};
  cardIds.forEach(cid => {
    const inp = document.querySelector(`[data-pool-sublimit="${cid}"]`);
    const val = inp ? parseFloat(inp.value) : 0;
    if (val > 0) {
      subLimits[cid] = { limit: val, currency: inp.dataset.poolSubcurr || 'MOP' };
    }
  });
  if (!Array.isArray(state.sharedCreditPools)) state.sharedCreditPools = [];
  const nextObj = {
    id: editingSharedPoolId || ('pool_' + Date.now()),
    name,
    cardIds,
    sharedLimitMop,
    subLimits,
    bankCalibratedUsedMop,
    calibratedAt: bankCalibratedUsedMop !== null ? Date.now() : 0
  };
  const existIdx = state.sharedCreditPools.findIndex(p => p.id === nextObj.id);
  if (existIdx >= 0) state.sharedCreditPools[existIdx] = nextObj;
  else state.sharedCreditPools.push(nextObj);
  editingSharedPoolId = null;
  document.getElementById('sharedPoolModal')?.classList.add('hidden');
  saveStateToStorage();
  triggerHaptic(12);
  if (typeof window.renderLiabilityList === 'function') window.renderLiabilityList();
  renderApp();
  showToast(`💳 已儲存「${name}」共享額度設定`);
});
const dataModal = document.getElementById('dataModal');
window.openDataModalFromTab = () => {
dataModal.classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('closeDataModalBtn').addEventListener('click', () => {
dataModal.classList.add('hidden');
});
document.getElementById('exportJsonBtn').addEventListener('click', () => {
const payload = JSON.stringify(pickPersistable(state), null, 2);
const blob = new Blob([payload], { type: 'application/json' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'flowwealth-backup-' + getLocalIsoDate() + '.json';
document.body.appendChild(a);
a.click();
document.body.removeChild(a);
URL.revokeObjectURL(url);
showToast('已匯出 JSON 備份檔');
});
document.getElementById('importJsonInput').addEventListener('change', e => {
const file = e.target.files && e.target.files[0];
if (!file) return;
const reader = new FileReader();
reader.onload = ev => {
try {
const parsed = JSON.parse(ev.target.result);
if (!parsed || !Array.isArray(parsed.accounts) || !Array.isArray(parsed.transactions)) {
showToast('備份檔格式不正確');
return;
}
PERSIST_KEYS.forEach(k => {
if (parsed[k] !== undefined) state[k] = parsed[k];
});
dataModal.classList.add('hidden');
showToast('已成功從 JSON 備份還原資料');
renderApp();
} catch (err) {
showToast('無法讀取備份檔，請確認為有效 JSON');
}
};
reader.readAsText(file);
e.target.value = '';
});
document.getElementById('closeEditPresetsModalBtn')?.addEventListener('click', () => {
document.getElementById('editPresetsModal')?.classList.add('hidden');
});
document.getElementById('editPresetsForm')?.addEventListener('submit', (e) => {
e.preventDefault();
const rowsEl = document.getElementById('editPresetsRows');
if (!rowsEl) return;
const updated = [0, 1, 2, 3].map(idx => {
const getF = (f) => rowsEl.querySelector(`[data-preset-idx="${idx}"][data-preset-field="${f}"]`)?.value || '';
const label = getF('label').trim() || '快記';
return {
emoji: getF('emoji').trim() || '✨',
label,
amt: Math.max(1, parseFloat(getF('amt')) || 10),
cat: getF('cat') || '餐飲美食',
note: label
};
});
state.customQuickPresets = updated;
document.getElementById('editPresetsModal')?.classList.add('hidden');
saveStateToStorage();
renderApp();
showToast('✨ 已更新你的澳門一鍵快記列');
});
document.getElementById('closeMacauCpfModalBtn')?.addEventListener('click', () => {
document.getElementById('macauCpfModal')?.classList.add('hidden');
});
document.getElementById('macauCpfForm')?.addEventListener('submit', (e) => {
e.preventDefault();
const cur = getMacauCpfData();
state.macauCpf = {
govSub: Math.max(0, parseFloat(document.getElementById('cpfGovInput')?.value || '0') || 0),
contribSub: Math.max(0, parseFloat(document.getElementById('cpfContribInput')?.value || '0') || 0),
preservedSub: Math.max(0, parseFloat(document.getElementById('cpfPreservedInput')?.value || '0') || 0),
currentAge: Math.min(65, Math.max(18, parseInt(document.getElementById('cpfAgeInput')?.value || '30', 10) || 30)),
monthlyContrib: Math.max(0, parseFloat(document.getElementById('cpfMonthlyInput')?.value || '0') || 0),
includeInNetWorth: cur.includeInNetWorth
};
document.getElementById('macauCpfModal')?.classList.add('hidden');
saveStateToStorage();
renderApp();
showToast('🏛️ 澳門央積金結餘已更新');
});
document.getElementById('startRealLedgerBtn').addEventListener('click', () => {
const keepAcc = document.getElementById('keepAccountsCheck')?.checked !== false;
if (keepAcc) {
state.accounts = (state.accounts || [])
.filter(a => !['acc_hkd', 'acc_usd', 'acc_cny'].includes(a.id))
.map(a => ({ ...a, balance: 0 }));
if (!state.accounts.length) state.accounts = [{ id: 'acc_mop', name: '澳門日常帳戶', currency: 'MOP', balance: 0 }];
state.creditCards = (state.creditCards || []).map(c => ({ ...c, used: 0 }));
} else {
state.accounts = [{ id: 'acc_mop', name: '現金錢包', currency: state.baseCurrency || 'MOP', balance: 0 }];
state.creditCards = [];
}
state.subscriptions = [];
state.transactions = [];
state.liabilities = [];
state.holdings = [];
state.goals = [];
state.macauCpf = { govSub: 0, contribSub: 0, preservedSub: 0, monthlyContrib: 0, currentAge: 30, includeInNetWorth: false };
state.dcaPlans = [];
state.wishlist = [];
state.savedFromWishlistMOP = 0;
state.monthlyBudgetMOP = 0;
dataModal.classList.add('hidden');
saveStateToStorage();
showToast(keepAcc ? '✨ 已開啟真實帳本（保留帳戶名稱，數值全歸零）' : '✨ 已開啟全新空白真實帳本！');
renderApp();
});
document.getElementById('restoreDemoBtn').addEventListener('click', () => {
const snap = JSON.parse(JSON.stringify(INITIAL_DEMO_SNAPSHOT));
PERSIST_KEYS.forEach(k => { state[k] = snap[k]; });
dataModal.classList.add('hidden');
showToast('已恢復預設示範數據');
renderApp();
});
const cloudModal = document.getElementById('cloudModal');
const cloudStatusMsg = document.getElementById('cloudStatusMsg');
const cloudLastSyncBadge = document.getElementById('cloudLastSyncBadge');
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBKBz0kKVy4FI7LK7uGz8GugCFVEeJUmmE",
  authDomain: "baceme-finance-12eaa.firebaseapp.com",
  projectId: "baceme-finance-12eaa",
  storageBucket: "baceme-finance-12eaa.firebasestorage.app",
  messagingSenderId: "886595008796",
  appId: "1:886595008796:web:fe4b290d6c9bcfd2d4a2d9"
};
const CLIENT_DEVICE_ID = 'dev_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);
let fbAuth = null;
let fbDb = null;
let fbCurrentUser = null;
let fbUnsubSnapshot = null;
let fbLastSyncTime = '';
let fbLastRemoteTs = 0;

function initFirebaseBackend() {
  try {
    if (typeof firebase === 'undefined' || !firebase.initializeApp) {
      if (!hasLocalBootPullRan) {
        hasLocalBootPullRan = true;
        pullCloudPendingReceipts('boot_local');
      }
      return;
    }
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    fbAuth = firebase.auth();
    fbDb = firebase.firestore();
    fbDb.enablePersistence({ synchronizeTabs: true }).catch(() => {});
    fbAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
    fbAuth.getRedirectResult().catch(() => {});
    fbAuth.onAuthStateChanged(user => {
      fbCurrentUser = user || null;
      window.__fbCurrentUser = fbCurrentUser;
      updateFirebaseAuthUI();
      if (window.updateHeroSyncBadge) window.updateHeroSyncBadge(false);
      if (typeof state !== 'undefined' && state.activeTab === 'settings') {
        const prevPulling = isPullingCloud;
        isPullingCloud = true;
        try {
          renderApp();
        } finally {
          isPullingCloud = prevPulling;
        }
      }
      if (fbCurrentUser) {
        startFirestoreRealtimeSync(fbCurrentUser);
      } else {
        if (fbUnsubSnapshot) { fbUnsubSnapshot(); fbUnsubSnapshot = null; }
        if (!hasLocalBootPullRan) {
          hasLocalBootPullRan = true;
          pullCloudPendingReceipts('boot_local');
        }
      }
    });
  } catch (err) {
    console.warn('Firebase init skipped:', err);
  }
}

function updateFirebaseAuthUI() {
  const outEl = document.getElementById('fbSignedOutView');
  const inEl = document.getElementById('fbSignedInView');
  if (!outEl || !inEl) return;
  if (fbCurrentUser) {
    outEl.classList.add('hidden');
    inEl.classList.remove('hidden');
    const av = document.getElementById('fbUserAvatar');
    const nm = document.getElementById('fbUserName');
    const em = document.getElementById('fbUserEmail');
    if (av) av.src = fbCurrentUser.photoURL || getMascotAvatarUrl();
    if (nm) nm.textContent = fbCurrentUser.displayName || 'Google 用戶';
    if (em) em.textContent = fbCurrentUser.email || '';
    if (cloudLastSyncBadge) cloudLastSyncBadge.textContent = fbLastSyncTime ? `即時同步：${fbLastSyncTime}` : '即時同步中';
  } else {
    outEl.classList.remove('hidden');
    inEl.classList.add('hidden');
    if (cloudLastSyncBadge) cloudLastSyncBadge.textContent = '尚未登入';
  }
}

function getFirestoreLedgerRef(uid) {
  return fbDb.collection('users').doc(uid).collection('buckme').doc('ledger');
}

async function pushToFirestoreNow(silent = true) {
  if (!fbCurrentUser || !fbDb) return false;
  isPushingCloud = true;
  if (window.updateHeroSyncBadge) window.updateHeroSyncBadge(true);
  try {
    const ts = Date.now();
    await getFirestoreLedgerRef(fbCurrentUser.uid).set({
      payload: JSON.stringify(pickPersistable(state)),
      apiKeys: getLocalApiKeysObj(),
      updatedAt: ts,
      updatedBy: CLIENT_DEVICE_ID
    });
    fbLastRemoteTs = ts;
    fbLastSyncTime = new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
    window.__fbLastSyncTime = fbLastSyncTime;
    updateFirebaseAuthUI();
    if (!silent) showToast(`☁️ 已同步至雲端 (${fbLastSyncTime})`);
    return true;
  } catch (err) {
    if (!silent) setCloudStatus('雲端寫入失敗，請確認 Firestore 安全規則已發佈且網路正常', true);
    return false;
  } finally {
    isPushingCloud = false;
    if (window.updateHeroSyncBadge) window.updateHeroSyncBadge(false);
  }
}

const DEFAULT_PULL_PENDING_URL = 'https://buckme-ai.honglekjp96.workers.dev/';
let isPullingPendingReceipts = false;
let pendingPullPromise = null;
let lastVisibilityPullAt = 0;
let hasLocalBootPullRan = false;

function parsePendingDateToLocalIso(item) {
  const raw = item && (item.createdAt != null ? item.createdAt : item.date);
  if (typeof raw === 'number' && isFinite(raw)) {
    const d = new Date(raw);
    if (!isNaN(d.getTime())) {
      return {
        date: getLocalIsoDate(d),
        time: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
      };
    }
  }
  if (typeof raw === 'string' && raw.trim()) {
    const s = raw.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
      return { date: s, time: '' };
    }
    const d = new Date(s);
    if (!isNaN(d.getTime())) {
      return {
        date: getLocalIsoDate(d),
        time: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
      };
    }
  }
  return { date: getLocalIsoDate(), time: '' };
}

function matchAccountOrCardByHint(accountHint, currency) {
  const accounts = Array.isArray(state && state.accounts) ? state.accounts : [];
  const cards = Array.isArray(state && state.creditCards) ? state.creditCards : [];
  const currUpper = String(currency || '').trim().toUpperCase();
  const accSearchText = (a) => `${a.name || ''} ${a.bank || ''} ${a.last4 || ''}`;
  const cardSearchText = (c) => `${c.bank || ''} ${c.name || ''} ${c.last4 || ''}`;
  const fallbackCashAcc =
    accounts.find(a => currUpper && String(a.currency || '').toUpperCase() === currUpper && /出糧|出粮|現金|现金|cash/i.test(accSearchText(a))) ||
    accounts.find(a => /出糧|出粮|現金|现金|cash/i.test(accSearchText(a))) ||
    accounts[0] ||
    null;

  const rawHint = String(accountHint || '').trim();
  const normHint = rawHint.toLowerCase().replace(/\s+/g, '');

  // Priority 1: Explicit credit card match (last4 such as 1501, 工銀Visa / 銀河聯名 / 信用卡)
  if (normHint && cards.length) {
    const exactLast4Card = cards.find(c => {
      const l4 = String(c.last4 || '').trim();
      return /^\d{4}$/.test(l4) && normHint.includes(l4);
    });
    if (exactLast4Card) return { matchedCard: exactLast4Card, matchedAcc: null };

    const isExplicitIcbcCard = /(工銀.*visa|工银.*visa|icbc.*visa|visa.*工銀|visa.*工银|1501|銀河聯名|银河联名)/i.test(rawHint);
    if (isExplicitIcbcCard) {
      const icbcCard =
        cards.find(c => /1501/.test(cardSearchText(c))) ||
        cards.find(c => /工銀|工银|icbc|visa|銀河|银河/i.test(cardSearchText(c))) ||
        cards[0];
      if (icbcCard) return { matchedCard: icbcCard, matchedAcc: null };
    }
  }

  const cardIntent = /(visa|master|mastercard|信用卡|credit|聯名卡|联名卡|貸記卡|贷记卡)/i.test(rawHint) ||
    (/(銀聯|银联|unionpay)/i.test(rawHint) && !/(儲蓄|储蓄|借記|借记|debit)/i.test(rawHint));

  // Priority 2: CNY currency or Mainland/WeChat/Alipay/BOC Mainland hints -> prefer CNY or 微信/內地 accounts
  const isMainlandHint = /(微信|wechat|wxpay|支付寶|支付宝|alipay|中銀內地|中银内地|內地|内地|人民幣|人民币|rmb)/i.test(rawHint);
  if (!cardIntent && (currUpper === 'CNY' || isMainlandHint) && accounts.length) {
    const cnyOrMainlandAccs = accounts.filter(a =>
      String(a.currency || '').toUpperCase() === 'CNY' ||
      /(微信|wechat|wxpay|支付寶|支付宝|alipay|內地|内地|人民幣|人民币|rmb)/i.test(accSearchText(a))
    );
    if (cnyOrMainlandAccs.length) {
      let bestCnyAcc = cnyOrMainlandAccs[0];
      let bestCnyScore = -1;
      cnyOrMainlandAccs.forEach(a => {
        const txt = accSearchText(a);
        let sc = 0;
        if (String(a.currency || '').toUpperCase() === 'CNY') sc += 20;
        if (/(微信|wechat|內地|内地)/i.test(txt)) sc += 10;
        if (/(微信|wechat|wxpay)/i.test(rawHint) && /(微信|wechat)/i.test(txt)) sc += 30;
        if (/(支付寶|支付宝|alipay)/i.test(rawHint) && /(支付寶|支付宝|alipay)/i.test(txt)) sc += 30;
        if (/(中銀內地|中银内地|內地|内地)/i.test(rawHint) && /(中銀|中银|內地|内地)/i.test(txt)) sc += 30;
        if (sc > bestCnyScore) {
          bestCnyScore = sc;
          bestCnyAcc = a;
        }
      });
      return { matchedCard: null, matchedAcc: bestCnyAcc };
    }
  }

  if (!normHint) return { matchedCard: null, matchedAcc: fallbackCashAcc };

  // Priority 3: 工銀 (without card keyword) -> 工銀 (消費) cash account; 中銀 (non-Mainland) -> 出糧 (現金)
  if (!cardIntent && /(工銀|工银|icbc)/i.test(rawHint) && accounts.length) {
    const icbcAcc =
      accounts.find(a => /(工銀|工银|icbc)/i.test(accSearchText(a)) && /(消費|消费)/i.test(accSearchText(a))) ||
      accounts.find(a => /(工銀|工银|icbc)/i.test(accSearchText(a))) ||
      accounts.find(a => /(消費|消费)/i.test(accSearchText(a)));
    if (icbcAcc) return { matchedCard: null, matchedAcc: icbcAcc };
  }
  if (!cardIntent && /(中銀|中银|boc)/i.test(rawHint) && !/(內地|内地)/i.test(rawHint) && accounts.length) {
    const bocAcc =
      accounts.find(a => /(出糧|出粮)/i.test(accSearchText(a)) && /(現金|现金|cash|中銀|中银|boc)/i.test(accSearchText(a))) ||
      accounts.find(a => /(出糧|出粮)/i.test(accSearchText(a))) ||
      accounts.find(a => /(中銀|中银|boc)/i.test(accSearchText(a)) && !/(內地|内地)/i.test(accSearchText(a)) && String(a.currency || '').toUpperCase() !== 'CNY') ||
      accounts.find(a => /(現金|现金|cash)/i.test(accSearchText(a)));
    if (bocAcc) return { matchedCard: null, matchedAcc: bocAcc };
  }

  // Priority 4: General token & alias matching across remaining accounts and cards
  const aliasGroups = [
    ['中銀', '中银', 'boc'],
    ['工銀', '工银', 'icbc'],
    ['大豐', '大丰', 'taifung', 'tfb'],
    ['大西洋', 'bnu'],
    ['匯豐', '汇丰', 'hsbc'],
    ['支付寶', '支付宝', 'alipay'],
    ['微信', 'wechat', 'wxpay'],
    ['澳門通', '澳门通', 'mpay'],
    ['廣發', '广发', 'cgb'],
    ['國際銀行', '国际银行', 'lusobank', 'lib']
  ];
  const accIntent = /(帳戶|账户|戶口|户口|儲蓄|储蓄|現金|现金|消費|消费|出糧|出粮|錢包|钱包|cash|mpay|支付寶|支付宝|alipay|wechat|微信)/i.test(rawHint);

  const hintTokens = new Set();
  (rawHint.toLowerCase().match(/[a-z0-9]{2,}/g) || []).forEach(t => hintTokens.add(t));
  const cjkRun = rawHint.replace(/[^\u4e00-\u9fff]/g, '');
  for (let i = 0; i <= cjkRun.length - 2; i++) {
    hintTokens.add(cjkRun.slice(i, i + 2));
  }
  aliasGroups.forEach(group => {
    if (group.some(k => normHint.includes(k))) {
      group.forEach(k => hintTokens.add(k));
    }
  });

  const scoreLabel = (rawLabel, isCardCandidate, candCurr, last4) => {
    const normLabel = String(rawLabel || '').toLowerCase().replace(/\s+/g, '');
    if (!normLabel) return 0;
    let score = 0;
    if (last4 && /^\d{4}$/.test(last4) && normHint.includes(last4)) score += 100;
    if (normLabel.includes(normHint) || (normHint.length >= 2 && normHint.includes(normLabel))) score += 20;
    hintTokens.forEach(tok => {
      if (normLabel.includes(tok)) score += 4;
    });
    if (score > 0) {
      if (isCardCandidate && cardIntent) score += 6;
      if (!isCardCandidate && accIntent) score += 4;
      if (currUpper && String(candCurr || '').toUpperCase() === currUpper) score += 2;
    }
    return score;
  };

  let bestCard = null;
  let bestCardScore = 0;
  cards.forEach(c => {
    const sc = scoreLabel(cardSearchText(c), true, c.currency, String(c.last4 || '').trim());
    if (sc > bestCardScore) {
      bestCardScore = sc;
      bestCard = c;
    }
  });

  let bestAcc = null;
  let bestAccScore = 0;
  accounts.forEach(a => {
    const sc = scoreLabel(accSearchText(a), false, a.currency, String(a.last4 || '').trim());
    if (sc > bestAccScore) {
      bestAccScore = sc;
      bestAcc = a;
    }
  });

  if (bestCardScore >= 4 && (cardIntent ? bestCardScore >= bestAccScore : bestCardScore > bestAccScore)) {
    return { matchedCard: bestCard, matchedAcc: null };
  }
  if (bestAccScore >= 4) {
    return { matchedCard: null, matchedAcc: bestAcc };
  }
  return { matchedCard: null, matchedAcc: fallbackCashAcc };
}
window.matchAccountOrCardByHint = matchAccountOrCardByHint;

async function pullCloudPendingReceipts(reason = 'manual') {
  if (isPullingPendingReceipts) {
    if (reason === 'manual' && pendingPullPromise) {
      try { await pendingPullPromise; } catch (_) {}
    } else {
      return { ok: false, skipped: 'busy' };
    }
  }
  const nowTs = Date.now();
  const isAutoResume = reason === 'visibility' || reason === 'focus' || reason === 'pageshow';
  if (isAutoResume && (nowTs - lastVisibilityPullAt) < 5000) {
    return { ok: false, skipped: 'throttled' };
  }
  isPullingPendingReceipts = true;
  if (isAutoResume) {
    lastVisibilityPullAt = nowTs;
  }
  const runPromise = (async () => {
  try {
    const rawProxy = typeof getProxyUrl === 'function' ? getProxyUrl().trim() : '';
    const targetUrl = (rawProxy && /^https?:\/\//i.test(rawProxy)) ? rawProxy : DEFAULT_PULL_PENDING_URL;
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 12000) : null;
    let res;
    try {
      res = await fetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'pull_pending', secret: 'buckme2026' }),
        ...(ctrl ? { signal: ctrl.signal } : {})
      });
    } finally {
      if (timer) clearTimeout(timer);
    }
    if (!res || !res.ok) {
      const errMsg = `HTTP ${res ? res.status : 0}`;
      if (reason === 'manual') showToast(`背景同步失敗：${errMsg}`);
      return { ok: false, status: res ? res.status : 0, error: errMsg };
    }
    const data = await res.json();
    if (!data || data.ok !== true) {
      const errMsg = (data && (data.error || data.message)) ? String(data.error || data.message) : '回傳 ok: false';
      if (reason === 'manual') showToast(`背景同步失敗：${errMsg}`);
      return { ok: false, error: errMsg };
    }
    const items = Array.isArray(data.items)
      ? data.items
      : (data.result && Array.isArray(data.result.items) ? data.result.items : []);
    if (items.length === 0) {
      if (reason === 'manual') showToast('雲端暫無待同步帳單 (count: 0)');
      return { ok: true, added: 0 };
    }

    state.transactions = Array.isArray(state.transactions) ? state.transactions : [];
    const existingIds = new Set();
    state.transactions.forEach(tx => {
      if (tx.pendingId) existingIds.add(String(tx.pendingId));
      if (tx.id) existingIds.add(String(tx.id));
    });

    let addedCount = 0;
    for (const item of items) {
      if (!item || typeof item !== 'object') continue;
      const rawId = item.id != null ? String(item.id).trim() : '';
      if (rawId && (existingIds.has(rawId) || existingIds.has('pending_' + rawId))) continue;

      const parsedAmt = parseFloat(item.amount != null ? item.amount : (item.total != null ? item.total : 0));
      const amt = Number.isFinite(parsedAmt) ? Number(Math.abs(parsedAmt).toFixed(2)) : 0;
      if (!(amt > 0)) continue;

      const rebate = Number(parseFloat(item.rebate || 0).toFixed(2));
      const rawCurr = String(item.currency || state.baseCurrency || 'MOP').toUpperCase();
      const curr = ['MOP', 'HKD', 'USD', 'CNY'].includes(rawCurr) ? rawCurr : (state.baseCurrency || 'MOP');
      const txType = item.type === 'income' ? 'income' : 'expense';
      const note = String(item.note || item.rawText || item.merchant || item.title || '雲端背景記帳').trim().slice(0, 60);
      const rememberedCat = lookupMerchantCategory(note, txType) || lookupMerchantCategory(item.rawText || '', txType);
      const cat = rememberedCat || String(item.category || (txType === 'income' ? '薪資收入' : '日常購物')).trim();
      const { date: dateStr, time: timeStr } = parsePendingDateToLocalIso(item);

      const { matchedCard, matchedAcc } = matchAccountOrCardByHint(item.accountHint, curr);
      const txId = rawId ? ('pending_' + rawId) : ('pending_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6));
      const cardLabel = matchedCard
        ? `💳 ${[matchedCard.bank, matchedCard.name].filter(Boolean).join(' ')}${matchedCard.last4 ? ' •••• ' + matchedCard.last4 : ''}`.trim()
        : '';

      const txObj = {
        id: txId,
        ...(rawId ? { pendingId: rawId } : {}),
        type: txType,
        amount: amt,
        rebate: rebate > 0 ? rebate : 0,
        currency: curr,
        category: cat,
        date: dateStr,
        ...(timeStr ? { time: timeStr } : {}),
        note: note || cat,
        moodTag: '',
        accountId: matchedCard ? '' : (matchedAcc ? matchedAcc.id : ''),
        ...(matchedCard ? { creditCardId: matchedCard.id } : {}),
        methodLabel: matchedCard ? cardLabel : (matchedAcc ? matchedAcc.name : '☁️ 雲端背景記帳'),
        lockedRates: { ...(state.rates || {}), hkdParity: !!state.hkdParityMode }
      };

      state.transactions.unshift(txObj);
      if (rawId) {
        existingIds.add(rawId);
        existingIds.add(txId);
      }

      if (matchedCard) {
        const cardDelta = convertCurrency(amt, curr, matchedCard.currency || 'MOP');
        matchedCard.used = Number((txType === 'income'
          ? Math.max(0, Number(matchedCard.used || 0) - cardDelta)
          : Number(matchedCard.used || 0) + cardDelta).toFixed(2));
      } else if (matchedAcc) {
        const accDelta = convertCurrency(amt, curr, matchedAcc.currency || 'MOP');
        matchedAcc.balance = Number((txType === 'income'
          ? Number(matchedAcc.balance || 0) + accDelta
          : Number(matchedAcc.balance || 0) - accDelta).toFixed(2));
      }
      addedCount += 1;
    }

    if (addedCount > 0) {
      saveStateToStorage();
      renderApp();
      triggerHaptic(12);
      if (typeof pushToFirestoreNow === 'function' && fbCurrentUser && fbDb) {
        await pushToFirestoreNow(true);
      }
      showToast(`✨ 已補入 ${addedCount} 筆背景消費`, null, () => {
        state.activeTab = 'ledger';
        state.ledgerSubTab = 'tx';
        renderApp();
      });
    } else if (reason === 'manual') {
      showToast('雲端暫無待同步帳單 (count: 0)');
    }
    return { ok: true, added: addedCount };
  } catch (err) {
    const errMsg = (err && err.name === 'AbortError') ? '連線逾時' : (err && err.message ? err.message : '網路異常');
    if (reason === 'manual') showToast(`背景同步失敗：${errMsg}`);
    return { ok: false, error: errMsg };
  } finally {
    isPullingPendingReceipts = false;
    pendingPullPromise = null;
  }
  })();
  pendingPullPromise = runPromise;
  return runPromise;
}
window.pullCloudPendingReceipts = pullCloudPendingReceipts;
window.pullPendingBackgroundReceipts = pullCloudPendingReceipts;

function startFirestoreRealtimeSync(user) {
  if (fbUnsubSnapshot) { fbUnsubSnapshot(); fbUnsubSnapshot = null; }
  const docRef = getFirestoreLedgerRef(user.uid);
  let firstSnap = true;

  fbUnsubSnapshot = docRef.onSnapshot(async snap => {
    const wasFirstSnap = firstSnap;
    if (!snap.exists) {
      if (wasFirstSnap) {
        firstSnap = false;
        pushToFirestoreNow(true);
        pullCloudPendingReceipts('firebase_ready');
      }
      return;
    }
    const data = snap.data() || {};
    const remoteTs = Number(data.updatedAt || 0);
    const isFromOtherDevice = data.updatedBy !== CLIENT_DEVICE_ID;
    const isNewer = remoteTs > fbLastRemoteTs;
    if ((wasFirstSnap || isFromOtherDevice) && isNewer && data.payload) {
      try {
        const parsed = JSON.parse(data.payload);
        if (data.chunked && Array.isArray(data.chunkKeys) && data.chunkKeys.length > 0) {
          const chunksCol = getFirestoreChunksCollection(user.uid);
          const chunkSnaps = await Promise.all(data.chunkKeys.map(ym => chunksCol.doc(ym).get()));
          const mergedTxs = [];
          chunkSnaps.forEach(cSnap => {
            if (cSnap.exists) {
              const cData = cSnap.data() || {};
              if (cData.transactions) {
                try {
                  const arr = JSON.parse(cData.transactions);
                  if (Array.isArray(arr)) mergedTxs.push(...arr);
                } catch (e) {}
              }
            }
          });
          parsed.transactions = mergedTxs;
        }
        isPullingCloud = true;
        PERSIST_KEYS.forEach(k => { if (parsed[k] !== undefined) state[k] = parsed[k]; });
        applySyncedApiKeys(data.apiKeys, isFromOtherDevice);
        fbLastRemoteTs = remoteTs;
        fbLastSyncTime = new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
        window.__fbLastSyncTime = fbLastSyncTime;
        try {
          const localPayload = pickPersistable(state);
          idbSaveState(localPayload);
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(localPayload)); } catch (e) {}
        } catch (e) {}
        if (typeof fillUnifiedApiInputs === 'function') fillUnifiedApiInputs();
        ensureMonthlySnapshot();
        renderApp();
        isPullingCloud = false;
        updateFirebaseAuthUI();
        if (window.updateHeroSyncBadge) window.updateHeroSyncBadge(false);
        showToast(wasFirstSnap ? `☁️ 已自動載入雲端帳本 (${fbLastSyncTime})` : `⚡ 已即時同步最新帳本 (${fbLastSyncTime})`);
      } catch (e) {
        isPullingCloud = false;
      }
    } else if (wasFirstSnap) {
      const keysUpdated = applySyncedApiKeys(data.apiKeys, false);
      fbLastRemoteTs = Math.max(fbLastRemoteTs, remoteTs);
      fbLastSyncTime = new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
      window.__fbLastSyncTime = fbLastSyncTime;
      if (keysUpdated) {
        if (typeof fillUnifiedApiInputs === 'function') fillUnifiedApiInputs();
        ensureMonthlySnapshot();
        renderApp();
      }
      updateFirebaseAuthUI();
      if (window.updateHeroSyncBadge) window.updateHeroSyncBadge(false);
    }
    if (firstSnap) {
      firstSnap = false;
      ensureMonthlySnapshot();
      pullCloudPendingReceipts('firebase_ready');
    }
  }, err => {
    console.warn('Firestore snapshot error:', err);
  });
}

document.getElementById('fbGoogleLoginBtn')?.addEventListener('click', async () => {
  if (!fbAuth) {
    setCloudStatus('雲端元件尚未載入完成，請檢查網路連線後重試', true);
    return;
  }
  setCloudStatus('正在開啟 Google 登入...', false);
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    await fbAuth.signInWithPopup(provider);
    cloudStatusMsg.classList.add('hidden');
    showToast('✨ Google 帳號登入成功，已開啟即時雲端同步！');
  } catch (err) {
    const code = err && err.code || '';
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
      try {
        await fbAuth.signInWithRedirect(provider);
      } catch (reErr) {
        setCloudStatus('登入失敗：' + (reErr.message || code), true);
      }
    } else if (code === 'auth/unauthorized-domain') {
      setCloudStatus('網域尚未放行：請到 Firebase Authentication → 設定 → 授權網域加入 adrenli.github.io', true);
    } else if (code !== 'auth/popup-closed-by-user') {
      setCloudStatus('Google 登入失敗：' + (err.message || code), true);
    } else {
      cloudStatusMsg.classList.add('hidden');
    }
  }
});

document.getElementById('fbForceSyncBtn')?.addEventListener('click', async () => {
  if (!fbCurrentUser) return;
  await pushToFirestoreNow(false);
});

document.getElementById('fbLogoutBtn')?.addEventListener('click', async () => {
  if (!fbAuth) return;
  if (fbUnsubSnapshot) { fbUnsubSnapshot(); fbUnsubSnapshot = null; }
  await fbAuth.signOut();
  fbLastSyncTime = '';
  window.__fbLastSyncTime = '';
  fbLastRemoteTs = 0;
  updateFirebaseAuthUI();
  if (window.updateHeroSyncBadge) window.updateHeroSyncBadge(false);
  showToast('已登出 Google 雲端帳號');
});

function setCloudStatus(text, isError = false) {
  if (!cloudStatusMsg) return;
  cloudStatusMsg.textContent = text;
  cloudStatusMsg.className = `text-[11px] rounded-xl px-3 py-2 ${isError ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`;
  cloudStatusMsg.classList.remove('hidden');
}
window.openCloudModalFromTab = () => {
  const pEl = document.getElementById('proxyUrlInput'); if (pEl) pEl.value = getProxyUrl();
  fillUnifiedApiInputs();
  if (cloudStatusMsg) cloudStatusMsg.classList.add('hidden');
  updateFirebaseAuthUI();
  cloudModal.classList.remove('hidden');
  scheduleLucideIcons();
};
let autoSyncTimer = null;
let isPullingCloud = false;
let isPushingCloud = false;
window.scheduleCloudAutoSync = () => {
  if (isPullingCloud) return;
  if (fbCurrentUser && fbDb) {
    clearTimeout(autoSyncTimer);
    autoSyncTimer = setTimeout(() => {
      autoSyncTimer = null;
      pushToFirestoreNow(true);
    }, 800);
  }
};
window.updateHeroSyncBadge = (syncing = false) => {
  const el = document.getElementById('heroCloudSyncBtn');
  if (!el) return;
  if (syncing) {
    el.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span><span>同步中</span>';
    return;
  }
  const bound = !!fbCurrentUser;
  const label = bound ? '已同步' : '未同步';
  const dotCls = bound ? 'bg-emerald-400' : 'bg-slate-400';
  el.innerHTML = `<span class="w-1.5 h-1.5 rounded-full ${dotCls}"></span><span>${label}</span>`;
};
window.triggerQuickCloudSync = async () => {
  if (fbCurrentUser) {
    await pushToFirestoreNow(false);
    return;
  }
  if (window.openCloudModalFromTab) window.openCloudModalFromTab();
};
document.getElementById('closeCloudModalBtn').addEventListener('click', () => {
  cloudModal.classList.add('hidden');
});
document.getElementById('saveProxyUrlBtn')?.addEventListener('click', () => {
  const val = (document.getElementById('proxyUrlInput')?.value || '').trim().replace(/\/+$/, '');
  try {
    if (val) localStorage.setItem('buckme_proxy_url', val);
    else localStorage.removeItem('buckme_proxy_url');
  } catch (e) {}
  if (typeof window.scheduleCloudAutoSync === 'function') window.scheduleCloudAutoSync();
  showToast(val ? (fbCurrentUser ? '☁️ 已綁定並同步雲端小秘書至個人雲端！' : '☁️ 已綁定雲端小秘書，可免金鑰使用 AI 與報價！') : '已清除雲端小秘書網址');
  renderApp();
});
window.openMonthlyPosterModal = () => {
const cvs = document.getElementById('monthlyPosterCanvas');
cvs.width = 720;
cvs.height = 1120;
const ctx = cvs.getContext('2d');
const { monthIncome, monthExpense, netWorth } = getTotals();
const base = state.baseCurrency || 'MOP';
const activeYm = getActiveMonthKey();
const [ymY, ymM] = activeYm.split('-');
const dark = !!(state.theme && state.theme.darkMode);
const sr = monthIncome > 0 ? Math.max(0, Math.min(100, Math.round(((monthIncome - monthExpense) / monthIncome) * 100))) : 0;
const monthNet = monthIncome - monthExpense;
const savedWish = convertCurrency(state.savedFromWishlistMOP || 0, 'MOP', base);
const nick = (state.theme?.nickname && state.theme.nickname.trim()) ? state.theme.nickname.trim() : '雄力';

const catMap = {};
let totalExpMonth = 0;
(state.transactions || []).filter(t => t.type === 'expense' && (t.date || '').startsWith(activeYm)).forEach(t => {
const v = convertTxAmount(t, base);
catMap[t.category] = (catMap[t.category] || 0) + v;
totalExpMonth += v;
});
const top3 = Object.entries(catMap).sort((a, b) => b[1] - a[1]).slice(0, 3);

const renderCard = (avatarImg) => {
// Full-bleed editorial gradient backdrop (no nested white-in-white frame!)
const bg = ctx.createLinearGradient(0, 0, 720, 1120);
if (dark) {
bg.addColorStop(0, '#1e1035'); bg.addColorStop(0.5, '#331757'); bg.addColorStop(1, '#140b26');
} else {
bg.addColorStop(0, '#ffd6ea'); bg.addColorStop(0.45, '#f6d8ff'); bg.addColorStop(1, '#e3e4ff');
}
ctx.fillStyle = bg; ctx.fillRect(0, 0, 720, 1120);

// Soft ambient aurora orbs
ctx.fillStyle = dark ? 'rgba(244,114,182,0.22)' : 'rgba(255,255,255,0.48)';
ctx.beginPath(); ctx.arc(620, 120, 210, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = dark ? 'rgba(139,92,246,0.22)' : 'rgba(244,114,182,0.18)';
ctx.beginPath(); ctx.arc(90, 980, 230, 0, Math.PI * 2); ctx.fill();

// Header: Buckie Avatar + Editorial Masthead + Month Pill
if (avatarImg) {
ctx.save();
ctx.beginPath(); ctx.arc(106, 112, 42, 0, Math.PI * 2); ctx.closePath(); ctx.clip();
ctx.drawImage(avatarImg, 64, 70, 84, 84);
ctx.restore();
ctx.strokeStyle = dark ? '#f9a8d4' : '#ffffff'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.arc(106, 112, 44, 0, Math.PI * 2); ctx.stroke();
}
const hx = avatarImg ? 168 : 64;
ctx.fillStyle = dark ? '#f9a8d4' : '#be185d';
ctx.font = '800 18px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText('BUCKME 7.0 · MONTHLY EDITION', hx, 98);
ctx.fillStyle = dark ? '#ffffff' : '#1e1b4b';
ctx.font = '800 34px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`${nick} 的理財月報`, hx, 140);

window.drawRoundedBox(ctx, 540, 86, 124, 46, 23);
ctx.fillStyle = dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.82)';
ctx.fill();
ctx.fillStyle = dark ? '#fbcfe8' : '#db2777';
ctx.font = '800 20px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.textAlign = 'center';
ctx.fillText(`${ymY}/${ymM}`, 602, 116);
ctx.textAlign = 'left';

// Hero Net Worth Card (High-contrast luminous glass)
window.drawRoundedBox(ctx, 56, 186, 608, 224, 34);
const heroG = ctx.createLinearGradient(56, 186, 664, 410);
if (dark) {
heroG.addColorStop(0, '#581c87'); heroG.addColorStop(0.55, '#7e22ce'); heroG.addColorStop(1, '#be185d');
} else {
heroG.addColorStop(0, '#ec4899'); heroG.addColorStop(0.55, '#d946ef'); heroG.addColorStop(1, '#8b5cf6');
}
ctx.fillStyle = heroG; ctx.fill();
ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2; ctx.stroke();

ctx.fillStyle = 'rgba(255,255,255,0.92)';
ctx.font = '700 19px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`實盤總淨資產 (${base})`, 92, 236);
ctx.fillStyle = '#ffffff';
ctx.font = '800 54px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(formatMoney(netWorth, base), 92, 304);

// High-contrast Net Balance pill
window.drawRoundedBox(ctx, 92, 330, 310, 48, 24);
ctx.fillStyle = 'rgba(15, 23, 42, 0.28)'; ctx.fill();
ctx.fillStyle = '#ffffff';
ctx.font = '800 20px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`本月結餘 ${monthNet >= 0 ? '+' : '-'}${formatMoney(Math.abs(monthNet), base)}`, 114, 361);

// Crisp Savings Rate Ring
const cx = 564, cy = 298, r = 58;
ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 12; ctx.stroke();
if (sr > 0) {
ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * (sr / 100)));
ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke();
} else {
ctx.beginPath(); ctx.arc(cx, cy - r, 6, 0, Math.PI * 2);
ctx.fillStyle = '#ffffff'; ctx.fill();
}
ctx.textAlign = 'center';
ctx.fillStyle = '#ffffff';
ctx.font = '800 30px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`${sr}%`, cx, cy + 7);
ctx.fillStyle = 'rgba(255,255,255,0.92)';
ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText('儲蓄率', cx, cy + 30);
ctx.textAlign = 'left';

// Income & Expense frosted glass pair
const pair = [
  { x: 56, t: '本月總收入', v: '+' + formatMoney(monthIncome, base), c: dark ? '#6ee7b7' : '#059669' },
  { x: 372, t: '本月總開支', v: '-' + formatMoney(monthExpense, base), c: dark ? '#fda4af' : '#e11d48' }
];
pair.forEach(p => {
  window.drawRoundedBox(ctx, p.x, 434, 292, 118, 28);
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.86)';
  ctx.fill();
  ctx.fillStyle = dark ? '#e9d5ff' : '#475569';
  ctx.font = '700 18px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
  ctx.fillText(p.t, p.x + 26, 474);
  ctx.fillStyle = p.c;
  ctx.font = '800 30px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
  ctx.fillText(p.v, p.x + 26, 522);
});

// Top 3 Spending Categories with generous spacing
window.drawRoundedBox(ctx, 56, 578, 608, 316, 30);
ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.88)';
ctx.fill();
ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
ctx.font = '800 22px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText('本月 Top 3 消費結構', 88, 624);

const barColors = ['#ec4899', '#8b5cf6', '#38bdf8'];
if (top3.length) {
  top3.forEach(([catName, amt], idx) => {
    const y = 674 + idx * 76;
    const pct = totalExpMonth > 0 ? Math.round((amt / totalExpMonth) * 100) : 0;
    ctx.fillStyle = dark ? '#f3e8ff' : '#1e293b';
    ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
    ctx.fillText(catName, 88, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
    ctx.font = '800 20px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
    ctx.fillText(`${formatMoney(amt, base)} (${pct}%)`, 632, y);
    ctx.textAlign = 'left';
    window.drawRoundedBox(ctx, 88, y + 18, 544, 16, 8);
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(236,72,153,0.13)';
    ctx.fill();
    window.drawRoundedBox(ctx, 88, y + 18, Math.max(22, Math.round(544 * (pct / 100))), 16, 8);
    ctx.fillStyle = barColors[idx % barColors.length];
    ctx.fill();
  });
} else {
  ctx.fillStyle = dark ? '#c4b5fd' : '#64748b';
  ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
  ctx.fillText('本月尚無支出紀錄，保持好節奏！', 88, 740);
}

// Wishlist & Brand Footer
window.drawRoundedBox(ctx, 56, 918, 608, 96, 26);
ctx.fillStyle = dark ? 'rgba(244,114,182,0.16)' : 'rgba(255,255,255,0.82)';
ctx.fill();
ctx.fillStyle = dark ? '#fbcfe8' : '#be185d';
ctx.font = '700 18px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText('48h 心願單冷靜省下', 88, 954);
ctx.fillStyle = dark ? '#ffffff' : '#0f172a';
ctx.font = '800 26px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(formatMoney(savedWish, base), 88, 992);
ctx.textAlign = 'right';
ctx.fillStyle = dark ? '#f9a8d4' : '#7c3aed';
ctx.font = '800 18px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`${getMascotName()}陪你穩穩累積自由 ✨`, 632, 976);
ctx.textAlign = 'left';

ctx.fillStyle = dark ? 'rgba(233,213,255,0.72)' : 'rgba(30,27,75,0.55)';
ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif';
ctx.fillText(`Buckme 7.0 · ${getLocalIsoDate()}`, 60, 1068);

window.presentPosterInModal(
  cvs.toDataURL('image/png'),
  `${ymY} 年 ${Number(ymM)} 月理財成就月報圖卡`,
  `Buckme_6.0_月報_${activeYm}.png`
);
};
const img = new Image();
img.onload = () => renderCard(img);
img.onerror = () => renderCard(null);
img.src = (state.theme && state.theme.avatarDataUrl) ? state.theme.avatarDataUrl : getMascotAvatarUrl();
};

document.getElementById('closePosterModalBtn')?.addEventListener('click', () => {
document.getElementById('posterModal').classList.add('hidden');
});
document.getElementById('downloadPosterBtn')?.addEventListener('click', async () => {
const img = document.getElementById('monthlyPosterImg');
if (!img || !img.src) return;
const fname = window.__activePosterFilename || `Buckme_6.0_${getLocalIsoDate()}.png`;
try {
const res = await fetch(img.src);
const blob = await res.blob();
const file = new File([blob], fname, { type: 'image/png' });
if (navigator.canShare && navigator.canShare({ files: [file] })) {
await navigator.share({ files: [file], title: 'Buckme 7.0 理財圖卡' });
showToast('✨ 已開啟系統分享選單');
return;
}
const blobUrl = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = blobUrl;
a.download = fname;
document.body.appendChild(a);
a.click();
a.remove();
setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
showToast('✨ 已下載圖卡（若 iPhone 未自動存檔，可直接長按圖片儲存）');
} catch (err) {
if (err && err.name === 'AbortError') return;
showToast('請長按上方圖片並選擇「儲存至照片」即可保存');
}
});
const themeModal = document.getElementById('themeModal');
let pendingAiTone = (state.theme && state.theme.aiTone) || 'gentle';
let pendingAvatarUrl = (state.theme && state.theme.avatarDataUrl) || '';
let pendingAvatarEmoji = (state.theme && state.theme.avatarEmoji) || '';
function refreshToneButtons() {
document.querySelectorAll('.ai-tone-btn').forEach(btn => {
const active = btn.dataset.aiTone === pendingAiTone;
btn.classList.toggle('bg-pink-500', active);
btn.classList.toggle('text-white', active);
btn.classList.toggle('border-pink-500', active);
});
}
function refreshAvatarPreview() {
const box = document.getElementById('themeAvatarPreview');
if (!box) return;
if (pendingAvatarUrl) {
box.innerHTML = `<img src="${pendingAvatarUrl}" alt="頭像預覽" class="w-full h-full object-cover" />`;
} else if (pendingAvatarEmoji) {
box.innerHTML = `<span class="text-2xl">${pendingAvatarEmoji}</span>`;
} else {
box.innerHTML = '<i data-lucide="user-round" class="w-6 h-6"></i>';
}
}
window.openThemeModalFromTab = () => {
pendingAiTone = (state.theme && state.theme.aiTone) || 'gentle';
pendingAvatarUrl = (state.theme && state.theme.avatarDataUrl) || '';
pendingAvatarEmoji = (state.theme && state.theme.avatarEmoji) || '';
document.getElementById('customNicknameInput').value = (state.theme && state.theme.nickname) || '';
document.getElementById('billingDayInput').value = (state.theme && state.theme.billingCycleDay) || 1;
refreshToneButtons();
refreshAvatarPreview();
themeModal.classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('closeThemeModalBtn').addEventListener('click', () => {
themeModal.classList.add('hidden');
});
document.querySelectorAll('.ai-tone-btn').forEach(btn => {
btn.addEventListener('click', () => {
pendingAiTone = btn.dataset.aiTone;
refreshToneButtons();
});
});
document.getElementById('avatarUploadInput').addEventListener('change', e => {
const file = e.target.files && e.target.files[0];
if (!file) return;
const reader = new FileReader();
reader.onload = ev => {
const img = new Image();
img.onload = () => {
const cvs = document.createElement('canvas');
cvs.width = 128;
cvs.height = 128;
const ctx = cvs.getContext('2d');
const minSide = Math.min(img.width, img.height);
const sx = (img.width - minSide) / 2;
const sy = (img.height - minSide) / 2;
ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, 128, 128);
pendingAvatarUrl = cvs.toDataURL('image/jpeg', 0.82);
refreshAvatarPreview();
};
img.src = ev.target.result;
};
reader.readAsDataURL(file);
e.target.value = '';
});
document.getElementById('clearAvatarBtn').addEventListener('click', () => {
pendingAvatarUrl = '';
pendingAvatarEmoji = '';
refreshAvatarPreview();
scheduleLucideIcons();
});
document.querySelectorAll('.emoji-avatar-btn').forEach(btn => {
btn.addEventListener('click', () => {
pendingAvatarUrl = '';
pendingAvatarEmoji = btn.dataset.emojiAvatar || '🐰';
refreshAvatarPreview();
});
});
document.getElementById('saveThemeBtn').addEventListener('click', () => {
state.theme.nickname = document.getElementById('customNicknameInput').value.trim();
state.theme.billingCycleDay = Math.min(28, Math.max(1, parseInt(document.getElementById('billingDayInput').value, 10) || 1));
state.theme.aiTone = pendingAiTone;
state.theme.avatarDataUrl = pendingAvatarUrl;
state.theme.avatarEmoji = pendingAvatarEmoji;
themeModal.classList.add('hidden');
showToast('已儲存個人設定 ✨');
renderApp();
});
let activeDetailAccId = null;
let editingBankAccId = null;
function refreshBankAccColorPills() {
const cur = document.getElementById('bankAccColor')?.value || 'pink';
document.querySelectorAll('.acc-color-btn').forEach(btn => {
const act = btn.dataset.accColor === cur;
btn.classList.toggle('ring-2', act);
btn.classList.toggle('ring-pink-400', act);
});
}
window.openBankAccountModal = (accId = null) => {
const acc = accId ? (state.accounts || []).find(a => a.id === accId) : null;
editingBankAccId = acc ? acc.id : null;
document.getElementById('bankAccModalTitle').textContent = acc ? '編輯銀行帳戶' : '新增銀行帳戶';
document.getElementById('bankAccBank').value = acc ? (acc.bank || '') : '';
document.getElementById('bankAccLast4').value = acc ? (acc.last4 || '') : '';
document.getElementById('bankAccName').value = acc ? (acc.name || '') : '';
document.getElementById('bankAccCurr').value = acc ? (acc.currency || 'MOP') : (state.baseCurrency || 'MOP');
document.getElementById('bankAccBal').value = acc ? acc.balance : 0;
document.getElementById('bankAccColor').value = acc ? (acc.color || 'pink') : 'pink';
document.getElementById('deleteBankAccBtn').classList.toggle('hidden', !acc);
refreshBankAccColorPills();
document.getElementById('bankAccountModal').classList.remove('hidden');
scheduleLucideIcons();
};
const updateAccCalibratePreview = () => {
const acc = (state.accounts || []).find(a => a.id === activeDetailAccId);
const inp = document.getElementById('accCalibrateInput');
const prevEl = document.getElementById('accCalibrateDiffPreview');
if (!acc || !inp || !prevEl) return;
const rawVal = String(inp.value || '').trim();
if (!rawVal) {
prevEl.textContent = '輸入銀行目前餘額即時計算差額';
prevEl.className = 'text-[10px] font-bold tabular-nums text-slate-400';
return;
}
const target = parseFloat(rawVal);
if (!Number.isFinite(target)) {
prevEl.textContent = '請輸入有效數字';
prevEl.className = 'text-[10px] font-bold tabular-nums text-rose-500';
return;
}
const diff = Number((Number(target.toFixed(2)) - Number(acc.balance || 0)).toFixed(2));
if (Math.abs(diff) < 0.005) {
prevEl.textContent = '與帳面餘額完全一致';
prevEl.className = 'text-[10px] font-bold tabular-nums text-emerald-600';
} else {
prevEl.textContent = `差額 ${diff > 0 ? '+' : '-'}${formatMoney(Math.abs(diff), acc.currency)}`;
prevEl.className = `text-[10px] font-bold tabular-nums ${diff > 0 ? 'text-emerald-600' : 'text-rose-500'}`;
}
};
window.applyAccountCalibration = () => {
const acc = (state.accounts || []).find(a => a.id === activeDetailAccId);
const inp = document.getElementById('accCalibrateInput');
if (!acc || !inp) return;
const rawVal = String(inp.value || '').trim();
const target = parseFloat(rawVal);
if (!rawVal || !Number.isFinite(target)) {
showToast('請先輸入銀行目前的真實餘額');
inp.focus();
return;
}
const oldBal = Number(Number(acc.balance || 0).toFixed(2));
const newBal = Number(target.toFixed(2));
const diff = Number((newBal - oldBal).toFixed(2));
if (Math.abs(diff) < 0.005) {
showToast(`「${acc.name}」目前餘額已與真實金額一致 ✨`);
return;
}
acc.balance = newBal;
const now = new Date();
const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
state.transactions = Array.isArray(state.transactions) ? state.transactions : [];
state.transactions.unshift({
id: 'cal_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
type: 'transfer',
isCalibration: true,
calibrationDelta: diff,
amount: Number(Math.abs(diff).toFixed(2)),
currency: acc.currency,
category: '餘額校準',
date: getLocalIsoDate(),
time: timeStr,
note: `餘額校準（${formatMoney(oldBal, acc.currency)} → ${formatMoney(newBal, acc.currency)}）`,
moodTag: '',
accountId: acc.id,
methodLabel: acc.name,
lockedRates: { ...(state.rates || {}), hkdParity: !!state.hkdParityMode }
});
saveStateToStorage();
renderApp();
window.openAccountDetailModal(acc.id);
triggerHaptic(12);
if (typeof launchSparkleBurst === 'function') launchSparkleBurst();
showToast(`⚖️ 已校準「${acc.name}」為 ${formatMoney(newBal, acc.currency)}（差額 ${diff > 0 ? '+' : '-'}${formatMoney(Math.abs(diff), acc.currency)}）`);
};
window.openAccountDetailModal = (accId) => {
const acc = (state.accounts || []).find(a => a.id === accId);
if (!acc) return;
activeDetailAccId = acc.id;
const base = state.baseCurrency || 'MOP';
document.getElementById('accDetailBankBadge').textContent = acc.bank || '銀行帳戶';
document.getElementById('accDetailLast4').textContent = acc.last4 ? `•••• ${acc.last4}` : '';
document.getElementById('accDetailTitle').textContent = acc.name;
document.getElementById('accDetailBalance').textContent = formatMoney(acc.balance, acc.currency);
document.getElementById('accDetailEquiv').textContent = acc.currency !== base ? `≈ ${formatMoney(convertCurrency(acc.balance, acc.currency, base), base)}` : '';
document.getElementById('accDetailCurrPill').textContent = acc.currency;
const calInp = document.getElementById('accCalibrateInput');
if (calInp) {
calInp.value = '';
calInp.placeholder = `目前帳面 ${Number(acc.balance || 0).toFixed(2)}，輸入真實餘額`;
}
updateAccCalibratePreview();
const listEl = document.getElementById('accDetailTxList');
const relTx = (state.transactions || []).filter(t => t.accountId === acc.id || (t.methodLabel && t.methodLabel.includes(acc.name))).slice(0, 6);
listEl.innerHTML = relTx.length ? relTx.map(tx => {
const isExp = tx.type === 'expense';
const isCal = !!(tx.isCalibration || tx.category === '餘額校準');
const isTrf = tx.type === 'transfer';
const calPos = (Number(tx.calibrationDelta) || 0) >= 0;
const amtColor = isCal ? (calPos ? 'text-emerald-600' : 'text-rose-500') : (isTrf ? 'text-indigo-600' : (isExp ? 'text-slate-900' : 'text-emerald-600'));
const amtSign = isCal ? (calPos ? '+' : '-') : (isTrf ? '' : (isExp ? '-' : '+'));
return `<div class="py-2 flex items-center justify-between text-xs gap-2">
<div class="min-w-0">
<div class="font-semibold text-slate-800 truncate">${tx.note || tx.category}</div>
<div class="text-[10px] text-slate-400">${tx.date}${tx.time ? ` ${tx.time}` : ''} · ${tx.category}</div>
</div>
<span class="font-bold tabular-nums shrink-0 ${amtColor}">${amtSign}${formatMoney(tx.amount, tx.currency)}</span>
</div>`;
}).join('') : '<div class="py-4 text-center text-[11px] text-slate-400">此帳戶尚無交易流水</div>';
document.getElementById('accountDetailModal').classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('accCalibrateInput')?.addEventListener('input', updateAccCalibratePreview);
document.getElementById('accCalibrateInput')?.addEventListener('keydown', e => {
if (e.key === 'Enter') {
e.preventDefault();
window.applyAccountCalibration && window.applyAccountCalibration();
}
});
document.getElementById('accCalibrateApplyBtn')?.addEventListener('click', () => {
window.applyAccountCalibration && window.applyAccountCalibration();
});
document.getElementById('closeAccountDetailBtn')?.addEventListener('click', () => {
document.getElementById('accountDetailModal')?.classList.add('hidden');
});
document.getElementById('closeBankAccBtn')?.addEventListener('click', () => {
document.getElementById('bankAccountModal')?.classList.add('hidden');
});
document.getElementById('accDetailQuickTxBtn')?.addEventListener('click', () => {
document.getElementById('accountDetailModal')?.classList.add('hidden');
const acc = (state.accounts || []).find(a => a.id === activeDetailAccId);
openQuickAddModal({ type: 'expense', currency: acc ? acc.currency : state.baseCurrency });
});
document.getElementById('accDetailTransferBtn')?.addEventListener('click', () => {
document.getElementById('accountDetailModal')?.classList.add('hidden');
window.openTransferModal && window.openTransferModal();
});
document.getElementById('accDetailEditBtn')?.addEventListener('click', () => {
document.getElementById('accountDetailModal')?.classList.add('hidden');
window.openBankAccountModal(activeDetailAccId);
});
document.querySelectorAll('[data-bank-preset]').forEach(btn => {
btn.addEventListener('click', () => {
const b = btn.dataset.bankPreset || '';
document.getElementById('bankAccBank').value = b;
const nameEl = document.getElementById('bankAccName');
if (nameEl && !nameEl.value.trim()) nameEl.value = b + ' 帳戶';
});
});
document.querySelectorAll('.acc-color-btn').forEach(btn => {
btn.addEventListener('click', () => {
document.getElementById('bankAccColor').value = btn.dataset.accColor || 'pink';
refreshBankAccColorPills();
});
});
document.getElementById('deleteBankAccBtn')?.addEventListener('click', () => {
if (!editingBankAccId) return;
if ((state.accounts || []).length <= 1) {
showToast('至少需保留 1 個銀行帳戶');
return;
}
state.accounts = state.accounts.filter(a => a.id !== editingBankAccId);
document.getElementById('bankAccountModal').classList.add('hidden');
showToast('已刪除該銀行帳戶');
renderApp();
});
document.getElementById('bankAccountForm')?.addEventListener('submit', e => {
e.preventDefault();
const bank = document.getElementById('bankAccBank').value.trim();
const last4 = document.getElementById('bankAccLast4').value.trim();
const name = document.getElementById('bankAccName').value.trim();
const currency = document.getElementById('bankAccCurr').value;
const balance = parseFloat(document.getElementById('bankAccBal').value) || 0;
const color = document.getElementById('bankAccColor').value || 'pink';
if (!name) return;
if (editingBankAccId) {
const acc = state.accounts.find(a => a.id === editingBankAccId);
if (acc) {
acc.bank = bank; acc.last4 = last4; acc.name = name;
acc.currency = currency; acc.balance = Number(balance.toFixed(2)); acc.color = color;
showToast(`已更新帳戶「${name}」`);
}
} else {
state.accounts.push({ id: 'acc_' + Date.now(), bank, last4, name, currency, balance: Number(balance.toFixed(2)), color });
showToast(`已新增帳戶「${name}」`);
}
editingBankAccId = null;
document.getElementById('bankAccountModal').classList.add('hidden');
renderApp();
});
function refreshTransferQuote() {
const fromId = document.getElementById('transferFromAcc')?.value;
const toId = document.getElementById('transferToAcc')?.value;
const fromAcc = (state.accounts || []).find(a => a.id === fromId);
const toAcc = (state.accounts || []).find(a => a.id === toId);
const hintEl = document.getElementById('transferRateHint');
const amtEl = document.getElementById('transferAmount');
const toAmtEl = document.getElementById('transferToAmount');
const prevEl = document.getElementById('transferBalancePreview');
if (!fromAcc || !toAcc || !hintEl || !amtEl || !toAmtEl) return;
const amt = parseFloat(amtEl.value) || 0;
let toVal = 0;
if (fromAcc.currency === toAcc.currency) {
hintEl.textContent = toAcc.balance < 0
  ? `💳 此為還款轉帳，不重複計入支出（同時減少現金與「${toAcc.name}」透支負債）`
  : `同幣別互轉 (${fromAcc.currency}) 1:1 免匯差 · 內部調撥不計消費`;
toVal = amt > 0 ? Number(amt.toFixed(2)) : 0;
if (amt > 0) toAmtEl.value = toVal;
else toAmtEl.value = '';
} else {
const unitRate = convertCurrency(1, fromAcc.currency, toAcc.currency);
hintEl.textContent = toAcc.balance < 0
  ? `💳 跨幣別還款轉帳（1 ${fromAcc.currency} ≈ ${unitRate.toFixed(4)} ${toAcc.currency}），不重複計入支出`
  : `即時參考匯率：1 ${fromAcc.currency} ≈ ${unitRate.toFixed(4)} ${toAcc.currency}`;
toVal = amt > 0 ? Number(convertCurrency(amt, fromAcc.currency, toAcc.currency).toFixed(2)) : 0;
if (amt > 0) toAmtEl.value = toVal;
else toAmtEl.value = '';
}
hintEl.className = toAcc.balance < 0
  ? 'text-[11px] text-indigo-700 bg-indigo-50 border border-indigo-200/80 rounded-2xl px-3 py-2 font-bold'
  : 'text-[11px] text-slate-600 bg-slate-50 rounded-2xl px-3 py-2 font-semibold';
if (prevEl) {
const afterFrom = Number((fromAcc.balance - amt).toFixed(2));
const afterTo = Number((toAcc.balance + toVal).toFixed(2));
const overdraw = afterFrom < 0;
prevEl.innerHTML = `
<div class="flex items-center justify-between gap-2 tabular-nums">
<span class="text-slate-500 truncate">轉出（${fromAcc.name}）</span>
<span class="font-bold shrink-0"><span class="text-slate-600">${formatMoney(fromAcc.balance, fromAcc.currency)}</span> → <span class="${overdraw ? 'text-rose-600' : 'text-amber-600'}">${formatMoney(afterFrom, fromAcc.currency)}</span></span>
</div>
<div class="flex items-center justify-between gap-2 tabular-nums">
<span class="text-slate-500 truncate">轉入（${toAcc.name}）</span>
<span class="font-bold shrink-0"><span class="text-slate-600">${formatMoney(toAcc.balance, toAcc.currency)}</span> → <span class="text-emerald-600">${formatMoney(afterTo, toAcc.currency)}</span></span>
</div>
`;
}
}
window.openTransferModal = (opts = {}) => {
const accs = state.accounts || [];
if (accs.length < 2) {
showToast('請先點首頁「+ 銀行帳戶」新增第 2 個帳戶（如 MPay 或儲蓄戶口）即可互轉 ✨');
return;
}
const fromSel = document.getElementById('transferFromAcc');
const toSel = document.getElementById('transferToAcc');
const optsHtml = accs.map(a => `<option value="${a.id}">${a.name}（餘 ${formatMoney(a.balance, a.currency)}）</option>`).join('');
fromSel.innerHTML = optsHtml;
toSel.innerHTML = optsHtml;
const posIdx = accs.findIndex(a => a.balance > 0);
const negIdx = accs.findIndex(a => a.balance < 0);
if (opts && opts.toAccId && accs.some(a => a.id === opts.toAccId)) {
toSel.value = opts.toAccId;
const altFrom = accs.find(a => a.id !== opts.toAccId && a.balance > 0) || accs.find(a => a.id !== opts.toAccId);
if (altFrom) fromSel.value = altFrom.id;
} else {
fromSel.selectedIndex = posIdx !== -1 ? posIdx : 0;
toSel.selectedIndex = (negIdx !== -1 && negIdx !== fromSel.selectedIndex) ? negIdx : (fromSel.selectedIndex === 0 ? 1 : 0);
}
const routesBox = document.getElementById('transferQuickRoutes');
if (routesBox) {
const pairs = [];
for (let i = 0; i < accs.length && pairs.length < 4; i++) {
for (let j = 0; j < accs.length && pairs.length < 4; j++) {
if (i !== j) pairs.push([accs[i], accs[j]]);
}
}
routesBox.innerHTML = pairs.map(([a, b]) => `
<button type="button" data-trf-pair-from="${a.id}" data-trf-pair-to="${b.id}" class="tap-scale shrink-0 px-2.5 py-1 rounded-full bg-[#fff9fb] hover:bg-pink-50 border border-pink-100 text-[10px] font-bold text-slate-700 transition">
⚡ ${a.name.slice(0, 6)} → ${b.name.slice(0, 6)}
</button>
`).join('');
routesBox.querySelectorAll('[data-trf-pair-from]').forEach(btn => {
btn.addEventListener('click', () => {
fromSel.value = btn.dataset.trfPairFrom;
toSel.value = btn.dataset.trfPairTo;
refreshTransferQuote();
});
});
}
document.getElementById('transferAmount').value = '';
document.getElementById('transferToAmount').value = '';
document.getElementById('transferNote').value = '';
refreshTransferQuote();
document.getElementById('transferModal').classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('closeTransferBtn')?.addEventListener('click', () => {
document.getElementById('transferModal')?.classList.add('hidden');
});
document.getElementById('swapTransferAccsBtn')?.addEventListener('click', () => {
const fromSel = document.getElementById('transferFromAcc');
const toSel = document.getElementById('transferToAcc');
if (!fromSel || !toSel) return;
const tmp = fromSel.value;
fromSel.value = toSel.value;
toSel.value = tmp;
refreshTransferQuote();
});
document.getElementById('transferMaxAmtBtn')?.addEventListener('click', () => {
const fromId = document.getElementById('transferFromAcc')?.value;
const fromAcc = (state.accounts || []).find(a => a.id === fromId);
const amtEl = document.getElementById('transferAmount');
if (fromAcc && amtEl && fromAcc.balance > 0) {
amtEl.value = Number(fromAcc.balance.toFixed(2));
refreshTransferQuote();
} else {
showToast('轉出帳戶目前沒有可轉出餘額');
}
});
document.getElementById('transferFromAcc')?.addEventListener('change', refreshTransferQuote);
document.getElementById('transferToAcc')?.addEventListener('change', refreshTransferQuote);
document.getElementById('transferAmount')?.addEventListener('input', refreshTransferQuote);
document.getElementById('transferForm')?.addEventListener('submit', e => {
e.preventDefault();
const fromId = document.getElementById('transferFromAcc').value;
const toId = document.getElementById('transferToAcc').value;
if (fromId === toId) {
showToast('轉出與轉入帳戶不能相同喔');
return;
}
const fromAcc = state.accounts.find(a => a.id === fromId);
const toAcc = state.accounts.find(a => a.id === toId);
const fromAmt = parseFloat(document.getElementById('transferAmount').value);
const toAmt = parseFloat(document.getElementById('transferToAmount').value);
if (!fromAcc || !toAcc || !fromAmt || fromAmt <= 0 || !toAmt || toAmt <= 0) return;
const prevFrom = fromAcc.balance;
const prevTo = toAcc.balance;
const isRepayTransfer = prevTo < 0;
fromAcc.balance = Number((fromAcc.balance - fromAmt).toFixed(2));
toAcc.balance = Number((toAcc.balance + toAmt).toFixed(2));
const note = document.getElementById('transferNote').value.trim() || (isRepayTransfer ? `還款轉帳：${fromAcc.name} → ${toAcc.name}` : `${fromAcc.name} → ${toAcc.name}`);
const trfId = 'trf_' + Date.now();
state.transactions.unshift({
id: trfId,
type: 'transfer',
amount: fromAmt,
currency: fromAcc.currency,
category: isRepayTransfer ? '還款轉帳' : '帳戶轉帳',
date: getLocalIsoDate(),
note: fromAcc.currency === toAcc.currency ? note : `${note} (換匯 +${formatMoney(toAmt, toAcc.currency)})`,
accountId: fromAcc.id,
toAccountId: toAcc.id,
toAmount: toAmt,
isRepaymentTransfer: isRepayTransfer,
methodLabel: `${fromAcc.name} → ${toAcc.name}`,
lockedRates: { ...(state.rates || {}), hkdParity: !!state.hkdParityMode }
});
document.getElementById('transferModal').classList.add('hidden');
launchSparkleBurst();
triggerHaptic(15);
saveStateToStorage();
renderApp();
showToast(
  isRepayTransfer
    ? `💳 已還款轉帳 ${formatMoney(fromAmt, fromAcc.currency)} →「${toAcc.name}」（不計支出）`
    : `⇄ 已互轉 ${formatMoney(fromAmt, fromAcc.currency)} 至「${toAcc.name}」`,
  () => {
    state.transactions = state.transactions.filter(t => t.id !== trfId);
    fromAcc.balance = prevFrom;
    toAcc.balance = prevTo;
    saveStateToStorage();
    renderApp();
    showToast('✨ 已復原該筆轉帳與帳戶餘額');
  }
);
});
document.getElementById('sidebarQuickAddBtn')?.addEventListener('click', () => {
triggerHaptic(12);
openQuickAddModal();
});
const securityModal = document.getElementById('securityModal');
const lockScreen = document.getElementById('lockScreen');
function refreshFaceIdUi() {
const bound = !!(state.security && state.security.webauthnCredId);
const stTxt = document.getElementById('faceIdStatusText');
const pill = document.getElementById('faceIdStatePill');
const rmBtn = document.getElementById('removeFaceIdBtn');
const setupBtn = document.getElementById('setupFaceIdBtn');
if (stTxt) stTxt.textContent = bound ? '已綁定本機指紋／臉部生物辨識，解鎖更快速' : '尚未綁定本機生物辨識（需於 HTTPS 網頁或獨立 App 啟用）';
if (pill) {
pill.textContent = bound ? '已綁定' : '未綁定';
pill.className = bound
  ? 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 shrink-0 whitespace-nowrap'
  : 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-slate-500 border border-purple-100 shrink-0 whitespace-nowrap';
}
if (rmBtn) rmBtn.classList.toggle('hidden', !bound);
if (setupBtn) setupBtn.innerHTML = `<i data-lucide="fingerprint" class="w-3.5 h-3.5"></i><span>${bound ? '重新綁定生物辨識' : '綁定 / 啟用生物辨識'}</span>`;
scheduleLucideIcons();
}
async function verifyFaceIdUnlock() {
if (!state.security || !state.security.webauthnCredId || !window.PublicKeyCredential || !navigator.credentials) {
showToast('此裝置或環境不支援生物辨識，請使用 PIN 碼解鎖');
return;
}
try {
const rawId = Uint8Array.from(atob(state.security.webauthnCredId), c => c.charCodeAt(0));
const challenge = crypto.getRandomValues(new Uint8Array(32));
const assertion = await navigator.credentials.get({
publicKey: {
challenge,
allowCredentials: [{ id: rawId, type: 'public-key' }],
userVerification: 'required',
timeout: 60000
}
});
if (assertion) {
lockScreen.classList.add('hidden');
showToast('🔓 生物辨識驗證成功');
}
} catch (err) {
showToast('生物辨識未完成驗證，可改用 4 位數 PIN 碼解鎖');
}
}
function showLockScreen() {
document.getElementById('unlockPinInput').value = '';
document.getElementById('unlockErrorMsg').classList.add('hidden');
const faceBtn = document.getElementById('unlockFaceIdBtn');
const hasFace = !!(state.security && state.security.webauthnCredId);
if (faceBtn) faceBtn.classList.toggle('hidden', !hasFace);
lockScreen.classList.remove('hidden');
scheduleLucideIcons();
}
window.openSecurityModalFromTab = () => {
document.getElementById('lockEnabledToggle').checked = !!(state.security && state.security.lockEnabled);
document.getElementById('pinInput').value = (state.security && state.security.pin) || '';
refreshFaceIdUi();
securityModal.classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('closeSecurityModalBtn').addEventListener('click', () => {
securityModal.classList.add('hidden');
});
document.getElementById('setupFaceIdBtn')?.addEventListener('click', async () => {
if (!window.PublicKeyCredential || !navigator.credentials) {
showToast('請在 HTTPS 網頁或已安裝的獨立 App 中開啟以啟用生物辨識');
return;
}
try {
const challenge = crypto.getRandomValues(new Uint8Array(32));
const userId = crypto.getRandomValues(new Uint8Array(16));
const cred = await navigator.credentials.create({
publicKey: {
challenge,
rp: { name: 'Buckme 個人理財' },
user: { id: userId, name: (state.theme && state.theme.nickname) || 'buckme', displayName: (state.theme && state.theme.nickname) || 'Buckme User' },
pubKeyCredParams: [{ alg: -7, type: 'public-key' }, { alg: -257, type: 'public-key' }],
authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' },
timeout: 60000
}
});
if (cred && cred.rawId) {
const b64Id = btoa(String.fromCharCode(...new Uint8Array(cred.rawId)));
state.security = { ...(state.security || {}), webauthnCredId: b64Id };
saveStateToStorage();
refreshFaceIdUi();
showToast('✅ 生物辨識已綁定成功！請同時保留 4 位數備用 PIN 碼');
renderApp();
}
} catch (err) {
showToast('無法於目前視窗啟用生物辨識，部署至 HTTPS 或桌面 App 即可使用');
}
});
document.getElementById('removeFaceIdBtn')?.addEventListener('click', () => {
state.security = { ...(state.security || {}), webauthnCredId: '' };
saveStateToStorage();
refreshFaceIdUi();
showToast('已解除生物辨識綁定');
renderApp();
});
const renderMerchantRulesList = () => {
const listEl = document.getElementById('merchantRulesList');
const footEl = document.getElementById('merchantRulesCountFoot');
const catSel = document.getElementById('newMerchantCatSelect');
if (catSel) {
const allCats = [...getExpenseCategoryObjs().map(c => c.name), ...getIncomeCategoryObjs().map(c => c.name)];
const curVal = catSel.value;
catSel.innerHTML = allCats.map(c => `<option value="${c}">${c}</option>`).join('');
if (curVal && allCats.includes(curVal)) catSel.value = curVal;
}
const rules = (state.merchantCatRules && typeof state.merchantCatRules === 'object') ? state.merchantCatRules : {};
const entries = Object.entries(rules);
if (footEl) footEl.textContent = `共 ${entries.length} 條記憶規則`;
if (!listEl) return;
if (!entries.length) {
listEl.innerHTML = '<div class="py-8 text-center text-xs text-slate-400">尚未建立商戶自動分類記憶<br/><span class="text-[10px]">記帳時修改分類會自動記住，或直接於上方新增 ✨</span></div>';
return;
}
listEl.innerHTML = entries.map(([k, cat]) => `
<div class="py-2.5 flex items-center justify-between gap-2">
<div class="min-w-0 flex items-center gap-2">
<span class="text-xs font-extrabold text-slate-900 truncate">${k}</span>
<span class="text-[10px] text-slate-400 shrink-0">→</span>
<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-50 text-pink-600 border border-pink-100 shrink-0">${cat}</span>
</div>
<button type="button" data-del-merchant-rule="${k.replace(/"/g, '&quot;')}" class="tap-scale p-1.5 rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition shrink-0" title="刪除此記憶規則">
<i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
</button>
</div>
`).join('');
listEl.querySelectorAll('[data-del-merchant-rule]').forEach(btn => {
btn.addEventListener('click', () => {
const rk = btn.dataset.delMerchantRule;
if (!rk || !state.merchantCatRules) return;
const prevCat = state.merchantCatRules[rk];
delete state.merchantCatRules[rk];
saveStateToStorage();
renderMerchantRulesList();
renderApp();
showToast(`已移除「${rk}」分類記憶`, () => {
state.merchantCatRules = state.merchantCatRules || {};
state.merchantCatRules[rk] = prevCat;
saveStateToStorage();
renderMerchantRulesList();
renderApp();
showToast('✨ 已復原商戶記憶規則');
});
});
});
scheduleLucideIcons();
};
window.openMerchantRulesModal = () => {
renderMerchantRulesList();
document.getElementById('merchantRulesModal')?.classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('closeMerchantRulesModalBtn')?.addEventListener('click', () => {
document.getElementById('merchantRulesModal')?.classList.add('hidden');
});
document.getElementById('addMerchantRuleForm')?.addEventListener('submit', e => {
e.preventDefault();
const inp = document.getElementById('newMerchantKeyInput');
const sel = document.getElementById('newMerchantCatSelect');
const rawKey = String(inp?.value || '').trim();
const cat = String(sel?.value || '').trim();
if (!rawKey || !cat) return;
rememberMerchantCategory(rawKey, cat);
if (inp) inp.value = '';
saveStateToStorage();
renderMerchantRulesList();
renderApp();
triggerHaptic(12);
showToast(`✨ 已新增規則：「${rawKey}」→ ${cat}`);
});
document.getElementById('clearAllMerchantRulesBtn')?.addEventListener('click', () => {
const prev = { ...(state.merchantCatRules || {}) };
if (!Object.keys(prev).length) {
showToast('目前沒有可清除的商戶記憶規則');
return;
}
state.merchantCatRules = {};
saveStateToStorage();
renderMerchantRulesList();
renderApp();
showToast('已清除所有商戶自動分類記憶', () => {
state.merchantCatRules = prev;
saveStateToStorage();
renderMerchantRulesList();
renderApp();
showToast('✨ 已復原全部商戶記憶規則');
});
});
// Module 1 Modals: Macau Payroll Rules & Extra Income Confirmation
window.openPayrollRulesModal = () => {
const cfg = getMacauPayrollCfg();
const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
const setC = (id, b) => { const el = document.getElementById(id); if (el) el.checked = !!b; };
setV('prBase2026', cfg.baseSalary2026);
setV('prAnnualRaise', cfg.annualRaiseMop);
setV('prFssFixed', cfg.fssFixedMop);
setV('prCpfEmpPct', Math.round((Number(cfg.cpfEmpRate ?? 0.05) * 100) * 10) / 10);
setV('prDebtBaselineMop', Number(cfg.debtClearBaselineMop ?? 33496.60));
setV('prExpFamPre', cfg.expFamilyPre);
setV('prExpFamPost', cfg.expFamilyPost);
setV('prExpFoodPost', cfg.expFoodPost);
setV('prExpTelecom', cfg.expTelecom);
setV('prExpCardDebt', cfg.expCardDebt);
setV('prExpCousinDebt', cfg.expCousinDebt);
setV('prExpPhoneInst', cfg.expPhoneInst);
setC('prCnyEnabled', cfg.cnyBonusEnabled !== false);
setV('prCnyOverride', cfg.cnyBonusOverrideMop || '');
setC('prCashShareEnabled', cfg.cashShareEnabled !== false);
setV('prCashShareMop', cfg.cashShareMop);
setC('prDisabilityEnabled', cfg.disabilityEnabled !== false);
setV('prDisabilityMop', cfg.disabilityMop);
document.getElementById('payrollRulesModal')?.classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('closePayrollRulesModalBtn')?.addEventListener('click', () => {
document.getElementById('payrollRulesModal')?.classList.add('hidden');
});
document.getElementById('prDisNormalBtn')?.addEventListener('click', () => {
const el = document.getElementById('prDisabilityMop');
if (el) el.value = 10000;
});
document.getElementById('prDisSpecialBtn')?.addEventListener('click', () => {
const el = document.getElementById('prDisabilityMop');
if (el) el.value = 20000;
});
document.getElementById('resetPayrollRulesBtn')?.addEventListener('click', () => {
const keepLog = { ...((state.macauPayrollCfg && state.macauPayrollCfg.postedLog) || {}) };
const keepDismissed = { ...((state.macauPayrollCfg && state.macauPayrollCfg.dismissedLog) || {}) };
state.macauPayrollCfg = {
...DEFAULT_MACAU_PAYROLL_CFG,
postedLog: keepLog,
dismissedLog: keepDismissed
};
saveStateToStorage();
window.openPayrollRulesModal();
renderApp();
showToast('🇲🇴 已恢復澳門薪資與 3 階段收支預設值');
});
document.getElementById('payrollRulesForm')?.addEventListener('submit', e => {
e.preventDefault();
const cfg = getMacauPayrollCfg();
const num = (id, fb) => {
const raw = document.getElementById(id)?.value;
const v = parseFloat(raw);
return Number.isFinite(v) && v >= 0 ? v : fb;
};
const chk = (id) => !!document.getElementById(id)?.checked;
cfg.baseSalary2026 = num('prBase2026', 11700);
cfg.annualRaiseMop = num('prAnnualRaise', 500);
cfg.fssFixedMop = num('prFssFixed', 30);
cfg.cpfEmpRate = Math.min(20, num('prCpfEmpPct', 5)) / 100;
cfg.debtClearBaselineMop = num('prDebtBaselineMop', 33496.60);
cfg.expFamilyPre = num('prExpFamPre', 2000);
cfg.expFamilyPost = num('prExpFamPost', 3000);
cfg.expFoodPost = num('prExpFoodPost', 600);
cfg.expTelecom = num('prExpTelecom', 176);
cfg.expCardDebt = num('prExpCardDebt', 700);
cfg.expCousinDebt = num('prExpCousinDebt', 2000);
cfg.expPhoneInst = num('prExpPhoneInst', 2000);
cfg.cnyBonusEnabled = chk('prCnyEnabled');
cfg.cnyBonusOverrideMop = num('prCnyOverride', 0);
cfg.cashShareEnabled = chk('prCashShareEnabled');
cfg.cashShareMop = num('prCashShareMop', 10000);
cfg.disabilityEnabled = chk('prDisabilityEnabled');
cfg.disabilityMop = num('prDisabilityMop', 10000);
saveStateToStorage();
document.getElementById('payrollRulesModal')?.classList.add('hidden');
triggerHaptic(12);
renderApp();
showToast('✨ 澳門薪資與收支規則已儲存並同步');
});

window.openExtraIncomeConfirmModal = (opts = {}) => {
const iconEl = document.getElementById('extraConfirmIcon');
const titleEl = document.getElementById('extraConfirmTitle');
const subEl = document.getElementById('extraConfirmDateSub');
const pkEl = document.getElementById('extraConfirmPostKey');
const catEl = document.getElementById('extraConfirmCategory');
const dtEl = document.getElementById('extraConfirmDate');
const noteEl = document.getElementById('extraConfirmNote');
const amtEl = document.getElementById('extraConfirmAmount');
const accSel = document.getElementById('extraConfirmAccount');
if (iconEl) iconEl.textContent = opts.icon || '🎁';
if (titleEl) titleEl.textContent = opts.title || '確認額外收入入帳';
if (subEl) subEl.textContent = `發放日期：${opts.date || getLocalIsoDate()} · 可直接修改為實收金額`;
if (pkEl) pkEl.value = opts.postKey || '';
if (catEl) catEl.value = opts.category || '其他收入';
if (dtEl) dtEl.value = opts.date || getLocalIsoDate();
if (noteEl) noteEl.value = opts.title || '額外收入';
if (amtEl) amtEl.value = Number(opts.amount) > 0 ? Number(opts.amount) : '';
if (accSel) {
const accs = Array.isArray(state.accounts) ? state.accounts : [];
const pref = getPreferredMopAccount();
const ordered = [...accs].sort((a, b) => (b.currency === 'MOP' ? 1 : 0) - (a.currency === 'MOP' ? 1 : 0));
accSel.innerHTML = ordered.length
? ordered.map(a => `<option value="${a.id}" ${pref && a.id === pref.id ? 'selected' : ''}>${a.name} (${a.currency}) · 餘額 ${formatMoney(a.balance, a.currency)}</option>`).join('')
: '<option value="">澳門主帳戶 (MOP)</option>';
}
document.getElementById('extraIncomeConfirmModal')?.classList.remove('hidden');
scheduleLucideIcons();
setTimeout(() => { amtEl?.focus(); amtEl?.select(); }, 60);
};
document.getElementById('closeExtraConfirmBtn')?.addEventListener('click', () => {
document.getElementById('extraIncomeConfirmModal')?.classList.add('hidden');
});
document.getElementById('extraIncomeConfirmForm')?.addEventListener('submit', e => {
e.preventDefault();
const postKey = (document.getElementById('extraConfirmPostKey')?.value || '').trim();
const category = (document.getElementById('extraConfirmCategory')?.value || '其他收入').trim();
const txDate = (document.getElementById('extraConfirmDate')?.value || getLocalIsoDate()).trim();
const note = (document.getElementById('extraConfirmNote')?.value || '年度額外收入').trim();
const amt = Math.round((parseFloat(document.getElementById('extraConfirmAmount')?.value) || 0) * 100) / 100;
const accId = document.getElementById('extraConfirmAccount')?.value || '';
if (amt <= 0) {
showToast('請輸入大於 0 的實收金額');
return;
}
if (postKey && isRuleAlreadyPosted(postKey)) {
document.getElementById('extraIncomeConfirmModal')?.classList.add('hidden');
showToast('此筆年度收入已入帳，不重複寫入');
return;
}
const acc = (state.accounts || []).find(a => a.id === accId) || getPreferredMopAccount();
const prevBal = acc ? acc.balance : null;
const txId = 'tx_ext_' + Date.now();
state.transactions.unshift({
id: txId,
type: 'income',
amount: amt,
currency: 'MOP',
category,
note,
date: txDate,
accountId: acc ? acc.id : null,
methodLabel: acc ? acc.name : '澳門主帳戶',
rulePostKey: postKey || undefined,
lockedRates: { ...(state.rates || {}) }
});
if (acc) {
const delta = convertCurrency(amt, 'MOP', acc.currency);
acc.balance = Number((acc.balance + delta).toFixed(2));
}
const cfg = getMacauPayrollCfg();
if (postKey) cfg.postedLog = { ...(cfg.postedLog || {}), [postKey]: txId };
document.getElementById('extraIncomeConfirmModal')?.classList.add('hidden');
triggerHaptic(15);
if (typeof launchSparkleBurst === 'function') launchSparkleBurst();
saveStateToStorage();
renderApp();
showToast(`🎉 已入帳「${note}」${formatMoney(amt, 'MOP')}`, () => {
state.transactions = state.transactions.filter(t => t.id !== txId);
if (acc && prevBal !== null) acc.balance = prevBal;
if (postKey && cfg.postedLog) delete cfg.postedLog[postKey];
saveStateToStorage();
renderApp();
showToast('已復原該筆額外收入入帳');
});
});
window.openFixedExpConfirmModal = (ym) => {
const targetYm = String(ym || getActiveMonthKey()).slice(0, 7);
const postKey = `exp_${targetYm}`;
if (isRuleAlreadyPosted(postKey)) {
showToast('本月固定與分期支出已記帳，不重複寫入');
return;
}
const expInfo = getMonthlyExpenses(targetYm);
if (!expInfo.items.length || expInfo.total <= 0) {
showToast('此月份無固定支出項目');
return;
}
const ymEl = document.getElementById('fixedExpConfirmYm');
const titleEl = document.getElementById('fixedExpConfirmTitle');
const subEl = document.getElementById('fixedExpConfirmSub');
const listEl = document.getElementById('fixedExpConfirmItemsList');
const accSel = document.getElementById('fixedExpConfirmAccount');
if (ymEl) ymEl.value = targetYm;
if (titleEl) titleEl.textContent = `${targetYm} 固定與分期支出確認`;
if (subEl) subEl.textContent = expInfo.stageLabel;
const updateFixedExpTotal = () => {
let sum = 0;
document.querySelectorAll('.fixed-exp-item-input').forEach(inp => {
const v = parseFloat(inp.value);
if (Number.isFinite(v) && v > 0) sum += v;
});
const totalEl = document.getElementById('fixedExpConfirmTotalPreview');
const btnEl = document.getElementById('fixedExpConfirmSubmitBtn');
if (totalEl) totalEl.textContent = formatMoney(sum, 'MOP');
if (btnEl) btnEl.textContent = `確認記帳共 ${formatMoney(sum, 'MOP')}`;
};
if (listEl) {
listEl.innerHTML = expInfo.items.map((item, idx) => `
<div class="flex items-center justify-between gap-2 rounded-2xl px-3 py-2 bg-purple-50/60 border border-purple-100">
  <div class="min-w-0">
    <div class="text-xs font-extrabold text-slate-800 truncate">${item.name}</div>
    <div class="text-[10px] text-slate-400">${item.category || '居住帳單'}</div>
  </div>
  <div class="flex items-center gap-1 shrink-0">
    <span class="text-[10px] font-bold text-slate-400">MOP$</span>
    <input type="number" step="0.01" min="0" value="${item.amount}" data-fexp-name="${item.name.replace(/"/g, '&quot;')}" data-fexp-cat="${(item.category || '居住帳單').replace(/"/g, '&quot;')}" class="fixed-exp-item-input w-24 px-2 py-1 rounded-xl border border-purple-200 bg-white text-xs font-extrabold text-right tabular-nums" />
  </div>
</div>`).join('');
listEl.querySelectorAll('.fixed-exp-item-input').forEach(inp => inp.addEventListener('input', updateFixedExpTotal));
}
if (accSel) {
const accs = Array.isArray(state.accounts) ? state.accounts : [];
const pref = getPreferredMopAccount();
const ordered = [...accs].sort((a, b) => (b.currency === 'MOP' ? 1 : 0) - (a.currency === 'MOP' ? 1 : 0));
accSel.innerHTML = ordered.length
? ordered.map(a => `<option value="${a.id}" ${pref && a.id === pref.id ? 'selected' : ''}>${a.name} (${a.currency}) · 餘額 ${formatMoney(a.balance, a.currency)}</option>`).join('')
: '<option value="">澳門出糧戶口 (MOP)</option>';
}
updateFixedExpTotal();
document.getElementById('fixedExpConfirmModal')?.classList.remove('hidden');
scheduleLucideIcons();
};
document.getElementById('closeFixedExpConfirmBtn')?.addEventListener('click', () => {
document.getElementById('fixedExpConfirmModal')?.classList.add('hidden');
});
document.getElementById('fixedExpConfirmForm')?.addEventListener('submit', e => {
e.preventDefault();
const ym = (document.getElementById('fixedExpConfirmYm')?.value || getActiveMonthKey()).slice(0, 7);
const postKey = `exp_${ym}`;
if (isRuleAlreadyPosted(postKey)) {
document.getElementById('fixedExpConfirmModal')?.classList.add('hidden');
showToast('本月固定與分期支出已記帳，不重複寫入');
return;
}
const itemsToPost = [];
document.querySelectorAll('.fixed-exp-item-input').forEach(inp => {
const amt = Math.round((parseFloat(inp.value) || 0) * 100) / 100;
if (amt > 0) {
itemsToPost.push({
name: inp.dataset.fexpName || '固定支出',
category: inp.dataset.fexpCat || '居住帳單',
amount: amt
});
}
});
if (!itemsToPost.length) {
showToast('請至少保留一筆大於 0 的項目');
return;
}
const totalMop = Number(itemsToPost.reduce((s, x) => s + x.amount, 0).toFixed(2));
const accId = document.getElementById('fixedExpConfirmAccount')?.value || '';
const acc = (state.accounts || []).find(a => a.id === accId) || getPreferredMopAccount();
const prevBal = acc ? acc.balance : null;
const todayIso = getLocalIsoDate();
const txDate = todayIso.startsWith(ym) ? todayIso : `${ym}-01`;
const nowBase = Date.now();
const createdIds = [];
itemsToPost.forEach((item, idx) => {
const txId = `tx_fexp_${nowBase}_${idx}`;
createdIds.push(txId);
state.transactions.unshift({
id: txId,
type: 'expense',
amount: item.amount,
currency: 'MOP',
category: item.category,
note: `${ym} ${item.name}（固定／分期）`,
date: txDate,
accountId: acc ? acc.id : null,
methodLabel: acc ? acc.name : '澳門出糧戶口',
rulePostKey: postKey,
lockedRates: { ...(state.rates || {}) }
});
});
if (acc) {
const delta = convertCurrency(totalMop, 'MOP', acc.currency);
acc.balance = Number((acc.balance - delta).toFixed(2));
}
const cfg = getMacauPayrollCfg();
cfg.postedLog = { ...(cfg.postedLog || {}), [postKey]: createdIds[0] };
document.getElementById('fixedExpConfirmModal')?.classList.add('hidden');
triggerHaptic(15);
saveStateToStorage();
renderApp();
showToast(`📋 已記帳 ${ym} 固定支出 ${itemsToPost.length} 筆（共 ${formatMoney(totalMop, 'MOP')}）`, () => {
const idSet = new Set(createdIds);
state.transactions = state.transactions.filter(t => !idSet.has(t.id));
if (acc && prevBal !== null) acc.balance = prevBal;
if (cfg.postedLog) delete cfg.postedLog[postKey];
saveStateToStorage();
renderApp();
showToast('✨ 已復原本月固定支出與帳戶餘額');
});
});
document.getElementById('unlockFaceIdBtn')?.addEventListener('click', verifyFaceIdUnlock);
document.getElementById('pinSetupForm').addEventListener('submit', e => {
e.preventDefault();
const pin = (document.getElementById('pinInput').value || '').trim();
const enabled = document.getElementById('lockEnabledToggle').checked;
if (enabled && !/^[0-9]{4}$/.test(pin)) {
showToast('請輸入 4 位數字 PIN 碼');
return;
}
state.security = { ...(state.security || {}), lockEnabled: enabled, pin };
securityModal.classList.add('hidden');
showToast(enabled ? '🔐 已啟用隱私密碼鎖' : '已關閉密碼鎖定');
renderApp();
});
document.getElementById('lockNowBtn').addEventListener('click', () => {
if (!/^[0-9]{4}$/.test((state.security && state.security.pin) || '')) {
showToast('請先設定並儲存 4 位數 PIN 碼');
return;
}
securityModal.classList.add('hidden');
showLockScreen();
});
document.getElementById('unlockPinForm').addEventListener('submit', e => {
e.preventDefault();
const entered = (document.getElementById('unlockPinInput').value || '').trim();
if (entered === (state.security && state.security.pin)) {
lockScreen.classList.add('hidden');
showToast('🔓 解鎖成功');
} else {
document.getElementById('unlockErrorMsg').classList.remove('hidden');
}
});
function fillUnifiedApiInputs() {
const p = document.getElementById('proxyUrlInput'); if (p) p.value = getProxyUrl();
const g = document.getElementById('geminiKeyInput'); if (g) g.value = getGeminiKey();
}
window.openGeminiModal = () => {
window.openCloudModalFromTab && window.openCloudModalFromTab();
fillUnifiedApiInputs();
const det = document.getElementById('cloudApiKeysDetails');
if (det) det.open = true;
};
window.forceReloadLatestVersion = async () => {
showToast('🔄 正在清除快取並載入最新版本...');
try {
saveStateToStorage();
} catch (e) {}
try {
if ('caches' in window && caches.keys) {
const names = await caches.keys();
await Promise.all(names.map(n => caches.delete(n)));
}
} catch (e) {}
try {
if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
const regs = await navigator.serviceWorker.getRegistrations();
await Promise.all(regs.map(r => r.update().catch(() => {})));
}
} catch (e) {}
const nextUrl = new URL(window.location.href);
nextUrl.searchParams.set('v', String(Date.now()));
window.location.replace(nextUrl.toString());
};
document.getElementById('saveAllApiKeysBtn')?.addEventListener('click', () => {
const g = (document.getElementById('geminiKeyInput')?.value || '').trim();
try {
if (g) localStorage.setItem(GEMINI_CFG_KEY, g); else localStorage.removeItem(GEMINI_CFG_KEY);
} catch (e) {}
if (typeof window.scheduleCloudAutoSync === 'function') window.scheduleCloudAutoSync();
showToast(fbCurrentUser ? '🔑 已儲存並同步 Gemini 金鑰至個人雲端' : '🔑 已儲存 Gemini 金鑰設定');
renderApp();
});
document.getElementById('clearAllApiKeysBtn')?.addEventListener('click', () => {
try {
localStorage.removeItem(GEMINI_CFG_KEY);
localStorage.removeItem(FINNHUB_CFG_KEY);
localStorage.removeItem(TWELVE_CFG_KEY);
} catch (e) {}
fillUnifiedApiInputs();
if (typeof window.scheduleCloudAutoSync === 'function') window.scheduleCloudAutoSync();
showToast(fbCurrentUser ? '已清除並同步移除雲端 API 金鑰' : '已清除所有 API 金鑰');
renderApp();
});
function getCloudMarketWorkerUrl() {
const rawProxy = typeof getProxyUrl === 'function' ? String(getProxyUrl() || '').trim() : '';
return (rawProxy && /^https?:\/\//i.test(rawProxy)) ? rawProxy : DEFAULT_PULL_PENDING_URL;
}
window.fetchLiveRates = async (manual = false) => {
if (manual) showToast('💱 正在更新澳門幣即時匯率...');
const workerUrl = getCloudMarketWorkerUrl();
// 1. Primary: Cloudflare Worker live Macau MOP rates (zero API key required)
try {
const res = await fetchWithTimeout(workerUrl, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ action: 'fetch_rates', secret: 'buckme2026' })
}, 10000);
if (res && res.ok) {
const data = await res.json();
const rObj = (data && data.result && typeof data.result === 'object') ? data.result : data;
if (data && data.ok === true && rObj) {
const usdToMop = parseFloat(rObj.usdToMop);
const hkdToMop = parseFloat(rObj.hkdToMop);
const mopToCny = parseFloat(rObj.mopToCny);
const cnyToMop = parseFloat(rObj.cnyToMop);
if (Number.isFinite(usdToMop) && usdToMop > 0) {
const nextMop = Number(usdToMop.toFixed(6));
const nextHkd = (Number.isFinite(hkdToMop) && hkdToMop > 0)
  ? Number((usdToMop / hkdToMop).toFixed(6))
  : Number((state.rates && state.rates.HKD) || RATES_TO_USD.HKD);
const nextCny = (Number.isFinite(mopToCny) && mopToCny > 0)
  ? Number((usdToMop * mopToCny).toFixed(6))
  : ((Number.isFinite(cnyToMop) && cnyToMop > 0)
    ? Number((usdToMop / cnyToMop).toFixed(6))
    : Number((state.rates && state.rates.CNY) || RATES_TO_USD.CNY));
state.rates = { USD: 1, HKD: nextHkd, MOP: nextMop, CNY: nextCny };
const nowStr = new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
const dispHkdToMop = (Number.isFinite(hkdToMop) && hkdToMop > 0) ? hkdToMop : (nextMop / nextHkd);
const dispMopToCny = (Number.isFinite(mopToCny) && mopToCny > 0) ? mopToCny : (nextCny / nextMop);
const dispCnyToMop = (Number.isFinite(cnyToMop) && cnyToMop > 0) ? cnyToMop : (nextMop / nextCny);
state.rateMeta = {
updatedAt: nowStr,
isLive: true,
source: 'cloud',
usdToMop: Number(nextMop.toFixed(4)),
hkdToMop: Number(dispHkdToMop.toFixed(4)),
mopToCny: Number(dispMopToCny.toFixed(4)),
cnyToMop: Number(dispCnyToMop.toFixed(4))
};
saveStateToStorage();
renderApp();
if (manual) {
triggerHaptic(12);
showToast(`💱 澳門幣匯率已更新：1 USD = ${nextMop.toFixed(4)} MOP · 1 CNY = ${dispCnyToMop.toFixed(4)} MOP`);
}
return { ok: true, source: 'cloud', rates: state.rates, rateMeta: state.rateMeta };
}
}
}
} catch (_) {}
// 2. Fallback: open.er-api.com
try {
const res = await fetchWithTimeout('https://open.er-api.com/v6/latest/USD', {}, 8000);
if (!res.ok) throw new Error('HTTP ' + res.status);
const data = await res.json();
if (data && data.rates && data.rates.HKD && data.rates.MOP) {
state.rates = {
USD: 1,
HKD: Number(data.rates.HKD),
MOP: Number(data.rates.MOP),
CNY: Number(data.rates.CNY || RATES_TO_USD.CNY)
};
const nowStr = new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
state.rateMeta = { updatedAt: nowStr, isLive: true, source: 'fallback' };
saveStateToStorage();
renderApp();
if (manual) {
triggerHaptic(12);
showToast(`匯率已更新：1 USD = ${state.rates.MOP.toFixed(4)} MOP`);
}
return { ok: true, source: 'fallback', rates: state.rates };
}
} catch (err) {
if (manual) showToast('無法連線取得即時匯率，沿用目前匯率');
}
return { ok: false };
};
window.runGeminiStockAnalysis = async () => {
const key = getGeminiKey();
const proxy = getProxyUrl();
const outEl = document.getElementById('geminiAnalysisOutput');
const vixNow = Number(state.marketSentiment?.vix) || 18.73;
const rankedNow = (state.marketStocks || []).map(st => ({ ...st, aiScore: computeAiScore(st) })).sort((a, b) => b.aiScore - a.aiScore);
const p1 = rankedNow[0];
const p2 = rankedNow[1];
const base = state.baseCurrency || 'MOP';
const { cashTotal, totalLiabilities, netWorth } = getTotals();
const totalCashBase = Number(cashTotal || 0);
const totalDebtBase = Number(totalLiabilities || 0);
const netWorthBase = Number(netWorth || 0);
const debtRatio = totalCashBase > 0 ? Math.round((totalDebtBase / totalCashBase) * 100) : (totalDebtBase > 0 ? 999 : 0);
const debtRatioLabel = totalDebtBase <= 0 ? '0%（目前無負債）' : (totalCashBase > 0 ? `${debtRatio}%` : '高於現金（現金為 0）');

// Offline smart synthesis when neither Gemini key nor proxy is configured
if (!key && !proxy) {
const riskMap = { conservative: '保守穩健型', moderate: '平衡成長型', aggressive: '積極進取型' };
const stratMap = { balanced: '綜合最優', value: '價值低估', defensive: '穩健防禦', growth: '成長動能' };
const line1 = (netWorthBase < 0 || totalDebtBase > totalCashBase || debtRatio >= 50)
  ? `1️⃣ 現金流與還債優先：目前總負債 ${formatMoney(totalDebtBase, base)}、現金 ${formatMoney(totalCashBase, base)}（負債佔現金比 ${debtRatioLabel}），建議優先清償信用卡與分期負債、守住日常現金流，暫緩高風險加碼。`
  : `1️⃣ 資金體質健康：目前實盤淨資產 ${formatMoney(netWorthBase, base)}、負債佔現金比約 ${debtRatio}%，適合依「${riskMap[state.aiRisk] || '平衡型'}」節奏，每月固定撥出閒錢分批建倉。`;
const line2 = vixNow >= 25
  ? `2️⃣ 市場氣象 (VIX ${vixNow.toFixed(2)})：波動偏高，避免單筆重壓，建議拉長分批買入週期並提高防禦型 ETF 權重。`
  : `2️⃣ 市場氣象 (VIX ${vixNow.toFixed(2)})：情緒處於平穩區間，適合採「定期定額」穩定累積股數，不必過度猜測短線高低點。`;
const line3 = p1 && p2
  ? `3️⃣ 策略首選 (${stratMap[state.aiStrategy] || '綜合'})：目前評分最高為 ${p1.symbol} (${p1.aiScore} 分，P/E ${p1.pe}x) 與 ${p2.symbol} (${p2.aiScore} 分，殖利率 ${p2.divYield}%)，可按 70% 核心 ETF + 30% 衛星個股思路觀察。（本機多因子摘要，僅供研究參考）`
  : `3️⃣ 建議先從廣泛分散的核心 ETF 開始建立核心部位。（僅供研究參考）`;
state.lastGeminiAdvice = [line1, line2, line3].join('\n');
if (outEl) { outEl.classList.remove('hidden'); outEl.textContent = state.lastGeminiAdvice; }
saveStateToStorage();
showToast('✨ 已生成個人化財務與選股診斷');
return;
}

if (outEl) { outEl.classList.remove('hidden'); outEl.textContent = '✨ Gemini AI 正在分析你的淨資產、總負債與最新 VIX 數據，請稍候...'; }
const stockSummary = state.marketStocks.slice(0, 10).map(st =>
`${st.symbol} (${st.kind === 'etf' ? 'ETF' : '個股'}): 價格 $${st.price}, 日漲跌 ${st.changePct}%, P/E ${st.pe}, 殖利率 ${st.divYield}%`
).join('\n');
const holdSummary = state.holdings.map(h =>
`${h.symbol} (${h.assetClass}): 市值 ${h.value} ${h.currency}`
).join(', ') || '目前無持倉';
const newsSummary = (state.marketSentiment?.news || []).slice(0, 3).map(n => `- [${n.tag}] ${n.title}`).join('\n');
const prompt = `你是一位${state.theme?.aiTone === 'strict' ? '嚴格直接的省錢與風險控管教練' : state.theme?.aiTone === 'analyst' ? '冷靜客觀的數據量化分析師' : '溫柔鼓勵型的個人理財夥伴'}（繁體中文純文字回答，約 180 字以內，條列 3 點，請勿使用 ** 或 * 等 Markdown 語法）。
使用者目前投資性格：${state.aiRisk}，偏好策略：${state.aiStrategy}，基準幣別：${base}。
真實財務現況：
- 實盤總淨資產：${netWorthBase.toFixed(0)} ${base}
- 現金餘額：${totalCashBase.toFixed(0)} ${base}
- 總負債金額（含信用卡與分期／貸款）：${totalDebtBase.toFixed(0)} ${base}
- 負債佔現金比：${debtRatioLabel}
目前市場恐慌指數 VIX：${vixNow}。
近期財經新聞：
${newsSummary}
目前持倉：${holdSummary}。
追蹤標的最新數據：
${stockSummary}
重要原則：當實盤總淨資產為負或總負債高於現金時，請務必優先給出還債與現金流守衛建議（暫緩加碼投資），絕對不可說「無負債」或忽略負債壓力。請結合上述真實財務安全度、VIX 恐慌指數與近期財經新聞風險，給予精簡、客觀的理財與配置思路（附註僅供研究參考，非投資建議）。`;
try {
const res = await callGeminiGenerateContent({
contents: [{ role: 'user', parts: [{ text: prompt }] }]
}, { key, proxy, proxyPath: '/gemini', jsonMode: false, timeoutMs: 25000 });
if (!res.ok) throw new Error(await readGeminiErrorMessage(res));
const data = await res.json();
const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || data?.reply;
if (!reply) throw new Error('Empty response');
const cleanReply = String(reply)
  .replace(/\*\*(.*?)\*\*/g, '$1')
  .replace(/\*\*/g, '')
  .replace(/^[\t ]*\*\s+/gm, '• ')
  .replace(/^[\t ]*#{1,6}\s+/gm, '')
  .replace(/\n{3,}/g, '\n\n')
  .trim();
state.lastGeminiAdvice = cleanReply;
if (outEl) { outEl.classList.remove('hidden'); outEl.textContent = state.lastGeminiAdvice; }
saveStateToStorage();
showToast('✨ Gemini AI 深度診斷已更新');
} catch (err) {
const reason = err && err.message ? err.message : '網路連線失敗';
if (outEl) { outEl.classList.remove('hidden'); outEl.textContent = `Gemini API 請求失敗：${reason}`; }
showToast(`Gemini 錯誤：${reason}`);
}
};
window.fetchLiveStocks = async (manual = false, extraSymbols = null) => {
const key = getFinnhubKey();
const tdKey = getTwelveKey();
const workerUrl = getCloudMarketWorkerUrl();
if (manual) showToast('📈 正在更新美股／港股即時報價...');

// Build deduplicated target symbols: explicit extra + holdings + tracked/starred + custom + currently displayed AI list
const orderedSyms = [];
const pushSym = (s) => {
const clean = String(s || '').trim().toUpperCase();
if (clean && !orderedSyms.includes(clean)) orderedSyms.push(clean);
};
if (Array.isArray(extraSymbols)) extraSymbols.forEach(pushSym);
(state.holdings || []).forEach(h => pushSym(h.symbol));
(state.aiStarredSymbols || []).forEach(pushSym);
(state.marketStocks || []).filter(s => s.isCustom).forEach(s => pushSym(s.symbol));
if (typeof getFilteredRankedAiStocks === 'function') {
try {
const { ranked } = getFilteredRankedAiStocks();
const visLim = Math.max(15, Number(state.aiVisibleLimit) || 15);
(ranked || []).slice(0, visLim).forEach(s => pushSym(s.symbol));
} catch (_) {}
}
(state.marketStocks || []).slice(0, 15).forEach(s => pushSym(s.symbol));
const requestSymbols = orderedSyms.slice(0, 25);
if (!requestSymbols.length) return { ok: false, updated: 0 };

let updatedCount = 0;
const applySingleQuote = (symUpper, q) => {
if (!q || typeof q !== 'object') return false;
const priceVal = parseFloat(q.price);
if (!(Number.isFinite(priceVal) && priceVal > 0)) return false;
const prevCloseVal = parseFloat(q.prevClose);
const pctVal = (Number.isFinite(prevCloseVal) && prevCloseVal > 0)
  ? Number((((priceVal - prevCloseVal) / prevCloseVal) * 100).toFixed(2))
  : (Number.isFinite(parseFloat(q.changePct)) ? Number(parseFloat(q.changePct).toFixed(2)) : null);
const roundedPrice = Number(priceVal.toFixed(2));
const st = (state.marketStocks || []).find(s => String(s.symbol || '').toUpperCase() === symUpper);
const oldStPrice = st ? Number(st.price) || 0 : 0;
const wasLiveSt = !!(st && st.isLiveQuote);
if (st) {
st.price = roundedPrice;
if (pctVal !== null) st.changePct = pctVal;
if (Number.isFinite(prevCloseVal) && prevCloseVal > 0) st.prevClose = Number(prevCloseVal.toFixed(2));
if (q.updatedAt) st.quoteUpdatedAt = q.updatedAt;
st.isLiveQuote = true;
if (st.isCustom) {
if (q.name && (!st.name || st.name === st.symbol)) st.name = String(q.name).trim();
const qCurr = String(q.currency || '').toUpperCase();
if (['USD', 'HKD', 'MOP', 'CNY'].includes(qCurr)) st.currency = qCurr;
}
}
(state.holdings || []).forEach(h => {
if (String(h.symbol || '').toUpperCase() !== symUpper) return;
const sharesNum = Number(h.shares);
const refPrice = Number(h.lastQuotePrice) > 0
  ? Number(h.lastQuotePrice)
  : ((Number.isFinite(prevCloseVal) && prevCloseVal > 0)
    ? prevCloseVal
    : (wasLiveSt && oldStPrice > 0 ? oldStPrice : roundedPrice));
if (Number.isFinite(sharesNum) && sharesNum > 0) {
h.value = Number((sharesNum * roundedPrice).toFixed(2));
} else if (refPrice > 0 && Number(h.value) > 0) {
h.value = Number((Number(h.value) * (roundedPrice / refPrice)).toFixed(2));
}
h.lastQuotePrice = roundedPrice;
h.livePrice = roundedPrice;
if (pctVal !== null) h.dayChangePct = pctVal;
if (q.updatedAt) h.quoteUpdatedAt = q.updatedAt;
});
return true;
};

// 1. Primary: Cloudflare Worker zero-key US/HK real-time quotes
try {
const res = await fetchWithTimeout(workerUrl, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ action: 'fetch_quotes', secret: 'buckme2026', symbols: requestSymbols })
}, 14000);
if (res && res.ok) {
const data = await res.json();
const quotesMap = (data && data.quotes && typeof data.quotes === 'object')
  ? data.quotes
  : ((data && data.result && data.result.quotes && typeof data.result.quotes === 'object') ? data.result.quotes : null);
if (data && data.ok === true && quotesMap) {
const normMap = new Map();
Object.entries(quotesMap).forEach(([k, v]) => {
normMap.set(String(k || '').trim().toUpperCase(), v);
});
requestSymbols.forEach(sym => {
const q = normMap.get(sym);
if (q && applySingleQuote(sym, q)) updatedCount += 1;
});
}
}
} catch (_) {}

// 2. Optional fallback to user-configured TwelveData / Finnhub API keys if Worker returned 0 quotes
if (updatedCount === 0 && (key || tdKey)) {
const fetchBatch = requestSymbols
  .map(sym => (state.marketStocks || []).find(s => String(s.symbol || '').toUpperCase() === sym))
  .filter(Boolean)
  .slice(0, 18);
if (tdKey) {
for (const st of fetchBatch) {
try {
const res = await fetchWithTimeout(`https://api.twelvedata.com/quote?symbol=${encodeURIComponent(st.symbol)}&apikey=${encodeURIComponent(tdKey)}`);
if (!res.ok) continue;
const q = await res.json();
const closeP = parseFloat(q.close);
if (closeP > 0) {
if (applySingleQuote(String(st.symbol).toUpperCase(), { price: closeP, prevClose: parseFloat(q.previous_close), changePct: parseFloat(q.percent_change) })) {
if (q.fifty_two_week) {
if (q.fifty_two_week.low) st.low52 = Number(parseFloat(q.fifty_two_week.low).toFixed(2));
if (q.fifty_two_week.high) st.high52 = Number(parseFloat(q.fifty_two_week.high).toFixed(2));
}
updatedCount += 1;
}
}
} catch (err) {}
}
}
if (updatedCount === 0 && key) {
for (const st of fetchBatch) {
try {
const res = await fetchWithTimeout(`https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(st.symbol)}&token=${encodeURIComponent(key)}`);
if (!res.ok) continue;
const q = await res.json();
if (q && typeof q.c === 'number' && q.c > 0) {
if (applySingleQuote(String(st.symbol).toUpperCase(), { price: q.c, prevClose: q.pc, changePct: q.dp })) {
updatedCount += 1;
}
}
} catch (err) {}
}
}
}
if (key) try {
const nRes = await fetchWithTimeout(`https://finnhub.io/api/v1/news?category=general&token=${encodeURIComponent(key)}`);
if (nRes.ok) {
const nArr = await nRes.json();
if (Array.isArray(nArr) && nArr.length > 0) {
state.marketSentiment = state.marketSentiment || { vix: 18.73, vixChangePct: -2.75, vixUpdated: '2026-12-02 收盤', news: [] };
state.marketSentiment.news = nArr.slice(0, 3).map(item => {
const hl = item.headline || '';
const isVol = /ai|nvidia|chip|tech|drop|fall|tariff|war/i.test(hl);
const isCaut = /fed|rate|inflation|cpi|jobs|fomc/i.test(hl);
return {
tag: isVol ? '科技波動' : (isCaut ? '利率宏觀' : '市場焦點'),
tone: isVol ? 'volatile' : (isCaut ? 'cautious' : 'neutral'),
title: hl,
summary: (item.summary || '').slice(0, 90) + ((item.summary || '').length > 90 ? '...' : ''),
source: item.source || 'Finnhub',
url: item.url || 'https://finnhub.io/'
};
});
}
}
} catch (err) {}
if (updatedCount > 0) {
window.__lastLiveQuoteSyncAt = Date.now();
saveStateToStorage();
renderApp();
if (manual) {
triggerHaptic(12);
showToast(`📈 已更新 ${updatedCount} 檔美股／港股即時報價`);
}
return { ok: true, updated: updatedCount, symbols: requestSymbols };
} else if (manual) {
showToast('雲端報價暫時無法連線，請稍後再試');
}
return { ok: false, updated: 0, symbols: requestSymbols };
};
const initialAutoPostedSubs = processDueAutoSubscriptions();
renderApp();
if (initialAutoPostedSubs.length === 1) {
setTimeout(() => showToast(`📅 已自動為「${initialAutoPostedSubs[0].name}」扣款入帳`), 400);
} else if (initialAutoPostedSubs.length > 1) {
setTimeout(() => showToast(`📅 本月已自動入帳 ${initialAutoPostedSubs.length} 筆到期固定帳單`), 400);
}
setTimeout(() => {
window.fetchLiveRates(false);
window.fetchLiveStocks(false);
}, 350);
initFirebaseBackend();
ensureMonthlySnapshot();
try {
if (!localStorage.getItem(STORAGE_KEY)) {
idbLoadState().then(saved => {
if (saved && Array.isArray(saved.accounts)) {
PERSIST_KEYS.forEach(k => { if (saved[k] !== undefined) state[k] = saved[k]; });
processDueAutoSubscriptions();
renderApp();
}
});
}
} catch (e) {}
if (state.security && state.security.lockEnabled && /^[0-9]{4}$/.test(state.security.pin || '')) {
showLockScreen();
}
document.addEventListener('keydown', e => {
const allModals = ['quickAddModal','addGoalModal','addHoldingModal','categoriesModal','merchantRulesModal','payrollRulesModal','extraIncomeConfirmModal','fixedExpConfirmModal','catBudgetModal','bindCardModal','sharedPoolModal','liabilityModal','addSubModal','editPresetsModal','macauCpfModal','dataModal','themeModal','securityModal','cloudModal','posterModal','accountDetailModal','bankAccountModal','transferModal'];
if (e.key === 'Escape') {
allModals.forEach(id => document.getElementById(id)?.classList.add('hidden'));
return;
}
if ((e.key === 'n' || e.key === 'N') && !e.metaKey && !e.ctrlKey && !e.altKey) {
const tag = (document.activeElement?.tagName || '').toUpperCase();
if (['INPUT','TEXTAREA','SELECT'].includes(tag) || document.activeElement?.isContentEditable) return;
const anyOpen = allModals.some(id => {
const el = document.getElementById(id);
return el && !el.classList.contains('hidden');
});
if (!anyOpen) {
e.preventDefault();
openQuickAddModal();
}
}
});
window.addEventListener('load', () => {
scheduleLucideIcons();
});
try {
const params = new URLSearchParams(window.location.search);
const action = (params.get('action') || (params.get('amt') ? 'quickadd' : '')).toLowerCase();
if (action) {
if (action === 'smartocr') {
const rawOcr = (params.get('text') || params.get('ocr') || '').trim();
if (window.history && window.history.replaceState) {
window.history.replaceState({}, document.title, window.location.pathname);
}
if (rawOcr) {
const parseMacauReceiptLocal = (txt) => {
const clean = String(txt || '').replace(/\r/g, '\n');
let currency = state.baseCurrency || 'MOP';
if (/HKD|HK\$|港幣|港元/i.test(clean)) currency = 'HKD';
else if (/CNY|RMB|人民幣|微信支付|支付寶/i.test(clean) && !/MOP|澳門/i.test(clean)) currency = 'CNY';
else if (/USD|US\$|美元/i.test(clean)) currency = 'USD';
else if (/MOP|澳門元|MPay|中銀澳門/i.test(clean)) currency = 'MOP';

let rebate = 0;
const rebMatch = clean.match(/(?:立減|優惠|折扣|回贈|紅包|抵扣|減免)[^\d\n]{0,12}(?:MOP|HKD|CNY|RMB|USD|HK\$|US\$|¥|\$)?\s*[-－]?\s*(\d{1,6}(?:\.\d{1,2})?)/i);
if (rebMatch) rebate = parseFloat(rebMatch[1]) || 0;

let amount = 0;
const paidMatch = clean.match(/(?:實付|實際支付|實付金額|支付金額|付款金額|交易金額|合計|總計|成功付款)[^\d\n]{0,14}(?:MOP|HKD|CNY|RMB|USD|HK\$|US\$|¥|\$)?\s*[-－]?\s*(\d{1,6}(?:,\d{3})*(?:\.\d{1,2})?)/i);
if (paidMatch) {
amount = parseFloat(paidMatch[1].replace(/,/g, '')) || 0;
} else {
const curMatch = clean.match(/(?:MOP\$?|HKD|HK\$|CNY|RMB|USD|US\$|¥|\$)\s*[-－]?\s*(\d{1,6}(?:,\d{3})*(?:\.\d{1,2})?)/i);
if (curMatch) {
amount = parseFloat(curMatch[1].replace(/,/g, '')) || 0;
} else {
const nums = (clean.match(/\b\d{1,6}(?:\.\d{1,2})\b/g) || []).map(Number).filter(n => n > 0 && n < 500000);
if (nums.length) amount = nums[0];
}
}

let note = '';
const merchMatch = clean.match(/(?:商戶|收款方|付款給|向|商家)[：:\s]+([^\n]{2,24})/);
if (merchMatch) {
note = merchMatch[1].trim();
} else {
const lines = clean.split('\n').map(s => s.trim()).filter(s => s.length >= 2 && s.length <= 24 && !/^\d[\d\s:\/.-]*$/.test(s) && !/^(付款成功|支付成功|交易成功|完成|返回|MPay|支付寶|微信支付|澳門元|MOP|HKD|CNY)$/i.test(s));
note = lines[0] || '電子支付消費';
}
let category = '日常購物';
if (/starbucks|coffee|cafe|咖啡|茶|餐|麵|飯|麥當勞|mcdonald|kfc|壽司|麵包|蛋糕|奶茶|飲|燒味|火鍋|燒烤|酸菜魚|外賣|澳覓/i.test(clean)) category = '餐飲美食';
else if (/bus|巴士|輕軌|taxi|的士|uber|停車|油站|電召/i.test(clean)) category = '交通出行';
else if (/電費|水費|寬頻|ctm|電訊|房租|管理費/i.test(clean)) category = '居住帳單';
else if (/電影|戲院|steam|psn|遊戲|ktv|旅遊|機票|酒店/i.test(clean)) category = '娛樂休閒';
const isCard = /visa|mastercard|信用卡|刷卡|apple\s*pay|尾號|末碼/i.test(clean);
let last4 = '';
const last4Match = clean.match(/(?:尾號|末碼|卡號|ending\s*in|[•·*]{2,4})\s*[:：#]?\s*(\d{4})\b/i)
  || clean.match(/(?:visa|mastercard|信用卡|apple\s*pay)[^\d\n]{0,16}(\d{4})\b/i);
if (last4Match) last4 = last4Match[1];
return { amount, rebate, currency, note, category, type: 'expense', isCard, last4 };
};

(async () => {
showToast('🤖 布可醬正在分析付款截圖...');
let resObj = null;
const gKey = getGeminiKey();
const gProxy = getProxyUrl();
if (gKey || gProxy) {
try {
const prompt = `你是澳門個人理財助手。請從以下電子支付或銀行消費簡訊（MPay/澳門中銀/Visa/Mastercard/信用卡/支付寶/微信/Apple Pay）截圖 OCR 文字中，精準擷取實付消費資訊，僅回傳純 JSON（不要 markdown 標記）：\n{"amount":實付數字,"rebate":立減或回贈數字(無則0),"currency":"MOP或HKD或CNY或USD","note":"簡短商戶名稱","category":"餐飲美食或交通出行或日常購物或居住帳單或娛樂休閒","type":"expense或income","isCard":true或false,"last4":"4位卡號末碼(無則空字串)"}\n\nOCR 文字：\n${rawOcr.slice(0, 1500)}`;
const r = await callGeminiGenerateContent(
{ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { temperature: 0.1, responseMimeType: 'application/json' } },
{ key: gKey, proxy: gProxy, proxyPath: '/gemini', jsonMode: true, timeoutMs: 20000 }
);
if (r.ok) {
const d = await r.json();
const rawTxt = d?.candidates?.[0]?.content?.parts?.[0]?.text || '';
const m = rawTxt.match(/\{[\s\S]*\}/);
if (m) {
const parsedAi = JSON.parse(m[0]);
if (Number(parsedAi.amount) > 0) resObj = parsedAi;
}
} else {
const errReason = await readGeminiErrorMessage(r);
showToast(`Gemini 辨識失敗（${errReason}），改用本機規則解析`);
}
} catch (err) {
const errReason = err && err.message ? err.message : '網路錯誤';
showToast(`Gemini 連線失敗（${errReason}），改用本機規則解析`);
}
}
if (!resObj) resObj = parseMacauReceiptLocal(rawOcr);
const amt = Number(parseFloat(resObj.amount || 0).toFixed(2));
const rebate = Number(parseFloat(resObj.rebate || 0).toFixed(2));
const curr = ['MOP', 'HKD', 'USD', 'CNY'].includes(String(resObj.currency || '').toUpperCase()) ? String(resObj.currency).toUpperCase() : (state.baseCurrency || 'MOP');
const note = String(resObj.note || '電子支付消費').trim().slice(0, 40);
const cat = String(resObj.category || '日常購物').trim();
const txType = resObj.type === 'income' ? 'income' : 'expense';
const isCard = resObj.isCard === true || resObj.isCard === 'true';
let last4 = String(resObj.last4 || '').replace(/\D/g, '').slice(-4);
if (isCard && !last4) {
const fallbackLast4 = rawOcr.match(/(?:尾號|末碼|卡號|ending\s*in|[•·*]{2,4})\s*[:：#]?\s*(\d{4})\b/i)
  || rawOcr.match(/(?:visa|mastercard|信用卡|apple\s*pay)[^\d\n]{0,16}(\d{4})\b/i);
if (fallbackLast4) last4 = fallbackLast4[1];
}
if (amt > 0) {
const cards = state.creditCards || [];
const matchedCard = (txType === 'expense' && isCard && cards.length > 0)
  ? ((last4 ? cards.find(c => String(c.last4 || '').trim() === last4) : null) || cards[0])
  : null;
const defAcc = matchedCard ? null : ((state.accounts || []).find(a => a.currency === curr) || (state.accounts || [])[0] || null);
const txId = 'tx_ai_' + Date.now();
const prevBal = defAcc ? defAcc.balance : null;
const prevCardUsed = matchedCard ? Number(matchedCard.used || 0) : null;
const txObj = {
id: txId,
type: txType,
amount: amt,
rebate: rebate > 0 ? rebate : 0,
currency: curr,
category: cat,
note,
date: getLocalIsoDate(),
accountId: matchedCard ? null : (defAcc ? defAcc.id : null),
creditCardId: matchedCard ? matchedCard.id : null,
methodLabel: matchedCard ? `💳 ${matchedCard.bank} •••• ${matchedCard.last4}` : ((gKey || gProxy) ? '🤖 AI 截圖秒記' : '⚡ 截圖自動秒記'),
lockedRates: { ...(state.rates || {}), hkdParity: !!state.hkdParityMode }
};
state.transactions.unshift(txObj);
if (matchedCard) {
const cardDelta = convertCurrency(amt, curr, matchedCard.currency);
matchedCard.used = Number((prevCardUsed + cardDelta).toFixed(2));
} else if (defAcc) {
const delta = convertCurrency(amt, curr, defAcc.currency);
defAcc.balance = Number((txType === 'income' ? defAcc.balance + delta : defAcc.balance - delta).toFixed(2));
}
launchSparkleBurst();
triggerHaptic(12);
saveStateToStorage();
renderApp();
const rebTxt = rebate > 0 ? `（省 ${formatMoney(rebate, curr)}）` : '';
const toastPrefix = matchedCard
  ? `💳 已掛帳至 ${matchedCard.bank} •••• ${matchedCard.last4}：`
  : '✨ 已自動入帳：';
showToast(`${toastPrefix}${note} ${txType === 'income' ? '+' : '-'}${formatMoney(amt, curr)}${rebTxt}`, () => {
state.transactions = state.transactions.filter(x => x.id !== txId);
if (matchedCard && prevCardUsed !== null) matchedCard.used = prevCardUsed;
else if (defAcc && prevBal !== null) defAcc.balance = prevBal;
saveStateToStorage();
renderApp();
showToast('已復原剛才的截圖入帳');
});
} else {
showToast('未在截圖中辨識出金額，請手動補記');
if (window.openQuickAddModal) window.openQuickAddModal();
}
})();
}
} else if (action === 'quickadd') {
const pType = params.get('type') === 'income' ? 'income' : 'expense';
const pAmtRaw = params.get('amount') || params.get('amt') || '';
const pAmtClean = String(pAmtRaw).replace(/[^0-9.]/g, '');
const pAmtNum = parseFloat(pAmtClean);
const pNote = (params.get('note') || params.get('merchant') || '').trim();
const pCurrRaw = (params.get('currency') || params.get('curr') || '').toUpperCase();
const pCurr = ['MOP', 'HKD', 'USD', 'CNY'].includes(pCurrRaw) ? pCurrRaw : (state.baseCurrency || 'MOP');
const isAutoSave = ['1', 'true', 'yes'].includes((params.get('autosave') || '').toLowerCase());
if (isAutoSave && pAmtNum > 0) {
let autoCat = (params.get('cat') || params.get('category') || '').trim();
if (!autoCat && pNote) {
const mem = state.merchantCategoryMap || {};
const noteLow = pNote.toLowerCase();
for (const [k, v] of Object.entries(mem)) {
if (noteLow.includes(k.toLowerCase())) { autoCat = v; break; }
}
if (!autoCat) {
if (/starbucks|coffee|cafe|咖啡|茶|餐|麵|飯|麥當勞|mcdonald|kfc|sushi|壽司|麵包|蛋糕|奶茶|飲/i.test(pNote)) autoCat = '餐飲美食';
else if (/bus|巴士|mtr|輕軌|taxi|的士|uber|停車|油站|石油|parking/i.test(pNote)) autoCat = '交通通勤';
else if (/7-11|circle|ok|來來|新苗|百佳|parknshop|屈臣氏|watsons|萬寧|mannings|超市|uniqlo|zara|apple|購物/i.test(pNote)) autoCat = '日常購物';
else if (/電費|水費|寬頻|ctm|電訊|房租|管理費/i.test(pNote)) autoCat = '居住帳單';
else autoCat = pType === 'income' ? '其他收入' : '日常購物';
}
}
if (!autoCat) autoCat = pType === 'income' ? '其他收入' : '日常購物';
const defAcc = (state.accounts || []).find(a => a.currency === pCurr) || (state.accounts || [])[0] || null;
const txId = 'tx_sc_' + Date.now();
const prevBal = defAcc ? defAcc.balance : null;
state.transactions.unshift({
id: txId,
type: pType,
amount: Number(pAmtNum.toFixed(2)),
currency: pCurr,
category: autoCat,
note: pNote || '捷徑自動入帳',
date: getLocalIsoDate(),
accountId: defAcc ? defAcc.id : null,
methodLabel: '⚡ Apple Pay / 捷徑',
lockedRates: { ...(state.rates || {}), hkdParity: !!state.hkdParityMode }
});
if (defAcc) {
const delta = convertCurrency(pAmtNum, pCurr, defAcc.currency);
defAcc.balance = Number((pType === 'income' ? defAcc.balance + delta : defAcc.balance - delta).toFixed(2));
}
saveStateToStorage();
renderApp();
showToast(`⚡ 已自動入帳：${pNote || autoCat} ${formatMoney(pAmtNum, pCurr)}`, () => {
state.transactions = state.transactions.filter(t => t.id !== txId);
if (defAcc && prevBal !== null) defAcc.balance = prevBal;
saveStateToStorage();
renderApp();
showToast('已復原該筆自動入帳');
});
} else {
openQuickAddModal({ type: pType, amount: pAmtClean || pAmtRaw, note: pNote, currency: pCurr });
}
} else if (action === 'epay') {
openQuickAddModal({ type: 'expense' });
} else if (action === 'ai') {
state.activeTab = 'portfolio';
state.portfolioSubTab = 'ai';
renderApp();
} else if (action === 'transfer') {
window.openTransferModal && window.openTransferModal();
}
if (window.history && window.history.replaceState) {
window.history.replaceState({}, '', window.location.pathname);
}
}
} catch (err) {}
try {
if (!window.__subtabSwipeBound) {
window.__subtabSwipeBound = true;
const screenEl = document.getElementById('appScreenBody');
if (screenEl) {
let sx = 0, sy = 0, sTime = 0, blocked = false;
screenEl.addEventListener('touchstart', e => {
if (!e.touches || e.touches.length !== 1) { blocked = true; return; }
const t = e.target;
const openModal = document.querySelector('[id$="Modal"]:not(.hidden), #lockScreen:not(.hidden)');
if (openModal) { blocked = true; return; }
if (t && (t.closest('input, textarea, select, canvas, #heroSwipeTrack, .overflow-x-auto'))) { blocked = true; return; }
blocked = false;
sx = e.touches[0].clientX;
sy = e.touches[0].clientY;
sTime = Date.now();
}, { passive: true });
screenEl.addEventListener('touchend', e => {
if (blocked || !e.changedTouches || e.changedTouches.length !== 1) return;
const dt = Date.now() - sTime;
if (dt > 650) return;
const dx = e.changedTouches[0].clientX - sx;
const dy = e.changedTouches[0].clientY - sy;
if (Math.abs(dx) < 62 || Math.abs(dx) < Math.abs(dy) * 1.55) return;
const dir = dx < 0 ? 1 : -1; // swipe left => next subtab, swipe right => prev subtab
let list = null, cur = '', setter = null;
if (state.activeTab === 'ledger') {
  list = ['tx', 'calendar', 'budget']; cur = state.ledgerSubTab || 'tx';
  setter = v => { state.ledgerSubTab = v; };
} else if (state.activeTab === 'portfolio') {
  list = ['holdings', 'goals', 'ai']; cur = state.portfolioSubTab || 'holdings';
  setter = v => { state.portfolioSubTab = v; };
} else if (state.activeTab === 'settings') {
  list = ['space', 'system']; cur = state.settingsSubTab || 'space';
  setter = v => { state.settingsSubTab = v; };
}
if (!list || !setter) return;
const idx = list.indexOf(cur);
const nextIdx = idx + dir;
if (nextIdx >= 0 && nextIdx < list.length) {
  window.__swipeDir = dir > 0 ? 'next' : 'prev';
  setter(list[nextIdx]);
  renderApp();
  screenEl.scrollTo({ top: 0, behavior: 'auto' });
}
}, { passive: true });
}
}
if (syncAutoNightMode(true)) renderApp();
const splashEl = document.getElementById('buckieSplashOverlay');
const splashImg = document.getElementById('buckieSplashImg');
if (splashImg) splashImg.src = getMascotAvatarUrl();
if (splashEl) {
const dismissSplash = () => {
splashEl.classList.add('splash-gone');
setTimeout(() => { splashEl.style.display = 'none'; }, 480);
};
splashEl.addEventListener('click', dismissSplash);
setTimeout(dismissSplash, 900);
}
setInterval(() => syncAutoNightMode(false), 60000);
document.addEventListener('visibilitychange', () => {
if (document.visibilityState === 'visible') {
syncAutoNightMode(false);
if (typeof pullCloudPendingReceipts === 'function') {
pullCloudPendingReceipts('visibility');
}
}
});
const appResumeBootAt = Date.now();
window.addEventListener('focus', () => {
if ((Date.now() - appResumeBootAt) < 1200) return;
syncAutoNightMode(false);
if (typeof pullCloudPendingReceipts === 'function') {
pullCloudPendingReceipts('focus');
}
});
window.addEventListener('pageshow', (e) => {
if (!(e && e.persisted) && (Date.now() - appResumeBootAt) < 1200) return;
syncAutoNightMode(false);
if (typeof pullCloudPendingReceipts === 'function') {
pullCloudPendingReceipts('pageshow');
}
});
// === Samsung One UI / Android Edge-Swipe Back Gesture Modal Interceptor ===
const modalOpenStack = [];
let isHandlingModalPopstate = false;
let ignoredModalPopstates = 0;
window.__getOpenModalStack = () => [...modalOpenStack];
const getVisibleSheetModalIds = () =>
Array.from(document.querySelectorAll('.bm-sheet-backdrop'))
.filter(el => el.id && !el.classList.contains('hidden'))
.map(el => el.id);
const modalBackObserver = new MutationObserver((mutations) => {
const touched = new Set();
mutations.forEach(m => {
if (m.target && m.target.id && m.target.classList.contains('bm-sheet-backdrop')) {
touched.add(m.target);
}
});
if (!touched.size) return;
let openedAny = false;
const closedIds = [];
touched.forEach(el => {
const id = el.id;
const isOpen = !el.classList.contains('hidden');
const idx = modalOpenStack.indexOf(id);
if (isOpen && idx === -1) {
modalOpenStack.push(id);
openedAny = true;
try {
if (window.history && typeof window.history.pushState === 'function') {
window.history.pushState({ modalOpen: true, modalId: id }, '');
}
} catch (_) {}
} else if (!isOpen && idx !== -1) {
modalOpenStack.splice(idx, 1);
closedIds.push(id);
}
});
if (closedIds.length && !openedAny && !isHandlingModalPopstate) {
try {
const st = window.history && window.history.state;
if (st && st.modalOpen && (closedIds.includes(st.modalId) || modalOpenStack.length === 0)) {
ignoredModalPopstates += 1;
window.history.back();
}
} catch (_) {}
}
});
document.querySelectorAll('.bm-sheet-backdrop').forEach(el => {
modalBackObserver.observe(el, { attributes: true, attributeFilter: ['class'] });
});
window.addEventListener('popstate', () => {
if (ignoredModalPopstates > 0) {
ignoredModalPopstates -= 1;
return;
}
for (let i = modalOpenStack.length - 1; i >= 0; i--) {
const el = document.getElementById(modalOpenStack[i]);
if (!el || el.classList.contains('hidden')) modalOpenStack.splice(i, 1);
}
if (modalOpenStack.length === 0) {
const vis = getVisibleSheetModalIds();
if (vis.length) modalOpenStack.push(...vis);
}
if (modalOpenStack.length > 0) {
const topId = modalOpenStack.pop();
const topEl = document.getElementById(topId);
isHandlingModalPopstate = true;
if (topId === 'quickAddModal' && typeof closeQuickAddModal === 'function') {
closeQuickAddModal();
} else if (topEl) {
topEl.classList.add('hidden');
}
triggerHaptic(8);
setTimeout(() => { isHandlingModalPopstate = false; }, 0);
}
});
document.addEventListener('focusin', (e) => {
const t = e.target;
if (!t || !t.closest || !t.closest('.bm-sheet-panel')) return;
if (['INPUT', 'TEXTAREA', 'SELECT'].includes((t.tagName || '').toUpperCase())) {
setTimeout(() => {
try { t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (_) {}
}, 240);
}
});
} catch (err) {}
});
