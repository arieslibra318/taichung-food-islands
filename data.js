export const HEX_R = 2.02;
export const HEX_SPACING = 2.34;

// ---------------------------------------------------------------------------
// 26 座台中美食六角浮島
// 座標 (q, r) 依台中真實相對地理排布：r 越小越北、x 越小越西
// landmark: stall_row 夜市攤棚 / market_hall 市場六角樓 / shop_house 老店街屋
//           bakery 糕餅洋樓 / teahouse 老屋茶館
// hero:     招牌美食 3D 道具
// ---------------------------------------------------------------------------
export const ISLANDS = [
  // ===== 夜市商圈 =====
  {
    id: 'fengjia',
    num: '01',
    name: '逢甲夜市',
    subtitle: 'FENGJIA NIGHT MARKET',
    district: '西屯區・逢甲商圈',
    category: '夜市商圈',
    q: 0,
    r: -1,
    accentColor: '#db6a41',
    deckColor: '#f0e3d2',
    landmark: 'stall_row',
    hero: 'skewer',
    transit: '西屯區文華路至福星路一帶、逢甲大學旁，台灣大道公車轉乘逢甲商圈',
    summary:
      '全台規模最大的夜市之一，範圍從文華路延伸到福星路。緊鄰逢甲大學的學生人潮讓這裡成為台灣夜市流行的風向球，創意小吃幾乎都從這條街發跡。',
    items: [
      { title: '官芝霖大腸包小腸', tag: '創始店', desc: '原味、辣味、蒜味、芥末與黑胡椒多種口味，菜脯蛋、酸菜、小黃瓜塞好塞滿。' },
      { title: '明倫蛋餅', tag: '排隊名店', desc: '傳統粉漿餅皮加蔥花，煎出懷舊風味的厚實蛋餅。' },
      { title: '日船章魚小丸子', tag: '台灣章魚燒始祖', desc: '創始店就在逢甲，隔壁就是明倫蛋餅，是逢甲最經典的排隊組合。' }
    ]
  },
  {
    id: 'yizhong',
    num: '02',
    name: '一中商圈',
    subtitle: 'YIZHONG STREET',
    district: '北區・一中街',
    category: '夜市商圈',
    q: 1,
    r: -1,
    accentColor: '#d95b5b',
    deckColor: '#f2e2da',
    landmark: 'stall_row',
    hero: 'iceCream',
    transit: '北區一中街、育才街與三民路三段，近台中一中、台中捷運與台中車站公車路線',
    summary:
      '以台中一中為核心的學生商圈，從一中街延伸到育才街。新式飲料與創意小吃在這裡汰換得最快，但幾間老味道始終沒走。',
    items: [
      { title: '一中豐仁冰', tag: '傳承 70 年', desc: '酸梅刨冰淋上大紅豆，再加兩球香草冰淇淋，就在一中大門斜對面。' },
      { title: '一中福州包', tag: '老攤長青', desc: '現烤福州包皮薄餡多，是一中街幾十年的排隊小吃。' },
      { title: '學生潮流實驗場', tag: '商圈特色', desc: '台中新飲料與創意小吃的試水區，一條街的攤位每年都在換。' }
    ]
  },
  {
    id: 'zhongxiao',
    num: '03',
    name: '忠孝路夜市',
    subtitle: 'ZHONGXIAO NIGHT MARKET',
    district: '南區・忠孝路',
    category: '夜市商圈',
    q: 1,
    r: 2,
    accentColor: '#cf7438',
    deckColor: '#efe1cf',
    landmark: 'stall_row',
    hero: 'porkRice',
    transit: '南區忠孝路（台中路口至復興路口），近台中車站南側與中山醫學大學',
    summary:
      '老台中的宵夜一條街。傍晚開攤、營業到凌晨，爌肉飯、肉粥與沙茶火鍋沿著忠孝路一字排開，是夜班族與學生的覓食地。',
    items: [
      { title: '忠孝路爌肉飯', tag: '宵夜經典', desc: '整條街的爌肉飯與肉粥老攤，開到深夜仍飄香。' },
      { title: '汕頭沙茶火鍋', tag: '老派味道', desc: '沙茶爐火鍋是忠孝路一帶的老字號類型，冬天人潮最旺。' },
      { title: '現炸蚵嗲與燒肉粥', tag: '深夜熱食', desc: '台式炸物與粥品攤，構成舊城南側的夜間風景。' }
    ]
  },
  {
    id: 'zhonghua',
    num: '04',
    name: '中華路夜市',
    subtitle: 'ZHONGHUA ROAD NIGHT MARKET',
    district: '中區・中華路一段',
    category: '夜市商圈',
    q: -1,
    r: 1,
    accentColor: '#c8603a',
    deckColor: '#f0e2d4',
    landmark: 'stall_row',
    hero: 'drinkCup',
    transit: '中區中華路一段（公園路至民權路），近台中公園與電子街商圈',
    summary:
      '舊城區的老派宵夜街。木瓜牛乳、排骨飯、潤餅與老式冰品構成老台中的夜間記憶，是台中人講「去中華路吃宵夜」的那條路。',
    items: [
      { title: '中華路木瓜牛乳', tag: '老派宵夜', desc: '現打木瓜牛乳攤是舊城夜市的經典飲品，整排招牌幾十年沒變。' },
      { title: '幸發亭蜜豆冰', tag: '台中老式冰品', desc: '發跡於舊城區的蜜豆冰老店，是台中最具代表性的老派冰品。' },
      { title: '深夜排骨飯與炒麵', tag: '宵夜主力', desc: '營業到深夜的台式熱食攤，服務散場與夜班人潮。' }
    ]
  },
  {
    id: 'hanxi',
    num: '05',
    name: '旱溪夜市',
    subtitle: 'HANXI NIGHT MARKET',
    district: '東區・旱溪東路',
    category: '夜市商圈',
    q: 2,
    r: -2,
    accentColor: '#b94e48',
    deckColor: '#eedfd6',
    landmark: 'stall_row',
    hero: 'lantern',
    transit: '東區旱溪東路一段與樂業路口，近台中國際展覽館，開市日沿街設攤',
    summary:
      '沿旱溪排開的大型流動夜市，固定開市日才會出現。攤位規模一眼望不到底，是台中東區週末的宵夜主場。',
    items: [
      { title: '固定開市日限定', tag: '流動夜市', desc: '並非每天營業，開市日人潮綿延整條旱溪東路。' },
      { title: '炸物與鹽酥雞攤陣', tag: '夜市主力', desc: '鹽酥雞、炸魷魚、地瓜球等銅板炸物一字排開。' },
      { title: '冬季薑母鴨與燒酒雞', tag: '季節味道', desc: '入冬後旱溪一帶的補冬攤位飄香整晚。' }
    ]
  },
  {
    id: 'daqing',
    num: '06',
    name: '大慶夜市',
    subtitle: 'DAQING NIGHT MARKET',
    district: '南區・大慶街',
    category: '夜市商圈',
    q: 0,
    r: 3,
    accentColor: '#d44c54',
    deckColor: '#eedcd4',
    landmark: 'stall_row',
    hero: 'noodleBowl',
    transit: '南區大慶街與建國南路一帶，台鐵大慶站步行可達',
    summary:
      '台中南側的平價夜市，客群以附近學校的學生為主。炸物、飲料與台式熱食都壓在銅板價，也是吃得到台中限定「大麵羹」的區域。',
    items: [
      { title: '台中限定大麵羹', tag: '在地味道', desc: '南區大慶街一帶的早餐攤就賣大麵羹，粗鹼麵配蘿蔔乾、韭菜與肉燥。' },
      { title: '平價炸物與手搖飲', tag: '學生客群', desc: '鄰近學區，餐點價位親民，宵夜時段最熱絡。' },
      { title: '台鐵大慶站旁', tag: '交通便利', desc: '搭台鐵區間車到大慶站下車就能逛，是南區學生的覓食圈。' }
    ]
  },
  {
    id: 'donghai',
    num: '07',
    name: '東海別墅商圈',
    subtitle: 'TUNGHAI VILLAGE',
    district: '龍井區・東海商圈',
    category: '夜市商圈',
    q: -1,
    r: -1,
    accentColor: '#4c945c',
    deckColor: '#e6e6d6',
    landmark: 'stall_row',
    hero: 'iceCream',
    transit: '龍井區新興路一帶、東海大學正門旁，台灣大道公車直達東海別墅',
    summary:
      '東海大學門口的學生商圈，又稱東海夜市。因為客群以學生為主，價位親民且幾乎整天都有店家開門，是幾代東海人的共同記憶。',
    items: [
      { title: '東海蓮心冰雞爪凍', tag: '商圈代表', desc: '蓮心冰配滷得透亮的雞腳凍，是東海別墅最有名的組合。' },
      { title: '學生價小吃街', tag: '銅板美食', desc: '以學生為主客群，餐點便宜、營業時間拉得很長。' },
      { title: '路思義教堂順遊', tag: '散步動線', desc: '吃完小吃走進東海校園，貝聿銘設計的路思義教堂就在步行範圍內。' }
    ]
  },
  {
    id: 'miaodong',
    num: '08',
    name: '豐原廟東夜市',
    subtitle: 'MIAODONG SNACK ALLEY',
    district: '豐原區・慈濟宮廟東',
    category: '夜市商圈',
    q: 1,
    r: -3,
    accentColor: '#c2523f',
    deckColor: '#f0ddce',
    landmark: 'stall_row',
    hero: 'lantern',
    transit: '豐原區中正路167巷，台鐵豐原站步行約 8 分、國道 4 號豐原端',
    summary:
      '擠在百公尺窄巷裡的老味道戰場，緊鄰豐原慈濟宮。不論白天或夜晚都擠滿人，是台灣老字號小吃密度最高的巷子之一。',
    items: [
      { title: '清水排骨麵店', tag: '古法排骨酥', desc: '只賣排骨麵、排骨米粉與排骨湯，白鐵桶裡蒸透的帶軟骨排骨酥是全部功夫。' },
      { title: '永芳亭肉粽', tag: '獨步全台', desc: '扁長如大象坐地的古早味肉粽，搭配以當歸、川芎熬出的黑色四神湯。' },
      { title: '金樹鳳梨冰', tag: '1935 年創立', desc: '紅砂糖醃漬鳳梨做成的冰沙，加一份自製杏仁露是幾代人的標配。' }
    ]
  },

  // ===== 傳統市場 =====
  {
    id: 'market2',
    num: '09',
    name: '第二市場',
    subtitle: 'TAICHUNG SECOND MARKET',
    district: '中區・三民路二段',
    category: '傳統市場',
    q: 0,
    r: 0,
    accentColor: '#d9a02b',
    deckColor: '#f3e6cd',
    landmark: 'market_hall',
    hero: 'porkRice',
    transit: '中區三民路二段87號、臺灣大道一段路口，台中車站步行約 10 分',
    summary:
      '百年歷史的「台中人的廚房」。日治時期新富町市場留下六角樓與放射狀的「六條通」，光市場內外就能從清晨吃到晚上，是全台中小吃密度最高的一塊。',
    items: [
      { title: '山河魯肉飯', tag: '清晨開賣', desc: '市場入口的老字號，滷汁秘方是許多饕客的口袋名單，夏天還有麻薏湯。' },
      { title: '王記菜頭粿糯米腸', tag: '40 年老攤', desc: '位在市場中門騎樓下，「菜頭粿＋米腸＋蛋」是老客與老闆之間的默契。' },
      { title: '老賴紅茶', tag: '第二市場標配', desc: '人手一杯的袋裝紅茶，配炸糯米腸是這裡的經典吃法。' }
    ]
  },
  {
    id: 'market5',
    num: '10',
    name: '第五市場',
    subtitle: 'TAICHUNG FIFTH MARKET',
    district: '西區・樂群街',
    category: '傳統市場',
    q: -2,
    r: 0,
    accentColor: '#8a5a3b',
    deckColor: '#eee0cc',
    landmark: 'market_hall',
    hero: 'drinkCup',
    transit: '西區樂群街、自立街與大明街交織，近台中教育大學與忠孝國小',
    summary:
      '由樂群街、自立街與大明街組成的早市，曾被作家劉克襄形容為「舊城的心肺」。紅茶冰配爌肉飯是這裡的標配，從早上六點就開始排隊。',
    items: [
      { title: '太空紅茶冰', tag: '50 年老攤', desc: '創立那年恰逢阿姆斯壯登月而得名，袋裝紅茶是逛早市的必備飲品。' },
      { title: '阿義紅茶冰', tag: '另一派擁護者', desc: '茶香比較濃郁、甜度略高，和太空紅茶冰各有死忠客。' },
      { title: '日棧飯糰', tag: '排隊早餐', desc: '糯米軟Q不黏牙，最特別的是同時加入滷蛋與鹹蛋，賣完為止。' }
    ]
  },
  {
    id: 'market3',
    num: '11',
    name: '第三市場',
    subtitle: 'TAICHUNG THIRD MARKET',
    district: '南區・和平街',
    category: '傳統市場',
    q: 0,
    r: 2,
    accentColor: '#9b6bc9',
    deckColor: '#e8e0ea',
    landmark: 'market_hall',
    hero: 'noodleBowl',
    transit: '南區和平街一帶、台中路口，近台中車站南側與民意街市集',
    summary:
      '最接地氣、沒有觀光氛圍的台中人後院。攤位以蔬果肉類為主，市場外連著民意街市集，也是吃台中限定「大麵羹」的據點之一。',
    items: [
      { title: '第三市場大麵焿', tag: '40 年老攤', desc: '約 40 年前在市場內創業、專攻早餐市場，如今傳到第二代。' },
      { title: '大麵羹的身世', tag: '台中限定', desc: '光復初期物資短缺，店家在麵條裡加鹼粉讓粗麵膨脹耐煮，意外成了庶民小吃。' },
      { title: '民意街市集', tag: '生活圈', desc: '市場外延伸出服飾、包包小商圈，還有「挽臉」等傳統美容工藝。' }
    ]
  },
  {
    id: 'jianguo',
    num: '12',
    name: '建國市場',
    subtitle: 'JIANGUO MARKET',
    district: '東區・建成路',
    category: '傳統市場',
    q: 2,
    r: -1,
    accentColor: '#4888b8',
    deckColor: '#e2e8ee',
    landmark: 'market_hall',
    hero: 'steamer',
    transit: '東區建成路與精武路一帶，台鐵台中站後站側，公車可直達',
    summary:
      '中台灣規模最大的公有零售市場之一，被稱為「台中人的大灶腳」。從舊址搬進新大樓後依舊人聲鼎沸，熟食區藏著不少幾十年的老攤。',
    items: [
      { title: '市場熟食老攤', tag: '清晨開市', desc: '肉粥、炒麵、爌肉飯從天亮前就開賣，是批發與採買人潮的早餐。' },
      { title: '中台灣食材集散地', tag: '市場規模', desc: '蔬果、肉類、南北貨一應俱全，餐飲業者也到這裡進貨。' },
      { title: '年節採買重鎮', tag: '節慶人潮', desc: '年前的糕粿、三牲四果與乾貨都在這裡一次辦齊。' }
    ]
  },

  // ===== 經典小吃（含米其林必比登推介） =====
  {
    id: 'akun',
    num: '13',
    name: '阿坤麵',
    subtitle: 'A KUN NOODLES',
    district: '中區・平等街',
    category: '經典小吃',
    q: 2,
    r: 0,
    accentColor: '#d96e47',
    deckColor: '#f1e4d6',
    landmark: 'shop_house',
    hero: 'noodleBowl',
    transit: '中區平等街142號、光復國小旁，台中車站步行可達',
    summary:
      '中區飄香 50 年的乾麵老店。一碗傳統乾麵配一碗水晶餃湯就是標準點法，連年入選米其林必比登推介。',
    items: [
      { title: '傳統乾麵', tag: '招牌', desc: '油蔥與肉燥拌出的乾麵，拌上店家辣椒醬是老客吃法。' },
      { title: '水晶餃湯', tag: '必點配湯', desc: '透明餃皮包著肉餡，和乾麵是幾十年不變的固定組合。' },
      { title: '必比登推介', tag: '米其林肯定', desc: '以傳統乾麵與滷味小吃連年入選《臺灣米其林指南》必比登推介。' }
    ]
  },
  {
    id: 'fudingwang',
    num: '14',
    name: '富鼎旺豬腳',
    subtitle: 'FU DING WANG',
    district: '中區・臺灣大道一段',
    category: '經典小吃',
    q: -1,
    r: 0,
    accentColor: '#a8552f',
    deckColor: '#f0e0d0',
    landmark: 'shop_house',
    hero: 'porkKnuckle',
    transit: '中區臺灣大道一段560號，近台中車站與中華路夜市',
    summary:
      '老台中人心中的滷味指標。招牌蹄膀飯滷得入味、肥而不膩，以滷味與米飯料理連年入選必比登推介。',
    items: [
      { title: '蹄膀飯', tag: '招牌必點', desc: '滷到透的蹄膀蓋在白飯上，肥而不膩是老客共識。' },
      { title: '滷肉飯與滷味拼盤', tag: '必比登推介', desc: '以滷味為核心的台灣菜老店，小菜也是整桌必點。' },
      { title: '舊城散步起點', tag: '店址位置', desc: '就在台灣大道起點，吃完散步十分鐘就到第二市場。' }
    ]
  },
  {
    id: 'rouyuan',
    num: '15',
    name: '台中肉員',
    subtitle: 'TAICHUNG MEATBALL',
    district: '南區・復興路三段',
    category: '經典小吃',
    q: 1,
    r: 1,
    accentColor: '#c45642',
    deckColor: '#f0e1d5',
    landmark: 'shop_house',
    hero: 'meatBall',
    transit: '南區復興路三段，近台中文化創意產業園區與台中車站',
    summary:
      '開業近百年的肉圓老店。在來米漿外皮低溫油泡後淋上米醬，是台中肉圓的標準樣貌，連年入選必比登推介。',
    items: [
      { title: '肉圓', tag: '招牌必點', desc: '外皮軟Q、內餡是筍丁與肉塊，淋上店家特調米醬。' },
      { title: '羹湯與四神湯', tag: '固定配湯', desc: '一份肉圓配一碗湯，是台中人吃肉圓的標準組合。' },
      { title: '必比登推介', tag: '米其林肯定', desc: '以傳統肉圓與羹湯連年獲得必比登推介。' }
    ]
  },
  {
    id: 'yejianbu',
    num: '16',
    name: '夜間部爌肉飯',
    subtitle: 'YE JIAN BU PORK RICE',
    district: '西區・精誠路',
    category: '經典小吃',
    q: -2,
    r: 2,
    accentColor: '#b5643a',
    deckColor: '#f1e3d3',
    landmark: 'shop_house',
    hero: 'porkRice',
    transit: '西區精誠路109號，近公益路與美村路商圈',
    summary:
      '台中人把爌肉飯當早餐吃的代表店家。招牌爌肉飯配一碗豬血湯，連年入選米其林必比登推介。',
    items: [
      { title: '爌肉飯', tag: '招牌必點', desc: '滷得透亮的大塊爌肉蓋在白飯上，油脂與醬香是靈魂。' },
      { title: '豬血湯', tag: '固定組合', desc: '爌肉飯配豬血湯，是台中式的標準吃法。' },
      { title: '台中早餐文化', tag: '飲食脈絡', desc: '大碗公爌肉飯在台中格外流行，不少台中人一早就吃這一味。' }
    ]
  },
  {
    id: 'fuzhuangyuan',
    num: '17',
    name: '富狀元豬腳',
    subtitle: 'FU ZHUANG YUAN',
    district: '西區・美村路一段',
    category: '經典小吃',
    q: -3,
    r: 2,
    accentColor: '#8f5a3c',
    deckColor: '#eee1d1',
    landmark: 'shop_house',
    hero: 'porkKnuckle',
    transit: '西區美村路一段203號，近公益路商圈與審計新村',
    summary:
      '以醬滷豬腳聞名的台菜小店。豬皮滷到帶膠質、骨肉易分離，鹹甜醬香是連年入選必比登推介的招牌。',
    items: [
      { title: '醬滷豬腳', tag: '招牌', desc: '滷得透但不死鹹，豬皮帶膠質，一吸就骨肉分離。' },
      { title: '台式小菜', tag: '必比登推介', desc: '搭配滷味與家常小菜，是整桌一起點的吃法。' },
      { title: '公益路美食圈', tag: '店址位置', desc: '就在美村路上，散步可達審計新村與草悟道。' }
    ]
  },
  {
    id: 'dongmu',
    num: '18',
    name: '東沐。食在',
    subtitle: 'DONG MU · NEW 2026',
    district: '北區・英才路',
    category: '經典小吃',
    q: 1,
    r: -2,
    accentColor: '#6f7f4a',
    deckColor: '#e8e8d6',
    landmark: 'shop_house',
    hero: 'noodleBowl',
    transit: '北區英才路317號，近國立自然科學博物館與台灣大道',
    summary:
      '2026 年台中唯一新入選必比登推介的店家，主打家常鴨肉料理。科博館附近的排隊鴨肉飯小店，被網友稱作文青風的紫米鴨肉飯專賣店。',
    items: [
      { title: '紅油蒜味鴨肉乾拌麵', tag: '招牌必點', desc: '鮮嫩鴨肉搭油蔥與紅油醬汁，香氣十足。' },
      { title: '慢熬鴨骨湯', tag: '每日現做', desc: '鴨肉每日現做，鴨骨湯以慢火熬煮數小時，配餛飩湯與燙青菜。' },
      { title: '2026 新入選', tag: '必比登推介', desc: '《2026 臺灣米其林指南》台中 23 家必比登中唯一新進榜的店家。' }
    ]
  },
  {
    id: 'hushe',
    num: '19',
    name: '滬舍餘味',
    subtitle: 'HU SHE YU WEI',
    district: '南屯區・公益路二段',
    category: '經典小吃',
    q: -1,
    r: 3,
    accentColor: '#c7823a',
    deckColor: '#f1e5d2',
    landmark: 'shop_house',
    hero: 'steamer',
    transit: '南屯區公益路二段537號，近文心路與大墩路商圈',
    summary:
      '南屯公益路上的上海味小吃名店。鮮肉生煎包每天門口都圍著排隊人潮，連年入選米其林必比登推介。',
    items: [
      { title: '鮮肉生煎包', tag: '招牌必點', desc: '底部煎得焦香、內餡湯汁飽滿，是排隊的主因。' },
      { title: '上海麵點', tag: '必比登推介', desc: '以上海菜與麵點入選《臺灣米其林指南》必比登推介。' },
      { title: '公益路軸線', tag: '店址位置', desc: '位在台中餐飲密度最高的公益路上，周邊餐廳連成一片。' }
    ]
  },
  {
    id: 'qingshui',
    num: '20',
    name: '清水米糕老街',
    subtitle: 'QINGSHUI RICE CAKE STREET',
    district: '清水區・中興街',
    category: '經典小吃',
    q: 0,
    r: -2,
    accentColor: '#3a9ea5',
    deckColor: '#dfe8e4',
    landmark: 'shop_house',
    hero: 'riceTube',
    transit: '清水區中興街與西寧路一帶，台鐵清水站、國道 3 號清水交流道',
    summary:
      '筒仔米糕的發跡地。1933 年創立的王塔米糕把獨門口味教給四名徒弟，徒弟們各自開業後才有今天清水米糕的盛況，如今幾家名店在同一條街上各擁信徒。',
    items: [
      { title: '王塔米糕', tag: '清水米糕始祖', desc: '1933 年創立，是清水米糕中唯一保留蚵乾的老店，銅製筒仔裡還有三層肉與蝦米。' },
      { title: '阿財米糕', tag: '50 年排隊名店', desc: '糯米Q彈、淋上獨門醬汁，鋪上油脂豐富、入口即化的爌肉。' },
      { title: '老士官擀麵', tag: '必比登推介', desc: '清水鎮南街的手擀麵老店，麵條帶勁、酸辣豆腐開胃，早上八點就客滿。' }
    ]
  },

  // ===== 甜點伴手禮 =====
  {
    id: 'miyahara',
    num: '21',
    name: '宮原眼科',
    subtitle: 'MIYAHARA',
    district: '中區・中山路',
    category: '甜點伴手禮',
    q: 0,
    r: 1,
    accentColor: '#9c4a3c',
    deckColor: '#f0ddd4',
    landmark: 'bakery',
    hero: 'iceTower',
    transit: '中區中山路20號、綠川旁，台中車站步行約 3 分',
    summary:
      '日治時期眼科醫院改建的甜點殿堂。紅磚老屋裡的挑高書牆與冰淇淋塔，是台中門面級的伴手禮店，也是車站旁最好拍的一棟老房子。',
    items: [
      { title: '冰淇淋塔', tag: '招牌', desc: '堆疊成塔的冰淇淋，可選台灣茶與水果口味，再加餅乾與蛋糕。' },
      { title: '紅磚老屋書牆', tag: '建築亮點', desc: '老診所改造，挑高書架與拱廊成為必拍場景。' },
      { title: '醉月樓', tag: '必比登推介', desc: '同棟二樓的台灣菜餐廳同樣連年入選必比登推介。' }
    ]
  },
  {
    id: 'sunbiscuit',
    num: '22',
    name: '自由路太陽餅街',
    subtitle: 'SUN CAKE STREET',
    district: '中區・自由路二段',
    category: '甜點伴手禮',
    q: 1,
    r: 0,
    accentColor: '#e0a32c',
    deckColor: '#f5e8c9',
    landmark: 'bakery',
    hero: 'sunCake',
    transit: '中區自由路二段一帶，台中車站步行約 8 分；全安堂位於臺灣大道一段',
    summary:
      '數十年來自由路聚集大批烘焙業者，形成一條太陽餅街。台中是台灣的糕餅之都，而太陽餅就是這座城市最有名的名片。',
    items: [
      { title: '全安堂台灣太陽餅博物館', tag: '1909 年老屋', desc: '日治時期全安堂藥局改造，2015 年與太陽餅創始家族結合成博物館，可體驗太陽餅 DIY。' },
      { title: '太陽餅的身世', tag: '糕餅系譜', desc: '魏清海（阿明師）1949 年在北屯創元明商店，1950 年代太陽堂於繼光街開業、後遷自由路一炮而紅。' },
      { title: '一福堂檸檬餅', tag: '百年糕餅店', desc: '台灣第一個推出檸檬蛋糕的糕餅店，店裡相傳四代都稱它「檸檬餅」。' }
    ]
  },
  {
    id: 'chunshuitang',
    num: '23',
    name: '春水堂 四維創始店',
    subtitle: 'CHUN SHUI TANG · BOBA ORIGIN',
    district: '西區・四維街',
    category: '甜點伴手禮',
    q: -2,
    r: 1,
    accentColor: '#5f7a4a',
    deckColor: '#e7e9d8',
    landmark: 'teahouse',
    hero: 'boba',
    transit: '西區四維街，近市民廣場、美術館綠園道與公益路商圈',
    summary:
      '珍珠奶茶的發源地。1983 年劉漢介在西區四維街創立陽羨茶行，以雪克器搖出世界第一杯泡沫紅茶；1987 年把粉圓加進冰奶茶，從此改寫全球飲料史。',
    items: [
      { title: '1983 陽羨茶行', tag: '品牌起點', desc: '創辦人劉漢介在四維街創立，1988 年正式更名為春水堂人文茶館。' },
      { title: '世界第一杯泡沫紅茶', tag: '冷飲茶革命', desc: '從西式酒吧吧檯得到靈感，首創用雪克器搖製冰茶，帶出細緻泡沫。' },
      { title: '1987 珍珠奶茶誕生', tag: '全球現象', desc: '把台灣傳統小吃粉圓加入冰調奶茶，成為台灣最具代表性的飲食名片。' }
    ]
  },
  {
    id: 'nantun',
    num: '24',
    name: '南屯老街犁頭店',
    subtitle: 'NANTUN OLD STREET',
    district: '南屯區・萬和路一段',
    category: '甜點伴手禮',
    q: -2,
    r: 3,
    accentColor: '#5a8f4e',
    deckColor: '#e4e9d4',
    landmark: 'teahouse',
    hero: 'leafBowl',
    transit: '南屯區萬和路一段、萬和宮旁，南屯路二段「三角街仔」路口',
    summary:
      '台中最早開發的區域之一，又稱「台中第一街」犁頭店街。圍著三百多年的萬和宮形成糕餅與麻芛的大本營，是台中味道的源頭。',
    items: [
      { title: '麻芛湯', tag: '台中限定・夏日', desc: '黃麻嫩葉經搓、揉、洗去苦，加地瓜與小魚乾煮成碧綠濃湯，每年 5 至 9 月盛產。' },
      { title: '林金生香餅行', tag: '百年糕餅', desc: '把麻芛做進糕餅的老店，是南屯老街最具代表性的伴手禮。' },
      { title: '三角街人文茶館', tag: '創意麻芛', desc: '麻芛曬乾磨粉做成麻芛茶與麻芛奶茶，被稱為「台式抹茶」。' }
    ]
  },
  {
    id: 'shenji',
    num: '25',
    name: '審計新村・公益路',
    subtitle: 'SHEN CHI NEW VILLAGE',
    district: '西區・民生路368巷',
    category: '甜點伴手禮',
    q: -1,
    r: 2,
    accentColor: '#c9705f',
    deckColor: '#f0e2dc',
    landmark: 'teahouse',
    hero: 'cake',
    transit: '西區民生路368巷，近公益路餐飲街、草悟道與國立台灣美術館',
    summary:
      '老審計處宿舍改造的文創聚落，手作市集與甜點店藏在老公寓裡。一旁的公益路則是台中餐飲密度最高的一條路，從早餐吃到宵夜都不重複。',
    items: [
      { title: '審計新村市集', tag: '文創聚落', desc: '老宿舍改造的街區，假日有手作市集與甜點、飲料小攤。' },
      { title: '公益路餐飲軸線', tag: '美食密度', desc: '從美村路一路到文心路，餐廳、火鍋與手搖飲連成一片。' },
      { title: '草悟道綠帶', tag: '散步動線', desc: '從審計新村沿草悟道可一路走到勤美與國立台灣美術館。' }
    ]
  },
  {
    id: 'dajia',
    num: '26',
    name: '大甲鎮瀾宮商圈',
    subtitle: 'DAJIA MAZU TEMPLE',
    district: '大甲區・蔣公路',
    category: '甜點伴手禮',
    q: 0,
    r: -3,
    accentColor: '#c06a3e',
    deckColor: '#f1e0cd',
    landmark: 'bakery',
    hero: 'giftBox',
    transit: '大甲區順天路鎮瀾宮周邊，台鐵大甲站步行約 12 分、國道 3 號大甲交流道',
    summary:
      '大甲媽祖遶境的起駕地。鎮瀾宮前的蔣公路夜市與周邊糕餅店連成一線，奶油酥餅與芋頭製品是台中最具代表性的廟口伴手禮。',
    items: [
      { title: '裕珍馨奶油酥餅', tag: '大甲名產', desc: '酥皮層層包覆麥芽內餡，是大甲最具代表性的伴手禮。' },
      { title: '蔣公路夜市', tag: '廟口小吃', desc: '鎮瀾宮前的廟埕夜市，芋頭製品、筒仔米糕與鴨肉羹整排擺開。' },
      { title: '大甲芋頭', tag: '在地食材', desc: '大安溪沖積地養出的檳榔心芋，做成芋圓、芋頭酥最出名。' }
    ]
  }
];

// ---------------------------------------------------------------------------
// 22 條跨島美食動線
// ---------------------------------------------------------------------------
export const FLOWS = [
  {
    id: 'F1',
    from: 'market5',
    to: 'yejianbu',
    role: '早餐爌肉客',
    resource: '袋裝紅茶冰',
    color: '#8a5a3b',
    title: '台中式早餐爌肉飯線',
    description: '從第五市場的袋裝紅茶冰與日棧飯糰出發，一路吃到精誠路的夜間部爌肉飯，完整走過台中人把重口味當早餐的習慣。'
  },
  {
    id: 'F2',
    from: 'chunshuitang',
    to: 'yizhong',
    role: '手搖飲朝聖客',
    resource: '珍珠奶茶',
    color: '#5f7a4a',
    title: '珍奶發源地朝聖線',
    description: '從四維街的珍珠奶茶發源地，走到一中商圈最新的手搖飲攤位，看同一杯茶飲四十年間的變形。'
  },
  {
    id: 'F3',
    from: 'sunbiscuit',
    to: 'miyahara',
    role: '伴手禮採買客',
    resource: '太陽餅禮盒',
    color: '#e0a32c',
    title: '舊城糕餅伴手禮線',
    description: '自由路太陽餅街買完酥餅，轉進中山路的宮原眼科挑冰淇淋與餅乾禮盒，兩站都在台中車站步行圈內。'
  },
  {
    id: 'F4',
    from: 'akun',
    to: 'fudingwang',
    role: '必比登獵人',
    resource: '米其林口袋名單',
    color: '#d96e47',
    title: '中區必比登小吃巡禮',
    description: '平等街的阿坤麵乾麵配水晶餃湯，接著走到臺灣大道一段的富鼎旺吃蹄膀飯，兩家都是中區的必比登常客。'
  },
  {
    id: 'F5',
    from: 'market2',
    to: 'market5',
    role: '市場早市客',
    resource: '菜頭粿與米腸',
    color: '#d9a02b',
    title: '百年市場早市串連線',
    description: '從第二市場的六角樓逛到第五市場的樂群街，兩座日治時期留下的市場撐起台中人的日常廚房。'
  },
  {
    id: 'F6',
    from: 'market3',
    to: 'daqing',
    role: '大麵羹研究者',
    resource: '一碗大麵羹',
    color: '#9b6bc9',
    title: '台中限定大麵羹線',
    description: '第三市場的 40 年老攤吃原味大麵羹，再往南到大慶街比較另一家的鹼味濃淡，這味出了台中就很難找到。'
  },
  {
    id: 'F7',
    from: 'qingshui',
    to: 'dajia',
    role: '海線小吃旅人',
    resource: '筒仔米糕',
    color: '#3a9ea5',
    title: '海線米糕與糕餅線',
    description: '從清水的筒仔米糕發跡地往北到大甲鎮瀾宮，一路吃米糕、肉圓再帶一盒奶油酥餅回家。'
  },
  {
    id: 'F8',
    from: 'dajia',
    to: 'miaodong',
    role: '廟口進香客',
    resource: '奶油酥餅',
    color: '#c06a3e',
    title: '媽祖廟口糕餅線',
    description: '大甲鎮瀾宮與豐原慈濟宮都是糕餅重鎮，兩座廟口把台中糕餅之都的名號撐起來。'
  },
  {
    id: 'F9',
    from: 'miaodong',
    to: 'yizhong',
    role: '排骨酥麵愛好者',
    resource: '排骨酥麵',
    color: '#c2523f',
    title: '廟東南下學生街線',
    description: '從豐原廟東的清水排骨麵一路南下到一中商圈，走完台中最老與最年輕的兩個小吃聚落。'
  },
  {
    id: 'F10',
    from: 'fengjia',
    to: 'donghai',
    role: '夜市宵夜團',
    resource: '大腸包小腸',
    color: '#db6a41',
    title: '台灣大道夜市接力線',
    description: '沿台灣大道從逢甲夜市一路吃到東海別墅，兩座大學商圈的宵夜場幾乎整夜不熄燈。'
  },
  {
    id: 'F11',
    from: 'hanxi',
    to: 'jianguo',
    role: '週末夜市客',
    resource: '鹽酥雞',
    color: '#b94e48',
    title: '東區夜市市場線',
    description: '旱溪夜市開市日的炸物攤陣，對接建國市場清晨的熟食老攤，東區從深夜忙到天亮。'
  },
  {
    id: 'F12',
    from: 'dongmu',
    to: 'fengjia',
    role: '鴨肉飯排隊客',
    resource: '鴨肉乾拌麵',
    color: '#6f7f4a',
    title: '科博館新秀排隊線',
    description: '英才路的東沐。食在是 2026 年台中唯一新入選必比登的店家，吃完往西就接上逢甲商圈。'
  },
  {
    id: 'F13',
    from: 'rouyuan',
    to: 'market2',
    role: '肉圓對決裁判',
    resource: '一份肉圓',
    color: '#c45642',
    title: '台中肉圓對決線',
    description: '復興路的台中肉員與第二市場的肉丸老攤，是台中人爭論不休的兩種肉圓流派。'
  },
  {
    id: 'F14',
    from: 'fuzhuangyuan',
    to: 'fudingwang',
    role: '豬腳控',
    resource: '醬滷豬腳',
    color: '#8f5a3c',
    title: '台中豬腳雙雄線',
    description: '美村路的富狀元與臺灣大道的富鼎旺，一家主打醬滷豬腳、一家主打蹄膀飯，都是必比登常客。'
  },
  {
    id: 'F15',
    from: 'hushe',
    to: 'shenji',
    role: '公益路覓食客',
    resource: '鮮肉生煎包',
    color: '#c7823a',
    title: '公益路生煎包甜點線',
    description: '從公益路二段的滬舍餘味生煎包，走到審計新村的甜點與市集，鹹甜一次解決。'
  },
  {
    id: 'F16',
    from: 'nantun',
    to: 'market2',
    role: '麻芛季節限定客',
    resource: '碧綠麻芛湯',
    color: '#5a8f4e',
    title: '麻芛夏日限定線',
    description: '麻芛從南屯犁頭店的黃麻田出發，夏天在第二市場的老攤也喝得到，是台中獨有的季節味道。'
  },
  {
    id: 'F17',
    from: 'zhonghua',
    to: 'yizhong',
    role: '冰品消暑客',
    resource: '蜜豆冰與豐仁冰',
    color: '#c8603a',
    title: '老派冰品消暑線',
    description: '中華路的蜜豆冰與一中街的豐仁冰，一碗是日式冰品的遺緒、一碗是酸梅冰加香草冰淇淋。'
  },
  {
    id: 'F18',
    from: 'zhongxiao',
    to: 'zhonghua',
    role: '深夜覓食客',
    resource: '爌肉飯與木瓜牛乳',
    color: '#cf7438',
    title: '舊城老派宵夜線',
    description: '忠孝路的爌肉飯吃到凌晨，再散步到中華路喝一杯現打木瓜牛乳，是老台中的標準宵夜路線。'
  },
  {
    id: 'F19',
    from: 'jianguo',
    to: 'market2',
    role: '市場採買人',
    resource: '一籃在地食材',
    color: '#4888b8',
    title: '大灶腳食材集散線',
    description: '建國市場批來的食材流進第二市場的小吃攤，兩座市場構成台中的供應鏈與廚房。'
  },
  {
    id: 'F20',
    from: 'shenji',
    to: 'chunshuitang',
    role: '草悟道散步客',
    resource: '一杯手沖與茶',
    color: '#c9705f',
    title: '草悟道甜點茶飲線',
    description: '沿草悟道從審計新村散步到四維街，老宿舍的甜點與人文茶館的冷飲茶同屬西區的慢步調。'
  },
  {
    id: 'F21',
    from: 'miyahara',
    to: 'market2',
    role: '車站旅人',
    resource: '冰淇淋塔',
    color: '#9c4a3c',
    title: '台中車站十分鐘美食圈',
    description: '從宮原眼科的冰淇淋塔走到第二市場的魯肉飯，十分鐘內吃完台中觀光與在地兩種樣貌。'
  },
  {
    id: 'F22',
    from: 'daqing',
    to: 'zhongxiao',
    role: '學生宵夜團',
    resource: '銅板炸物',
    color: '#d44c54',
    title: '南區學生宵夜線',
    description: '大慶夜市的平價炸物接上忠孝路的深夜熱食，南區的宵夜場由學生與夜班族撐起。'
  }
];

export const DAY_PRESETS = {
  dawn: {
    label: '清晨',
    zenith: '#6488b8',
    horizon: '#f7c59f',
    ground: '#e9c7b0',
    sunPos: [30, 12, 16],
    sunColor: '#ffbe82',
    sunIntensity: 1.45,
    hemiSky: '#ffd9b8',
    hemiGround: '#7e6d68',
    hemiIntensity: 0.95,
    waterColor: '#5c9aa8',
    nightFactor: 0.15
  },
  day: {
    label: '白天',
    zenith: '#7ab9d9',
    horizon: '#f7efe3',
    ground: '#e7d9cd',
    sunPos: [20, 28, 16],
    sunColor: '#fff5e4',
    sunIntensity: 2.15,
    hemiSky: '#fffaf0',
    hemiGround: '#8b7b70',
    hemiIntensity: 1.15,
    waterColor: '#5db1b6',
    nightFactor: 0.0
  },
  dusk: {
    label: '黃昏',
    zenith: '#464d7a',
    horizon: '#ee8b68',
    ground: '#9d6a64',
    sunPos: [-28, 10, 14],
    sunColor: '#ff8e5c',
    sunIntensity: 1.55,
    hemiSky: '#ff9d78',
    hemiGround: '#51414e',
    hemiIntensity: 0.85,
    waterColor: '#48798e',
    nightFactor: 0.45
  },
  night: {
    label: '夜晚',
    zenith: '#11192e',
    horizon: '#263455',
    ground: '#161c2c',
    sunPos: [-14, 20, -16],
    sunColor: '#9ab6ff',
    sunIntensity: 0.72,
    hemiSky: '#435a8a',
    hemiGround: '#1b2030',
    hemiIntensity: 0.58,
    waterColor: '#214559',
    nightFactor: 1.0
  }
};
