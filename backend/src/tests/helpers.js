import { newDb } from 'pg-mem';
import { loadConfig } from '../config/env.js';
import { initSchema } from '../database/schema.js';
import { createApp } from '../app.js';
import { createAdminsService } from '../services/admins.service.js';

export const ADMIN = { email: 'admin@redcat.test', password: 'correct-horse-battery' };

/** Builds the real Express app on an in-memory Postgres (pg-mem) so tests need no server. */
export async function buildTestApp(configOverrides = {}) {
  const db = newDb();
  const { Pool } = db.adapters.createPg();
  const pool = new Pool();
  await initSchema(pool);
  const config = loadConfig({
    nodeEnv: 'test',
    jwtSecret: 'x'.repeat(48),
    rateLimits: {
      contact: { windowMs: 60000, max: 1000 },
      login: { windowMs: 60000, max: 1000 },
    },
    ...configOverrides,
  });
  await createAdminsService(pool).upsert(ADMIN.email, ADMIN.password);
  return { app: createApp({ pool, config }), pool, config };
}

export const validContact = {
  name: 'Sara Benali',
  restaurant_name: 'Chez Sara',
  phone: '+212 600 123 456',
  message: 'We would like to try REDCAT in our restaurant.',
};
