import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { buildTestApp, validContact, ADMIN } from './helpers.js';

async function login(app) {
  const res = await request(app).post('/api/admin/login').send(ADMIN);
  return res.headers['set-cookie'];
}

describe('admin authentication', () => {
  let ctx;
  beforeEach(async () => { ctx = await buildTestApp(); });

  it('logs in with correct credentials and sets an httpOnly cookie', async () => {
    const res = await request(ctx.app).post('/api/admin/login').send(ADMIN);
    expect(res.status).toBe(200);
    expect(res.body.admin.email).toBe(ADMIN.email);
    expect(res.headers['set-cookie'][0]).toMatch(/redcat_admin=.*HttpOnly/i);
  });

  it('rejects wrong password and unknown email with the same message', async () => {
    const a = await request(ctx.app).post('/api/admin/login').send({ email: ADMIN.email, password: 'nope-nope-nope' });
    const b = await request(ctx.app).post('/api/admin/login').send({ email: 'x@y.com', password: 'nope-nope-nope' });
    expect(a.status).toBe(401);
    expect(b.status).toBe(401);
    expect(a.body.error.message).toBe(b.body.error.message);
  });

  it('never stores the password in plain text', async () => {
    const { rows } = await ctx.pool.query('SELECT password_hash FROM admins');
    expect(rows[0].password_hash).toMatch(/^\$2[aby]\$/);
    expect(rows[0].password_hash).not.toContain(ADMIN.password);
  });

  it('rate limits login attempts', async () => {
    const limited = await buildTestApp({ rateLimits: { contact: { windowMs: 60000, max: 100 }, login: { windowMs: 60000, max: 2 } } });
    const bad = { email: ADMIN.email, password: 'wrong-wrong-wrong' };
    const codes = [];
    for (let i = 0; i < 3; i++) codes.push((await request(limited.app).post('/api/admin/login').send(bad)).status);
    expect(codes).toEqual([401, 401, 429]);
  });

  it('logout clears the session', async () => {
    const cookie = await login(ctx.app);
    const res = await request(ctx.app).post('/api/admin/logout').set('Cookie', cookie);
    expect(res.status).toBe(200);
    expect(res.headers['set-cookie'][0]).toMatch(/redcat_admin=;/);
  });

  it('blocks protected endpoints without a session', async () => {
    expect((await request(ctx.app).get('/api/admin/messages')).status).toBe(401);
    expect((await request(ctx.app).get('/api/admin/messages/1')).status).toBe(401);
    expect((await request(ctx.app).patch('/api/admin/messages/1').send({ is_read: true })).status).toBe(401);
    expect((await request(ctx.app).delete('/api/admin/messages/1')).status).toBe(401);
  });

  it('rejects a tampered token', async () => {
    const res = await request(ctx.app).get('/api/admin/messages').set('Cookie', 'redcat_admin=not.a.token');
    expect(res.status).toBe(401);
  });

  it('refuses state changes from a foreign origin', async () => {
    const cookie = await login(ctx.app);
    const res = await request(ctx.app).delete('/api/admin/messages/1').set('Cookie', cookie).set('Origin', 'https://evil.example');
    expect(res.status).toBe(403);
  });
});

describe('admin messages', () => {
  let ctx, cookie;
  beforeEach(async () => {
    ctx = await buildTestApp();
    for (let i = 1; i <= 3; i++) await request(ctx.app).post('/api/contact').send({ ...validContact, name: `Customer ${i}` });
    cookie = await login(ctx.app);
  });

  it('lists messages with total and unread counts, newest first', async () => {
    const res = await request(ctx.app).get('/api/admin/messages').set('Cookie', cookie);
    expect(res.status).toBe(200);
    expect(res.body.stats).toEqual({ total: 3, unread: 3 });
    expect(res.body.messages.map((m) => m.name)).toEqual(['Customer 3', 'Customer 2', 'Customer 1']);
  });

  it('gets a single message and 404s for unknown / 400s for bad ids', async () => {
    const ok = await request(ctx.app).get('/api/admin/messages/1').set('Cookie', cookie);
    expect(ok.status).toBe(200);
    expect(ok.body.message.name).toBe('Customer 1');
    expect((await request(ctx.app).get('/api/admin/messages/999').set('Cookie', cookie)).status).toBe(404);
    expect((await request(ctx.app).get('/api/admin/messages/abc').set('Cookie', cookie)).status).toBe(400);
  });

  it('marks messages read / unread and filters by status', async () => {
    const read = await request(ctx.app).patch('/api/admin/messages/2').set('Cookie', cookie).send({ is_read: true });
    expect(read.status).toBe(200);
    expect(read.body.message.is_read).toBe(true);

    const unread = await request(ctx.app).get('/api/admin/messages?status=unread').set('Cookie', cookie);
    expect(unread.body.messages).toHaveLength(2);
    expect(unread.body.stats.unread).toBe(2);
    const onlyRead = await request(ctx.app).get('/api/admin/messages?status=read').set('Cookie', cookie);
    expect(onlyRead.body.messages.map((m) => m.id)).toEqual([2]);

    const back = await request(ctx.app).patch('/api/admin/messages/2').set('Cookie', cookie).send({ is_read: false });
    expect(back.body.message.is_read).toBe(false);
  });

  it('validates the PATCH body', async () => {
    const res = await request(ctx.app).patch('/api/admin/messages/1').set('Cookie', cookie).send({ is_read: 'yes' });
    expect(res.status).toBe(400);
  });

  it('deletes a message', async () => {
    const del = await request(ctx.app).delete('/api/admin/messages/1').set('Cookie', cookie);
    expect(del.status).toBe(204);
    expect((await request(ctx.app).get('/api/admin/messages/1').set('Cookie', cookie)).status).toBe(404);
    expect((await request(ctx.app).delete('/api/admin/messages/1').set('Cookie', cookie)).status).toBe(404);
    const list = await request(ctx.app).get('/api/admin/messages').set('Cookie', cookie);
    expect(list.body.stats.total).toBe(2);
  });
});
