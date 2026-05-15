import { HOW_IT_WORKS } from "./constants.js";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-3">
            How it works
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Your perfect day, in three steps
          </h2>
          <p className="text-slate-500 text-lg">
            Gala combines hand-curated Makati data with Claude AI to build smart,
            realistic itineraries you can actually follow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((item, i) => (
            <div
              key={item.step}
              className="group relative p-8 rounded-2xl bg-slate-50 border border-slate-100
                hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-500/5
                transition-all duration-300"
            >
              <span className="text-5xl mb-4 block">{item.icon}</span>
              <span className="text-xs font-bold text-emerald-600 tracking-widest">
                STEP {item.step}
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-2 mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
              {i < HOW_IT_WORKS.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-slate-300 text-2xl">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
