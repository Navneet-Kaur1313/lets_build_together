import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SeoHead from '../components/SeoHead';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingConnect from '../components/FloatingConnect';
import FileUploader from '../components/FileUploader';
import { submitBroker } from '../api';
import { ArrowRightIcon, CheckIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons';

export default function Broker() {
  const { t, i18n } = useTranslation();
  const { lang = 'en' } = useParams();
  const navigate = useNavigate();

  const brokerTypes = t('brokerPage.brokerTypes', { returnObjects: true }) || [];
  const requestTypes = t('brokerPage.requestTypes', { returnObjects: true }) || [];
  const sidePoints = t('brokerPage.sidePoints', { returnObjects: true }) || [];

  const [form, setForm] = useState({
    brokerName: '',
    brokerage: '',
    license: '',
    email: '',
    phone: '',
    brokerType: brokerTypes[0] || '',
    requestType: requestTypes[0] || '',
    clientArea: '',
    notes: ''
  });
  const [attachments, setAttachments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await submitBroker({
        ...form,
        attachments,
        language: lang || i18n.language || 'en'
      });
      navigate(`/${lang}/thank-you`, {
        state: { type: 'broker', refId: res.refId, mode: res.mode }
      });
    } catch {
      setError('Could not submit broker form. Please call +1 647-713-1806.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SeoHead title={`${t('brokerPage.title')} | ${t('brand')}`} />
      <Navbar />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow--light">{t('brokerPage.eyebrow')}</span>
          <h1 className="page-hero__title">{t('brokerPage.title')}</h1>
          <p className="page-hero__subtitle">{t('brokerPage.subtitle')}</p>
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

            <div className="form-section-label">{t('brokerPage.sectionBroker')}</div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="b-name">{t('brokerPage.brokerName')} *</label>
                <input
                  id="b-name"
                  required
                  value={form.brokerName}
                  onChange={(e) => setForm({ ...form, brokerName: e.target.value })}
                  placeholder="Sophie Pelletier"
                />
              </div>
              <div className="field">
                <label htmlFor="b-firm">{t('brokerPage.brokerage')} *</label>
                <input
                  id="b-firm"
                  required
                  value={form.brokerage}
                  onChange={(e) => setForm({ ...form, brokerage: e.target.value })}
                  placeholder="Royal LePage / RE/MAX Laval"
                />
              </div>
              <div className="field">
                <label htmlFor="b-email">{t('brokerPage.email')} *</label>
                <input
                  id="b-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="broker@agency.ca"
                />
              </div>
              <div className="field">
                <label htmlFor="b-phone">{t('brokerPage.phone')} *</label>
                <input
                  id="b-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 514-555-0188"
                />
              </div>
              <div className="field field--full">
                <label htmlFor="b-license">{t('brokerPage.license')}</label>
                <input
                  id="b-license"
                  value={form.license}
                  onChange={(e) => setForm({ ...form, license: e.target.value })}
                  placeholder={t('brokerPage.licensePlaceholder')}
                />
              </div>
            </div>

            <div className="form-section-label">{t('brokerPage.sectionPartner')}</div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="b-type">{t('brokerPage.brokerType')}</label>
                <select
                  id="b-type"
                  value={form.brokerType}
                  onChange={(e) => setForm({ ...form, brokerType: e.target.value })}
                >
                  {brokerTypes.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="b-req">{t('brokerPage.requestType')}</label>
                <select
                  id="b-req"
                  value={form.requestType}
                  onChange={(e) => setForm({ ...form, requestType: e.target.value })}
                >
                  {requestTypes.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="b-area">{t('brokerPage.clientArea')}</label>
                <input
                  id="b-area"
                  value={form.clientArea}
                  onChange={(e) => setForm({ ...form, clientArea: e.target.value })}
                  placeholder={t('brokerPage.clientAreaPlaceholder')}
                />
              </div>
              <div className="field field--full">
                <label htmlFor="b-notes">{t('brokerPage.notes')}</label>
                <textarea
                  id="b-notes"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder={t('brokerPage.notesPlaceholder')}
                />
              </div>

              <FileUploader files={attachments} onChange={setAttachments} />
            </div>

            <button type="submit" className="btn btn--primary btn--full" style={{ marginTop: 24 }} disabled={loading}>
              <span>{loading ? t('contact.sending') : t('brokerPage.submit')}</span>
              <ArrowRightIcon size={16} />
            </button>
          </motion.form>

          <aside className="side-card">
            <h3>{t('brokerPage.sideTitle')}</h3>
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
                <span>{t('owner.callBtn')}</span>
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
