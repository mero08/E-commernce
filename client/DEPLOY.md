# Deploy to Vercel via GitHub

## The problem you had

**404 errors** mean Vercel could not find your API routes — not a database issue.  
The React app loaded, but `/api/*` had no server behind it.

This project now uses **one Express API** at `client/api/index.js` that Vercel can deploy reliably.

---

## Step 1 — Push the correct files to GitHub

Your repo must include these folders inside `client/`:

```
client/
├── api/
│   └── index.js          ← API entry (required)
├── server/
│   ├── app.js
│   ├── lib/
│   ├── routes/
│   └── fixtures/
├── src/
├── package.json
├── vercel.json
└── vite.config.js
```

**Do NOT commit:** `node_modules/`, `.env`, `dist/`

### Option A — Full monorepo on GitHub

Push the whole `E-commerce Dashboard` folder.  
On Vercel, set **Root Directory** = `client`.

### Option B — Client-only repo on GitHub

Copy only the `client/` folder contents to your GitHub repo root.

---

## Step 2 — Create / connect Vercel project

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. **Import** your GitHub repo `mero08/E-commernce`
3. Configure:

| Setting | Value |
|---------|-------|
| **Root Directory** | `client` (monorepo) OR `.` (client-only repo) |
| **Framework Preset** | Other |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |

4. Click **Deploy** (it may fail first if env vars missing — add them in Step 3)

---

## Step 3 — Add environment variables

Vercel → Your Project → **Settings** → **Environment Variables**

Add for **Production**, **Preview**, and **Development**:

| Name | Value |
|------|-------|
| `SUPABASE_URL` | `https://gmriffuodrwgqxqtnvsv.supabase.co` |
| `SUPABASE_ANON_KEY` | your anon key from Supabase dashboard |

Then **Redeploy** (Deployments → ⋯ → Redeploy).

---

## Step 4 — Verify API works

Open in browser:

1. `https://YOUR-APP.vercel.app/api/health`  
   → `{"ok":true,"message":"API is running"}`

2. `https://YOUR-APP.vercel.app/api/dashboard/overview`  
   → JSON with `stats`, `salesTrends`, etc.

3. Open the app — dashboard should load data (no 404 banner).

---

## Step 5 — Supabase database

If API returns **500** (not 404), run SQL in Supabase:

1. `sql/001_schema.sql`
2. `sql/002_seed.sql`

---

## Local development

From project root:

```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173  
- API (local): http://localhost:5000  

---

## Quick checklist

- [ ] `client/api/index.js` exists on GitHub
- [ ] `client/server/` exists on GitHub
- [ ] `client/vercel.json` exists on GitHub
- [ ] Vercel env vars `SUPABASE_URL` + `SUPABASE_ANON_KEY` set
- [ ] Root Directory points to `client` (or `.` if client-only repo)
- [ ] `/api/health` returns JSON after redeploy
