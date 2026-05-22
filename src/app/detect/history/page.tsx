"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { SectionCard, StatusBadge } from "@/components/ui";
import {
  clearDetectionHistory,
  promoteToLatest,
  readDetectionHistory,
  StoredDetection,
} from "@/lib/detection/session";

function severityTone(severity: StoredDetection["severity"]) {
  if (severity === "High") return "danger" as const;
  if (severity === "Moderate") return "warn" as const;
  return "success" as const;
}

export default function DetectionHistoryPage() {
  const router = useRouter();
  const [items, setItems] = useState<StoredDetection[]>([]);

  const refresh = useCallback(() => {
    setItems(readDetectionHistory());
  }, []);

  useEffect(() => {
    const tick = () => refresh();
    const t = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 800);
    return () => {
      window.clearTimeout(t);
      window.clearInterval(id);
    };
  }, [refresh]);

  const handleUseForAdvisor = (id: string) => {
    promoteToLatest(id);
    router.push("/advisor");
  };

  const handleClear = () => {
    clearDetectionHistory();
    refresh();
  };

  return (
    <div className="space-y-4">
      <SectionCard
        title="Session Detection History"
        subtitle="Stored in browser session until you close the tab — mock pipeline only."
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-slate-400">
            {items.length === 0
              ? "No runs yet — complete an image, text, or voice detection first."
              : `${items.length} run${items.length === 1 ? "" : "s"} in this session`}
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/detect"
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 hover:border-emerald-500/40"
            >
              New detection
            </Link>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={handleClear}
              className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Clear session
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {items.map((row) => (
            <div
              key={row.id}
              className="rounded-lg border border-slate-800 bg-slate-950/70 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {row.mode} · {new Date(row.createdAt).toLocaleString()}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-100">
                    {row.disease}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {row.crop} · {row.city}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge
                    value={`${row.confidence.toFixed(1)}%`}
                    tone={severityTone(row.severity)}
                  />
                  <StatusBadge value={row.severity} tone={severityTone(row.severity)} />
                </div>
              </div>
              {row.transcript ? (
                <p className="mt-2 rounded-md border border-slate-800 bg-slate-900/60 p-2 text-sm text-slate-300">
                  {row.transcript}
                </p>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleUseForAdvisor(row.id)}
                  className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-medium text-emerald-950"
                >
                  Use for advisor
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
