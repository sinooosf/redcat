import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

/** Build the runtime config. `overrides` is used by the tests. */
export function loadConfig(overrides = {}) {
  const env = process.env;
  const config = {
    nodeEnv: env.NODE_ENV || 'development',
    port: Number(env.PORT) || 4000,
    databaseUrl: env.DATABASE_URL,
    databaseSsl: env.DATABASE_SSL === 'true',
    jwtSecret: env.JWT_SECRET,
    sessionHours: Number(env.SESSION_HOURS) || 8,
    // Comma separated list of browser origins allowed to call the API with cookies.
    clientOrigins: (env.CLIENT_ORIGIN || 'http://localhost:5173')
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean),
    // 'lax' for same-site deployments, 'none' when the frontend lives on another domain.
    cookieSameSite: env.COOKIE_SAMESITE || 'lax',
    // How many proxies sit in front of the API (Render = 1; Vercel -> Render = 2).
    trustProxy: Number(env.TRUST_PROXY ?? 1),
    serveFrontend: env.SERVE_FRONTEND === 'true',
    frontendDist: env.FRONTEND_DIST || path.resolve(here, '../../../frontend/dist'),
    ...overrides,
  };
  config.rateLimits = {
    contact: { windowMs: 10 * 60 * 1000, max: 5 },
    login: { windowMs: 15 * 60 * 1000, max: 10 },
    visit: { windowMs: 10 * 60 * 1000, max: 60 },
    ...(overrides.rateLimits || {}),
  };
  config.isProduction = config.nodeEnv === 'production';

  if (!config.jwtSecret || config.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be set to a random string of at least 32 characters.');
  }
  return config;
}
