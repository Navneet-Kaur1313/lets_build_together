import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import SeoHead from '../components/SeoHead';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingConnect from '../components/FloatingConnect';
import { ArrowRightIcon, CloseIcon } from '../components/Icons';

const GALLERY_IMAGES = [
  '/images/hero-home.jpg',
  '/images/service-kitchen.jpg',
  '/images/service-construction.jpg',
  '/images/service-drywall.jpg',
  '/images/service-cabinets.jpg',
  '/images/gallery-bathroom.jpg',
  '/images/service-snow.jpg',
  '/images/n_land.webp'
];

export default function Gallery() {
  const { t } = useTranslation();
  const { lang = 'en' } = useParams();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filters = t('galleryPage.filters', { returnObjects: true }) || {};
  const rawItems = t('galleryPage.items', { returnObjects: true }) || [];
  const items = rawItems.map((item, idx) => ({
    ...item,
    image: GALLERY_IMAGES[idx % GALLERY_IMAGES.length]
  }));

  const visible = activeFilter === 'all' ? items : items.filter((item) => item.category === activeFilter);

  return (
    <>
      <SeoHead title={`${t('galleryPage.title')} | ${t('brand')}`} />
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">{t('galleryPage.eyebrow')}</span>
          <h1 className="page-hero__title">{t('galleryPage.title')}</h1>
          <p className="page-hero__subtitle">{t('galleryPage.subtitle')}</p>
        </div>
      </section>

      <main className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Gallery filter">
            {Object.entries(filters).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeFilter === key}
                className={`filter-pill ${activeFilter === key ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <motion.div className="gallery-grid" layout>
            <AnimatePresence mode="popLayout">
              {visible.map((item) => (
                <motion.button
                  type="button"
                  key={item.title}
                  className="gallery-card"
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => setSelected(item)}
                >
                  <div className="gallery-card__img">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <div className="gallery-card__meta">
                    <div className="gallery-card__loc">{item.location}</div>
                    <div className="gallery-card__title">{item.title}</div>
                    <p className="gallery-card__desc">{item.desc}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          <div
            className="broker-panel"
            style={{ marginTop: 64, gridTemplateColumns: '1fr auto', padding: '38px 44px' }}
          >
            <div>
              <h2 className="section-title section-title--light" style={{ fontSize: '1.8rem', marginBottom: 6 }}>
                {t('galleryPage.ctaTitle')}
              </h2>
              <p className="section-subtitle section-subtitle--light">{t('owner.company')}</p>
            </div>
            <Link to={`/${lang}/quote`} className="btn btn--primary">
              <span>{t('galleryPage.ctaBtn')}</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </main>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="lightbox__dialog"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox__close"
                aria-label="Close preview"
                onClick={() => setSelected(null)}
              >
                <CloseIcon size={20} />
              </button>
              <img src={selected.image} alt={selected.title} className="lightbox__img" />
              <div className="lightbox__body">
                <div className="gallery-card__loc">{selected.location}</div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>{selected.title}</h3>
                <p style={{ color: 'var(--ink-muted)' }}>{selected.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
      <FloatingConnect />
    </>
  );
}
