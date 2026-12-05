import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import WhatsAppButton from './WhatsAppButton';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col">
          <h3 className="footer__brand">{siteConfig.brandName}</h3>
          <p className="footer__en">{siteConfig.brandEn}</p>
          <p className="footer__desc">{siteConfig.pickupNote}</p>
          <WhatsAppButton
            label={`WhatsApp ${siteConfig.whatsappDisplay}`}
            message="你好！我想查詢微甜菓室嘅蛋糕預訂～"
            location="footer"
            variant="compact"
          />
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">網站導覽</h4>
          <ul className="footer__links">
            <li>
              <Link to="/">首頁</Link>
            </li>
            <li>
              <Link to="/products">手作蛋糕款式</Link>
            </li>
            <li>
              <Link to="/about">關於微甜菓室</Link>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">大坑門市及營業時間</h4>
          <p className="footer__info">{siteConfig.address.street}</p>
          <ul className="footer__hours">
            {siteConfig.openingHours.map((item) => (
              <li key={item.days}>
                <span>{item.days}</span>
                <span>{item.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} {siteConfig.fullName}. All rights reserved.</p>
          <p>Instagram：{siteConfig.instagramHandle}</p>
        </div>
      </div>
    </footer>
  );
}
