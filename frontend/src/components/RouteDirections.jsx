import { formatLeg } from "../utils/fetchStreetRoute.js";
import { getTransportMode } from "../data/transportModes.js";

export default function RouteDirections({
  markers,
  legs,
  loading,
  transportMode = "walk",
  userLocation,
}) {
  if (!markers?.length) return null;

  const mode = getTransportMode(transportMode);
  const firstLeg = legs?.[0];
  const hasUserLeg = userLocation && firstLeg?.from?.isUser;

  return (
    <div className="mt-3 rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
        <span className="text-lg" aria-hidden>
          {mode.icon}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          {mode.label} directions
        </span>
      </div>

      {hasUserLeg && !loading && firstLeg && (
        <div className="px-3 py-2 bg-blue-50 border-b border-blue-100 text-xs text-blue-800">
          <span className="font-semibold">From your location</span>
          {" — "}
          {formatLeg(firstLeg.duration, firstLeg.distance, transportMode)} to Stop 1
        </div>
      )}

      <ol className="divide-y divide-slate-100">
        {markers.map((stop, i) => {
          const legIndex = hasUserLeg ? i : i;
          const leg = legs?.[legIndex];

          return (
            <li key={stop.index ?? i}>
              <div className="flex gap-3 px-3 py-3">
                <StopBadge index={stop.index ?? i + 1} total={markers.length} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 leading-tight">{stop.label}</p>
                  {stop.time && <p className="text-xs text-slate-500 mt-0.5">{stop.time}</p>}
                </div>
              </div>

              {i < markers.length - 1 && (
                <div className="flex gap-3 px-3 pb-3 -mt-1">
                  <div className="w-7 flex justify-center">
                    <div
                      className="w-0.5 flex-1 min-h-[28px] rounded-full"
                      style={{ background: `linear-gradient(to bottom, ${mode.color}, ${mode.color}99)` }}
                    />
                  </div>
                  <p className="text-xs font-medium pt-0.5" style={{ color: mode.color }}>
                    {loading ? (
                      <span className="text-slate-400">Calculating route…</span>
                    ) : legs?.[hasUserLeg ? i + 1 : i] ? (
                      <>
                        {formatLeg(
                          legs[hasUserLeg ? i + 1 : i].duration,
                          legs[hasUserLeg ? i + 1 : i].distance,
                          transportMode
                        )}{" "}
                        → Stop {markers[i + 1].index ?? i + 2}
                      </>
                    ) : (
                      <>
                        {mode.label} to Stop {markers[i + 1].index ?? i + 2}
                      </>
                    )}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function StopBadge({ index, total }) {
  const isStart = index === 1;
  const isEnd = index === total;

  let cls = "bg-blue-600 text-white";
  if (isStart) cls = "bg-emerald-600 text-white";
  if (isEnd && total > 1) cls = "bg-rose-500 text-white";

  return (
    <div
      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-sm ${cls}`}
    >
      {index}
    </div>
  );
}
