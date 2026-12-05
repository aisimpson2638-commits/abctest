import { aboutData } from '../data/aboutData';
import { siteConfig } from '../data/siteConfig';
import SeoHead from '../components/SeoHead';
import WhatsAppButton from '../components/WhatsAppButton';
import './AboutPage.css';

export default function AboutPage() {
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: aboutData.seo.title,
    description: aboutData.seo.description,
    url: `${siteConfig.siteUrl}/about`,
    mainEntity: {
      '@type': 'Bakery',
      name: siteConfig.fullName,
      url: siteConfig.siteUrl,
      telephone: `+${siteConfig.whatsappNumber}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.district,
        addressRegion: siteConfig.address.region,
        addressCountry: siteConfig.address.country,
      },
    },
  };

  return (
    <>
      <SeoHead
        title={aboutData.seo.title}
        description={aboutData.seo.description}
        path={aboutData.seo.path}
        jsonLd={aboutJsonLd}
      />

      <section className="about-hero">
        <div className="container about-hero__inner">
          <span className="section-eyebrow">{aboutData.hero.eyebrow}</span>
          <h1 className="about-hero__title">{aboutData.hero.title}</h1>
          <p className="about-hero__lead">{aboutData.hero.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container founder-grid">
          <div className="founder-card">
            <div className="founder-card__avatar" aria-hidden="true">
              🧁
            </div>
            <h2>{aboutData.founder.name}</h2>
            <p className="founder-card__role">{aboutData.founder.role}</p>
            <blockquote className="founder-card__quote">{aboutData.founder.quote}</blockquote>
          </div>

          <div className="founder-story">
            {aboutData.founder.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">OUR PROMISE</span>
            <h2 className="section-title">小店的三個堅持</h2>
          </div>

          <div className="values-grid">
            {aboutData.values.map((val) => (
              <article key={val.number} className="value-card">
                <span className="value-card__num">{val.number}</span>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container visit-card">
          <div className="visit-card__info">
            <span className="section-eyebrow">{aboutData.visitSection.eyebrow}</span>
            <h2>{aboutData.visitSection.title}</h2>
            <dl className="visit-list">
              <div>
                <dt>大坑門市地址</dt>
                <dd>{siteConfig.address.street}</dd>
              </div>
              <div>
                <dt>前往方法</dt>
                <dd>{aboutData.visitSection.transport}</dd>
              </div>
              <div>
                <dt>送貨安排</dt>
                <dd>{aboutData.visitSection.deliveryInfo}</dd>
              </div>
              <div>
                <dt>WhatsApp 落單</dt>
                <dd>{siteConfig.whatsappDisplay}</dd>
              </div>
            </dl>

            <WhatsAppButton
              label="WhatsApp 聯絡店主查詢"
              message={aboutData.visitSection.whatsappMessage}
              location="about_visit_section"
              variant="solid"
            />
          </div>

          <div className="visit-card__hours">
            <h3>營業時間</h3>
            <ul>
              {siteConfig.openingHours.map((row) => (
                <li key={row.days}>
                  <span>{row.days}</span>
                  <strong>{row.time}</strong>
                </li>
              ))}
            </ul>
            <p className="visit-card__note">{siteConfig.pickupNote}</p>
          </div>
        </div>
      </section>
    </>
  );
}
