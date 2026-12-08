import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function protect(req, res, next) {
  try {
    const token = req.cookies.token || req.headers.authorization?.replace(/^Bearer\s+/i, '');
    if (!token) return res.status(401).json({ message: 'Please sign in to continue.' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.id).select('-password');
    if (!req.user || !req.user.isActive) return res.status(401).json({ message: 'This account is unavailable.' });
    next();
  } catch { res.status(401).json({ message: 'Your session has expired. Please sign in again.' }); }
}
export async function optionalAuth(req, _res, next) {
  try { const token = req.cookies?.token || req.headers.authorization?.replace(/^Bearer\s+/i, ''); if (token) { const payload = jwt.verify(token, process.env.JWT_SECRET); req.user = await User.findById(payload.id).select('-password'); } } catch { /* Public routes remain available without a valid optional session. */ }
  next();
}
export const allow = (...roles) => (req, res, next) => roles.includes(req.user?.role) ? next() : res.status(403).json({ message: 'You do not have access to this action.' });
