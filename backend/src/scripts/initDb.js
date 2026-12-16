import { loadConfig } from '../config/env.js';
import { createPool } from '../database/pool.js';
import { initSchema } from '../database/schema.js';

const pool = createPool(loadConfig());
await initSchema(pool);
console.log('Database schema is ready.');
await pool.end();
