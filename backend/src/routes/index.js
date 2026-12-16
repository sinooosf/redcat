import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { contactController } from '../controllers/contact.controller.js';
import { adminController } from '../controllers/admin.controller.js';
import { visitsController } from '../controllers/visits.controller.js';
import { requireAdmin, checkOrigin } from '../middleware/auth.js';

const limiter = ({ windowMs, max }, message) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: { message } },
  });

export function createRoutes({ config, messages, admins, visits }) {
  const router = Router();
  const contact = contactController(messages);
  const admin = adminController({ admins, messages, config });
  const visitsCtl = visitsController(visits);
  const auth = requireAdmin(config);

  router.get('/health', (req, res) => res.json({ ok: true }));

  router.post(
    '/contact',
    limiter(config.rateLimits.contact, 'Too many messages sent. Please try again in a few minutes.'),
    contact.submit,
  );

  router.post('/visit', limiter(config.rateLimits.visit, 'Too many requests.'), visitsCtl.record);

  router.post(
    '/admin/login',
    limiter(config.rateLimits.login, 'Too many login attempts. Please try again later.'),
    checkOrigin(config),
    admin.login,
  );
  router.post('/admin/logout', checkOrigin(config), admin.logout);
  router.get('/admin/me', auth, admin.me);

  router.get('/admin/stats', auth, visitsCtl.stats);
  router.get('/admin/messages', auth, admin.list);
  router.get('/admin/messages/:id', auth, admin.get);
  router.patch('/admin/messages/:id', auth, checkOrigin(config), admin.update);
  router.delete('/admin/messages/:id', auth, checkOrigin(config), admin.remove);

  return router;
}
