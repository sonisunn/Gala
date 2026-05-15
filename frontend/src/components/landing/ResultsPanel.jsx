import { useState, useCallback } from "react";
import ItineraryCard from "../ItineraryCard.jsx";
import MakatiMap from "../MakatiMap.jsx";
import RouteDirections from "../RouteDirections.jsx";
import { markersFromItinerary } from "../../data/mapCoords.js";
import { getTransportMode } from "../../data/transportModes.js";

export default function ResultsPanel({
  result,
  error,
  loading,
  activePlan,
  onReset,
  userLocation,
}) {
  const [routeLegs, setRouteLegs] = useState([]);
  const [legsLoading, setLegsLoading] = useState(false);

  const transportMode = activePlan?.transport_mode ?? "walk";
  const mode = getTransportMode(transportMode);

  const handleLegsChange = useCallback((legs, isLoading) => {
    setRouteLegs(legs ?? []);
    if (isLoading !== undefined) setLegsLoading(isLoading);
  }, []);

  if (!loading && !result && !error) return null;

  const mapMarkers = result?.itinerary ? markersFromItinerary(result.itinerary) : [];

  return (
    <section id="results" className="py-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {loading && (
          <div className="animate-fade-up">
            <div className="text-center mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-2">
                Planning your day
              </p>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Building your {activePlan?.vibe ?? ""} itinerary…
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                {mode.icon} {mode.label}
                {activePlan?.neighborhood && activePlan.neighborhood !== "Any"
                  ? ` · ${activePlan.neighborhood}`
                  : ""}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="flex flex-col items-center justify-center py-12 px-6 rounded-2xl bg-white border border-emerald-100 shadow-sm">
                <div
                  className="w-12 h-12 border-4 border-emerald-600 border-t-transparent
                  rounded-full animate-spin mb-4"
                />
                <p className="text-slate-600 font-medium">Curating your 4-stop day plan…</p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-3 shadow-lg">
                <MakatiMap
                  neighborhood={activePlan?.neighborhood}
                  userLocation={userLocation}
                  transportMode={transportMode}
                  large
                  className="border-slate-200"
                />
              </div>
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-12 px-6 rounded-2xl bg-red-50 border border-red-100 max-w-2xl mx-auto">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              type="button"
              onClick={onReset}
              className="text-sm font-medium text-slate-600 underline hover:text-emerald-600"
            >
              Try again
            </button>
          </div>
        )}

        {result && !loading && (
          <div className="animate-fade-up">
            <div className="text-center mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600 mb-2">
                Your itinerary
              </p>
              <h2 className="text-2xl font-extrabold text-slate-900">Your day plan is ready</h2>
              <p className="text-slate-500 text-sm mt-1">
                {result.best_for} · {mode.icon} {mode.label}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div>
                <div className="flex items-center justify-between mb-6 p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm">
                  <span className="text-sm text-slate-500">Estimated total</span>
                  <span className="text-2xl font-bold text-emerald-700">
                    ₱{result.total_estimated_cost?.toLocaleString?.() ?? result.total_estimated_cost}
                  </span>
                </div>

                <div className="flex flex-col gap-3 mb-8">
                  {result.itinerary.map((stop, i) => (
                    <ItineraryCard
                      key={i}
                      stop={stop}
                      index={i}
                      last={i === result.itinerary.length - 1}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onReset}
                  className="w-full py-3.5 rounded-xl text-sm font-semibold text-slate-600
                    border border-slate-200 bg-white hover:bg-slate-50 transition-all"
                >
                  Plan a different day
                </button>
              </div>

              <div className="lg:sticky lg:top-24">
                <div className="rounded-2xl bg-white border border-slate-200 p-3 shadow-lg">
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      Your route
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                      You
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Stops
                    </span>
                  </div>
                  <MakatiMap
                    markers={mapMarkers}
                    route
                    large
                    userLocation={userLocation}
                    transportMode={transportMode}
                    className="border-slate-200"
                    onLegsChange={handleLegsChange}
                  />
                  <RouteDirections
                    markers={mapMarkers}
                    legs={routeLegs}
                    loading={legsLoading}
                    transportMode={transportMode}
                    userLocation={userLocation}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
