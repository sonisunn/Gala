import HeroPlanner from "./HeroPlanner.jsx";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1518509562904-e7ef81cdcc4e?w=1920&q=80";

export default function HeroSection({
  onSubmit,
  loading,
  onExploreClick,
  userLocation,
  locationError,
  locationLoading,
  onRefreshLocation,
}) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/85 to-emerald-950/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),_transparent_50%)]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-emerald-300 text-xs font-medium mb-6 animate-fade-up">
              <span>✦</span> AI-powered · Makati, Philippines
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-6 animate-fade-up delay-100">
              Plan Your Perfect{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Makati Day
              </span>{" "}
              with AI
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-up delay-200">
              Food, culture, shopping, nightlife — personalized itineraries in seconds.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-fade-up delay-300">
              <a
                href="#planner"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold text-white
                  bg-gradient-to-r from-emerald-600 to-teal-600 shadow-xl shadow-emerald-500/30
                  hover:from-emerald-500 hover:to-teal-500 transition-all active:scale-95"
              >
                Plan My Day
              </a>
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold
                  text-white border border-white/20 glass hover:bg-white/10 transition-all active:scale-95"
              >
                Explore Destinations
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-10 max-w-md mx-auto lg:mx-0 animate-fade-up delay-400">
              {[
                { label: "Spots curated", value: "46+" },
                { label: "Avg. plan time", value: "<30s" },
                { label: "Local rating", value: "4.9★" },
              ].map((stat) => (
                <div key={stat.label} className="glass rounded-xl px-3 py-3 text-center">
                  <p className="text-white font-bold text-lg">{stat.value}</p>
                  <p className="text-white/50 text-[10px] uppercase tracking-wide mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-20 animate-fade-up delay-300">
            <HeroPlanner
              onSubmit={onSubmit}
              loading={loading}
              userLocation={userLocation}
              locationError={locationError}
              locationLoading={locationLoading}
              onRefreshLocation={onRefreshLocation}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
