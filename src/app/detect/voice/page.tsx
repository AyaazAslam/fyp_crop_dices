"use client";

import { useEffect, useRef, useState } from "react";
import {
  DetectionPipelineState,
  DetectionResultCard,
} from "@/components/detection-result";
import { SectionCard, StatusBadge } from "@/components/ui";
import { detectFromVoice } from "@/lib/detection/engine";
import { persistDetectionResult } from "@/lib/detection/session";
import { DetectionResult } from "@/lib/detection/types";

type RecorderStatus = "idle" | "recording" | "ready" | "denied" | "unsupported";

const fallbackTranscript =
  "Mere tomato ke purane pattay par rings jaisay dhabbay hain aur kohre wale mausam mein phail raha hai.";

export default function VoiceDetectionPage() {
  const [status, setStatus] = useState<RecorderStatus>("idle");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pipelineState, setPipelineState] =
    useState<DetectionPipelineState>("idle");
  const [result, setResult] = useState<DetectionResult | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startTimeRef = useRef<number>(0);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const timeout = setTimeout(() => {
      if (!navigator.mediaDevices || typeof MediaRecorder === "undefined") {
        setStatus("unsupported");
      }
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    setError(null);
    setResult(null);
    setPipelineState("idle");
    setAudioBlob(null);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];
      startTimeRef.current = Date.now();
      setDuration(0);

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
        setStatus("ready");
        if (tickRef.current) {
          clearInterval(tickRef.current);
          tickRef.current = null;
        }
      };

      recorder.start();
      setStatus("recording");
      tickRef.current = setInterval(() => {
        setDuration((Date.now() - startTimeRef.current) / 1000);
      }, 200);
    } catch {
      setStatus("denied");
      setError("Microphone permission denied or unavailable.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
  };

  const runDetection = async () => {
    if (!audioBlob) {
      setError("Record a voice clip first.");
      return;
    }
    setError(null);
    setPipelineState("processing");
    try {
      const detection = await detectFromVoice(
        audioBlob,
        duration,
        fallbackTranscript,
      );
      persistDetectionResult(detection);
      setResult(detection);
      setPipelineState("detected");
      setTimeout(() => setPipelineState("advised"), 700);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Detection failed.");
      setPipelineState("idle");
    }
  };

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <SectionCard
        title="Voice Detection"
        subtitle="Record a short voice note about your crop"
      >
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-slate-300">
                Status: <strong>{status}</strong>
              </p>
              <StatusBadge
                value={`${duration.toFixed(1)}s`}
                tone={status === "recording" ? "warn" : "neutral"}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {status !== "recording" ? (
                <button
                  type="button"
                  onClick={startRecording}
                  disabled={status === "unsupported"}
                  className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-medium text-emerald-950 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Start Recording
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="rounded-lg bg-rose-500 px-3 py-2 text-sm font-medium text-white"
                >
                  Stop
                </button>
              )}

              <button
                type="button"
                onClick={runDetection}
                disabled={!audioBlob || pipelineState === "processing"}
                className="rounded-lg bg-cyan-500 px-3 py-2 text-sm font-medium text-cyan-950 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pipelineState === "processing" ? "Analyzing..." : "Run Detection"}
              </button>
            </div>
          </div>

          {audioUrl ? (
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                Recorded Clip
              </p>
              <audio controls src={audioUrl} className="w-full" />
            </div>
          ) : null}

          {status === "unsupported" ? (
            <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200">
              This browser does not support audio recording. Try a recent
              Chromium-based browser.
            </p>
          ) : null}

          {error ? (
            <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">
              {error}
            </p>
          ) : null}
        </div>
      </SectionCard>

      <DetectionResultCard
        state={pipelineState}
        result={result}
        modeLabel="Voice"
      />
    </div>
  );
}
