import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AdminPage from '../pages/AdminPage.jsx';

const res = (status, body) => Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(body) });

let db;
function installApi({ loggedIn = true } = {}) {
  let session = loggedIn;
  return vi.spyOn(globalThis, 'fetch').mockImplementation((url, init = {}) => {
    const method = init.method || 'GET';
    const path = url.replace('/api', '');
    if (path === '/admin/me') return session ? res(200, { admin: { email: 'admin@redcat.test' } }) : res(401, { error: { message: 'Authentication required' } });
    if (path === '/admin/login') {
      const body = JSON.parse(init.body);
      if (body.password === 'good-password-1') { session = true; return res(200, { admin: { email: body.email } }); }
      return res(401, { error: { message: 'Invalid email or password.' } });
    }
    if (path === '/admin/logout') { session = false; return res(200, { ok: true }); }
    if (path.startsWith('/admin/stats')) return res(200, { visits: { total: 1234, today: 56, last7: 789 } });
    if (path.startsWith('/admin/messages?')) {
      const status = new URL(url, 'http://x').searchParams.get('status');
      const items = db.filter((m) => status === 'all' || (status === 'read') === m.is_read);
      return res(200, { messages: items, stats: { total: db.length, unread: db.filter((m) => !m.is_read).length } });
    }
    const id = Number(path.split('/').pop());
    if (method === 'PATCH') { const m = db.find((x) => x.id === id); m.is_read = JSON.parse(init.body).is_read; return res(200, { message: m }); }
    if (method === 'DELETE') { db = db.filter((x) => x.id !== id); return res(204, null); }
    return res(404, {});
  });
}

beforeEach(() => {
  db = [
    { id: 2, name: 'Omar', restaurant_name: 'Le Souk', phone: '0600000002', message: 'Second message here please', is_read: false, created_at: '2026-12-02T10:00:00Z' },
    { id: 1, name: 'Sara', restaurant_name: 'Chez Sara', phone: '0600000001', message: 'First message here please', is_read: true, created_at: '2026-12-01T10:00:00Z' },
  ];
});

describe('AdminPage', () => {
  it('shows the login form when there is no session and signs in', async () => {
    installApi({ loggedIn: false });
    const user = userEvent.setup();
    render(<AdminPage />);
    await screen.findByRole('form', { name: /admin login/i });
    await user.type(screen.getByLabelText('Email'), 'admin@redcat.test');
    await user.type(screen.getByLabelText('Password'), 'wrong-password');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password.');
    await user.clear(screen.getByLabelText('Password'));
    await user.type(screen.getByLabelText('Password'), 'good-password-1');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() => expect(screen.getByTestId('stat-total')).toHaveTextContent('2'));
  });

  it('shows total and unread counts and the messages', async () => {
    installApi();
    render(<AdminPage />);
    await waitFor(() => expect(screen.getByTestId('stat-total')).toHaveTextContent('2'));
    expect(screen.getByTestId('stat-unread')).toHaveTextContent('1');
    expect(screen.getByText('Omar')).toBeInTheDocument();
    expect(screen.getByText('Sara')).toBeInTheDocument();
  });

  it('shows the visitor counters', async () => {
    const api = installApi();
    render(<AdminPage />);
    await waitFor(() => expect(screen.getByTestId('visits-today')).toHaveTextContent('56'));
    expect(screen.getByTestId('visits-last7')).toHaveTextContent('789');
    expect(screen.getByTestId('visits-total')).toHaveTextContent(/1,?234/);
    expect(api.mock.calls.some(([u]) => /\/admin\/stats\?tz=-?\d+/.test(u))).toBe(true); // sends the admin's time zone
  });

  it('opening an unread message marks it read; it can be marked unread again', async () => {
    installApi();
    const user = userEvent.setup();
    render(<AdminPage />);
    await user.click(await screen.findByText('Omar'));
    await waitFor(() => expect(screen.getByTestId('stat-unread')).toHaveTextContent('0'));
    const detail = screen.getByRole('region', { name: /message detail/i });
    expect(detail).toHaveTextContent('Second message here please');
    expect(detail).toHaveTextContent('0600000002');
    await user.click(screen.getByRole('button', { name: /mark as unread/i }));
    await waitFor(() => expect(screen.getByTestId('stat-unread')).toHaveTextContent('1'));
  });

  it('filters read / unread', async () => {
    installApi();
    const user = userEvent.setup();
    render(<AdminPage />);
    await screen.findByText('Omar');
    await user.click(screen.getByRole('tab', { name: 'Unread' }));
    await waitFor(() => expect(screen.queryByText('Sara')).not.toBeInTheDocument());
    expect(screen.getByText('Omar')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Read' }));
    await waitFor(() => expect(screen.queryByText('Omar')).not.toBeInTheDocument());
    expect(screen.getByText('Sara')).toBeInTheDocument();
  });

  it('deletes a message after confirmation', async () => {
    installApi();
    const user = userEvent.setup();
    render(<AdminPage />);
    await user.click(await screen.findByText('Sara'));
    await user.click(screen.getByRole('button', { name: 'Delete' }));
    await user.click(screen.getByRole('button', { name: /yes, delete/i }));
    await waitFor(() => expect(screen.queryByText('Sara')).not.toBeInTheDocument());
    expect(screen.getByTestId('stat-total')).toHaveTextContent('1');
  });

  it('logs out', async () => {
    installApi();
    const user = userEvent.setup();
    render(<AdminPage />);
    await user.click(await screen.findByRole('button', { name: /log out/i }));
    expect(await screen.findByRole('form', { name: /admin login/i })).toBeInTheDocument();
  });
});
