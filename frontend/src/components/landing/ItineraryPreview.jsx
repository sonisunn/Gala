import { SAMPLE_ITINERARY } from "./constants.js";

const TYPE_COLORS = {
  attraction: "bg-purple-100 text-purple-700",
  restaurant: "bg-orange-100 text-orange-700",
  shopping: "bg-pink-100 text-pink-700",
  nightlife: "bg-indigo-100 text-indigo-700",
};

export default function ItineraryPreview() {
  const total = SAMPLE_ITINERARY.reduce((s, stop) => s + stop.estimated_cost, 0);

  return (
    <section id="preview" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400 mb-3">
              Live preview
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Dashboard-style itinerary preview
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Every plan includes timed stops, cost estimates, AI-written reasons, and
              practical travel tips — like a personal concierge in your pocket.
            </p>
            <ul className="space-y-3">
              {[
                "4 curated stops per day",
                "Real ₱ cost estimates",
                "Neighborhood-aware routing",
                "Claude-powered recommendations",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-slate-300 text-sm">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-slate-800/50 border border-slate-700/50 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700/50">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">Sample plan</p>
                <h3 className="text-lg font-bold text-white">Foodie Day · Ayala & Poblacion</h3>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Est. total</p>
                <p className="text-2xl font-bold text-emerald-400">₱{total.toLocaleString()}</p>
              </div>
            </div>

            <div className="space-y-3">
              {SAMPLE_ITINERARY.map((stop, i) => (
                <div
                  key={stop.spot}
                  className="flex gap-4 p-4 rounded-xl bg-slate-800/80 border border-slate-700/30
                    hover:border-emerald-500/30 transition-colors"
                >
                  <div className="flex flex-col items-center">
                    <div
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600
                      text-white text-sm font-bold flex items-center justify-center shrink-0"
                    >
                      {i + 1}
                    </div>
                    {i < SAMPLE_ITINERARY.length - 1 && (
                      <div className="w-px flex-1 bg-slate-600 mt-2 min-h-[24px]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="text-xs text-slate-500">{stop.time}</p>
                        <h4 className="font-semibold text-white">{stop.spot}</h4>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${
                            TYPE_COLORS[stop.type] || "bg-slate-700 text-slate-300"
                          }`}
                        >
                          {stop.type}
                        </span>
                        <span className="text-sm font-semibold text-emerald-400">
                          ₱{stop.estimated_cost}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 mb-1">{stop.ai_reason}</p>
                    <p className="text-xs text-slate-500">→ {stop.travel_tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
