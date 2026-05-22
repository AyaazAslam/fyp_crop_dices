import { SectionCard, StatusBadge } from "@/components/ui";
import { tehsilRisk } from "@/lib/mockData";

export default function InsightsPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <SectionCard
        title="Bahawalpur Geo Insights"
        subtitle="Mock tehsil intelligence and risk zoning"
      >
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <div className="grid grid-cols-6 gap-2">
            {Array.from({ length: 24 }).map((_, index) => {
              const intensity = [20, 40, 60, 80][index % 4];
              return (
                <div
                  key={index}
                  className="h-10 rounded-md border border-slate-800"
                  style={{
                    background:
                      intensity > 60
                        ? "rgba(244,63,94,0.35)"
                        : intensity > 40
                          ? "rgba(245,158,11,0.3)"
                          : "rgba(16,185,129,0.25)",
                  }}
                />
              );
            })}
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Simulated tehsil heat-grid representing disease pressure and spread corridors.
          </p>
        </div>
      </SectionCard>
      <SectionCard title="Tehsil Risk Cards" subtitle="Operational prioritization feed">
        <div className="space-y-3">
          {tehsilRisk.map((zone) => (
            <div key={zone.tehsil} className="rounded-lg border border-slate-800 p-3">
              <div className="flex items-center justify-between">
                <p className="font-medium">{zone.tehsil}</p>
                <StatusBadge
                  value={`${zone.riskScore}%`}
                  tone={zone.riskScore > 75 ? "danger" : "warn"}
                />
              </div>
              <p className="mt-1 text-sm text-slate-400">{zone.activeCases} active cases</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
