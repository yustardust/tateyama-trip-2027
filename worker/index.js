// 立山黑部雪之大谷之旅・圓窩 API（Cloudflare Workers + D1，綁定名稱 DB）
// 從印度金三角的圓窩複製過來，改成這團的團員；其他網址交給 site 資料夾（靜態網站）
const SLOTS = { by: '博宇', hy: '慧玉', gp: '光平', lx: '樂嫙', th: '亭瀚', yy: '毓茵' };
const ADMIN = 'yy';
const DOGS = ['shiba', 'corgi', 'gsd', 'collie', 'doberman', 'husky', 'golden', 'maltese', 'dachs', 'shihtzu', 'poodle', 'beagle', 'bulldog', 'pomeranian', 'chihuahua', 'samoyed', 'bernese'];
const CROPS = {
  tk_cucumber: { name: '淺漬小黃瓜', e: '🫙', h: 0, n: 0, p: 10, r: 0, fish: 1, junk: 1, tk: 'cucumber' },
  tk_eggplant: { name: '柴漬茄子', e: '🫙', h: 0, n: 0, p: 13, r: 0, fish: 1, junk: 1, tk: 'eggplant' },
  tk_carrot: { name: '糠漬胡蘿蔔', e: '🫙', h: 0, n: 0, p: 13, r: 0, fish: 1, junk: 1, tk: 'carrot' },
  tk_pineapple: { name: '澤庵白蘿蔔', e: '🫙', h: 0, n: 0, p: 20, r: 0, fish: 1, junk: 1, tk: 'pineapple' },
  tk_cardamom: { name: '山葵漬', e: '🫙', h: 0, n: 0, p: 38, r: 0, fish: 1, junk: 1, tk: 'cardamom' },
  tk_cinnamon: { name: '味噌漬牛蒡', e: '🫙', h: 0, n: 0, p: 38, r: 0, fish: 1, junk: 1, tk: 'cinnamon' },
  b_rfeather: { name: '雷鳥的白羽毛', e: '✨', h: 0, n: 0, p: 30, r: 0, fish: 1, junk: 1, bird: 'raicho' },
  b_kuroyuri: { name: '黑百合', e: '✨', h: 0, n: 0, p: 150, r: 0, fish: 1, junk: 1, bird: 'raicho' },
  b_stone: { name: '梓川圓石', e: '✨', h: 0, n: 0, p: 15, r: 0, fish: 1, junk: 1, bird: 'kawagarasu' },
  b_sakin: { name: '砂金', e: '✨', h: 0, n: 0, p: 120, r: 0, fish: 1, junk: 1, bird: 'kawagarasu' },
  b_acorn: { name: '橡實', e: '✨', h: 0, n: 0, p: 20, r: 0, fish: 1, junk: 1, bird: 'kitsutsuki' },
  b_amber: { name: '琥珀', e: '✨', h: 0, n: 0, p: 150, r: 0, fish: 1, junk: 1, bird: 'kitsutsuki' },
  b_coins: { name: '小偷掉的零錢', e: '✨', h: 0, n: 0, p: 25, r: 0, fish: 1, junk: 1, bird: 'fukuro' },
  b_watch: { name: '懷錶', e: '✨', h: 0, n: 0, p: 130, r: 0, fish: 1, junk: 1, bird: 'fukuro' },
  b_aburaage: { name: '油豆皮', e: '✨', h: 0, n: 0, p: 25, r: 0, fish: 1, junk: 1, bird: 'tobi' },
  b_taiyaki: { name: '鯛魚燒', e: '✨', h: 0, n: 0, p: 90, r: 0, fish: 1, junk: 1, bird: 'tobi' },
  b_shiroebi: { name: '白蝦', e: '✨', h: 0, n: 0, p: 30, r: 0, fish: 1, junk: 1, bird: 'kamome' },
  b_ukidama: { name: '玻璃浮球', e: '✨', h: 0, n: 0, p: 140, r: 0, fish: 1, junk: 1, bird: 'kamome' },
  b_ramune: { name: '玻璃彈珠', e: '✨', h: 0, n: 0, p: 15, r: 0, fish: 1, junk: 1, bird: 'sekirei' },
  b_hisui: { name: '翡翠原石', e: '✨', h: 0, n: 0, p: 160, r: 0, fish: 1, junk: 1, bird: 'sekirei' },
  b_clover: { name: '白詰草', e: '✨', h: 0, n: 0, p: 15, r: 0, fish: 1, junk: 1, bird: 'tsubame' },
  b_clover4: { name: '四葉幸運草', e: '✨', h: 0, n: 0, p: 120, r: 0, fish: 1, junk: 1, bird: 'tsubame' },
  b_goldegg: { name: '金色的蛋', e: '✨', h: 0, n: 0, p: 200, r: 0, fish: 1, junk: 1, bird: 'niwatori' },
  b_kinpaku: { name: '金澤金箔', e: '✨', h: 0, n: 0, p: 100, r: 0, fish: 1, junk: 1, bird: 'tsuru' },
  chili:  { name: '辣椒', e: '🌶️', h: 2, n: 8, p: 3, r: 0 },
  tea:    { name: '茶葉', e: '🍃', h: 3, n: 10, p: 3, r: 0 },
  banana: { name: '柿子', e: '🟠', h: 4, n: 8, p: 5, r: 0, tree: 1 }, // tree：只能靠果樹結果，田地不能種
  onion:  { name: '洋蔥', e: '🧅', h: 5, n: 10, p: 5, r: 0, buy: 1 },
  rice:   { name: '稻米', e: '🌾', h: 6, n: 12, p: 5, r: 0, buy: 1 },
  mango:  { name: '呉羽梨', e: '🍐', h: 8, n: 10, p: 9, r: 0, tree: 1 },
  tomato:  { name: '番茄', e: '🍅', h: 2, n: 8, p: 4, r: 0, buy: 1 },
  eggplant:{ name: '茄子', e: '🍆', h: 3, n: 8, p: 5, r: 0, buy: 1 },
  cucumber:{ name: '小黃瓜', e: '🥒', h: 2, n: 8, p: 4, r: 0, buy: 1 },
  carrot:  { name: '胡蘿蔔', e: '🥕', h: 3, n: 9, p: 5, r: 0, buy: 1 },
  potato:  { name: '馬鈴薯', e: '🥔', h: 4, n: 10, p: 5, r: 0, buy: 1 },
  corn:    { name: '玉米', e: '🌽', h: 4, n: 8, p: 7, r: 0, buy: 1 },
  pumpkin: { name: '南瓜', e: '🎃', h: 6, n: 5, p: 14, r: 0, buy: 1 },
  melon:   { name: '西瓜', e: '🍉', h: 6, n: 4, p: 18, r: 0, buy: 1 },
  cotton:  { name: '和棉', e: '☁️', h: 5, n: 6, p: 10, r: 0, buy: 1 },
  wheat:   { name: '小麥', e: '🍞', h: 4, n: 10, p: 5, r: 0, buy: 1 },
  cumin:   { name: '大豆', e: '🫘', h: 3, n: 8, p: 6, r: 0, buy: 1 },
  cardam2: { name: '毛豆', e: '🫛', h: 4, n: 8, p: 7, r: 0, buy: 1 },
  assam:   { name: '加賀棒茶', e: '🍂', h: 4, n: 8, p: 7, r: 0, buy: 1 },
  darjtea: { name: '煎茶', e: '🍃', h: 5, n: 8, p: 8, r: 0, buy: 1 },
  coffee:  { name: '紅豆', e: '🫘', h: 5, n: 8, p: 8, r: 0, buy: 1 },
  // 特別種子：r 1 稀有、2 珍貴、3 傳說（只能靠拾獲取得）
  marigold: { name: '礪波鬱金香', e: '🌷', h: 3, n: 6, p: 8, r: 1, col: ['#FFB347', '#E8701A'] },
  jasmine:  { name: '越前水仙', e: '🌼', h: 3, n: 6, p: 8, r: 1, col: ['#FFFFFF', '#CFE3C2'] },
  sugarcane:{ name: '孟宗竹', e: '🎋', h: 3, n: 6, p: 8, r: 1, col: ['#C8E66E', '#5E9E3A'] },
  coconut:  { name: '丹波栗', e: '🌰', h: 3, n: 6, p: 8, r: 1, tree: 1, col: ['#E9D3B0', '#8A5A34'] },
  cashew:   { name: '銀杏果', e: '🌰', h: 3, n: 6, p: 8, r: 1, col: ['#F6DFA8', '#C9963E'] },
  pineapple:{ name: '白蘿蔔', e: '🥬', h: 3, n: 6, p: 8, r: 1, col: ['#FFE16B', '#D9A21E'] },
  darjeeling:{ name: '玉露', e: '🍵', h: 5, n: 5, p: 15, r: 2, col: ['#F2C46B', '#9A4E1E'] },
  rose:     { name: '玫瑰', e: '🌹', h: 5, n: 5, p: 15, r: 2, col: ['#FFC2D4', '#C2185B'] },
  cardamom: { name: '安曇野山葵', e: '🌱', h: 5, n: 5, p: 15, r: 2, col: ['#C9F2C2', '#2E8B57'] },
  grape:    { name: '信州巨峰', e: '🍇', h: 5, n: 5, p: 15, r: 2, col: ['#D9C2F2', '#6A3FA0'] },
  cinnamon: { name: '牛蒡', e: '🪵', h: 5, n: 5, p: 15, r: 2, col: ['#E8B98A', '#8A4A22'] },
  dates:    { name: '丹波黑豆', e: '🫘', h: 5, n: 5, p: 15, r: 2, col: ['#F2D29A', '#7A4A1E'] },
  saffron:  { name: '白山黑百合', e: '🌸', h: 8, n: 4, p: 30, r: 3, col: ['#E8C8FF', '#7B3FC4'] },
  alphonso: { name: '信州蜜蘋果', e: '🍎', h: 8, n: 4, p: 30, r: 3, col: ['#FFF0A0', '#E0A800'] },
  peacock:  { name: '水芭蕉', e: '🤍', h: 8, n: 4, p: 30, r: 3, col: ['#A8F0E8', '#1E6FA8'] },
  tulsi:    { name: '青紫蘇', e: '🌿', h: 3, n: 6, p: 8, r: 1, col: ['#D6F5B8', '#3E8A3A'] },
  lotus:    { name: '加賀蓮藕', e: '🪷', h: 3, n: 6, p: 8, r: 1, col: ['#FFD6E8', '#D94A8C'] },
  turmeric: { name: '生薑', e: '🫚', h: 5, n: 5, p: 15, r: 2, col: ['#FFE08A', '#D98E12'] },
  pista:    { name: '信州核桃', e: '🌰', h: 5, n: 5, p: 15, r: 2, col: ['#D8EFB0', '#6E8A2E'] },
  jackfruit:{ name: '入善大西瓜', e: '🍉', h: 3, n: 6, p: 8, r: 1, col: ['#F2EB9A', '#8AA83A'] },
  pomegran: { name: '飛驒蘋果', e: '🍎', h: 3, n: 6, p: 8, r: 1, tree: 1, col: ['#FFC2C2', '#B8232E'] },
  litchi:   { name: '櫻桃', e: '🍒', h: 3, n: 6, p: 8, r: 1, tree: 1, col: ['#FFD6DE', '#C2304A'] },
  hibiscus: { name: '山茶花', e: '🏵️', h: 3, n: 6, p: 8, r: 1, col: ['#FFC8D8', '#B0144A'] },
  clove:    { name: '飛驒山椒', e: '🌿', h: 5, n: 5, p: 15, r: 2, col: ['#F6E0D0', '#8A4A2E'] },
  bluelotus:{ name: '睡蓮', e: '💠', h: 5, n: 5, p: 15, r: 2, col: ['#D6E8FF', '#2E5EB8'] },
  vanilla:  { name: '北見薄荷', e: '🌿', h: 5, n: 5, p: 15, r: 2, col: ['#FFF3D0', '#6A4A2A'] },
  snowlotus:{ name: '高山駒草', e: '🌸', h: 8, n: 4, p: 30, r: 3, col: ['#FFFFFF', '#7AA8D8'] },
  goldtip:  { name: '金澤金箔茶', e: '✨', h: 8, n: 4, p: 30, r: 3, col: ['#FFF6C0', '#C9921E'] },
  // 花園玫瑰：在操場花圃大便後長出來（g: 只能在花園採，不會掉落、不能種）
  rose_red:  { name: '紅絲絨玫瑰', e: '🌹', h: 0, n: 0, p: 10, r: 1, g: 1, col: ['#FFB0BC', '#C8102E'] },
  rose_moon: { name: '月光玫瑰', e: '🌹', h: 0, n: 0, p: 14, r: 2, g: 1, col: ['#F2F6FF', '#7E96D8'] },
  rose_gold: { name: '黃金玫瑰', e: '🌹', h: 0, n: 0, p: 22, r: 2, g: 1, col: ['#FFF3B0', '#D9A21E'] },
  rose_pink: { name: '晨露粉玫瑰', e: '🌹', h: 0, n: 0, p: 10, r: 1, g: 1, col: ['#FFD6E4', '#D0487E'] },
  rose_orange:{ name: '夕陽橘玫瑰', e: '🌹', h: 0, n: 0, p: 12, r: 1, g: 1, col: ['#FFE0C0', '#E8701E'] },
  rose_blue: { name: '寶藍玫瑰', e: '🌹', h: 0, n: 0, p: 20, r: 2, g: 1, col: ['#D4E4FF', '#1E50C8'] },
  rose_rb:   { name: '彩虹玫瑰', e: '🌹', h: 0, n: 0, p: 30, r: 3, g: 1, col: ['#FFD0F0', '#7A4AD0'] },
  blackrice:{ name: '富山越光米', e: '🍙', h: 8, n: 4, p: 30, r: 3, col: ['#C8B0E8', '#3A1E5A'] },
  // 牧場產品（an: 動物生產的，不能種）
  egg:      { name: '雞蛋', e: '🥚', h: 0, n: 0, p: 9, r: 0, an: 1 },
  duckegg:  { name: '鴨蛋', e: '🪺', h: 0, n: 0, p: 10, r: 0, an: 1 },
  goatmilk: { name: '羊奶', e: '🍼', h: 0, n: 0, p: 12, r: 0, an: 1 },
  milk:     { name: '牛奶', e: '🥛', h: 0, n: 0, p: 16, r: 0, an: 1 },
  camelmilk:{ name: '高原鮮奶', e: '🫙', h: 0, n: 0, p: 28, r: 0, an: 1 },
  beef:     { name: '牛肉', e: '🥩', h: 0, n: 0, p: 24, r: 0, an: 1 },
  wool:     { name: '羊毛', e: '🧶', h: 0, n: 0, p: 16, r: 0, an: 1 },
  yuzu:     { name: '溫泉橘子', e: '🍊', h: 0, n: 0, p: 20, r: 0, an: 1 },
  feather:  { name: '綠雉的長尾羽', e: '🪶', h: 0, n: 0, p: 30, r: 0, an: 1 },
  mane:     { name: '獅子舞的金色鬃毛', e: '🦁', h: 0, n: 0, p: 45, r: 0, an: 1 },
  rohu:     { name: '香魚', e: '🐟', h: 0, n: 0, p: 18, r: 0, fish: 1 },
  prawn:    { name: '河蝦', e: '🦐', h: 0, n: 0, p: 14, r: 0, fish: 1 },
  mahseer:  { name: '櫻鱒', e: '🐠', h: 0, n: 0, p: 60, r: 0, fish: 1 },
  catla:    { name: '岩魚', e: '🐟', h: 0, n: 0, p: 24, r: 0, fish: 1 },
  karimeen: { name: '山女魚', e: '🐟', h: 0, n: 0, p: 30, r: 0, fish: 1 },
  catfish:  { name: '鯉魚', e: '🐟', h: 0, n: 0, p: 34, r: 0, fish: 1 },
  hilsa:    { name: '虹鱒', e: '🐟', h: 0, n: 0, p: 70, r: 0, fish: 1 },
  wakasagi: { name: '西太公魚', e: '🐟', h: 0, n: 0, p: 26, r: 0, fish: 1 },
  // 河裡撈到的垃圾：不能煮，只能拿去賣
  chappal:  { name: '舊拖鞋', e: '🩴', h: 0, n: 0, p: 3, r: 0, fish: 1, junk: 1 },
  kulhad:   { name: '破掉的九谷燒茶杯', e: '🍵', h: 0, n: 0, p: 4, r: 0, fish: 1, junk: 1 },
  kite:     { name: '斷線風箏', e: '🪁', h: 0, n: 0, p: 5, r: 0, fish: 1, junk: 1 },
  cocoshell:{ name: '空的彈珠汽水瓶', e: '🍾', h: 0, n: 0, p: 3, r: 0, fish: 1, junk: 1 },
  tincan:   { name: '生鏽罐頭', e: '🥫', h: 0, n: 0, p: 2, r: 0, fish: 1, junk: 1 },
  oldcoin:  { name: '寬永通寶古錢', e: '🪙', h: 0, n: 0, p: 40, r: 0, fish: 1, junk: 1 },
  honey:    { name: '月之輪熊的野蜂蜜', e: '🍯', h: 0, n: 0, p: 35, r: 0, an: 1 },
  mushroom: { name: '刺蝟找到的森林蘑菇', e: '🍄', h: 0, n: 0, p: 32, r: 0, an: 1 },
  berry:    { name: '小貓熊帶回的野莓', e: '🫐', h: 0, n: 0, p: 30, r: 0, an: 1 },
  pebble:   { name: '水獺撿到的圓河石', e: '🪨', h: 0, n: 0, p: 30, r: 0, an: 1 },
  antler:   { name: '梅花鹿換下來的鹿角', e: '🦌', h: 0, n: 0, p: 36, r: 0, an: 1 },
  manulfur: { name: '兔猻蹭下來的蓬蓬毛', e: '☁️', h: 0, n: 0, p: 42, r: 0, an: 1 },
  fig:      { name: '犀鳥帶回的野生無花果', e: '🟣', h: 0, n: 0, p: 34, r: 0, an: 1 },
  catseed:  { name: '撿到的種子', e: '🌰', h: 0, n: 0, p: 0, r: 0, an: 1, hide: 1 },
};
// 牧場動物：cap 最多養幾隻、grow 小動物幾小時長大、every 餵食後幾小時可以收、prod 產品
const ANIMALS = {
  chick: { name: '雞', e: '🐔', cap: 20, grow: 1, every: 2, prod: 'egg' , eat: ['rice', 'corn'] },
  duck:  { name: '鴨子', e: '🦆', cap: 20, grow: 2, every: 3, prod: 'duckegg' , eat: ['rice', 'cucumber'] },
  capy:  { name: '水豚', e: '🦫', cap: 20, grow: 3, every: 5, prod: 'yuzu' , eat: ['melon', 'cucumber'], wild: 1 },
  sheep: { name: '綿羊', e: '🐑', cap: 20, grow: 3, every: 4, prod: 'wool', eat: ['carrot', 'tomato'] },
  goat:  { name: '山羊', e: '🐐', cap: 20, grow: 3, every: 4, prod: 'goatmilk' , eat: ['tea', 'carrot'] },
  peacock:{ name: '綠雉', e: '🐓', cap: 20, grow: 0, every: 6, prod: 'feather', eat: ['corn', 'rice'], wild: 1 },
  lion:  { name: '獅子', e: '🦁', cap: 20, grow: 0, every: 8, prod: 'mane', eat: ['egg', 'duckegg'], wild: 1 },
  redpanda:{ name: '小貓熊', e: '🐾', cap: 20, grow: 0, every: 6, prod: 'berry', eat: ['melon', 'tomato'], wild: 1 }, // 大吉嶺、錫金山上的小貓熊：愛吃水果，會帶回山上的野莓
  hornbill:{ name: '大犀鳥', e: '🐦', cap: 20, grow: 0, every: 7, prod: 'fig', eat: ['mango', 'melon'], wild: 1 }, // 西高止山、東北雨林的大犀鳥：愛吃果子，會帶回野生無花果
  hedgehog:{ name: '刺蝟', e: '🦔', cap: 20, grow: 0, every: 6, prod: 'mushroom', eat: ['potato', 'pumpkin'], wild: 1 }, // 印度長耳刺蝟：晚上到處嗅來嗅去，會在樹林裡找到蘑菇帶回來
  otter: { name: '水獺', e: '🦦', cap: 20, grow: 0, every: 6, prod: 'pebble', eat: ['rohu', 'prawn'], wild: 1 }, // 河邊的水獺：愛吃香魚、河蝦，會帶回撿到的圓河石（水獺愛玩石頭）
  shika: { name: '梅花鹿', e: '🦌', cap: 20, grow: 0, every: 7, prod: 'antler', eat: ['carrot', 'banana'], wild: 1 }, // 梅花鹿：愛吃胡蘿蔔、柿子，會留下換掉的鹿角
  manul: { name: '兔猻', e: '🐈', cap: 20, grow: 0, every: 8, prod: 'manulfur', eat: ['egg', 'rohu'], wild: 1 }, // 兔猻：怕冷、毛超蓬，愛吃雞蛋、香魚，會蹭下一團蓬蓬毛
  bear:  { name: '月之輪熊', e: '🐻', cap: 20, grow: 0, every: 7, prod: 'honey', eat: ['mango', 'pumpkin'], wild: 1 }, // 印度的懶熊：愛吃水果，會帶回野蜂蜜
};
const RANCH0 = () => ({});// ===== 偷動物：主人不在線上時偷偷溜進牧場牽走一隻成年動物；被偷的人 6 小時內可以追回（付贖金或偷回來），過了就永久是對方的 =====
const RS_VAL = { chick: 60, duck: 90, goat: 180, sheep: 200 }, RS_HOT = 6 * 3600e3, RS_WEEK = 7 * 864e5, RS_GAP = 2 * 864e5, RS_OFF = 10 * 60e3;
const rsVal = k => RS_VAL[k] || 300;
// ===== 動物相親：同種的兩隻相親，成功的話 4 小時後生寶寶，有機會生出奇特顏色；相親完爸爸媽媽很可能老死，媽媽生產時也可能難產 =====
const MM_COL = { cream: 9, cocoa: 9, silver: 9, ebony: 9, gold: 3, aurora: 1, milktea: 9, bluegrey: 9, point: 5, tabby: 5, pearl: 3, sakura: 3, starry: 1 }, MM_ORDER = ['cream', 'cocoa', 'silver', 'ebony', 'gold', 'aurora', 'milktea', 'bluegrey', 'point', 'tabby', 'pearl', 'sakura', 'starry'], MM_NORMAL = 50;
/* 奶茶色、藍灰色、重點色、虎斑、珍珠白、櫻花、星空只有某些動物會有（前端 XQ_ONLY 要一起改） */
const MM_ONLY = {'milktea': ['hornbill', 'peacock', 'otter', 'shika', 'manul'], 'bluegrey': ['chick', 'duck', 'capy', 'redpanda', 'hornbill', 'peacock', 'bear', 'otter', 'manul'], 'point': ['duck', 'redpanda', 'shika', 'manul'], 'tabby': ['duck', 'hedgehog', 'redpanda', 'hornbill', 'otter'], 'pearl': ['duck', 'capy', 'lion', 'hedgehog', 'redpanda', 'hornbill', 'peacock', 'bear', 'otter', 'shika', 'manul'], 'sakura': ['chick', 'duck', 'capy', 'sheep', 'goat', 'lion', 'redpanda', 'hornbill', 'peacock', 'bear', 'otter', 'shika', 'manul'], 'starry': ['redpanda', 'hornbill', 'bear', 'shika', 'manul']}, mmOk = (c, k) => !MM_ONLY[c] || MM_ONLY[c].includes(k); // 奶油、可可棕、銀灰、烏黑、金色光澤、極光（花斑、白化已經拿掉，舊的會變回一般毛色）
const ORE_P = .2; /* 立山沒有礦坑：收成時有兩成機會叼一顆礦石回來 */
const MM_GROW = 48 * 3600e3; /* 相親生的寶寶：幼童一天、少年一天，兩天才長大 */
const MM_TR = ['sing', 'shades', 'crown', 'hat', 'scarf', 'shy', 'sleepy', 'dance', 'curious', 'tsun', 'busy'], MM_TRP = .35, MM_TRIN = .4; // 個性：愛唱歌、戴墨鏡、花圈、草帽、小圍巾、害羞、愛睡覺、愛跳舞、好奇寶寶、傲嬌（戴小皇冠）
const MM_OK = .85, MM_PG = 4 * 3600e3, MM_DYST = .5, MM_DADOLD = .65, MM_MOMOLD = .3, MM_OLD0 = 6 * 3600e3, MM_OLDR = 24 * 3600e3;
const mmRoll = k => { const L = MM_ORDER.filter(c => mmOk(c, k)); let x = Math.random() * (MM_NORMAL + L.reduce((t, c) => t + MM_COL[c], 0)); if ((x -= MM_NORMAL) < 0) return 'n'; for (const c of L) { if ((x -= MM_COL[c]) < 0) return c; } return 'n'; };
const rsNorm = o => { const r = o && typeof o === 'object' ? o : {}; return { d: r.d || '', n: +r.n || 0, last: r.last && typeof r.last === 'object' ? r.last : {}, try: r.try || null, got: Array.isArray(r.got) ? r.got.slice(-30) : [] }; };
const rsView = v => { const r = rsNorm(v.rs); return { d: r.d, n: r.n, last: r.last, got: r.got }; };
const rsPub = s => { let o = {}; try { o = JSON.parse(s || '{}') || {}; } catch (e) { } return rsNorm(o.rs).got.slice(-20); };
const rsAdults = R => Object.keys(ANIMALS).reduce((a, k) => a + ((R[k] && R[k].n) || 0), 0);
const rsMove = (R, k, d) => { const a = R[k] || (R[k] = { n: 0, b: [], f: 0, fn: 0, left: 0, by: [] }); a.n = Math.max(0, a.n + d); if (a.fn > a.n) a.fn = a.n; if (a.left > a.n) a.left = a.n; };

// ===== 飛羽派遣行會：鳥要自己找巢、集羽毛、孵蛋、育雛、入會面談談好薪水後才會上班（薪水、心情在 birds_pay_worker.js） =====
// r：稀有度（1 普通、2 少見、3 稀有、4 白鶴）；need：幾根羽毛換一顆蛋；hab：巢在哪裡；dur：孵化小時；food：雛鳥吃什麼
const BIRD_DEF = {
  niwatori: { r: 1, need: 3, hab: ['grass', 'eave'], dur: 6, food: ['rice', 'corn'] },
  tsubame: { r: 1, need: 3, hab: ['eave'], dur: 8, food: ['tomato', 'cucumber'] },
  sekirei: { r: 1, need: 3, hab: ['grass', 'river'], dur: 8, food: ['rice', 'wheat'] },
  kawagarasu: { r: 1, need: 3, hab: ['river'], dur: 10, food: ['prawn', 'rohu'] },
  kamome: { r: 1, need: 3, hab: ['river', 'rock'], dur: 10, food: ['rohu', 'catfish'] },
  kitsutsuki: { r: 2, need: 4, hab: ['tree'], dur: 16, food: ['corn', 'pumpkin'] },
  tobi: { r: 2, need: 4, hab: ['rock', 'tree'], dur: 16, food: ['catla', 'karimeen'] },
  fukuro: { r: 2, need: 4, hab: ['tree', 'rock'], dur: 18, food: ['corn', 'potato'], night: 1 },
  raicho: { r: 3, need: 6, hab: ['snow', 'rock'], dur: 30, food: ['cardam2', 'wheat'] },
  tsuru: { r: 4, need: 99, hab: [], dur: 36, food: ['rice', 'prawn'] },
};
const BB_ITEM = { raicho: ['b_rfeather', 'b_kuroyuri'], kawagarasu: ['b_stone', 'b_sakin'], kitsutsuki: ['b_acorn', 'b_amber'], fukuro: ['b_coins', 'b_watch'], tobi: ['b_aburaage', 'b_taiyaki'], kamome: ['b_shiroebi', 'b_ukidama'], sekirei: ['b_ramune', 'b_hisui'], tsubame: ['b_clover', 'b_clover4'], niwatori: ['egg', 'b_goldegg'] };
const BH_HABS = ['snow', 'rock', 'rock', 'tree', 'tree', 'grass', 'grass', 'grass', 'eave', 'eave', 'river', 'river'];
// 羽毛：每隻鳥有三種（w 飛羽、t 尾羽、d 絨羽），三種都集滿才會變成一顆蛋；每天農場上只會掉 4 根，撿到就是你的（不用花錢）
const BH_SPOTS = 4, BH_NEED = { 1: { w: 3, t: 2, d: 2 }, 2: { w: 4, t: 3, d: 3 }, 3: { w: 5, t: 4, d: 4 } }, BH_EGGP = { 1: .05, 2: .03, 3: .02 };
const BH_FREE = 3, BH_COST = 30, BH_EXTRA = 10, BH_SLOTS = 2, BH_WARM = 4 * 3600e3, BH_WARM_GAP = 3600e3, BH_FEED = 3;
const BH_EGG = { 1: .12, 2: .08, 3: .04 }, BH_SELL = { 1: 40, 2: 80, 3: 200, 4: 300 }, BH_RW = { 1: 3, 2: 2, 3: 1 };
const twWd = now => new Date(now + 8 * 3600e3).getUTCDay();
const twHr = now => new Date(now + 8 * 3600e3).getUTCHours();
const twNight = now => { const h = twHr(now); return h >= 22 || h < 6; };
const bhTrip = now => { const d = twDay(now); return d >= '2027-04-21' && d <= '2027-04-25'; };
const bhSeed = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; };
const bhLayout = (day, slot) => { const r = bhSeed(day + slot + 'f'), ks = Object.keys(BIRD_DEF).filter(k => k !== 'tsuru'), trip = day >= '2027-04-21' && day <= '2027-04-25', wt = k => BH_RW[BIRD_DEF[k].r] * (k === 'raicho' && trip ? 2 : 1), tot = ks.reduce((t, k) => t + wt(k), 0), out = [];
  for (let i = 0; i < BH_SPOTS; i++) { let x = r() * tot; const k = ks.find(q => (x -= wt(q)) < 0) || ks[0], D = BIRD_DEF[k], h = D.hab[Math.floor(r() * D.hab.length)], y = r(); out.push({ h, k, t: y < BH_EGGP[D.r] ? 'e' : y < .45 ? 'w' : y < .73 ? 't' : 'd' }); } return out; };
const bhF = v => typeof v === 'number' ? { w: v, t: 0, d: 0 } : { w: (v && v.w) || 0, t: (v && v.t) || 0, d: (v && v.d) || 0 };
const bhNorm = o => { o = o && typeof o === 'object' ? o : {}; const f = {}; Object.keys(o.f || {}).forEach(k => { f[k] = bhF(o.f[k]); }); return { f, bag: Array.isArray(o.bag) ? o.bag : [], inc: Array.isArray(o.inc) ? o.inc : [], ch: o.ch || {}, own: o.own || {}, sd: o.sd || { d: '', n: 0, got: {} }, news: Array.isArray(o.news) ? o.news : [], gift: o.gift || 0, te: o.te || 0, qd: o.qd || '', pay: o.pay || {}, ind: o.ind || {}, iv: o.iv || {}, gone: o.gone || {} }; };
const bhLv = (inv, k) => { const B = inv.bh && inv.bh.own && inv.bh.own[k]; return B ? B.lv || 1 : 0; };
// 這隻鳥現在有沒有在上班：入會了、不是例假、休息日要有請牠加班
const birdOn = (inv, k, now) => { const B = inv.bh && inv.bh.own && inv.bh.own[k]; if (!B || k === 'tsuru') return false; if (!bpOk(inv, k, B, now)) return false; const w = twWd(now); if (w === B.off[0]) return false; if (w === B.off[1]) return !!(inv.bot && inv.bot.d === twDay(now) && (inv.bot.k || []).includes(k)); return true; };
const birdRep = (inv, now) => { const d = twDay(now); if (!inv.brep || inv.brep.d !== d) inv.brep = { d, h: 0, w: 0, t: 0, s: 0, g: 0, m: [], owl: 0, c: 0, tb: 0, b: [] }; if (!Array.isArray(inv.brep.b)) inv.brep.b = []; if (!Array.isArray(inv.brep.m)) inv.brep.m = inv.brep.m ? [inv.brep.m] : []; return inv.brep; };
// 孵蛋：保溫中（翻蛋後 4 小時內）全速，冷掉了只用一半的速度孵（不會壞掉）
function bhIncTick(H, now) { H.inc.forEach(e => { const from = e.c || e.t, warmEnd = Math.max(from, Math.min(now, (e.lw || 0) + BH_WARM)), warm = Math.max(0, warmEnd - from), cold = Math.max(0, now - from - warm); e.p = (e.p || 0) + warm + cold * .5; e.c = now; }); }
// 入會面談：這隻鳥自己挑例假、休息日（挑大家放假比較少的兩天，連在一起）
function bhPickOff(H) { const load = [0, 0, 0, 0, 0, 0, 0]; Object.values(H.own).forEach(b => { if (b.off) { load[b.off[0]]++; load[b.off[1]]++; } }); let best = null; for (let d = 0; d < 7; d++) { const v = load[d] + load[(d + 1) % 7] + Math.random() * .5; if (!best || v < best[0]) best = [v, d]; } return [best[1], (best[1] + 1) % 7]; }
// 每次打開圓窩時結算：蛋孵化、新手蛋、白鶴蛋、鳥的工作
function bhTick(inv, now) { const H = inv.bh = bhNorm(inv.bh); let ch = false;
  if (!H.gift) { H.gift = 1; H.bag.push('niwatori'); H.news.push({ t: 'gift', k: 'niwatori', at: now }); ch = true; }
  bhIncTick(H, now);
  H.inc = H.inc.filter(e => { const D = BIRD_DEF[e.k]; if (!D || e.p < D.dur * 3600e3) return true; ch = true;
    if (H.own[e.k]) { if ((H.own[e.k].lv || 1) < 3) { H.own[e.k].lv = (H.own[e.k].lv || 1) + 1; H.news.push({ t: 'lv', k: e.k, lv: H.own[e.k].lv, at: now }); } else { H.news.push({ t: 'max', k: e.k, at: now }); inv.bhCoin = (inv.bhCoin || 0) + BH_SELL[D.r]; } }
    else { H.ch[e.k] = { fed: 0, fd: '', born: now }; H.news.push({ t: 'hatch', k: e.k, at: now }); }
    return false; });
  const nine = Object.keys(BIRD_DEF).filter(k => k !== 'tsuru');
  if (!H.te && nine.every(k => H.own[k])) { H.te = 1; H.bag.push('tsuru'); H.news.push({ t: 'tsuru', k: 'tsuru', at: now }); ch = true; }
  if (H.news.length > 12) H.news = H.news.slice(-12);
  return ch; }
const birdView = (inv, now, slot) => { const H = bhNorm(inv.bh), d = twDay(now), sd = H.sd.d === d ? H.sd : { d, n: 0, got: {} };
  return { wd: twWd(now), day: d, hr: twHr(now), on: Object.keys(BIRD_DEF).filter(k => birdOn(inv, k, now)), ot: inv.bot && inv.bot.d === d ? inv.bot.k || [] : [], rep: inv.brep && inv.brep.d === d ? inv.brep : null,
    f: H.f, bag: H.bag, inc: H.inc.map(e => ({ k: e.k, p: Math.min(1, e.p / (BIRD_DEF[e.k].dur * 3600e3)), warm: now < (e.lw || 0) + BH_WARM, wn: Math.max(0, (e.lw || 0) + BH_WARM_GAP - now), left: Math.max(0, BIRD_DEF[e.k].dur * 3600e3 - e.p) })),
    ch: H.ch, own: H.own, news: H.news, sd: { got: sd.got }, lay: bhLayout(d, slot || ''), need: BH_NEED, def: BIRD_DEF, slots: BH_SLOTS, sell: BH_SELL, trip: bhTrip(now), pay: bpView(inv, now) }; };
function birdTick(inv, plots, now, coins0) { let ch = bhTick(inv, now), coins = 0; { const pt = bpTick(inv, now, coins0 || 0); if (pt.ch) ch = true; coins += pt.dc; } const R0 = birdRep(inv, now), on = k => birdOn(inv, k, now), lv = k => bhLv(inv, k); const was = JSON.stringify(R0);
  if (inv.bhCoin) { coins += inv.bhCoin; inv.bhCoin = 0; ch = true; }
  if (on('raicho')) plots.forEach((p, i) => { if (p && p.c && now >= plotEnd(p) && !plotDead(p, now)) { const n = (p.left || 0) + (p.bonus || 0) + (lv('raicho') - 1); add(inv.items, p.c, n); R0.h += n; plots[i] = { till: 0 }; ch = true; } });
  if (on('kitsutsuki')) plots.forEach((p, i) => { if (p && p.till === 0 && !p.c) { plots[i] = p.dung ? { till: 1, dung: p.dung } : null; R0.t++; ch = true; } });
  if (on('kawagarasu')) plots.forEach(p => { if (p && p.c && now < plotEnd(p) && !p.hw) { p.hw = 1; R0.w++; ch = true; } });
  if (on('tobi') && !R0.tb) { R0.tb = 1; ch = true; let left = [30, 45, 60][lv('tobi') - 1], c0 = 0; Object.keys(inv.items).sort((a, b) => (inv.items[b] || 0) - (inv.items[a] || 0)).forEach(k => { const c = CROPS[k], have = inv.items[k] || 0; if (!c || c.junk || !c.p || have <= 20 || left <= 0) return; const n = Math.min(have - 20, left); left -= n; add(inv.items, k, -n); R0.s += n; c0 += n * c.p; });
    const g = Math.round(c0 * (on('kamome') ? [1.1, 1.15, 1.2][lv('kamome') - 1] : 1)); coins += g; R0.g += g; }
  if (on('tsubame') && !R0.m.length) { for (let i = 0; i < lv('tsubame'); i++) { const sd = pickSeed(); add(inv.seeds, sd, 1); R0.m.push(sd); } ch = true; }
  // 上班的鳥每天叼回一樣東西（稀有的：Lv1 5%、Lv2 8%、Lv3 12%；Lv3 有一半機會叼兩份）
  Object.keys(BB_ITEM).forEach(k => { if (k === 'tsuru' || !on(k) || R0.b.some(e => e[0] === k)) return; const L = lv(k), rare = Math.random() < [0, .05, .08, .12][L] * bpRare(inv, k), it = BB_ITEM[k][rare ? 1 : 0], n = (k === 'niwatori' && !rare ? 2 : 1) * (L >= 3 && Math.random() < .5 ? 2 : 1); add(inv.items, it, n); R0.b.push([k, it, n]); ch = true; });
  if (bhLv(inv, 'tsuru') && twWd(now) === 0 && inv.bh.qd !== twDay(now)) { inv.bh.qd = twDay(now); const sd = pickSeed(); add(inv.seeds, sd, 2); add(inv.items, 'b_kinpaku', 1); R0.b.push(['tsuru', 'b_kinpaku', 1]); inv.bh.news.push({ t: 'tsurugift', k: 'tsuru', s: sd, at: now }); ch = true; } // 白鶴入會後：每週日發全勤獎（兩包種子）
  if (JSON.stringify(R0) !== was) ch = true;
  return { ch, coins }; }

// ===== 飛羽派遣行會・薪水與心情（照印度恐龍工坊的做法）：面談談月薪和伙食、心情、加班費、國定假日、有薪假、離職、解僱 =====
// want：牠開的價；floor：最低肯接受（月薪＋伙食折算）；food：伙食愛吃的；ot：對休息日加班的態度（love 喜歡、ok 可以、no 不太想）
const BW = {
  niwatori: { want: 330, floor: 309, food: 'rice', ot: 'love' },
  tsubame: { want: 340, floor: 315, food: 'tomato', ot: 'ok' },
  sekirei: { want: 340, floor: 315, food: 'wheat', ot: 'ok' },
  kawagarasu: { want: 350, floor: 320, food: 'prawn', ot: 'love' },
  kamome: { want: 360, floor: 330, food: 'rohu', ot: 'no' },
  kitsutsuki: { want: 390, floor: 350, food: 'corn', ot: 'love' },
  tobi: { want: 400, floor: 360, food: 'catla', ot: 'ok' },
  fukuro: { want: 410, floor: 370, food: 'potato', ot: 'no' },
  raicho: { want: 480, floor: 430, food: 'cardam2', ot: 'ok' },
};
// 最低工資（最低工資法）：2027 年月薪 30,900 元 → 309 金幣；月薪最少要給到 85%，差的用伙食補
const BP_MINW = 309, BP_CASHMIN = 265, BP_FN = 3, BP_FOODMAX = .3, BP_TRIES = 3, BP_OTCAP = 46;
const BP_TR = ['dil', 'mood', 'pay', 'luck', 'grit']; // 小個性（挑兩個）：認真／懶散、隨和／愛抱怨、不計較／愛計較、幸運／倒楣、忠心／善變
// 性格（每隻一種）：在乎的事情不一樣，規則也不一樣
//   shoku 職人：被稱讚最開心、稀有的東西叼得多、不喜歡加班；很難談離職
//   kui 吃貨：伙食最重要（價值兩倍）、送吃的效果兩倍、伙食沒給很生氣；給吃的也能談離職
//   kane 精打細算：只看錢；加薪、獎金效果兩倍，送吃的只有一半，欠薪會大怒；給夠錢就肯走
//   jiyu 自由：愛放假（有薪假效果兩倍），加班會不開心；好談離職
//   hata 工作狂：加班反而開心、幾乎不偷懶，放假太多會無聊；很難談離職
//   naka 重感情：心情會跟著大家走，聚餐效果兩倍，有夥伴被解僱會很難過
const BP_TY = ['shoku', 'kui', 'kane', 'jiyu', 'hata', 'naka'];
const BP_MUT = { shoku: 3, kui: 1.5, kane: 1, jiyu: .5, hata: 4, naka: 2 }; // 協商離職：牠心裡要幾個月薪水才肯走
const bpC5 = v => Math.ceil(v / 5) * 5;
const bpWd = day => new Date(day + 'T00:00:00Z').getUTCDay();
const bpNext = day => new Date(Date.parse(day + 'T00:00:00Z') + 864e5).toISOString().slice(0, 10);
const bpPrev = day => new Date(Date.parse(day + 'T00:00:00Z') - 864e5).toISOString().slice(0, 10);
const bpDays = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const bpMkTr = () => { const ds = BP_TR.slice().sort(() => Math.random() - .5).slice(0, 2), tr = {}; ds.forEach(d => { tr[d] = Math.random() < .5 ? 1 : -1; }); return tr; };
const bpMkTy = () => BP_TY[Math.floor(Math.random() * BP_TY.length)];
const bpTy = s => (s && s.ty) || 'shoku';
// 被懲戒解僱過的鳥回來面談，會記得，開價多 15%
const bpAdj = (k, tr, back) => { tr = tr || {}; const A = BW[k], pm = (tr.pay > 0 ? .9 : tr.pay < 0 ? 1.15 : 1) * (back === 'fire' ? 1.15 : 1); return { want: bpC5(A.want * pm), floor: Math.max(BP_MINW, bpC5(A.floor * pm)), mood: tr.mood > 0 ? 8 : tr.mood < 0 ? -8 : 0, dil: tr.dil || 0, luck: tr.luck || 0, grit: tr.grit || 0 }; };
// 鳥心裡覺得伙食值多少（愛吃的東西用市集價 1.5 倍看，最多抵開價的三成；吃貨看成兩倍、最多抵五成）
const bpFv = (k, fn, ty) => { const A = BW[k], c = A && CROPS[A.food], kui = ty === 'kui'; return c && fn > 0 ? Math.min(A.want * (kui ? .5 : BP_FOODMAX), fn * 4.3 * (c.p || 5) * 1.5 * (kui ? 2 : 1)) : 0; };
// 一例一休以外：國定假日（沒有答應上工的就放假，有上工的工資加倍）
const bpHol = day => (typeof DINO_HOL !== 'undefined' && DINO_HOL[day]) || '';
// 心情不好的日子會偷懶（同一天結果固定）；偷懶沒請假就是曠工
const bpSlackP = s => { const m = s.mood == null ? 70 : s.mood; let p = m < 30 ? .45 : m < 45 ? .25 : m < 60 ? .08 : 0; const d = (s.tr || {}).dil || 0; if (d < 0 && p) p += .1; if (d > 0) p *= .5; if (bpTy(s) === 'hata') p *= .3; return p; };
const bpSlack = (k, s, day) => { const p = bpSlackP(s); return p > 0 && bhSeed(day + k + 'slack')() < p; };
const bpJobHunt = (k, s, day) => !!(s.lay && bhSeed(day + k + 'job')() < .4); // 資遣預告期間：每週大約兩天請謀職假（勞基法第 16 條第 2 項，工資照給）
// birdOn 會先問這裡：有薪假、謀職假、國定假日沒答應上工、心情不好偷懶，今天都不上班
function bpOk(inv, k, B, now) { if (B.pay == null) return true; if (inv.bh && inv.bh.pay && inv.bh.pay.sk) return false; /* 罷工中：大家都不上工 */ const d = twDay(now), w = twWd(now);
  if ((B.pl || []).includes(d)) return false; if (w === B.off[0] || w === B.off[1]) return true;
  if (bpJobHunt(k, B, d)) return false; if (bpHol(d) && !B.hol) return false; if (bpSlack(k, B, d)) return false; return true; }
// 叼回稀有東西的機率：心情好、運氣好、職人比較常
const bpRare = (inv, k) => { const B = inv.bh && inv.bh.own && inv.bh.own[k]; if (!B || B.pay == null) return 1; const m = B.mood || 60, l = (B.tr || {}).luck || 0; return (m >= 80 ? 1.6 : m >= 65 ? 1.2 : m < 40 ? .6 : 1) * (l > 0 ? 1.4 : l < 0 ? .7 : 1) * (bpTy(B) === 'shoku' ? 1.3 : 1); };
const bpNotice = (since, day) => { const m = bpDays(since, day) / 30.4; return m >= 12 ? 20 : m >= 3 ? 10 : 3; }; // 自請離職的預告（第 15 條；未滿 3 個月也留 3 天交接）
const bpFireNotice = (since, day) => { const d = bpDays(since, day); return d >= 365 * 3 ? 30 : d >= 365 ? 20 : d >= 91 ? 10 : 0; }; // 資遣的預告期（第 16 條）
const bpSev = (s, day) => Math.round(Math.min(6, .5 * Math.max(0, bpDays(s.since, day)) / 365) * s.pay); // 資遣費：每滿一年半個月，未滿一年照比例，最多 6 個月（勞工退休金條例第 12 條）
const bpRecent = (d, day, n) => !!(d && bpDays(d, day) < n);
const bpTgt = (k, s, P, day, avg) => { const ty = bpTy(s), T = bpAdj(k, s.tr), eff = s.pay + bpFv(k, s.fn, ty), oth = s.mh && s.mh[0] === day.slice(0, 7) ? s.mh[1] : 0;
  let t = 60 + T.mood + Math.max(-40, Math.min(30, (eff - T.want) / T.want * 100 * (ty === 'kane' ? 1.5 : 1)));
  if (P.owe > 0) t -= ty === 'kane' ? 40 : 25;
  if (s.short && bpDays(s.short, day) < 7) t -= ty === 'kui' ? 20 : 10;
  if (ty === 'hata') t += oth >= 8 ? 6 : -4; else if (ty === 'jiyu') t -= oth / 8 * 5; else if (oth >= 32) t -= 8;
  if (ty === 'shoku' && oth >= 8) t -= 4;
  if (bpRecent(s.gd, day, 3)) t += 6;
  if (bpRecent(s.pr, day, 3)) t += ty === 'shoku' ? 8 : 2;
  if (bpRecent(s.bn, day, 7)) t += ty === 'kane' ? 10 : 4;
  if (bpRecent(s.pt, day, 7)) t += ty === 'naka' ? 10 : ty === 'kui' ? 6 : 3;
  if (ty === 'jiyu' && (s.pl || []).some(x => bpDays(x, day) >= 0 && bpDays(x, day) < 14)) t += 8;
  if (ty === 'hata' && (s.pl || []).filter(x => bpDays(x, day) >= 0 && bpDays(x, day) < 14).length >= 2) t -= 4;
  if (s.lay) t = Math.min(t, 30);
  if (ty === 'naka' && avg != null) t = t * .7 + avg * .3;
  return Math.max(5, Math.min(100, t)); };
// 以前入會、還沒有薪水的鳥：照牠原本的行情簽約，心情從 60 左右開始，以後可以加薪
function bpInit(k, s, day) { s.pay = BW[k].want; s.fn = 0; s.hol = 0; s.tr = s.tr || bpMkTr(); s.ty = s.ty || bpMkTy(); s.since = day; s.mh = [day.slice(0, 7), 0]; s.low = 0; s.mood = Math.round(Math.max(58, Math.min(80, bpTgt(k, s, {}, day)))); }
// 曠工紀錄（偷懶沒請假）：最近 30 天幾天、有沒有「連續 3 天」或「同一個月 6 天」（勞基法第 12 條第 1 項第 6 款）
function bpAbs(s, today) { const sk = (s.sk || []).filter(d => bpDays(d, today) <= 60).sort(), last30 = sk.filter(d => bpDays(d, today) <= 30).length; let hit = '', run = 1;
  for (let i = 0; i < sk.length; i++) { if (i && bpDays(sk[i - 1], sk[i]) === 1) run++; else run = 1; const ym = sk[i].slice(0, 7), inM = sk.filter(d => d.slice(0, 7) === ym && d <= sk[i]).length; if ((run >= 3 || inM >= 6) && bpDays(sk[i], today) <= 30) hit = sk[i]; }
  return { n30: last30, hit, list: sk }; }
// 有鳥離開：其他鳥心情受影響（重感情的最難過）
function bpOthers(H, k, base, naka) { Object.keys(H.own).forEach(x => { const o = H.own[x]; if (x === k || !o || o.pay == null) return; o.mood = Math.max(5, o.mood - (bpTy(o) === 'naka' ? naka : base)); }); }
function bpLeave(H, k, how, day, extra) { const s = H.own[k]; H.gone[k] = Object.assign({ lv: s.lv || 1, day, how, tr: s.tr, ty: s.ty }, extra || {}); delete H.own[k]; }
// 每次打開圓窩時結算薪水（從上次結算的隔天到昨天）；錢不夠就欠薪，有錢會先補發
function bpTick(inv, now, coins) { const H = inv.bh, today = twDay(now), yday = bpPrev(today), P = H.pay = H.pay || {}; let ch = false, dc = 0;
  Object.keys(H.ch).forEach(k => { if (H.ch[k].fed >= BH_FEED && BW[k] && !H.ind[k]) { const G = H.gone[k]; H.ind[k] = G && G.tr ? { tr: G.tr, ty: G.ty || bpMkTy(), back: G.how } : { tr: bpMkTr(), ty: bpMkTy() }; ch = true; } });
  Object.keys(H.ind).forEach(k => { if (!H.ind[k].ty) { H.ind[k].ty = bpMkTy(); ch = true; } });
  const ks = Object.keys(H.own).filter(k => BW[k]);
  ks.forEach(k => { const s = H.own[k]; if (s.pay == null) { bpInit(k, s, today); if (!P.st) { P.st = 1; H.news.push({ t: 'payst', k: 'tsuru', at: now }); } ch = true; } if (!s.ty) { s.ty = bpMkTy(); ch = true; } });
  if (!ks.length) { if (P.last !== yday) { P.last = yday; ch = true; } return { ch, dc }; }
  let day = P.last ? bpNext(P.last) : today, n = 0; const rep = { from: '', to: '', days: 0, wage: 0, ot: 0, hol: 0, sev: 0, food: {}, short: 0, paid: 0, quit: [], left: [], laid: [], stay: [], slack: {} };
  while (day < today && n < 62) { n++; const wd = bpWd(day), ym = day.slice(0, 7); let cost = 0;
    const live = Object.keys(H.own).filter(k => BW[k] && H.own[k].pay != null), avg = live.length ? live.reduce((t, k) => t + H.own[k].mood, 0) / live.length : 60;
    live.forEach(k => { const s = H.own[k]; if (s.since > day) return; const ty = bpTy(s);
      if (!s.mh || s.mh[0] !== ym) s.mh = [ym, 0];
      const onSk = P.sk && day >= P.sk.day, wageD = onSk ? 0 : s.pay / 30, hr = s.pay / 240; let extra = 0; cost += wageD; rep.wage += wageD; if (onSk) rep.sk = (rep.sk || 0) + 1; /* 罷工的日子不上工，也不發薪水 */
      const off = wd === s.off[0] || wd === s.off[1], pl = (s.pl || []).includes(day);
      if (onSk) { } else if (wd === s.off[1] && (s.ot || []).includes(day)) { extra = hr * (2 * 4 / 3 + 6 * 5 / 3); s.mh[1] += 8; rep.ot += extra; } // 休息日加班：前 2 小時加 1/3、之後加 2/3（勞基法第 24 條）
      else if (bpHol(day) && !off && s.hol && !pl) { extra = wageD; rep.hol += extra; } // 國定假日上工，工資加倍（第 39 條）
      cost += extra;
      if (wd === 1 && s.fn > 0) { const f = BW[k].food, got = Math.min(s.fn, inv.items[f] || 0); if (got) { add(inv.items, f, -got); rep.food[f] = (rep.food[f] || 0) + got; } if (got < s.fn) { rep.short += s.fn - got; s.short = day; } } // 每週一從倉庫拿伙食
      if (!off && !pl && !bpJobHunt(k, s, day) && !(bpHol(day) && !s.hol) && bpSlack(k, s, day)) { rep.slack[k] = (rep.slack[k] || 0) + 1; s.sk = (s.sk || []).concat(day).slice(-40); }
      const tgt = bpTgt(k, s, P, day, avg); s.mood = Math.round(Math.max(5, Math.min(100, s.mood + (tgt - s.mood) * .25)));
      if (s.mood < 30) s.low = (s.low || 0) + 1; else if (s.mood >= 45) s.low = 0;
      const T = bpAdj(k, s.tr);
      if (s.lay) { if (day >= s.lay.until) { cost += s.lay.sev; rep.sev += s.lay.sev; bpLeave(H, k, 'layoff', day, { reason: s.lay.reason }); rep.laid.push(k); H.news.push({ t: 'laid', k, at: now }); } }
      else if (s.quit && s.mood >= 55) { delete s.quit; s.low = 0; rep.stay.push(k); }
      else if (!s.quit && s.low >= (T.grit > 0 ? 5 : T.grit < 0 ? 2 : 3)) { let u = day; for (let i = 0; i < bpNotice(s.since, day); i++) u = bpNext(u); s.quit = { until: u, at: day }; rep.quit.push(k); H.news.push({ t: 'quit', k, u, at: now }); }
      else if (s.quit && day >= s.quit.until) { bpLeave(H, k, 'quit', day); rep.left.push(k); H.news.push({ t: 'left', k, at: now }); }
      if (s.ot && s.ot.length > 12) s.ot = s.ot.slice(-12); if (s.pl && s.pl.length > 12) s.pl = s.pl.slice(-12); });
    const due = (P.owe || 0) + Math.round(cost), paid = Math.max(0, Math.min(coins + dc, due)); dc -= paid; rep.paid += paid; P.owe = due - paid;
    if (!rep.from) rep.from = day; rep.to = day; rep.days++; day = bpNext(day); ch = true; }
  if (P.last !== yday) { P.last = yday; ch = true; }
  if (rep.days) { ['wage', 'ot', 'hol'].forEach(x => { rep[x] = Math.round(rep[x]); }); rep.owe = P.owe || 0; P.rep = rep; }
  if (bpStrikeTick(inv, H, P, now, today)) ch = true;
  return { ch, dc }; }
/* 飛羽工會與罷工（照印度恐龍工坊）：九隻鳥都入會領薪水以後成立工會；之後在職的鳥（至少 2 隻）心情全部跌到谷底（低於 15）就一起舉牌罷工，
   平均心情回到 35 就復工。罷工滿 2 天沒處理好，心情最差的那隻會直接飛走，要重新孵育；之後每再拖 2 天就再一隻。 */
const BP_SK_LOW = 15, BP_SK_OK = 35, BP_SK_MS = 2 * 864e5;
function bpStrikeTick(inv, H, P, now, today) { const all = Object.keys(BW), live = all.filter(k => H.own[k] && H.own[k].pay != null && !H.own[k].quit && !H.own[k].lay), ms = live.map(k => H.own[k].mood == null ? 60 : H.own[k].mood); let ch = false;
  if (!P.un && all.every(k => H.own[k] && H.own[k].pay != null)) { P.un = { t: now }; H.news.push({ t: 'union', k: 'tsuru', at: now }); ch = true; }
  if (!P.sk) { if (P.un && live.length >= 2 && ms.every(m => m < BP_SK_LOW)) { P.sk = { t: now, day: today, ks: live, gone: [] }; ch = true; } return ch; }
  const S = P.sk, avg = ms.length ? ms.reduce((a, b) => a + b, 0) / ms.length : 0;
  if (live.length < 2 || avg >= BP_SK_OK) { P.slog = { t: S.t, end: now, res: live.length < 2 ? 'few' : 'calm', gone: S.gone || [] }; delete P.sk; return true; }
  if (now - (S.ft || S.t) >= BP_SK_MS) { const k = live.slice().sort((a, b) => (H.own[a].mood || 0) - (H.own[b].mood || 0))[0];
    bpLeave(H, k, 'strike', today); if (H.f[k]) H.f[k] = bhF(0); delete H.ch[k]; delete H.ind[k]; if (H.iv) delete H.iv[k]; (H.inc || []).forEach((e, i) => { if (e && e.k === k) H.inc[i] = null; });
    S.gone = (S.gone || []).concat(k); S.ft = now; S.last = { k, t: now }; return true; }
  return ch; }
const bpView = (inv, now) => { const H = bhNorm(inv.bh), P = H.pay || {}, d = twDay(now), H2 = {}; if (typeof DINO_HOL !== 'undefined') Object.keys(DINO_HOL).filter(x => x >= d).sort().slice(0, 4).forEach(x => { H2[x] = DINO_HOL[x]; });
  const abs = {}; Object.keys(H.own).forEach(k => { if (BW[k] && H.own[k].pay != null) abs[k] = bpAbs(H.own[k], d); });
  return { def: BW, minw: BP_MINW, cashMin: BP_CASHMIN, fnMax: BP_FN, foodMax: BP_FOODMAX, otCap: BP_OTCAP, tries: BP_TRIES, owe: P.owe || 0, rep: P.rep || null, ind: H.ind, iv: H.iv, gone: H.gone, hol: H2, holToday: bpHol(d), party: P.pt || '', abs, un: P.un || null, sk: P.sk ? Object.assign({}, P.sk, { ms: BP_SK_MS, ok: BP_SK_OK }) : null, slog: P.slog || null,
    sl: Object.keys(H.own).filter(k => BW[k] && H.own[k].pay != null && bpWd(d) !== H.own[k].off[0] && bpWd(d) !== H.own[k].off[1] && !(H.own[k].pl || []).includes(d) && !(bpHol(d) && !H.own[k].hol) && (bpJobHunt(k, H.own[k], d) || bpSlack(k, H.own[k], d))),
    jh: Object.keys(H.own).filter(k => H.own[k].lay && bpJobHunt(k, H.own[k], d)) }; };
// 深夜食堂：每天一位客人的故事，老闆每天只賣一道料理；吃了以後廣場上有效果
const SY_BASE = '2026-12-25', SY_PRICE = 40, SY_MAX = 3, SY_MS = 60 * 60e3, SY_EPS = 80;
const SY_DISH = ['tako', 'tamago', 'tonjiru', 'chazuke', 'jaga', 'karaage', 'napo', 'nikujaga', 'oden', 'ramen', 'hotaru', 'masu', 'omu', 'curry', 'shoga', 'yaki', 'yakisoba', 'korokke', 'cabbage', 'tkg', 'buri', 'udon', 'saba', 'pudding', 'ebi', 'hoba', 'gohei', 'tebasaki', 'hitsuma', 'misokatsu', 'kishimen', 'jibuni', 'kani', 'kabura', 'kombu', 'kurozukuri', 'tara', 'yudofu', 'agedashi', 'kinpira', 'zosui', 'gyoza', 'hambagu', 'katsudon', 'oyako', 'gyudon', 'sukiyaki', 'tempura', 'yakitori', 'takoyaki', 'sanma', 'tororo', 'zenzai', 'isobe', 'kakuni'];
const syDishOf = ep => SY_DISH[ep < 50 ? ep % 25 : ep - 25]; // 前 50 夜 25 道輪兩次，第 51 夜起每夜一道新的
const SY_FX = { tako: 'note', tamago: 'mini', tonjiru: 'fly', chazuke: 'petal', jaga: 'chick', karaage: 'giant', napo: 'heart', nikujaga: 'heart', oden: 'lant', ramen: 'lant', hotaru: 'fly', masu: 'petal', omu: 'heart', curry: 'giant', shoga: 'giant', yaki: 'mini', yakisoba: 'note', korokke: 'note', cabbage: 'petal', tkg: 'chick', buri: 'spark', udon: 'fly', saba: 'lant', pudding: 'mini', ebi: 'spark', hoba: 'lant', gohei: 'spark', tebasaki: 'giant', hitsuma: 'lant', misokatsu: 'giant', kishimen: 'note', jibuni: 'petal', kani: 'spark', kabura: 'petal', kombu: 'fly', kurozukuri: 'mini', tara: 'chick', yudofu: 'fly', agedashi: 'mini', kinpira: 'chick', zosui: 'heart', gyoza: 'note', hambagu: 'heart', katsudon: 'giant', oyako: 'chick', gyudon: 'giant', sukiyaki: 'heart', tempura: 'spark', yakitori: 'lant', takoyaki: 'note', sanma: 'petal', tororo: 'fly', zenzai: 'heart', isobe: 'spark', kakuni: 'lant' };
const syEp = d => { const n = Math.round((Date.parse(d) - Date.parse(SY_BASE)) / 864e5); return ((n % SY_EPS) + SY_EPS) % SY_EPS; };
const syNorm = o => { o = o && typeof o === 'object' ? o : {}; return { d: o.d || '', b: o.b || 0, bag: Array.isArray(o.bag) ? o.bag.filter(k => SY_FX[k]).slice(0, 30) : [], seen: Array.isArray(o.seen) ? o.seen.filter(x => x >= 0 && x < SY_EPS) : [] }; };
// 營業時間：晚上 9 點半開門、早上 6 點打烊（台灣時間）；過了半夜還算同一晚
const syNight = now => twDay(now - 6 * 3600e3), syIsOpen = now => { const t = new Date(now + 8 * 3600e3), m = t.getUTCHours() * 60 + t.getUTCMinutes(); return m >= 21 * 60 + 30 || m < 6 * 60; };
const syView = (inv, now) => { const S = syNorm(inv.sy), d = syNight(now), ep = syEp(d); return { open: syIsOpen(now), d, ep, dish: syDishOf(ep), b: S.d === d ? S.b : 0, bag: S.bag, seen: S.seen, price: SY_PRICE, max: SY_MAX }; };

// 庭院擺設＋和室：f_ 是農場上的擺設、r_ 是和室的家具、w_ 是和室的牆、m_ 是和室的地板；0 是免費（基本款），其他要用金幣買
const TK_RAW = {cucumber: 1, eggplant: 1, carrot: 1, pineapple: 1, cardamom: 1, cinnamon: 1}, TK_H = 12, TK_SLOTS = 2, TK_MAXN = 20; // 漬物樽：醃 12 小時、兩個樽、一次最多 20 個
const FPH = {r_hk_enza: {"rice": 12}, r_hk_zabuton: {"cotton": 6}, r_hk_sudare: {"sugarcane": 4}, r_hk_donguri: {"b_acorn": 6}, r_hk_kohaku: {"b_amber": 1, "cotton": 3}, r_hk_hisui: {"b_hisui": 1, "b_stone": 2}, r_hk_byobu: {"b_kinpaku": 2, "sugarcane": 2}}; // 手作家具：用收成做，不能用金幣買
const FPC = { n_kare: 0, n_koke: 80, n_ajisai: 100, n_take: 110, n_sekitei: 110, n_sakura: 130, n_momiji: 130, n_koike: 150, n_yuki: 150, r_qz_shelf: 1, r_tr_shachi: 1, r_tr_sarubobo: 1, r_tr_dam: 1, f_tr_kotoji: 1, r_tr_kutani: 1,  w_hotaru: 180, w_taki: 200, w_yukimado: 200, w_fubuki: 180, w_koi: 220,r_hk_enza: 1, r_hk_zabuton: 1, r_hk_sudare: 1, r_hk_donguri: 1, r_hk_kohaku: 1, r_hk_hisui: 1, r_hk_byobu: 1,  r_ofuro: 160, r_go: 0, r_taiko: 120, r_sumi: 0, r_hakoniwa: 70, r_sakedaru: 90, r_yuzen: 150, r_masu: 50, r_gasshomodel: 110, r_kannonchiku: 60, r_tsurushibina: 90, r_hoshigaki: 0, r_sensu: 70, r_kamon: 60, r_tokei: 100, r_tanzaku: 0, r_sugidama: 80, r_bangasa: 70, w_yoshido: 60, w_namako: 120, w_kumiko: 130, w_karakami: 100, w_hinokiita: 70, w_sumi: 80, m_take: 70, m_murasaki: 90, m_kurotatami: 100, m_kiri: 60, m_hanamushiro: 110, r_zaisu: 0, r_chadansu: 100, r_tsuitate: 90, r_nagamochi: 110, r_hondana: 90, r_tsubo: 130, r_wajima: 80, r_temari: 0, r_ranpu: 60, r_tokonoma: 200, r_ranma: 120, r_yukimado: 150, r_uchiwa: 0, r_shimekazari: 60, r_tenugui: 0, r_tsurichochin: 50, r_kumade: 80, r_yamae: 100, w_juraku: 50, w_benigara: 100, w_kinpaku: 150, w_ajiro: 80, w_yukimi: 120, w_momiji: 100, m_ryukyu: 80, m_hinoki: 60, m_kuro: 80, m_ishi: 70, m_dantsu: 120, r_ikou: 90, r_fuzukue: 0, r_shogi: 0, r_kingyo: 80, r_kamidana: 100, r_hagoita: 60, r_kaidan: 140, r_inukago: 70, r_raicho: 0, r_mikan: 0, f_gassho: 160, f_raicho: 80, f_ajisai: 0, f_furin: 0, f_kadomatsu: 70, f_kitsune: 90, f_komainu: 100, f_suisha: 120, f_wagasa: 90, f_omikuji: 0, f_toro: 0, f_bonsai: 0, f_bench: 0, f_tsukubai: 0, f_rock: 0, f_bamboo: 0, f_asagao: 0, f_tobiishi: 0, f_jizo: 50, f_yukimi: 60, f_tanuki: 60, f_shishi: 80, f_ume: 80, f_hokora: 90, f_nodate: 100, f_torii: 120, f_koi: 150, f_pagoda: 200, f_shidare: 150, f_nodateset: 180, f_koke: 0, f_kenroku: 160, f_yukitsuri: 0, f_tsutsuji: 0, f_kuromatsu: 0, f_chikurin: 0, f_maki: 0, f_koinobori: 120, f_sakura: 0, f_momiji: 0, f_yukidaruma: 0, f_kakashi: 0, f_taiko: 150, f_ema: 50, f_chochin: 70, f_kamakura: 90, f_ido: 70, f_tanabata: 80, r_maneki: 0, r_kokeshi: 0, r_sake: 0, r_chaki: 0, r_kyodai: 90, r_hina: 120, r_noren: 60, r_shamisen: 80, r_futon: 70, r_gaku: 60,
  r_zabuton: 0, r_chabudai: 0, r_andon: 0, r_ikebana: 0, r_kakejiku: 0, r_bonsai: 0, r_daruma: 40, r_hibachi: 60, r_kotatsu: 80, r_maru: 80, r_tansu: 100, r_byobu: 120, r_irori: 150, r_koto: 150, r_kabuto: 180,
  w_shoji: 0, w_tsuchi: 0, w_shikkui: 60, w_seigaiha: 80, w_sakura: 100, w_tsuru: 120, m_tatami: 0, m_wood: 0, m_aotatami: 60, m_doma: 40, m_shuin: 100 };
const FP_MAX = { farm: 40, room: 72 };
const fpSc = v => Math.round(Math.max(.5, Math.min(2.5, +v || 1)) * 10) / 10, fpLz = v => Math.max(-20, Math.min(20, v | 0)); // 大小（0.5～2.5 倍）、上下層（-20～20）
const fpZone = k => k.startsWith('f_') ? 'farm' : k.startsWith('r_') ? 'room' : '';
const fpNorm = o => { o = o && typeof o === 'object' ? o : {}; const own = {}; Object.entries(o.own || {}).forEach(([k, n]) => { if (FPC[k]) own[k] = Math.max(0, Math.min(9, n | 0)); });
  const L = (a, z) => (Array.isArray(a) ? a : []).filter(it => Array.isArray(it) && FPC[it[0]] !== undefined && (fpZone(it[0]) === z || (z === 'room' && fpZone(it[0]) === 'farm'))).slice(0, FP_MAX[z]).map(([k, x, y, fl, sc, lz]) => [k, Math.round(+x * 10) / 10 || 0, Math.round(+y * 10) / 10 || 0, fl ? 1 : 0, fpSc(sc), fpLz(lz)]);
  const FA = L(o.farm, 'farm'); ['f_shidare', 'f_nodateset', 'f_kenroku', 'f_koinobori'].forEach(k => { const n = FA.filter(it => it[0] === k).length; if (n > (own[k] || 0)) own[k] = Math.min(9, n); }); // 這四樣原本免費：已經擺出來的算你的
  return { own, farm: FA, room: L(o.room, 'room').map(it => (it[1] = Math.min(176, it[1]), it[2] = it[0].startsWith('f_') ? Math.max(159, Math.min(237, it[2])) : Math.min(132, it[2]), it)), /* 和室裡的庭院擺設放在下面的小庭院 */ /* 和室改成 180 寬：超出去的家具移回房間裡 */ wall: FPC[o.wall] !== undefined && o.wall.startsWith('w_') ? o.wall : 'w_shoji', floor: FPC[o.floor] !== undefined && o.floor.startsWith('m_') ? o.floor : 'm_tatami', niwa: typeof o.niwa === 'string' && o.niwa.startsWith('n_') && FPC[o.niwa] !== undefined ? o.niwa : 'n_kare' }; };
const fpPub = s => { try { const F = fpNorm((JSON.parse(s || '{}') || {}).fp); return { farm: F.farm, room: F.room, wall: F.wall, floor: F.floor, niwa: F.niwa }; } catch (e) { return { farm: [], room: [], wall: 'w_shoji', floor: 'm_tatami', niwa: 'n_kare' }; } };
// 第四批的價格（前端、後端共用）：0 是免費
const FP4C = { r_zataku: 80, r_nagahibachi: 120, r_mizuya: 140, r_sugatami: 70, r_chagama: 110, r_okamochi: 50, r_ohitsu: 0, r_kamado: 130, r_jubako: 60, r_biwa: 140, r_tsuzumi: 90, r_kasatate: 40, r_getabako: 90, r_tsuzura: 80, r_shichirin: 60, r_dango: 0, r_sushioke: 50, r_donabe: 60, r_kendama: 0, r_koma: 0, r_bonbori: 70, r_yoroi: 200, r_kayari: 40, r_ramune: 60, r_kakigori: 90, r_inuzara: 0, r_inuya: 110, r_ittobori: 70, r_sarubobo: 50, r_shunkei: 80, r_shachihoko: 150, r_kagamimochi: 40, r_tsukimi: 50, r_hotaruika: 40, r_kinbyobu: 160, r_koro: 100, r_sudare: 60, r_furin: 0, r_shikishi: 40, r_emaw: 0, r_kitsunemen: 50, r_okame: 50, r_koshimado: 80, r_kabedana: 70, r_kiriko: 90, r_kochizu: 110, r_senbazuru: 60, r_tako: 70, r_kanban: 0, r_hanakago: 50, f_kasuga: 90, f_oribe: 70, f_okidoro: 0, f_kotoji: 180, f_kakehi: 60, f_karesansui: 120, f_suikin: 80, f_sekito: 90, f_hirabashi: 90, f_yatsuhashi: 110, f_koike: 100, f_kokedama: 0, f_sotetsu: 90, f_goyomatsu: 130, f_fujidana: 160, f_tsubaki: 70, f_nanohana: 0, f_himawari: 50, f_kiku: 0, f_shobu: 60, f_hagi: 60, f_susuki: 0, f_ichou: 140, f_kakinoki: 120, f_shibazakura: 50, f_hyotan: 90, f_kabocha: 40, f_tawara: 60, f_sakedaru: 80, f_amadaru: 0, f_daihachi: 110, f_rikisha: 150, f_yatai: 180, f_hinomi: 160, f_kura: 200, f_kimon: 150, f_chaya: 190, f_hachibako: 50, f_torikago: 50, f_inugoya: 90, f_shika: 100, f_kaeru: 0, f_fukuro: 40, f_kameishi: 40, f_tancho: 120, f_sagi: 90, f_odaruma: 80, f_mikoshi: 200, f_otaiko: 150, f_yukigakoi: 80, w_asanoha: 70, w_ichimatsu: 60, w_kikko: 70, w_yagasuri: 80, w_shippo: 80, w_uroko: 60, w_fuji: 110, w_matsu: 130, w_take: 100, w_tateyama: 150, w_nami: 100, w_yakisugi: 70, w_aizome: 80, w_kakishibu: 60, w_tsukimi: 120, m_akatatami: 70, m_kintatami: 110, m_yosegi: 130, m_sugi: 0, m_keyaki: 80, m_ichimatsu: 90, m_tamajari: 70, m_kawara: 90, m_goza: 40, m_koke: 100, m_tairu: 80, m_kasuri: 90, m_sakura: 110, m_shibori: 100, m_ajiro: 70 };
Object.assign(FPC, FP4C);
/* ================= 礦坑恐龍工坊：挖化石、雇恐龍（照勞基法、最低工資法） ================= */
// 1 金幣 = 新台幣 100 元（遊戲換算）。g：3 重工、2 中工、1 輕工；need：拼好骨架要幾片化石；want：期望月薪；floor：最低能接受；
// food：喜歡的食物（面談時可以談月薪以外的伙食）；fmax：舊欄位，不再使用；rest／hol：休息日加班、國定假日上工的意願（love 喜歡、ok 可以、no 不要）；prod：上班日一天的產出
const DINOS = {
  trex:   { nm: '暴龍', g: 3, need: 10, want: 450, floor: 410, food: '', fmax: 0, rest: 'love', hol: 'love', prod: 32 },
  steg:   { nm: '劍龍', g: 3, need: 10, want: 430, floor: 400, food: 'wheat', fmax: .2, rest: 'ok', hol: 'no', prod: 32 },
  bronto: { nm: '雷龍', g: 3, need: 10, want: 420, floor: 390, food: 'sugarcane', fmax: .3, rest: 'ok', hol: 'ok', prod: 32 },
  tri:    { nm: '三角龍', g: 2, need: 8, want: 365, floor: 340, food: 'banana', fmax: .3, rest: 'ok', hol: 'ok', prod: 22 },
  raptor: { nm: '迅猛龍', g: 2, need: 8, want: 355, floor: 340, food: 'cumin', fmax: .2, rest: 'love', hol: 'love', prod: 22 },
  anky:   { nm: '甲龍', g: 2, need: 8, want: 350, floor: 335, food: '', fmax: 0, rest: 'no', hol: 'no', prod: 22 },
  spino:  { nm: '棘龍', g: 2, need: 8, want: 360, floor: 330, food: 'rohu', fmax: .3, rest: 'ok', hol: 'love', prod: 22 },
  ptero:  { nm: '翼龍', g: 1, need: 6, want: 322, floor: 309, food: '', fmax: 0, rest: 'ok', hol: 'ok', prod: 13 },
  para:   { nm: '副櫛龍', g: 1, need: 6, want: 318, floor: 309, food: 'assam', fmax: .3, rest: 'ok', hol: 'ok', prod: 13 },
  plesio: { nm: '蛇頸龍', g: 1, need: 6, want: 315, floor: 309, food: '', fmax: 0, rest: 'no', hol: 'no', prod: 13 },
};
const DINO_K = Object.keys(DINOS);
// 重工、中工、輕工：重工薪水要求高、挖得多又快；輕工薪水要求低、挖得少又慢（每半天挖到幾顆寶石的機率：0、1、2、3 顆）
const DINO_GR = { 3: [.06, .38, .82, 1], 2: [.3, .8, 1, 1], 1: [.55, .97, 1, 1] };
const DINO_FOODMAX = .3, DINO_FN = 3; // 伙食：月薪以外另外給恐龍喜歡的食物，每週最多 3 個（每週一從倉庫拿）
// 恐龍心裡覺得伙食值多少錢（愛吃的東西，用市集價 1.5 倍來看）
const dinoFv = (A, fn) => (A.food && fn > 0 && CROPS[A.food] ? fn * 4.3 * (CROPS[A.food].p || 5) * 1.5 : 0);
const DINO_DIG_FREE = 3, DINO_DIG_COST = 30, DINO_AMBER = 20, DINO_TRIES = 3;
// 最低工資（最低工資法第 5 條）：2026 年月薪 29,500 元、2027 年起 30,900 元 → 換算成金幣
const dinoMinW = () => 309;
// 恐龍每天挖礦挖到的寶石（賣給礦坑老闆的價錢、出現機率權重）
const DINO_GEMS = { quartz: { nm: '石英', v: 5, w: 40 }, amethyst: { nm: '紫水晶', v: 12, w: 25 }, topaz: { nm: '黃玉', v: 18, w: 15 }, emerald: { nm: '祖母綠', v: 30, w: 9 }, ruby: { nm: '紅寶石', v: 45, w: 5 }, sapphire: { nm: '藍寶石', v: 45, w: 5 }, diamond: { nm: '鑽石', v: 80, w: 1 } };
// 同一種恐龍，每一隻個性都不一樣：從五個面向挑兩個，各自是好或壞
const DINO_TR = ['dil', 'mood', 'pay', 'luck', 'grit'];
// 討價還價：月薪以外的條件，恐龍心裡覺得值多少（愛加班的給加班機會、不愛加班的讓牠好好放假）
const dinoPerk = (A, rest, hol) => (rest ? (A.rest === 'love' ? 18 : 0) : (A.rest === 'love' ? 0 : 6)) + (hol ? (A.hol === 'love' ? 14 : 0) : (A.hol === 'love' ? 0 : 4));
const dinoCashMin = d => Math.ceil(dinoMinW(d) * .85 / 5) * 5; // 月薪最低能談到最低工資的 85%，差的要用伙食、加班補足
const dinoMkInd = () => { const ds = DINO_TR.slice().sort(() => Math.random() - .5).slice(0, 2), tr = {}; ds.forEach(d => { tr[d] = Math.random() < .5 ? 1 : -1; }); return tr; };
const dinoAdj = (A, tr) => { tr = tr || {}; const pm = tr.pay > 0 ? .9 : tr.pay < 0 ? 1.15 : 1; return { want: Math.round(A.want * pm / 5) * 5, floor: Math.max(dinoMinW(), Math.round(A.floor * pm / 5) * 5), prod: tr.dil > 0 ? 1.2 : tr.dil < 0 ? .8 : 1, mood: tr.mood > 0 ? 8 : tr.mood < 0 ? -8 : 0, luck: tr.luck || 0, grit: tr.grit || 0 }; };
const dinoGem = () => { const ks = Object.keys(DINO_GEMS), tot = ks.reduce((n, k) => n + DINO_GEMS[k].w, 0); let r = Math.random() * tot; for (const k of ks) { r -= DINO_GEMS[k].w; if (r < 0) return k; } return 'quartz'; }; // 最低工資：以 2027 年的月薪 30,900 元為準
// 國定假日（落在週一到週五、要放假的日子，含補假；依《紀念日及節日實施條例》與人事總處 116 年辦公日曆表）
const DINO_HOL = { '2026-12-25': '行憲紀念日', '2027-01-01': '開國紀念日', '2027-02-04': '小年夜', '2027-02-05': '除夕', '2027-02-08': '春節（初三）', '2027-02-09': '春節補假', '2027-02-10': '春節補假', '2027-03-01': '和平紀念日補假', '2027-04-05': '清明節', '2027-04-06': '兒童節補假', '2027-04-30': '勞動節補假', '2027-06-09': '端午節', '2027-09-15': '中秋節', '2027-09-28': '教師節', '2027-10-11': '國慶日補假', '2027-10-25': '臺灣光復節', '2027-12-24': '行憲紀念日補假', '2027-12-31': '開國紀念日補假' };
// 一天是什麼日子：work 上班日、rest 休息日（週六）、off 例假（週日）、hol 國定假日
const dinoDayType = day => { if (DINO_HOL[day]) return 'hol'; const w = new Date(day + 'T00:00:00Z').getUTCDay(); return w === 6 ? 'rest' : w === 0 ? 'off' : 'work'; };
const dinoNextDay = day => new Date(Date.parse(day + 'T00:00:00Z') + 864e5).toISOString().slice(0, 10);
const dinoNorm = d => { d = d && typeof d === 'object' ? d : {}; return { ind: d.ind || {}, gems: d.gems || {}, insp: d.insp || 0, gone: d.gone || {}, fos: d.fos || {}, staff: d.staff || {}, run: d.run || null, dig: Array.isArray(d.dig) ? d.dig : ['', 0], iv: d.iv || {}, last: d.last || '', owe: d.owe || 0, rep: d.rep || null, hrep: d.hrep || null, half: d.half || '', hks: d.hks || [], union: d.union || null, said: d.said || {} }; };
const dinoOtCap = D => (D.union && D.union.st === 'ok' ? 54 : 46); // 勞基法第 32 條：一個月 46 小時；工會同意後 54 小時
const dinoUnionNo = (D, now) => !!(D.union && D.union.st === 'angry' && now < D.union.until);
// 半天的產出：一天分上午、下午兩次結算，每次都有金幣和寶石（扣薪後變認真或變懶散，會影響產量）
const dinoCx = (s, day) => (s.cx && s.cx.u >= day ? (s.cx.t === 'up' ? 1.25 : .7) : 1);
function dinoHalf(D, k, s, day, rep) { dinoAdd(s, day, 'h', 1); const A = DINOS[k], T = dinoAdj(A, s.tr), mul = (.8 + (s.mood || 60) / 250) * T.prod * dinoCx(s, day); let p = A.prod * mul * .5; if (k === 'plesio' && Math.random() < .12) p *= 2; // 蛇頸龍偶爾從井底撈到幸運金幣
  const rr = Math.min(.999, Math.max(0, Math.random() + (T.luck > 0 ? -.12 : T.luck < 0 ? .12 : 0))), cum = DINO_GR[A.g] || DINO_GR[2], ng = cum.findIndex(c => rr < c); // 幸運的恐龍比較容易多挖到
  for (let i = 0; i < ng; i++) { let gk = dinoGem(); if (T.luck > 0) { const g2 = dinoGem(); if (DINO_GEMS[g2].v > DINO_GEMS[gk].v) gk = g2; } D.gems[gk] = (D.gems[gk] || 0) + 1; rep.gems = rep.gems || {}; rep.gems[gk] = (rep.gems[gk] || 0) + 1; rep.gby = rep.gby || {}; const gb = rep.gby[k] = rep.gby[k] || {}; gb[gk] = (gb[gk] || 0) + 1; dinoAdd(s, day, 'g', 1); dinoAdd(s, day, 'gv', DINO_GEMS[gk].v); }
  rep.by = rep.by || {}; rep.by[k] = (rep.by[k] || 0) + p; dinoAdd(s, day, 'p', p); return p; }
// 每隻恐龍自己的產出帳：本月（m）和雇用以來（all）各挖了多少金幣、幾顆寶石（gv 是寶石值多少）、領了多少薪水（w）、上工幾個半天（h）
function dinoAdd(s, day, key, v) { const ym = day.slice(0, 7), O = s.out = s.out || {}; if (!O.m || O.m.ym !== ym) O.m = { ym, p: 0, g: 0, gv: 0, w: 0, h: 0 }; O.all = O.all || { p: 0, g: 0, gv: 0, w: 0, h: 0 }; O.m[key] = (O.m[key] || 0) + v; O.all[key] = (O.all[key] || 0) + v; if (!O.d || O.d.day < day) O.d = { day, p: 0, g: 0, gv: 0, w: 0, h: 0 }; if (O.d.day === day) O.d[key] = (O.d[key] || 0) + v; } // d：本日
const dinoWorksNow = (D, s, ty, now) => !s.stop && !(s.pl || []).includes(twDay(now)) && (ty === 'work' || (ty === 'rest' && s.rest && !dinoUnionNo(D, now) && (s.mh && s.mh[0] === twDay(now).slice(0, 7) ? s.mh[1] : 0) + 8 <= dinoOtCap(D)) || (ty === 'hol' && s.hol));
// 每天結算：照勞基法算薪水、休息日加班費（第 24 條）、國定假日加倍（第 39 條）、實物（第 22 條）
function dinoTick(inv, now, coins) { return { ch: false, dc: 0 }; const D = inv.dino, today = twDay(now); let dc = 0, ch = false;
  DINO_K.forEach(k => { const G0 = D.gone[k]; if (!D.staff[k] && !D.ind[k] && (D.fos[k] || 0) >= DINOS[k].need && !(G0 && G0.at && now < G0.at)) { D.ind[k] = { tr: dinoMkInd() }; ch = true; } }); // 骨架湊齊、還沒雇用：醒來一隻新的恐龍（個性隨機）
  if (D.union && D.union.st === 'angry' && now >= D.union.until) { D.union.st = 'new'; ch = true; }
  const ks = DINO_K.filter(k => D.staff[k]), yday = dinoPrev(today); if (!ks.length) { if (D.last !== yday) { D.last = yday; ch = true; } return { ch, dc }; }
  let day = D.last ? dinoNextDay(D.last) : today, n = 0; const rep = { from: '', to: '', days: 0, prod: 0, wage: 0, ot: 0, hol: 0, food: {}, sub: 0, paid: 0, owe: 0, minw: 0 };
  while (day < today && n < 62) { n++; const ty = dinoDayType(day), ym = day.slice(0, 7), minw = dinoMinW(day); let dayProd = 0, dayCost = 0; const perkPara = D.staff.para && ty === 'work';
    ks.forEach(k => { const s = D.staff[k], A = DINOS[k]; if (day <= s.since) return;
      { const cm = Math.ceil(minw * .85 / 5) * 5, need = Math.ceil(minw - dinoFv(A, s.fn) - dinoPerk(A, s.rest, s.hol)); if (s.pay < cm || s.pay < need) { s.pay = Math.max(s.pay, cm, Math.ceil(need / 5) * 5); rep.minw++; } } // 月薪加上伙食、加班補足後還低於最低工資的，補到最低工資
      if (!s.mh || s.mh[0] !== ym) s.mh = [ym, 0];
      const T = dinoAdj(A, s.tr), wageD = s.pay / 30, hr = s.pay / 240, onPL = (s.pl || []).includes(day); let works = false, extra = 0;
      if (s.stop || onPL) works = false; // 停工（工資照給，民法第 487 條）、有薪假
      else if (ty === 'work') works = true;
      else if (ty === 'rest' && s.rest && !dinoUnionNo(D, now) && s.mh[1] + 8 <= dinoOtCap(D)) { works = true; s.mh[1] += 8; extra = hr * (2 * 4 / 3 + 6 * 5 / 3); rep.ot += extra; } // 休息日：前 2 小時另加 1⅓、之後 1⅔
      else if (ty === 'hol' && s.hol) { works = true; extra = wageD; rep.hol += extra; } // 國定假日上工：工資加倍
      let p = 0; if (works) { const hv = D.half === day ? 1 : 2; for (let h = 0; h < hv; h++) p += dinoHalf(D, k, s, day, rep); } // 上午已經結算過的，這裡只算下午
      dayProd += p; rep.prod += p;
      // 薪水：每天都照給（例假、休息日、國定假日工資照給，第 39 條），一部分用實物
      if (s.fs > 0 && s.fn == null) s.fn = 1; delete s.fs; delete s.fk; delete s.fq; // 舊的「實物抵薪水」改成月薪以外的伙食
      const cash = wageD; // 月薪全部用金幣給
      if (A.food && s.fn > 0 && new Date(day + 'T00:00:00Z').getUTCDay() === 1) { const have = inv.items[A.food] || 0, got = Math.min(have, s.fn); if (got) { inv.items[A.food] = have - got; if (!inv.items[A.food]) delete inv.items[A.food]; rep.food[A.food] = (rep.food[A.food] || 0) + got; } if (got < s.fn) { s.short = day; rep.sub += s.fn - got; } } // 每週一發伙食
      rep.wage += wageD; dayCost += cash + extra; rep.wby = rep.wby || {}; rep.wby[k] = (rep.wby[k] || 0) + wageD + extra; dinoAdd(s, day, 'w', wageD + extra); // 每隻恐龍自己領了多少
      // 心情：月薪＋伙食跟期望比、加班意願、欠薪
      const shortWk = s.short && (Date.parse(day) - Date.parse(s.short)) < 7 * 864e5;
      if (s.cx && s.cx.u < day) delete s.cx; let tgt = (s.cx && s.cx.t === 'down' ? -12 : 0) + 60 + T.mood + Math.max(-40, Math.min(30, (s.pay + dinoFv(A, s.fn) - T.want) / T.want * 200)); if (A.food && !(s.fn > 0)) tgt -= 10; if (shortWk) tgt -= 12; if (D.owe > 0) tgt -= 30; if (dinoUnionNo(D, now)) tgt -= 10;
      s.mood = (s.mood || 60) + (tgt - (s.mood || 60)) * .25; if (works && ty !== 'work' && (ty === 'rest' ? A.rest : A.hol) === 'love') s.mood += 3; if (perkPara) s.mood += 1; if (onPL) s.mood += 6; s.mood = Math.max(0, Math.min(100, s.mood)); if (s.pl) s.pl = s.pl.filter(x => x >= day);
      // 離職：心情一直很差（連續 3 天低於 25）就提出離職，照第 15 條準用第 16 條預告；欠薪連續 3 天可以不經預告走人（第 14 條第 1 項第 5 款）
      s.low = s.mood < (T.grit > 0 ? 20 : T.grit < 0 ? 30 : 25) ? (s.low || 0) + 1 : 0; s.oweD = D.owe > 0 ? (s.oweD || 0) + 1 : 0;
      if (!s.quit && s.oweD >= 3) { s.quit = { t: day, until: day, now: 1 }; (rep.quit = rep.quit || []).push(k); }
      else if (!s.quit && s.low >= (T.grit > 0 ? 5 : T.grit < 0 ? 2 : 3)) { const nd = dinoNotice(s.since, day); let u = day; for (let i = 0; i < nd; i++) u = dinoNextDay(u); s.quit = { t: day, until: u, nd }; (rep.quit = rep.quit || []).push(k); } });
    ks.forEach(k => { const s = D.staff[k]; if (s && s.quit && day >= s.quit.until) { D.gone[k] = { day, n: ((D.gone[k] || {}).n || 0) + 1, pay: s.pay }; delete D.staff[k]; delete D.ind[k]; (rep.left = rep.left || []).push(k); } });
    // 先拿產出，再發薪水；錢不夠就先欠著（欠薪），之後有錢先補
    dc += dayProd; const due = dayCost + D.owe, have = Math.max(0, (coins || 0) + dc); if (have >= due) { dc -= due; rep.paid += due; D.owe = 0; } else { dc -= have; rep.paid += have; D.owe = due - have; }
    if (!rep.from) rep.from = day; rep.to = day; rep.days++; day = dinoNextDay(day); }
  if (n) { ['prod', 'wage', 'ot', 'hol', 'sub', 'paid'].forEach(x => rep[x] = Math.round(rep[x])); Object.keys(rep.by || {}).forEach(x => rep.by[x] = Math.round(rep.by[x])); Object.keys(rep.wby || {}).forEach(x => rep.wby[x] = Math.round(rep.wby[x])); rep.owe = Math.round(D.owe); rep.id = rep.to + 'd'; rep.pm = n === 1 && D.half === rep.to ? 1 : 0; D.rep = rep; ch = true; }
  // 中午 12 點（台灣時間）先結算今天上午的產出
  const hr = new Date(now + 8 * 3600e3).getUTCHours(), ty0 = dinoDayType(today);
  if (hr >= 12 && D.half !== today) { const hrep = { id: today + 'h', half: 1, day: today, prod: 0 }, hks = []; let hp = 0;
    DINO_K.filter(k => D.staff[k]).forEach(k => { const s = D.staff[k]; if (today <= s.since || !dinoWorksNow(D, s, ty0, now)) return; hks.push(k); hp += dinoHalf(D, k, s, today, hrep); });
    D.half = today; D.hks = hks; if (hks.length) { hrep.prod = Math.round(hp); Object.keys(hrep.by || {}).forEach(x => hrep.by[x] = Math.round(hrep.by[x])); D.hrep = hrep; dc += hp; } ch = true; }
  if (D.last !== yday) { D.last = yday; ch = true; } return { ch, dc: Math.round(dc) }; }
const dinoNotice = (since, day) => { const m = (Date.parse(day) - Date.parse(since)) / 864e5 / 30.4; return m >= 12 ? 20 : m >= 3 ? 10 : 3; };
const dinoPrev = day => new Date(Date.parse(day + 'T00:00:00Z') - 864e5).toISOString().slice(0, 10);
// 小動物長大：時間到就變成大動物
function ranchNorm(r, now) { const o = {}; Object.keys(ANIMALS).forEach(k => { const a = r && r[k]; if (!a) return; const G = ANIMALS[k].grow * 3600e3;
  const okC = c => c === 'n' || !!MM_COL[c], okP = p => !p || MM_TR.includes(p), one = x => ({ c: okC(x && x.c) ? x.c : 'n', p: okP(x && x.p) ? (x.p || '') : '' });
  let n = +a.n || 0, b = (Array.isArray(a.b) ? a.b : []).filter(t => +t > 0), bc = (Array.isArray(a.bc) ? a.bc : []).filter(x => x && +x.t > 0).map(x => ({ t: +x.t, ...one(x) })).filter(x => x.c !== 'n' || x.p),
    sp = (Array.isArray(a.s) ? a.s : []).map(one).filter(x => x.c !== 'n' || x.p), ev = (Array.isArray(a.ev) ? a.ev : []).filter(x => x && +x.t > 0), pg = a.pg && +a.pg.t > 0 ? { ...a.pg } : null, od = (Array.isArray(a.od) ? a.od : []).filter(x => x && +x.t > 0), cpl = (Array.isArray(a.cpl) ? a.cpl : []).filter(x => x && +x.t > now - 3 * 864e5 && typeof x.a === 'string' && typeof x.b === 'string').slice(-6), /* cpl：相親成功的一對，牧場上碰到會冒淡淡的愛心 */
    mb = (Array.isArray(a.mb) ? a.mb : []).map(Number).filter(t => t > 0); /* mb：相親生的寶寶（出生時間），要兩天才長大 */
  if (a.v && typeof a.v === 'object') Object.keys(a.v).forEach(c => { if (MM_COL[c]) for (let i = 0; i < +a.v[c]; i++) sp.push({ c, p: '' }); }); /* 舊格式：只有顏色的數量 */
  const kill = (c, p) => { if (n <= 0) return false; n--; const i = sp.findIndex(x => x.c === (c || 'n') && x.p === (p || '')); if (i >= 0) sp.splice(i, 1); const ky = (c || 'n') + '|' + (p || ''), j = cpl.findIndex(x => x.a === ky || x.b === ky); if (j >= 0) cpl.splice(j, 1); return true; }; /* 相親後的老死、難產：時間和結果在相親那一刻就決定好了，這裡只是照時間發生 */
  if (pg && now >= pg.t) { const bp = okP(pg.p) ? (pg.p || '') : '', bcol = okC(pg.c) ? pg.c : 'n'; b.push(pg.t); mb.push(pg.t); if (bcol !== 'n' || bp) bc.push({ t: pg.t, c: bcol, p: bp }); ev.push({ t: pg.t, e: 'born', c: bcol, p: bp, m: pg.mc });
    if (pg.md) { if (kill(pg.mc, pg.mp)) ev.push({ t: pg.t + 1, e: 'dyst', c: pg.mc, p: pg.mp || '' }); } else if (pg.mo) od.push({ t: pg.mo, c: pg.mc, p: pg.mp || '' }); pg = null; }
  od = od.filter(x => { if (now < x.t) return true; if (kill(x.c, x.p)) ev.push({ t: x.t, e: 'old', c: x.c, p: x.p || '' }); return false; });
  const gT = t => mb.includes(t) ? MM_GROW : G, grownT = b.filter(t => now >= t + gT(t)); grownT.forEach(t => { const i = bc.findIndex(x => x.t === t); if (i >= 0) { sp.push({ c: bc[i].c, p: bc[i].p }); bc.splice(i, 1); } }); n += grownT.length; b = b.filter(t => now < t + gT(t)); bc = bc.filter(x => b.includes(x.t)); mb = mb.filter(t => b.includes(t));
  const rank = x => (x.c === 'n' ? 0 : MM_ORDER.indexOf(x.c) + 1) + (x.p ? 3 : 0); while (sp.length > n) { let j = 0; sp.forEach((x, i) => { if (rank(x) < rank(sp[j])) j = i; }); sp.splice(j, 1); }
  ev.sort((x, y) => x.t - y.t); ev = ev.slice(-12); const fn = Math.min(+a.fn || 0, n + b.length);
  o[k] = { n, b, f: +a.f || 0, fn, left: Math.min(a.left ?? fn, fn), by: Array.isArray(a.by) ? a.by : [] }; if (sp.length) o[k].s = sp; if (bc.length) o[k].bc = bc; if (pg) o[k].pg = pg; if (od.length) o[k].od = od; if (ev.length) o[k].ev = ev; if (cpl.length) o[k].cpl = cpl; if (mb.length) o[k].mb = mb; }); return o; }
/* 給別人（和自己畫面）看的牧場：相親的結果（寶寶顏色、個性、會不會難產、誰會老死）先藏起來，到時候才揭曉 */
const ranchHide = R => { const o = {}; Object.keys(R).forEach(k => { const a = { ...R[k] }; if (a.pg) a.pg = { t: a.pg.t, s: a.pg.s, mc: a.pg.mc, mp: a.pg.mp || '', dc: a.pg.dc, dp: a.pg.dp || '' }; delete a.od; o[k] = a; }); return o; };
const rStealCap = fn => fn >= 2 ? Math.max(1, Math.floor(fn * STEAL_MAX)) : 0;
const R = (name, e, kind, need, lux) => ({ name, e, kind, need, lux: lux ? 1 : 0, v: Math.round(Object.entries(need).reduce((s, [k, n]) => s + CROPS[k].p * n, 0) * (lux ? 2 : 1.6)) });
const RECIPES = {
  // 新作物的料理
  jeeraaloo: R('醬油奶油馬鈴薯', '🥔', 'food', { potato: 2, cumin: 1 }),
  jeerarice: R('黃豆炊飯', '🍚', 'food', { rice: 2, cumin: 1, onion: 1 }),
  assamtea:  R('加賀棒茶拿鐵', '🧋', 'drink', { assam: 2, goatmilk: 1 }),
  darjclear: R('煎茶', '🍵', 'drink', { darjtea: 2 }),
  cardkheer: R('毛豆泥麻糬', '🍡', 'food', { rice: 2, cardam2: 1, goatmilk: 1 }),
  cardcoffee:R('紅豆拿鐵', '☕', 'drink', { coffee: 1, cardam2: 1 }),
  // 吃了會在廣場有特別效果的
  butternaan:R('奶油煎餅', '🍘', 'food', { wheat: 2, goatmilk: 1 }),
  fishcurry:R('鹽烤香魚', '🐟', 'food', { rohu: 2, turmeric: 1 }),
  prawncoco:R('河蝦天婦羅', '🍤', 'food', { prawn: 2, wheat: 1 }),
  fishfry:  R('香魚炊飯', '🍱', 'food', { rohu: 1, rice: 2, turmeric: 1 }),
  goldfish: R('櫻鱒壽司', '🍣', 'food', { mahseer: 1, rice: 1, cardamom: 1 }),
  catlacurry:R('鹽烤岩魚', '🐟', 'food', { catla: 2, turmeric: 1 }),
  karipolli:R('朴葉燒山女魚', '🍃', 'food', { karimeen: 1, cumin: 1, onion: 1 }),
  catfishcurry:R('鯉魚味噌湯', '🍲', 'food', { catfish: 1, cumin: 1, onion: 1 }),
  ilishbhapa:R('虹鱒鹽麴燒', '🐟', 'food', { hilsa: 1, rice: 1, turmeric: 1 }, 1),
  honeynaan:R('蜂蜜煎餅', '🍘', 'food', { wheat: 2, honey: 1 }),
  mushmasala:R('蘑菇味噌燒', '🍄', 'food', { mushroom: 1, cumin: 1, onion: 1 }),
  mushrice: R('蘑菇炊飯', '🍚', 'food', { mushroom: 1, rice: 2, cumin: 1 }),
  berrylassi:R('野莓優格', '🥤', 'drink', { berry: 1, goatmilk: 1 }),
  berrynaan:R('野莓大福', '🍡', 'food', { berry: 1, wheat: 2 }),
  figbarfi: R('無花果羊羹', '🍫', 'food', { fig: 2, goatmilk: 1 }),
  figkheer: R('無花果甘酒', '🍶', 'food', { fig: 1, rice: 1, goatmilk: 1 }),
  honeylassi:R('蜂蜜牛奶', '🥛', 'drink', { honey: 1, goatmilk: 1 }),
  garlicnaan:R('蒜味煎餅', '🍘', 'food', { wheat: 2, onion: 1 }),
  cheesenaan:R('起司仙貝', '🍘', 'food', { wheat: 2, goatmilk: 2 }),
  kulcha:    R('洋蔥仙貝', '🍘', 'food', { wheat: 2, onion: 1, cumin: 1 }),
  peshwari:  R('栗子銀杏煎餅', '🍘', 'food', { wheat: 2, coconut: 1, cashew: 1 }),
  hellcurry: R('地獄辣七味拉麵', '🍜', 'food', { chili: 4, onion: 1, cumin: 1 }),
  masalachai:R('抹茶拿鐵', '🍵', 'drink', { tea: 2, goatmilk: 1 }),
  partyball: R('祭典三色糰子', '🍡', 'food', { rice: 1, cardam2: 1, coffee: 1 }),
  puri:      R('炸膨膨麻糬', '🍡', 'food', { wheat: 2, potato: 1 }),
  nimbusoda: R('彈珠汽水', '🫧', 'drink', { sugarcane: 1, cucumber: 1 }),
  filtercof: R('紅豆牛奶', '🥛', 'drink', { coffee: 2, goatmilk: 1 }),
  // 精靈翅膀（更多）
  angelsam:  R('天使可樂餅', '🥔', 'food', { potato: 2, cumin: 1, wheat: 1 }),
  fairylassi:R('精靈毛豆優格', '🪽', 'drink', { goatmilk: 1, mango: 1, cardam2: 1 }),
  fairyhib:  R('仙女山茶花茶', '🍵', 'drink', { hibiscus: 1, tea: 1 }),
  fairylit:  R('精靈櫻桃牛奶凍', '🍮', 'food', { litchi: 1, coconut: 1 }),
  angelladoo:R('天使銀杏糰子', '🍡', 'food', { cashew: 1, sugarcane: 1, cardam2: 1 }),
  fairyrice: R('精靈紅豆飯', '🍙', 'food', { rice: 2, saffron: 1 }, 1),
  // 稀有作物的料理
  pomlassi:  R('蘋果優格', '🥤', 'drink', { pomegran: 1, goatmilk: 1 }),
  jackcurry: R('辣味大西瓜冰', '🍧', 'food', { jackfruit: 1, onion: 1, chili: 1 }),
  clovetea:  R('山椒棒茶', '🍵', 'drink', { clove: 1, assam: 1 }),
  bluetea:   R('睡蓮花草茶', '🫖', 'drink', { bluelotus: 1, darjtea: 1 }),
  vanillaice:R('薄荷羊奶冰', '🍦', 'food', { vanilla: 1, goatmilk: 1 }),
  snowtea:   R('駒草皇家奶茶', '🧋', 'drink', { snowlotus: 1, goatmilk: 1, cardam2: 1 }, 1),
  goldchai:  R('金箔皇家棒茶', '🫖', 'drink', { goldtip: 1, goatmilk: 1, sugarcane: 1 }, 1),
  chai:     R('日本綠茶', '🍵', 'drink', { tea: 3 }),
  cane:     R('竹筒冰茶', '🎋', 'drink', { sugarcane: 2 }),
  lassi:    R('呉羽梨汁', '🥤', 'drink', { mango: 2, sugarcane: 1 }),
  marichai: R('鬱金香花茶', '🍵', 'drink', { marigold: 2, tea: 1 }),
  colada:   R('栗子蒙布朗冰沙', '🍹', 'drink', { coconut: 2, pineapple: 1 }),
  rosemilk: R('玫瑰牛奶', '🥛', 'drink', { rose: 1, sugarcane: 1 }),
  jasdarj:  R('水仙玉露', '🫖', 'drink', { darjeeling: 2, jasmine: 1 }),
  kesar:    R('黑百合皇家抹茶', '🍵', 'drink', { saffron: 1, tea: 2, cardamom: 1 }),
  curry:    R('日式咖哩飯', '🍛', 'food', { rice: 2, onion: 1, chili: 1 }),
  pancake:  R('柿子鬆餅', '🥞', 'food', { banana: 1, rice: 1 }),
  biryani:  R('牛蒡炊飯', '🍚', 'food', { rice: 3, onion: 1, cinnamon: 1 }),
  cashewc:  R('銀杏茶碗蒸', '🍮', 'food', { cashew: 2, egg: 1 }),
  gulab:    R('玫瑰大福', '🍡', 'food', { rose: 1, sugarcane: 2 }),
  datesweet:R('黑豆甘納豆', '🍬', 'food', { dates: 2, cashew: 1 }),
  fruit:    R('北陸水果盤', '🍉', 'food', { grape: 1, pineapple: 1, mango: 1 }),
  goldice:  R('蘋果刨冰', '🍧', 'food', { alphonso: 1, coconut: 1 }),
  peacockc: R('水芭蕉皇家蛋糕', '🎂', 'food', { peacock: 1, alphonso: 1, saffron: 1 }),
  rosefizz: R('紅玫瑰氣泡飲', '🍹', 'drink', { rose_red: 3 }),
  moontea:  R('月光玫瑰奶茶', '🧋', 'drink', { rose_moon: 2, tea: 1 }),
  pinklassi:R('粉玫瑰優格飲', '🥤', 'drink', { rose_pink: 2, goatmilk: 1 }),
  orangesip:R('橘玫瑰梨子冰沙', '🍹', 'drink', { rose_orange: 2, mango: 1 }),
  bluetea:  R('寶藍玫瑰花茶', '🫖', 'drink', { rose_blue: 1, bluelotus: 1 }),
  roseroyal:R('金彩玫瑰特調', '🥂', 'drink', { rose_gold: 1, rose_rb: 1, rose_red: 1 }, 1),
  melonjuice: R('西瓜汁', '🥤', 'drink', { melon: 1, sugarcane: 1 }),
  // 高級料理：吃了狗狗在操場會發出金色光芒 30 分鐘
  tulsitea: R('紫蘇蓮藕茶', '🍵', 'drink', { tulsi: 1, lotus: 1, darjeeling: 1 }, 1),
  goldmilk: R('薑汁牛奶', '🥛', 'drink', { turmeric: 1, goatmilk: 1, sugarcane: 1 }, 1),
  kheer:    R('核桃麻糬', '🍡', 'food', { saffron: 1, pista: 1, rice: 1 }, 1),
  maharaja: R('加賀百萬石御膳', '🍱', 'food', { blackrice: 1, cashew: 1, turmeric: 1, alphonso: 1 }, 1),
  lotuscake:R('蓮藕玫瑰葛餅', '🍡', 'food', { lotus: 1, rose: 1, pista: 1 }, 1),
  aloo:     R('馬鈴薯燉肉', '🍲', 'food', { potato: 2, onion: 1, carrot: 1 }),
  cornsoup: R('玉米濃湯', '🥣', 'food', { corn: 2, carrot: 1 }),
  salad:    R('和風沙拉', '🥗', 'food', { tomato: 1, cucumber: 1, onion: 1 }),
  pumpkinc: R('南瓜咖哩', '🍛', 'food', { pumpkin: 1, eggplant: 1, chili: 1 }),
  // 牧場料理
  milkchai: R('羊奶綠茶拿鐵', '🍵', 'drink', { goatmilk: 1, tea: 2 }),
  goatlassi:R('羊奶梨子優格', '🥤', 'drink', { goatmilk: 2, mango: 1 }),
  eggcurry: R('玉子燒', '🍳', 'food', { egg: 3, cumin: 1 }),
  paneer:   R('番茄起司焗烤', '🧀', 'food', { goatmilk: 2, tomato: 1, potato: 1 }),
  beefcurry:R('溫泉蛋咖哩', '🍛', 'food', { egg: 1, onion: 1, chili: 1 }),
  steak:    R('親子丼', '🍚', 'food', { egg: 2, rice: 1 }),
  duckcurry:R('鴨蛋茶碗蒸', '🍮', 'food', { duckegg: 2, cumin: 1 }),
  camelice: R('羊奶柿子冰淇淋', '🍦', 'food', { goatmilk: 1, banana: 1 }),
  yuzutea:  R('水豚橘子蜂蜜茶', '🫖', 'drink', { yuzu: 2, tea: 1 }),
  yuzulassi:R('橘子羊奶優格', '🧋', 'drink', { yuzu: 1, goatmilk: 1, sugarcane: 1 }),
  fairytea: R('精靈花草茶', '🧚', 'drink', { tea: 2, yuzu: 1, melon: 1 }),
  fairycake:R('精靈蜂蜜鬆餅', '🥞', 'food', { egg: 2, banana: 1, goatmilk: 1 }),
  kulfi:    R('核桃冰淇淋', '🍨', 'food', { goatmilk: 2, saffron: 1, pista: 1 }, 1),
  // 包進大泡泡
  golgappa: R('章魚燒', '🐙', 'food', { wheat: 1, potato: 1, cumin: 1 }),
  jaljeera: R('黃瓜冰水', '🧊', 'drink', { cumin: 1, cucumber: 1 }),
  golisoda: R('梨子彈珠汽水', '🫧', 'drink', { mango: 1, cucumber: 1 }),
  bhatura:  R('炸麵包', '🍞', 'food', { wheat: 2, goatmilk: 1 }),
  // 身體變長
  jalebi:   R('長長麩菓子', '🥖', 'food', { wheat: 2, cardam2: 1 }),
  dosa:     R('超長玉子捲', '🍳', 'food', { rice: 2, potato: 1 }),
  sevai:    R('細長素麵', '🍜', 'food', { wheat: 1, goatmilk: 1, cardam2: 1 }),
  kathiroll:R('長長太卷壽司', '🍣', 'food', { wheat: 1, egg: 1, onion: 1 }),
  murukku:  R('長條米果', '🍘', 'food', { rice: 1, cumin: 1 }),
  // 戴上印度頭巾（拉賈斯坦料理）
  dalbaati: R('烤飯糰', '🍙', 'food', { wheat: 2, cumin: 1 }),
  ghevar:   R('最中餅', '🥮', 'food', { wheat: 2, goatmilk: 1, cardam2: 1 }),
  kachori:  R('洋蔥煎餃', '🥟', 'food', { wheat: 1, onion: 2 }),
  gatte:    R('麵疙瘩味噌湯', '🍲', 'food', { wheat: 1, cumin: 1, carrot: 1 }),
  rajchai:  R('羊奶焙茶', '🫖', 'drink', { tea: 2, goatmilk: 1 }),
  // 流動攤販才買得到的（不能合成）
  stsoda:  { name: '路邊彈珠汽水', e: '🫧', kind: 'drink', need: {}, lux: 0, v: 40, shop: 1 },
  stcane:  { name: '長長竹筒冰茶', e: '🎋', kind: 'drink', need: {}, lux: 0, v: 40, shop: 1 },
  stchai:  { name: '祭典大叔的焙茶', e: '🍵', kind: 'drink', need: {}, lux: 0, v: 40, shop: 1 },
  stkulfi: { name: '金箔霜淇淋', e: '🍦', kind: 'food', need: {}, lux: 1, v: 90, shop: 1 },
  stpaan:  { name: '辣味仙貝', e: '🍘', kind: 'food', need: {}, lux: 0, v: 40, shop: 1 },
};
const SHOP = {
  s_onion: { kind: 'seed', k: 'onion', n: 3, cost: 20 }, s_rice: { kind: 'seed', k: 'rice', n: 3, cost: 25 },
  s_tomato: { kind: 'seed', k: 'tomato', n: 3, cost: 20 }, s_cucumber: { kind: 'seed', k: 'cucumber', n: 3, cost: 20 }, s_eggplant: { kind: 'seed', k: 'eggplant', n: 3, cost: 25 },
  s_carrot: { kind: 'seed', k: 'carrot', n: 3, cost: 25 }, s_potato: { kind: 'seed', k: 'potato', n: 3, cost: 30 }, s_corn: { kind: 'seed', k: 'corn', n: 3, cost: 30 },
  s_pumpkin: { kind: 'seed', k: 'pumpkin', n: 3, cost: 45 }, s_melon: { kind: 'seed', k: 'melon', n: 3, cost: 55 },
  s_wheat: { kind: 'seed', k: 'wheat', n: 3, cost: 25 }, s_cotton: { kind: 'seed', k: 'cotton', n: 3, cost: 40 }, s_cumin: { kind: 'seed', k: 'cumin', n: 3, cost: 30 }, s_cardam2: { kind: 'seed', k: 'cardam2', n: 3, cost: 35 },
  s_assam: { kind: 'seed', k: 'assam', n: 3, cost: 35 }, s_darjtea: { kind: 'seed', k: 'darjtea', n: 3, cost: 40 }, s_coffee: { kind: 'seed', k: 'coffee', n: 3, cost: 40 },
  hoe1: { kind: 'tool', k: 'hoe', lv: 1, cost: 60, name: '木鋤頭', e: '🪵', desc: '翻土時間減少 40%' },
  hoe2: { kind: 'tool', k: 'hoe', lv: 2, cost: 150, name: '鐵鋤頭', e: '⛏️', desc: '翻土時間減少 70%' },
  hoe3: { kind: 'tool', k: 'hoe', lv: 3, cost: 400, name: '黃金鋤頭', e: '🏆', desc: '翻土瞬間完成' },
  can:  { kind: 'tool', k: 'can', lv: 1, cost: 120, name: '大澆水壺', e: '🚿', desc: '每次澆水算 2 次' },
  house:{ kind: 'tool', k: 'house', lv: 1, cost: 300, name: '溫室棚', e: '🏡', desc: '所有作物成長快 15%' },
  spr:  { kind: 'tool', k: 'spr', lv: 1, cost: 200, name: '夜間自動灑水器', e: '⛲', desc: '晚上 10 點到早上 8 點自動澆水，這段時間長大的部分不用澆' },
  worker: { kind: 'hire', k: 'worker', cost: 40, name: '農場短工', e: '🐕', desc: '早上 8 點到晚上 10 點可以聘請，3 隻狗狗會在你的田裡工作到當天晚上 10 點。這段時間田裡正在長的作物、還有新種下去的作物，都由短工幫你澆水（那一輪都不用自己澆），熟了就能收。' },
  fw_s: { kind: 'fw', k: 's', cost: 50, name: '小煙火', e: '🎇', desc: '一發煙火在花園上空炸開' },
  fw_m: { kind: 'fw', k: 'm', cost: 150, name: '彩色煙火', e: '🎆', desc: '三發連放，五顏六色' },
  fw_l: { kind: 'fw', k: 'l', cost: 500, name: '大煙火秀', e: '🎉', desc: '十幾發連續施放，最後炸出一顆大愛心' },
  fw_sk: { kind: 'fw', k: 'sk', cost: 80, name: '櫻花煙火', e: '🎆', desc: '炸開成一朵粉紅色的五瓣櫻花' },
  fw_paw: { kind: 'fw', k: 'paw', cost: 100, name: '狗掌印煙火', e: '🎆', desc: '天空炸出一個大大的狗掌印' },
  fw_star: { kind: 'fw', k: 'star', cost: 80, name: '星星煙火', e: '🎆', desc: '炸出一顆金色的五角星' },
  fw_smile: { kind: 'fw', k: 'smile', cost: 80, name: '笑臉煙火', e: '🎆', desc: '黃色的大笑臉在天上對你笑' },
  fw_saturn: { kind: 'fw', k: 'saturn', cost: 120, name: '土星煙火', e: '🎆', desc: '一顆星球加一圈斜斜的光環' },
  fw_kamuro: { kind: 'fw', k: 'kamuro', cost: 120, name: '金色冠菊', e: '🎆', desc: '金色的長尾巴慢慢垂下來，像金色的瀑布' },
  fw_senrin: { kind: 'fw', k: 'senrin', cost: 150, name: '千輪菊', e: '🎆', desc: '先炸開，再變成好多小花噼啪噼啪' },
  fw_cross: { kind: 'fw', k: 'cross', cost: 120, name: '分裂煙火', e: '🎆', desc: '炸開後每一顆再分成四顆' },
  fw_fes: { kind: 'fw', k: 'fes', cost: 800, name: '夏日花火大會', e: '🎆', desc: '二十多發輪流施放，最後狗掌印、櫻花和金色冠菊一起收尾' },
  mg_bed: { kind: 'mgift', k: 'bed', cost: 2400, name: '舒適睡墊', g: 'prop' },
  mg_tent: { kind: 'mgift', k: 'tent', cost: 2400, name: '小帳篷', g: 'prop' },
  mg_frisbee: { kind: 'mgift', k: 'frisbee', cost: 1800, name: '遊玩飛盤', g: 'prop' },
  mg_picnic: { kind: 'mgift', k: 'picnic', cost: 2400, name: '戶外野餐', g: 'prop' },
  mg_toy: { kind: 'mgift', k: 'toy', cost: 1800, name: '最愛玩具', g: 'prop' },
  mg_house: { kind: 'mgift', k: 'house', cost: 3000, name: '專屬小窩', g: 'prop' },
  mg_scarf: { kind: 'mgift', k: 'scarf', cost: 1000, name: '小花領巾', g: 'wear' },
  mg_bowtie: { kind: 'mgift', k: 'bowtie', cost: 1000, name: '帥氣領結', g: 'wear' },
  mg_pajama: { kind: 'mgift', k: 'pajama', cost: 1500, name: '睡衣與睡帽', g: 'wear' },
  mg_bee: { kind: 'mgift', k: 'bee', cost: 1500, name: '蜜蜂裝', g: 'wear', wool: 10 },
  mg_muffler: { kind: 'mgift', k: 'muffler', cost: 1000, name: '保暖圍巾', g: 'wear' },
  mg_party: { kind: 'mgift', k: 'party', cost: 1000, name: '派對小帽', g: 'wear' },
  mg_backpack: { kind: 'mgift', k: 'backpack', cost: 1200, name: '小背包', g: 'wear' },
  mg_pirate: { kind: 'mgift', k: 'pirate', cost: 1500, name: '小海盜', g: 'wear', wool: 10 },
  mg_berry: { kind: 'mgift', k: 'berry', cost: 1200, name: '草莓睡衣', g: 'wear' },
  mg_painter: { kind: 'mgift', k: 'painter', cost: 1200, name: '小小畫家', g: 'wear' },
  mg_knight: { kind: 'mgift', k: 'knight', cost: 1500, name: '小騎士', g: 'wear' },
  mg_sailor: { kind: 'mgift', k: 'sailor', cost: 1200, name: '水手服', g: 'wear', wool: 8 },
  mg_santa: { kind: 'mgift', k: 'santa', cost: 1500, name: '聖誕老人裝', g: 'wear' },
  mg_detective: { kind: 'mgift', k: 'detective', cost: 1200, name: '小偵探', g: 'wear', wool: 8 },
  mg_yellowrain: { kind: 'mgift', k: 'yellowrain', cost: 1200, name: '雨天小雨衣', g: 'wear' },
  mg_dino: { kind: 'mgift', k: 'dino', cost: 1500, name: '恐龍連身衣', g: 'wear', wool: 12 },
  mg_sweater: { kind: 'mgift', k: 'sweater', cost: 1200, name: '保暖毛衣', g: 'wear', wool: 15 },
  mg_wizard: { kind: 'mgift', k: 'wizard', cost: 1500, name: '小小魔法師', g: 'wear', wool: 12 },
  mg_chef: { kind: 'mgift', k: 'chef', cost: 1200, name: '小廚師', g: 'wear' },
  mg_beach: { kind: 'mgift', k: 'beach', cost: 1200, name: '夏日海灘', g: 'wear' },
  mg_tinyexp: { kind: 'mgift', k: 'tinyexp', cost: 1200, name: '小小探險家', g: 'wear', wool: 8 },
  mg_astro: { kind: 'mgift', k: 'astro', cost: 1500, name: '小太空人', g: 'wear' },
  mg_yukata: { kind: 'mgift', k: 'yukata', cost: 1200, name: '祭典浴衣', g: 'wear' },
  mg_ccoveralls: { kind: 'mgift', k: 'ccoveralls', cost: 1300, name: '棉花糖吊帶褲', g: 'wear', cotton: 8 },
  mg_cctutu: { kind: 'mgift', k: 'cctutu', cost: 1500, name: '棉花糖澎澎裙', g: 'wear', cotton: 10 },
  mg_cctwo: { kind: 'mgift', k: 'cctwo', cost: 1300, name: '雙色棉花糖', g: 'wear', cotton: 8 },
  mg_cchoodie: { kind: 'mgift', k: 'cchoodie', cost: 1500, name: '棉花糖外套', g: 'wear', cotton: 10 },
  mg_ccberry: { kind: 'mgift', k: 'ccberry', cost: 1500, name: '草莓棉花糖', g: 'wear', cotton: 10 },
  mg_cccape: { kind: 'mgift', k: 'cccape', cost: 1500, name: '棉花糖斗篷', g: 'wear', cotton: 10 },
  mg_ccrainbow: { kind: 'mgift', k: 'ccrainbow', cost: 1800, name: '彩虹棉花糖', g: 'wear', cotton: 12 },
  mg_cccandy: { kind: 'mgift', k: 'cccandy', cost: 1800, name: '棉花糖與糖果', g: 'wear', cotton: 12 },
  mg_fsun: { kind: 'mgift', k: 'fsun', cost: 1500, name: '遮陽防曬裝', g: 'farm' },
  mg_fapron: { kind: 'mgift', k: 'fapron', cost: 1500, name: '園藝圍裙', g: 'farm' },
  mg_fwork: { kind: 'mgift', k: 'fwork', cost: 1500, name: '帥氣工裝套裝', g: 'farm' },
  mg_fharvest: { kind: 'mgift', k: 'fharvest', cost: 1800, name: '收穫慶典裝', g: 'farm' },
  a_chick: { kind: 'animal', k: 'chick', cost: 60, name: '小雞', e: '🐣', desc: '1 小時長大・每 2 小時下 1 顆雞蛋' },
  a_duck:  { kind: 'animal', k: 'duck', cost: 90, name: '小鴨', e: '🦆', desc: '2 小時長大・每 3 小時下 1 顆鴨蛋' },
  a_goat:  { kind: 'animal', k: 'goat', cost: 180, name: '小山羊', e: '🐐', desc: '3 小時長大・每 4 小時擠 1 瓶羊奶' },
  a_sheep: { kind: 'animal', k: 'sheep', cost: 200, name: '小綿羊', e: '🐑', desc: '3 小時長大・每 4 小時剪 1 團羊毛' },
  compost: { kind: 'fert', k: 'compost', cost: 15, name: '有機堆肥', e: '🟤', desc: '剩下的成長時間減少 25%', pct: 0.25 },
  spice:   { kind: 'fert', k: 'spice', cost: 40, name: '米糠肥料', e: '🌾', desc: '剩下的成長時間減少 50%', pct: 0.5 },
  peafert: { kind: 'fert', k: 'peafert', cost: 120, name: '綠雉神肥', e: '🪶', desc: '立刻成熟，並補滿澆水', pct: 1 },
};
Object.values(SHOP).forEach(s => { if (s.kind === 'mgift') s.cost += 150; }); // 瑪妮的裝備每樣再加 150
// 裝扮：田地風景、田地擺設、牧場外圍植物、圍籬、屋舍（0 是免費，其他要用金幣買，價格會跟商店一起打折）
const DECO = { fbg: { day: 0, meadow: 300, dusk: 0, sakura: 400, beach: 500, night: 600, desert: 700 }, fobj: { classic: 0, windmill: 0, india: 500, mushroom: 600 },
  rtree: { forest: 0, pine: 0, cypress: 300, sakura: 500, rose: 600, maple: 500, ginkgo: 500 }, rfence: { wood: 0, white: 0, bamboo: 250, pink: 300, stone: 400, picket: 350, kenninji: 400 }, rpath: { stone: 0, dirt: 0 }, rstone: { gray: 0, cream: 0, sand: 150, slate: 200, moss: 250, brick: 250, blush: 300, snow: 300 }, rlay: { classic: 0, grid: 0, meadow: 400, isle: 500, shade: 450, lake: 500, lotus: 550, band: 500, path: 300, orchard: 450, open: 400, creek: 450, oasis: 500, grove: 450, windy: 500 }, fdog: { black: 0, schnau: 300, corgi: 400, shiba: 500, gsd: 650, golden: 950, border: 1100 }, fdog2: { none: 0, black: 200, schnau: 300, corgi: 400, shiba: 500, gsd: 650, golden: 950, border: 1100 }, rhouse: { red: 0, blue: 0, mint: 500, choco: 600, palace: 800, machiya: 600, kura: 600, nagaya: 650, minka: 700, gassho: 900 } };
Object.entries(DECO).forEach(([cat, o]) => Object.entries(o).forEach(([k, c]) => { if (c) SHOP['d_' + cat + '_' + k] = { kind: 'deco', cat, k, cost: c }; }));
Object.values(SHOP).forEach(s => { s.cost = Math.max(1, Math.round(Math.round(s.cost * 3 / 4) * 2 / 3)); }); // 金幣價格：先打 75 折，再 × 2/3
const PEE_GAP = 30 * 60e3, POOP_GAP = 2 * 3600e3, POOP_PCT = 0.15, PEE_PCT = 0.08;
const EXCH_RATE = 2; // 幾點積分換 1 金幣
// 花園玫瑰：在花圃大便 → 40 分鐘後長出一枝玫瑰（大便消失）→ 開 24 小時，誰先摘到就是誰的
const ROSE_GROW = 40 * 60e3, ROSE_LIFE = 24 * 3600e3, ROSE_N = 1, ROSE_MAX = 14, ROSE_BEDS = [[18, 94, 90, 138], [112, 94, 184, 138]];
const inBed = (x, y) => ROSE_BEDS.some(([x0, y0, x1, y1]) => x >= x0 + 2 && x <= x1 - 2 && y >= y0 + 2 && y <= y1 + 1);
const gardenList = async (db, now) => ((await db.prepare('SELECT id, x, y, kind, pc, ts, who, picks FROM garden WHERE ts > ? ORDER BY id').bind(now - ROSE_GROW - ROSE_LIFE).all()).results || []).map(r => ({ ...r, picks: (() => { try { return JSON.parse(r.picks || '[]'); } catch (e) { return []; } })() })).filter(r => r.picks.length < ROSE_N);
const WHEEL_MS = 3 * 60e3, TILL_MS = 15 * 60e3, WATER_GAP = 15 * 60e3, WATER_TIP = 5, PTS_DIV = 50, PTS_MAX = 400;
const needWater = c => Math.max(1, Math.ceil(c.h / 2));
const plotEnd = p => p.e || (p.t + CROPS[p.c].h * 3600e3);
// 晚上 10 點～早上 8 點是睡覺時間：這段時間長大的部分不用澆水（依種的人手機時區，沒有就用台灣時間）
const dayHours = (t, e, tz) => { let n = 0; const off = (tz ?? 480) * 60e3; for (let x = t; x < e; x += 15 * 60e3) { const h = new Date(x + off).getUTCHours(); if (h >= 8 && h < 22) n++; } return n / 4; };
// 有夜間自動灑水器（或在灑水器上線前就種下的）才扣掉晚上 10 點～早上 8 點
const NIGHT_OLD = 1796177758362;
const sprNight = p => { if (!p.spr) return false; const h = new Date(p.t + (p.tz ?? 480) * 60e3).getUTCHours(); return h < 8 || h >= 22; }; // 有夜間灑水器、晚上種的：種下去那一次也由灑水器澆
// 水井：拉水成功後 3 小時內，田裡的作物自動澆水（每 15 分鐘算一次）
// 牧場的三溫暖：一次最多 4 隻動物進去泡 20 分鐘；泡好了那種動物心情全滿，而且 4 小時內心情不會掉（滿足）
const SAUNA_CAP = 4, SAUNA_MS = 20 * 60e3, SAUNA_SPA = 4 * 3600e3;
function saunaFinish(inv, now) { const S = inv.sauna; if (!S || now < S.until) return false; inv.mood = inv.mood || {}; const RR = inv.ranch || {}; Object.keys(S.an).forEach(k => { inv.mood[k] = { v: 100, t: S.until, spa: S.until + SAUNA_SPA }; const a = RR[k]; if (a && a.n > 0 && !a.f) { a.f = S.until; a.fn = a.n; a.left = a.n; a.by = []; } }); /* 泡好澡：心情全滿，肚子餓的也吃飽了 */ inv.saunaDone = { an: S.an, t: S.until }; inv.sauna = null; return true; }
function wellWater(plots, at, until, now) { let ch = false; const t1 = Math.min(now, until); plots.forEach(p => { if (!p || !p.c || p.w === undefined) return; if (now >= plotEnd(p) && plotEnd(p) <= at) return;
  const need = plotNeed(p); if (p.w >= need) return; const from = Math.max(p.lw || 0, at, p.t || 0); if (from >= t1) return; if (p.lw && t1 - p.lw < WATER_GAP && p.lw >= at) return;
  const k = Math.max(1, Math.floor((t1 - from) / WATER_GAP)); p.w = Math.min(need, p.w + k); p.lw = t1; ch = true; }); return ch; }
const plotNeed = p => (p.w1 && p.w !== undefined && !p.hw && !sprNight(p) ? 1 : 0) + plotNeed0(p); // 每種作物多澆一次
const plotNeed0 = p => p.w === undefined ? 1 : p.hw ? 0 : (p.spr || p.t < NIGHT_OLD) ? Math.min(Math.max(1, Math.ceil((p.n || 1) / 2)), Math.ceil(dayHours(p.t, plotEnd(p), p.tz) / 4)) : Math.max(1, Math.ceil((p.n || 1) / 2)); // 澆水次數減半：每 4 小時澆 1 次
const plotDead = (p, now) => p && p.c && now >= plotEnd(p) && p.w !== undefined && p.w < plotNeed(p);
const DROP_GAP = 6 * 60e3, DROP_DAY = 20, DROP_TTL = 10 * 60e3, GIFT_KEEP = 30;
const SAYS = 6, SAY_MAX = 12, SAY_KEEP = 2 * 3600e3, SAY_N = 30;
const GAMES = { tetris: 2000000, sokoban: 1, spot: 1, masala: 1, tower: 2000000, bubble: 2000000, merge: 2000000, stairs: 2000000, brick: 2000000, firering: 2000000, street: 2000000, swim: 2000000, peaks: 2000000, msweep: 100000, sudoku: 100000 };
const SPOT_N = 50;
const SOKO_OPT = [11,  7,  7,  12,  14,  14,  15,  16,  18,  20,  22,  24,  26,  27,  31,  33,  30,  31,  34,  36,  42,  44,  36,  37,  38,  39,  40,  40,  42,  50,  48,  49,  49,  51,  52,  53,  55,  55,  57,  58,  58,  60,  60,  61,  63,  65,  66,  70,  70,  73,  74,  76,  77,  79,  81,  82,  86,  89,  90,  130];
const sokoPts = (opt, mv, lv = 1) => Math.round((100 + Math.max(0, 400 - (mv - opt) * 10)) * (1 + (lv - 1) * 0.12)); // 越後面的關卡分數越高
const PLOTS = 8, STEAL_MAX = 0.4, CHAT_KEEP = 400, LOG_KEEP = 300;

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const bad = (msg, s = 400) => json({ error: msg }, s);
let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS members (slot TEXT PRIMARY KEY, token TEXT, nick TEXT, dog TEXT, coins INTEGER DEFAULT 0, plots TEXT, claimed INTEGER, seen INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS chat (id INTEGER PRIMARY KEY AUTOINCREMENT, slot TEXT, text TEXT, ts INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS scores (game TEXT, slot TEXT, best INTEGER, lines INTEGER, plays INTEGER DEFAULT 0, ts INTEGER, PRIMARY KEY (game, slot))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS log (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, text TEXT, who TEXT, whom TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS mgifts (id TEXT PRIMARY KEY, slot TEXT, ts INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS raid (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, thief TEXT, owner TEXT, item TEXT, n INTEGER, seen INTEGER, st INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS ev (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER, k TEXT, who TEXT, n INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS garden (id INTEGER PRIMARY KEY AUTOINCREMENT, x INTEGER, y INTEGER, kind TEXT, pc TEXT, ts INTEGER, who TEXT, picks TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)`),
  ]);
  try { await db.prepare('ALTER TABLE members ADD COLUMN pos TEXT').run(); } catch (e) { }
  try { await db.prepare('ALTER TABLE members ADD COLUMN say TEXT').run(); } catch (e) { }
  try { await db.prepare('ALTER TABLE members ADD COLUMN inv TEXT').run(); } catch (e) { }
  // 一次性還原：12/2 測試時買給瑪妮的飛盤（當時 600 點），刪掉並退回積分
  try { const W0 = 1796186340000, W1 = 1796187420000;
    const g = await db.prepare("SELECT slot FROM mgifts WHERE id = 'frisbee' AND ts >= ? AND ts <= ?").bind(W0, W1).first();
    if (g) { const d = await db.prepare("DELETE FROM mgifts WHERE id = 'frisbee' AND ts >= ? AND ts <= ?").bind(W0, W1).run();
      if (d.meta && d.meta.changes) { const m = await db.prepare('SELECT inv FROM members WHERE slot = ?').bind(g.slot).first(); const inv = parseInv(m && m.inv); inv.pts += 600;
        await db.batch([db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), g.slot), db.prepare("DELETE FROM log WHERE text = 'mgift:frisbee' AND ts >= ? AND ts <= ?").bind(W0, W1)]); } } } catch (e) { }
  // 一次性：刪掉 12/2 13:13–13:22 毓茵測試送出的表情貼圖
  try { await db.prepare("DELETE FROM chat WHERE slot = 'yy' AND text LIKE '[stk:%' AND ts >= ? AND ts <= ?").bind(1796188380000, 1796188920000).run(); } catch (e) { }
  // 一次性：下架的瑪妮衣服如果有人送過，退回積分
  try { const RM = { xmas: [500, 1500], raincoat: [500, 1500], minibee: [1200, 1200], gent: [1200, 1200], explorer: [500, 1500], strawhat: [400, 1200], shades: [400, 1200] }, NEWP = 1796187551000;
    const rows = ((await db.prepare(`SELECT id, slot, ts FROM mgifts WHERE id IN (${Object.keys(RM).map(() => '?').join(',')})`).bind(...Object.keys(RM)).all()).results) || [];
    for (const g of rows) { const d = await db.prepare('DELETE FROM mgifts WHERE id = ?').bind(g.id).run(); if (!d.meta || !d.meta.changes) continue;
      const m = await db.prepare('SELECT inv FROM members WHERE slot = ?').bind(g.slot).first(); const inv = parseInv(m && m.inv); inv.pts += RM[g.id][g.ts < NEWP ? 0 : 1];
      await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), g.slot).run(); } } catch (e) { }
  // 排行榜統計：第一次用的時候，先從動態紀錄補算（只會做一次）
  try { const rows = ((await db.prepare('SELECT slot, inv FROM members').all()).results) || [];
    for (const m of rows) { const inv = parseInv(m.inv); if (inv.statV) continue; const L = ((await db.prepare('SELECT text, who, whom FROM log WHERE who = ? OR whom = ?').bind(m.slot, m.slot).all()).results) || [];
      const st = { steal: 0, stolen: 0, help: 0, potty: 0 }; L.forEach(l => { const k = l.text.split(':')[0]; if ((k === 'steal' || k === 'msteal') && l.who === m.slot) st.steal++; if ((k === 'steal' || k === 'msteal') && l.whom === m.slot) st.stolen++; if (k === 'rhelp' && l.who === m.slot) st.help++; if (['pee', 'poop', 'dung'].includes(k) && l.who === m.slot && l.whom && l.whom !== m.slot) st.potty++; });
      inv.stat = st; inv.statV = 1; await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), m.slot).run(); } } catch (e) { }
  // （舊的牧場一次性轉換已移除：它沒記住『做過了』，每次伺服器重開都會再扣掉 2 隻雞＋1 隻水豚）
  ready = true;
}
const emptyPlots = () => Array.from({ length: PLOTS }, () => null);
const parsePlots = s => { try { const a = JSON.parse(s || 'null'); return Array.isArray(a) && a.length && a.length <= PLOTS ? a.concat(Array(PLOTS - a.length).fill(null)) : emptyPlots(); } catch (e) { return emptyPlots(); } }; // 原本 6 塊田的人，多出來的 2 塊是空地
const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);

async function me(db, req) {
  const slot = req.headers.get('x-slot'), token = req.headers.get('x-token');
  if (!slot || !token || !SLOTS[slot]) return null;
  const r = await db.prepare('SELECT * FROM members WHERE slot = ?').bind(slot).first();
  return r && r.token === token ? r : null;
}
const parsePos = s => { try { const a = JSON.parse(s || 'null'); return Array.isArray(a) && a.length >= 3 && a.length <= 7 ? a : null; } catch (e) { return null; } };
const parsePos2 = s => { try { const a = JSON.parse(s || 'null'); return Array.isArray(a) && a.length === 2 ? a : null; } catch (e) { return null; } };
const parseSay = (s, now) => { try { let a = JSON.parse(s || 'null'); if (!Array.isArray(a)) return []; if (a.length === 2 && !Array.isArray(a[0])) a = [a]; return a.filter(x => Array.isArray(x) && x.length === 2 && now - x[1] < SAY_KEEP).slice(-SAY_N); } catch (e) { return []; } };
const parseInv = s => { let o = {}; try { o = JSON.parse(s || '{}') || {}; } catch (e) { } o.seeds = o.seeds || {}; o.items = o.items || {}; Object.keys(o.seeds).forEach(k => { if (CROPS[k] && CROPS[k].tree) { if (o.seeds[k] > 0) o.items[k] = (o.items[k] || 0) + o.seeds[k]; delete o.seeds[k]; } }); /* 果樹作物不能再種在田地：舊的種子換成同樣數量的果實 */ return { trees: Array.isArray(o.trees) ? o.trees.slice(0, 4) : [], seeds: o.seeds || {}, items: o.items || {}, dishes: o.dishes || {}, gifts: Array.isArray(o.gifts) ? o.gifts : [], drop: o.drop || null, lastDrop: o.lastDrop || 0, day: o.day || ['', 0], pts: o.pts || 0, tools: o.tools || {}, fert: o.fert || {}, lastPee: o.lastPee || 0, lastPoop: o.lastPoop || 0, lastLawn: o.lastLawn || 0, well: Array.isArray(o.well) ? o.well : null, lastRoll: o.lastRoll || 0, sauna: o.sauna && o.sauna.an ? o.sauna : null, noSteal: o.noSteal || 0, saunaDone: o.saunaDone || null, soko: o.soko || {}, spot: o.spot || {}, masala: o.masala || {}, sdlv: o.sdlv || {}, mslv: o.mslv || {}, pens: o.pens || {}, fish: o.fish || { t: 0, day: ['', 0] }, tk: Array.isArray(o.tk) ? o.tk : [], fun: o.fun && typeof o.fun === 'object' ? o.fun : {}, giveD: o.giveD || ['', 0], lamp: o.lamp || null, lamps: Array.isArray(o.lamps) ? o.lamps : [], gday: o.gday || ['', 0], buff: o.buff || {}, pdex: o.pdex || {}, fw: o.fw || {}, ranch: o.ranch || RANCH0(), ranchV: 2, stat: o.stat || {}, statV: o.statV || 0, wild: o.wild || null, wildW: o.wildW || 0, wildLast: o.wildLast || null, hire: o.hire || 0, tv: Array.isArray(o.tv) ? o.tv : [], wear: { own: (o.wear && Array.isArray(o.wear.own)) ? o.wear.own : [], tb: o.wear && Number.isFinite(o.wear.tb) ? o.wear.tb : -1 }, mood: o.mood || {}, pet: o.pet || {}, deco: { own: (o.deco && o.deco.own) || {}, sel: (o.deco && o.deco.sel) || {} }, seen: seenOf(o), dino: dinoNorm(o.dino), brep: o.brep || null, bot: o.bot || null, bh: o.bh || null, bhCoin: o.bhCoin || 0, sy: o.sy || null, fp: o.fp || null, rs: o.rs || null, rl: Array.isArray(o.rl) ? o.rl : [] }; };
// 圖鑑：拿過的作物、種子、料理都記下來（只會增加）
function seenOf(o) { const s = Object.assign({}, o.seen || {}); [o.seeds, o.items].forEach(m => Object.keys(m || {}).forEach(k => { if (m[k] > 0 && CROPS[k]) s[k] = 1; }));
  Object.keys(o.dishes || {}).forEach(k => { if (o.dishes[k] > 0 && RECIPES[k]) s['d:' + k] = 1; }); (Array.isArray(o.gifts) ? o.gifts : []).forEach(g => { if (g && RECIPES[g.d]) s['d:' + g.d] = 1; }); return s; }
const add = (o, k, n) => { o[k] = (o[k] || 0) + n; if (o[k] <= 0) delete o[k]; };
const twDay = now => new Date(now + 8 * 3600e3).toISOString().slice(0, 10);
// ===== 2027/1/2 圓窩更有趣：旅行紀念品、奉納箱、行腳商人、狐狸燈籠隊、和室留言 =====
const FUN_TRK = ['r_tr_shachi', 'r_tr_sarubobo', 'r_tr_dam', 'f_tr_kotoji', 'r_tr_kutani']; // 4/21～4/25 每天一件
const funTripDay = now => { const d = new Date(now + 8 * 3600e3); return Math.round((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(2027, 3, 21)) / 864e5); }; // 4/21 是 0（台灣日期）
const funHr = n => (Math.imul(n | 0, 2654435761) >>> 0), funH = n => funHr(n) % 100;
const funSeason = now => { const d = new Date(now + 8 * 3600e3), m = d.getUTCMonth() + 1, dd = d.getUTCDate(); return m === 12 || m <= 2 ? 'snow' : (m === 3 && dd >= 25) || m === 4 ? 'sakura' : ''; };
// 行腳商人：手機當地時間 8～22 點，每個整點有兩成機會來一小時；帶三包稀有種子
const FUN_MER_P = { 1: 60, 2: 160, 3: 420 };
const funMerAt = (now, tz) => { const hi = Math.floor((now + tz * 60e3) / 3600e3), h = ((hi % 24) + 24) % 24; return h >= 8 && h < 22 && funH(hi * 7 + 3) < 22 ? hi : null; };
const funMerStock = hi => { const pool = r => Object.keys(CROPS).filter(k => CROPS[k].r === r && !CROPS[k].g && !CROPS[k].tree && !CROPS[k].an && !CROPS[k].fish), a = pool(1), b = pool(2), c = pool(3);
  const k1 = a[funHr(hi * 3 + 1) % a.length], k2 = b[funHr(hi * 5 + 2) % b.length]; let k3 = funH(hi * 9 + 4) < 35 ? c[funHr(hi * 11 + 6) % c.length] : b[funHr(hi * 13 + 7) % b.length]; if (k3 === k2) k3 = b[(b.indexOf(k2) + 1) % b.length]; return [k1, k2, k3]; };
// 狐狸燈籠隊：晚上 19～5 點，每半小時有三成機會經過廣場一次（100 秒）
const FUN_FOX_MS = 100e3;
const funFoxAt = (now, tz) => { const lt = now + tz * 60e3, fi = Math.floor(lt / 1800e3), h = ((Math.floor(lt / 3600e3) % 24) + 24) % 24; if (!(h >= 19 || h < 5) || funH(fi * 11 + 5) >= 30) return null; const st = fi * 1800e3 + (funHr(fi * 13) % 20) * 60e3 - tz * 60e3; return now >= st && now < st + FUN_FOX_MS + 20e3 ? { fi, st } : null; };
const FUN_HONO_GOAL = 3000, FUN_NOTE_MAX = 40;
async function funKv(db, k, def) { const r = await db.prepare('SELECT v FROM kv WHERE k = ?').bind(k).first(); try { return r ? JSON.parse(r.v) : def; } catch (e) { return def; } }
const funKvPut = (db, k, v) => db.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)').bind(k, JSON.stringify(v)).run();
const funHonoView = H => ({ r: H.r || 1, pts: H.pts || 0, goal: FUN_HONO_GOAL, by: H.by || {}, last: (H.last || []).slice(-8), show: H.show || null, done: H.done || 0 });
async function funView(db, u, now) { const H = await funKv(db, 'hono', {}); if (!u) return { hono: funHonoView(H), season: funSeason(now) };
  const v = parseInv(u.inv), F = v.fun || {}, notes = await funKv(db, 'note_' + u.slot, []);
  const KJ = await funKv(db, 'kuji', {}), QZ = await funKv(db, 'quiz', {}); return { qc: F.qc || null, qz: F.qz || null, qs: F.qs || null, qh: F.qh || [], quizBy: funQuizBy(QZ, now), hono: funHonoView(H), season: funSeason(now), kj: F.kj || null, kujiBy: KJ.d === twDay(now) ? KJ.by || [] : [], tr: F.tr || [], trDue: FUN_TRK.filter((k, i) => funTripDay(now) >= i && !(F.tr || []).includes(k)), notes: notes.slice(-FUN_NOTE_MAX), ns: F.ns || 0, mb: F.mb || null, fx: F.fx || 0 }; }

const funQuizBy = (Q, now) => { const o = {}, yd = twDay(now - 864e5), td = twDay(now); for (const [k, v] of Object.entries(Q.by || {})) o[k] = { n: v.n || 0, s: v.d === td || v.d === yd ? v.s || 0 : 0 }; return o; };

// 背包送人：一天最多送 5 次、一次最多 2 個（送瑪妮不算）
const GIVE_DAY = 5, GIVE_N = 2, giveLeft = (inv, now) => GIVE_DAY - (inv.giveD[0] === twDay(now) ? inv.giveD[1] : 0), giveUse = (inv, now) => { const d = twDay(now); inv.giveD = [d, (inv.giveD[0] === d ? inv.giveD[1] : 0) + 1]; };
// 小遊戲偶爾撿到特別種子：每場 3%，每人每天最多 2 顆
// 第三區的果樹：長得慢（grow 小時長大），長大後每 every 小時結一顆，最多掛 cap 顆；搖樹收成
const TREES = { banana: { cost: 400, grow: 24, every: 2, cap: 6 }, mango: { cost: 600, grow: 36, every: 3, cap: 6 }, litchi: { cost: 700, grow: 40, every: 3, cap: 6 }, pomegran: { cost: 700, grow: 40, every: 3, cap: 6 }, coconut: { cost: 800, grow: 48, every: 4, cap: 5 } }, TREE_SPOTS = 4;
const treeN = (t, now) => { const D = t && TREES[t.k]; if (!D) return 0; const gr = D.grow * 3600e3; if (now - t.t < gr) return 0; return Math.min(D.cap, Math.floor((now - Math.max(t.t + gr, t.s || 0)) / (D.every * 3600e3))); };
// 流動攤販：白天、傍晚（當地 7～19 點）才會來，每 2 小時換一批；兩攤同時出現，兩天最多一次
const STALLS = ['fw', 'food'] /* 頭巾布莊先不開（屋子留著） */;
const stGem = (slot, si, o) => { if (strHash(slot + 'gem' + si) % 100 >= 30) return o; if (o.length >= 3) o.splice(strHash(slot + 'gb' + si) % 3, 1); return o.concat(['gem']); }; // 流動珠寶攤跟其他攤販一起隨機出現
function stallsOpen(slot, now, tz) { const lt = now + tz * 60e3, h = new Date(lt).getUTCHours(); if (h < 7 || h >= 19) return []; const si = Math.floor(lt / 7200e3), blk = Math.floor(si / 24), full = blk * 24 + (strHash(slot + 'f' + blk) % 2) * 12 + 4 + strHash(slot + 'g' + blk) % 5;
  if (si === full) return stGem(slot, si, STALLS.slice()); let o = STALLS.filter(k => strHash(slot + k + si) % 100 < 42); if (o.length === STALLS.length) o.splice(strHash(slot + 'x' + si) % STALLS.length, 1); return stGem(slot, si, o); }
const STALL_ITEMS = { fw: { fw_s: { cost: 40, fw: 's' }, fw_m: { cost: 120, fw: 'm' }, fw_l: { cost: 400, fw: 'l' }, fw_sk: { cost: 65, fw: 'sk' }, fw_paw: { cost: 80, fw: 'paw' }, fw_star: { cost: 65, fw: 'star' }, fw_smile: { cost: 65, fw: 'smile' }, fw_saturn: { cost: 95, fw: 'saturn' }, fw_kamuro: { cost: 95, fw: 'kamuro' }, fw_senrin: { cost: 120, fw: 'senrin' }, fw_cross: { cost: 95, fw: 'cross' }, fw_fes: { cost: 640, fw: 'fes' } },
  food: { stsoda: { cost: 60, dish: 'stsoda' }, stcane: { cost: 60, dish: 'stcane' }, stchai: { cost: 60, dish: 'stchai' }, stpaan: { cost: 60, dish: 'stpaan' }, stkulfi: { cost: 150, dish: 'stkulfi' } },
  cloth: { tb0: { cost: 200, tb: 0 }, tb1: { cost: 200, tb: 1 }, tb2: { cost: 200, tb: 2 }, tb3: { cost: 200, tb: 3 }, tb4: { cost: 200, tb: 4 } } };
const GSEED_P = 0.06, GSEED_DAY = 4, GSEED_MIN = 100;
function gameSeed(inv, now) { const day = twDay(now); if (inv.gday[0] !== day) inv.gday = [day, 0]; if (inv.gday[1] >= GSEED_DAY || Math.random() >= GSEED_P) return null;
  const k = pickSeed(); inv.gday[1]++; add(inv.seeds, k, 1); return k; }
const pickSeed = () => { const r = Math.random(), tier = r < 0.08 ? 3 : r < 0.38 ? 2 : 1, ks = Object.keys(CROPS).filter(k => CROPS[k].r === tier && !CROPS[k].g && !CROPS[k].tree); return ks[Math.floor(Math.random() * ks.length)]; };
// 吃料理的效果：大便變色、走路變快、頭上冒火、變圓滾滾、小遊戲多一條命
const DISH_FX = { fast: ['chai', 'marichai', 'jasdarj', 'kesar', 'rosefizz', 'cardcoffee', 'clovetea'], fire: ['curry', 'cashewc', 'aloo', 'pumpkinc', 'biryani', 'jackcurry', 'stpaan'], round: ['pancake', 'gulab', 'datesweet', 'goldice', 'peacockc', 'moontea', 'vanillaice'], life: ['cane'],
  wing: ['fairytea', 'fairycake', 'angelsam', 'fairylassi', 'fairyhib', 'fairylit', 'angelladoo', 'fairyrice'],
  carpet: ['butternaan', 'garlicnaan', 'cheesenaan', 'kulcha', 'peshwari'], hot: ['hellcurry'], long: ['masalachai', 'jalebi', 'dosa', 'sevai', 'kathiroll', 'murukku', 'stcane'], party: ['partyball'], bubble: ['puri', 'nimbusoda', 'filtercof', 'golgappa', 'jaljeera', 'golisoda', 'bhatura', 'stsoda'],
  turban: ['dalbaati', 'ghevar', 'kachori', 'gatte', 'rajchai', 'stchai'],
  paw: ['jeeraaloo', 'jeerarice', 'cardkheer', 'assamtea', 'darjclear', 'pomlassi', 'bluetea'] };
const CARPET_PAT = { butternaan: 0, garlicnaan: 1, cheesenaan: 2, kulcha: 3, peshwari: 4 };
const GLOW_MS = 30 * 60e3;
const FX_MS = { fast: 10 * 60e3, fire: 10 * 60e3, round: 30 * 60e3, wing: 30 * 60e3, carpet: 10 * 60e3, hot: 5 * 60e3, long: 10 * 60e3, bubble: 5 * 60e3, paw: 15 * 60e3, turban: 20 * 60e3 }, GOLD_MS = 60 * 60e3, RB_MS = 3 * 3600e3, LAWN_GOLD_COIN = 5;
const pubFx = s => { let b = {}; try { b = (JSON.parse(s || '{}') || {}).buff || {}; } catch (e) { } const now = Date.now(), o = {}; ['fast', 'fire', 'round', 'glow', 'wing', 'carpet', 'hot', 'long', 'bubble', 'paw', 'turban', 'mini', 'giant', 'lant', 'petal', 'fly', 'heart', 'note', 'chick', 'spark'].forEach(k => { if (b[k] > now) o[k] = b[k]; }); if (o.carpet) o.cpat = b.cpat || 0; return o; };
function poopColor(inv, now) { const b = inv.buff; if (b.rb > now) { delete b.rb; return 'rb'; } if (b.gold > now) return 'gold'; return ''; }
const poopPct = pc => pc === 'rb' ? 0.4 : pc === 'gold' ? 0.25 : POOP_PCT;
const pdexAdd = (inv, pc) => { inv.pdex[pc || 'n'] = (inv.pdex[pc || 'n'] || 0) + 1; };
// 別人看得到的礦坑狀態：有哪些恐龍、心情、今天上不上班、是不是要離職；薪水不公開
const dinoPub = s => { let o = {}; try { o = JSON.parse(s || '{}') || {}; } catch (e) { } const D = dinoNorm(o.dino), st = {}; DINO_K.forEach(k => { const x = D.staff[k]; if (x) st[k] = { m: Math.round(x.mood || 60), r: x.rest ? 1 : 0, h: x.hol ? 1 : 0, q: x.quit ? 1 : 0, f: x.fn || 0, s: x.stop ? 1 : 0, l: (x.pl || []).includes(twDay(Date.now())) ? 1 : 0 }; }); return { staff: st, owe: D.owe > 0 ? 1 : 0, union: D.union ? D.union.st : '', fos: DINO_K.reduce((n, k) => n + (D.fos[k] || 0), 0) }; };
const ranchPub = s => { let o = {}; try { o = JSON.parse(s || '{}') || {}; } catch (e) { } return ranchHide(ranchNorm(o.ranch || RANCH0(), Date.now())); };
const decoPub = s => { try { return ((JSON.parse(s || '{}') || {}).deco || {}).sel || {}; } catch (e) { return {}; } };
const statPub = s => { try { const o = JSON.parse(s || '{}') || {}; return { trees: Array.isArray(o.trees) ? o.trees.slice(0, 4) : [], wearTb: o.wear && Number.isFinite(o.wear.tb) ? o.wear.tb : -1, hire: o.hire > Date.now() ? o.hire : 0, stat: o.stat || {}, wild: o.wild && o.wild.until > Date.now() ? o.wild : null, pens: o.pens || {}, sauna: o.sauna && o.sauna.an ? { an: o.sauna.an, at: o.sauna.at, until: o.sauna.until } : null, lamps: (Array.isArray(o.lamps) ? o.lamps : o.lamp ? [o.lamp] : []).filter(L => L && Date.now() - L.t < 13 * 3600e3) }; } catch (e) { return { stat: {}, wild: null }; } };
const bskPub = s => { try { const H = bhNorm((JSON.parse(s || '{}') || {}).bh), P = H.pay || {}; return P.sk ? { t: P.sk.t, ks: Object.keys(BW).filter(k => H.own[k] && H.own[k].pay != null && !H.own[k].quit && !H.own[k].lay) } : null; } catch (e) { return null; } }; /* 別人家的鳥在罷工：河邊看得到舉牌 */
const pub = r => ({ ...statPub(r.inv), deco: decoPub(r.inv), bsk: bskPub(r.inv), fp: fpPub(r.inv), rsg: rsPub(r.inv), ranch: ranchPub(r.inv), dino: dinoPub(r.inv), fx: pubFx(r.inv), pos: parsePos(r.pos), slot: r.slot, name: SLOTS[r.slot], nick: r.nick || '', dog: r.dog || '', coins: r.coins || 0, claimed: !!r.claimed, seen: r.seen || 0, plots: parsePlots(r.plots) });
// 廣場上的小事件（跑輪連點、派對、孔雀開屏、偷菜被抓等），大家下次拉資料時都會收到
// 看家狗：慢慢左看、看中間、右看（大家手機算出來的都一樣）。看中間的時候偷東西會被看到
const guardPh = (slot, t) => { const off = ((slot.charCodeAt(0) * 977 + slot.charCodeAt(1) * 131) % 14) * 1000, c = (t + off) % 14000; return c < 4000 ? 'l' : c < 7000 ? 'c' : c < 11000 ? 'r' : 'c'; };
// 農場狗：每 90 秒換一邊顧（田地、牧場），換邊時前 6 秒在路上走
const guardZone = (slot, t) => { const off = ((slot.charCodeAt(0) * 31 + slot.charCodeAt(1) * 7) % 90) * 1000, u = (t + off) % 180000; return { z: u < 90000 ? 'f' : 'r', walk: (u % 90000) < 6000 }; };
// 獅子偶爾會睡覺（每 12 分鐘睡 5 分鐘），睡著的時候就要靠農場狗抓小偷
const lionSleep = (slot, t) => { const off = ((slot.charCodeAt(0) * 53 + slot.charCodeAt(1) * 17) % 720) * 1000; return (t + off) % 720000 >= 420000; };
// 看家犬看中間時，牠所在的那一區偷東西會被看到
// 看家犬的心情（跟動物一樣每小時掉 4，摸一下 +10）：心情好更警覺，心情太差會打瞌睡
const gMood = (inv, n, t) => { const m = ((inv || {}).mood || {})['fdog' + n]; return m ? Math.max(0, Math.min(100, m.v - (t - m.t) / 3600e3 * 4)) : 50; };
const guardSee1 = (g, ph, zone, md = 50) => { if (g.walk || g.z !== zone) return false; // 只顧自己所在的那一區：狗在牧場就不會抓到偷田地的人
  if (ph === 'c') return md >= 30 || Math.random() < .6; return md >= 80 && Math.random() < .25; }; // 看中間一定看到（心情太差有時漏看）；心情很好時左右看也有機會發現
const guardSees = (slot, t, zone, inv) => { if (guardSee1(guardZone(slot, t), guardPh(slot, t), zone, gMood(inv, 1, t))) return true;
  const d2 = (((inv || {}).deco || {}).sel || {}).fdog2; if (!d2 || d2 === 'none') return false; return guardSee1(guardZone(slot, t + 90000), guardPh(slot, t + 7000), zone, gMood(inv, 2, t)); }; // 第二隻看家犬：跟第一隻輪流顧另一邊
const statAdd = (inv, k, n = 1) => { inv.stat = inv.stat || {}; inv.stat[k] = (inv.stat[k] || 0) + n; };
const strHash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
// 野生動物（水豚、孔雀、獅子、鏽斑豹貓）：不定時跑來農場逛，餵牠喜歡吃的幾次，就有機會留下來
const WILDK = ['capy', 'peacock', 'lion', 'bear', 'hedgehog', 'redpanda', 'hornbill', 'otter', 'shika', 'manul'], WILD_W = 50 * 60e3, WILD_STAY = 45 * 60e3, WILD_PCT = 0.6;
function wildTick(inv, now, slot) { let ch = false; if (inv.wild && now > inv.wild.until) { inv.wild = null; ch = true; }
  const w = Math.floor(now / WILD_W); if (inv.wildW === w) return ch; inv.wildW = w; ch = true; if (inv.wild) return ch;
  const h = strHash(slot + ':' + w); if (h % 100 >= 55) return ch;
  const r = ranchNorm(inv.ranch, now), ks = WILDK.filter(k => ((r[k] && r[k].n) || 0) < ANIMALS[k].cap); if (!ks.length) return ch;
  const k = ks[(h >>> 8) % ks.length]; inv.wild = { k, t: now, until: now + WILD_STAY, fed: 0, need: 2 + ((h >>> 4) % 2) }; return ch; }
async function raidAdd(db, now, thief, owner, item, n, seen) { const r = await db.prepare('INSERT INTO raid (ts, thief, owner, item, n, seen, st) VALUES (?, ?, ?, ?, ?, ?, 0)').bind(now, thief, owner, item, n, seen ? 1 : 0).run(); await db.prepare('DELETE FROM raid WHERE ts < ?').bind(now - 86400e3).run(); return r.meta && r.meta.last_row_id; }
async function evAdd(db, k, who, n, now) { await db.batch([db.prepare('INSERT INTO ev (ts, k, who, n) VALUES (?, ?, ?, ?)').bind(now, k, who, n || 1), db.prepare('DELETE FROM ev WHERE ts < ?').bind(now - 3600e3)]); }
async function addLog(db, text, who, whom) {
  await db.batch([
    db.prepare('INSERT INTO log (ts, text, who, whom) VALUES (?, ?, ?, ?)').bind(Date.now(), text, who || '', whom || ''),
    db.prepare('DELETE FROM log WHERE id <= (SELECT MAX(id) FROM log) - ?').bind(LOG_KEEP),
  ]);
}

async function onRequest(ctx) {
  const { request: req, env, params } = ctx;
  const db = env.DB;
  if (!db) return bad('no-db', 503);
  try {
    await init(db);
    const path = (params.path || []).join('/');
    const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
    const now = Date.now();

    if (path === 'rate') { // 匯率計算機：網路上的最新匯率（台幣對金幣、美金），6 小時內用存起來的
      const r = await db.prepare('SELECT v FROM kv WHERE k = ?').bind('rate').first(); let c = null; try { c = r ? JSON.parse(r.v) : null; } catch (e) { }
      if (!c || !c.jpy || now - c.ts > 6 * 3600e3) { try { const x = await (await fetch('https://open.er-api.com/v6/latest/TWD')).json(); if (x && x.rates && x.rates.JPY && x.rates.USD) { c = { jpy: +(1 / x.rates.JPY).toFixed(4), usd: +(1 / x.rates.USD).toFixed(3), ts: now, src: (x.time_last_update_unix || 0) * 1000 }; await db.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)').bind('rate', JSON.stringify(c)).run(); } } catch (e) { } }
      if (!c) return json({ error: 'rate' }, 502); return json(c); }
    if (path === 'cerr') { // 前端錯誤紀錄
      const r = await db.prepare('SELECT v FROM kv WHERE k = ?').bind('cerr').first(); let L = []; try { L = r ? JSON.parse(r.v) : []; } catch (e) { }
      if (req.method === 'GET') return json({ errs: L });
      const sl = String(req.headers.get('x-slot') || '').slice(0, 8); L.push({ t: now, sl, m: String(body.m || '').slice(0, 300), s: String(body.s || '').slice(0, 900), c: String(body.c || '').slice(0, 300), ua: String(req.headers.get('user-agent') || '').slice(0, 120) }); L = L.slice(-40);
      await db.prepare('INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v').bind('cerr', JSON.stringify(L)).run(); return json({ ok: true }); }
    if (path === 'notice') { // 旅途隨身的公告欄：誰都看得到；認領身分的家人可以發布、改、清掉（選填集合地點）
      if (req.method === 'GET') { const r = await db.prepare('SELECT v FROM kv WHERE k = ?').bind('notice').first(); let n = null; try { n = r ? JSON.parse(r.v) : null; } catch (e) { } return json({ notice: n }); }
      const u = await me(db, req); if (!u) return bad('auth', 401);
      const text = clean(body.text, 200), place = clean(body.place, 80), lat = +body.lat, lng = +body.lng, geo = Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
      if (!text && !place) { await db.prepare('DELETE FROM kv WHERE k = ?').bind('notice').run(); return json({ ok: true, notice: null }); }
      const n = { text, place, ...(geo ? { lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5 } : {}), sty: ['paper', 'arch', 'post', 'board', 'tape', 'ticket', 'flag', 'tile'].includes(body.sty) ? body.sty : 'paper', by: u.slot, nick: u.nick || SLOTS[u.slot], ts: now };
      await db.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)').bind('notice', JSON.stringify(n)).run(); return json({ ok: true, notice: n }); }
    if (path === 'state' && req.method === 'GET') {
      const rows = (await db.prepare('SELECT * FROM members').all()).results || [];
      const u = await me(db, req);
      if (u) await db.prepare('UPDATE members SET seen = ? WHERE slot = ?').bind(now, u.slot).run();
      /* 這裡的自動更新只在資料庫還是剛剛讀到的那一份時才寫回（AND inv IS 舊值），避免跟同時進來的種田、面談等動作互相蓋掉 */
      const casInv = async (oldV, newV, dc = 0) => { const r = await db.prepare('UPDATE members SET inv = ?, coins = MAX(0, coins + ?) WHERE slot = ? AND inv IS ?').bind(newV, dc, u.slot, oldV).run(); return !!(r.meta && r.meta.changes); };
      if (u) { const wi = parseInv(u.inv); if (wi.sauna && now >= wi.sauna.until) { saunaFinish(wi, now); const js = JSON.stringify(wi); if (await casInv(u.inv, js)) { u.inv = js; const rr = rows.find(x => x.slot === u.slot); if (rr) rr.inv = u.inv; } }  if (wi.well && wi.well[1] > (wi.well[2] || 0)) { const pl = parsePlots(u.plots), old = u.plots; if (wellWater(pl, wi.well[0], wi.well[1], now)) { const js = JSON.stringify(pl), r = await db.prepare('UPDATE members SET plots = ? WHERE slot = ? AND plots IS ?').bind(js, u.slot, old).run(); if (r.meta && r.meta.changes) { u.plots = js; const rr = rows.find(x => x.slot === u.slot); if (rr) rr.plots = u.plots; } } } }// 水井自動澆水；三溫暖泡好了自動出來
      if (u) { const inv0 = u.inv, wv = parseInv(inv0); let refund = 0; if (wv.deco.own.d_fdog_husky) { delete wv.deco.own.d_fdog_husky; if (wv.deco.sel.fdog === 'husky') wv.deco.sel.fdog = 'black'; refund = 800; } let rf = 0, rs = 0; Object.keys(wv.deco.own).forEach(key => { if (key.startsWith('d_rstone_')) { rf += (SHOP[key] || {}).cost || 0; delete wv.deco.own[key]; } }); if (rf || wv.deco.sel.rstone) { delete wv.deco.sel.rstone; rs = 1; }
        const dk = dinoTick(wv, now, (u.coins || 0) + refund + rf), wt = wildTick(wv, now, u.slot), dc = refund + rf + (dk.dc || 0);
        if (wt || refund || rs || dk.ch || dc) { const js = JSON.stringify(wv); if (await casInv(inv0, js, dc)) { u.inv = js; u.coins = Math.max(0, (u.coins || 0) + dc); const rr = rows.find(x => x.slot === u.slot); if (rr) { rr.inv = js; rr.coins = u.coins; } } } }
      if (u) { const bi = parseInv(u.inv), bp = parsePlots(u.plots), bt = birdTick(bi, bp, now, u.coins || 0); if (bt.ch) { u.inv = JSON.stringify(bi); u.plots = JSON.stringify(bp); u.coins = (u.coins || 0) + bt.coins; await db.prepare('UPDATE members SET inv = ?, plots = ?, coins = ? WHERE slot = ?').bind(u.inv, u.plots, u.coins, u.slot).run(); const rr = rows.find(x => x.slot === u.slot); if (rr) { rr.inv = u.inv; rr.plots = u.plots; rr.coins = u.coins; } } }
      const members = Object.keys(SLOTS).map(s => { const r = rows.find(x => x.slot === s); return r ? pub(r) : { slot: s, name: SLOTS[s], nick: '', dog: '', coins: 0, claimed: false, seen: 0, plots: emptyPlots(), ranch: {}, deco: {} }; });
      const log = ((await db.prepare('SELECT id, ts, text, who, whom FROM log ORDER BY id DESC LIMIT 80').all()).results) || [];
      const last = await db.prepare('SELECT MAX(id) AS m FROM chat').first();
      let inv = null; if (u) { const v = parseInv(u.inv); const day = twDay(now); inv = { birds: birdView(v, now, u.slot), tk: Array.isArray(v.tk) ? v.tk : [], sy: syView(v, now), fp: fpNorm(v.fp), rs: rsView(v), rl: v.rl, seeds: v.seeds, items: v.items, dishes: v.dishes, gifts: v.gifts, pts: v.pts, tools: v.tools, fert: v.fert, dropNext: Math.max(0, DROP_GAP - (now - v.lastDrop)), dropToday: v.day[0] === day ? v.day[1] : 0, dropMax: DROP_DAY, soko: v.soko, spot: v.spot, masala: v.masala, sdlv: v.sdlv, mslv: v.mslv, well: v.well || null, sauna: v.sauna, saunaDone: v.saunaDone, lawnNext: Math.max(0, 5 * 60e3 - (now - (v.lastLawn || 0))), fishNext: 0, giveLeft: giveLeft(v, now), fishLeft: 99, peeNext: Math.max(0, PEE_GAP - (now - v.lastPee)), poopNext: Math.max(0, POOP_GAP - (now - v.lastPoop)), buff: v.buff, pdex: v.pdex, fw: v.fw, wear: v.wear, tv: v.tv, seen: v.seen, deco: v.deco , mood: v.mood, pet: v.pet, wild: v.wild, stat: v.stat, dino: { fos: v.dino.fos, staff: v.dino.staff, gone: v.dino.gone, gems: v.dino.gems, ind: Object.fromEntries(Object.entries(v.dino.ind).map(([k, x]) => [k, { tr: x.tr, want: dinoAdj(DINOS[k], x.tr).want }])), run: v.dino.run, digLeft: Math.max(0, DINO_DIG_FREE - (v.dino.dig[0] === twDay(now) ? v.dino.dig[1] : 0)), iv: v.dino.iv, owe: Math.round(v.dino.owe), rep: v.dino.rep, union: v.dino.union } }; }
      const sc = ((await db.prepare('SELECT game, slot, best, lines, plays, ts FROM scores').all()).results) || [];
      const games = {}; sc.forEach(r => { (games[r.game] = games[r.game] || []).push({ slot: r.slot, best: r.best, lines: r.lines, plays: r.plays, ts: r.ts }); });
      Object.values(games).forEach(a => a.sort((x, y) => y.best - x.best));
      const mgifts = ((await db.prepare('SELECT id, slot, ts FROM mgifts ORDER BY ts').all()).results) || [];
      // 農場四大排行榜：一天只更新一次（台灣時間每天第一次有人打開時，把當下的紀錄存起來，之後整天都看這份）
      let rankSnap = null; try { const day = twDay(now), kr = await db.prepare('SELECT v FROM kv WHERE k = ?').bind('rank').first(); rankSnap = kr ? JSON.parse(kr.v) : null;
        if (!rankSnap || rankSnap.day !== day) { const d = {}, base = {}, prev = rankSnap ? (rankSnap.base || rankSnap.d || {}) : {}; members.forEach(m => { if (m.claimed && m.nick) { const cur = m.stat || {}, pb = prev[m.slot] || {}, o = {}; Object.keys(cur).forEach(k => { const v = (+cur[k] || 0) - (+pb[k] || 0); if (v > 0) o[k] = v; }); d[m.slot] = o; base[m.slot] = cur; } }); rankSnap = { day, t: now, d, base }; await db.prepare('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)').bind('rank', JSON.stringify(rankSnap)).run(); } } catch (e) { rankSnap = null; }
      return json({ now, me: u ? u.slot : null, admin: u && u.slot === ADMIN, members, log, chatMax: (last && last.m) || 0, crops: CROPS, recipes: RECIPES, dishfx: DISH_FX, shop: SHOP, animals: ANIMALS, trees: TREES, deco: DECO, dinos: DINOS, dinoGems: DINO_GEMS, dinoRule: { hol: DINO_HOL, minw: dinoMinW(twDay(now)), minw27: 309, fnMax: DINO_FN, digFree: DINO_DIG_FREE, digCost: DINO_DIG_COST, amber: DINO_AMBER, tries: DINO_TRIES, today: twDay(now) }, rules: { TILL_MS, WATER_GAP, WATER_TIP, PEE_PCT, POOP_PCT, EXCH_RATE, ROSE_GROW, ROSE_LIFE, ROSE_N, ROSE_BEDS }, inv, games, mgifts, rankSnap, garden: await gardenList(db, now), fun: await funView(db, u, now) });
    }

    if (path === 'claim' && req.method === 'POST') {
      const slot = body.slot;
      if (!SLOTS[slot]) return bad('slot');
      const r = await db.prepare('SELECT claimed FROM members WHERE slot = ?').bind(slot).first();
      if (r && r.claimed) return bad('taken', 409);
      const token = crypto.randomUUID();
      await db.prepare('INSERT INTO members (slot, token, claimed, coins, plots, seen) VALUES (?, ?, 1, 0, ?, ?) ON CONFLICT(slot) DO UPDATE SET token = excluded.token, claimed = 1, seen = excluded.seen')
        .bind(slot, token, JSON.stringify(emptyPlots()), now).run();
      return json({ slot, token });
    }

    const u = await me(db, req);
    if (!u) return bad('auth', 401);

    if (path === 'profile' && req.method === 'POST') {
      const nick = clean(body.nick, 12), dog = body.dog;
      if (!nick) return bad('nick');
      if (!DOGS.includes(dog)) return bad('dog');
      const first = !u.nick;
      await db.prepare('UPDATE members SET nick = ?, dog = ? WHERE slot = ?').bind(nick, dog, u.slot).run();
      if (first) await addLog(db, 'join', u.slot, '');
      return json({ ok: true });
    }

    if (path === 'chat' && req.method === 'GET') {
      const after = +new URL(req.url).searchParams.get('after') || 0;
      const rs = (await db.prepare('SELECT id, slot, text, ts FROM chat WHERE id > ? ORDER BY id DESC LIMIT 80').bind(after).all()).results || [];
      const ps = (await db.prepare('SELECT slot, pos, say FROM members').all()).results || [];
      const pos = {}, say = {}; ps.forEach(r => { const p = parsePos(r.pos); if (p) pos[r.slot] = p; const q = parseSay(r.say, now); if (q.length) say[r.slot] = q; });
      const gone = ((await db.prepare("SELECT id FROM chat WHERE text = '[unsent]'").all()).results || []).map(r => r.id);
      const fw = ((await db.prepare("SELECT id, ts, text, who FROM log WHERE text LIKE 'fw:%' AND ts > ? ORDER BY id").bind(now - 4 * 3600e3).all()).results || []);
      const ev = ((await db.prepare('SELECT id, ts, k, who, n FROM ev WHERE ts > ? ORDER BY id').bind(now - 15 * 60e3).all()).results || []);
      const raids = ((await db.prepare('SELECT id, ts, thief, owner, item, n, seen, st FROM raid WHERE (owner = ? AND st = 0 AND ts > ?) OR (thief = ? AND st = 1 AND ts > ?) ORDER BY id').bind(u.slot, now - 15e3, u.slot, now - 30 * 60e3).all()).results || []).map(r => r.owner === u.slot && !r.seen ? { ...r, thief: '' } : r);
      return json({ msgs: rs.reverse(), pos, say, gone, fw, ev, raids, garden: await gardenList(db, now) });
    }
    if (path === 'chat' && req.method === 'POST') {
      const text = clean(body.text, 300);
      if (!text) return bad('empty');
      await db.batch([
        db.prepare('INSERT INTO chat (slot, text, ts) VALUES (?, ?, ?)').bind(u.slot, text, now),
        db.prepare('DELETE FROM chat WHERE id <= (SELECT MAX(id) FROM chat) - ?').bind(CHAT_KEEP),
      ]);
      return json({ ok: true });
    }

    if (path === 'unsend' && req.method === 'POST') { // 收回自己的訊息：留下「收回了一則訊息」
      const id = +body.id; if (!id) return bad('id');
      const r = await db.prepare("UPDATE chat SET text = '[unsent]' WHERE id = ? AND slot = ?").bind(id, u.slot).run();
      if (!r.meta || !r.meta.changes) return bad('notmine', 403);
      return json({ ok: true });
    }
    if (path === 'raidwin' && req.method === 'POST') { // 主人玩打地鼠抓到小偷：東西拿回來、警察獎勵 50 元
      const id = Math.floor(+body.id || 0), rd = await db.prepare('SELECT * FROM raid WHERE id = ?').bind(id).first();
      if (!rd || rd.owner !== u.slot) return bad('raid'); if (rd.st !== 0 || now - rd.ts > 120e3) return bad('late', 409);
      const upd = await db.prepare('UPDATE raid SET st = 1 WHERE id = ? AND st = 0').bind(id).run(); if (!upd.meta || !upd.meta.changes) return bad('late', 409);
      const t = await db.prepare('SELECT inv, coins FROM members WHERE slot = ?').bind(rd.thief).first(), ti = parseInv(t && t.inv), have = Math.min(rd.n, ti.items[rd.item] || 0), owe = (rd.n - have) * ((CROPS[rd.item] || {}).p || 0);
      if (have) add(ti.items, rd.item, -have); const oi = parseInv(u.inv); add(oi.items, rd.item, rd.n); statAdd(oi, 'catch');
      await db.batch([db.prepare('UPDATE members SET inv = ?, coins = MAX(0, coins - ?) WHERE slot = ?').bind(JSON.stringify(ti), owe, rd.thief), db.prepare('UPDATE members SET inv = ?, coins = coins + 50 WHERE slot = ?').bind(JSON.stringify(oi), u.slot)]);
      await addLog(db, `catch:${rd.item}:${rd.n}:${rd.thief}`, u.slot, u.slot); await addLog(db, `caught:${rd.item}:${rd.n}`, u.slot, rd.thief);
      return json({ ok: true, thief: rd.thief, item: rd.item, n: rd.n, reward: 50 }); }
    if (path === 'ev' && req.method === 'POST') { // 跑輪連點、孔雀被嚇到開屏
      const k = String(body.k || ''); if (!['wheel', 'pea'].includes(k)) return bad('ev'); const n = Math.max(1, Math.min(40, Math.floor(+body.n || 1)));
      await evAdd(db, k, u.slot, n, now); return json({ ok: true }); }
    if (path === 'say' && req.method === 'POST') {
      let v;
      if (typeof body.text === 'string') { v = clean(body.text, SAY_MAX); if (!v) return bad('empty'); }
      else { v = +body.i; if (!(v >= 0 && v < SAYS)) return bad('say'); }
      const list = parseSay(u.say, now).concat([[v, now]]).slice(-SAY_N);
      await db.prepare('UPDATE members SET say = ? WHERE slot = ?').bind(JSON.stringify(list), u.slot).run();
      return json({ ok: true, say: list });
    }
    if (path === 'wheel' && req.method === 'POST') { // 狗狗跑輪：一次只能一隻
      if (body.on) {
        const ps = (await db.prepare('SELECT slot, pos FROM members WHERE slot != ?').bind(u.slot).all()).results || [];
        const busy = ps.find(r => { const p = parsePos(r.pos); return p && p[3] > now; });
        if (busy) return json({ error: 'wheelbusy', who: busy.slot }, 409);
        const pos = [167, 206, now, now + WHEEL_MS]; await db.prepare('UPDATE members SET pos = ? WHERE slot = ?').bind(JSON.stringify(pos), u.slot).run(); return json({ ok: true, pos });
      }
      const pos = [138, 198, now]; await db.prepare('UPDATE members SET pos = ? WHERE slot = ?').bind(JSON.stringify(pos), u.slot).run(); return json({ ok: true, pos });
    }
    if (path === 'bath' && req.method === 'POST') { // 在泰姬瑪哈陵前的水池洗澡（大家都看得到）
      const last = await db.prepare("SELECT ts FROM log WHERE text = 'bath' AND who = ? ORDER BY ts DESC LIMIT 1").bind(u.slot).first();
      if (last && now - last.ts < 9000) return bad('bathing', 409);
      await addLog(db, 'bath', u.slot, ''); return json({ ok: true });
    }
    if (path === 'lawn' && req.method === 'POST') { // 在草皮上大便：記在動態裡，30 分鐘後消失
      const x = Math.round(Math.min(194, Math.max(6, +body.x || 0))), y = Math.round(Math.min(246, Math.max(66, +body.y || 0)));
      const inv = parseInv(u.inv); if (!body.farm && now - (inv.lastLawn || 0) < 5 * 60e3) return bad('lawncd', 409);
      const pc = poopColor(inv, now); pdexAdd(inv, pc); if (!body.farm) inv.lastLawn = now;
      await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot).run();
      await addLog(db, `lawn:${x}:${y}${pc ? ':' + pc : ''}`, u.slot, ''); return json({ ok: true, x, y, ts: now, pc });
    }
    if (path === 'roseroll' && req.method === 'POST') { // 在花圃裡躺下扭一扭：幫花授粉，之後旁邊會長出玫瑰（5 分鐘一次）
      const x = Math.round(Math.min(194, Math.max(6, +body.x || 0))), y = Math.round(Math.min(246, Math.max(66, +body.y || 0))), inv = parseInv(u.inv);
      if (!inBed(x, y)) return json({ ok: true, bed: 0 }); if (now - (inv.lastRoll || 0) < 5 * 60e3) return bad('rollcd', 409);
      inv.lastRoll = now; await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot).run();
      const bd = ROSE_BEDS.find(([x0, y0, x1, y1]) => x >= x0 + 2 && x <= x1 - 2) || ROSE_BEDS[0], g = await gardenList(db, now); if (g.length >= ROSE_MAX) return json({ ok: true, bed: 1 });
      const free = (a, b) => !g.some(r => Math.abs(r.x - a) < 12 && Math.abs(r.y - b) < 8), cand = [];
      for (let cx = bd[0] + 4; cx <= bd[2] - 15; cx += 2) for (let cy = Math.max(104, bd[1] + 10); cy <= bd[3]; cy += 2) cand.push([cx, cy, (cx - x) ** 2 + (cy - Math.max(104, y)) ** 2]);
      const spot = cand.sort((a, b) => a[2] - b[2]).find(([a, b]) => free(a, b)); if (!spot) return json({ ok: true, bed: 1 }); const [gx, gy] = spot;
      const h = new Date(now + 8 * 3600e3).getUTCHours(), rr = Math.random(), kind = rr < .02 ? 'rose_rb' : rr < .06 ? 'rose_gold' : rr < .18 ? 'rose_blue' : (h >= 18 || h < 6) ? 'rose_moon' : h < 10 ? 'rose_pink' : h >= 15 ? 'rose_orange' : 'rose_red'; // 早上粉、中午紅、傍晚橘、晚上月光；偶爾寶藍、金色、彩虹
      await db.prepare('INSERT INTO garden (x, y, kind, pc, ts, who, picks) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(gx, gy, kind, 'roll', now, u.slot, '[]').run();
      await db.prepare('DELETE FROM garden WHERE ts < ?').bind(now - ROSE_GROW - ROSE_LIFE - 86400e3).run();
      return json({ ok: true, bed: 1, garden_list: await gardenList(db, now) }); }
    if (path === 'rosesmell' && req.method === 'POST') { // 聞一聞玫瑰：不摘下來，狗狗身體會發光
      const r = await db.prepare('SELECT id, ts, picks FROM garden WHERE id = ?').bind(+body.id).first(); if (!r) return bad('gone', 409); let picks = []; try { picks = JSON.parse(r.picks || '[]'); } catch (e) { }
      if (now - r.ts < ROSE_GROW) return bad('growing', 409); if (now - r.ts > ROSE_GROW + ROSE_LIFE || picks.length >= ROSE_N) return bad('gone', 409);
      const inv = parseInv(u.inv); inv.buff = inv.buff || {}; inv.buff.glow = Math.max(inv.buff.glow || 0, now + GLOW_MS); await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot).run(); return json({ ok: true, glow: inv.buff.glow }); }
    if (path === 'rosepick' && req.method === 'POST') { // 摘花園的玫瑰：每叢 3 朵，每人每叢 1 朵
      const r = await db.prepare('SELECT id, kind, ts, picks FROM garden WHERE id = ?').bind(+body.id).first(); if (!r) return bad('gone', 409);
      let picks = []; try { picks = JSON.parse(r.picks || '[]'); } catch (e) { }
      if (now - r.ts < ROSE_GROW) return bad('growing', 409); if (now - r.ts > ROSE_GROW + ROSE_LIFE || picks.length >= ROSE_N) return bad('gone', 409);
      if (picks.includes(u.slot)) return bad('picked', 409);
      picks.push(u.slot); await db.prepare('UPDATE garden SET picks = ? WHERE id = ?').bind(JSON.stringify(picks), r.id).run();
      const inv = parseInv(u.inv); add(inv.items, r.kind, 1); await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot).run();
      return json({ ok: true, k: r.kind, left: ROSE_N - picks.length, garden: await gardenList(db, now) });
    }
    if (path === 'lawnpick' && req.method === 'POST') { // 撿別人的黃金大便：換 5 金幣，撿完就消失
      const id = +body.id; const l = await db.prepare('SELECT id, ts, text, who FROM log WHERE id = ?').bind(id).first();
      if (!l || !/^lawn:\d+:\d+:gold$/.test(l.text) || now - l.ts > 30 * 60e3) return bad('gone', 409);
      if (l.who === u.slot) return bad('own', 409);
      const dup = await db.prepare('SELECT id FROM log WHERE text = ?').bind('lpick:' + id).first(); if (dup) return bad('gone', 409);
      await addLog(db, 'lpick:' + id, u.slot, l.who);
      await db.prepare('UPDATE members SET coins = coins + ? WHERE slot = ?').bind(LAWN_GOLD_COIN, u.slot).run();
      return json({ ok: true, gain: LAWN_GOLD_COIN });
    }
    if (path === 'buffuse' && req.method === 'POST') { // 甘蔗汁：小遊戲多一條命
      const inv = parseInv(u.inv); if (!(inv.buff.life > 0)) return bad('none', 409);
      inv.buff.life--; await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot).run(); return json({ ok: true, left: inv.buff.life });
    }
    if (path === 'fw' && req.method === 'POST') { // 在花園放煙火：記在動態裡，大家打開都會看到
      const k = String(body.k || ''); if (!['s', 'm', 'l', 'sk', 'paw', 'star', 'smile', 'saturn', 'kamuro', 'senrin', 'cross', 'fes'].includes(k)) return bad('fw');
      const inv = parseInv(u.inv); if (!(inv.fw[k] > 0)) return bad('nofw', 409);
      inv.fw[k]--; await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot).run();
      await addLog(db, 'fw:' + k, u.slot, ''); const l = await db.prepare("SELECT id, ts FROM log WHERE who = ? AND text = ? ORDER BY id DESC LIMIT 1").bind(u.slot, 'fw:' + k).first();
      return json({ ok: true, id: l ? l.id : 0, ts: l ? l.ts : now, left: inv.fw[k] });
    }
    if (path === 'horn' && req.method === 'POST') { // 開小貨車按叭叭：記在位置裡，別人拉資料時就會聽到
      const p = parsePos(u.pos); if (!p || !(p[4] >= 2)) return bad('notuk', 409); const q = p.slice(0, 5); while (q.length < 5) q.push(0); q[5] = now;
      await db.prepare('UPDATE members SET pos = ? WHERE slot = ?').bind(JSON.stringify(q), u.slot).run(); return json({ ok: true });
    }
    if (path === 'move' && req.method === 'POST') {
      const x = Math.round(Math.min(194, Math.max(6, +body.x || 0)) * 10) / 10, y = Math.round(Math.min(246, Math.max(66, +body.y || 0)) * 10) / 10;
      const r = [1, 2, 3, 5, 9, 10].includes(+body.r) ? +body.r : 0, pos = r ? (r === 1 && body.mn ? [x, y, now, 0, r, 0, 1] : [x, y, now, 0, r]) : [x, y, now]; // 第 7 格：瑪妮一起坐大象 // r：坐大象、開小貨車、騎神牛
      await db.prepare('UPDATE members SET pos = ? WHERE slot = ?').bind(JSON.stringify(pos), u.slot).run();
      return json({ ok: true, pos });
    }

    if (path === 'farm' && req.method === 'POST') {
      const act = body.action, idx = +body.idx;
      if (!(idx >= 0 && idx < PLOTS)) return bad('idx');
      const own = parsePlots(u.plots), inv = parseInv(u.inv);
      const saveMe = () => db.prepare('UPDATE members SET plots = ?, inv = ? WHERE slot = ?').bind(JSON.stringify(own), JSON.stringify(inv), u.slot).run();
      if (act === 'clean') { // 清掉別人留在自己田裡的大便、尿尿（只是看不到，加快生長、種下去的效果都還在）
        const p = own[idx]; if (!p) return bad('empty', 409); let n = 0;
        if (Array.isArray(p.pp)) p.pp.forEach(q => { if (!q.c) { q.c = 1; n++; } }); else if (p.poop && !p.pc0) { p.pp = [{ by: '', at: p.poop, pc: p.pc || '', c: 1 }]; n++; }
        if (p.pee && !p.peeC) { p.peeC = 1; n++; } if (p.dung && !p.dung.c) { p.dung.c = 1; n++; }
        if (!n) return bad('clean', 409); await saveMe(); return json({ ok: true, n });
      }
      if (act === 'plant') {
        const c = CROPS[body.crop]; if (!c || c.an || c.g || c.fish || c.tree) return bad('crop');
        const p = own[idx];
        if (p && !(p.till > 0 && p.till <= now)) return bad(p.till === 0 ? 'untilled' : p.till ? 'tilling' : 'busy', 409);
        if (c.r || c.buy) { if (!(inv.seeds[body.crop] > 0)) return bad('noseed', 409); add(inv.seeds, body.crop, -1); }
        const dung = p && p.dung; // 別人留下的大便：種下去當肥料，長快 15%
        const dur = c.h * 3600e3 * (inv.tools.house ? 0.85 : 1) * (dung ? 1 - poopPct(dung.pc) : 1) * (birdOn(inv, 'kitsutsuki', now) ? [.9, .85, .8][bhLv(inv, 'kitsutsuki') - 1] : 1);
        const tz = Number.isFinite(+body.tz) && +body.tz >= -720 && +body.tz <= 840 ? Math.round(+body.tz) : 480;
        own[idx] = { c: body.crop, t: now, e: now + dur, left: c.n, by: [], n: needWater(c), w: 0, lw: 0, tz, spr: !!inv.tools.spr, w1: 1 }; if ((inv.hire || 0) > now || birdOn(inv, 'kawagarasu', now)) own[idx].hw = 1; // 短工上班中：新種的也幫忙澆
        if (dung) { own[idx].dg = dung.by; if (dung.pc) own[idx].dpc = dung.pc; if (dung.pc === 'rb') own[idx].bonus = 1; }
        await saveMe(); return json({ ok: true, dung: dung ? dung.by : null, dpc: dung ? dung.pc || '' : '' });
      }
      if (act === 'till') {
        const p = own[idx]; if (!p || p.till !== 0) return bad('busy', 409);
        const lv = inv.tools.hoe || 0, ms = lv >= 3 ? 0 : TILL_MS * [1, 0.6, 0.3][lv];
        own[idx] = ms ? { till: now + ms } : null; if (p.dung) own[idx] = Object.assign(own[idx] || { till: 1 }, { dung: p.dung });
        await saveMe(); return json({ ok: true, ms });
      }
      if (act === 'clear') {
        const p = own[idx]; if (!plotDead(p, now)) return bad('busy', 409);
        own[idx] = { till: 0 }; await saveMe(); return json({ ok: true });
      }
      if (act === 'fert') {
        const p = own[idx], fz = SHOP[body.fert];
        if (!p || !p.c || !fz || fz.kind !== 'fert') return bad('fert');
        if (!(inv.fert[body.fert] > 0)) return bad('nofert', 409);
        if (now >= plotEnd(p)) return bad('ripe', 409);
        add(inv.fert, body.fert, -1);
        const end = plotEnd(p); p.e = fz.pct >= 1 ? now : now + (end - now) * (1 - fz.pct);
        if (fz.pct >= 1) p.w = Math.max(p.w || 0, plotNeed(p));
        await saveMe(); return json({ ok: true });
      }
      if (act === 'anfert') { // 把動物拉到田裡：在田裡大便當肥料，還沒熟的作物剩下的時間少 15%（每塊田種一次只能一次）
        const p = own[idx]; if (!p || !p.c) return bad('fert'); if (now >= plotEnd(p)) return bad('ripe', 409); if (p.af) return bad('afdone', 409);
        const end = plotEnd(p); p.e = now + (end - now) * .85; p.af = 1; await saveMe(); return json({ ok: true, e: p.e }); }
      if (act === 'water') {
        const owner = body.owner && SLOTS[body.owner] ? body.owner : u.slot, mine = owner === u.slot;
        const o = mine ? null : await db.prepare('SELECT plots, claimed FROM members WHERE slot = ?').bind(owner).first();
        if (!mine && (!o || !o.claimed)) return bad('owner');
        const plots = mine ? own : parsePlots(o.plots), p = plots[idx];
        if (!p || !p.c) return bad('empty', 409);
        if (now >= plotEnd(p)) return bad('ripe', 409);
        if (p.w === undefined) p.w = p.n = 1;
        if (p.w >= plotNeed(p)) return bad('full', 409);
        if (p.lw && now - p.lw < WATER_GAP) return bad('wet', 409);
        p.w = Math.min(plotNeed(p), p.w + (inv.tools.can ? 2 : 1)); p.lw = now;
        if (mine) { await saveMe(); return json({ ok: true, w: p.w, n: plotNeed(p) }); }
        await db.batch([
          db.prepare('UPDATE members SET plots = ? WHERE slot = ?').bind(JSON.stringify(plots), owner),
          db.prepare('UPDATE members SET coins = coins + ? WHERE slot = ?').bind(WATER_TIP, u.slot),
        ]);
        await addLog(db, `water:${p.c}`, u.slot, owner);
        return json({ ok: true, w: p.w, n: plotNeed(p), tip: WATER_TIP });
      }
      if (act === 'dung') { // 在別人的空地大便，留下名字
        const owner = body.owner; if (!SLOTS[owner] || owner === u.slot) return bad('owner');
        const o = await db.prepare('SELECT plots, claimed FROM members WHERE slot = ?').bind(owner).first(); if (!o || !o.claimed) return bad('owner');
        const plots = parsePlots(o.plots), p = plots[idx];
        if (p && p.c) return bad('busy', 409);
        if (p && p.dung) return bad('dunged', 409);
        if (now - inv.lastPoop < POOP_GAP) return bad('poopcd', 409);
        const pc = poopColor(inv, now); plots[idx] = Object.assign(p || { till: 1 }, { dung: pc ? { by: u.slot, at: now, pc } : { by: u.slot, at: now } }); inv.lastPoop = now; pdexAdd(inv, pc); statAdd(inv, 'potty');
        await db.batch([
          db.prepare('UPDATE members SET plots = ? WHERE slot = ?').bind(JSON.stringify(plots), owner),
          db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot),
        ]);
        await addLog(db, pc ? `dung:${idx}:${pc}` : `dung:${idx}`, u.slot, owner);
        return json({ ok: true, pc });
      }
      if (act === 'pee' || act === 'poop') {
        const owner = body.owner; if (!SLOTS[owner] || owner === u.slot) return bad('owner');
        const o = await db.prepare('SELECT plots, claimed FROM members WHERE slot = ?').bind(owner).first(); if (!o || !o.claimed) return bad('owner');
        const plots = parsePlots(o.plots), p = plots[idx];
        if (!p || !p.c) return bad('empty', 409);
        if (now >= plotEnd(p)) return bad('ripe', 409);
        if (act === 'pee') {
          if (now - inv.lastPee < PEE_GAP) return bad('peecd', 409);
          if (p.pee) return bad('peed', 409);
          const end = plotEnd(p); p.e = now + (end - now) * (1 - PEE_PCT); p.pee = now; inv.lastPee = now; statAdd(inv, 'potty');
        } else {
          if (now - inv.lastPoop < POOP_GAP) return bad('poopcd', 409);
          const pp = Array.isArray(p.pp) ? p.pp : p.poop ? [{ by: '', at: p.poop, pc: p.pc || '' }] : []; // 一塊田最多 3 坨，同一個人只能大一次
          if (pp.some(q => q.by === u.slot)) return bad('poopmine', 409); if (pp.length >= 3) return bad('poopfull', 409);
          var pc = poopColor(inv, now); const end = plotEnd(p); p.e = now + (end - now) * (1 - poopPct(pc)); p.poop = now; pp.push({ by: u.slot, at: now, pc: pc || '' }); p.pp = pp; inv.lastPoop = now; pdexAdd(inv, pc); statAdd(inv, 'potty');
          if (pc) p.pc = pc; if (pc === 'rb') p.bonus = (p.bonus || 0) + 1;
        }
        await db.batch([
          db.prepare('UPDATE members SET plots = ? WHERE slot = ?').bind(JSON.stringify(plots), owner),
          db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot),
        ]);
        await addLog(db, act === 'poop' && pc ? `poop:${p.c}:${pc}` : `${act}:${p.c}`, u.slot, owner);
        return json({ ok: true, pc: act === 'poop' ? pc || '' : '' });
      }
      if (act === 'harvest') {
        const p = own[idx];
        if (!p || !p.c) return bad('empty', 409);
        if (now < plotEnd(p)) return bad('notyet', 409);
        if (plotDead(p, now)) return bad('dead', 409);
        const gotN = p.left + (p.bonus || 0); own[idx] = { till: 0 }; add(inv.items, p.c, gotN);
        await saveMe(); return json({ ok: true, got: gotN, crop: p.c });
      }
      if (act === 'steal') {
        const owner = body.owner;
        if (!SLOTS[owner] || owner === u.slot) return bad('owner');
        const o = await db.prepare('SELECT * FROM members WHERE slot = ?').bind(owner).first();
        if (!o) return bad('owner');
        const plots = parsePlots(o.plots), p = plots[idx];
        if (!p || !p.c) return bad('empty', 409);
        const c = CROPS[p.c];
        if (now < plotEnd(p)) return bad('notyet', 409);
        if (plotDead(p, now)) return bad('dead', 409);
        if ((inv.noSteal || 0) > now) return json({ error: 'caught', wait: Math.ceil((inv.noSteal - now) / 1000) }, 429); // 剛被看家犬發現：15 秒內不能再偷
        if ((p.by || []).includes(u.slot)) return bad('again', 409);
        if (c.n - p.left >= Math.floor(c.n * STEAL_MAX)) return bad('guarded', 409);
        { const oi0 = parseInv(o.inv); if (birdOn(oi0, 'fukuro', now) && twNight(now) && Math.random() < [.5, .6, .7][bhLv(oi0, 'fukuro') - 1]) { birdRep(oi0, now).owl++; await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(oi0), owner).run(); await addLog(db, `owl:${p.c}`, u.slot, owner); return bad('owl', 409); } }
        const n = 1 + (Math.random() < 0.35 ? 1 : 0), got = Math.min(n, Math.floor(c.n * STEAL_MAX) - (c.n - p.left));
        p.left -= got; p.by = (p.by || []).concat(u.slot); add(inv.items, p.c, got); statAdd(inv, 'steal');
        const oi = parseInv(o.inv), byDog = guardSees(owner, now, 'f', oi), seen = byDog, seenBy = byDog ? 'dog' : ''; statAdd(oi, 'stolen'); if (byDog) inv.noSteal = now + 15000;
        await db.batch([
          db.prepare('UPDATE members SET plots = ?, inv = ? WHERE slot = ?').bind(JSON.stringify(plots), JSON.stringify(oi), owner),
          db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot),
        ]);
        await addLog(db, `${seen ? 'steal' : 'msteal'}:${p.c}:${got}`, u.slot, owner); const raid = await raidAdd(db, now, u.slot, owner, p.c, got, seen);
        return json({ ok: true, got, crop: p.c, seen, seenBy, raid });
      }
      return bad('action');
    }

    const saveInv = inv => db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot).run();
    if (path === 'birds' && req.method === 'POST') { // 休息日請鳥加班（例假不行）
      const inv = parseInv(u.inv), k = body.k, B = inv.bh && inv.bh.own && inv.bh.own[k]; if (!B || body.act !== 'ot' || k === 'tsuru') return bad('bird'); const w = twWd(now), d = twDay(now);
      if (w === B.off[0]) return bad('reiday', 409); if (w !== B.off[1]) return bad('working', 409); if (B.pay != null) { const ym = d.slice(0, 7), mh = B.mh && B.mh[0] === ym ? B.mh[1] : 0; if (mh + 8 > BP_OTCAP) return bad('otcap', 409); if (B.mood < 35) return bad('otmood', 409); if (BW[k] && BW[k].ot === 'no' && B.mood < 70) return bad('otno', 409); B.ot = B.ot || []; if (!B.ot.includes(d)) B.ot.push(d); if (B.lay) return bad('laying', 409); const bt = B.ty || 'shoku', dm = (BW[k] && BW[k].ot === 'love' ? 3 : 0) + (bt === 'hata' ? 5 : bt === 'jiyu' ? -6 : bt === 'shoku' ? -3 : 0); B.mood = Math.max(5, Math.min(100, B.mood + dm)); } if (!inv.bot || inv.bot.d !== d) inv.bot = { d, k: [] }; if (!inv.bot.k.includes(k)) inv.bot.k.push(k); await saveInv(inv); return json({ ok: true, ot: inv.bot.k }); }
    if (path === 'bh' && req.method === 'POST') { // 飛羽派遣行會：找巢、孵蛋、翻蛋、賣蛋、餵雛鳥、入會
      const inv = parseInv(u.inv); bhTick(inv, now); const H = inv.bh, act = body.act, d = twDay(now);
      if (act === 'find') { const i = Math.floor(+body.i); if (!(i >= 0 && i < BH_SPOTS)) return bad('spot'); if (H.sd.d !== d || Object.keys(H.sd.got || {}).some(x => +x >= BH_SPOTS)) H.sd = { d, n: 0, got: {} };
        if (H.sd.got[i]) return bad('searched', 409); const sp = bhLayout(d, u.slot)[i], k = sp.k, N = BH_NEED[BIRD_DEF[k].r]; let res = 'feather', auto = false;
        if (sp.t === 'e') { res = 'egg'; H.bag.push(k); }
        else { const F = H.f[k] = bhF(H.f[k]); F[sp.t]++; if (F.w >= N.w && F.t >= N.t && F.d >= N.d) { F.w -= N.w; F.t -= N.t; F.d -= N.d; H.bag.push(k); auto = true; } }
        H.sd.n++; H.sd.got[i] = 1; await saveInv(inv);
        return json({ ok: true, res, k, t: sp.t, hab: sp.h, auto, f: H.f[k] || bhF(0), need: N }); }
      if (act === 'inc') { const i = Math.floor(+body.i), k = H.bag[i]; if (!k) return bad('none', 409); if (H.inc.length >= BH_SLOTS) return bad('basket', 409);
        if (H.ch[k]) return bad('raising', 409); if (H.inc.some(e => e.k === k) && !H.own[k]) return bad('incsame', 409);
        H.bag.splice(i, 1); H.inc.push({ k, t: now, c: now, p: 0, lw: now }); await saveInv(inv); return json({ ok: true }); }
      if (act === 'warm') { const e = H.inc[Math.floor(+body.j)]; if (!e) return bad('none', 409); if (now - (e.lw || 0) < BH_WARM_GAP) return bad('warmed', 409); bhIncTick(H, now); e.lw = now; await saveInv(inv); return json({ ok: true }); }
      if (act === 'sell') { const i = Math.floor(+body.i), k = H.bag[i]; if (!k) return bad('none', 409); const v = BH_SELL[BIRD_DEF[k].r]; H.bag.splice(i, 1);
        await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), v, u.slot).run(); return json({ ok: true, gain: v }); }
      if (act === 'feed') { const k = body.k, C = H.ch[k]; if (!C) return bad('none', 409); if (C.fed >= BH_FEED) return bad('grown', 409); if (C.fd === d) return bad('fedtoday', 409);
        const fk = BIRD_DEF[k].food.slice().sort((a, b) => (inv.items[b] || 0) - (inv.items[a] || 0))[0]; if (!(inv.items[fk] > 0)) return bad('nofood', 409);
        add(inv.items, fk, -1); C.fed++; C.fd = d; await saveInv(inv); return json({ ok: true, used: fk, fed: C.fed }); }
      if (act === 'sign') return bad('needoffer', 409); // 入會要先談好薪水（bpay offer）
      if (act === 'ack') { H.news = []; await saveInv(inv); return json({ ok: true }); }
      return bad('act'); }
    if (path === 'bpay' && req.method === 'POST') { // 飛羽派遣行會・薪水：面談、加薪、伙食、送吃的、稱讚、獎金、聚餐、國定假日、有薪假、協商離職、資遣、懲戒解僱
      const inv = parseInv(u.inv); bhTick(inv, now); const H = inv.bh, act = String(body.act || ''), k = String(body.k || ''), A = BW[k], today = twDay(now); let coins = u.coins || 0;
      { const pt = bpTick(inv, now, coins); coins += pt.dc; }
      const P = H.pay = H.pay || {}, save = async () => { await db.prepare('UPDATE members SET inv = ?, coins = ? WHERE slot = ?').bind(JSON.stringify(inv), coins, u.slot).run(); };
      if (act === 'strike') { const S = P.sk; if (!S) return bad('nostrike', 409); Object.keys(BW).forEach(x => { const s = H.own[x]; if (!s || s.pay == null || s.quit || s.lay) return; s.pay = Math.max(BP_MINW, bpC5(s.pay * 1.08)); s.mood = Math.min(100, (s.mood || 0) + 30); s.low = 0; }); /* 答應罷工訴求：全體月薪 +8%、心情 +30，馬上復工 */
        P.slog = { t: S.t, end: now, res: 'yes', gone: S.gone || [] }; delete P.sk; await save(); return json({ ok: true }); }
      const staff = () => Object.keys(H.own).filter(x => BW[x] && H.own[x].pay != null);
      if (act === 'party') { const ks = staff(); if (!ks.length) return bad('bird'); if (bpRecent(P.pt, today, 7)) return bad('partywk', 409); const cost = 15 * ks.length; if (coins < cost) return bad('nocoin', 409); // 聚餐：一週一次，每隻 15 金幣
        coins -= cost; P.pt = today; const up = {}; ks.forEach(x => { const o = H.own[x], ty = bpTy(o), d = ty === 'naka' ? 12 : ty === 'kui' ? 8 : 5; o.mood = Math.min(100, o.mood + d); o.pt = today; up[x] = d; }); await save(); return json({ ok: true, cost, up }); }
      if (!A) return bad('bird');
      if (act === 'offer') { const C = H.ch[k]; if (!C || C.fed < BH_FEED) return bad('notgrown', 409); if (!H.ind[k]) H.ind[k] = { tr: bpMkTr(), ty: bpMkTy() };
        const I = H.ind[k], ty = I.ty || bpMkTy(), T = bpAdj(k, I.tr, I.back), iv = H.iv[k] && H.iv[k][0] === today ? H.iv[k] : [today, 0]; if (iv[1] >= BP_TRIES) return bad('ivtired', 409);
        const pay = Math.round(+body.pay || 0), fn = Math.max(0, Math.min(BP_FN, Math.floor(+body.fn || 0))), hol = +body.hol ? 1 : 0, fv = bpFv(k, fn, ty), eff = pay + fv;
        if (!(pay >= 0 && pay <= 3000)) return bad('pay');
        if (pay < BP_CASHMIN || eff < BP_MINW) { iv[1]++; H.iv[k] = iv; await save(); return json({ ok: true, res: 'minw', ask: Math.max(BP_CASHMIN, bpC5(BP_MINW - fv)), left: BP_TRIES - iv[1] }); }
        if (eff < T.floor) { iv[1]++; H.iv[k] = iv; await save(); return json({ ok: true, res: 'low', ask: Math.max(BP_CASHMIN, bpC5(T.floor - fv)), left: BP_TRIES - iv[1] }); }
        const res = eff >= T.want ? 'yes' : 'meh', mood = Math.round(res === 'yes' ? Math.min(92, 72 + T.mood + (eff - T.want) / T.want * 60) : Math.max(42, 50 + T.mood + (eff - T.floor) / Math.max(1, T.want - T.floor) * 16));
        const G = H.gone[k]; delete H.ch[k]; delete H.iv[k];
        H.own[k] = { lv: G ? G.lv || 1 : 1, off: bhPickOff(H), at: now, pay, fn, hol, mood, tr: I.tr, ty, since: today, mh: [today.slice(0, 7), 0], low: 0 }; delete H.ind[k]; delete H.gone[k];
        if (!P.last) P.last = bpPrev(today);
        await save(); return json({ ok: true, res, off: H.own[k].off, mood, lv: H.own[k].lv }); }
      const s = H.own[k]; if (!s || s.pay == null) return bad('bird'); const ty = bpTy(s), up = d => { s.mood = Math.max(5, Math.min(100, s.mood + d)); return d; };
      const keep = () => { const T = bpAdj(k, s.tr); if (s.quit && s.pay + bpFv(k, s.fn, ty) >= T.want) { delete s.quit; s.low = 0; s.mood = Math.max(s.mood, 58); } };
      if (s.lay && !['gift', 'praise', 'leave'].includes(act)) return bad('laying', 409); // 資遣預告中：只能送吃的、稱讚、放假
      if (act === 'raise') { const v = Math.max(5, Math.min(100, Math.round(+body.v || 10))); s.pay += v; const T = bpAdj(k, s.tr), d = (s.pay + bpFv(k, s.fn, ty) <= T.want + 30 ? 8 : 4) * (ty === 'kane' ? 2 : 1); up(d); keep(); await save(); return json({ ok: true, pay: s.pay, mood: s.mood, d, stay: !s.quit }); }
      if (act === 'food') { const fn = Math.max(0, Math.min(BP_FN, Math.floor(+body.fn || 0))); if (fn > (s.fn || 0)) up(4 * (fn - (s.fn || 0)) * (ty === 'kui' ? 2 : 1)); s.fn = fn; delete s.short; keep(); await save(); return json({ ok: true, fn, mood: s.mood }); }
      if (act === 'gift') { const it = String(body.it || ''), c = CROPS[it]; if (!c || c.junk || !(inv.items[it] > 0)) return bad('noitem', 409); const g = s.gf && s.gf[0] === today ? s.gf : [today, 0]; if (g[1] >= 3) return bad('giftfull', 409);
        add(inv.items, it, -1); g[1]++; s.gf = g; const fav = it === A.food, d = Math.round((fav ? 15 : (c.p || 5) >= 20 ? 9 : 5) * (ty === 'kui' ? 2 : ty === 'kane' ? .5 : 1)); up(d); s.gd = today; await save(); return json({ ok: true, fav, up: d, mood: s.mood }); }
      if (act === 'praise') { if (s.pr === today) return bad('praised', 409); s.pr = today; const d = up(ty === 'shoku' ? 10 : ty === 'naka' ? 6 : ty === 'jiyu' ? 3 : 4); await save(); return json({ ok: true, up: d, mood: s.mood }); } // 稱讚：一天一次，不用錢
      if (act === 'bonus') { const v = [50, 100, 200].includes(+body.v) ? +body.v : 50; if (bpRecent(s.bn, today, 7)) return bad('bonuswk', 409); if (coins < v) return bad('nocoin', 409); coins -= v; s.bn = today; const d = up(Math.round(v / (ty === 'kane' ? 8 : 20))); keep(); await save(); return json({ ok: true, v, up: d, mood: s.mood }); } // 獎金：一週一次
      if (act === 'hol') { s.hol = +body.v ? 1 : 0; if (s.hol && (A.ot === 'no' || ty === 'jiyu')) up(-4); if (s.hol && ty === 'hata') up(3); await save(); return json({ ok: true, hol: s.hol }); }
      if (act === 'leave') { s.pl = s.pl || []; if (s.pl.includes(today)) return bad('pldup', 409); const w = twWd(now); if (w === s.off[0] || w === s.off[1]) return bad('offday', 409); s.pl.push(today); const d = up(ty === 'jiyu' ? 16 : ty === 'hata' ? -3 : 8); await save(); return json({ ok: true, up: d, mood: s.mood }); }
      // ---- 離職處理 ----
      if (act === 'mutual') { // 協商離職（合意終止）：開一個離職金，牠覺得夠就簽；一天談一次
        if (s.mt === today) return bad('mutday', 409); const amt = Math.max(0, Math.round(+body.amt || 0)), fd = ty === 'kui' ? Math.max(0, Math.min(inv.items[A.food] || 0, Math.floor(+body.fd || 0))) : 0, c = CROPS[A.food];
        if (coins < amt) return bad('nocoin', 409); const live = staff(), avg = live.reduce((t, x) => t + H.own[x].mood, 0) / Math.max(1, live.length);
        const thr = BP_MUT[ty] * s.pay * (s.mood < 40 ? .5 : s.mood < 60 ? .8 : 1) * (ty === 'naka' && avg >= 60 ? 1.5 : 1) * (s.quit ? .5 : 1), val = amt + fd * (c ? c.p * 3 : 10);
        s.mt = today;
        if (val >= thr) { coins -= amt; if (fd) add(inv.items, A.food, -fd); bpLeave(H, k, 'mutual', today); bpOthers(H, k, 2, 6); await save(); return json({ ok: true, res: 'yes', amt, fd }); }
        up(ty === 'shoku' ? -12 : ty === 'kane' ? -4 : -8); await save(); return json({ ok: true, res: 'no', near: val >= thr * .75 ? 2 : val >= thr * .5 ? 1 : 0, ask: ty === 'kane' ? bpC5(thr) : 0, mood: s.mood }); }
      if (act === 'layoff') { // 資遣（勞基法第 11 條）：要有法定事由；可以預告（期間照常上班、每週約兩天謀職假），或不預告直接付預告期間工資；都要付資遣費
        const reason = body.reason === 'unfit' ? 'unfit' : 'loss', ab = bpAbs(s, today), payroll = staff().reduce((t, x) => t + H.own[x].pay, 0);
        if (reason === 'loss' && !((P.owe || 0) > 0 || coins < payroll)) return bad('noloss', 409);
        if (reason === 'unfit' && ab.n30 < 5) return bad('nounfit', 409);
        const nd = bpFireNotice(s.since, today), sev = bpSev(s, today);
        if (+body.notice && nd > 0) { let u = today; for (let i = 0; i < nd; i++) u = bpNext(u); s.lay = { until: u, sev, reason, at: today }; delete s.quit; s.mood = Math.min(s.mood - 20, 30); bpOthers(H, k, 5, 15); await save(); return json({ ok: true, res: 'notice', until: u, sev, nd }); }
        const cost = Math.round(s.pay / 30 * nd) + sev + (P.owe || 0); if (coins < cost) return bad('nocoin', 409); coins -= cost; P.owe = 0;
        bpLeave(H, k, 'layoff', today, { reason }); bpOthers(H, k, 8, 15); if (inv.bot && inv.bot.k) inv.bot.k = inv.bot.k.filter(x => x !== k); await save(); return json({ ok: true, res: 'now', cost, nd, sev }); }
      if (act === 'dismiss') { // 懲戒解僱（勞基法第 12 條第 1 項第 6 款）：連續曠工 3 天或一個月曠工 6 天，知道後 30 天內可以不預告、不付資遣費；欠的薪水還是要結清
        const ab = bpAbs(s, today); if (!ab.hit) return bad('noabs', 409); const owe = P.owe || 0; if (coins < owe) return bad('nocoin', 409); coins -= owe; P.owe = 0;
        bpLeave(H, k, 'fire', today); bpOthers(H, k, 3, 10); if (inv.bot && inv.bot.k) inv.bot.k = inv.bot.k.filter(x => x !== k); await save(); return json({ ok: true, owe }); }
      return bad('act'); }
    if (path === 'sy' && req.method === 'POST') { // 深夜食堂：看故事、買今天的料理、吃掉
      const inv = parseInv(u.inv), S = inv.sy = syNorm(inv.sy), d = syNight(now), ep = syEp(d), act = body.act; if ((act === 'buy' || act === 'seen') && !syIsOpen(now)) return bad('closed', 409); // 打烊了
      if (S.d !== d) { S.d = d; S.b = 0; }
      if (act === 'seen') { if (!S.seen.includes(ep)) S.seen.push(ep); await saveInv(inv); return json({ ok: true, seen: S.seen }); }
      if (act === 'buy') { const n = S.b || 0; if (n >= SY_MAX) return bad('soldout', 409); const cost = n ? SY_PRICE : 0; if ((u.coins || 0) < cost) return bad('nocoin', 409); const k = syDishOf(ep); S.b = n + 1; S.bag.push(k); if (!S.seen.includes(ep)) S.seen.push(ep); // 每天第一份免費，之後可以用金幣再打包兩份
        await db.prepare('UPDATE members SET inv = ?, coins = coins - ? WHERE slot = ?').bind(JSON.stringify(inv), cost, u.slot).run(); return json({ ok: true, k, i: S.bag.length - 1, free: !n, n: S.b }); }
      if (act === 'eat') { const i = Math.floor(+body.i), k = S.bag[i]; if (!k) return bad('none', 409); S.bag.splice(i, 1); const f = SY_FX[k], b = inv.buff;
        if (f === 'mini') delete b.giant; if (f === 'giant') delete b.mini; b[f] = Math.max(b[f] || 0, now) + SY_MS; await saveInv(inv); return json({ ok: true, k, fx: f, until: b[f] }); }
      return bad('act'); }
    if (path === 'fun' && req.method === 'POST') { // 圓窩更有趣：trip 領紀念品、hono 奉納、note 和室留言、seen 看過留言、mer 跟商人買、fox 狐狸燈籠
      const inv = parseInv(u.inv), F = inv.fun = inv.fun && typeof inv.fun === 'object' ? inv.fun : {}, act = String(body.act || ''), tz = Number.isFinite(+body.tz) && +body.tz >= -720 && +body.tz <= 840 ? Math.round(+body.tz) : 480;
      if (act === 'trip') { const P = inv.fp = fpNorm(inv.fp), tr = F.tr = Array.isArray(F.tr) ? F.tr : [], got = FUN_TRK.filter((k, i) => funTripDay(now) >= i && !tr.includes(k)); if (!got.length) return json({ ok: true, got: [] });
        got.forEach(k => { tr.push(k); P.own[k] = Math.min(9, (P.own[k] || 0) + 1); }); await saveInv(inv); return json({ ok: true, got, fp: P }); }
      if (act === 'hono') { const k = String(body.k || ''), n = Math.floor(+body.n || 0), c = CROPS[k]; if (!c || c.junk || c.hide || !(c.p > 0)) return bad('item'); if (n < 1 || n > 99) return bad('n'); if ((inv.items[k] || 0) < n) return bad('lack', 409);
        const H = await funKv(db, 'hono', {}), pts = c.p * n; H.r = H.r || 1; H.by = H.by || {}; H.last = (H.last || []).concat([{ w: u.slot, k, n, t: now }]).slice(-12); H.pts = (H.pts || 0) + pts; H.by[u.slot] = (H.by[u.slot] || 0) + pts; add(inv.items, k, -n); let fin = null;
        if (H.pts >= FUN_HONO_GOAL) { // 滿了：這一輪有奉納的人都拿到金幣，廣場辦花火大會（白天滿的話，晚上 7 點半開始；晚上滿的話馬上開始，放 10 分鐘）
          const lt = new Date(now + tz * 60e3), hh = lt.getUTCHours() + lt.getUTCMinutes() / 60, night = hh >= 18.5 || hh < 5, st = night ? now : now + (19.5 - hh) * 3600e3;
          fin = { r: H.r, by: H.by, pay: {} }; for (const [s, p] of Object.entries(H.by)) { const c2 = 100 + Math.round(p * .2); fin.pay[s] = c2; if (s !== u.slot) await db.prepare('UPDATE members SET coins = coins + ? WHERE slot = ?').bind(c2, s).run(); }
          H.show = { r: H.r, st: Math.round(st), en: Math.round(st + 600e3) }; H.done = (H.done || 0) + 1; H.r += 1; H.pts = H.pts - FUN_HONO_GOAL; H.by = H.pts > 0 ? { [u.slot]: H.pts } : {}; }
        await funKvPut(db, 'hono', H); const me2 = fin ? fin.pay[u.slot] || 0 : 0; await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), me2, u.slot).run();
        return json({ ok: true, pts, hono: funHonoView(H), fin, coins: (u.coins || 0) + me2 }); }
      if (act === 'note') { const to = String(body.to || ''); if (!SLOTS[to] || to === u.slot) return bad('to'); const text = String(body.text || '').replace(/[<>]/g, '').trim().slice(0, 30), st = Math.max(0, Math.min(5, Math.floor(+body.st || 0)));
        const L = await funKv(db, 'note_' + to, []), day = twDay(now); if (L.filter(x => x.w === u.slot && twDay(x.t) === day).length >= 3) return bad('notemax', 409);
        L.push({ w: u.slot, t: now, x: text, s: st }); await funKvPut(db, 'note_' + to, L.slice(-FUN_NOTE_MAX)); return json({ ok: true }); }
      if (act === 'kuji') { const day = twDay(now); if (F.kj && F.kj[0] === day) return bad('kujidone', 409); const tv = Math.max(0, Math.min(9999, Math.floor(+body.tv || 0))), roll = Math.random() * 100;
        const [, res, c] = [[8, '大吉', 50], [28, '中吉', 30], [52, '小吉', 20], [76, '吉', 15], [96, '末吉', 10], [100, '凶', 5]].find(x => roll < x[0]); F.kj = [day, res, tv, c];
        const K = await funKv(db, 'kuji', {}); if (K.d !== day) { K.d = day; K.by = []; } if (!K.by.includes(u.slot)) K.by.push(u.slot); await funKvPut(db, 'kuji', K);
        await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), c, u.slot).run(); return json({ ok: true, res, c, kj: F.kj, by: K.by, coins: (u.coins || 0) + c }); }
      if (act === 'quiz') { const day = twDay(now); if (F.qz && F.qz[0] === day) return bad('quizdone', 409); const tv = Math.max(0, Math.min(9999, Math.floor(+body.tv || 0))), ok = body.ok ? 1 : 0, pick = String(body.pick || '').slice(0, 30), opts = (Array.isArray(body.opts) ? body.opts : []).slice(0, 4).map(x => String(x).slice(0, 30));
        const yd = twDay(now - 864e5), qs = F.qs && F.qs.d === yd ? { d: day, n: (F.qs.n || 0) + 1 } : { d: day, n: 1 }, c = ok ? 20 + Math.min(30, (qs.n - 1) * 5) : 5; F.qs = qs; F.qn = (F.qn || 0) + ok; F.qh = (Array.isArray(F.qh) ? F.qh : []).concat([day]).slice(-14); F.qz = [day, tv, ok, c, opts, pick]; const qc = F.qc = ok ? { d: day, n: F.qc && F.qc.d === yd ? (F.qc.n || 0) + 1 : 1 } : { d: day, n: 0 }; let gift = null;
        if (ok && qc.n % 3 === 0) { if (!F.qg) { const P = inv.fp = fpNorm(inv.fp); P.own.r_qz_shelf = Math.min(9, (P.own.r_qz_shelf || 0) + 1); F.qg = 1; gift = { t: 'fp', k: 'r_qz_shelf', n: qc.n }; }
          else { const pool = Object.keys(CROPS).filter(k => CROPS[k].r >= 2 && !CROPS[k].g && !CROPS[k].tree && !CROPS[k].an && !CROPS[k].fish), k = pool[Math.floor(Math.random() * pool.length)]; if (k) { add(inv.seeds, k, 1); gift = { t: 'seed', k, n: qc.n }; } } }
        const Q = await funKv(db, 'quiz', {}); Q.by = Q.by || {}; Q.by[u.slot] = { n: F.qn, s: qs.n, d: day }; await funKvPut(db, 'quiz', Q);
        await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), c, u.slot).run(); return json({ ok: true, c, qz: F.qz, qs, qh: F.qh, qc, gift, by: funQuizBy(Q, now), coins: (u.coins || 0) + c }); }
      if (act === 'seen') { F.ns = now; await saveInv(inv); return json({ ok: true }); }
      if (act === 'mer') { const hi = funMerAt(now, tz); if (hi === null) return bad('mergone', 409); const k = String(body.k || ''), stock = funMerStock(hi); if (!stock.includes(k)) return bad('item');
        const mb = F.mb && F.mb[0] === hi ? F.mb : [hi, []]; if (mb[1].includes(k)) return bad('merdone', 409); const cost = FUN_MER_P[CROPS[k].r] || 999; if ((u.coins || 0) < cost) return bad('nocoin', 409);
        mb[1].push(k); F.mb = mb; add(inv.seeds, k, 1); await db.prepare('UPDATE members SET inv = ?, coins = coins - ? WHERE slot = ?').bind(JSON.stringify(inv), cost, u.slot).run(); return json({ ok: true, k, coins: (u.coins || 0) - cost, mb }); }
      if (act === 'fox') { const fx = funFoxAt(now, tz); if (!fx) return bad('foxgone', 409); if (F.fx === fx.fi) return bad('foxdone', 409); F.fx = fx.fi; const c = 20 + funHr(fx.fi * 17 + u.slot.charCodeAt(0)) % 21, gift = funH(fx.fi * 19 + u.slot.charCodeAt(1)) < 40 ? 'b_aburaage' : null; if (gift) add(inv.items, gift, 1);
        await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), c, u.slot).run(); return json({ ok: true, c, gift, coins: (u.coins || 0) + c }); }
      return bad('act'); }
    if (path === 'fp' && req.method === 'POST') { // 庭院擺設、和室：買、擺、搬、收、換牆和地板
      const inv = parseInv(u.inv), F = inv.fp = fpNorm(inv.fp), act = body.act, k = String(body.k || ''), z = body.z === 'room' ? 'room' : 'farm', L = F[z];
      const ok = (x, y) => z === 'farm' ? x >= 4 && x <= 596 && y >= 16 && y <= 314 : x >= 2 && x <= 178 && y >= 2 && y <= 238;
      const spare = k => FPC[k] === 0 ? 99 : (F.own[k] || 0) - F.farm.concat(F.room).filter(it => it[0] === k).length;
      if (act === 'make') { const H = FPH[k]; if (!H) return bad('item'); if ((F.own[k] || 0) >= 9) return bad('max', 409); if (Object.entries(H).some(([c, n]) => (inv.items[c] || 0) < n)) return bad('lack', 409);
        Object.entries(H).forEach(([c, n]) => add(inv.items, c, -n)); F.own[k] = (F.own[k] || 0) + 1; await saveInv(inv); return json({ ok: true, fp: F }); }
      if (act === 'buy' && FPH[k]) return bad('handmade', 409); /* 手作家具只能用收成做 */
      if (act === 'buy' && (FUN_TRK.includes(k) || k === 'r_qz_shelf')) return bad('souvenir', 409); /* 旅行紀念品只能旅行那幾天收到 */
      if (act === 'buy') { if (!FPC[k]) return bad('item'); if ((F.own[k] || 0) >= 9) return bad('max', 409); if ((u.coins || 0) < FPC[k]) return bad('nocoin', 409); F.own[k] = (F.own[k] || 0) + 1;
        await db.prepare('UPDATE members SET inv = ?, coins = coins - ? WHERE slot = ?').bind(JSON.stringify(inv), FPC[k], u.slot).run(); return json({ ok: true, fp: F, coins: (u.coins || 0) - FPC[k] }); }
      if (act === 'put') { if (FPC[k] === undefined || (fpZone(k) !== z && !(z === 'room' && fpZone(k) === 'farm'))) return bad('item'); const x = +body.x, y = +body.y; if (!ok(x, y)) return bad('where', 409); if (spare(k) <= 0) return bad('notown', 409); if (L.length >= FP_MAX[z]) return bad('full', 409);
        L.push([k, Math.round(x * 10) / 10, Math.round(y * 10) / 10, body.fl ? 1 : 0, body.sc === undefined ? 1 : fpSc(body.sc), body.lz === undefined ? 0 : fpLz(body.lz)]); await saveInv(inv); return json({ ok: true, fp: F }); }
      if (act === 'move') { const i = body.i | 0, x = +body.x, y = +body.y; if (!L[i]) return bad('none', 409); if (!ok(x, y)) return bad('where', 409); L[i] = [L[i][0], Math.round(x * 10) / 10, Math.round(y * 10) / 10, body.fl === undefined ? L[i][3] : body.fl ? 1 : 0, body.sc === undefined ? fpSc(L[i][4]) : fpSc(body.sc), body.lz === undefined ? fpLz(L[i][5]) : fpLz(body.lz)]; await saveInv(inv); return json({ ok: true, fp: F }); }
      if (act === 'take') { const i = body.i | 0; if (!L[i]) return bad('none', 409); L.splice(i, 1); await saveInv(inv); return json({ ok: true, fp: F }); }
      if (act === 'style') { if (FPC[k] === undefined || !(k.startsWith('w_') || k.startsWith('m_') || k.startsWith('n_'))) return bad('item'); if (FPC[k] && !F.own[k]) return bad('notown', 409); if (k.startsWith('w_')) F.wall = k; else if (k.startsWith('n_')) F.niwa = k; else F.floor = k; await saveInv(inv); return json({ ok: true, fp: F }); }
      return bad('act'); }
    if (path === 'rustle' && req.method === 'POST') { // 偷動物
      const inv = parseInv(u.inv), rs = rsNorm(inv.rs), today = twDay(now), act = body.act; inv.rl = (Array.isArray(inv.rl) ? inv.rl : []).filter(x => x && now - x.t < 30 * 864e5).slice(-20);
      if (act === 'start') { const to = body.to, k = body.k; if (!SLOTS[to] || to === u.slot || !ANIMALS[k]) return bad('who');
        const o = await db.prepare('SELECT inv, claimed, seen FROM members WHERE slot = ?').bind(to).first(); if (!o || !o.claimed) return bad('who');
        if (o.seen && now - o.seen < RS_OFF) return bad('online', 409);
        const oi = parseInv(o.inv), R2 = ranchNorm(oi.ranch, now), R1 = ranchNorm(inv.ranch, now);
        const rec = inv.rl.some(x => x.by === to && x.k === k && !x.done && now - x.t < RS_HOT), rev = false; /* 不再有報仇不算次數的規則 */
        if (!rec && !rev) { if (rs.d === today && rs.n >= 1) return bad('daily', 409); if (rs.last[to] && now - rs.last[to] < RS_GAP) return bad('week', 409); }
        if (!R2[k] || R2[k].n < 1) return bad('none', 409); if (!rec && rsAdults(R2) <= 2) return bad('few', 409);
        const mine = R1[k] || { n: 0, b: [] }; if (mine.n + mine.b.length >= ANIMALS[k].cap) return bad('full', 409);
        rs.try = { to, k, t: now, rec: rec ? 1 : 0, rev: rev ? 1 : 0 }; inv.rs = rs; await saveInv(inv);
        return json({ ok: true, rec, rev, diff: rec ? 1 : Math.min(2, 1 + rsVal(k) / 300) }); }
      if (act === 'done') { const T = rs.try; if (!T) return bad('notry', 409); rs.try = null; inv.rs = rs; const dt = now - T.t;
        if (dt < 1000 || dt > 600e3) { await saveInv(inv); return bad('time', 409); }
        if (!body.ok) { await saveInv(inv); await addLog(db, `rsfail:${T.k}:${T.rec ? 1 : 0}`, u.slot, T.to); return json({ ok: true, got: false }); }
        const o = await db.prepare('SELECT inv FROM members WHERE slot = ?').bind(T.to).first(); const oi = parseInv(o.inv), R2 = ranchNorm(oi.ranch, now), R1 = ranchNorm(inv.ranch, now);
        if (!R2[T.k] || R2[T.k].n < 1 || (!T.rec && rsAdults(R2) <= 2)) { await saveInv(inv); return bad('gone', 409); }
        rsMove(R2, T.k, -1); rsMove(R1, T.k, 1); oi.ranch = R2; inv.ranch = R1; const ors = rsNorm(oi.rs); oi.rl = Array.isArray(oi.rl) ? oi.rl : [];
        if (T.rec) { const e = inv.rl.find(x => x.by === T.to && x.k === T.k && !x.done && now - x.t < RS_HOT); if (e) e.done = 1; const gi = ors.got.findIndex(x => x.from === u.slot && x.k === T.k && now - x.t < RS_HOT); if (gi >= 0) ors.got.splice(gi, 1); oi.rs = ors; }
        else { if (!T.rev) { if (rs.d !== today) { rs.d = today; rs.n = 0; } rs.n++; } rs.last[T.to] = now; rs.got.push({ k: T.k, from: T.to, t: now }); rs.got = rs.got.slice(-30); oi.rl.push({ k: T.k, by: u.slot, t: now }); oi.rl = oi.rl.slice(-20); }
        inv.rs = rs; await db.batch([db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(oi), T.to), db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot)]);
        await addLog(db, `${T.rec ? 'rsback' : 'rsok'}:${T.k}`, u.slot, T.to); return json({ ok: true, got: true, rec: !!T.rec }); }
      if (act === 'ransom') { const i = Math.floor(+body.i), e = inv.rl[i]; if (!e || e.done || now - e.t >= RS_HOT) return bad('late', 409);
        const price = Math.ceil(rsVal(e.k) / 2); if ((u.coins || 0) < price) return bad('nocoin', 409);
        const o = await db.prepare('SELECT inv FROM members WHERE slot = ?').bind(e.by).first(); const oi = parseInv(o.inv), R2 = ranchNorm(oi.ranch, now), R1 = ranchNorm(inv.ranch, now);
        if (!R2[e.k] || R2[e.k].n < 1) { e.done = 1; await saveInv(inv); return bad('gone', 409); }
        rsMove(R2, e.k, -1); rsMove(R1, e.k, 1); oi.ranch = R2; inv.ranch = R1; e.done = 1; const ors = rsNorm(oi.rs), gi = ors.got.findIndex(x => x.from === u.slot && x.k === e.k && now - x.t < RS_HOT); if (gi >= 0) ors.got.splice(gi, 1); oi.rs = ors;
        await db.batch([db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(oi), price, e.by), db.prepare('UPDATE members SET inv = ?, coins = coins - ? WHERE slot = ?').bind(JSON.stringify(inv), price, u.slot)]);
        await addLog(db, `rsransom:${e.k}:${price}`, u.slot, e.by); return json({ ok: true, price }); }
      return bad('act'); }
    if (path === 'drop' && req.method === 'GET') {
      const inv = parseInv(u.inv);
      if (inv.drop && now - inv.drop[2] < DROP_TTL) return json({ drop: { id: inv.drop[0], seed: inv.drop[1] } });
      const day = twDay(now); if (inv.day[0] !== day) inv.day = [day, 0];
      if (now - inv.lastDrop < DROP_GAP || inv.day[1] >= DROP_DAY) return json({ drop: null, next: Math.max(0, DROP_GAP - (now - inv.lastDrop)) });
      inv.drop = [crypto.randomUUID().slice(0, 8), pickSeed(), now]; inv.lastDrop = now; inv.day[1]++;
      await saveInv(inv);
      return json({ drop: { id: inv.drop[0], seed: inv.drop[1] } });
    }
    if (path === 'pick' && req.method === 'POST') {
      const inv = parseInv(u.inv);
      if (!inv.drop || inv.drop[0] !== body.id) return bad('gone', 409);
      const k = inv.drop[1]; add(inv.seeds, k, 1); inv.drop = null;
      await saveInv(inv);
      if (CROPS[k].r === 3) await addLog(db, `pick:${k}`, u.slot, '');
      return json({ ok: true, seed: k });
    }
    if (path === 'sell' && req.method === 'POST') {
      const inv = parseInv(u.inv), k = body.item, c = CROPS[k], have = inv.items[k] || 0, n = Math.min(have, Math.max(1, +body.n || have));
      if (!c || !have) return bad('none', 409);
      add(inv.items, k, -n); const kb = birdOn(inv, 'kamome', now), gain = kb ? Math.round(n * c.p * [1.1, 1.15, 1.2][bhLv(inv, 'kamome') - 1]) : n * c.p;
      await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), gain, u.slot).run();
      return json({ ok: true, n, gain, bonus: kb ? gain - n * c.p : 0 });
    }
    if (path === 'tk' && req.method === 'POST') { // 和室圍爐裏的漬物樽：放菜進去醃，12 小時後取出醃漬品
      const inv = parseInv(u.inv), T = inv.tk = Array.isArray(inv.tk) ? inv.tk : [];
      if (body.act === 'put') { const k = String(body.k || ''), n = Math.floor(+body.n || 0); if (!TK_RAW[k]) return bad('item'); if (n < 1 || n > TK_MAXN) return bad('n'); if (T.length >= TK_SLOTS) return bad('full', 409); if ((inv.items[k] || 0) < n) return bad('lack', 409);
        add(inv.items, k, -n); T.push({ k, n, t: now }); await saveInv(inv); return json({ ok: true, tk: T }); }
      if (body.act === 'take') { const i = Math.floor(+body.i), x = T[i]; if (!x) return bad('none', 409); if (now < x.t + TK_H * 3600e3) return bad('wait', 409);
        T.splice(i, 1); add(inv.items, 'tk_' + x.k, x.n); inv.seen['tk_' + x.k] = 1; await saveInv(inv); return json({ ok: true, tk: T, got: 'tk_' + x.k, n: x.n }); }
      return bad('act'); }
    if (path === 'craft' && req.method === 'POST') {
      const inv = parseInv(u.inv), rc = RECIPES[body.recipe]; if (!rc || rc.shop) return bad('recipe');
      if (Object.entries(rc.need).some(([k, n]) => (inv.items[k] || 0) < n)) return bad('lack', 409);
      Object.entries(rc.need).forEach(([k, n]) => add(inv.items, k, -n)); add(inv.dishes, body.recipe, 1); const ex = birdOn(inv, 'sekirei', now) && Math.random() < [.25, .35, .45][bhLv(inv, 'sekirei') - 1]; if (ex) { add(inv.dishes, body.recipe, 1); birdRep(inv, now).c++; }
      await saveInv(inv);
      return json({ ok: true, dish: body.recipe, extra: ex ? 1 : 0 });
    }
    if (path === 'gift' && req.method === 'POST') {
      const to = body.to, k = body.dish, rc = RECIPES[k];
      if (rc && to === 'mn') { // 送給瑪妮：瑪妮吃掉，回送同樣價值的金幣
        const inv = parseInv(u.inv); if (!(inv.dishes[k] > 0)) return bad('none', 409); add(inv.dishes, k, -1);
        await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), rc.v, u.slot).run();
        await addLog(db, `gift:${k}`, u.slot, 'mn');
        return json({ ok: true, mn: true, gain: rc.v });
      }
      if (!rc || !SLOTS[to] || to === u.slot) return bad('gift'); const gn = Math.max(1, Math.floor(+body.n || 1)); if (gn > GIVE_N) return bad('give2', 409);
      const inv = parseInv(u.inv); if (!(inv.dishes[k] >= gn)) return bad('none', 409); if (giveLeft(inv, now) <= 0) return bad('givemax', 409);
      const o = await db.prepare('SELECT inv, claimed FROM members WHERE slot = ?').bind(to).first(); if (!o || !o.claimed) return bad('owner');
      const oi = parseInv(o.inv); add(inv.dishes, k, -gn); for (let i = 0; i < gn; i++) oi.gifts.push({ d: k, from: u.slot, ts: now + i, msg: clean(body.msg, 20) }); oi.gifts = oi.gifts.slice(-GIFT_KEEP); giveUse(inv, now);
      await db.batch([db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot), db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(oi), to)]);
      await addLog(db, `gift:${k}`, u.slot, to);
      return json({ ok: true });
    }
    if (path === 'give' && req.method === 'POST') { // 從背包把種子、作物、肥料送給家人
      const kind = body.kind, k = String(body.k || ''), n = Math.floor(+body.n || 0), to = body.to, F = { seed: 'seeds', item: 'items', fert: 'fert' }[kind];
      if (!F || !(n >= 1 && n <= 999) || !SLOTS[to] || to === u.slot) return bad('give');
      if (n > GIVE_N) return bad('give2', 409);
      if ((kind === 'fert' ? !Object.values(SHOP).some(s => s.kind === 'fert' && s.k === k) : !CROPS[k])) return bad('give');
      const inv = parseInv(u.inv); if ((inv[F][k] || 0) < n) return bad('none', 409); if (giveLeft(inv, now) <= 0) return bad('givemax', 409);
      const o = await db.prepare('SELECT inv, claimed FROM members WHERE slot = ?').bind(to).first(); if (!o || !o.claimed) return bad('owner');
      const oi = parseInv(o.inv); add(inv[F], k, -n); add(oi[F], k, n); giveUse(inv, now);
      await db.batch([db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot), db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(oi), to)]);
      await addLog(db, `give:${kind}:${k}:${n}`, u.slot, to);
      return json({ ok: true });
    }
    if (path === 'eat' && req.method === 'POST') {
      const inv = parseInv(u.inv); let k;
      if (body.gift !== undefined) { const i = +body.gift, g = inv.gifts[i]; if (!g || g.ts !== +body.ts) return bad('gone', 409); k = g.d; inv.gifts.splice(i, 1); }
      else { k = body.dish; if (!(inv.dishes[k] > 0)) return bad('none', 409); add(inv.dishes, k, -1); }
      const rc = RECIPES[k]; if (!rc) return bad('recipe');
      const b = inv.buff, sp = Object.keys(rc.need).some(c => CROPS[c] && CROPS[c].r), got = [];
      if (sp) { b.rb = now + RB_MS; got.push('rb'); } else { b.gold = Math.max(b.gold || 0, now) + GOLD_MS; got.push('gold'); }
      if (rc.lux) { b.glow = now + GLOW_MS; got.push('glow'); }
      let party = false;
      Object.entries(DISH_FX).forEach(([f, ks]) => { if (!ks.includes(k)) return; if (f === 'life') b.life = Math.min(3, (b.life || 0) + 1); else if (f === 'party') party = true; else b[f] = now + FX_MS[f]; if (f === 'carpet') b.cpat = CARPET_PAT[k] || 0; if (f === 'hot') delete b.fire; got.push(f); });
      if (party) { await addLog(db, 'fw:l', u.slot, ''); await evAdd(db, 'party', u.slot, 1, now); } // 派對甜球：大煙火秀＋廣場上的狗狗都戴印度頭巾
      await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), rc.v, u.slot).run();
      return json({ ok: true, gain: rc.v, dish: k, fx: got });
    }

    if (path === 'score' && req.method === 'POST') {
      const game = body.game, max = GAMES[game]; if (!max) return bad('game');
      if (game === 'masala') { // 瑪薩拉消消樂：每關 1～3 顆星，過了前一關才能玩下一關
        const lv = Math.floor(+body.level), st = Math.floor(+body.stars); if (!(lv >= 1 && lv <= 50) || !(st >= 1 && st <= 3)) return bad('level');
        const inv = parseInv(u.inv), prev = inv.masala[lv] || 0; if (lv > 1 && !inv.masala[lv - 1]) return bad('locked', 409);
        const better = st > prev; if (better) inv.masala[lv] = st;
        const gain = Math.round((!prev ? 30 : better ? 10 : 3) * (1 + (lv - 1) * 0.04)); inv.pts += gain; const seed = !prev ? gameSeed(inv, now) : null;
        const total = Object.values(inv.masala).reduce((a, b) => a + b, 0), cleared = Object.keys(inv.masala).length;
        await db.batch([
          db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot),
          db.prepare('INSERT INTO scores (game, slot, best, lines, plays, ts) VALUES (?, ?, ?, ?, 1, ?) ON CONFLICT(game, slot) DO UPDATE SET plays = plays + 1, best = excluded.best, lines = excluded.lines, ts = excluded.ts').bind('masala', u.slot, total, cleared, now),
        ]);
        if (seed && CROPS[seed].r === 3) await addLog(db, `pick:${seed}`, u.slot, '');
        return json({ ok: true, best: Math.max(prev, st), first: !prev, better, pts: gain, total, seed });
      }
      if (game === 'sudoku' || game === 'msweep') { // 數獨、踩地雷：各 50 關，每關 1～3 顆星，過了前一關才能玩下一關
        const key = game === 'sudoku' ? 'sdlv' : 'mslv', lv = Math.floor(+body.level), st = Math.floor(+body.stars); if (!(lv >= 1 && lv <= 50) || !(st >= 1 && st <= 3)) return bad('level');
        const inv = parseInv(u.inv), M = inv[key], prev = M[lv] || 0; if (lv > 1 && !M[lv - 1]) return bad('locked', 409);
        const better = st > prev; if (better) M[lv] = st;
        const gain = Math.round((!prev ? 30 : better ? 10 : 3) * (1 + (lv - 1) * 0.04)); inv.pts += gain; const seed = !prev ? gameSeed(inv, now) : null;
        const total = Object.values(M).reduce((a, b) => a + b, 0), cleared = Object.keys(M).length;
        await db.batch([db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot),
          db.prepare('INSERT INTO scores (game, slot, best, lines, plays, ts) VALUES (?, ?, ?, ?, 1, ?) ON CONFLICT(game, slot) DO UPDATE SET plays = plays + 1, best = excluded.best, lines = excluded.lines, ts = excluded.ts').bind(game, u.slot, total, cleared, now)]);
        if (seed && CROPS[seed].r === 3) await addLog(db, `pick:${seed}`, u.slot, '');
        return json({ ok: true, best: Math.max(prev, st), first: !prev, better, pts: gain, total, seed }); }
      if (game === 'spot') { // 印度找碴：每關 1～3 顆星，過了前一關才能玩下一關
        const lv = Math.floor(+body.level), st = Math.floor(+body.stars); if (!(lv >= 1 && lv <= SPOT_N) || !(st >= 1 && st <= 3)) return bad('level');
        const inv = parseInv(u.inv), prev = inv.spot[lv] || 0; if (lv > 1 && !inv.spot[lv - 1]) return bad('locked', 409);
        const better = st > prev; if (better) inv.spot[lv] = st;
        const gain = Math.round((!prev ? 30 : better ? 10 : 3) * (1 + (lv - 1) * 0.04)); inv.pts += gain; const seed = !prev ? gameSeed(inv, now) : null;
        const total = Object.values(inv.spot).reduce((a, b) => a + b, 0), cleared = Object.keys(inv.spot).length;
        await db.batch([
          db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot),
          db.prepare('INSERT INTO scores (game, slot, best, lines, plays, ts) VALUES (?, ?, ?, ?, 1, ?) ON CONFLICT(game, slot) DO UPDATE SET plays = plays + 1, best = excluded.best, lines = excluded.lines, ts = excluded.ts').bind('spot', u.slot, total, cleared, now),
        ]);
        if (seed && CROPS[seed].r === 3) await addLog(db, `pick:${seed}`, u.slot, '');
        return json({ ok: true, best: Math.max(prev, st), first: !prev, better, pts: gain, total, seed });
      }
      if (game === 'sokoban') {
        const lv = Math.floor(+body.level), mv = Math.floor(+body.moves); if (!(lv >= 1 && lv <= SOKO_OPT.length) || !(mv >= SOKO_OPT[lv - 1]) || mv > 9999) return bad('level');
        const inv = parseInv(u.inv), prev = inv.soko[lv]; if (lv > 1 && !inv.soko[lv - 1]) return bad('locked', 409);
        const better = !prev || mv < prev; if (better) inv.soko[lv] = mv;
        const gain = Math.round((!prev ? 30 : better ? 10 : 3) * (1 + (lv - 1) * 0.12)); inv.pts += gain; const seed = !prev ? gameSeed(inv, now) : null;
        const total = Object.entries(inv.soko).reduce((a, [k, m]) => a + sokoPts(SOKO_OPT[k - 1], m, +k), 0), cleared = Object.keys(inv.soko).length;
        await db.batch([
          db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot),
          db.prepare('INSERT INTO scores (game, slot, best, lines, plays, ts) VALUES (?, ?, ?, ?, 1, ?) ON CONFLICT(game, slot) DO UPDATE SET plays = plays + 1, best = excluded.best, lines = excluded.lines, ts = excluded.ts').bind('sokoban', u.slot, total, cleared, now),
        ]);
        if (!prev && lv === SOKO_OPT.length) await addLog(db, `soko:all`, u.slot, '');
        if (seed && CROPS[seed].r === 3) await addLog(db, `pick:${seed}`, u.slot, '');
        return json({ ok: true, best: prev ? Math.min(prev, mv) : mv, first: !prev, better, pts: gain, total, opt: SOKO_OPT[lv - 1], seed });
      }
      const score = Math.max(0, Math.min(max, Math.floor(+body.score || 0))), lines = Math.max(0, Math.min(99999, Math.floor(+body.lines || 0)));
      const r = await db.prepare('SELECT best FROM scores WHERE game = ? AND slot = ?').bind(game, u.slot).first();
      const isBest = !r || score > r.best;
      await db.prepare('INSERT INTO scores (game, slot, best, lines, plays, ts) VALUES (?, ?, ?, ?, 1, ?) ON CONFLICT(game, slot) DO UPDATE SET plays = plays + 1, best = MAX(best, excluded.best), lines = CASE WHEN excluded.best > best THEN excluded.lines ELSE lines END, ts = CASE WHEN excluded.best > best THEN excluded.ts ELSE ts END')
        .bind(game, u.slot, score, lines, now).run();
      if (isBest && score > 0) await addLog(db, `best:${game}:${score}`, u.slot, '');
      const inv = parseInv(u.inv), gain = Math.min(PTS_MAX, Math.floor(score / PTS_DIV)); inv.pts += gain; const seed = score >= GSEED_MIN ? gameSeed(inv, now) : null; await saveInv(inv);
      if (seed && CROPS[seed].r === 3) await addLog(db, `pick:${seed}`, u.slot, '');
      return json({ ok: true, best: isBest ? score : r.best, isBest, pts: gain, seed });
    }

    if (path === 'well' && req.method === 'POST') { // 農場水井：拉水小遊戲成功，3 小時內田裡不用自己澆水
      const inv = parseInv(u.inv); if (inv.well && inv.well[1] > now) return bad('wellon', 409);
      inv.well = [now, now + 3 * 3600e3]; const pl = parsePlots(u.plots); wellWater(pl, now, inv.well[1], now);
      await db.prepare('UPDATE members SET inv = ?, plots = ? WHERE slot = ?').bind(JSON.stringify(inv), JSON.stringify(pl), u.slot).run(); return json({ ok: true, well: inv.well, plots: pl }); }
    if (path === 'gemstall' && req.method === 'POST') { // 流動珠寶攤：用 5 倍價錢收購礦坑的寶石（不定期出現，跟手機上算的一樣）
      const tz = Number.isFinite(+body.tz) && +body.tz >= -720 && +body.tz <= 840 ? Math.round(+body.tz) : 480;
      if (!stallsOpen(u.slot, now, tz).includes('gem')) return bad('stallgone', 409);
      const inv = parseInv(u.inv), D = inv.dino, g = String(body.g || ''); let got = 0, n = 0; Object.keys(D.gems).forEach(x => { if (g && x !== g) return; const c = D.gems[x] || 0; if (c > 0 && DINO_GEMS[x]) { got += c * DINO_GEMS[x].v * 5; n += c; delete D.gems[x]; } }); if (!n) return bad('nogem', 409);
      await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), got, u.slot).run(); return json({ ok: true, n, got, coins: (u.coins || 0) + got }); }
    if (path === 'stall' && req.method === 'POST') { // 第三區的流動攤販：只能在自己農場買
      const tz = Number.isFinite(+body.tz) && +body.tz >= -720 && +body.tz <= 840 ? Math.round(+body.tz) : 480, open = stallsOpen(u.slot, now, tz), k = String(body.k || ''), it = (STALL_ITEMS[k] || {})[body.item];
      if (!open.includes(k)) return bad('stallgone', 409); if (!it) return bad('item'); if ((u.coins || 0) < it.cost) return bad('nocoin', 409);
      const inv = parseInv(u.inv); if (it.tb !== undefined) { if (inv.wear.own.includes(it.tb)) return bad('owned', 409); inv.wear.own.push(it.tb); inv.wear.tb = it.tb; } else if (it.fw) add(inv.fw, it.fw, 1); else if (it.dish) add(inv.dishes, it.dish, 1);
      await db.prepare('UPDATE members SET inv = ?, coins = coins - ? WHERE slot = ?').bind(JSON.stringify(inv), it.cost, u.slot).run(); return json({ ok: true, coins: (u.coins || 0) - it.cost }); }
    if (path === 'tree' && req.method === 'POST') { // 果樹：種（花金幣）、搖（收果子進倉庫）、移除
      const inv = parseInv(u.inv), i = Math.floor(+body.i); if (!(i >= 0 && i < TREE_SPOTS)) return bad('spot'); while (inv.trees.length <= i) inv.trees.push(null); const t = inv.trees[i];
      if (body.act === 'plant') { const D = TREES[body.k]; if (!D) return bad('tree'); if (t && t.k) return bad('busy', 409); if ((u.coins || 0) < D.cost) return bad('nocoin', 409);
        inv.trees[i] = { k: body.k, t: now }; await db.prepare('UPDATE members SET inv = ?, coins = coins - ? WHERE slot = ?').bind(JSON.stringify(inv), D.cost, u.slot).run(); return json({ ok: true, trees: inv.trees, coins: (u.coins || 0) - D.cost }); }
      if (!t || !t.k) return bad('none', 409);
      if (body.act === 'shake') { const n = treeN(t, now); if (!n) return bad(now - t.t < TREES[t.k].grow * 3600e3 ? 'notyet' : 'nofruit', 409); add(inv.items, t.k, n); t.s = now; await saveInv(inv); return json({ ok: true, k: t.k, n, trees: inv.trees }); }
      if (body.act === 'cut') { inv.trees[i] = null; await saveInv(inv); return json({ ok: true, trees: inv.trees }); }
      return bad('act'); }
    if (path === 'wear' && req.method === 'POST') { const inv = parseInv(u.inv), tb = +body.tb; if (tb >= 0 && !inv.wear.own.includes(tb)) return bad('notown', 409); inv.wear.tb = tb >= 0 ? tb : -1; await saveInv(inv); return json({ ok: true }); }
    if (path === 'trivia' && req.method === 'POST') { // 藏書庫：看過的印度小知識（只會增加）
      if (Array.isArray(body.drop)) { const inv = parseInv(u.inv); inv.fun = inv.fun && typeof inv.fun === 'object' ? inv.fun : {}; if (inv.fun.tvm === 1) return json({ ok: true, n: inv.tv.length }); const D = [142, 143, 180]; inv.tv = inv.tv.filter(x => !D.includes(x)); inv.fun.tvm = 1; await saveInv(inv); return json({ ok: true, n: inv.tv.length }); }
      const ks = (Array.isArray(body.ks) ? body.ks : [body.k]).map(x => Math.floor(+x)).filter(x => x >= 0 && x < 1000); if (!ks.length) return bad('k');
      const inv = parseInv(u.inv), S = new Set(inv.tv); ks.forEach(x => S.add(x)); inv.tv = [...S].slice(0, 1000); await saveInv(inv); return json({ ok: true, n: inv.tv.length }); }
    if (path === 'sauna' && req.method === 'POST') { const inv = parseInv(u.inv), R = inv.ranch || {};
      if (body.act === 'in') { if (inv.sauna) return bad('busy', 409); { const hr = new Date(now + 8 * 3600e3).getUTCHours(); if (hr >= 5 && hr < 12) return bad('closed', 409); } /* 三溫暖只有下午和晚上開 */ const an = {}; let n = 0, bd = false; Object.keys(body.an || {}).forEach(k => { const c = Math.max(0, Math.floor(+body.an[k] || 0)); if (!c) return; if (!R[k] || (R[k].n || 0) < c) { bd = true; return; } an[k] = c; n += c; }); if (bd) return bad('none', 409);
        if (!n) return bad('empty'); if (n > SAUNA_CAP) return bad('full'); inv.sauna = { an, at: now, until: now + SAUNA_MS }; inv.saunaDone = null; await saveInv(inv); return json({ ok: true, sauna: inv.sauna }); }
      if (body.act === 'out') { const S = inv.sauna; if (!S) return json({ ok: true, done: inv.saunaDone }); if (now >= S.until) { saunaFinish(inv, now); await saveInv(inv); return json({ ok: true, done: inv.saunaDone }); }
        inv.mood = inv.mood || {}; const part = (now - S.at) / SAUNA_MS; Object.keys(S.an).forEach(k => { const m = inv.mood[k], v0 = m ? Math.max(0, Math.min(100, m.spa > now ? m.v : m.v - (now - Math.max(m.t, m.spa || 0)) / 3600e3 * 4)) : 50; inv.mood[k] = { v: Math.min(100, v0 + Math.round(10 + part * 30)), t: now }; }); // 提早出來：心情加一點就好
        inv.sauna = null; await saveInv(inv); return json({ ok: true, early: true }); }
      return bad('act'); }
    if (path === 'dogpet' && req.method === 'POST') { // 摸看家犬：心情 +10（跟摸動物一樣）
      const inv = parseInv(u.inv), n = +body.n === 2 ? 2 : 1; if (n === 2) { const d2 = inv.deco.sel.fdog2; if (!d2 || d2 === 'none') return bad('none', 409); }
      inv.mood = inv.mood || {}; const m0 = gMood(inv, n, now); if (m0 >= 99.5) return json({ ok: true, mood: 100, full: true }); inv.mood['fdog' + n] = { v: Math.min(100, m0 + 10), t: now }; await saveInv(inv); return json({ ok: true, mood: Math.round(gMood(inv, n, now)) }); }
    if (path === 'dogname' && req.method === 'POST') { // 幫看家犬取名字（最多 8 個字）
      const inv = parseInv(u.inv), key = +body.n === 2 ? 'dname2' : 'dname', nm = String(body.name || '').replace(/[<>&"]/g, '').trim().slice(0, 8);
      if (nm) inv.deco.sel[key] = nm; else delete inv.deco.sel[key]; await saveInv(inv); return json({ ok: true, name: nm }); }
    if (path === 'deco' && req.method === 'POST') { // 換裝扮：免費的或買過的才能換
      const cat = body.cat, k = body.k; if (!DECO[cat] || !(k in DECO[cat])) return bad('deco');
      const inv = parseInv(u.inv); if (DECO[cat][k] && !inv.deco.own['d_' + cat + '_' + k]) return bad('notown', 409);
      inv.deco.sel[cat] = k; await saveInv(inv); return json({ ok: true });
    }
    if (path === 'fish' && req.method === 'POST') { // 河邊釣魚：hook 上鉤（決定是哪種魚）→ land 拉上岸才算釣到；lost 斷線或跑掉（不用等、不限次數）
      const inv = parseInv(u.inv), day = new Date(now + 8 * 3600e3).toISOString().slice(0, 10), F = inv.fish; if (F.day[0] !== day) F.day = [day, 0]; const act = body.act || 'hook';
      if (act === 'hook') { if (now - (F.t || 0) < 3e3) return bad('fishcd', 409); /* 不用等，釣完馬上可以再釣（只擋連點） */
        const FT = [['rohu', 25], ['prawn', 18], ['catla', 11], ['karimeen', 9], ['catfish', 8], ['mahseer', 7], ['hilsa', 4], ['chappal', 5], ['kulhad', 4], ['kite', 3], ['cocoshell', 3], ['tincan', 2.5], ['oldcoin', .5]]; // 魚 82%、垃圾 18%
        const se = funSeason(now); if (se === 'snow') FT.push(['wakasagi', 16]); if (se === 'sakura') FT.find(x => x[0] === 'mahseer')[1] = 18; let r = Math.random() * FT.reduce((a, b) => a + b[1], 0), k = 'rohu'; for (const [kk, w] of FT) { if ((r -= w) < 0) { k = kk; break; } } F.h = { k, t: now }; F.t = now; inv.fish = F; await saveInv(inv); return json({ ok: true, k }); }
      if (act === 'land') { const h = F.h; if (!h || now - h.t < 2500 || now - h.t > 120e3) return bad('nofish', 409); add(inv.items, h.k, 1); F.h = null; F.day[1] += 1; inv.fish = F; await saveInv(inv); return json({ ok: true, k: h.k, left: 99 }); }
      if (act === 'lost') { F.h = null; inv.fish = F; await saveInv(inv); return json({ ok: true }); }
      return bad('act'); }
    if (path === 'lamp' && req.method === 'POST') { // 河邊浴場：晚上放一盞河燈，寫一句祝福（一個晚上最多 3 盞）
      const inv = parseInv(u.inv), tz = Math.max(-720, Math.min(840, Number.isFinite(+body.tz) && body.tz !== null && body.tz !== "" ? +body.tz : 480)), d = new Date(now + tz * 60e3), h = d.getUTCHours() + d.getUTCMinutes() / 60; if (!(h >= 17.5 || h < 6.5)) return bad('lampday', 409); // 手機當地時間的傍晚到清晨
      const LS = (inv.lamps.length ? inv.lamps : inv.lamp ? [inv.lamp] : []).filter(L => now - L.t < 13 * 3600e3); if (LS.filter(L => now - L.t < 12 * 3600e3).length >= 3) return bad('lampdone', 409); // 一個晚上最多 3 盞
      const text = String(body.text || '').replace(/[<>]/g, '').trim().slice(0, 30); if (!text) return bad('lamptext');
      const L = { t: now, text }; inv.lamps = LS.concat([L]); inv.lamp = null; await saveInv(inv); return json({ ok: true, lamp: L, left: 3 - inv.lamps.filter(x => now - x.t < 12 * 3600e3).length }); }
    if (path === 'dino' && req.method === 'POST') { // 礦坑恐龍工坊：挖化石、面談雇用、改勞動條件、回應工會
      const inv = parseInv(u.inv), D = inv.dino, act = String(body.act || ''), today = twDay(now), k = String(body.k || ''), A = DINOS[k]; let coins = u.coins || 0;
      const save = async () => { await db.prepare('UPDATE members SET inv = ?, coins = ? WHERE slot = ?').bind(JSON.stringify(inv), Math.max(0, Math.round(coins)), u.slot).run(); };
      if (act === 'digstart') { if (D.dig[0] !== today) D.dig = [today, 0]; const free = D.dig[1] < DINO_DIG_FREE; if (!free && coins < DINO_DIG_COST) return bad('nocoin', 409);
        const cand = DINO_K.filter(x => !D.staff[x] && (D.fos[x] || 0) < DINOS[x].need); if (!cand.length) return bad('dinoall', 409);
        const sp = cand[Math.floor(Math.random() * cand.length)], left = DINOS[sp].need - (D.fos[sp] || 0), rr = Math.random(), n = Math.min(left, rr < .25 ? 0 : rr < .8 ? 1 : 2), amb = Math.random() < (n ? .3 : .5) ? 1 : 0;
        if (!free) coins -= DINO_DIG_COST; D.dig[1]++; D.run = { sp, n, amb, seed: Math.floor(Math.random() * 2147483646) + 1, t: now }; await save();
        return json({ ok: true, run: D.run, left: Math.max(0, DINO_DIG_FREE - D.dig[1]), coins }); }
      if (act === 'digend') { const R = D.run; if (!R) return bad('norun', 409); const got = Math.max(0, Math.min(R.n, Math.floor(+body.got || 0))), amb = R.amb && +body.amb ? 1 : 0;
        D.fos[R.sp] = Math.min(DINOS[R.sp].need, (D.fos[R.sp] || 0) + got); if (amb) coins += DINO_AMBER; D.run = null; await save(); return json({ ok: true, sp: R.sp, got, amb, fos: D.fos, coins }); }
      if (act === 'offer') { // 面談：提出條件（月薪、實物、休息日加班、國定假日上工），恐龍決定接不接受
        if (!A) return bad('dino'); if (D.staff[k]) return bad('hired', 409); if ((D.fos[k] || 0) < A.need) return bad('nofos', 409);
        const G = D.gone[k]; if (G && (G.at ? now < G.at : dinoNextDay(G.day) > today)) return bad('gonewait', 409); if (!D.ind[k]) D.ind[k] = { tr: dinoMkInd() }; const T = dinoAdj(A, D.ind[k].tr), fl = T.floor, insist = +body.insist ? 1 : 0;
        const iv = D.iv[k] && D.iv[k][0] === today ? D.iv[k] : [today, 0]; if (iv[1] >= DINO_TRIES && !insist) return bad('dinoleft', 409);
        const pay = Math.round(+body.pay || 0), fn = Math.max(0, Math.min(DINO_FN, Math.floor(+body.fn || 0))), rest = +body.rest ? 1 : 0, hol = +body.hol ? 1 : 0, fv = dinoFv(A, fn), mw = dinoMinW(today), cmin = dinoCashMin(today);
        if (pay < cmin) return bad('minw', 409); if (fn > 0 && !A.food) return json({ ok: false, why: 'foodno', tries: iv[1] });
        // 法律、意願的問題不算談判次數
        if (rest && A.rest === 'no') return json({ ok: false, why: 'restno', tries: iv[1] }); if (hol && A.hol === 'no') return json({ ok: false, why: 'holno', tries: iv[1] });
        if (D.ind[k].flex === undefined) { D.ind[k].flex = Math.random() < .6 ? 1 : 0; } const flex = D.ind[k].flex, pk = dinoPerk(A, rest, hol), effA = pay + fv + pk;
        // 恐龍開出來的價碼：只加月薪、多給伙食、給牠加班機會，幾種組合讓你挑（越談越讓步）
        const alts = tgt => { const c5 = v => Math.ceil(v / 5) * 5, low = flex ? cmin : mw, P = (f, r, h) => Math.max(low, c5(tgt - dinoFv(A, f) - dinoPerk(A, r, h)), c5(mw - dinoFv(A, f) - dinoPerk(A, r, h))), out = [{ pay: P(fn, rest, hol), fn, rest, hol }];
          if (A.food && fn < DINO_FN) out.push({ pay: P(DINO_FN, rest, hol), fn: DINO_FN, rest, hol }); if (A.rest === 'love' && !rest) out.push({ pay: P(fn, 1, hol), fn, rest: 1, hol }); else if (A.hol === 'love' && !hol) out.push({ pay: P(fn, rest, 1), fn, rest, hol: 1 });
          return out.filter((o, i) => !i || o.pay < out[0].pay).slice(0, 3); };
        if (pay < mw && !flex) { await save(); return json({ ok: false, why: 'minwno', alt: alts(Math.max(fl, effA)), tries: iv[1] }); } // 這一隻不肯拿比最低工資少的月薪（不算談判次數）
        if (pay < mw && effA < mw) { if (insist) return bad('minw', 409); await save(); return json({ ok: false, why: 'mwfill', alt: alts(Math.max(fl, mw)), tries: iv[1] }); } // 肯少拿一點，可是要用伙食、加班補足最低工資（不算談判次數）
        if (effA < fl && !insist) { iv[1]++; D.iv[k] = iv; const tgt = Math.max(fl, T.want - (T.want - T.floor) * (iv[1] - 1) / DINO_TRIES), al = alts(tgt); await save(); return json({ ok: false, why: iv[1] >= DINO_TRIES ? 'leave' : 'low', ask: al[0].pay, alt: al, tries: iv[1], fv: Math.round(fv) }); }
        // 薪水低於牠能接受的，也可以堅持簽下去，只是牠一開始就不開心，之後可能會離職
        const eff = effA, mood = eff < fl ? Math.max(18, 22 + (eff - dinoMinW(today)) / Math.max(1, fl - dinoMinW(today)) * 18) : Math.max(45, Math.min(92, 58 + T.mood + (eff - fl) / Math.max(1, T.want - T.floor) * 18 + (A.food && fn > 0 ? 6 : A.food ? -8 : 0)));
        D.staff[k] = { tr: D.ind[k].tr, pay, fn, rest, hol, since: today, t: now, mood, mh: [today.slice(0, 7), 0], low: 0 }; delete D.iv[k]; delete D.gone[k]; delete D.ind[k]; if (!D.last) D.last = dinoPrev(today);
        if (DINO_K.every(x => D.staff[x]) && !D.union) D.union = { st: 'new', t: now };
        await save(); return json({ ok: true, staff: D.staff[k], union: D.union }); }
      if (act === 'set') { const s = D.staff[k]; if (!A || !s) return bad('dino');
        if ('pay' in body) { const pay = Math.round(+body.pay || 0); if (pay < s.pay) return bad('paycut', 409); if (pay > s.pay + 200) return bad('pay'); s.mood = Math.min(100, (s.mood || 60) + (pay - s.pay) / 5); s.pay = pay; if (s.quit && !s.quit.now && 60 + dinoAdj(A, s.tr).mood + Math.max(-40, Math.min(30, (pay + dinoFv(A, s.fn) - dinoAdj(A, s.tr).want) / dinoAdj(A, s.tr).want * 200)) >= 45) { delete s.quit; s.low = 0; s.mood = Math.max(s.mood, 45); } }
        if ('rest' in body) { const v = +body.rest ? 1 : 0; if (v && A.rest === 'no') return bad('restno', 409); if (v && dinoUnionNo(D, now)) return bad('unionno', 409); s.rest = v; }
        if ('hol' in body) { const v = +body.hol ? 1 : 0; if (v && A.hol === 'no') return bad('holno', 409); s.hol = v; }
        if ('fn' in body) { const fn = Math.max(0, Math.min(DINO_FN, Math.floor(+body.fn || 0))); if (fn > 0 && !A.food) return bad('foodno', 409); delete s.fs; delete s.fk; if (fn > (s.fn || 0)) s.mood = Math.min(100, (s.mood || 60) + (fn - (s.fn || 0)) * 4); s.fn = fn; if (s.quit && !s.quit.now && 60 + dinoAdj(A, s.tr).mood + Math.max(-40, Math.min(30, (s.pay + dinoFv(A, fn) - dinoAdj(A, s.tr).want) / dinoAdj(A, s.tr).want * 200)) >= 45) { delete s.quit; s.low = 0; s.mood = Math.max(s.mood, 45); } }
        await save(); return json({ ok: true, staff: s }); }
      if (act === 'stop') { const s = D.staff[k]; if (!A || !s) return bad('dino'); s.stop = +body.v ? 1 : 0; if (s.stop) s.stopT = today; await save(); return json({ ok: true, staff: s }); } // 停工／復工
      if (act === 'pleave') { const s = D.staff[k]; if (!A || !s) return bad('dino'); s.pl = s.pl || []; if (s.pl.includes(today)) return bad('pldup', 409); s.pl.push(today); s.mood = Math.min(100, (s.mood || 60) + 8); await save(); return json({ ok: true, staff: s }); } // 今天放有薪假
      if (act === 'cut') { const s = D.staff[k]; if (!A || !s) return bad('dino'); // 扣薪：違反勞基法第 22、26 條，可能被勞動檢查罰鍰（第 79 條）
        const T = dinoAdj(A, s.tr), up = Math.random() < (T.grit > 0 ? .75 : T.grit < 0 ? .15 : T.dil > 0 ? .6 : T.dil < 0 ? .25 : .45); // 有的恐龍學到教訓變認真，有的變懶散、之後可能離職
        let u7 = today; for (let i = 0; i < (up ? 7 : 10); i++) u7 = dinoNextDay(u7); s.cx = { t: up ? 'up' : 'down', u: u7 };
        const amt = Math.max(1, Math.round(s.pay / 30)); coins += amt; s.mood = Math.max(0, (s.mood || 60) - (up ? 10 : 25)); s.cutN = (s.cutN || 0) + 1; D.insp = (D.insp || 0) + 1;
        DINO_K.forEach(x => { const o = D.staff[x]; if (o && x !== k) o.mood = Math.max(0, (o.mood || 60) - (D.union ? 6 : 3)); });
        const caught = Math.random() < (D.union ? .6 : .3) + Math.min(.3, (D.insp - 1) * .1); let fine = 0; if (caught) { fine = 200; coins -= fine + amt; } // 被檢查到：罰 2 萬元（200 金幣），扣的錢也要還
        await save(); return json({ ok: true, amt, caught, fine, fx: s.cx.t, coins: Math.max(0, Math.round(coins)) }); }
      if (act === 'gift') { const s = D.staff[k], it = String(body.it || ''); if (!A || !s) return bad('dino'); if (!CROPS[it] || !(inv.items[it] > 0)) return bad('noitem', 409); // 送恐龍吃的：愛吃的心情加很多，一天最多送 2 次
        if (!s.gift || s.gift[0] !== today) s.gift = [today, 0]; if (s.gift[1] >= 2) return bad('giftmax', 409);
        const fav = A.food ? it === A.food : true, d = fav ? (A.food ? 12 : 8) : 5; inv.items[it]--; if (!inv.items[it]) delete inv.items[it]; s.gift[1]++; s.mood = Math.min(100, (s.mood || 60) + d);
        await save(); return json({ ok: true, fav, d, mood: s.mood, left: 2 - s.gift[1], items: inv.items }); }
      if (act === 'reject') { if (!A || D.staff[k] || !D.ind[k]) return bad('dino'); // 不錄取：半天到一天後，會有新的一隻同種恐龍來面試（個性重新隨機）
        D.gone[k] = { day: today, at: now + Math.round((12 + Math.random() * 12) * 3600e3), n: ((D.gone[k] || {}).n || 0), rej: 1 }; delete D.ind[k]; delete D.iv[k]; await save(); return json({ ok: true, at: D.gone[k].at }); }
      if (act === 'fire') { const s = D.staff[k]; if (!A || !s) return bad('dino'); // 解僱：勞基法第 11 條（業務緊縮），沒有預告就給預告期間工資（第 16 條），資遣費（勞工退休金條例第 12 條），欠薪一起結清
        const days = Math.max(0, (Date.parse(today) - Date.parse(s.since)) / 864e5), nd = days >= 365 * 3 ? 30 : days >= 365 ? 20 : days >= 91 ? 10 : 0, notice = Math.round(s.pay / 30 * nd), sev = Math.round(Math.min(6, s.pay * .5 * days / 365 / s.pay * 1) * s.pay), owe = Math.round(D.owe || 0), tot = notice + sev + owe;
        if (body.check) return json({ ok: true, days: Math.round(days), nd, notice, sev, owe, tot });
        if (coins < tot) return bad('nocoin', 409); coins -= tot; D.owe = 0; delete D.staff[k]; D.gone[k] = { day: today, n: ((D.gone[k] || {}).n || 0) + 1, pay: s.pay, fired: 1 }; delete D.ind[k];
        DINO_K.forEach(x => { const o = D.staff[x]; if (o) o.mood = Math.max(0, (o.mood || 60) - (D.union ? 15 : 8)); });
        await save(); return json({ ok: true, notice, sev, owe, tot, coins: Math.max(0, Math.round(coins)) }); }
      if (act === 'gemsell') { const g = String(body.g || ''); let got = 0, n = 0; Object.keys(D.gems).forEach(x => { if (g && x !== g) return; const c = D.gems[x] || 0; if (c > 0 && DINO_GEMS[x]) { got += c * DINO_GEMS[x].v; n += c; delete D.gems[x]; } }); if (!n) return bad('nogem', 409); coins += got; await save(); return json({ ok: true, n, got, coins }); }
      if (act === 'union') { const U = D.union; if (!U || U.st !== 'new') return bad('union', 409); const ans = body.ans;
        if (ans === 'yes' || ans === 'half') { const r = ans === 'yes' ? 1.03 : 1.015; DINO_K.forEach(x => { const s = D.staff[x]; if (s) { s.pay = Math.max(dinoMinW(today), Math.ceil(s.pay * r)); s.mood = Math.min(100, (s.mood || 60) + (ans === 'yes' ? 15 : 6)); } }); U.st = 'ok'; U.ans = ans; U.t2 = now; }
        else if (ans === 'no') { DINO_K.forEach(x => { const s = D.staff[x]; if (s) { s.mood = Math.max(0, (s.mood || 60) - 20); s.rest = 0; } }); U.st = 'angry'; U.until = now + 3 * 864e5; U.ans = 'no'; U.t2 = now; }
        else return bad('ans'); await save(); return json({ ok: true, union: U }); }
      return bad('act'); }
    if (path === 'ranch' && req.method === 'POST') { // 牧場：餵食、收成
      const k = body.k, A = ANIMALS[k]; if (!A) return bad('animal');
      const inv = parseInv(u.inv), r = ranchNorm(inv.ranch, now), a = r[k];
      const moodV = kk => { const m = inv.mood[kk]; return m ? Math.max(0, Math.min(100, m.spa > now ? m.v : m.v - (now - Math.max(m.t, m.spa || 0)) / 3600e3 * 4)) : 50; }, moodSet = (kk, v) => { inv.mood[kk] = { v: Math.max(0, Math.min(100, v)), t: now }; };
      if (body.act === 'wildfeed') { // 餵跑來農場的野生動物
        const w = inv.wild, WL = inv.wildLast; if ((!w || w.k !== k) && WL && WL.k === k && now - WL.t < 300e3) return json({ ok: true, stay: WL.stay, done: 1, fed: WL.need, need: WL.need, used: WL.used }); // 連點兩下：已經決定了，回同樣的結果
        if (!w || w.k !== k || now > w.until) return bad('gone', 409);
        const eat = A.eat.slice().sort((x, y) => (inv.items[y] || 0) - (inv.items[x] || 0)); if (!(inv.items[eat[0]] > 0)) return bad('nofood', 409);
        if (w.fed + 1 >= w.need && (body.quiz === undefined || body.quiz === null)) return bad('needquiz', 409);
        add(inv.items, eat[0], -1); w.fed += 1; let stay = null;
        if (w.fed >= w.need) { const qz = body.quiz === undefined || body.quiz === null ? null : Math.max(0, Math.min(3, Math.floor(+body.quiz || 0))); stay = Math.random() < (qz === null ? WILD_PCT : [0, .4, .6, .8][qz]) && (((r[k] && r[k].n) || 0) < A.cap); if (stay) { r[k] = r[k] || { n: 0, b: [], f: 0, fn: 0, left: 0, by: [] }; r[k].n += 1; inv.ranch = r; moodSet(k, 70); } inv.wild = null; inv.wildLast = { k, stay, t: now, need: w.need, used: eat[0] }; await addLog(db, `${stay ? 'wildstay' : 'wildgo'}:${k}`, u.slot, u.slot); }
        await saveInv(inv); return json({ ok: true, fed: w.fed, need: w.need, stay, used: eat[0] }); }
      if (body.act === 'move') { // 把動物抓到別的柵欄（鴨子要待在水邊不行）
        const i = Math.floor(+body.i), pen = String(body.pen || ''); if (!['chick', 'flock', 'goat', 'cow', 'camel', 'free', 'top', 'nw', 'ne', 'river', 'capy'].includes(pen) || k === 'duck' || (pen === 'capy' && k !== 'capy') || !(i >= 0 && i < 20)) return bad('pen'); // 水豚可以搬到沒有水池的地方，也能放回水邊
        if (!a || !((a.n || 0) + (a.b || []).length > i)) return bad('none', 409); const P = inv.pens[k] = Array.isArray(inv.pens[k]) ? inv.pens[k] : []; while (P.length <= i) P.push(''); P[i] = pen; await saveInv(inv); return json({ ok: true, pens: inv.pens }); }
      if (body.act === 'pet') { if (!a || !a.n) return bad('none', 409); const m0 = moodV(k); if (m0 >= 99.5) return json({ ok: true, mood: 100, full: true }); moodSet(k, m0 + 10); await saveInv(inv); return json({ ok: true, mood: Math.round(moodV(k)), full: moodV(k) >= 99.5 }); }
      if (body.act === 'mm') { // 動物相親：挑同種的兩隻（可以挑毛色、個性），不用錢
        if (!a || a.n < 2) return bad('pair', 409); if (a.pg) return bad('pg', 409);
        const SP = a.s || [], gk = x => x.c + '|' + x.p, cnt = g => g === 'n|' ? a.n - SP.length : SP.filter(x => gk(x) === g).length, pr = v => { const [c, p] = String(v || 'n|').split('|'); return { c: c || 'n', p: p || '' }; }, A1 = pr(body.a), B1 = pr(body.b);
        if ([A1, B1].some(x => (x.c !== 'n' && !MM_COL[x.c]) || (x.p && !MM_TR.includes(x.p)))) return bad('col'); if (gk(A1) === gk(B1) ? cnt(gk(A1)) < 2 : (cnt(gk(A1)) < 1 || cnt(gk(B1)) < 1)) return bad('pair', 409);
        const fee = 0, hit = Math.random() < MM_OK; /* 相親不用錢 */
        if (hit) { const momA = Math.random() < .5, mom = momA ? A1 : B1, dad = momA ? B1 : A1, cols = [A1.c, B1.c].filter(c => c !== 'n'), trs = [A1.p, B1.p].filter(Boolean);
          const c = cols.length && Math.random() < (A1.c === B1.c ? .7 : .45) ? cols[Math.floor(Math.random() * cols.length)] : mmRoll(k), p = trs.length && Math.random() < MM_TRIN ? trs[Math.floor(Math.random() * trs.length)] : Math.random() < MM_TRP ? MM_TR[Math.floor(Math.random() * MM_TR.length)] : '';
          const t = now + MM_PG, md = Math.random() < MM_DYST ? 1 : 0; a.pg = { t, s: now, c, p, mc: mom.c, mp: mom.p, dc: dad.c, dp: dad.p, md }; if (!md && Math.random() < MM_MOMOLD) a.pg.mo = t + MM_OLD0 + Math.random() * MM_OLDR; a.cpl = (Array.isArray(a.cpl) ? a.cpl : []).concat([{ t: now, a: mom.c + '|' + (mom.p || ''), b: dad.c + '|' + (dad.p || '') }]).slice(-6);
          if (Math.random() < MM_DADOLD) a.od = (a.od || []).concat([{ t: now + MM_OLD0 + Math.random() * MM_OLDR, c: dad.c, p: dad.p }]); }
        r[k] = a; inv.ranch = r; await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(inv), u.slot).run();
        return json({ ok: true, hit, fee, coins: u.coins || 0, a: ranchHide({ [k]: a })[k] }); }
      if (!a && body.act !== 'steal' && body.act !== 'help') return bad('none', 409);
      if (body.act === 'feed') { // 用田裡收成的作物餵：每隻大動物吃 1 個，先吃倉庫裡比較多的
        if (a.f) return bad('fed', 409); if (!a.n) return bad('baby', 409);
        const eat = A.eat.slice().sort((x, y) => (inv.items[y] || 0) - (inv.items[x] || 0)); if (eat.reduce((t, c) => t + (inv.items[c] || 0), 0) < a.n) return bad('nofood', 409);
        let need = a.n; const used = {}; eat.forEach(c => { const take = Math.min(need, inv.items[c] || 0); if (take) { add(inv.items, c, -take); used[c] = take; need -= take; } });
        a.f = now; a.fn = a.n; a.left = a.n; a.by = []; inv.ranch = r; moodSet(k, moodV(k) + 10); await saveInv(inv); return json({ ok: true, used }); }
      if (body.act === 'harvest') { if (!a.f) return bad('hungry', 409); if (now < a.f + A.every * 3600e3) return bad('notyet', 409);
        const busy = Math.min(a.fn || 0, (Array.isArray(a.s) ? a.s : []).filter(x => x && x.p === 'busy').length), bonus = Math.floor(a.left * moodV(k) / 100 * .5 + (moodV(k) >= 80 ? .5 : 0)) + busy, n = a.left + bonus; // 心情好產量多；勤勞的每隻多給 1 份
        if (A.prod === 'catseed') { const got = []; for (let i = 0; i < n; i++) { const sd = pickSeed(); add(inv.seeds, sd, 1); got.push(sd); } a.f = 0; a.fn = 0; a.left = 0; a.by = []; inv.ranch = r; const ore = Math.random() < ORE_P ? dinoGem() : null; if (ore) add(inv.dino.gems, ore, 1); await saveInv(inv); return json({ ok: true, prod: A.prod, n, bonus, seeds: got, ore }); }
        add(inv.items, A.prod, n); a.f = 0; a.fn = 0; a.left = 0; a.by = []; inv.ranch = r; inv.seen[A.prod] = 1; const ore = Math.random() < ORE_P ? dinoGem() : null; if (ore) add(inv.dino.gems, ore, 1); await saveInv(inv); return json({ ok: true, prod: A.prod, n, bonus, busy, ore }); }
      if (body.act === 'help') { // 幫家人餵動物：用自己倉庫的作物，拿回作物錢＋謝禮
        const owner = body.owner; if (!SLOTS[owner] || owner === u.slot) return bad('owner');
        const o = await db.prepare('SELECT inv, claimed FROM members WHERE slot = ?').bind(owner).first(); if (!o || !o.claimed) return bad('owner');
        const oi = parseInv(o.inv), orr = ranchNorm(oi.ranch, now), oa = orr[k]; if (!oa || !oa.n) return bad('baby', 409); if (oa.f) return bad('fed', 409);
        const eat = A.eat.slice().sort((x, y) => (inv.items[y] || 0) - (inv.items[x] || 0)); if (eat.reduce((t, c) => t + (inv.items[c] || 0), 0) < oa.n) return bad('nofood', 409);
        let need = oa.n, val = 0; eat.forEach(c => { const take = Math.min(need, inv.items[c] || 0); if (take) { add(inv.items, c, -take); val += take * CROPS[c].p; need -= take; } });
        oa.f = now; oa.fn = oa.n; oa.left = oa.n; oa.by = []; oi.ranch = orr; const tip = val + WATER_TIP;
        statAdd(inv, 'help'); await db.batch([db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(oi), owner), db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), tip, u.slot)]);
        await addLog(db, `rhelp:${k}:${oa.n}`, u.slot, owner); return json({ ok: true, tip });
      }
      if (body.act === 'steal') { // 偷別人牧場的產品：每一輪每人偷一次，最多被偷 4 成
        const owner = body.owner; if (!SLOTS[owner] || owner === u.slot) return bad('owner');
        const o = await db.prepare('SELECT inv FROM members WHERE slot = ?').bind(owner).first(); if (!o) return bad('owner');
        const oi = parseInv(o.inv), orr = ranchNorm(oi.ranch, now), oa = orr[k]; if (!oa || !oa.f) return bad('hungry', 409);
        { const mi = parseInv(u.inv); if ((mi.noSteal || 0) > now) return json({ error: 'caught', wait: Math.ceil((mi.noSteal - now) / 1000) }, 429); } // 剛被看家犬發現：15 秒內不能再偷
        if (now < oa.f + A.every * 3600e3) return bad('notyet', 409); if (oa.by.includes(u.slot)) return bad('again', 409);
        const cap = rStealCap(oa.fn); if (oa.fn - oa.left >= cap) return bad('guarded', 409);
        if (birdOn(oi, 'fukuro', now) && twNight(now) && Math.random() < [.5, .6, .7][bhLv(oi, 'fukuro') - 1]) { birdRep(oi, now).owl++; await db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(oi), owner).run(); await addLog(db, `owl:${A.prod}`, u.slot, owner); return bad('owl', 409); }
        oa.left -= 1; oa.by.push(u.slot); oi.ranch = orr; const me2 = parseInv(u.inv); add(me2.items, A.prod, 1); statAdd(me2, 'steal'); statAdd(oi, 'stolen');
        const byDog = guardSees(owner, now, 'r', oi), seen = byDog, seenBy = byDog ? 'dog' : ''; if (byDog) me2.noSteal = now + 15000; // 獅子聞到的機制取消了，只剩看家犬
        await db.batch([db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(oi), owner), db.prepare('UPDATE members SET inv = ? WHERE slot = ?').bind(JSON.stringify(me2), u.slot)]);
        await addLog(db, `${seen ? 'steal' : 'msteal'}:${A.prod}:1`, u.slot, owner); const raid = await raidAdd(db, now, u.slot, owner, A.prod, 1, seen); return json({ ok: true, got: 1, prod: A.prod, seen, seenBy, raid });
      }
      return bad('action');
    }
    if (path === 'mmbuy' && req.method === 'POST') { // 瑪薩拉消消樂：30 金幣買 5 步
      if ((u.coins || 0) < 30) return bad('nocoin', 409);
      await db.prepare('UPDATE members SET coins = coins - 30 WHERE slot = ? AND coins >= 30').bind(u.slot).run();
      return json({ ok: true, coins: (u.coins || 0) - 30 });
    }
    if (path === 'exch' && req.method === 'POST') { // 積分換金幣
      const n = Math.floor(+body.n || 0), inv = parseInv(u.inv), cost = n * EXCH_RATE; if (!(n >= 1)) return bad('n');
      if (inv.pts < cost) return bad('nopts', 409);
      inv.pts -= cost; await db.prepare('UPDATE members SET inv = ?, coins = coins + ? WHERE slot = ?').bind(JSON.stringify(inv), n, u.slot).run();
      return json({ ok: true, gain: n, pts: inv.pts, coins: (u.coins || 0) + n });
    }
    if (path === 'buy' && req.method === 'POST') { // 商店：全部用金幣買
      const it = SHOP[body.item]; if (!it) return bad('item');
      const inv = parseInv(u.inv), coins = u.coins || 0;
      if (it.kind === 'tool' && (inv.tools[it.k] || 0) >= it.lv) return bad('owned', 409);
      const qn = it.kind === 'seed' ? Math.max(1, Math.min(20, Math.floor(+body.n || 1))) : 1; // 種子可以一次買好幾包
      if (coins < it.cost * qn) return bad('nocoin', 409);
      const pay = () => db.prepare('UPDATE members SET inv = ?, coins = coins - ? WHERE slot = ?').bind(JSON.stringify(inv), it.cost * qn, u.slot).run();
      if (it.kind === 'hire') { // 農場短工：白天才能聘請，現在在長的作物這一輪都不用澆水
        const tz = Number.isFinite(+body.tz) ? +body.tz : 480, h = new Date(now + tz * 60e3).getUTCHours();
        if (h < 8 || h >= 22) return bad('nightwork', 409);
        if ((inv.hire || 0) > now) return bad('hired', 409);
        const own = parsePlots(u.plots); let n = 0; own.forEach(p => { if (p && p.c && now < plotEnd(p) && !p.hw) { p.hw = 1; n++; } });
        const loc = new Date(now + tz * 60e3); loc.setUTCHours(22, 0, 0, 0); inv.hire = loc.getTime() - tz * 60e3; // 做到當天晚上 10 點
        await db.prepare('UPDATE members SET plots = ? WHERE slot = ?').bind(JSON.stringify(own), u.slot).run(); await pay();
        return json({ ok: true, coins: coins - it.cost, n, until: inv.hire });
      }
      if (it.kind === 'deco') { if (inv.deco.own[body.item]) return bad('owned', 409); inv.deco.own[body.item] = 1; inv.deco.sel[it.cat] = it.k; await pay(); return json({ ok: true, coins: coins - it.cost }); }
      if (it.kind === 'animal') { const r = ranchNorm(inv.ranch, now), a = r[it.k] || { n: 0, b: [], f: 0, fn: 0 };
        if (a.n + a.b.length >= ANIMALS[it.k].cap) return bad('full', 409); a.b.push(now); r[it.k] = a; inv.ranch = r; await pay(); return json({ ok: true, coins: coins - it.cost }); }
      if (it.kind === 'fw') return bad('stallonly', 409); /* 煙火只在河邊的花火屋賣 */
      if (it.kind === 'fw') { add(inv.fw, it.k, 1); await pay(); return json({ ok: true, coins: coins - it.cost, n: inv.fw[it.k] }); } // 煙火：放進背包
      if (it.kind === 'mgift') { // 送給瑪妮的禮物：全團只要送一次，瑪妮就會一直留著用（有些衣服還要羊毛）
        if (it.wool && (inv.items.wool || 0) < it.wool) return bad('nowool', 409);
        if (it.cotton && (inv.items.cotton || 0) < it.cotton) return bad('nocotton', 409);
        const r = await db.prepare('INSERT OR IGNORE INTO mgifts (id, slot, ts) VALUES (?, ?, ?)').bind(it.k, u.slot, now).run();
        if (!r.meta || !r.meta.changes) return bad('given', 409);
        if (it.wool) add(inv.items, 'wool', -it.wool); if (it.cotton) add(inv.items, 'cotton', -it.cotton); await pay(); await addLog(db, 'mgift:' + it.k, u.slot, 'mn');
        return json({ ok: true, coins: coins - it.cost });
      }
      if (it.kind === 'seed') add(inv.seeds, it.k, it.n * qn); else if (it.kind === 'tool') inv.tools[it.k] = it.lv; else add(inv.fert, it.k, 1);
      if (it.k === 'spr') { const own = parsePlots(u.plots); own.forEach(p => { if (p && p.c) p.spr = true; }); await db.prepare('UPDATE members SET plots = ? WHERE slot = ?').bind(JSON.stringify(own), u.slot).run(); }
      await pay(); return json({ ok: true, coins: coins - it.cost });
    }

    if (path === 'reset' && req.method === 'POST') {
      if (u.slot !== ADMIN) return bad('forbidden', 403);
      const slot = body.slot; if (!SLOTS[slot] || slot === ADMIN) return bad('slot');
      await db.prepare('UPDATE members SET token = NULL, claimed = 0 WHERE slot = ?').bind(slot).run();
      return json({ ok: true });
    }

    return bad('not-found', 404);
  } catch (e) {
    return bad('server: ' + (e && e.message || e), 500);
  }
}

export default {
  async fetch(request, env, ctx) {
    const u = new URL(request.url);
    if (u.pathname.startsWith('/api/')) {
      const path = u.pathname.slice(5).split('/').filter(Boolean);
      return onRequest({ request, env, params: { path }, waitUntil: p => ctx.waitUntil(p) });
    }
    return env.ASSETS.fetch(request);
  },
};
