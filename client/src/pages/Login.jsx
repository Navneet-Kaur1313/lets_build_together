import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SeoHead from '../components/SeoHead';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../api';
import { useAuth } from '../AuthContext';
import { ArrowRightIcon, ShieldIcon } from '../components/Icons';

export default function Login() {
  const { t } = useTranslation();
  const { lang = 'en' } = useParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.user);
      navigate(`/${lang}/dashboard`);
    } catch {
      setError(t('loginPage.error'));
    } finally {
      setLoading(false);
    }
  };

  const enterDemoMode = () => {
    login('demo-local-token', {
      id: 'demo-owner',
      name: 'Owner Admin (Demo)',
      email: 'letsbuildtogether.services@gmail.com',
      role: 'admin'
    });
    navigate(`/${lang}/dashboard`);
  };

  return (
    <>
      <SeoHead title={`${t('loginPage.title')} | ${t('brand')}`} />
      <Navbar />

      <main className="center-page">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <span className="trust-card__icon" style={{ marginBottom: 0, width: 42, height: 42 }}>
              <ShieldIcon size={20} />
            </span>
            <span className="eyebrow" style={{ marginBottom: 0 }}>{t('loginPage.eyebrow')}</span>
          </div>

          <h1 style={{ fontSize: '1.85rem', marginBottom: 8 }}>{t('loginPage.title')}</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.94rem', marginBottom: 24 }}>
            {t('loginPage.subtitle')}
          </p>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
            <div className="field">
              <label htmlFor="l-email">{t('loginPage.email')}</label>
              <input
                id="l-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="letsbuildtogether.services@gmail.com"
              />
            </div>

            <div className="field">
              <label htmlFor="l-pass">{t('loginPage.password')}</label>
              <input
                id="l-pass"
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
              />
            </div>

            <button type="submit" className="btn btn--navy btn--full" disabled={loading}>
              <span>{loading ? t('loginPage.signingIn') : t('loginPage.submit')}</span>
              <ArrowRightIcon size={16} />
            </button>
          </form>

          <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-subtle)', marginBottom: 10 }}>
              <strong>{t('loginPage.demoHint')}</strong> letsbuildtogether.services@gmail.com / Build2026!
            </p>
            <button type="button" className="btn btn--outline btn--full btn--sm" onClick={enterDemoMode}>
              {t('loginPage.demoBtn')}
            </button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </>
  );
}
