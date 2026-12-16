import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { buildTestApp } from './helpers.js';

describe('single-service deployment (SERVE_FRONTEND)', () => {
  it('serves the SPA for client routes, but unknown /api routes stay JSON 404', async () => {
    const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'redcat-dist-'));
    fs.writeFileSync(path.join(dist, 'index.html'), '<!doctype html><title>REDCAT</title>');
    const { app } = await buildTestApp({ serveFrontend: true, frontendDist: dist });
    expect((await request(app).get('/')).text).toContain('REDCAT');
    expect((await request(app).get('/admin')).status).toBe(200);
    const api = await request(app).get('/api/nope');
    expect(api.status).toBe(404);
    expect(api.body.error.message).toBe('Not found');
  });
});
