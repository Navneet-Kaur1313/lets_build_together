import { Link, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SeoHead from '../components/SeoHead';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CheckIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons';

export default function ThankYou() {
  const { t } = useTranslation();
  const { lang = 'en' } = useParams();
  const location = useLocation();
  const state = location.state || {};
  const type = state.type || 'quote';
  const refId = state.refId || `LBT-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  const subtitle =
    type === 'broker'
      ? t('thankYou.subtitleBroker')
      : type === 'contact'
        ? t('thankYou.subtitleContact')
        : t('thankYou.subtitleQuote');

  return (
    <>
      <SeoHead title={`${t('thankYou.title')} | ${t('brand')}`} />
      <Navbar />

      <main className="center-page">
        <motion.div
          className="thankyou-card"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <motion.div
            className="thankyou-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 16 }}
          >
            <CheckIcon size={34} />
          </motion.div>

          <div className="eyebrow" style={{ justifyContent: 'center' }}>{t('thankYou.eyebrow')}</div>
          <h1 style={{ fontSize: '2.1rem', marginBottom: 12 }}>{t('thankYou.title')}</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: '1.02rem' }}>{subtitle}</p>

          <div className="ref-box">
            <span>{t('thankYou.refLabel')}:</span>
            <strong>{refId}</strong>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 12 }}>
            <a href="tel:+16477131806" className="btn btn--primary">
              <PhoneIcon size={16} />
              <span>{t('thankYou.callOwner')}</span>
            </a>
            <a
              href="https://wa.me/16477131806"
              target="_blank"
              rel="noreferrer"
              className="btn btn--whatsapp"
            >
              <WhatsAppIcon size={16} />
              <span>{t('thankYou.whatsapp')}</span>
            </a>
            <Link to={`/${lang}`} className="btn btn--outline">
              {t('thankYou.backHome')}
            </Link>
          </div>

          {state.mode === 'demo' && <div className="demo-note">{t('thankYou.noteDemo')}</div>}
        </motion.div>
      </main>

      <Footer />
    </>
  );
}
