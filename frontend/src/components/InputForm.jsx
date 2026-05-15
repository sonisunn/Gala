import { NEIGHBORHOODS } from "../data/spots.js";

const VIBES = ["chill", "foodie", "culture", "nature", "nightlife", "shopping"];
const NEIGHBORHOOD_OPTIONS = ["Any", ...NEIGHBORHOODS];

const labelClass = "mb-1.5 block text-[11px] text-white/40";
const controlClass =
  "w-full rounded-md border border-white/[0.1] bg-[#0a0f14] px-3 py-2 text-sm text-white/90 focus:border-teal-500/40 focus:outline-none";

export default function InputForm({ form, onChange, onSubmit, loading }) {
  const set = (k, v) => onChange({ ...form, [k]: v });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="flex flex-col gap-4"
    >
      <div>
        <label className={labelClass}>Neighborhood</label>
        <select
          value={form.neighborhood}
          onChange={(e) => set("neighborhood", e.target.value)}
          className={controlClass}
        >
          {NEIGHBORHOOD_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>
          Group — {form.group_size} {form.group_size === 1 ? "person" : "people"}
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={form.group_size}
          onChange={(e) => set("group_size", Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className={labelClass}>
          Budget — ₱{form.budget.toLocaleString()} / person
        </label>
        <input
          type="range"
          min="200"
          max="5000"
          step="100"
          value={form.budget}
          onChange={(e) => set("budget", Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className={labelClass}>Vibe</label>
        <div className="flex flex-wrap gap-1.5">
          {VIBES.map((v) => (
            <button
              type="button"
              key={v}
              onClick={() => set("vibe", v)}
              className={`rounded-md px-2.5 py-1 text-xs capitalize transition ${
                form.vibe === v
                  ? "bg-teal-600/80 text-white"
                  : "text-white/45 hover:bg-white/5 hover:text-white/70"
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
        className="mt-1 w-full rounded-md bg-teal-600 py-2.5 text-sm font-medium text-white transition hover:bg-teal-500 disabled:opacity-50"
      >
        {loading ? "Planning…" : "Plan my day"}
      </button>
    </form>
  );
}
