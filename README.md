# REDCAT — restaurant ordering platform website

Marketing site (React + Vite + Tailwind + Framer Motion + GSAP) with a working contact form, an Express + PostgreSQL API, and a private admin inbox at `/admin`.

```
frontend/   React app (marketing site + /admin inbox)
backend/    Express API, PostgreSQL access, admin auth
render.yaml Render Blueprint (web service + database)
```

## How the design is reproduced

The reference has two separate compositions, so the site has two separate layouts (`frontend/src/lib/layouts.js`):

| Layout  | Used at        | Reference width | Notes |
|---------|----------------|-----------------|-------|
| desktop | ≥ 900 px       | 955 units       | capped at 1280 px wide and centred; backgrounds and footer waves run edge to edge |
| mobile  | < 900 px       | 266 units       | capped at 600 px; has its own positions, sizes and guide-line path |

Every element is placed in *design pixels* measured from the reference (`1 unit = composition width / 955` or `/ 266`, via CSS container units), so the proportions stay identical at any width. To nudge something, edit its coordinates in `layouts.js`.

The intro video (`public/videos`) plays first: the landscape clip on desktop, the portrait clip on phones/portrait tablets. It plays with sound and has no skip button (if the browser blocks sound on a first visit it plays muted and shows "Tap anywhere for sound"); it fades out smoothly into the already-loaded site, is skipped for `prefers-reduced-motion`, never blocks the site if autoplay or loading fails, and plays once per browser session. The guide line (`animations/GuideLine.jsx`) is an SVG path whose `stroke-dashoffset` is scrubbed by GSAP ScrollTrigger across the page scroll, so it draws as you scroll down and un-draws when you scroll up.

## Local setup

Requirements: Node 20+ and PostgreSQL 14+.

```bash
npm run install:all

# database
createdb redcat
cp backend/.env.example backend/.env
# edit backend/.env: set DATABASE_URL and JWT_SECRET
#   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"

cd backend
npm run db:init                                              # creates the tables
npm run admin:create -- you@example.com "a-long-password"   # creates / resets the admin (min 10 chars)
cd ..

npm run dev:api    # API on http://localhost:4000
npm run dev:web    # site on http://localhost:5173  (proxies /api to :4000)
```

Admin inbox: <http://localhost:5173/admin>.

### Tests

```bash
npm test             # backend (Vitest + Supertest, in-memory Postgres) + frontend (Vitest + Testing Library)
```

Backend tests run the real Express app against `pg-mem`, so no database server is needed. The same flows were also verified against a real PostgreSQL 16 server.

## API

| Method | Path | Notes |
|--------|------|-------|
| POST | `/api/contact` | public, validated, rate limited (5 / 10 min / IP) |
| POST | `/api/admin/login` · `/logout` | httpOnly cookie session (JWT), login rate limited (10 / 15 min / IP) |
| GET | `/api/admin/me` | current session |
| GET | `/api/admin/messages?status=all\|read\|unread` | returns `messages` and `stats {total, unread}` |
| GET · PATCH · DELETE | `/api/admin/messages/:id` | PATCH body: `{ "is_read": true \| false }` |

Security: bcrypt (cost 12) password hashes in an `admins` table, created only through the CLI script; parameterized SQL everywhere; Helmet; CORS limited to `CLIENT_ORIGIN`; `SameSite` cookies plus an Origin check on state-changing admin requests; 10 kB body limit; honeypot field on the public form; no secrets in the frontend.

## Deploying (Render, single service)

1. Push the repo to GitHub and create a **Blueprint** from `render.yaml` (creates the web service and the Postgres database; `JWT_SECRET` is generated).
2. Set `CLIENT_ORIGIN` to the public URL of the service.
3. Open the service **Shell** and run `cd backend && npm run admin:create -- you@example.com "a-long-password"`.

The service builds the React app and Express serves it together with the API, so cookies are same-site. If you host the frontend separately, set `VITE_API_URL` at build time, `CLIENT_ORIGIN` to the frontend URL, and `COOKIE_SAMESITE=none` (HTTPS required).

Footer contacts (Instagram, WhatsApp, email) are set in `frontend/src/sections/Footer.jsx`.

**Visitor counter:** each browser session sends one anonymous `POST /api/visit` (no IP or personal data stored, bots ignored). The admin dashboard shows today / last 7 days / all-time. Behind Vercel + Render set `TRUST_PROXY=2`.
