"use client";

import { useMemo, useState } from "react";
import {
  DetectionPipelineState,
  DetectionResultCard,
} from "@/components/detection-result";
import { SectionCard, StatusBadge } from "@/components/ui";
import { UploadDropzone } from "@/components/upload-dropzone";
import { detectFromImage } from "@/lib/detection/engine";
import { persistDetectionResult } from "@/lib/detection/session";
import { DetectionResult } from "@/lib/detection/types";

const MAX_SIZE_MB = 8;

type ImageItem = {
  id: string;
  file: File;
  previewUrl: string;
  state: DetectionPipelineState;
  result: DetectionResult | null;
  error: string | null;
};

function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function severityTone(severity: DetectionResult["severity"]) {
  if (severity === "High") return "danger" as const;
  if (severity === "Moderate") return "warn" as const;
  return "success" as const;
}

export default function ImageDetectionPage() {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  const activeItem = useMemo(
    () => items.find((item) => item.id === activeId) ?? items[0] ?? null,
    [items, activeId],
  );

  const handleFiles = (selected: File[]) => {
    setGlobalError(null);
    const accepted: ImageItem[] = [];
    const rejections: string[] = [];

    for (const file of selected) {
      if (!file.type.startsWith("image/")) {
        rejections.push(`${file.name}: not an image`);
        continue;
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        rejections.push(`${file.name}: exceeds ${MAX_SIZE_MB} MB`);
        continue;
      }
      accepted.push({
        id: makeId(),
        file,
        previewUrl: URL.createObjectURL(file),
        state: "idle",
        result: null,
        error: null,
      });
    }

    if (rejections.length) {
      setGlobalError(rejections.join(" | "));
    }
    if (accepted.length) {
      setItems((prev) => [...prev, ...accepted]);
      if (!activeId) setActiveId(accepted[0].id);
    }
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      const next = prev.filter((item) => item.id !== id);
      if (activeId === id) {
        setActiveId(next[0]?.id ?? null);
      }
      return next;
    });
  };

  const clearAll = () => {
    items.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setItems([]);
    setActiveId(null);
    setGlobalError(null);
  };

  const detectOne = async (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, state: "processing", result: null, error: null }
          : item,
      ),
    );
    const target = items.find((item) => item.id === id);
    if (!target) return;
    try {
      const detection = await detectFromImage(target.file);
      persistDetectionResult(detection);
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, state: "advised", result: detection }
            : item,
        ),
      );
    } catch (err) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                state: "idle",
                error: err instanceof Error ? err.message : "Detection failed.",
              }
            : item,
        ),
      );
    }
  };

  const detectAll = async () => {
    if (items.length === 0) {
      setGlobalError("Upload at least one image first.");
      return;
    }
    setRunning(true);
    setGlobalError(null);
    const ids = items.map((item) => item.id);
    await Promise.all(ids.map((id) => detectOne(id)));
    setRunning(false);
  };

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
      <SectionCard
        title="Image Detection"
        subtitle="Upload one or many leaf photos. Detection runs per image."
      >
        <div className="space-y-4">
          <UploadDropzone
            onFilesSelected={handleFiles}
            accept="image/*"
            multiple
            helperText={`PNG or JPG, up to ${MAX_SIZE_MB} MB each. Multiple images supported.`}
          />

          {globalError ? (
            <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">
              {globalError}
            </p>
          ) : null}

          {items.length > 0 ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>
                  {items.length} image{items.length === 1 ? "" : "s"} queued
                </span>
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs text-rose-300 hover:text-rose-200"
                >
                  Clear all
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setActiveId(item.id)}
                    className={`group relative cursor-pointer overflow-hidden rounded-lg border bg-slate-950/70 transition ${
                      activeItem?.id === item.id
                        ? "border-emerald-500/60 ring-1 ring-emerald-500/40"
                        : "border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.previewUrl}
                      alt={item.file.name}
                      className="h-28 w-full object-cover"
                    />
                    <div className="space-y-1 p-2">
                      <p className="truncate text-xs text-slate-300">
                        {item.file.name}
                      </p>
                      <div className="flex items-center justify-between gap-1">
                        {item.result ? (
                          <StatusBadge
                            value={`${item.result.confidence.toFixed(0)}%`}
                            tone={severityTone(item.result.severity)}
                          />
                        ) : (
                          <StatusBadge
                            value={item.state}
                            tone={item.state === "processing" ? "warn" : "neutral"}
                          />
                        )}
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            removeItem(item.id);
                          }}
                          className="text-xs text-slate-400 hover:text-rose-300"
                        >
                          remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={items.length === 0 || running}
              onClick={detectAll}
              className="flex-1 rounded-lg bg-emerald-500 px-4 py-2 font-medium text-emerald-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {running ? "Analyzing all images..." : `Run Detection on ${items.length || "all"}`}
            </button>
            <button
              type="button"
              disabled={!activeItem || activeItem.state === "processing"}
              onClick={() => activeItem && detectOne(activeItem.id)}
              className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Detect Selected
            </button>
          </div>
        </div>
      </SectionCard>

      <DetectionResultCard
        state={activeItem?.state ?? "idle"}
        result={activeItem?.result ?? null}
        modeLabel={
          activeItem
            ? `Image (${activeItem.file.name})`
            : "Image"
        }
      />
    </div>
  );
}
