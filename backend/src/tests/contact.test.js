import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { buildTestApp, validContact } from './helpers.js';

describe('POST /api/contact', () => {
  let ctx;
  beforeEach(async () => { ctx = await buildTestApp(); });

  it('stores a valid message in the database', async () => {
    const res = await request(ctx.app).post('/api/contact').send(validContact);
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ ok: true });
    const { rows } = await ctx.pool.query('SELECT * FROM contact_messages');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ name: 'Sara Benali', restaurant_name: 'Chez Sara', is_read: false });
  });

  it('rejects invalid input with field errors', async () => {
    const res = await request(ctx.app).post('/api/contact').send({ name: 'A', phone: 'abc', message: 'short' });
    expect(res.status).toBe(422);
    expect(Object.keys(res.body.error.fields).sort()).toEqual(['message', 'name', 'phone', 'restaurant_name']);
    const { rows } = await ctx.pool.query('SELECT * FROM contact_messages');
    expect(rows).toHaveLength(0);
  });

  it('is safe against SQL injection strings (stored as plain text)', async () => {
    const evil = "Robert'); DROP TABLE contact_messages;--";
    const res = await request(ctx.app).post('/api/contact').send({ ...validContact, name: evil });
    expect(res.status).toBe(201);
    const { rows } = await ctx.pool.query('SELECT name FROM contact_messages');
    expect(rows[0].name).toBe(evil);
  });

  it('silently drops honeypot submissions', async () => {
    const res = await request(ctx.app).post('/api/contact').send({ ...validContact, website: 'http://spam' });
    expect(res.status).toBe(201);
    const { rows } = await ctx.pool.query('SELECT * FROM contact_messages');
    expect(rows).toHaveLength(0);
  });

  it('returns 400 for malformed JSON', async () => {
    const res = await request(ctx.app).post('/api/contact').set('Content-Type', 'application/json').send('{bad');
    expect(res.status).toBe(400);
  });

  it('rate limits repeated submissions', async () => {
    const limited = await buildTestApp({ rateLimits: { contact: { windowMs: 60000, max: 2 }, login: { windowMs: 60000, max: 100 } } });
    const codes = [];
    for (let i = 0; i < 3; i++) codes.push((await request(limited.app).post('/api/contact').send(validContact)).status);
    expect(codes).toEqual([201, 201, 429]);
  });
});
