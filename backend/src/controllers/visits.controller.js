// Crawlers and link-preview bots should not inflate the visitor count.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|curl|wget|python-requests/i;

export function visitsController(visits) {
  return {
    async record(req, res, next) {
      try {
        if (!BOT.test(req.get('user-agent') || 'bot')) await visits.record();
        res.status(204).end();
      } catch (err) {
        next(err);
      }
    },

    async stats(req, res, next) {
      try {
        const tz = Math.max(-840, Math.min(840, parseInt(req.query.tz, 10) || 0));
        res.json({ visits: await visits.stats(tz) });
      } catch (err) {
        next(err);
      }
    },
  };
}
