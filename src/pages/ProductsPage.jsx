import { useState } from 'react';
import { productsPageData, productsList } from '../data/productsData';
import { siteConfig } from '../data/siteConfig';
import { buildProductOrderMessage } from '../utils/whatsapp';
import SeoHead from '../components/SeoHead';
import CakeArtwork from '../components/CakeArtwork';
import WhatsAppButton from '../components/WhatsAppButton';
import './ProductsPage.css';

function ProductCard({ product }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentSize = product.sizes[selectedIndex] || product.sizes[0];
  const orderMessage = buildProductOrderMessage(
    product.name,
    currentSize.label,
    currentSize.price
  );

  return (
    <article className="product-card">
      <CakeArtwork
        image={product.image}
        name={product.name}
        theme={product.theme}
        badge={product.badge}
      />

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__cat">{product.category}</span>
          <span className="product-card__lead">{product.leadTime}</span>
        </div>

        <h2 className="product-card__title">{product.name}</h2>
        <p className="product-card__en">{product.enName}</p>
        <p className="product-card__desc">{product.shortDesc}</p>

        <div className="product-card__details">
          <div>
            <strong>主要食材：</strong>
            <span>{product.ingredients}</span>
          </div>
          <div className="product-card__sweetness">
            <strong>甜度參考：</strong>
            <span aria-label={`甜度 ${product.sweetness} 滿分 5`}>
              {'●'.repeat(product.sweetness)}
              {'○'.repeat(5 - product.sweetness)}
            </span>
          </div>
        </div>

        {/* 尺寸切換按鈕 */}
        <div className="product-card__sizes" role="group" aria-label={`選擇${product.name}尺寸`}>
          {product.sizes.map((size, idx) => (
            <button
              key={size.label}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`size-pill ${idx === selectedIndex ? 'is-selected' : ''}`}
            >
              <span>{size.label}</span>
              <strong>HK${size.price}</strong>
            </button>
          ))}
        </div>

        <div className="product-card__cta">
          <WhatsAppButton
            label={`WhatsApp 落單 · HK$${currentSize.price}`}
            message={orderMessage}
            location="products_card"
            productName={product.name}
            productSize={currentSize.label}
            price={currentSize.price}
            fullWidth
          />
        </div>
      </div>
    </article>
  );
}

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('全部款式');

  const filteredProducts =
    activeCategory === '全部款式'
      ? productsList
      : productsList.filter((item) => item.category === activeCategory);

  const productsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: productsPageData.header.title,
    url: `${siteConfig.siteUrl}/products`,
    itemListElement: productsList.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.name,
        description: product.shortDesc,
        category: product.category,
        brand: {
          '@type': 'Brand',
          name: siteConfig.brandName,
        },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'HKD',
          lowPrice: Math.min(...product.sizes.map((s) => s.price)),
          highPrice: Math.max(...product.sizes.map((s) => s.price)),
          availability: 'https://schema.org/InStock',
        },
      },
    })),
  };

  return (
    <>
      <SeoHead
        title={productsPageData.seo.title}
        description={productsPageData.seo.description}
        path={productsPageData.seo.path}
        jsonLd={productsJsonLd}
      />

      <section className="products-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{productsPageData.header.eyebrow}</span>
            <h1 className="section-title">{productsPageData.header.title}</h1>
            <p className="section-subtitle">{productsPageData.header.subtitle}</p>
          </div>

          <div className="category-tabs" role="tablist" aria-label="蛋糕分類篩選">
            {productsPageData.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`category-tab ${activeCategory === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section products-list-section">
        <div className="container">
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="products-notice">
            <p>{productsPageData.notice}</p>
            <WhatsAppButton
              label="查詢急單／8 吋／散水餅"
              message="你好！我想查詢急單、8 吋派對蛋糕或者散水切件訂製～"
              location="products_custom_inquiry"
              variant="outline"
            />
          </div>
        </div>
      </section>
    </>
  );
}
