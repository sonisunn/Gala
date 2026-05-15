export default function Navbar({ onPlanClick, onExploreClick }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-4 animate-fade-in">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3 rounded-2xl glass-light shadow-lg shadow-black/5">
        <a href="#" className="flex items-center gap-2.5">
          <span
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600
            flex items-center justify-center text-white font-bold text-sm
            shadow-lg shadow-emerald-500/30"
          >
            G
          </span>
          <span className="font-bold text-lg text-slate-900 tracking-tight">Gala</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">
            How it works
          </a>
          <a href="#neighborhoods" className="hover:text-emerald-600 transition-colors">
            Neighborhoods
          </a>
          <a href="#preview" className="hover:text-emerald-600 transition-colors">
            Preview
          </a>
          <a href="#testimonials" className="hover:text-emerald-600 transition-colors">
            Reviews
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExploreClick}
            className="hidden sm:block text-sm font-medium text-slate-600
              hover:text-emerald-600 transition-colors"
          >
            Explore
          </button>
          <button
            type="button"
            onClick={onPlanClick}
            className="px-4 py-2 text-sm font-semibold text-white rounded-xl
              bg-gradient-to-r from-emerald-600 to-teal-600
              hover:from-emerald-500 hover:to-teal-500
              shadow-lg shadow-emerald-500/25 transition-all active:scale-95"
          >
            Plan My Day
          </button>
        </div>
      </div>
    </nav>
  );
}
