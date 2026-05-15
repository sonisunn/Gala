export default function ItineraryCard({ stop, index, last }) {
  return (
    <div className="flex gap-3 border-b border-white/[0.05] py-3 last:border-0">
      <div className="flex flex-col items-center">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-600/90 text-[11px] font-medium text-white">
          {index + 1}
        </span>
        {!last && <span className="mt-1.5 w-px flex-1 bg-white/10" />}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] text-white/35">{stop.time}</p>
        <h3 className="truncate text-sm text-white/85">{stop.spot}</h3>
        <p className="mt-1 text-xs leading-relaxed text-white/45">{stop.ai_reason}</p>
        <p className="mt-1 text-[11px] text-white/30">{stop.travel_tip}</p>
        <p className="mt-1.5 text-xs text-teal-400/80">₱{stop.estimated_cost}</p>
      </div>
    </div>
  );
}
