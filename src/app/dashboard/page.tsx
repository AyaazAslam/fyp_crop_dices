import { CaseStatusBadge } from "@/components/case-status";
import { TrendBars } from "@/components/trend-bars";
import { MetricCard, SectionCard, StatusBadge } from "@/components/ui";
import {
  city,
  detectionCases,
  disease,
  diseaseCatalogue,
  tehsilRisk,
  weeklyTrends,
} from "@/lib/mockData";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Active Detections" value="58" trend="+12% vs last week" />
        <MetricCard label="High Severity Cases" value="14" trend="+4 new in 24h" />
        <MetricCard label="Avg Confidence" value="92.1%" trend="Stable model certainty" />
        <MetricCard
          label="Coverage"
          value={city}
          trend={`Baseline: ${disease} · ${diseaseCatalogue.length} mock classes`}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <SectionCard
          title="Weekly Detection Trend"
          subtitle="Mock analytics for Bahawalpur cotton belt"
        >
          <TrendBars items={weeklyTrends} />
        </SectionCard>

        <SectionCard
          title="Tehsil Risk Snapshot"
          subtitle="Operational hotspots for outreach planning"
        >
          <div className="space-y-3">
            {tehsilRisk.map((risk) => (
              <div
                key={risk.tehsil}
                className="rounded-lg border border-slate-800 bg-slate-950/70 p-3"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium">{risk.tehsil}</p>
                  <StatusBadge
                    value={`Risk ${risk.riskScore}`}
                    tone={risk.riskScore >= 80 ? "danger" : "warn"}
                  />
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  {risk.activeCases} active cases in queue
                </p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Latest Cases"
          subtitle="Cross-module feed from the same mock source"
        >
          <div className="space-y-3">
            {detectionCases.map((entry) => (
              <div
                key={entry.id}
                className="rounded-lg border border-slate-800 bg-slate-950/70 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium">{entry.farmerName}</p>
                    <p className="text-xs text-slate-400">
                      {entry.tehsil} · {entry.createdAt}
                    </p>
                  </div>
                  <CaseStatusBadge status={entry.status} />
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {entry.disease} · {entry.confidence.toFixed(1)}% confidence
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
