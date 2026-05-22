import { SectionCard, StatusBadge } from "@/components/ui";
import { alerts } from "@/lib/mockData";

export default function AlertsPage() {
  return (
    <SectionCard
      title="Alerts Center"
      subtitle="Outbreak warnings, reminders, and district advisories"
    >
      <div className="space-y-3">
        {alerts.map((alert) => (
          <article key={alert.id} className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold">{alert.title}</h3>
                <p className="text-sm text-slate-300">{alert.message}</p>
                <p className="mt-1 text-xs text-slate-500">{alert.date}</p>
              </div>
              <StatusBadge
                value={alert.level}
                tone={
                  alert.level === "Critical"
                    ? "danger"
                    : alert.level === "Warning"
                      ? "warn"
                      : "neutral"
                }
              />
            </div>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}
