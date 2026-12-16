import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { buildTestApp, ADMIN } from './helpers.js';
import { createVisitsService } from '../services/visits.service.js';

const BROWSER = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36';

describe('visitor counter', () => {
  let ctx;
  beforeEach(async () => { ctx = await buildTestApp(); });
  const login = async () => (await request(ctx.app).post('/api/admin/login').send(ADMIN)).headers['set-cookie'];

  it('records a visit from a browser and returns 204', async () => {
    const res = await request(ctx.app).post('/api/visit').set('User-Agent', BROWSER);
    expect(res.status).toBe(204);
    const { rows } = await ctx.pool.query('SELECT * FROM site_visits');
    expect(rows).toHaveLength(1);
    expect(Object.keys(rows[0]).sort()).toEqual(['id', 'visited_at']); // nothing personal is stored
  });

  it('ignores bots and requests without a user agent', async () => {
    await request(ctx.app).post('/api/visit').set('User-Agent', 'Googlebot/2.1');
    await request(ctx.app).post('/api/visit').set('User-Agent', '');
    const { rows } = await ctx.pool.query('SELECT * FROM site_visits');
    expect(rows).toHaveLength(0);
  });

  it('shows visit stats to the admin only', async () => {
    for (let i = 0; i < 3; i++) await request(ctx.app).post('/api/visit').set('User-Agent', BROWSER);
    expect((await request(ctx.app).get('/api/admin/stats')).status).toBe(401);
    const res = await request(ctx.app).get('/api/admin/stats?tz=-60').set('Cookie', await login());
    expect(res.status).toBe(200);
    expect(res.body.visits).toEqual({ total: 3, today: 3, last7: 3 });
  });

  it('separates today / last 7 days / all time', async () => {
    const day = 24 * 3600 * 1000;
    const now = new Date('2026-12-16T12:00:00Z');
    await ctx.pool.query('INSERT INTO site_visits (visited_at) VALUES ($1), ($2), ($3)', [
      new Date(now - 1 * 3600 * 1000), new Date(now - 3 * day), new Date(now - 30 * day),
    ]);
    const stats = await createVisitsService(ctx.pool).stats(0, now);
    expect(stats).toEqual({ total: 3, today: 1, last7: 2 });
  });

  it('counts "today" in the admin\'s own time zone', async () => {
    // 23:30 UTC on the 15th is already the 16th in Lagos (UTC+1, offset -60)
    await ctx.pool.query('INSERT INTO site_visits (visited_at) VALUES ($1)', [new Date('2026-12-15T23:30:00Z')]);
    const now = new Date('2026-12-16T10:00:00Z');
    const svc = createVisitsService(ctx.pool);
    expect((await svc.stats(0, now)).today).toBe(0);
    expect((await svc.stats(-60, now)).today).toBe(1);
  });

  it('rate limits the visit endpoint', async () => {
    const limited = await buildTestApp({ rateLimits: { visit: { windowMs: 60000, max: 2 } } });
    const codes = [];
    for (let i = 0; i < 3; i++) codes.push((await request(limited.app).post('/api/visit').set('User-Agent', BROWSER)).status);
    expect(codes).toEqual([204, 204, 429]);
  });
});
