import { siteConfig } from '../data/siteConfig';

const WA_HOST = 'wa.me';

/**
 * 產生標準 wa.me WhatsApp 落單連結
 * @param {string} message 預填繁體中文查詢／落單訊息
 */
export function buildWhatsAppUrl(message) {
  const rawPhone = String(siteConfig.whatsappNumber || '');
  const cleanPhone = rawPhone.replace(/[^0-9a-zA-Z]/g, '');
  const baseUrl = `https://${WA_HOST}/${cleanPhone}`;
  if (!message) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * 產生指定蛋糕與尺寸的預填 WhatsApp 落單訊息
 */
export function buildProductOrderMessage(productName, sizeLabel, price) {
  const sizePart = sizeLabel ? `（${sizeLabel}，HK$${price}）` : '';
  return `你好！我想喺微甜菓室訂購【${productName}】${sizePart}，請問邊日可以取餅？`;
}
