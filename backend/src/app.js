import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { createRoutes } from './routes/index.js';
import { createMessagesService } from './services/messages.service.js';
import { createAdminsService } from './services/admins.service.js';
import { createVisitsService } from './services/visits.service.js';
import { errorHandler, notFound } from './middleware/errors.js';

export function createApp({ pool, config }) {
  const app = express();
  if (config.isProduction) app.set('trust proxy', config.trustProxy); // real client IPs for rate limiting behind Render/Vercel
  app.disable('x-powered-by');

  app.use(
    helmet({
      // The SPA uses inline styles from Framer Motion / GSAP and plays same-origin video.
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'img-src': ["'self'", 'data:', 'blob:'],
          'media-src': ["'self'", 'blob:'],
          'style-src': ["'self'", "'unsafe-inline'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    }),
  );
  app.use(cors({ origin: config.clientOrigins, credentials: true }));
  app.use(express.json({ limit: '10kb' }));
  app.use(cookieParser());

  const services = { config, messages: createMessagesService(pool), admins: createAdminsService(pool), visits: createVisitsService(pool) };
  app.use('/api', createRoutes(services));
  app.use('/api', notFound);

  const indexHtml = path.join(config.frontendDist, 'index.html');
  if (config.serveFrontend && fs.existsSync(indexHtml)) {
    app.use(express.static(config.frontendDist, { maxAge: '7d', index: false }));
    app.get('/{*splat}', (req, res) => res.sendFile(indexHtml));
  }

  app.use(errorHandler);
  return app;
}
