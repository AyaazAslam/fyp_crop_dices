"use client";

import { SectionCard } from "@/components/ui";
import { reportCsvRows } from "@/lib/mockData";

function buildCsv(rows: { metric: string; value: string }[]) {
  const esc = (value: string) => `"${value.replace(/"/g, '""')}"`;
  return ["metric,value", ...rows.map((r) => `${esc(r.metric)},${esc(r.value)}`)].join("\n");
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const reportSummary = [
  { metric: "Total submissions", value: "160" },
  { metric: "Confirmed Cotton Leaf Curl Virus", value: "121" },
  { metric: "Average confidence", value: "92.1%" },
  { metric: "High severity share", value: "24%" },
];

export default function ReportsPage() {
  const handleCsv = () => {
    const rows = [...reportCsvRows(), ...reportSummary];
    const csv = buildCsv(rows);
    triggerDownload(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
      `cropshield-mock-report-${new Date().toISOString().slice(0, 10)}.csv`,
    );
  };

  const handleTxt = () => {
    const lines = [
      "CropShield AI — demo executive snapshot",
      "---",
      ...reportSummary.map((r) => `${r.metric}: ${r.value}`),
      "---",
      "Export detail rows:",
      ...reportCsvRows().map((r) => `${r.metric} = ${r.value}`),
    ];
    triggerDownload(
      new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }),
      `cropshield-mock-report-${new Date().toISOString().slice(0, 10)}.txt`,
    );
  };

  const handlePdf = () => {
    window.alert(
      "PDF export is not wired in the mock demo. Use CSV or TXT for supervisors.",
    );
  };

  const handleShareSnippet = async () => {
    const lines = [
      "CropShield — mock executive snippet",
      ...reportSummary.map((r) => `${r.metric}: ${r.value}`),
    ];
    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      window.alert(
        "Summary copied for supervisor paste (demo). CSV contains the full bundle.",
      );
    } catch {
      window.prompt("Copy this mock summary:", text);
    }
  };

  return (
    <div className="space-y-4">
      <SectionCard
        title="Monthly Reporting"
        subtitle="Demo-style export and executive summary interface"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {reportSummary.map((row) => (
            <div
              key={row.metric}
              className="rounded-lg border border-slate-800 bg-slate-950/70 p-4"
            >
              <p className="text-sm text-slate-400">{row.metric}</p>
              <p className="mt-1 text-xl font-semibold">{row.value}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Report Export" subtitle="Mock downloads assemble live CSV from mock aggregates">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handlePdf}
            className="rounded-lg bg-slate-800 px-3 py-2 text-sm"
          >
            Download PDF (stub)
          </button>
          <button
            type="button"
            onClick={handleTxt}
            className="rounded-lg bg-slate-800 px-3 py-2 text-sm"
          >
            Download TXT
          </button>
          <button
            type="button"
            onClick={handleCsv}
            className="rounded-lg bg-emerald-500 px-3 py-2 text-sm text-emerald-950"
          >
            Download CSV (full mock bundle)
          </button>
          <button
            type="button"
            onClick={() => void handleShareSnippet()}
            className="rounded-lg bg-emerald-500 px-3 py-2 text-sm text-emerald-950"
          >
            Copy summary for Supervisor
          </button>
        </div>
      </SectionCard>
    </div>
  );
}
