import { Router } from 'express';
import nodemailer from 'nodemailer';
import Broker from '../models/Broker.js';
import auth from '../middleware/auth.js';
import { readCollection, insertItem, updateItem, deleteItem } from '../utils/store.js';

const r = Router();

function canSendMail() {
  return (
    process.env.MAIL_USER &&
    process.env.MAIL_PASS &&
    !process.env.MAIL_PASS.includes('your_gmail_app_password')
  );
}

async function notifyBroker(broker) {
  if (!canSendMail()) return;
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
    });
    const subject = `New Broker Partner (${broker.refId}) - ${broker.brokerName}`;
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: process.env.MAIL_TO || process.env.MAIL_USER,
      subject,
      html: `
        <h3>${subject}</h3>
        <p><b>Broker:</b> ${broker.brokerName}</p>
        <p><b>Brokerage:</b> ${broker.brokerage || '-'}</p>
        <p><b>License:</b> ${broker.license || '-'}</p>
        <p><b>Email:</b> ${broker.email}</p>
        <p><b>Phone:</b> ${broker.phone}</p>
        <p><b>Category:</b> ${broker.brokerType || '-'}</p>
        <p><b>Purpose:</b> ${broker.requestType || '-'}</p>
        <p><b>Area:</b> ${broker.clientArea || '-'}</p>
        <p><b>Notes:</b> ${broker.notes || '-'}</p>
      `
    });
  } catch (err) {
    console.warn('Broker email notification skipped:', err.message);
  }
}

r.post('/', async (req, res) => {
  try {
    const { brokerName, brokerage, license, email, phone, brokerType, requestType, clientArea, notes, attachments, language } =
      req.body;
    if (!brokerName || !email || !phone) {
      return res.status(400).json({ error: 'Broker name, email, and phone are required' });
    }

    const refId = `BRK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const payload = {
      refId,
      brokerName: String(brokerName).trim(),
      brokerage: brokerage || '',
      license: license || '',
      email: String(email).trim(),
      phone: String(phone).trim(),
      brokerType: brokerType || '',
      requestType: requestType || '',
      clientArea: clientArea || '',
      notes: notes || '',
      attachments: Array.isArray(attachments) ? attachments.slice(0, 4) : [],
      language: language || 'en',
      status: 'new'
    };

    const broker = req.app.locals.useMongo ? await Broker.create(payload) : insertItem('brokers', payload);
    notifyBroker(broker);
    res.status(201).json({ ok: true, id: broker._id, refId, broker });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save broker registration' });
  }
});

r.get('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const items = req.app.locals.useMongo
      ? await Broker.find().sort({ createdAt: -1 })
      : readCollection('brokers');
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch broker registrations' });
  }
});

r.patch('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const { status } = req.body;
    if (!['new', 'contacted', 'scheduled', 'closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const updated = req.app.locals.useMongo
      ? await Broker.findByIdAndUpdate(req.params.id, { status }, { new: true })
      : updateItem('brokers', req.params.id, { status });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update broker' });
  }
});

r.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    if (req.app.locals.useMongo) {
      await Broker.findByIdAndDelete(req.params.id);
    } else {
      deleteItem('brokers', req.params.id);
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete broker' });
  }
});

export default r;
