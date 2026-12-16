import { HttpError } from '../middleware/errors.js';
import { COOKIE_NAME, cookieOptions, signSession } from '../middleware/auth.js';
import { validateLogin } from '../services/validation.js';

export function adminController({ admins, messages, config }) {
  const parseId = (raw) => {
    const id = Number(raw);
    if (!Number.isInteger(id) || id < 1 || id > 2147483647) throw new HttpError(400, 'Invalid message id');
    return id;
  };

  return {
    async login(req, res, next) {
      try {
        const { value, valid } = validateLogin(req.body);
        if (!valid) throw new HttpError(400, 'Email and password are required.');
        const admin = await admins.verify(value.email, value.password);
        if (!admin) throw new HttpError(401, 'Invalid email or password.');
        res.cookie(COOKIE_NAME, signSession(admin, config), {
          ...cookieOptions(config),
          maxAge: config.sessionHours * 3600 * 1000,
        });
        res.json({ admin: { email: admin.email } });
      } catch (err) {
        next(err);
      }
    },

    logout(req, res) {
      res.clearCookie(COOKIE_NAME, cookieOptions(config));
      res.json({ ok: true });
    },

    me(req, res) {
      res.json({ admin: { email: req.admin.email } });
    },

    async list(req, res, next) {
      try {
        const status = ['read', 'unread'].includes(req.query.status) ? req.query.status : 'all';
        const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 50, 1), 100);
        const offset = Math.max(parseInt(req.query.offset, 10) || 0, 0);
        const [items, stats] = await Promise.all([messages.list({ status, limit, offset }), messages.stats()]);
        res.json({ messages: items, stats });
      } catch (err) {
        next(err);
      }
    },

    async get(req, res, next) {
      try {
        const item = await messages.get(parseId(req.params.id));
        if (!item) throw new HttpError(404, 'Message not found');
        res.json({ message: item });
      } catch (err) {
        next(err);
      }
    },

    async update(req, res, next) {
      try {
        const id = parseId(req.params.id);
        if (typeof req.body?.is_read !== 'boolean') throw new HttpError(400, '`is_read` must be true or false.');
        const item = await messages.setRead(id, req.body.is_read);
        if (!item) throw new HttpError(404, 'Message not found');
        res.json({ message: item });
      } catch (err) {
        next(err);
      }
    },

    async remove(req, res, next) {
      try {
        const removed = await messages.remove(parseId(req.params.id));
        if (!removed) throw new HttpError(404, 'Message not found');
        res.status(204).end();
      } catch (err) {
        next(err);
      }
    },
  };
}
