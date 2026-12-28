import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 4000
});

api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem('token');
  if (t && t !== 'demo-local-token') {
    cfg.headers.Authorization = `Bearer ${t}`;
  }
  return cfg;
});

const LEADS_KEY = 'lbt_local_leads';
const BROKERS_KEY = 'lbt_local_brokers';

const SEED_LEADS = [
  {
    _id: 'seed-lead-1',
    refId: 'LBT-84K2M',
    name: 'Marc-André Tremblay',
    email: 'ma.tremblay@example.ca',
    phone: '+1 514-555-0148',
    city: 'Chomedey, Laval',
    propertyType: 'residential',
    service: 'Kitchen & Bathroom Renovation',
    budget: '$30,000 – $75,000',
    timeline: '1 – 2 months',
    message: 'Looking to remodel our main kitchen with a quartz island and white oak cabinets.',
    source: 'quote',
    language: 'fr',
    status: 'scheduled',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    _id: 'seed-lead-2',
    refId: 'LBT-39P7Q',
    name: 'Harpreet Singh Gill',
    email: 'harpreet.gill@example.ca',
    phone: '+1 450-555-0192',
    city: 'Laval, QC',
    propertyType: 'commercial',
    service: '24/7 Snow Removal',
    budget: '$2,500 – $10,000',
    timeline: 'Seasonal contract',
    message: 'Need reliable 24/7 snow clearing and salting for our retail plaza lot.',
    source: 'quote',
    language: 'pa',
    status: 'new',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

const SEED_BROKERS = [
  {
    _id: 'seed-broker-1',
    refId: 'BRK-55T9R',
    brokerName: 'Sophie Pelletier',
    brokerage: 'RE/MAX Laval Immobilier',
    license: 'Q482910',
    email: 's.pelletier@example.ca',
    phone: '+1 514-555-0174',
    brokerType: 'Residential Real Estate Broker',
    requestType: 'Pre-listing renovation referral',
    clientArea: 'Laval & North Shore',
    notes: 'Clients preparing duplex for spring listing — drywall, paint, and kitchen refresh.',
    language: 'fr',
    status: 'contacted',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
  }
];

function readLocal(key, seed) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return seed;
  }
}

function writeLocal(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

export async function submitLead(payload) {
  try {
    const { data } = await api.post('/leads', payload);
    return { ...data, mode: 'server' };
  } catch {
    const refId = `LBT-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const doc = {
      _id: `local-${Date.now()}`,
      refId,
      ...payload,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    const list = readLocal(LEADS_KEY, SEED_LEADS);
    writeLocal(LEADS_KEY, [doc, ...list]);
    return { ok: true, id: doc._id, refId, lead: doc, mode: 'demo' };
  }
}

export async function submitBroker(payload) {
  try {
    const { data } = await api.post('/brokers', payload);
    return { ...data, mode: 'server' };
  } catch {
    const refId = `BRK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const doc = {
      _id: `local-${Date.now()}`,
      refId,
      ...payload,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    const list = readLocal(BROKERS_KEY, SEED_BROKERS);
    writeLocal(BROKERS_KEY, [doc, ...list]);
    return { ok: true, id: doc._id, refId, broker: doc, mode: 'demo' };
  }
}

export async function fetchDashboardData() {
  const token = localStorage.getItem('token');
  if (token && token !== 'demo-local-token') {
    try {
      const [leadsRes, brokersRes] = await Promise.all([api.get('/leads'), api.get('/brokers')]);
      return { leads: leadsRes.data, brokers: brokersRes.data, mode: 'server' };
    } catch {
      // fall through to demo cache if server offline
    }
  }
  return {
    leads: readLocal(LEADS_KEY, SEED_LEADS),
    brokers: readLocal(BROKERS_KEY, SEED_BROKERS),
    mode: 'demo'
  };
}

export async function updateLeadStatus(id, status, mode) {
  if (mode === 'server') {
    const { data } = await api.patch(`/leads/${id}`, { status });
    return data;
  }
  const list = readLocal(LEADS_KEY, SEED_LEADS).map((item) => (item._id === id ? { ...item, status } : item));
  writeLocal(LEADS_KEY, list);
  return list.find((item) => item._id === id);
}

export async function updateBrokerStatus(id, status, mode) {
  if (mode === 'server') {
    const { data } = await api.patch(`/brokers/${id}`, { status });
    return data;
  }
  const list = readLocal(BROKERS_KEY, SEED_BROKERS).map((item) => (item._id === id ? { ...item, status } : item));
  writeLocal(BROKERS_KEY, list);
  return list.find((item) => item._id === id);
}
