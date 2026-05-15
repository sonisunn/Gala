import { CATEGORIES } from "./constants.js";

export default function Categories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-3">
            Explore Makati
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Food, shopping, nightlife & more
          </h2>
          <p className="text-slate-500 text-lg">
            46+ hand-curated spots across every category — from street food to rooftop bars.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="group p-6 rounded-2xl bg-slate-50 border border-slate-100
                hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1
                transition-all duration-300 overflow-hidden relative"
            >
              <div
                className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20
                  bg-gradient-to-br ${cat.color} -translate-y-1/2 translate-x-1/2`}
              />
              <span className="text-4xl mb-4 block">{cat.icon}</span>
              <h3 className="font-bold text-slate-900 mb-2">{cat.title}</h3>
              <p className="text-sm text-slate-500 mb-3 leading-relaxed">{cat.description}</p>
              <p className="text-xs font-semibold text-emerald-600">{cat.count}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="col-span-2 row-span-2 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-8 text-white flex flex-col justify-end min-h-[200px]">
            <p className="text-emerald-200 text-sm font-medium mb-2">Powered by Claude AI</p>
            <h3 className="text-2xl font-bold">Smart itineraries that feel human</h3>
          </div>
          <div className="rounded-2xl bg-slate-900 p-6 text-white flex flex-col justify-center">
            <p className="text-3xl font-extrabold text-emerald-400">46+</p>
            <p className="text-sm text-slate-400 mt-1">Curated spots</p>
          </div>
          <div className="rounded-2xl bg-slate-100 p-6 flex flex-col justify-center border border-slate-200">
            <p className="text-3xl font-extrabold text-slate-900">9</p>
            <p className="text-sm text-slate-500 mt-1">Neighborhoods</p>
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-100 p-6 flex flex-col justify-center">
            <p className="text-3xl font-extrabold text-amber-700">₱200+</p>
            <p className="text-sm text-amber-600/80 mt-1">Budget-friendly options</p>
          </div>
          <div className="rounded-2xl bg-violet-50 border border-violet-100 p-6 flex flex-col justify-center">
            <p className="text-3xl font-extrabold text-violet-700">&lt;30s</p>
            <p className="text-sm text-violet-600/80 mt-1">To generate a plan</p>
          </div>
        </div>
      </div>
    </section>
  );
}
