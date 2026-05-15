import { useState } from "react";
import { NEIGHBORHOODS } from "../../data/spots.js";
import { VIBE_OPTIONS } from "./constants.js";
import { TRANSPORT_MODES } from "../../data/transportModes.js";

const NEIGHBORHOOD_OPTIONS = ["Any", ...NEIGHBORHOODS];

export default function HeroPlanner({
  onSubmit,
  loading,
  userLocation,
  locationLoading,
  locationError,
  onRefreshLocation,
  compact = false,
}) {
  const [form, setForm] = useState({
    neighborhood: "Poblacion",
    group_size: 2,
    budget: 1000,
    vibe: "foodie",
    transport_mode: "walk",
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      user_lat: userLocation?.lat ?? null,
      user_lng: userLocation?.lng ?? null,
    });
  };

  return (
    <form
      id="planner"
      onSubmit={handleSubmit}
      className={`glass-light rounded-2xl shadow-2xl shadow-black/10
        ${compact ? "p-5" : "p-6 sm:p-8"}`}
    >
      <div className="flex items-center gap-2 mb-5">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          AI Trip Planner
        </span>
      </div>

      {/* Live location */}
      <div className="mb-5 p-3 rounded-xl bg-blue-50/80 border border-blue-100">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-blue-800">
            Your location
          </span>
          <button
            type="button"
            onClick={onRefreshLocation}
            className="text-[10px] font-medium text-blue-600 hover:text-blue-800 underline"
          >
            Refresh
          </button>
        </div>
        {locationLoading && (
          <p className="text-xs text-blue-600 flex items-center gap-2">
            <span className="w-3 h-3 border-2 border-blue-400 border-t-blue-700 rounded-full animate-spin" />
            Getting live location…
          </p>
        )}
        {!locationLoading && userLocation && (
          <p className="text-xs text-blue-800">
            <span className="inline-flex items-center gap-1 font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Live GPS on
            </span>
            {userLocation.accuracy != null && (
              <span className="text-blue-600"> · ±{Math.round(userLocation.accuracy)} m</span>
            )}
          </p>
        )}
        {!locationLoading && locationError && (
          <p className="text-xs text-amber-700">
            {locationError}. Allow location access or we&apos;ll plan without it.
          </p>
        )}
      </div>

      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
            Neighborhood
          </label>
          <select
            value={form.neighborhood}
            onChange={(e) => set("neighborhood", e.target.value)}
            className="w-full px-4 py-3 bg-white/80 border border-slate-200/80 rounded-xl
              text-sm font-medium text-slate-800
              focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-400"
          >
            {NEIGHBORHOOD_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Mode of transport
          </label>
          <div className="flex flex-wrap gap-2">
            {TRANSPORT_MODES.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => set("transport_mode", t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium border transition-all
                  ${
                    form.transport_mode === t.id
                      ? "bg-blue-600 text-white border-transparent shadow-md"
                      : "bg-white/60 border-slate-200 text-slate-600 hover:border-blue-300"
                  }`}
              >
                <span>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
            Group — {form.group_size} {form.group_size === 1 ? "person" : "people"}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={form.group_size}
            onChange={(e) => set("group_size", Number(e.target.value))}
            className="w-full gala-range"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
            Budget — ₱{form.budget.toLocaleString()} / person
          </label>
          <input
            type="range"
            min="200"
            max="5000"
            step="100"
            value={form.budget}
            onChange={(e) => set("budget", Number(e.target.value))}
            className="w-full gala-range"
          />
        </div>

        <div className={compact ? "" : "sm:col-span-2"}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Your vibe
          </label>
          <div className="flex flex-wrap gap-2">
            {VIBE_OPTIONS.map((v) => (
              <button
                type="button"
                key={v.id}
                onClick={() => set("vibe", v.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm
                  font-medium border transition-all duration-200
                  ${
                    form.vibe === v.id
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-transparent shadow-md shadow-emerald-500/30"
                      : "bg-white/60 border-slate-200 text-slate-600 hover:border-emerald-300 hover:bg-white"
                  }`}
              >
                <span>{v.icon}</span>
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full py-4 rounded-xl font-semibold text-white text-base
          bg-gradient-to-r from-emerald-600 to-teal-600
          hover:from-emerald-500 hover:to-teal-500
          shadow-xl shadow-emerald-500/30
          transition-all duration-200 active:scale-[0.98]
          disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="inline-flex items-center justify-center gap-2">
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Planning your perfect day...
          </span>
        ) : (
          "Plan My Day →"
        )}
      </button>
    </form>
  );
}
