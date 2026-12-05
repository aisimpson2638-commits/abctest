/**
 * 產品頁獨立內容資料檔
 * 日後要新增蛋糕、改價錢、下架款式或加上實拍相片 (image)，只需編輯此檔案。
 */
export const productsPageData = {
  seo: {
    title: '手作蛋糕款式及價目表｜微甜菓室 MiuTim Patisserie',
    description:
      '瀏覽微甜菓室全線手作蛋糕：宇治抹茶麻糬巴斯克、開心果雙重脆脆、大甲芋泥戚風、靜岡白桃茉莉花茶及法芙娜朱古力蛋糕，提供 4 吋及 6 吋尺寸，WhatsApp 即時預訂。',
    path: '/products',
  },
  header: {
    eyebrow: 'OUR CAKES',
    title: '手作特色蛋糕系列',
    subtitle: '每款均為落單後新鮮製作，附送精美蛋糕盒、刀叉及手寫朱古力生日牌一個。',
  },
  categories: ['全部款式', '巴斯克芝士', '日式戚風', '朱古力控', '季節限定'],
  notice:
    '溫馨提示：所有原個蛋糕需提早最少 2 日預訂；如急單或需 8 吋派對尺寸／散水切件，歡迎直接 WhatsApp 查詢。',
};

export const productsList = [
  {
    id: 'uji-matcha-mochi-basque',
    name: '宇治抹茶麻糬巴斯克芝士蛋糕',
    enName: 'Uji Matcha Mochi Basque Cheesecake',
    category: '巴斯克芝士',
    badge: '人氣 No.1',
    theme: 'matcha',
    // 日後換成實拍圖時，將相片放入 public/images/ 並填寫例如 '/images/matcha-basque.jpg'
    image: '',
    shortDesc: '小山園若竹抹茶配半熟流心芝士，夾層藏住手打軟糯北海道牛奶麻糬，微苦回甘。',
    ingredients: '日本小山園抹茶粉、法國忌廉芝士、日本蛋、手作牛奶麻糬',
    sweetness: 2, // 1-5
    leadTime: '提早 2 日預訂',
    sizes: [
      { label: '4 吋（2–4 人）', price: 268 },
      { label: '6 吋（6–8 人）', price: 428 },
    ],
  },
  {
    id: 'pistachio-crunch-basque',
    name: '開心果雙重脆脆巴斯克',
    enName: 'Sicilian Pistachio Crunch Basque',
    category: '巴斯克芝士',
    badge: '店主推介',
    theme: 'pistachio',
    image: '',
    shortDesc: '100% 意大利西西里開心果醬打入芝士糊，配自家焦糖開心果脆底，濃郁堅果香氣。',
    ingredients: '西西里開心果醬、自家烘烤開心果碎、法國忌廉芝士、法式薄脆',
    sweetness: 2,
    leadTime: '提早 2 日預訂',
    sizes: [
      { label: '4 吋（2–4 人）', price: 298 },
      { label: '6 吋（6–8 人）', price: 468 },
    ],
  },
  {
    id: 'taro-mochi-chiffon',
    name: '大甲芋泥麻糬黑糖戚風',
    enName: 'Taro Mochi Brown Sugar Chiffon',
    category: '日式戚風',
    badge: '長輩最愛',
    theme: 'taro',
    image: '',
    shortDesc: '每日新鮮蒸壓綿密大甲芋泥，配鬆軟沖繩黑糖戚風及輕盈日本鮮忌廉，入口即化。',
    ingredients: '台灣大甲芋頭、沖繩黑糖、日本北海道淡忌廉、手作鮮奶麻糬',
    sweetness: 2,
    leadTime: '提早 2 日預訂',
    sizes: [
      { label: '4 吋（2–4 人）', price: 258 },
      { label: '6 吋（6–8 人）', price: 418 },
    ],
  },
  {
    id: 'peach-jasmine-chiffon',
    name: '靜岡白桃茉莉花茶戚風',
    enName: 'White Peach & Jasmine Tea Chiffon',
    category: '季節限定',
    badge: '清新低糖',
    theme: 'peach',
    image: '',
    shortDesc: '冷泡 18 小時茉莉花茶打發鮮忌廉，夾滿清甜多汁白桃果肉，花香與果香平衡清爽。',
    ingredients: '台灣茉莉花茶葉、時令白桃、日本低筋麵粉、北海道忌廉',
    sweetness: 1,
    leadTime: '提早 2 日預訂',
    sizes: [
      { label: '4 吋（2–4 人）', price: 268 },
      { label: '6 吋（6–8 人）', price: 438 },
    ],
  },
  {
    id: 'valrhona-salted-caramel',
    name: '70% 法芙娜海鹽焦糖朱古力蛋糕',
    enName: '70% Valrhona Salted Caramel Chocolate',
    category: '朱古力控',
    badge: '濃郁之選',
    theme: 'chocolate',
    image: '',
    shortDesc: '法國 Valrhona 70% 黑朱古力甘納許配鹽之花焦糖流心，苦甜交織，層次深邃。',
    ingredients: '法國 Valrhona 70% 黑朱古力、法國鹽之花、自家熬煮焦糖、法國牛油',
    sweetness: 3,
    leadTime: '提早 2 日預訂',
    sizes: [
      { label: '4 吋（2–4 人）', price: 278 },
      { label: '6 吋（6–8 人）', price: 448 },
    ],
  },
  {
    id: 'hojicha-chestnut-montblanc',
    name: '京都焙茶栗子蒙布朗戚風',
    enName: 'Kyoto Hojicha Chestnut Mont Blanc',
    category: '季節限定',
    badge: '秋冬限定',
    theme: 'hojicha',
    image: '',
    shortDesc: '炭燒京都焙茶忌廉包覆鬆軟戚風，頂層擠上法國栗子蓉與糖漬栗子，溫潤醇厚。',
    ingredients: '京都炭燒焙茶粉、法國栗子蓉、糖漬栗子粒、日本鮮忌廉',
    sweetness: 2,
    leadTime: '提早 3 日預訂',
    sizes: [
      { label: '4 吋（2–4 人）', price: 278 },
      { label: '6 吋（6–8 人）', price: 448 },
    ],
  },
];
