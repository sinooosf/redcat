export function createVisitsService(pool) {
  const count = async (since) => {
    const { rows } = since
      ? await pool.query('SELECT COUNT(*) AS n FROM site_visits WHERE visited_at >= $1', [since])
      : await pool.query('SELECT COUNT(*) AS n FROM site_visits');
    return Number(rows[0].n);
  };

  return {
    async record() {
      await pool.query('INSERT INTO site_visits (visited_at) VALUES (now())');
    },

    /** tzOffsetMinutes follows JS getTimezoneOffset(): minutes UTC is ahead of local time (Lagos = -60). */
    async stats(tzOffsetMinutes = 0, now = new Date()) {
      const local = new Date(now.getTime() - tzOffsetMinutes * 60000);
      const startOfLocalDay = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) + tzOffsetMinutes * 60000);
      const weekAgo = new Date(now.getTime() - 7 * 24 * 3600 * 1000);
      const [total, today, last7] = await Promise.all([count(), count(startOfLocalDay), count(weekAgo)]);
      return { total, today, last7 };
    },
  };
}
