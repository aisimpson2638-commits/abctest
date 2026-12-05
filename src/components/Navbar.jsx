import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import WhatsAppButton from './WhatsAppButton';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__logo" aria-hidden="true">
            🍰
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-zh">{siteConfig.brandName}</span>
            <span className="navbar__brand-en">{siteConfig.brandEn}</span>
          </span>
        </Link>

        <button
          type="button"
          className={`navbar__toggle ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="切換導覽選單"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__nav ${menuOpen ? 'is-open' : ''}`} aria-label="主導覽列">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
          >
            首頁
          </NavLink>
          <NavLink
            to="/products"
            onClick={closeMenu}
            className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
          >
            蛋糕款式
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}
          >
            關於我們
          </NavLink>

          <div className="navbar__cta">
            <WhatsAppButton
              label="WhatsApp 落單"
              message="你好！我想查詢微甜菓室嘅蛋糕預訂～"
              location="navbar"
              variant="compact"
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
