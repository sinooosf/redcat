// Usage: npm run admin:create -- you@example.com "a-long-password"
// (or set ADMIN_EMAIL / ADMIN_PASSWORD). Creates the admin or resets its password.
import { loadConfig } from '../config/env.js';
import { createPool } from '../database/pool.js';
import { initSchema } from '../database/schema.js';
import { createAdminsService } from '../services/admins.service.js';

const email = (process.argv[2] || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const password = process.argv[3] || process.env.ADMIN_PASSWORD || '';

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 10) {
  console.error('Provide a valid email and a password of at least 10 characters.');
  process.exit(1);
}

const pool = createPool(loadConfig());
await initSchema(pool);
const admin = await createAdminsService(pool).upsert(email, password);
console.log(`Admin ready: ${admin.email}`);
await pool.end();
