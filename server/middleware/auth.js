import jwt from 'jsonwebtoken';

const SECRET = () => process.env.JWT_SECRET || 'dev-local-secret-change-in-production';

export default function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, SECRET());
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

export function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role, email: user.email }, SECRET(), { expiresIn: '7d' });
}
