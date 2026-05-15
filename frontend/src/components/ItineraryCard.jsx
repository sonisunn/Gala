const TYPE_COLORS = {
  attraction: "bg-purple-100 text-purple-800",
  restaurant: "bg-orange-100 text-orange-800",
  cafe: "bg-amber-100 text-amber-800",
  shopping: "bg-pink-100 text-pink-800",
  nightlife: "bg-indigo-100 text-indigo-800",
  experience: "bg-blue-100 text-blue-800",
  nature: "bg-green-100 text-green-800",
  culture: "bg-purple-100 text-purple-800",
  food: "bg-orange-100 text-orange-800",
  chill: "bg-blue-100 text-blue-800",
  leisure: "bg-pink-100 text-pink-800",
};

export default function ItineraryCard({ stop, index, last }) {
  return (
    <div className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex flex-col items-center">
        <div
          className="w-8 h-8 rounded-full bg-emerald-600 text-white text-sm
            font-semibold flex items-center justify-center flex-shrink-0"
        >
          {index + 1}
        </div>
        {!last && <div className="w-px flex-1 bg-gray-200 mt-2" />}
      </div>

      <div className="flex-1 min-w-0 pb-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <p className="text-xs text-gray-400 font-medium">{stop.time}</p>
            <h3 className="font-semibold text-gray-900">{stop.spot}</h3>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize
                ${TYPE_COLORS[stop.type] || "bg-gray-100 text-gray-700"}`}
            >
              {stop.type}
            </span>
            <span className="text-sm font-semibold text-emerald-700">
              ₱{stop.estimated_cost}
            </span>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-2">{stop.ai_reason}</p>

        <p className="text-xs text-gray-400 flex items-center gap-1">
          <span>→</span> {stop.travel_tip}
        </p>
      </div>
    </div>
  );
}
