"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SectionCard } from "@/components/ui";
import {
  readLatestDetection,
  StoredDetection,
} from "@/lib/detection/session";
import type { AdvisoryBlock } from "@/types/domain";
import { getAdvisoryForDisease } from "@/lib/mockData";

function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-2 space-y-2 text-sm text-slate-300">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function AdvisorPage() {
  const [latest, setLatest] = useState<StoredDetection | null>(null);

  useEffect(() => {
    const tick = () => setLatest(readLatestDetection());
    const t = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 600);
    return () => {
      window.clearTimeout(t);
      window.clearInterval(id);
    };
  }, []);

  const advisory: AdvisoryBlock | null = latest
    ? getAdvisoryForDisease(latest.disease)
    : null;

  if (!latest || !advisory) {
    return (
      <div className="space-y-4">
        <SectionCard
          title="AI Agronomy Advisor"
          subtitle="Run a detection first — advice is keyed to your latest mock result."
        >
          <p className="text-sm text-slate-400">
            This page reads your most recent detection from browser session storage.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/detect"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400"
            >
              Start detection
            </Link>
            <Link
              href="/detect/history"
              className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200"
            >
              Open session history
            </Link>
          </div>
        </SectionCard>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SectionCard
        title="AI Agronomy Advisor"
        subtitle="Mock structured guidance — informational only; consult local extension for decisions."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">
              Latest detection
            </p>
            <h2 className="mt-2 text-2xl font-bold">{latest.disease}</h2>
            <p className="mt-2 text-sm text-emerald-100">
              Crop: <strong>{latest.crop}</strong> · Confidence:{" "}
              <strong>{latest.confidence.toFixed(1)}%</strong> · Severity:{" "}
              <strong>{latest.severity}</strong>
            </p>
            <p className="mt-2 text-sm text-emerald-100/90">
              District: <strong>{latest.city}</strong> · Mode:{" "}
              <strong>{latest.mode}</strong>
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Urdu summary
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              {advisory.urduSummary}
            </p>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <BulletList title="Symptoms" items={advisory.symptoms} />
        <BulletList title="Likely causes" items={advisory.causes} />
        <BulletList title="Treatment plan (general)" items={advisory.treatment} />
        <BulletList title="Prevention strategy" items={advisory.prevention} />
      </div>
    </div>
  );
}
