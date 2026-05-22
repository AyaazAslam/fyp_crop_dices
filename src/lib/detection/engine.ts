import { mockDetectionClient } from "@/lib/detection/mockClient";
import { realDetectionClient } from "@/lib/detection/realClient";
import {
  DetectionClient,
  DetectionResult,
  ImageDetectionInput,
  TextDetectionInput,
  VoiceDetectionInput,
} from "@/lib/detection/types";

function selectClient(): DetectionClient {
  const apiBase = process.env.NEXT_PUBLIC_DETECTION_API_URL;
  return apiBase ? realDetectionClient : mockDetectionClient;
}

export async function detectFromImage(
  file: File,
): Promise<DetectionResult> {
  const input: ImageDetectionInput = { mode: "image", file };
  return selectClient().detect(input);
}

export async function detectFromText(
  text: string,
): Promise<DetectionResult> {
  const input: TextDetectionInput = { mode: "text", text };
  return selectClient().detect(input);
}

export async function detectFromVoice(
  audio: Blob,
  durationSeconds: number,
  transcript?: string,
): Promise<DetectionResult> {
  const input: VoiceDetectionInput = {
    mode: "voice",
    audio,
    durationSeconds,
    transcript,
  };
  return selectClient().detect(input);
}
