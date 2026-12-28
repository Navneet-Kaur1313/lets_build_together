# Deployment Guide — Vercel (Frontend) + Render (Backend API)

Your project is pre-configured for free-tier production deployment on **Vercel** + **Render**.

## 1. Push Project to GitHub
1. Create a new repository on GitHub (e.g. `lets-build-together`).
2. From the project root (`OUR_COMPANY`), run:
   ```bash
   git init
   git add .
   git commit -m "Initial production release - Let's Build Together"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/lets-build-together.git
   git push -u origin main
   ```
   *(Your `.env` secrets and `node_modules/` are safely excluded by `.gitignore`.)*

## 2. Deploy the Node.js API on Render
1. Sign in to [Render](https://render.com) → **New → Web Service** (or **Blueprint** using `render.yaml`).
2. Connect your GitHub repo and configure:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Add Environment Variables (from `server/.env.example`):
   - `MONGO_URI` (optional free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster URI; if left unset, the server falls back to local JSON storage — note Render's free disk resets on restart, so add MongoDB Atlas for permanent cloud storage!)
   - `JWT_SECRET` (auto-generated or any strong random string)
   - `CLIENT_URL` (your Vercel URL from Step 3, e.g. `https://lets-build-together.vercel.app`)
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD`
   - Optional Gmail notifications: `MAIL_USER` (`letsbuildtogether.services@gmail.com`), `MAIL_PASS` (16-char Gmail App Password), `MAIL_TO` (`letsbuildtogether.services@gmail.com`)
4. Copy your live Render URL, e.g. `https://lets-build-together-api.onrender.com`.

## 3. Deploy the React Frontend on Vercel
1. Sign in to [Vercel](https://vercel.com) → **Add New → Project**.
2. Import the same GitHub repo and configure:
   - **Root Directory:** `client`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add Environment Variable:
   - `VITE_API_URL` = `https://YOUR-RENDER-SERVICE.onrender.com/api`
4. Click **Deploy**! `client/vercel.json` is already configured for SPA routing across `/en`, `/fr`, `/pa`, `/quote`, `/broker`, `/gallery`, `/login`, and `/dashboard`.

## 4. Final Client Handoff Checklist
- [ ] Replace RBQ compliance placeholder text with your client's actual RBQ License # once issued/provided.
- [ ] Confirm owner email (`letsbuildtogether.services@gmail.com`) & phone (`+1 647-713-1806`) on live site.
- [ ] Update `CLIENT_URL` on Render to match your live Vercel domain (or custom `.ca` domain).
- [ ] Change `ADMIN_PASSWORD` from the local demo password before handing over the Owner Portal.
