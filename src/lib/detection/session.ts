import { SeverityLevel } from "@/types/domain";
import { DetectionMode, DetectionResult } from "@/lib/detection/types";

export const LATEST_KEY = "cropshield_latest_detection_v1";
export const HISTORY_KEY = "cropshield_detection_history_v1";
const MAX_HISTORY = 50;

export type StoredDetection = {
  id: string;
  createdAt: string;
  mode: DetectionMode;
  disease: string;
  crop: string;
  confidence: number;
  severity: SeverityLevel;
  rationale: string[];
  city: string;
  transcript?: string;
};

function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function isBrowser() {
  return typeof window !== "undefined" && typeof sessionStorage !== "undefined";
}

export function resultToStored(result: DetectionResult): StoredDetection {
  return {
    id: makeId(),
    createdAt: result.receivedAt,
    mode: result.mode,
    disease: result.disease,
    crop: result.crop,
    confidence: result.confidence,
    severity: result.severity,
    rationale: result.rationale,
    city: result.city,
    transcript: result.transcript,
  };
}

export function persistDetectionResult(result: DetectionResult): StoredDetection {
  const row = resultToStored(result);
  if (!isBrowser()) return row;

  try {
    sessionStorage.setItem(LATEST_KEY, JSON.stringify(row));
    const raw = sessionStorage.getItem(HISTORY_KEY);
    const prev: StoredDetection[] = raw ? (JSON.parse(raw) as StoredDetection[]) : [];
    const next = [row, ...prev].slice(0, MAX_HISTORY);
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    /* quota or private mode */
  }
  return row;
}

export function readLatestDetection(): StoredDetection | null {
  if (!isBrowser()) return null;
  try {
    const raw = sessionStorage.getItem(LATEST_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredDetection;
  } catch {
    return null;
  }
}

export function readDetectionHistory(): StoredDetection[] {
  if (!isBrowser()) return [];
  try {
    const raw = sessionStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoredDetection[];
  } catch {
    return [];
  }
}

export function promoteToLatest(id: string): StoredDetection | null {
  if (!isBrowser()) return null;
  const list = readDetectionHistory();
  const found = list.find((r) => r.id === id);
  if (!found) return null;
  try {
    sessionStorage.setItem(LATEST_KEY, JSON.stringify(found));
  } catch {
    return null;
  }
  return found;
}

export function clearDetectionHistory() {
  if (!isBrowser()) return;
  try {
    sessionStorage.removeItem(HISTORY_KEY);
    sessionStorage.removeItem(LATEST_KEY);
  } catch {
    /* ignore */
  }
}
