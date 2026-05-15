import { useState } from "react";
import { NEIGHBORHOODS } from "../data/spots.js";

const VIBES = ["chill", "foodie", "culture", "nature", "nightlife", "shopping"];

const NEIGHBORHOOD_OPTIONS = ["Any", ...NEIGHBORHOODS];

const DEMO_PRESETS = [
  { label: "Foodie crawl · Poblacion", neighborhood: "Poblacion", group_size: 3, budget: 1200, vibe: "foodie" },
  { label: "Chill culture · Ayala", neighborhood: "Ayala Center", group_size: 2, budget: 800, vibe: "culture" },
];

export default function InputForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    neighborhood: "Poblacion",
    group_size: 2,
    budget: 1000,
    vibe: "foodie",
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div>
      <div className="flex gap-2 mb-6">
        {DEMO_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => onSubmit(p)}
            disabled={loading}
            className="flex-1 text-xs py-2 px-3 border border-dashed border-emerald-400
              text-emerald-700 rounded-lg hover:bg-emerald-50 transition-all
              disabled:opacity-50"
          >
            {p.label} →
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(form);
        }}
        className="flex flex-col gap-5"
      >
        <div>
          <label className="block text-sm font-medium mb-2">Neighborhood</label>
          <select
            value={form.neighborhood}
            onChange={(e) => set("neighborhood", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
              focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {NEIGHBORHOOD_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Group size — {form.group_size} {form.group_size === 1 ? "person" : "people"}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={form.group_size}
            onChange={(e) => set("group_size", Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Budget per person — ₱{form.budget.toLocaleString()}
          </label>
          <input
            type="range"
            min="200"
            max="5000"
            step="100"
            value={form.budget}
            onChange={(e) => set("budget", Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Vibe</label>
          <div className="flex gap-2 flex-wrap">
            {VIBES.map((v) => (
              <button
                type="button"
                key={v}
                onClick={() => set("vibe", v)}
                className={`px-4 py-2 rounded-full text-sm border transition-all capitalize
                  ${
                    form.vibe === v
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "border-gray-300 hover:border-emerald-400"
                  }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full py-3 bg-emerald-600 text-white rounded-xl
            font-medium hover:bg-emerald-700 active:scale-95 transition-all
            disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Planning your day..." : "Plan my day →"}
        </button>
      </form>
    </div>
  );
}
