import { useCallback, useEffect, useState } from 'react';
import { api, ApiError } from '../lib/api.js';
import logo from '../assets/logo-256.webp';

const FILTERS = [['all', 'All'], ['unread', 'Unread'], ['read', 'Read']];
const fmt = (iso) => new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

function Shell({ children, right }) {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg,#fddcda,#fff6f4 220px)' }}>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2 text-xl font-extrabold text-burgundy">
          <img src={logo} alt="" className="h-8 w-auto" /> REDCAT <span className="ml-2 rounded-full bg-white/70 px-3 py-0.5 text-xs font-bold text-red-brand">Inbox</span>
        </div>
        {right}
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-16">{children}</main>
    </div>
  );
}

function Login({ onLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const { admin } = await api('/admin/login', { method: 'POST', body: { email, password } });
      onLoggedIn(admin);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Shell>
      <form onSubmit={submit} className="mx-auto mt-16 max-w-sm rounded-3xl bg-white/80 p-7 shadow-[0_20px_50px_rgba(242,13,46,.12)]" aria-label="Admin login">
        <h1 className="m-0 text-2xl font-extrabold text-wine">Admin sign in</h1>
        <p className="mb-5 mt-1 text-sm text-muted">Private inbox for website inquiries.</p>
        <label className="block text-sm font-bold text-wine" htmlFor="admin-email">Email</label>
        <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)}
          className="mb-4 mt-1 w-full rounded-xl border border-red-100 bg-white px-3 py-2.5 outline-none focus:border-red-brand" />
        <label className="block text-sm font-bold text-wine" htmlFor="admin-password">Password</label>
        <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)}
          className="mb-4 mt-1 w-full rounded-xl border border-red-100 bg-white px-3 py-2.5 outline-none focus:border-red-brand" />
        {error && <p role="alert" className="mb-3 text-sm font-semibold text-red-brand">{error}</p>}
        <button disabled={busy} className="w-full rounded-full bg-red-brand py-3 font-bold text-white shadow-[0_8px_18px_rgba(242,13,46,.3)] disabled:opacity-70">
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </Shell>
  );
}

function Inbox({ admin, onLoggedOut }) {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, unread: 0 });
  const [visits, setVisits] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirming, setConfirming] = useState(false);

  const handle = useCallback((err) => {
    if (err instanceof ApiError && err.status === 401) onLoggedOut();
    else setError(err.message);
  }, [onLoggedOut]);

  const load = useCallback(async () => {
    try {
      const data = await api(`/admin/messages?status=${filter}`);
      setItems(data.messages);
      setStats(data.stats);
      setError('');
    } catch (err) { handle(err); } finally { setLoading(false); }
  }, [filter, handle]);

  useEffect(() => { setLoading(true); load(); }, [load]);

  // visitor numbers: refreshed on open and every minute; never blocks the inbox if it fails
  useEffect(() => {
    let alive = true;
    const loadVisits = () => api(`/admin/stats?tz=${new Date().getTimezoneOffset()}`).then((d) => alive && setVisits(d.visits)).catch(() => {});
    loadVisits();
    const t = setInterval(loadVisits, 60000);
    return () => { alive = false; clearInterval(t); };
  }, []);

  const selected = items.find((m) => m.id === selectedId) || null;

  const setRead = async (m, is_read) => {
    try {
      await api(`/admin/messages/${m.id}`, { method: 'PATCH', body: { is_read } });
      await load();
    } catch (err) { handle(err); }
  };

  const open = (m) => {
    setSelectedId(m.id);
    setConfirming(false);
    if (!m.is_read) setRead(m, true);
  };

  const remove = async (m) => {
    try {
      await api(`/admin/messages/${m.id}`, { method: 'DELETE' });
      setSelectedId(null);
      setConfirming(false);
      await load();
    } catch (err) { handle(err); }
  };

  const logout = async () => { try { await api('/admin/logout', { method: 'POST' }); } finally { onLoggedOut(); } };

  return (
    <Shell right={
      <div className="flex items-center gap-3 text-sm">
        <span className="hidden text-muted sm:inline">{admin.email}</span>
        <button onClick={logout} className="rounded-full bg-white px-4 py-1.5 font-bold text-wine shadow">Log out</button>
      </div>}>
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-2xl bg-white/80 p-4 shadow-[0_10px_26px_rgba(242,13,46,.08)]">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Total messages</div>
          <div data-testid="stat-total" className="text-3xl font-extrabold text-wine">{stats.total}</div>
        </div>
        <div className="rounded-2xl bg-white/80 p-4 shadow-[0_10px_26px_rgba(242,13,46,.08)]">
          <div className="text-xs font-bold uppercase tracking-wide text-muted">Unread</div>
          <div data-testid="stat-unread" className="text-3xl font-extrabold text-red-brand">{stats.unread}</div>
        </div>
        {[['Visitors today', 'today'], ['Last 7 days', 'last7'], ['All-time visits', 'total']].map(([label, key]) => (
          <div key={key} className="rounded-2xl bg-wine p-4 text-white shadow-[0_10px_26px_rgba(94,14,25,.25)]">
            <div className="text-xs font-bold uppercase tracking-wide text-white/70">{label}</div>
            <div data-testid={`visits-${key}`} className="text-3xl font-extrabold">{visits ? visits[key].toLocaleString() : '–'}</div>
          </div>
        ))}
      </div>

      <div role="tablist" aria-label="Filter messages" className="mb-4 flex gap-2">
        {FILTERS.map(([key, label]) => (
          <button key={key} role="tab" aria-selected={filter === key} onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-1.5 text-sm font-bold ${filter === key ? 'bg-red-brand text-white' : 'bg-white/80 text-wine'}`}>
            {label}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="mb-3 font-semibold text-red-brand">{error}</p>}

      <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <ul className="m-0 list-none space-y-2 p-0" aria-label="Messages">
          {loading && <li className="text-muted">Loading…</li>}
          {!loading && items.length === 0 && <li className="rounded-2xl bg-white/70 p-6 text-center text-muted">No messages here yet.</li>}
          {items.map((m) => (
            <li key={m.id}>
              <button onClick={() => open(m)} aria-current={selectedId === m.id}
                className={`w-full rounded-2xl p-4 text-left shadow-[0_8px_20px_rgba(242,13,46,.07)] ${selectedId === m.id ? 'bg-white ring-2 ring-red-brand' : 'bg-white/80'}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className={`truncate ${m.is_read ? 'font-semibold text-muted' : 'font-extrabold text-wine'}`}>{m.name}</span>
                  {!m.is_read && <span className="rounded-full bg-red-brand px-2 py-0.5 text-[10px] font-bold uppercase text-white">New</span>}
                </div>
                <div className="truncate text-sm text-muted">{m.restaurant_name}</div>
                <div className="mt-1 truncate text-sm text-wine/80">{m.message}</div>
                <div className="mt-1 text-xs text-muted">{fmt(m.created_at)}</div>
              </button>
            </li>
          ))}
        </ul>

        <section aria-label="Message detail" className="rounded-3xl bg-white/85 p-6 shadow-[0_16px_40px_rgba(242,13,46,.1)] md:sticky md:top-4 md:self-start">
          {!selected ? (
            <p className="m-0 text-muted">Select a message to read it.</p>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="m-0 text-xl font-extrabold text-wine">{selected.name}</h2>
                  <p className="m-0 text-muted">{selected.restaurant_name}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${selected.is_read ? 'bg-blush text-wine' : 'bg-red-brand text-white'}`}>
                  {selected.is_read ? 'Read' : 'Unread'}
                </span>
              </div>
              <dl className="my-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                <dt className="font-bold text-wine">Phone / WhatsApp</dt>
                <dd className="m-0"><a className="text-red-brand underline" href={`tel:${selected.phone.replace(/[^\d+]/g, '')}`}>{selected.phone}</a></dd>
                <dt className="font-bold text-wine">Received</dt>
                <dd className="m-0">{fmt(selected.created_at)}</dd>
              </dl>
              <p className="whitespace-pre-wrap break-words rounded-2xl bg-blush/60 p-4 text-wine">{selected.message}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button onClick={() => setRead(selected, !selected.is_read)} className="rounded-full bg-wine px-4 py-2 text-sm font-bold text-white">
                  {selected.is_read ? 'Mark as unread' : 'Mark as read'}
                </button>
                {!confirming ? (
                  <button onClick={() => setConfirming(true)} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-red-brand shadow">Delete</button>
                ) : (
                  <span className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-wine">Delete permanently?</span>
                    <button onClick={() => remove(selected)} className="rounded-full bg-red-brand px-4 py-2 font-bold text-white">Yes, delete</button>
                    <button onClick={() => setConfirming(false)} className="rounded-full bg-white px-4 py-2 font-bold text-wine shadow">Cancel</button>
                  </span>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </Shell>
  );
}

export default function AdminPage() {
  const [state, setState] = useState({ checking: true, admin: null });

  useEffect(() => {
    document.title = 'REDCAT Admin';
    api('/admin/me').then(({ admin }) => setState({ checking: false, admin })).catch(() => setState({ checking: false, admin: null }));
  }, []);

  if (state.checking) return <Shell><p className="text-muted">Loading…</p></Shell>;
  if (!state.admin) return <Login onLoggedIn={(admin) => setState({ checking: false, admin })} />;
  return <Inbox admin={state.admin} onLoggedOut={() => setState({ checking: false, admin: null })} />;
}
