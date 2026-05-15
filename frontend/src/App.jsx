import { useState } from "react";
import axios from "axios";
import InputForm from "./components/InputForm.jsx";
import ItineraryCard from "./components/ItineraryCard.jsx";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function handleSubmit(form) {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.post("/api/itinerary", form, {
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

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-1">Gala</h1>
          <p className="text-gray-500 text-sm">
            AI day planner for Makati · pick a vibe, get a 4-stop itinerary
          </p>
        </header>

        {!result && !loading && (
          <InputForm onSubmit={handleSubmit} loading={loading} />
        )}

        {loading && (
          <div className="text-center py-16">
            <div
              className="w-10 h-10 border-4 border-emerald-600 border-t-transparent
              rounded-full animate-spin mx-auto mb-4"
            />
            <p className="text-gray-500 text-sm">Planning your perfect day...</p>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-8">
            <p className="text-red-500 mb-4 text-sm">{error}</p>
            <button
              onClick={handleReset}
              className="text-sm underline text-gray-500"
            >
              Try again
            </button>
          </div>
        )}

        {result && !loading && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-semibold text-gray-900">Your day plan</h2>
                <p className="text-xs text-gray-400">{result.best_for}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Est. total</p>
                <p className="font-bold text-emerald-700 text-lg">
                  ₱{result.total_estimated_cost?.toLocaleString?.() ?? result.total_estimated_cost}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-6">
              {result.itinerary.map((stop, i) => (
                <ItineraryCard
                  key={i}
                  stop={stop}
                  index={i}
                  last={i === result.itinerary.length - 1}
                />
              ))}
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 border border-gray-200 rounded-xl text-sm
                text-gray-600 hover:bg-gray-100 transition-all"
            >
              Plan a different day
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
