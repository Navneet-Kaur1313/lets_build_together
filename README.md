# Let's Build Together / Construisons Ensemble / ਆਓ ਮਿਲ ਕੇ ਬਣਾਈਏ

Full-stack trilingual construction & renovation platform built for **Laval & Montreal, QC, Canada** using **React 19 + Vite**, **Framer Motion**, **i18next (English / French / Punjabi)**, and **Node.js + Express + MongoDB (with automatic local JSON fallback)**.

## Quick Start (One Click)

Double-click **`Start-Website.bat`** in the project root to start:
- **Backend API**: `http://localhost:5000/api/health`
- **Frontend Website**: `http://localhost:5173`

Or run manually in two terminals:

```bash
# Terminal 1 - Backend API
cd server
npm start

# Terminal 2 - React Frontend
cd client
npm run dev
```

## Key Features

- **Trilingual Support (`EN` / `FR` / `ਪੰਜਾਬੀ`)** — Instant URL-synced switcher (`/:lang`) translating every page, service card, form, confirmation, gallery, and owner dashboard.
- **Client Estimate Request Form (`/:lang/quote`)** — Full Canadian-standard intake (Residential / Commercial, CAD budget range, timeline, service selector, city/neighborhood).
- **New Broker Form (`/:lang/broker`)** — Dedicated partner & referral form for real estate brokers (OACIQ/provincial license), mortgage brokers, commercial agents, and property managers.
- **Connect Directly With the Owner (`/:lang#owner`)** — One-tap Call (`+1 647-713-1806`), WhatsApp chat, email, availability, and direct message form.
- **Filterable Portfolio Gallery (`/:lang/gallery`)** — Animated category filters and full-screen image lightbox.
- **Owner Command Center (`/:lang/login` → `/:lang/dashboard`)** — Manage Client Requests and Broker Forms, filter/search, update lead status (`New` / `Contacted` / `Scheduled` / `Closed`), and export CSV reports.
  - **Local Admin Login**: `admin@construisonsensemble.ca` / `Build2026!` (or click **Use Demo Admin Mode**).

## Production Notes

- Update `server/.env` with your real `MONGO_URI`, `JWT_SECRET`, `MAIL_USER`, `MAIL_PASS` (Gmail App Password), and `CLIENT_URL` before deploying.
- While `MONGO_URI` is left as a placeholder, the Node.js server automatically persists all submitted requests and broker forms in `server/data/` as JSON so your presentation and client demos work reliably offline or locally.
# lets_build_together
Let's Build Together website
