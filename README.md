# 微甜菓室 MiuTim Patisserie — 香港手作特色蛋糕小店 React 網站

使用 **React + Vite + 純 CSS + JavaScript** 建置的香港獨立手作蛋糕小店網站，內建三頁獨立更新架構、WhatsApp `wa.me` 落單、每頁專屬 SEO（含 JSON-LD）、`sitemap.xml` 與 `robots.txt`、GTM 預留位及 GA4 `whatsapp_click` dataLayer 事件，並已設定 `vercel.json` 可直接部署到 Vercel 並綁定自訂網址。

## 專案目錄結構（三頁獨立更新設計）

將「內容資料」與「版面元件」分離，日後改文案、改價錢或新增蛋糕只需編輯對應資料檔：

- `src/data/siteConfig.js` — 全站共用設定（店名、自訂網址、WhatsApp 號碼、GTM ID、地址、營業時間）
- `src/data/homeData.js` — **首頁獨立資料**（Hero 文案、特色賣點、精選蛋糕 ID、預訂步驟、客人評價、首頁 SEO）
- `src/data/productsData.js` — **產品頁獨立資料**（分類、蛋糕款式、4 吋/6 吋 HK$ 價錢、食材、甜度、實拍圖路徑、產品頁 SEO）
- `src/data/aboutData.js` — **自我介紹頁獨立資料**（品牌故事、主理人簡介、小店堅持、門市交通、關於頁 SEO）
- `src/pages/HomePage.jsx` + `HomePage.css` — 首頁（含 `Bakery` JSON-LD）
- `src/pages/ProductsPage.jsx` + `ProductsPage.css` — 產品頁（含分類篩選、尺寸即時切價與 `ItemList` + `Product` JSON-LD）
- `src/pages/AboutPage.jsx` + `AboutPage.css` — 自我介紹頁（含 `AboutPage` JSON-LD）
- `src/components/SeoHead.jsx` — 動態更新 `title`、`description`、`canonical`、Open Graph、Twitter Card 與 JSON-LD
- `src/utils/whatsapp.js` — 統一產生 `wa.me` 落單連結與預設繁體中文訊息
- `src/utils/analytics.js` — GTM 自動載入預留機制及 `whatsapp_click` dataLayer 推送

## 本機啟動與測試

```bash
npm install
npm run dev
```

建置正式版本：

```bash
npm run build
npm run preview
```

## 上線前必改清單

1. **換成真實 WhatsApp 號碼**：打開 `src/data/siteConfig.js`，將 `whatsappNumber` 由 `8526542xxxx` 改成真實 8 位香港手機號碼（保留 `852` 前綴），同步更新 `whatsappDisplay`。
2. **換成你的正式自訂網址**：
   - 在 `src/data/siteConfig.js` 更新 `siteUrl`（或於 Vercel 設定環境變數 `VITE_SITE_URL`）。
   - 在 `public/sitemap.xml` 及 `public/robots.txt` 將範例網域換成你的正式網址。
3. **換上實拍蛋糕相片（可選）**：將蛋糕照片放進 `public/images/`，再到 `src/data/productsData.js` 填入 `image: '/images/xxx.jpg'` 即可自動取代預設手繪插畫。

## 部署到 Vercel 並綁定自訂網址

1. 將此資料夾推上 GitHub / GitLab / Bitbucket。
2. 登入 Vercel，點選 **Add New → Project**，匯入該 Repo（Vercel 會自動偵測 Vite，Build Command：`npm run build`，Output Directory：`dist`）。
3. 在 Vercel 專案的 **Settings → Environment Variables** 加入：
   - `VITE_SITE_URL` = 你的正式網址（結尾不要加斜線）
   - `VITE_WHATSAPP_NUMBER` = 你的真實 WhatsApp 號碼（例如 `85265421234`）
   - `VITE_GTM_ID` = 你的 GTM 容器 ID（準備好後填寫，例如 `GTM-XXXXXXX`）
4. 在 **Settings → Domains** 輸入你的自訂網域，按 Vercel 指示到域名商設定 DNS（根網域設 A 記錄，`www` 設 CNAME 記錄），等待 SSL 自動生效即可。
5. `vercel.json` 已設定好 SPA Rewrite，直接開啟 `/products` 或 `/about` 不會出現 404，同時正確回傳 `sitemap.xml` 與 `robots.txt`。

## GTM 接駁與 GA4 `whatsapp_click` 事件設定

全站每一個 WhatsApp 落單按鈕（導覽列、首頁 Hero、精選蛋糕、產品卡片、關於頁、頁尾、浮動按鈕）點擊時，都會透過 `src/utils/analytics.js` 推送以下事件到 `window.dataLayer`：

```js
{
  event: 'whatsapp_click',
  click_location: 'products_card',
  page_path: '/products',
  product_name: '宇治抹茶麻糬巴斯克芝士蛋糕',
  product_size: '4 吋（2–4 人）',
  value: 268,
  currency: 'HKD'
}
```

### 在 GTM 後台接駁 GA4 步驟
1. **建立資料層變數（Variables → User-Defined Variables → Data Layer Variable）**：
   - `click_location`
   - `product_name`
   - `product_size`
   - `value`
   - `currency`
2. **建立觸發條件（Triggers → Custom Event）**：
   - Event name 填寫：`whatsapp_click`
3. **建立代碼（Tags → Google Analytics: GA4 Event）**：
   - Measurement ID 填入你的 GA4 Measurement ID
   - Event Name 填寫：`whatsapp_click`
   - Event Parameters 綁定上述 5 個資料層變數
   - Trigger 選擇剛建立的 `whatsapp_click` 自訂事件
4. 在 Vercel 環境變數填入 `VITE_GTM_ID` 後重新部署，即可用 GTM Preview Mode 驗證。
