import {
  city,
  defaultMockProfile,
  diseaseCatalogue,
  getSeverityFromConfidence,
} from "@/lib/mockData";
import { DiseaseProfile } from "@/types/domain";
import {
  DetectionClient,
  DetectionInput,
  DetectionResult,
} from "@/lib/detection/types";

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function hashFileKey(file: File): number {
  let h = 0;
  const s = `${file.name}:${file.size}`;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(31, h) + s.charCodeAt(i) | 0;
  }
  return Math.abs(h);
}

function pickProfileForImage(file: File): DiseaseProfile {
  const idx = hashFileKey(file) % diseaseCatalogue.length;
  return diseaseCatalogue[idx] ?? defaultMockProfile;
}

const CLCV_KEYWORDS = [
  "curl",
  "vein",
  "whitefly",
  "stunted",
  "yellow",
  "thicken",
  "cotton",
  "کپاس",
];

function hasAny(text: string, words: string[]) {
  const lower = text.toLowerCase();
  return words.some((w) => lower.includes(w.toLowerCase()));
}

function profileNamed(disease: string): DiseaseProfile {
  return diseaseCatalogue.find((p) => p.disease === disease) ?? defaultMockProfile;
}

function classifyFromSymptomText(text: string): DiseaseProfile {
  const lower = text.toLowerCase();

  if (
    hasAny(lower, ["potato", "aalu", "aalo", "aloo"]) ||
    (lower.includes("blight") && lower.includes("tuber"))
  ) {
    return profileNamed("Potato Late Blight");
  }

  if (
    hasAny(lower, ["tomato", "tamatar", "ٹماٹر"]) &&
    (lower.includes("late") ||
      lower.includes("phytophthora") ||
      lower.includes("fuzzy") ||
      lower.includes("sporulat"))
  ) {
    return profileNamed("Tomato Late Blight");
  }

  if (
    hasAny(lower, ["tomato", "tamatar", "ٹماٹر"]) &&
    (lower.includes("early") ||
      lower.includes("target") ||
      lower.includes("alternaria") ||
      lower.includes("ring"))
  ) {
    return profileNamed("Tomato Early Blight");
  }

  if (
    hasAny(lower, ["corn", "maize", "makai", "مکئی"]) &&
    hasAny(lower, ["rust", "pustule", "pustules"])
  ) {
    return profileNamed("Corn Common Rust");
  }

  if (
    hasAny(lower, ["wheat", "gandum", "گندم"]) &&
    hasAny(lower, ["rust", "stripe", "puccinia"])
  ) {
    return profileNamed("Wheat Leaf Rust");
  }

  if (
    hasAny(lower, ["pepper", "chili", "chilli", "mirch", "مرچ"]) &&
    hasAny(lower, ["bacterial", "spot", "water-soaked"])
  ) {
    return profileNamed("Pepper Bacterial Spot");
  }

  if (CLCV_KEYWORDS.some((k) => lower.includes(k))) {
    return profileNamed("Cotton Leaf Curl Virus");
  }

  return defaultMockProfile;
}

function scoreImage(file: File): number {
  const sizeKb = file.size / 1024;
  const base = 82 + Math.log10(Math.max(1, sizeKb)) * 6;
  return clamp(base, 78, 97);
}

function scoreText(text: string): number {
  const lower = text.toLowerCase();
  const hits = CLCV_KEYWORDS.filter((keyword) =>
    lower.includes(keyword),
  ).length;
  const base = 80 + hits * 3.5 + Math.min(8, Math.floor(text.length / 40));
  return clamp(base, 75, 96);
}

function scoreVoice(durationSeconds: number): number {
  const base = 78 + Math.min(15, durationSeconds * 1.5);
  return clamp(base, 75, 95);
}

function rationaleForImage(profile: DiseaseProfile): string[] {
  return [
    `Visual pattern scored against ${profile.disease} reference cluster (mock).`,
    `Crop context: ${profile.crop}.`,
    "Demo-only ranking — not a substitute for lab diagnosis or extension visit.",
  ];
}

function rationaleForText(text: string, profile: DiseaseProfile): string[] {
  const lower = text.toLowerCase();
  const matched = CLCV_KEYWORDS.filter((keyword) =>
    lower.includes(keyword),
  );
  return [
    `Symptom text mapped to ${profile.disease} for this mock pipeline.`,
    matched.length
      ? `General keyword hits in description: ${matched.join(", ")}.`
      : "No strong keyword bundle; classifier used phrase shape and regional prior.",
    `Linked crop: ${profile.crop}.`,
  ];
}

function rationaleForVoice(
  durationSeconds: number,
  profile: DiseaseProfile,
): string[] {
  return [
    `Voice clip processed (${durationSeconds.toFixed(1)}s).`,
    `Transcript classified toward ${profile.disease} (mock).`,
    `Crop context: ${profile.crop}.`,
  ];
}

const mockTranscript =
  "Mere cotton ke patte upar ki taraf curl ho rahe hain aur veins moti dikh rahi hain.";

export const mockDetectionClient: DetectionClient = {
  async detect(input: DetectionInput): Promise<DetectionResult> {
    await delay(1100);

    let confidence: number;
    let rationale: string[] = [];
    let transcript: string | undefined;
    let profile: DiseaseProfile;

    if (input.mode === "image") {
      profile = pickProfileForImage(input.file);
      confidence = scoreImage(input.file);
      rationale = rationaleForImage(profile);
    } else if (input.mode === "text") {
      profile = classifyFromSymptomText(input.text);
      confidence = scoreText(input.text);
      rationale = rationaleForText(input.text, profile);
    } else {
      const t = input.transcript ?? mockTranscript;
      profile = classifyFromSymptomText(t);
      confidence = scoreVoice(input.durationSeconds);
      rationale = rationaleForVoice(input.durationSeconds, profile);
      transcript = t;
    }

    return {
      mode: input.mode,
      disease: profile.disease,
      crop: profile.crop,
      confidence,
      severity: getSeverityFromConfidence(confidence),
      rationale,
      city,
      receivedAt: new Date().toISOString(),
      transcript,
    };
  },
};
