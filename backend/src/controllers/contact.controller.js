import { HttpError } from '../middleware/errors.js';
import { validateContact } from '../services/validation.js';

export function contactController(messages) {
  return {
    async submit(req, res, next) {
      try {
        // Honeypot: bots fill hidden fields. Pretend success, store nothing.
        if (req.body?.website) return res.status(201).json({ ok: true });
        const { value, errors, valid } = validateContact(req.body);
        if (!valid) throw new HttpError(422, 'Please check the highlighted fields.', errors);
        await messages.create(value);
        res.status(201).json({ ok: true });
      } catch (err) {
        next(err);
      }
    },
  };
}
