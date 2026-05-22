import {
  DetectionClient,
  DetectionInput,
  DetectionResult,
} from "@/lib/detection/types";

const apiBase = process.env.NEXT_PUBLIC_DETECTION_API_URL ?? "";

async function postFormData(path: string, formData: FormData): Promise<DetectionResult> {
  const response = await fetch(`${apiBase}${path}`, {
    method: "POST",
    body: formData,
  });
  if (!response.ok) {
    throw new Error(`Detection API error: ${response.status}`);
  }
  return (await response.json()) as DetectionResult;
}

async function postJson(path: string, payload: unknown): Promise<DetectionResult> {
  const response = await fetch(`${apiBase}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Detection API error: ${response.status}`);
  }
  return (await response.json()) as DetectionResult;
}

export const realDetectionClient: DetectionClient = {
  async detect(input: DetectionInput): Promise<DetectionResult> {
    if (!apiBase) {
      throw new Error(
        "Real detection client not configured. Set NEXT_PUBLIC_DETECTION_API_URL.",
      );
    }

    if (input.mode === "image") {
      const fd = new FormData();
      fd.append("file", input.file);
      return postFormData("/predict/image", fd);
    }

    if (input.mode === "text") {
      return postJson("/predict/text", { text: input.text });
    }

    const fd = new FormData();
    fd.append("audio", input.audio, "voice.webm");
    fd.append("durationSeconds", String(input.durationSeconds));
    return postFormData("/predict/voice", fd);
  },
};
