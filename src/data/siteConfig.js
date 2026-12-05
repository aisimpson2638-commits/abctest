/**
 * 全站共用設定檔
 * 日後上線自訂網址、更改真實 WhatsApp 號碼、或接駁 GTM，
 * 只需要修改此檔案（或於 Vercel 設定環境變數）。
 */
export const siteConfig = {
  brandName: '微甜菓室',
  brandEn: 'MiuTim Patisserie',
  fullName: '微甜菓室 MiuTim Patisserie',
  tagline: '香港大坑小巷 · 每日低糖手作特色蛋糕',
  // 上線自訂網址後，可於 Vercel 設定 VITE_SITE_URL，或直接改此處預設值
  siteUrl: (import.meta.env.VITE_SITE_URL || 'https://example.com').replace(/\/$/, ''),
  // WhatsApp 號碼（純數字，852 開頭；將 xxxx 改為真實 4 位數字即可）
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '8526542xxxx',
  whatsappDisplay: '852-6542xxxx',
  // GTM 容器 ID 預留位（例：GTM-XXXXXXX），填入後自動載入
  gtmId: import.meta.env.VITE_GTM_ID || '',
  instagramHandle: '@miutim.patisserie',
  email: 'hello@miutim-cake.example',
  address: {
    street: '香港大坑蓮花宮東街 18 號地舖（近天后港鐵站 B 出口步行 6 分鐘）',
    district: '大坑',
    region: '香港島',
    country: 'HK',
  },
  openingHours: [
    { days: '星期二至五', time: '12:00 – 19:30' },
    { days: '星期六、日及公眾假期', time: '11:30 – 20:00' },
    { days: '星期一', time: '休息（專心研發新口味）' },
  ],
  pickupNote: '原個蛋糕請提早最少 2 日經 WhatsApp 預訂；每日中午 12:30 起供應限量切件。',
  priceRange: 'HK$258 – HK$468',
};
