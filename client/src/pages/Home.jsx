import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SeoHead from '../components/SeoHead';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingConnect from '../components/FloatingConnect';
import CostEstimator from '../components/CostEstimator';
import { submitLead } from '../api';
import {
  ArrowRightIcon,
  AwardIcon,
  BriefcaseIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ReceiptIcon,
  ShieldIcon,
  StarIcon,
  UserCheckIcon,
  WhatsAppIcon
} from '../components/Icons';

const SERVICE_IMAGES = {
  construction: '/images/service-construction.jpg',
  drywall: '/images/service-drywall.jpg',
  kitchen: '/images/service-kitchen.jpg',
  cabinets: '/images/service-cabinets.jpg',
  snow: '/images/service-snow.jpg',
  maintenance: '/images/n_land.webp'
};

const TRUST_ICONS = [ShieldIcon, AwardIcon, ReceiptIcon, UserCheckIcon];

export default function Home() {
  const { t, i18n } = useTranslation();
  const { lang = 'en' } = useParams();
  const navigate = useNavigate();

  const stats = t('hero.stats', { returnObjects: true }) || [];
  const complianceBadges = t('compliance.badges', { returnObjects: true }) || [];
  const trustItems = t('trust.items', { returnObjects: true }) || [];
  const services = t('services.list', { returnObjects: true }) || [];
  const steps = t('process.steps', { returnObjects: true }) || [];
  const testimonials = t('testimonials.items', { returnObjects: true }) || [];
  const brokerPerks = t('brokerBanner.perks', { returnObjects: true }) || [];

  const [contact, setContact] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      const res = await submitLead({
        ...contact,
        source: 'owner',
        language: lang || i18n.language || 'en'
      });
      navigate(`/${lang}/thank-you`, {
        state: { type: 'contact', refId: res.refId, mode: res.mode }
      });
    } catch {
      setError('Could not send your message. Please try calling +1 647-713-1806.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <SeoHead />
      <Navbar />

      <main>
        {/* HERO */}
        <section className="hero" id="hero">
          <div
            className="hero__bg"
            style={{ backgroundImage: "url('/images/hero-home.jpg')" }}
            aria-hidden="true"
          />
          <div className="hero__scrim" aria-hidden="true" />

          <div className="container hero__inner">
            <motion.div
              className="hero__content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              <span className="eyebrow eyebrow--light">{t('hero.eyebrow')}</span>
              <h1 className="hero__title">{t('hero.title')}</h1>
              <p className="hero__subtitle">{t('hero.subtitle')}</p>
              <p className="hero__desc">{t('hero.desc')}</p>

              <div className="hero__cta-row">
                <Link to={`/${lang}/quote`} className="btn btn--primary">
                  <span>{t('hero.cta')}</span>
                  <ArrowRightIcon size={16} />
                </Link>
                <Link to={`/${lang}/broker`} className="btn btn--outline-light">
                  <BriefcaseIcon size={16} />
                  <span>{t('hero.cta2')}</span>
                </Link>
              </div>

              <div className="hero__secondary-links">
                <a href="#owner" className="hero__text-link">
                  <PhoneIcon size={15} />
                  <span>{t('hero.ctaOwner')}</span>
                </a>
                <a
                  href="/images/LBT_Services_Brochure.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="hero__text-link"
                >
                  <span>{t('hero.brochure')}</span>
                  <ArrowRightIcon size={14} />
                </a>
              </div>
            </motion.div>

            {/* Right Quick-Action Intake Card */}
            <motion.div
              className="hero__card"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            >
              <div className="hero__card-head">
                <span className="hero__card-title">{t('contact.quick')}</span>
                <span className="live-pill">24/7</span>
              </div>

              <div className="hero__quick-grid">
                <Link to={`/${lang}/quote`} className="quick-action-tile">
                  <div className="quick-action-tile__left">
                    <span className="quick-action-tile__icon"><ReceiptIcon size={18} /></span>
                    <div>
                      <div className="quick-action-tile__title">{t('hero.cta')}</div>
                      <div className="quick-action-tile__meta">{t('quotePage.eyebrow')}</div>
                    </div>
                  </div>
                  <ArrowRightIcon size={16} />
                </Link>

                <Link to={`/${lang}/broker`} className="quick-action-tile">
                  <div className="quick-action-tile__left">
                    <span className="quick-action-tile__icon"><BriefcaseIcon size={18} /></span>
                    <div>
                      <div className="quick-action-tile__title">{t('brokerPage.title')}</div>
                      <div className="quick-action-tile__meta">{t('brokerPage.eyebrow')}</div>
                    </div>
                  </div>
                  <ArrowRightIcon size={16} />
                </Link>

                <a href="tel:+16477131806" className="quick-action-tile">
                  <div className="quick-action-tile__left">
                    <span className="quick-action-tile__icon"><PhoneIcon size={18} /></span>
                    <div>
                      <div className="quick-action-tile__title">{t('owner.callBtn')}</div>
                      <div className="quick-action-tile__meta">+1 647-713-1806</div>
                    </div>
                  </div>
                  <ArrowRightIcon size={16} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* STATS STRIP */}
        <section className="stats-strip" aria-label="Company highlights">
          <div className="container stats-grid">
            {stats.map((s, idx) => (
              <motion.div
                key={idx}
                className="stat-item"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <span className="stat-item__value">{s.value}</span>
                <span className="stat-item__label">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* QUEBEC & CANADIAN COMPLIANCE STRIP */}
        <section className="compliance-strip" aria-label={t('compliance.title')}>
          <div className="container">
            <div className="compliance-grid">
              {complianceBadges.map((b, idx) => (
                <div key={idx} className="compliance-item">
                  <span className="compliance-code">{b.code}</span>
                  <div>
                    <div className="compliance-title">{b.title}</div>
                    <div className="compliance-sub">{b.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRUST / CANADIAN STANDARDS */}
        <section className="section">
          <div className="container">
            <motion.div
              className="section-head section-head--center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow">{t('trust.eyebrow')}</span>
              <h2 className="section-title">{t('trust.title')}</h2>
              <p className="section-subtitle">{t('trust.subtitle')}</p>
            </motion.div>

            <div className="trust-grid">
              {trustItems.map((item, idx) => {
                const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
                return (
                  <motion.div
                    key={idx}
                    className="trust-card"
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                  >
                    <div className="trust-card__icon">
                      <Icon size={22} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section section--white" id="services">
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow">{t('services.eyebrow')}</span>
              <h2 className="section-title">{t('services.title')}</h2>
              <p className="section-subtitle">{t('services.subtitle')}</p>
            </motion.div>

            <div className="services-grid">
              {services.map((service, idx) => (
                <motion.article
                  key={service.id}
                  className="service-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.48, delay: (idx % 3) * 0.08 }}
                >
                  <div className="service-card__media">
                    <img
                      src={SERVICE_IMAGES[service.id] || '/images/service-construction.jpg'}
                      alt={service.title}
                      loading="lazy"
                    />
                    <span className="service-card__tag">{service.tag}</span>
                  </div>
                  <div className="service-card__body">
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                    {Array.isArray(service.features) && (
                      <ul className="service-features">
                        {service.features.map((feat, i) => (
                          <li key={i}>
                            <CheckIcon size={14} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link
                      to={`/${lang}/quote?service=${encodeURIComponent(service.title)}`}
                      className="service-card__link"
                    >
                      <span>{t('services.learnMore')}</span>
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE CAD COST ESTIMATOR */}
        <CostEstimator />

        {/* PROCESS */}
        <section className="section">
          <div className="container">
            <motion.div
              className="section-head section-head--center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow">{t('process.eyebrow')}</span>
              <h2 className="section-title">{t('process.title')}</h2>
              <p className="section-subtitle">{t('process.subtitle')}</p>
            </motion.div>

            <div className="process-grid">
              {steps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  className="process-step"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="process-step__num">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* BROKER PARTNERSHIP BANNER */}
        <section className="section section--white">
          <div className="container">
            <motion.div
              className="broker-panel"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55 }}
            >
              <div>
                <span className="eyebrow eyebrow--light">{t('brokerBanner.eyebrow')}</span>
                <h2 className="section-title section-title--light">{t('brokerBanner.title')}</h2>
                <p className="section-subtitle section-subtitle--light" style={{ marginBottom: 28 }}>
                  {t('brokerBanner.desc')}
                </p>
                <Link to={`/${lang}/broker`} className="btn btn--primary">
                  <BriefcaseIcon size={16} />
                  <span>{t('brokerBanner.cta')}</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </div>

              <ul className="broker-perks">
                {brokerPerks.map((perk, idx) => (
                  <li key={idx}>
                    <CheckIcon size={17} />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* CLIENT & BROKER TESTIMONIALS */}
        <section className="section">
          <div className="container">
            <motion.div
              className="section-head section-head--center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.48 }}
            >
              <span className="eyebrow">{t('testimonials.eyebrow')}</span>
              <h2 className="section-title">{t('testimonials.title')}</h2>
              <p className="section-subtitle">{t('testimonials.subtitle')}</p>
            </motion.div>

            <div className="testimonials-grid">
              {testimonials.map((item, idx) => (
                <motion.article
                  key={idx}
                  className="testimonial-card"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="testimonial-stars" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <StarIcon key={i} size={16} />
                    ))}
                  </div>
                  <p className="testimonial-quote">“{item.quote}”</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{item.name.charAt(0)}</div>
                    <div>
                      <div className="testimonial-name">{item.name}</div>
                      <div className="testimonial-role">{item.role}</div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* CONNECT WITH OWNER */}
        <section className="section" id="owner">
          <div className="container">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow">{t('owner.eyebrow')}</span>
              <h2 className="section-title">{t('owner.title')}</h2>
              <p className="section-subtitle">{t('owner.subtitle')}</p>
            </motion.div>

            <div className="owner-grid">
              <motion.div
                className="owner-info-card"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5 }}
              >
                <h3>{t('owner.name')}</h3>
                <p className="owner-info-card__sub">{t('owner.company')}</p>

                <div className="owner-meta-list">
                  <div className="owner-meta-item">
                    <span className="owner-meta-item__icon"><PhoneIcon size={18} /></span>
                    <div>
                      <div className="owner-meta-item__label">{t('owner.phoneLabel')}</div>
                      <a href="tel:+16477131806" className="owner-meta-item__value">+1 647-713-1806</a>
                    </div>
                  </div>
                  <div className="owner-meta-item">
                    <span className="owner-meta-item__icon"><MailIcon size={18} /></span>
                    <div>
                      <div className="owner-meta-item__label">{t('owner.emailLabel')}</div>
                      <a href="mailto:letsbuildtogether.services@gmail.com" className="owner-meta-item__value">letsbuildtogether.services@gmail.com</a>
                    </div>
                  </div>
                  <div className="owner-meta-item">
                    <span className="owner-meta-item__icon"><ClockIcon size={18} /></span>
                    <div>
                      <div className="owner-meta-item__label">{t('owner.hoursLabel')}</div>
                      <div className="owner-meta-item__value">{t('owner.hoursValue')}</div>
                    </div>
                  </div>
                  <div className="owner-meta-item">
                    <span className="owner-meta-item__icon"><MapPinIcon size={18} /></span>
                    <div>
                      <div className="owner-meta-item__label">{t('owner.areasLabel')}</div>
                      <div className="owner-meta-item__value">{t('owner.areasValue')}</div>
                    </div>
                  </div>
                </div>

                <div className="owner-btns">
                  <a href="tel:+16477131806" className="btn btn--primary">
                    <PhoneIcon size={16} />
                    <span>{t('owner.callBtn')}</span>
                  </a>
                  <a
                    href="https://wa.me/16477131806"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--whatsapp"
                  >
                    <WhatsAppIcon size={16} />
                    <span>{t('owner.whatsappBtn')}</span>
                  </a>
                </div>
                <a
                  href="/images/business-card.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="business-card-preview"
                  title="Open Business Card"
                >
                  <img src="/images/business-card.jpg" alt="Let's Build Together Business Card" />
                </a>
              </motion.div>

              <motion.form
                className="form-card"
                onSubmit={handleContactSubmit}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="form-card__title">{t('owner.formTitle')}</h3>
                <p className="form-card__subtitle">{t('owner.formSubtitle')}</p>

                {error && <div className="form-error">{error}</div>}

                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="c-name">{t('contact.name')} *</label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={contact.name}
                      onChange={(e) => setContact({ ...contact, name: e.target.value })}
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="c-phone">{t('contact.phone')}</label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={contact.phone}
                      onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                      placeholder="+1 514-555-0100"
                    />
                  </div>
                  <div className="field field--full">
                    <label htmlFor="c-email">{t('contact.email')} *</label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={contact.email}
                      onChange={(e) => setContact({ ...contact, email: e.target.value })}
                      placeholder="name@email.com"
                    />
                  </div>
                  <div className="field field--full">
                    <label htmlFor="c-service">{t('contact.service')}</label>
                    <select
                      id="c-service"
                      value={contact.service}
                      onChange={(e) => setContact({ ...contact, service: e.target.value })}
                    >
                      <option value="">{t('quotePage.selectService')}</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field field--full">
                    <label htmlFor="c-msg">{t('contact.message')} *</label>
                    <textarea
                      id="c-msg"
                      required
                      value={contact.message}
                      onChange={(e) => setContact({ ...contact, message: e.target.value })}
                      placeholder={t('contact.message')}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn--navy btn--full" style={{ marginTop: 20 }} disabled={sending}>
                  <span>{sending ? t('contact.sending') : t('contact.send')}</span>
                  <ArrowRightIcon size={16} />
                </button>
              </motion.form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingConnect />
    </>
  );
}
