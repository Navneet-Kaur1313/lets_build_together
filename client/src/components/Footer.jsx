import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitch from './LanguageSwitch';
import { PhoneIcon, MailIcon, MapPinIcon, MapleLeafIcon } from './Icons';

export default function Footer() {
  const { t } = useTranslation();
  const { lang = 'en' } = useParams();
  const services = t('services.list', { returnObjects: true }) || [];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-lockup">
            <img src="/images/brand-mark.jpg" alt="" className="footer-lockup__mark" />
            <div>
              <div className="footer-lockup__name">{t('brand')}</div>
              <div className="footer-lockup__sub">Construisons Ensemble · {t('tagline')}</div>
            </div>
          </div>
          <p className="footer-brand__desc">{t('footer.description')}</p>
          <div className="footer-canadian-tag">
            <MapleLeafIcon size={13} />
            <span>{t('footer.location')}</span>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">{t('footer.quickLinks')}</h4>
          <ul className="footer-links">
            <li><Link to={`/${lang}`}>{t('nav.home')}</Link></li>
            <li><Link to={`/${lang}/gallery`}>{t('nav.gallery')}</Link></li>
            <li><Link to={`/${lang}/quote`}>{t('nav.quote')}</Link></li>
            <li><Link to={`/${lang}/broker`}>{t('nav.broker')}</Link></li>
            <li><Link to={`/${lang}/login`}>{t('footer.ownerPortal')}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">{t('footer.servicesTitle')}</h4>
          <ul className="footer-links">
            {services.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link to={`/${lang}/quote?service=${encodeURIComponent(s.title)}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">{t('footer.contactTitle')}</h4>
          <div className="footer-contact-list">
            <a href="tel:+16477131806" className="footer-contact-item">
              <PhoneIcon size={15} />
              <span>+1 647-713-1806</span>
            </a>
            <a href="mailto:letsbuildtogether.services@gmail.com" className="footer-contact-item">
              <MailIcon size={15} />
              <span>letsbuildtogether.services@gmail.com</span>
            </a>
            <div className="footer-contact-item">
              <MapPinIcon size={15} />
              <span>Laval &amp; Montreal, QC</span>
            </div>
          </div>
          <div className="footer-lang-wrap">
            <LanguageSwitch compact />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <span>© 2026 Let's Build Together / Construisons Ensemble — {t('footer.rights')}</span>
          <span className="footer-bottom__meta">English · Français · ਪੰਜਾਬੀ</span>
        </div>
      </div>
    </footer>
  );
}
