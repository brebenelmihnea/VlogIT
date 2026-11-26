import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export function signToken(user) {
  const secret = process.env.JWT_SECRET || 'dev_vlogit_secret_change_in_env';
  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

function extractBearerToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

export async function requireAuth(req, res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({ error: 'Autentificare necesară. Lipsește token-ul.' });
    }

    const secret = process.env.JWT_SECRET || 'dev_vlogit_secret_change_in_env';
    const payload = jwt.verify(token, secret);
    const user = await User.findById(payload.id);

    if (!user) {
      return res.status(401).json({ error: 'Utilizatorul asociat token-ului nu mai există.' });
    }

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Token invalid sau expirat.' });
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) return next();

    const secret = process.env.JWT_SECRET || 'dev_vlogit_secret_change_in_env';
    const payload = jwt.verify(token, secret);
    const user = await User.findById(payload.id);
    if (user) req.user = user;
  } catch {

  }
  next();
}

export function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Autentificare necesară.' });
  }
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Acces interzis. Necesită rol de admin.' });
  }
  next();
}
