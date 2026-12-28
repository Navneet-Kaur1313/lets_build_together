import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SeoHead from '../components/SeoHead';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../AuthContext';
import { fetchDashboardData, updateBrokerStatus, updateLeadStatus } from '../api';
import { DownloadIcon, SearchIcon } from '../components/Icons';

const STATUSES = ['new', 'contacted', 'scheduled', 'closed'];

export default function Dashboard() {
  const { t } = useTranslation();
  const { lang = 'en' } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const [tab, setTab] = useState('leads');
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState('demo');
  const [leads, setLeads] = useState([]);
  const [brokers, setBrokers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(`/${lang}/login`, { replace: true });
      return;
    }
    fetchDashboardData()
      .then((res) => {
        setLeads(res.leads || []);
        setBrokers(res.brokers || []);
        setMode(res.mode);
      })
      .finally(() => setLoading(false));
  }, [isAuthenticated, lang, navigate]);

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter((l) =>
      [l.name, l.email, l.phone, l.service, l.city, l.refId].some((v) =>
        String(v || '').toLowerCase().includes(q)
      )
    );
  }, [leads, search]);

  const filteredBrokers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return brokers;
    return brokers.filter((b) =>
      [b.brokerName, b.brokerage, b.email, b.phone, b.brokerType, b.requestType, b.refId].some((v) =>
        String(v || '').toLowerCase().includes(q)
      )
    );
  }, [brokers, search]);

  const handleLeadStatus = async (id, status) => {
    setLeads((prev) => prev.map((item) => (item._id === id ? { ...item, status } : item)));
    await updateLeadStatus(id, status, mode);
  };

  const handleBrokerStatus = async (id, status) => {
    setBrokers((prev) => prev.map((item) => (item._id === id ? { ...item, status } : item)));
    await updateBrokerStatus(id, status, mode);
  };

  const exportCsv = () => {
    const rows = tab === 'leads' ? filteredLeads : filteredBrokers;
    if (!rows.length) return;
    const headers =
      tab === 'leads'
        ? ['RefID', 'Date', 'Name', 'Email', 'Phone', 'City', 'Service', 'Budget', 'Language', 'Status', 'Message']
        : ['RefID', 'Date', 'BrokerName', 'Brokerage', 'License', 'Email', 'Phone', 'Category', 'Purpose', 'Language', 'Status', 'Notes'];

    const esc = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const csvLines = [headers.join(',')];
    rows.forEach((r) => {
      const vals =
        tab === 'leads'
          ? [r.refId, r.createdAt, r.name, r.email, r.phone, r.city, r.service, r.budget, r.language, r.status, r.message]
          : [r.refId, r.createdAt, r.brokerName, r.brokerage, r.license, r.email, r.phone, r.brokerType, r.requestType, r.language, r.status, r.notes];
      csvLines.push(vals.map(esc).join(','));
    });

    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lets-build-together-${tab}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const colsLead = t('dashboard.colsLead', { returnObjects: true }) || [];
  const colsBroker = t('dashboard.colsBroker', { returnObjects: true }) || [];

  return (
    <>
      <SeoHead title={`${t('dashboard.title')} | ${t('brand')}`} />
      <Navbar />

      <section className="page-hero" style={{ padding: '44px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="eyebrow eyebrow--light">{t('dashboard.eyebrow')}</span>
            <h1 className="page-hero__title" style={{ marginBottom: 6 }}>{t('dashboard.title')}</h1>
            <p className="page-hero__subtitle">{t('dashboard.subtitle')}</p>
          </div>
          <button
            type="button"
            className="btn btn--outline-light btn--sm"
            onClick={() => {
              logout();
              navigate(`/${lang}/login`);
            }}
          >
            {t('dashboard.logout')}
          </button>
        </div>
      </section>

      <main className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          {mode === 'demo' && (
            <div className="demo-note" style={{ marginTop: 0, marginBottom: 24 }}>
              {t('dashboard.demoBanner')}
            </div>
          )}

          <div className="dash-kpis">
            <div className="kpi-card">
              <div className="kpi-card__label">{t('dashboard.totalLeads')}</div>
              <div className="kpi-card__value">{leads.length}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-card__label">{t('dashboard.newLeads')}</div>
              <div className="kpi-card__value" style={{ color: 'var(--copper-hover)' }}>{newLeadsCount}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-card__label">{t('dashboard.totalBrokers')}</div>
              <div className="kpi-card__value">{brokers.length}</div>
            </div>
          </div>

          <div className="dash-toolbar">
            <div className="dash-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'leads'}
                className={`dash-tab ${tab === 'leads' ? 'is-active' : ''}`}
                onClick={() => setTab('leads')}
              >
                {t('dashboard.tabLeads')} ({leads.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'brokers'}
                className={`dash-tab ${tab === 'brokers' ? 'is-active' : ''}`}
                onClick={() => setTab('brokers')}
              >
                {t('dashboard.tabBrokers')} ({brokers.length})
              </button>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
              <div className="dash-search">
                <SearchIcon size={16} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('dashboard.searchPlaceholder')}
                />
              </div>
              <button type="button" className="btn btn--outline btn--sm" onClick={exportCsv}>
                <DownloadIcon size={15} />
                <span>{t('dashboard.exportCsv')}</span>
              </button>
            </div>
          </div>

          <div className="table-card">
            {loading ? (
              <div style={{ padding: 40, textAlign: 'center', color: 'var(--ink-subtle)' }}>Loading…</div>
            ) : tab === 'leads' ? (
              filteredLeads.length === 0 ? (
                <div style={{ padding: 48, textAlign: 'center', color: 'var(--ink-subtle)' }}>
                  {t('dashboard.emptyLeads')}
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>{colsLead.map((c) => <th key={c}>{c}</th>)}</tr>
                  </thead>
                  <tbody>
                    {filteredLeads.map((l) => (
                      <tr key={l._id}>
                        <td>
                          <div className="cell-primary">{new Date(l.createdAt).toLocaleDateString()}</div>
                          <div className="cell-sub">{l.refId}</div>
                        </td>
                        <td>
                          <div className="cell-primary">{l.name}</div>
                          <div className="cell-sub">{l.email}</div>
                          {l.phone && <div className="cell-sub">{l.phone}</div>}
                        </td>
                        <td>
                          <div className="cell-primary">{l.service || 'General'}</div>
                          {l.message && <div className="cell-sub" style={{ maxWidth: 260 }}>{l.message}</div>}
                          {Array.isArray(l.attachments) && l.attachments.length > 0 && (
                            <div className="cell-files">
                              {l.attachments.map((att, i) => (
                                <span key={att.id || i} className="file-chip">{att.name}</span>
                              ))}
                            </div>
                          )}
                        </td>
                        <td>
                          <div>{l.city || '—'}</div>
                          <div className="cell-sub">{l.budget || l.timeline || ''}</div>
                        </td>
                        <td><span className="lang-chip">{l.language || 'en'}</span></td>
                        <td>
                          <select
                            className={`status-select status-select--${l.status || 'new'}`}
                            value={l.status || 'new'}
                            onChange={(e) => handleLeadStatus(l._id, e.target.value)}
                          >
                            {STATUSES.map((st) => (
                              <option key={st} value={st}>{t(`dashboard.statuses.${st}`)}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            ) : filteredBrokers.length === 0 ? (
              <div style={{ padding: 48, textAlign: 'center', color: 'var(--ink-subtle)' }}>
                {t('dashboard.emptyBrokers')}
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>{colsBroker.map((c) => <th key={c}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {filteredBrokers.map((b) => (
                    <tr key={b._id}>
                      <td>
                        <div className="cell-primary">{new Date(b.createdAt).toLocaleDateString()}</div>
                        <div className="cell-sub">{b.refId}</div>
                      </td>
                      <td>
                        <div className="cell-primary">{b.brokerName}</div>
                        <div className="cell-sub">{b.brokerage} {b.license ? `· ${b.license}` : ''}</div>
                        <div className="cell-sub">{b.email} · {b.phone}</div>
                      </td>
                      <td>{b.brokerType || '—'}</td>
                      <td>
                        <div className="cell-primary">{b.requestType || '—'}</div>
                        {b.notes && <div className="cell-sub" style={{ maxWidth: 260 }}>{b.notes}</div>}
                        {Array.isArray(b.attachments) && b.attachments.length > 0 && (
                          <div className="cell-files">
                            {b.attachments.map((att, i) => (
                              <span key={att.id || i} className="file-chip">{att.name}</span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td><span className="lang-chip">{b.language || 'en'}</span></td>
                      <td>
                        <select
                          className={`status-select status-select--${b.status || 'new'}`}
                          value={b.status || 'new'}
                          onChange={(e) => handleBrokerStatus(b._id, e.target.value)}
                        >
                          {STATUSES.map((st) => (
                            <option key={st} value={st}>{t(`dashboard.statuses.${st}`)}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
