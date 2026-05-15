# Gala — AI Itinerary Maker for Makati

Gala is an AI-powered day-planner for Makati, Philippines. Pick a neighborhood, group size, budget, and vibe — Gala returns a 4-stop day plan with estimated costs, travel tips, and an AI-written reason for each stop.

**Stack:** React (Vite) · FastAPI · Claude (Anthropic SDK) · Tailwind CSS v4
**Data:** 46 hand-curated Makati spots across attractions, restaurants, cafés, shopping, nightlife, and experiences.

---

## Project structure

```
gala/
├── backend/                 # FastAPI + Claude
│   ├── main.py
│   ├── prompt.py
│   ├── spots.json           # generated from ../spots.js
│   ├── convert_spots.mjs    # regenerate spots.json from spots.js
│   ├── requirements.txt
│   └── .env.example
├── frontend/                # React + Vite + Tailwind
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── components/
│   │   │   ├── InputForm.jsx
│   │   │   └── ItineraryCard.jsx
│   │   └── data/spots.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── spots.js                 # source-of-truth Makati spot data
└── GALA_BUILD_PLAN.md       # original hackathon build plan
```

---

## Prerequisites

- **Node.js** 18+ (for the frontend)
- **Python** 3.10+ (for the backend)
- **Anthropic API key** — get one at https://console.anthropic.com/

---

## How to run (local dev)

You need **two terminals** — one for the backend, one for the frontend.

### 1. Backend (FastAPI)

```bash
cd backend

# Create + activate a virtual environment (recommended)
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Add your Anthropic API key
cp .env.example .env
# then edit .env and paste your real ANTHROPIC_API_KEY

# Start the API on http://localhost:8000
uvicorn main:app --reload --port 8000
```

Quick check: open http://localhost:8000/api/ping — you should see `{"status":"ok","spots":46}`.

### 2. Frontend (Vite + React)

```bash
cd frontend
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173). The Vite dev server proxies `/api/*` to the backend on port 8000.

### 3. Use it

1. Pick a neighborhood (e.g. Poblacion).
2. Slide group size + budget.
3. Pick a vibe (chill, foodie, culture, nature, nightlife, shopping).
4. Click **Plan my day →**.

The two preset buttons at the top (Foodie crawl · Poblacion / Chill culture · Ayala) are one-click demo shortcuts.

---

## Updating the spot data

`spots.js` (in the repo root) is the source of truth. After editing it:

```bash
cd backend
node convert_spots.mjs   # regenerates spots.json
```

The frontend reads `frontend/src/data/spots.js` for the neighborhood dropdown — keep them in sync (or just `cp spots.js frontend/src/data/spots.js`).

---

## Deployment notes

**Option A — Vercel (frontend) + Railway/Render (backend):**
- Deploy `frontend/` to Vercel; set the build command to `npm run build`, output dir `dist/`.
- Deploy `backend/` to Railway/Render; set `ANTHROPIC_API_KEY` as a secret.
- Update `vite.config.js` proxy (or use `VITE_API_URL` in `App.jsx`) to point at the deployed backend.

**Option B — Single server:**
- Run `npm run build` in `frontend/`, copy `dist/` into `backend/static/`, and mount it in `main.py` with `app.mount("/", StaticFiles(directory="static", html=True))`.

---

*Built for the hackathon sprint · Group 5 · III-BCSAD · UMak*
