import { Router } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { signToken } from '../middleware/auth.js';
import { readCollection, insertItem } from '../utils/store.js';

const r = Router();

const DEMO_ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'letsbuildtogether.services@gmail.com';
const DEMO_ADMIN_PASS = process.env.ADMIN_PASSWORD || 'Build2026!';

async function ensureLocalAdmin() {
  const users = readCollection('users');
  if (!users.some((u) => u.email === DEMO_ADMIN_EMAIL)) {
    const passwordHash = await bcrypt.hash(DEMO_ADMIN_PASS, 10);
    insertItem('users', {
      name: 'Owner Admin',
      email: DEMO_ADMIN_EMAIL,
      passwordHash,
      role: 'admin'
    });
  }
}

r.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Missing required fields' });

    if (req.app.locals.useMongo) {
      const exists = await User.findOne({ email: email.toLowerCase() });
      if (exists) return res.status(409).json({ error: 'Email already exists' });
      const passwordHash = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email: email.toLowerCase(), passwordHash, role: 'client' });
      return res.json({ id: user._id, email: user.email });
    }

    const users = readCollection('users');
    if (users.some((u) => u.email === email.toLowerCase())) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = insertItem('users', { name, email: email.toLowerCase(), passwordHash, role: 'client' });
    return res.json({ id: user._id, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

r.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Missing credentials' });

    const normalized = email.trim().toLowerCase();

    if (req.app.locals.useMongo) {
      const user = await User.findOne({ email: normalized });
      if (!user) return res.status(401).json({ error: 'Invalid credentials' });
      const ok = await bcrypt.compare(password, user.passwordHash);
      if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
      const token = signToken(user);
      return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    }

    await ensureLocalAdmin();
    const users = readCollection('users');
    const user = users.find((u) => u.email === normalized);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = signToken(user);
    return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
});

export default r;
