"use client";

import { useState } from "react";
import {
  DetectionPipelineState,
  DetectionResultCard,
} from "@/components/detection-result";
import { SectionCard, StatusBadge } from "@/components/ui";
import { detectFromText } from "@/lib/detection/engine";
import { persistDetectionResult } from "@/lib/detection/session";
import { DetectionResult } from "@/lib/detection/types";
import { city } from "@/lib/mockData";

const sampleHints = [
  "Patte upar curl ho rahe hain aur veins moti dikh rahi hain.",
  "Whitefly attack heavy hai, cotton plants stunted ho rahe hain.",
  "Tamatar ke purane pattay par target jaise gol rings aur yellow halo hai.",
  "Potato ki pattiyan geeli dhabbay se kaali ho rahi hain, kohra zyada tha.",
  "Makai ki pattiyon par chhote brown pustules aur zang dikhai de rahi hai.",
];

export default function TextDetectionPage() {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<DetectionPipelineState>("idle");
  const [result, setResult] = useState<DetectionResult | null>(null);

  const runDetection = async () => {
    if (text.trim().length < 8) {
      setError("Please describe symptoms with at least a short sentence.");
      return;
    }
    setError(null);
    setState("processing");
    setResult(null);
    try {
      const detection = await detectFromText(text.trim());
      persistDetectionResult(detection);
      setResult(detection);
      setState("detected");
      setTimeout(() => setState("advised"), 700);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Detection failed.");
      setState("idle");
    }
  };

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <SectionCard
        title="Text Detection"
        subtitle="Describe symptoms in Urdu or English"
      >
        <div className="space-y-4">
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={6}
            placeholder="Apne crop ki halat likhain..."
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
          />

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Quick examples
            </p>
            <div className="flex flex-wrap gap-2">
              {sampleHints.map((hint) => (
                <button
                  type="button"
                  key={hint}
                  onClick={() => setText(hint)}
                  className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300 hover:border-emerald-500/40"
                >
                  {hint.slice(0, 30)}...
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <StatusBadge value="Crop: Multi-crop mock" />
            <StatusBadge value={`District: ${city}`} tone="success" />
          </div>

          {error ? (
            <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">
              {error}
            </p>
          ) : null}

          <button
            type="button"
            disabled={state === "processing"}
            onClick={runDetection}
            className="w-full rounded-lg bg-emerald-500 px-4 py-2 font-medium text-emerald-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {state === "processing" ? "Analyzing..." : "Run Detection"}
          </button>
        </div>
      </SectionCard>

      <DetectionResultCard state={state} result={result} modeLabel="Text" />
    </div>
  );
}
