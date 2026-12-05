import { siteConfig } from '../data/siteConfig';

/**
 * 確保 window.dataLayer 已初始化
 */
export function ensureDataLayer() {
  if (typeof window === 'undefined') return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

/**
 * 動態載入 GTM（當使用者在 .env 或 Vercel 設定 VITE_GTM_ID=GTM-XXXXXXX 時自動啟用）
 * 若尚未填寫 GTM ID，則僅保留 dataLayer 事件推送，不會報錯。
 */
export function initGTM() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  ensureDataLayer();

  const gtmId = (siteConfig.gtmId || '').trim();
  if (!gtmId || !gtmId.startsWith('GTM-')) return;
  if (document.getElementById('gtm-script-loader')) return;

  window.dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js',
  });

  const script = document.createElement('script');
  script.id = 'gtm-script-loader';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);
}

/**
 * 推送 GA4 / GTM 自訂事件：whatsapp_click
 *
 * 在 GTM 中設定：
 * 1. 觸發條件 (Trigger)：自訂事件 (Custom Event) -> 事件名稱填 `whatsapp_click`
 * 2. 代碼 (Tag)：Google Analytics: GA4 事件 -> 事件名稱填 `whatsapp_click`
 *    可綁定的資料層變數 (DLV)：click_location, product_name, product_size, value, currency, page_path
 */
export function trackWhatsAppClick({
  location = 'unknown',
  productName = '一般查詢',
  productSize = '',
  price = 0,
  pagePath = '',
} = {}) {
  const dataLayer = ensureDataLayer();
  const currentPath =
    pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/');

  const payload = {
    event: 'whatsapp_click',
    click_location: location,
    page_path: currentPath,
    product_name: productName,
    product_size: productSize,
    value: Number(price) || 0,
    currency: 'HKD',
  };

  dataLayer.push(payload);

  if (import.meta.env.DEV) {
    // 開發模式於 Console 顯示，方便即時驗證事件觸發
    // eslint-disable-next-line no-console
    console.info('[dataLayer push] whatsapp_click:', payload);
  }
}
