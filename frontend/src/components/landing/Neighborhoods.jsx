import { FEATURED_NEIGHBORHOODS } from "./constants.js";

export default function Neighborhoods({ onSelect }) {
  return (
    <section id="neighborhoods" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-3">
              Destinations
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured Makati neighborhoods
            </h2>
          </div>
          <p className="text-slate-500 max-w-md">
            From Poblacion&apos;s nightlife to Ayala&apos;s culture — explore what makes each
            area unique.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED_NEIGHBORHOODS.map((n) => (
            <button
              key={n.name}
              type="button"
              onClick={() => onSelect?.(n.name)}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] text-left
                shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
            >
              <img
                src={n.image}
                alt={n.name}
                className="absolute inset-0 w-full h-full object-cover
                  group-hover:scale-110 transition-transform duration-500"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${n.gradient} to-transparent`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-white/70 text-xs font-medium mb-1">{n.spots}</p>
                <h3 className="text-xl font-bold text-white">{n.name}</h3>
                <p className="text-white/80 text-sm mt-1">{n.tagline}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
