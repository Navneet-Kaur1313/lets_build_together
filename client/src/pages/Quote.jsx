import { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SeoHead from '../components/SeoHead';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingConnect from '../components/FloatingConnect';
import FileUploader from '../components/FileUploader';
import { submitLead } from '../api';
import { ArrowRightIcon, CheckIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons';

export default function Quote() {
  const { t, i18n } = useTranslation();
  const { lang = 'en' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const services = t('services.list', { returnObjects: true }) || [];
  const budgetOptions = t('quotePage.budgetOptions', { returnObjects: true }) || [];
  const timelineOptions = t('quotePage.timelineOptions', { returnObjects: true }) || [];
  const sidePoints = t('quotePage.sidePoints', { returnObjects: true }) || [];

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    propertyType: 'residential',
    service: searchParams.get('service') || '',
    budget: searchParams.get('budget') || '',
    timeline: '',
    message: ''
  });
  const [attachments, setAttachments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const svc = searchParams.get('service');
    const bud = searchParams.get('budget');
    if (svc || bud) {
      setForm((prev) => ({
        ...prev,
        ...(svc ? { service: svc } : {}),
        ...(bud ? { budget: bud } : {})
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await submitLead({
        ...form,
        attachments,
        source: 'quote',
        language: lang || i18n.language || 'en'
      });
      navigate(`/${lang}/thank-you`, {
        state: { type: 'quote', refId: res.refId, mode: res.mode }
      });
    } catch {
      setError('Unable to submit right now. Please call +1 647-713-1806.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SeoHead title={`${t('quotePage.title')} | ${t('brand')}`} />
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">{t('quotePage.eyebrow')}</span>
          <h1 className="page-hero__title">{t('quotePage.title')}</h1>
          <p className="page-hero__subtitle">{t('quotePage.subtitle')}</p>
        </div>
      </section>

      <main className="section">
        <div className="container form-layout">
          <motion.form
            className="form-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {error && <div className="form-error">{error}</div>}

            <div className="form-section-label">{t('quotePage.sectionContact')}</div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="q-name">{t('contact.name')} *</label>
                <input
                  id="q-name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Tremblay"
                />
              </div>
              <div className="field">
                <label htmlFor="q-phone">{t('contact.phone')} *</label>
                <input
                  id="q-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 514-555-0199"
                />
              </div>
              <div className="field">
                <label htmlFor="q-email">{t('contact.email')} *</label>
                <input
                  id="q-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@example.ca"
                />
              </div>
              <div className="field">
                <label htmlFor="q-city">{t('quotePage.city')}</label>
                <input
                  id="q-city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder={t('quotePage.cityPlaceholder')}
                />
              </div>
            </div>

            <div className="form-section-label">{t('quotePage.sectionProject')}</div>
            <div className="form-grid">
              <div className="field field--full">
                <label>{t('quotePage.propertyType')}</label>
                <div className="radio-pills">
                  {['residential', 'commercial'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`radio-pill ${form.propertyType === type ? 'is-selected' : ''}`}
                      onClick={() => setForm({ ...form, propertyType: type })}
                    >
                      {t(`quotePage.${type}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field field--full">
                <label htmlFor="q-service">{t('contact.service')} *</label>
                <select
                  id="q-service"
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">{t('quotePage.selectService')}</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="q-budget">{t('quotePage.budget')}</label>
                <select
                  id="q-budget"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                >
                  <option value="">—</option>
                  {form.budget && !budgetOptions.includes(form.budget) && (
                    <option value={form.budget}>{form.budget} (CAD Est.)</option>
                  )}
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="q-timeline">{t('quotePage.timeline')}</label>
                <select
                  id="q-timeline"
                  value={form.timeline}
                  onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                >
                  <option value="">—</option>
                  {timelineOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="field field--full">
                <label htmlFor="q-message">{t('contact.message')}</label>
                <textarea
                  id="q-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t('contact.message')}
                />
              </div>

              <FileUploader files={attachments} onChange={setAttachments} />
            </div>

            <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: 24 }} disabled={loading}>
              <span>{loading ? t('contact.sending') : t('quotePage.submit')}</span>
              <ArrowRightIcon size={16} />
            </button>
          </motion.form>

          <aside className="side-card">
            <h3>{t('quotePage.sideTitle')}</h3>
            <ul className="side-list">
              {sidePoints.map((pt, i) => (
                <li key={i}>
                  <CheckIcon size={17} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="side-divider" />
            <div style={{ display: 'grid', gap: 10 }}>
              <a href="tel:+16477131806" className="btn btn--outline-light btn--full">
                <PhoneIcon size={16} />
                <span>+1 647-713-1806</span>
              </a>
              <a
                href="https://wa.me/16477131806"
                target="_blank"
                rel="noreferrer"
                className="btn btn--whatsapp btn--full"
              >
                <WhatsAppIcon size={16} />
                <span>{t('owner.whatsappBtn')}</span>
              </a>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
      <FloatingConnect />
    </>
  );
}
