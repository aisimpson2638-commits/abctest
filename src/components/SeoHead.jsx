import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

function upsertMeta(selector, attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * 每頁獨立 SEO 元件：
 * 動態更新 title、meta description、canonical、Open Graph、Twitter Card 與 JSON-LD
 */
export default function SeoHead({
  title,
  description,
  path = '/',
  ogType = 'website',
  ogImage = '',
  jsonLd = null,
}) {
  useEffect(() => {
    const cleanPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${siteConfig.siteUrl}${cleanPath || '/'}`;
    const resolvedOgImage = ogImage || `${siteConfig.siteUrl}/favicon.svg`;

    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'zh_HK');
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', siteConfig.fullName);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedOgImage);

    // Twitter Card
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    // JSON-LD 結構化資料
    const scriptId = 'page-json-ld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }
    if (jsonLd) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const toRemove = document.getElementById(scriptId);
      if (toRemove) {
        toRemove.remove();
      }
    };
  }, [title, description, path, ogType, ogImage, jsonLd]);

  return null;
}
