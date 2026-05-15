# Gala — AI Itinerary Maker
## Hackathon Build Plan · React Web App · 3-Hour Sprint

---

## Overview

Gala is an AI-powered tourism itinerary generator for the Philippines. A user inputs their area, group size, budget, and vibe — and the app returns a full day plan: 4 stops with estimated costs, travel tips, and an AI-written reason for each pick. No maps, no heatmaps. Just smart, fast, beautiful recommendations.

**Stack:** React (Vite) · FastAPI · Claude API (`claude-sonnet-4-20250514`) · Tailwind CSS

**Target areas:** Antipolo · Binangonan · Quezon City

---

## Project Structure

```
gala/
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── InputForm.jsx
│   │   │   ├── ItineraryCard.jsx
│   │   │   ├── LoadingState.jsx
│   │   │   └── CostBadge.jsx
│   │   ├── data/
│   │   │   └── spots.js       # pre-seeded destination data
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                # FastAPI
│   ├── main.py
│   ├── prompt.py
│   ├── spots.json
│   └── requirements.txt
│
└── README.md
```

---

## Hour 1 — Foundation (0:00–1:00)

### 1.1 Frontend scaffold

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install tailwindcss @tailwindcss/vite axios
```

`vite.config.js`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: { '/api': 'http://localhost:8000' } }
})
```

### 1.2 Backend scaffold

```bash
pip install fastapi uvicorn anthropic python-dotenv
```

`backend/main.py` — skeleton:
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from prompt import build_itinerary
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ItineraryRequest(BaseModel):
    area: str
    group_size: int
    budget: int
    vibe: str

@app.post("/api/itinerary")
async def generate_itinerary(req: ItineraryRequest):
    result = await build_itinerary(req.area, req.group_size, req.budget, req.vibe)
    return result

@app.get("/api/ping")
def ping():
    return {"status": "ok"}
```

Start dev server:
```bash
uvicorn main:app --reload --port 8000
```

### 1.3 Destination data

`backend/spots.json` — pre-seeded, no live API needed:
```json
[
  { "name": "Hinulugang Taktak", "area": "Antipolo", "type": "nature", "cost": 50, "hours": "8AM–5PM" },
  { "name": "Pinto Art Museum", "area": "Antipolo", "type": "culture", "cost": 200, "hours": "9AM–6PM" },
  { "name": "Café de Antipolo", "area": "Antipolo", "type": "food", "cost": 150, "hours": "7AM–9PM" },
  { "name": "Mystical Cave", "area": "Antipolo", "type": "nature", "cost": 80, "hours": "8AM–5PM" },
  { "name": "Binangonan Fish Port", "area": "Binangonan", "type": "food", "cost": 200, "hours": "5AM–2PM" },
  { "name": "Talim Island", "area": "Binangonan", "type": "nature", "cost": 100, "hours": "all day" },
  { "name": "Angono Petroglyphs", "area": "Binangonan", "type": "culture", "cost": 30, "hours": "8AM–5PM" },
  { "name": "La Mesa Eco Park", "area": "Quezon City", "type": "nature", "cost": 50, "hours": "8AM–5PM" },
  { "name": "Eastwood City", "area": "Quezon City", "type": "leisure", "cost": 300, "hours": "10AM–10PM" },
  { "name": "Quezon Memorial Circle", "area": "Quezon City", "type": "culture", "cost": 0, "hours": "5AM–9PM" },
  { "name": "Maginhawa Food Park", "area": "Quezon City", "type": "food", "cost": 250, "hours": "5PM–12AM" },
  { "name": "Art In Island", "area": "Quezon City", "type": "culture", "cost": 350, "hours": "9AM–8PM" }
]
```

---

## Hour 2 — AI Core (1:00–2:00)

### 2.1 Claude API prompt

`backend/prompt.py`:
```python
import anthropic
import json
import os
from dotenv import load_dotenv

load_dotenv()

client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

with open("spots.json") as f:
    ALL_SPOTS = json.load(f)

SYSTEM_PROMPT = """You are Gala, a smart tourism assistant for the Philippines.
Given a user's preferences, generate a JSON day itinerary using ONLY spots from the provided list.

Rules:
- 4 stops: morning (8-10AM), lunch (12PM), afternoon (2-4PM), merienda/dinner (5-7PM)
- Stay within the user's budget per person
- Match the vibe — nature=outdoor parks/falls, culture=museums/heritage, chill=cafés/parks, foodie=restaurants/markets
- ai_reason must be 1 conversational sentence in a friendly tone

Respond ONLY with valid JSON. No markdown, no backticks, no explanation.

Format:
{
  "itinerary": [
    {
      "time": "8:00 AM",
      "spot": "Spot Name",
      "type": "nature",
      "estimated_cost": 50,
      "ai_reason": "Great opening spot for your vibe that won't eat into your budget.",
      "travel_tip": "Short practical tip on how to get there."
    }
  ],
  "total_estimated_cost": 420,
  "best_for": "One short label like 'Chill nature day with friends'"
}"""

async def build_itinerary(area: str, group_size: int, budget: int, vibe: str):
    spots_for_area = [s for s in ALL_SPOTS if s["area"] == area]

    user_message = f"""
User preferences:
- Area: {area}
- Group size: {group_size} people
- Budget per person: ₱{budget}
- Vibe: {vibe}

Available spots:
{json.dumps(spots_for_area, indent=2)}

Generate a 4-stop day itinerary. Keep total estimated_cost under ₱{budget}.
"""

    message = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=1000,
        messages=[
            {"role": "user", "content": user_message}
        ],
        system=SYSTEM_PROMPT
    )

    raw = message.content[0].text.strip()
    return json.loads(raw)
```

`.env`:
```
ANTHROPIC_API_KEY=sk-ant-...
```

### 2.2 React — input form

`src/components/InputForm.jsx`:
```jsx
const VIBES = ["nature", "culture", "chill", "foodie"]
const AREAS = ["Antipolo", "Binangonan", "Quezon City"]

export default function InputForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    area: "Antipolo",
    group_size: 3,
    budget: 500,
    vibe: "nature"
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(form) }}
      className="flex flex-col gap-5 max-w-md mx-auto">

      <div>
        <label className="block text-sm font-medium mb-2">Area</label>
        <div className="flex gap-2 flex-wrap">
          {AREAS.map(a => (
            <button type="button" key={a}
              onClick={() => set("area", a)}
              className={`px-4 py-2 rounded-full text-sm border transition-all
                ${form.area === a
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "border-gray-300 hover:border-emerald-400"}`}>
              {a}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Group size — {form.group_size} {form.group_size === 1 ? "person" : "people"}
        </label>
        <input type="range" min="1" max="10" value={form.group_size}
          onChange={e => set("group_size", Number(e.target.value))}
          className="w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Budget per person — ₱{form.budget}
        </label>
        <input type="range" min="100" max="2000" step="50" value={form.budget}
          onChange={e => set("budget", Number(e.target.value))}
          className="w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Vibe</label>
        <div className="flex gap-2 flex-wrap">
          {VIBES.map(v => (
            <button type="button" key={v}
              onClick={() => set("vibe", v)}
              className={`px-4 py-2 rounded-full text-sm border transition-all capitalize
                ${form.vibe === v
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "border-gray-300 hover:border-emerald-400"}`}>
              {v}
            </button>
          ))}
        </div>
      </div>

      <button type="submit" disabled={loading}
        className="mt-2 w-full py-3 bg-emerald-600 text-white rounded-xl
          font-medium hover:bg-emerald-700 active:scale-95 transition-all
          disabled:opacity-50 disabled:cursor-not-allowed">
        {loading ? "Planning your day..." : "Plan my day →"}
      </button>
    </form>
  )
}
```

### 2.3 React — itinerary card

`src/components/ItineraryCard.jsx`:
```jsx
const TYPE_COLORS = {
  nature:  "bg-green-100 text-green-800",
  culture: "bg-purple-100 text-purple-800",
  food:    "bg-orange-100 text-orange-800",
  chill:   "bg-blue-100 text-blue-800",
  leisure: "bg-pink-100 text-pink-800",
}

export default function ItineraryCard({ stop, index }) {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 rounded-full bg-emerald-600 text-white text-sm
          font-semibold flex items-center justify-center flex-shrink-0">
          {index + 1}
        </div>
        {index < 3 && <div className="w-px flex-1 bg-gray-200 mt-2" />}
      </div>

      <div className="flex-1 min-w-0 pb-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <p className="text-xs text-gray-400 font-medium">{stop.time}</p>
            <h3 className="font-semibold text-gray-900">{stop.spot}</h3>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium
              ${TYPE_COLORS[stop.type] || "bg-gray-100 text-gray-700"}`}>
              {stop.type}
            </span>
            <span className="text-sm font-semibold text-emerald-700">
              ₱{stop.estimated_cost}
            </span>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-2">{stop.ai_reason}</p>

        <p className="text-xs text-gray-400 flex items-center gap-1">
          <span>→</span> {stop.travel_tip}
        </p>
      </div>
    </div>
  )
}
```

### 2.4 React — main App

`src/App.jsx`:
```jsx
import { useState } from "react"
import axios from "axios"
import InputForm from "./components/InputForm"
import ItineraryCard from "./components/ItineraryCard"

export default function App() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  async function handleSubmit(form) {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const { data } = await axios.post("/api/itinerary", form)
      setResult(data)
    } catch (e) {
      setError("Something went wrong. Try again.")
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setResult(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto">

        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-1">Gala</h1>
          <p className="text-gray-500 text-sm">
            AI day planner for Philippine tourist destinations
          </p>
        </header>

        {!result && (
          <InputForm onSubmit={handleSubmit} loading={loading} />
        )}

        {loading && (
          <div className="text-center py-16">
            <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent
              rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500 text-sm">Planning your perfect day...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-8">
            <p className="text-red-500 mb-4">{error}</p>
            <button onClick={handleReset}
              className="text-sm underline text-gray-500">Try again</button>
          </div>
        )}

        {result && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-semibold text-gray-900">Your day plan</h2>
                <p className="text-xs text-gray-400">{result.best_for}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Est. total</p>
                <p className="font-bold text-emerald-700 text-lg">
                  ₱{result.total_estimated_cost}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-6">
              {result.itinerary.map((stop, i) => (
                <ItineraryCard key={i} stop={stop} index={i} />
              ))}
            </div>

            <button onClick={handleReset}
              className="w-full py-3 border border-gray-200 rounded-xl text-sm
                text-gray-600 hover:bg-gray-100 transition-all">
              Plan a different day
            </button>
          </div>
        )}

      </div>
    </div>
  )
}
```

---

## Hour 3 — Polish + Demo (2:00–3:00)

### 3.1 Offline fallback (use if API is slow during demo)

`src/data/fallback.js`:
```js
// Paste a real API response here before the hackathon demo
export const FALLBACK_ANTIPOLO = {
  itinerary: [
    {
      time: "8:00 AM",
      spot: "Hinulugang Taktak",
      type: "nature",
      estimated_cost: 50,
      ai_reason: "Perfect way to start the day — cool waterfalls before the crowds arrive.",
      travel_tip: "Tricycle from Antipolo plaza, around ₱15 per person."
    },
    {
      time: "12:00 PM",
      spot: "Café de Antipolo",
      type: "food",
      estimated_cost: 150,
      ai_reason: "Best bangus sisig in the area, great view of the city below.",
      travel_tip: "5-min walk from the national road, look for the blue signage."
    },
    {
      time: "2:00 PM",
      spot: "Pinto Art Museum",
      type: "culture",
      estimated_cost: 200,
      ai_reason: "A hidden gem — contemporary Filipino art across a beautiful open garden.",
      travel_tip: "Grab a UV Express from SM Marikina to Antipolo then tricycle to Pinto."
    },
    {
      time: "5:00 PM",
      spot: "Mystical Cave",
      type: "nature",
      estimated_cost: 80,
      ai_reason: "A quirky, unique closer to the day that your group will talk about for months.",
      travel_tip: "Ask your tricycle driver — almost every local knows this spot."
    }
  ],
  total_estimated_cost: 480,
  best_for: "Chill nature + culture day in Antipolo"
}
```

### 3.2 Demo scenario shortcuts (add to InputForm.jsx)

```jsx
const DEMO_PRESETS = [
  { label: "Nature day · Antipolo", area: "Antipolo", group_size: 3, budget: 500, vibe: "nature" },
  { label: "Foodie run · QC",       area: "Quezon City", group_size: 2, budget: 800, vibe: "foodie" },
]

// Render above the form
<div className="flex gap-2 mb-6">
  {DEMO_PRESETS.map(p => (
    <button key={p.label} type="button"
      onClick={() => onSubmit(p)}
      className="flex-1 text-xs py-2 px-3 border border-dashed border-emerald-400
        text-emerald-700 rounded-lg hover:bg-emerald-50 transition-all">
      {p.label} →
    </button>
  ))}
</div>
```

### 3.3 Deployment (Vite + FastAPI on same host or separate)

**Option A — Vercel (frontend) + Railway (backend):**
```bash
# Frontend → Vercel
cd frontend && npm run build
# Push to GitHub → connect to Vercel → done

# Backend → Railway
# Push backend/ folder → Railway detects Python
# Set env var ANTHROPIC_API_KEY in Railway dashboard
# Update vite.config.js proxy to Railway URL
```

**Option B — Single server (simplest for hackathon):**
```bash
# Build React into FastAPI's static folder
cd frontend && npm run build
# Copy dist/ to backend/static/
# FastAPI serves static files:
from fastapi.staticfiles import StaticFiles
app.mount("/", StaticFiles(directory="static", html=True), name="static")
```

---

## Quick-reference cheat sheet

| What | Where | Command |
|---|---|---|
| Start frontend | `frontend/` | `npm run dev` |
| Start backend | `backend/` | `uvicorn main:app --reload` |
| Add a spot | `backend/spots.json` | Add object to array |
| Change prompt tone | `backend/prompt.py` | Edit `SYSTEM_PROMPT` |
| Swap to fallback | `src/App.jsx` | Import and `setResult(FALLBACK_ANTIPOLO)` |
| Build for prod | `frontend/` | `npm run build` |

---

## Demo script (say this to judges)

> "Gala is an AI day planner for Philippine tourism. I pick Antipolo, group of 3, ₱500 budget, nature vibe — and in seconds the app returns a full day: waterfalls in the morning, a local café for lunch, Pinto Art Museum in the afternoon, and a quirky cave to close the day. Every stop has an estimated cost so you never go over budget, a travel tip so you know how to get there, and an AI-written reason why it fits your group. Total: ₱480 per person. That's Gala."

---

*Gala — built in 3 hours for the hackathon sprint · Group 5 · III-BCSAD · UMak*
