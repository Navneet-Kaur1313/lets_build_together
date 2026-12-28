import { useState, useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import LanguageSwitch from './LanguageSwitch';
import { PhoneIcon, MenuIcon, CloseIcon, MapleLeafIcon } from './Icons';

export default function Navbar() {
  const { t } = useTranslation();
  const { lang = 'en' } = useParams();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const isHome = location.pathname === `/${lang}` || location.pathname === `/${lang}/`;
  const isActive = (path) => location.pathname === `/${lang}${path}`;

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__badge">
            <span className="maple-dot"><MapleLeafIcon size={12} /></span>
            <span>{t('regionBadge')}</span>
          </div>
          <div className="topbar__actions">
            <a href="tel:+16477131806" className="topbar__link">
              <PhoneIcon size={13} />
              <span>+1 647-713-1806</span>
            </a>
            <span className="topbar__divider" />
            <Link to={`/${lang}/login`} className="topbar__link">
              {t('nav.login')}
            </Link>
          </div>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar__inner">
          <Link to={`/${lang}`} className="brand-lockup" aria-label={t('brand')}>
            <img src="/images/brand-mark.jpg" alt="" className="brand-lockup__mark" />
            <div className="brand-lockup__text">
              <span className="brand-lockup__name">{t('brand')}</span>
              <span className="brand-lockup__sub">{t('tagline')}</span>
            </div>
          </Link>

          <nav className="nav-desktop" aria-label="Main navigation">
            <Link to={`/${lang}`} className={`nav-link ${isHome ? 'is-active' : ''}`}>
              {t('nav.home')}
            </Link>
            <Link to={`/${lang}#services`} className="nav-link">
              {t('nav.services')}
            </Link>
            <Link to={`/${lang}/gallery`} className={`nav-link ${isActive('/gallery') ? 'is-active' : ''}`}>
              {t('nav.gallery')}
            </Link>
            <Link to={`/${lang}/broker`} className={`nav-link ${isActive('/broker') ? 'is-active' : ''}`}>
              {t('nav.broker')}
            </Link>
            <Link to={`/${lang}#owner`} className="nav-link">
              {t('nav.contact')}
            </Link>
          </nav>

          <div className="nav-cta-group">
            <LanguageSwitch />
            <Link to={`/${lang}/quote`} className="btn btn--primary btn--sm nav-quote-btn">
              {t('nav.quote')}
            </Link>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="container mobile-drawer__inner">
              <div className="mobile-drawer__lang">
                <LanguageSwitch />
              </div>
              <Link to={`/${lang}`} className="mobile-drawer__link">{t('nav.home')}</Link>
              <Link to={`/${lang}#services`} className="mobile-drawer__link" onClick={() => setMenuOpen(false)}>
                {t('nav.services')}
              </Link>
              <Link to={`/${lang}/gallery`} className="mobile-drawer__link">{t('nav.gallery')}</Link>
              <Link to={`/${lang}/broker`} className="mobile-drawer__link">{t('nav.broker')}</Link>
              <Link to={`/${lang}#owner`} className="mobile-drawer__link" onClick={() => setMenuOpen(false)}>
                {t('nav.contact')}
              </Link>
              <Link to={`/${lang}/login`} className="mobile-drawer__link">{t('nav.login')}</Link>
              <div className="mobile-drawer__buttons">
                <Link to={`/${lang}/quote`} className="btn btn--primary btn--full">
                  {t('nav.quote')}
                </Link>
                <a href="tel:+16477131806" className="btn btn--outline btn--full">
                  <PhoneIcon size={16} />
                  <span>+1 647-713-1806</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
