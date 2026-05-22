"use client";

import { useMemo, useState } from "react";
import { CaseStatusBadge } from "@/components/case-status";
import { SectionCard } from "@/components/ui";
import { detectionCases } from "@/lib/mockData";
import { DetectionCase, SeverityLevel } from "@/types/domain";

export default function CasesPage() {
  const [severityFilter, setSeverityFilter] = useState<SeverityLevel | "All">("All");
  const [selected, setSelected] = useState<DetectionCase | null>(null);
  const [query, setQuery] = useState("");
  const [sortByConfidence, setSortByConfidence] = useState<"asc" | "desc">("desc");

  const rows = useMemo(
    () =>
      detectionCases.filter((c) =>
        (severityFilter === "All" ? true : c.severity === severityFilter) &&
        `${c.id} ${c.farmerName} ${c.tehsil}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, severityFilter],
  );
  const sortedRows = useMemo(
    () =>
      [...rows].sort((a, b) =>
        sortByConfidence === "desc" ? b.confidence - a.confidence : a.confidence - b.confidence,
      ),
    [rows, sortByConfidence],
  );

  return (
    <div className="space-y-4">
      <SectionCard
        title="Case Management"
        subtitle="Filter, triage, and inspect disease detections"
      >
        <div className="mb-4 flex items-center gap-2">
          {(["All", "Low", "Moderate", "High"] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setSeverityFilter(level)}
              className={`rounded-full px-3 py-1 text-sm ${
                severityFilter === level
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
        <div className="mb-4 grid gap-2 md:grid-cols-[1fr_auto]">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by case id, farmer, or tehsil"
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() =>
              setSortByConfidence((prev) => (prev === "desc" ? "asc" : "desc"))
            }
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
          >
            Confidence: {sortByConfidence === "desc" ? "High to Low" : "Low to High"}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-slate-400">
              <tr>
                <th className="pb-2">Case ID</th>
                <th className="pb-2">Farmer</th>
                <th className="pb-2">Tehsil</th>
                <th className="pb-2">Confidence</th>
                <th className="pb-2">Severity</th>
                <th className="pb-2">Status</th>
                <th className="pb-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((entry) => (
                <tr key={entry.id} className="border-t border-slate-800">
                  <td className="py-3">{entry.id}</td>
                  <td className="py-3">{entry.farmerName}</td>
                  <td className="py-3">{entry.tehsil}</td>
                  <td className="py-3">{entry.confidence.toFixed(1)}%</td>
                  <td className="py-3">{entry.severity}</td>
                  <td className="py-3">
                    <CaseStatusBadge status={entry.status} />
                  </td>
                  <td className="py-3">
                    <button
                      type="button"
                      className="rounded-lg bg-slate-800 px-2 py-1"
                      onClick={() => setSelected(entry)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {selected ? (
        <SectionCard
          title={`Case Detail - ${selected.id}`}
          subtitle="Drill-down panel for extension and agronomy teams"
        >
          <div className="grid gap-2 text-sm sm:grid-cols-2">
            <p>Farmer: {selected.farmerName}</p>
            <p>Village: {selected.village}</p>
            <p>Tehsil: {selected.tehsil}</p>
            <p>Disease: {selected.disease}</p>
            <p>Confidence: {selected.confidence.toFixed(1)}%</p>
            <p>Severity: {selected.severity}</p>
          </div>
        </SectionCard>
      ) : null}
    </div>
  );
}
