import { Router } from 'express';
import nodemailer from 'nodemailer';
import Lead from '../models/Lead.js';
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

async function notifyLead(lead) {
  if (!canSendMail()) return;
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
    });
    const subject =
      lead.language === 'fr'
        ? `Nouvelle demande (${lead.refId}) - Construisons Ensemble`
        : lead.language === 'pa'
          ? `ਨਵੀਂ ਬੇਨਤੀ (${lead.refId}) - Let's Build Together`
          : `New Lead (${lead.refId}) - Let's Build Together`;

    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: process.env.MAIL_TO || process.env.MAIL_USER,
      subject,
      html: `
        <h3>${subject}</h3>
        <p><b>Name:</b> ${lead.name}</p>
        <p><b>Email:</b> ${lead.email}</p>
        <p><b>Phone:</b> ${lead.phone || '-'}</p>
        <p><b>City:</b> ${lead.city || '-'}</p>
        <p><b>Property:</b> ${lead.propertyType || '-'}</p>
        <p><b>Service:</b> ${lead.service || '-'}</p>
        <p><b>Budget:</b> ${lead.budget || '-'}</p>
        <p><b>Timeline:</b> ${lead.timeline || '-'}</p>
        <p><b>Language:</b> ${lead.language}</p>
        <p><b>Message:</b> ${lead.message || '-'}</p>
      `
    });
  } catch (err) {
    console.warn('Email notification skipped:', err.message);
  }
}

r.post('/', async (req, res) => {
  try {
    const { name, email, phone, city, propertyType, service, budget, timeline, message, attachments, source, language } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

    const refId = `LBT-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const payload = {
      refId,
      name: String(name).trim(),
      email: String(email).trim(),
      phone: phone || '',
      city: city || '',
      propertyType: propertyType || 'residential',
      service: service || 'General Inquiry',
      budget: budget || '',
      timeline: timeline || '',
      message: message || '',
      attachments: Array.isArray(attachments) ? attachments.slice(0, 4) : [],
      source: source || 'quote',
      language: language || 'en',
      status: 'new'
    };

    const lead = req.app.locals.useMongo ? await Lead.create(payload) : insertItem('leads', payload);
    notifyLead(lead);
    res.status(201).json({ ok: true, id: lead._id, refId, lead });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save request' });
  }
});

r.get('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const items = req.app.locals.useMongo
      ? await Lead.find().sort({ createdAt: -1 })
      : readCollection('leads');
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch leads' });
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
      ? await Lead.findByIdAndUpdate(req.params.id, { status }, { new: true })
      : updateItem('leads', req.params.id, { status });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update lead' });
  }
});

r.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    if (req.app.locals.useMongo) {
      await Lead.findByIdAndDelete(req.params.id);
    } else {
      deleteItem('leads', req.params.id);
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete lead' });
  }
});

export default r;
