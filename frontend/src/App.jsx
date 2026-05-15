import { useState, useMemo } from "react";
import axios from "axios";
import InputForm from "./components/InputForm.jsx";
import ItineraryCard from "./components/ItineraryCard.jsx";
import MakatiMap from "./components/MakatiMap.jsx";
import { spotsFromItinerary } from "./data/mapPositions.js";

const DEFAULT_FORM = {
  neighborhood: "Poblacion",
  group_size: 2,
  budget: 1000,
  vibe: "foodie",
};

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [form, setForm] = useState(DEFAULT_FORM);

  const highlightedSpots = useMemo(
    () => (result?.itinerary ? spotsFromItinerary(result.itinerary) : []),
    [result]
  );

  async function handleSubmit(submitted) {
    setForm(submitted);
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.post("/api/itinerary", submitted, {
        timeout: 60000,
      });
      setResult(data);
    } catch (e) {
      const detail = e?.response?.data?.detail || e.message;
      setError(`Something went wrong: ${detail}`);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setResult(null);
    setError(null);
  }

  const hasPlan = result && !loading;

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#0a0f14] lg:flex-row">
      <aside className="flex w-full max-h-[50vh] shrink-0 flex-col border-b border-white/[0.08] bg-[#0d1218] lg:max-h-none lg:w-[380px] lg:border-b-0 lg:border-r">
        <header className="shrink-0 border-b border-white/[0.08] px-5 py-4">
          <h1 className="font-serif text-2xl text-white/95">Gala</h1>
          <p className="mt-0.5 text-xs text-white/40">
            AI day planner · Makati
          </p>
        </header>

        <div className="shrink-0 border-b border-white/[0.08] bg-[#111820] px-5 py-5">
          <InputForm
            form={form}
            onChange={setForm}
            onSubmit={handleSubmit}
            loading={loading}
          />
          {error && !loading && (
            <p className="mt-3 text-xs text-red-400/90">{error}</p>
          )}
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {loading && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500/30 border-t-teal-400" />
              <p className="text-sm text-white/45">Planning your day…</p>
            </div>
          )}

          {!loading && !hasPlan && (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <p className="font-serif text-lg text-white/30">
                Plan your perfect day
              </p>
              <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-white/25">
                Set your neighborhood, budget, and vibe — your itinerary and map
                route will appear here.
              </p>
            </div>
          )}

          {hasPlan && (
            <>
              <div className="flex shrink-0 items-center justify-between border-b border-white/[0.06] px-5 py-3">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/35">
                    Your day
                  </p>
                  <p className="text-xs text-white/50">{result.best_for}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-white/35">Total</p>
                  <p className="text-sm font-medium text-teal-400/90">
                    ₱
                    {result.total_estimated_cost?.toLocaleString?.() ??
                      result.total_estimated_cost}
                  </p>
                </div>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
                {result.itinerary.map((stop, i) => (
                  <ItineraryCard
                    key={i}
                    stop={stop}
                    index={i}
                    last={i === result.itinerary.length - 1}
                  />
                ))}
              </div>

              <div className="shrink-0 border-t border-white/[0.06] p-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full py-2 text-xs text-white/40 transition hover:text-white/65"
                >
                  Plan a different day
                </button>
              </div>
            </>
          )}
        </div>
      </aside>

      {/* Right — full-bleed map */}
      <main className="relative min-h-0 min-w-0 flex-1">
        <MakatiMap
          highlightedSpots={highlightedSpots}
          selectedNeighborhood={form.neighborhood}
          loading={loading}
        />
        {loading && (
          <div className="pointer-events-none absolute inset-0 z-[500] flex items-start justify-center pt-5">
            <span className="rounded-md border border-white/10 bg-black/60 px-3 py-1.5 text-xs text-white/60 backdrop-blur-sm">
              Updating map…
            </span>
          </div>
        )}
      </main>
    </div>
  );
}
