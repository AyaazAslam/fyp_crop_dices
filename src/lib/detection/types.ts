import { SeverityLevel } from "@/types/domain";

export type DetectionMode = "image" | "text" | "voice";

export type ImageDetectionInput = {
  mode: "image";
  file: File;
};

export type TextDetectionInput = {
  mode: "text";
  text: string;
};

export type VoiceDetectionInput = {
  mode: "voice";
  audio: Blob;
  durationSeconds: number;
  transcript?: string;
};

export type DetectionInput =
  | ImageDetectionInput
  | TextDetectionInput
  | VoiceDetectionInput;

export interface DetectionResult {
  mode: DetectionMode;
  disease: string;
  crop: string;
  confidence: number;
  severity: SeverityLevel;
  rationale: string[];
  city: string;
  receivedAt: string;
  transcript?: string;
}

export interface DetectionClient {
  detect(input: DetectionInput): Promise<DetectionResult>;
}
