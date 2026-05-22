export type SeverityLevel = "Low" | "Moderate" | "High";
export type CaseStatus = "New" | "In Review" | "Advised" | "Closed";

export interface DetectionCase {
  id: string;
  farmerName: string;
  village: string;
  tehsil: string;
  city: string;
  crop: string;
  disease: string;
  confidence: number;
  severity: SeverityLevel;
  status: CaseStatus;
  createdAt: string;
  imageUrl: string;
}

export interface AdvisoryBlock {
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
  urduSummary: string;
}

export interface DiseaseProfile {
  disease: string;
  crop: string;
  advisory: AdvisoryBlock;
}

export interface AlertItem {
  id: string;
  title: string;
  level: "Info" | "Warning" | "Critical";
  message: string;
  date: string;
}

export interface WeeklyTrend {
  weekLabel: string;
  detections: number;
}

export interface TehsilRisk {
  tehsil: string;
  riskScore: number;
  activeCases: number;
}
