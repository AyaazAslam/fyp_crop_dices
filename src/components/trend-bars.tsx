import { WeeklyTrend } from "@/types/domain";

export function TrendBars({ items }: { items: WeeklyTrend[] }) {
  const max = Math.max(...items.map((i) => i.detections));
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.weekLabel}>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="text-slate-300">{item.weekLabel}</span>
            <span className="text-slate-400">{item.detections}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-700 ease-out"
              style={{ width: `${(item.detections / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
