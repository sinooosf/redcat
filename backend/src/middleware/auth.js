import jwt from 'jsonwebtoken';
import { HttpError } from './errors.js';

export const COOKIE_NAME = 'redcat_admin';

export function cookieOptions(config) {
  return {
    httpOnly: true,
    secure: config.isProduction || config.cookieSameSite === 'none',
    sameSite: config.cookieSameSite,
    path: '/',
  };
}

export function signSession(admin, config) {
  return jwt.sign({ sub: String(admin.id), email: admin.email }, config.jwtSecret, {
    expiresIn: `${config.sessionHours}h`,
  });
}

export function requireAdmin(config) {
  return (req, res, next) => {
    const token = req.cookies?.[COOKIE_NAME];
    if (!token) return next(new HttpError(401, 'Authentication required'));
    try {
      const payload = jwt.verify(token, config.jwtSecret);
      req.admin = { id: payload.sub, email: payload.email };
      return next();
    } catch {
      return next(new HttpError(401, 'Session expired. Please sign in again.'));
    }
  };
}

/** Extra CSRF defence for cookie auth: browsers always send Origin on cross-site writes. */
export function checkOrigin(config) {
  return (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const origin = req.get('origin');
    if (origin && !config.clientOrigins.includes(origin) && origin !== `${req.protocol}://${req.get('host')}`) {
      return next(new HttpError(403, 'Origin not allowed'));
    }
    return next();
  };
}
