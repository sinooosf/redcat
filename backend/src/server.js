import { loadConfig } from './config/env.js';
import { createPool } from './database/pool.js';
import { initSchema } from './database/schema.js';
import { createApp } from './app.js';

const config = loadConfig();
const pool = createPool(config);
await initSchema(pool);

const app = createApp({ pool, config });
const server = app.listen(config.port, () => console.log(`REDCAT API listening on :${config.port}`));

const shutdown = () => server.close(() => pool.end().then(() => process.exit(0)));
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
