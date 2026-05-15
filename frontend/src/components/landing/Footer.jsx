export default function Footer({ onPlanClick }) {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600
                flex items-center justify-center text-white font-bold text-sm"
              >
                G
              </span>
              <span className="font-bold text-xl text-white">Gala</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-6">
              AI-powered day planning for Makati. Discover food, culture, shopping, and
              nightlife with personalized itineraries in seconds.
            </p>
            <button
              type="button"
              onClick={onPlanClick}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white
                bg-gradient-to-r from-emerald-600 to-teal-600
                hover:from-emerald-500 hover:to-teal-500 transition-all"
            >
              Start planning free
            </button>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How it works</a></li>
              <li><a href="#preview" className="hover:text-emerald-400 transition-colors">Preview</a></li>
              <li><a href="#planner" className="hover:text-emerald-400 transition-colors">Plan my day</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="text-slate-600">About</span></li>
              <li><span className="text-slate-600">Blog</span></li>
              <li><span className="text-slate-600">Contact</span></li>
              <li><span className="text-slate-600">Privacy</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Gala. Built for Makati explorers.</p>
          <p className="text-slate-600">Powered by Claude · 46+ curated spots</p>
        </div>
      </div>
    </footer>
  );
}
