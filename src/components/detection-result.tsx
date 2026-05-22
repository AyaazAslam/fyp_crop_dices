import Link from "next/link";
import { SectionCard, StatusBadge } from "@/components/ui";
import { DetectionResult } from "@/lib/detection/types";

export type DetectionPipelineState = "idle" | "processing" | "detected" | "advised";

function severityTone(severity: DetectionResult["severity"]) {
  if (severity === "High") return "danger" as const;
  if (severity === "Moderate") return "warn" as const;
  return "success" as const;
}

export function DetectionResultCard({
  state,
  result,
  modeLabel,
}: {
  state: DetectionPipelineState;
  result: DetectionResult | null;
  modeLabel: string;
}) {
  return (
    <SectionCard
      title={`${modeLabel} Detection Result`}
      subtitle="Processing -> Detected -> Advised"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <StatusBadge value={state === "idle" ? "Idle" : "Ready"} />
          <StatusBadge
            value={state}
            tone={state === "processing" ? "warn" : "success"}
          />
        </div>

        {state === "idle" ? (
          <p className="text-sm text-slate-400">
            Submit an input to generate a prediction. Detection runs through the
            shared engine and supports a real backend via env config.
          </p>
        ) : null}

        {state === "processing" ? (
          <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
            Running inference pipeline... preparing classifier, scoring features,
            and assembling rationale.
          </div>
        ) : null}

        {(state === "detected" || state === "advised") && result ? (
          <div className="space-y-4 rounded-lg border border-slate-800 bg-slate-950/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold">{result.disease}</h3>
              <StatusBadge
                value={`Severity: ${result.severity}`}
                tone={severityTone(result.severity)}
              />
            </div>
            <div className="grid gap-1 text-sm text-slate-300">
              <p>
                Crop: <strong>{result.crop || "Unknown"}</strong>
              </p>
              <p>
                Confidence: <strong>{result.confidence.toFixed(1)}%</strong>
              </p>
              <p>
                District: <strong>{result.city}</strong>
              </p>
              <p className="text-xs text-slate-500">
                Received {new Date(result.receivedAt).toLocaleString()}
              </p>
            </div>
            {result.transcript ? (
              <div className="rounded-md border border-slate-800 bg-slate-900/70 p-3 text-sm text-slate-200">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Transcript
                </p>
                <p className="mt-1">{result.transcript}</p>
              </div>
            ) : null}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Reasoning
              </p>
              <ul className="mt-2 space-y-1 text-sm text-slate-300">
                {result.rationale.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        {state === "advised" ? (
          <Link
            href="/advisor"
            className="inline-block rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200 hover:bg-emerald-500/20"
          >
            Open AI Advisor for treatment plan
          </Link>
        ) : null}
      </div>
    </SectionCard>
  );
}
