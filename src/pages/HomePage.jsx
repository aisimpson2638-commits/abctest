import { Link } from 'react-router-dom';
import { homeData } from '../data/homeData';
import { productsList } from '../data/productsData';
import { siteConfig } from '../data/siteConfig';
import { buildProductOrderMessage } from '../utils/whatsapp';
import SeoHead from '../components/SeoHead';
import WhatsAppButton from '../components/WhatsAppButton';
import CakeArtwork from '../components/CakeArtwork';
import './HomePage.css';

export default function HomePage() {
  const featuredProducts = homeData.featuredSection.featuredProductIds
    .map((id) => productsList.find((item) => item.id === id))
    .filter(Boolean);

  const bakeryJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: siteConfig.fullName,
    description: homeData.seo.description,
    url: siteConfig.siteUrl,
    telephone: `+${siteConfig.whatsappNumber}`,
    priceRange: siteConfig.priceRange,
    servesCuisine: '香港手作低糖蛋糕、日式戚風、巴斯克芝士蛋糕',
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.district,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '12:00',
        closes: '19:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '11:30',
        closes: '20:00',
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={homeData.seo.title}
        description={homeData.seo.description}
        path={homeData.seo.path}
        jsonLd={bakeryJsonLd}
      />

      {/* Hero 區塊 */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="hero__badge">{homeData.hero.badge}</span>
            <h1 className="hero__title">
              {homeData.hero.titleLine1}
              <br />
              <span>{homeData.hero.titleLine2}</span>
            </h1>
            <p className="hero__desc">{homeData.hero.description}</p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn-primary">
                {homeData.hero.primaryCta}
              </Link>
              <WhatsAppButton
                label={homeData.hero.secondaryCta}
                message={homeData.hero.whatsappMessage}
                location="home_hero"
                variant="outline"
              />
            </div>

            <div className="hero__stats">
              {homeData.hero.stats.map((stat) => (
                <div key={stat.label} className="hero__stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__showcase-card">
              <CakeArtwork
                name="宇治抹茶麻糬巴斯克芝士蛋糕"
                theme="matcha"
                badge="大坑門市每日鮮製"
              />
              <div className="hero__showcase-meta">
                <div>
                  <h3>宇治抹茶麻糬巴斯克</h3>
                  <p>小山園若竹抹茶 · 手打北海道牛奶麻糬</p>
                </div>
                <span className="hero__showcase-price">HK$268 起</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 小店特色 */}
      <section className="section section-warm">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{homeData.highlights.eyebrow}</span>
            <h2 className="section-title">{homeData.highlights.title}</h2>
            <p className="section-subtitle">{homeData.highlights.subtitle}</p>
          </div>

          <div className="highlights-grid">
            {homeData.highlights.items.map((item) => (
              <article key={item.title} className="highlight-card">
                <div className="highlight-card__icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 人氣招牌蛋糕 */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{homeData.featuredSection.eyebrow}</span>
            <h2 className="section-title">{homeData.featuredSection.title}</h2>
            <p className="section-subtitle">{homeData.featuredSection.subtitle}</p>
          </div>

          <div className="featured-grid">
            {featuredProducts.map((product) => {
              const defaultSize = product.sizes[0];
              return (
                <article key={product.id} className="featured-card">
                  <CakeArtwork
                    image={product.image}
                    name={product.name}
                    theme={product.theme}
                    badge={product.badge}
                  />
                  <div className="featured-card__body">
                    <span className="featured-card__category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p className="featured-card__desc">{product.shortDesc}</p>
                    <div className="featured-card__footer">
                      <div className="featured-card__price">
                        <strong>HK${defaultSize.price}</strong>
                        <span>起 / {defaultSize.label}</span>
                      </div>
                      <WhatsAppButton
                        label="WhatsApp 落單"
                        message={buildProductOrderMessage(
                          product.name,
                          defaultSize.label,
                          defaultSize.price
                        )}
                        location="home_featured_card"
                        productName={product.name}
                        productSize={defaultSize.label}
                        price={defaultSize.price}
                        variant="compact"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="featured-more">
            <Link to="/products" className="btn btn-outline">
              查看全部 6 款手作蛋糕及尺寸價目 →
            </Link>
          </div>
        </div>
      </section>

      {/* 預訂流程 */}
      <section className="section section-warm">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{homeData.orderSteps.eyebrow}</span>
            <h2 className="section-title">{homeData.orderSteps.title}</h2>
          </div>

          <div className="steps-grid">
            {homeData.orderSteps.steps.map((item) => (
              <div key={item.step} className="step-card">
                <span className="step-card__num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 客人評價 */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{homeData.reviews.eyebrow}</span>
            <h2 className="section-title">{homeData.reviews.title}</h2>
          </div>

          <div className="reviews-grid">
            {homeData.reviews.items.map((review) => (
              <blockquote key={review.author} className="review-card">
                <p className="review-card__quote">「{review.quote}」</p>
                <footer className="review-card__meta">
                  <strong>{review.author}</strong>
                  <span>訂購：{review.cake}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 底部行動呼籲 */}
      <section className="home-cta">
        <div className="container home-cta__box">
          <div>
            <h2>{homeData.bottomCta.title}</h2>
            <p>{homeData.bottomCta.description}</p>
          </div>
          <WhatsAppButton
            label={homeData.bottomCta.buttonText}
            message={homeData.bottomCta.whatsappMessage}
            location="home_bottom_cta"
            variant="solid"
          />
        </div>
      </section>
    </>
  );
}
