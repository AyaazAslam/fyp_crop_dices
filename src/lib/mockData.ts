import {
  AdvisoryBlock,
  AlertItem,
  DetectionCase,
  DiseaseProfile,
  SeverityLevel,
  TehsilRisk,
  WeeklyTrend,
} from "@/types/domain";

/** Default operational region for this demo deployment. */
export const city = "Bahawalpur";

const clcvBlock: AdvisoryBlock = {
  symptoms: [
    "Upward/downward leaf curling",
    "Vein thickening and darkening",
    "Stunted plant growth and boll reduction",
  ],
  causes: [
    "Whitefly vector pressure in warm months",
    "Infected volunteer plants and weeds",
    "Late sowing with unmanaged field hygiene",
  ],
  treatment: [
    "Use recommended whitefly management schedule",
    "Remove severely infected plants early",
    "Coordinate spray timing with local extension office",
  ],
  prevention: [
    "Early sowing window and resistant seed where available",
    "Field sanitation and alternate host removal",
    "Weekly scouting and threshold-based response",
  ],
  urduSummary:
    "Yeh Cotton Leaf Curl Virus ka imkaan hai. Safai, whitefly control aur waqt par spray schedule se nuksan kam hota hai.",
};

const tomatoEarlyBlightBlock: AdvisoryBlock = {
  symptoms: [
    "Dark concentric lesions on older leaves (“target spots”)",
    "Yellow halo around lesions; lower canopy defoliates first",
    "Stem and fruit spotting in humid conditions",
  ],
  causes: [
    "Alternaria fungi favored by humidity and dew",
    "Infected residue and tight plant spacing reducing airflow",
  ],
  treatment: [
    "Apply approved fungicides on a preventive schedule during wet spells",
    "Improve canopy airflow; remove heavily infected leaves safely",
    "Rotate away from tomato family in the following season where possible",
  ],
  prevention: [
    "Use certified seed and mulch to limit soil splash",
    "Stake or trellis plants for faster leaf drying",
  ],
  urduSummary:
    "Tamatar par darj zail nishan alternaria early blight jaisay lag sakte hain — nami kam karen, mulch aur waqt par fungicide mansoobah malhaaz mein rakhein.",
};

const tomatoLateBlightBlock: AdvisoryBlock = {
  symptoms: [
    "Greasy, water-soaked lesions that expand rapidly",
    "White fuzzy sporulation under leaves in humid weather",
    "Fruit develops firm brown lesions",
  ],
  causes: [
    "Phytophthora infestans spread via cool nights, rain, fog",
    "Infected seedlings or neighboring plantings",
  ],
  treatment: [
    "Treat immediately with fungicides labeled for late blight in your region",
    "Remove severely affected tissue; avoid working wet fields",
    "Destroy volunteer tomatoes and weeds that host pathogens",
  ],
  prevention: [
    "Improve drainage; avoid overhead irrigation during cool periods",
    "Space plants for airflow; scout early after rains",
  ],
  urduSummary:
    "Geeli sardi aur kohre ke mausam mein phytophthora tezi se badh sakti hai — nami control aur qurbaani wala poda hataiye.",
};

const potatoLateBlightBlock: AdvisoryBlock = {
  symptoms: [
    "Brown-black blotches spreading from leaflet tips",
    "Rapid wilt with foul tuber rot if unmanaged",
    "Similar foliar sporulation signs as tomato under humidity",
  ],
  causes: [
    "Late blight pathogen under cool, humid conditions",
    "Culls and volunteer potatoes left in rotation",
  ],
  treatment: [
    "Consult extension for approved active ingredients and timings",
    "Destroy hot spots promptly; cease irrigation before nightfall where possible",
  ],
  prevention: [
    "Use certified tubers; rogue volunteers",
    "Hill adequately; ensure store-house ventilation after harvest",
  ],
  urduSummary:
    "Aloo ki late blight kohre aur thand mein tez hoti hai — seed sada-lahaq aur volunteer control zaroori hai.",
};

const cornRustBlock: AdvisoryBlock = {
  symptoms: [
    "Small cinnamon-brown pustules on leaves (common rust)",
    "Upper canopy stripes with yellow-orange spores during heavy dew",
    "Yield impact if infection occurs early and stays wet",
  ],
  causes: [
    "Warm days with lingering leaf wetness spread rust spores",
    "Susceptible hybrids in continuous corn situations",
  ],
  treatment: [
    "Economically justified fungicide only if scouting crosses local thresholds early",
    "Prioritize hybrids with robust rust tolerance next season",
  ],
  prevention: [
    "Rotate fields away from consecutive corn years when feasible",
    "Avoid excessive nitrogen that delays maturity in high-risk belts",
  ],
  urduSummary:
    "Makai ki zang mein pattay par chhote zakhm dikhte hain — hybrid tolerance aur zarurat par fungicide mansoobah.",
};

const wheatLeafRustBlock: AdvisoryBlock = {
  symptoms: [
    "Orange-brown pustules arranged in stripes on wheat leaves",
    "Upper leaves affected first during mild temperatures",
    "Lodging risk if foliage loss is severe",
  ],
  causes: [
    "Puccinia spp. dispersed by winds across districts",
    "Susceptible cultivars planted without rotation buffer",
  ],
  treatment: [
    "Regional spray windows are narrow — consult agronomist thresholds",
    "Apply only if scouting confirms economic injury potential",
  ],
  prevention: [
    "Favor moderately resistant wheat lines for your ecology",
    "Avoid late nitrogen that delays maturity into rust-prone timing",
  ],
  urduSummary:
    "Gandum ki zangeen patiyon par dhaari daar naranji zakhm dikha sakti hain — moqamai barae farokht mashwarah zaroor lein.",
};

const pepperBacterialSpotBlock: AdvisoryBlock = {
  symptoms: [
    "Small water-soaked spots that darken and may drop out",
    "Defoliation and sunscald on fruit following leaf loss",
  ],
  causes: [
    "Bacterial spread via wind-driven rain or contaminated tools",
    "Warm, humid spikes after storms",
  ],
  treatment: [
    "Rotate to copper-based programs labeled for bacterial spot where approved",
    "Remove heavily infected foliage; disinfect equipment between plots",
  ],
  prevention: [
    "Treat seed with approved methods; drip irrigate versus overhead splash",
    "Avoid working plants when foliage is wet",
  ],
  urduSummary:
    "Mirch par bacterial spot geeli hawaa aur barish ke baad taiz hoti hai — patton geele hon to kaam band rakhein.",
};

/** Profiles used for mocks; order matches deterministic image hashing index. */
export const diseaseCatalogue: DiseaseProfile[] = [
  {
    crop: "Cotton",
    disease: "Cotton Leaf Curl Virus",
    advisory: clcvBlock,
  },
  {
    crop: "Tomato",
    disease: "Tomato Early Blight",
    advisory: tomatoEarlyBlightBlock,
  },
  {
    crop: "Tomato",
    disease: "Tomato Late Blight",
    advisory: tomatoLateBlightBlock,
  },
  {
    crop: "Potato",
    disease: "Potato Late Blight",
    advisory: potatoLateBlightBlock,
  },
  {
    crop: "Corn",
    disease: "Corn Common Rust",
    advisory: cornRustBlock,
  },
  {
    crop: "Wheat",
    disease: "Wheat Leaf Rust",
    advisory: wheatLeafRustBlock,
  },
  {
    crop: "Pepper",
    disease: "Pepper Bacterial Spot",
    advisory: pepperBacterialSpotBlock,
  },
];

export const defaultMockProfile = diseaseCatalogue[0]!;

/** Back-compat single label references (prefer diseaseCatalogue in new code). */
export const disease = defaultMockProfile.disease;

/** Back-compat advisory block for Cotton CLCV — use getAdvisoryForDisease otherwise. */
export const advisory = defaultMockProfile.advisory;

export function getProfileForDisease(name: string): DiseaseProfile {
  const found = diseaseCatalogue.find((p) => p.disease === name);
  return found ?? defaultMockProfile;
}

export function getAdvisoryForDisease(name: string): AdvisoryBlock {
  return getProfileForDisease(name).advisory;
}

export const detectionCases: DetectionCase[] = [
  {
    id: "CD-2401",
    farmerName: "Ahmad Raza",
    village: "Yazman Mandi",
    tehsil: "Yazman",
    city,
    crop: "Cotton",
    disease: "Cotton Leaf Curl Virus",
    confidence: 96.2,
    severity: "High",
    status: "In Review",
    createdAt: "2026-05-06 09:20",
    imageUrl: "https://images.unsplash.com/photo-1592982537447-6f2a6a0e100f?w=1200",
  },
  {
    id: "CD-2398",
    farmerName: "Muhammad Bilal",
    village: "Hasilpur East",
    tehsil: "Hasilpur",
    city,
    crop: "Tomato",
    disease: "Tomato Early Blight",
    confidence: 91.4,
    severity: "Moderate",
    status: "Advised",
    createdAt: "2026-05-05 17:40",
    imageUrl: "https://images.unsplash.com/photo-1546094096-692dfdccab53?w=1200",
  },
  {
    id: "CD-2387",
    farmerName: "Aslam Khan",
    village: "Ahmedpur South",
    tehsil: "Ahmedpur East",
    city,
    crop: "Potato",
    disease: "Potato Late Blight",
    confidence: 88.7,
    severity: "Low",
    status: "Closed",
    createdAt: "2026-05-04 11:10",
    imageUrl: "https://images.unsplash.com/photo-1518977822532-5e7e7e6c7916?w=1200",
  },
];

export const weeklyTrends: WeeklyTrend[] = [
  { weekLabel: "W1", detections: 24 },
  { weekLabel: "W2", detections: 31 },
  { weekLabel: "W3", detections: 28 },
  { weekLabel: "W4", detections: 36 },
  { weekLabel: "W5", detections: 41 },
];

export const tehsilRisk: TehsilRisk[] = [
  { tehsil: "Bahawalpur Saddar", riskScore: 71, activeCases: 19 },
  { tehsil: "Yazman", riskScore: 82, activeCases: 26 },
  { tehsil: "Hasilpur", riskScore: 66, activeCases: 14 },
  { tehsil: "Ahmedpur East", riskScore: 59, activeCases: 11 },
];

export const alerts: AlertItem[] = [
  {
    id: "ALT-1",
    title: "Whitefly Pressure Alert",
    level: "Critical",
    message: "Yazman belt reporting high vector activity this week.",
    date: "2026-05-06",
  },
  {
    id: "ALT-2",
    title: "Spray Window Reminder",
    level: "Warning",
    message: "Recommended spray window opens in next 48 hours.",
    date: "2026-05-05",
  },
  {
    id: "ALT-3",
    title: "Field Scouting Campaign",
    level: "Info",
    message: "District advisory encourages weekly field image submissions.",
    date: "2026-05-04",
  },
];

/** Rows for downloadable mock CSV summaries (reports page). */
export function reportCsvRows(): { metric: string; value: string }[] {
  const byDisease: Record<string, number> = {};
  for (const row of detectionCases) {
    byDisease[row.disease] = (byDisease[row.disease] ?? 0) + 1;
  }

  const total = "160"; // Demo aggregate aligned with roadmap reporting copy
  const avgConf =
    detectionCases.reduce((acc, c) => acc + c.confidence, 0) /
      detectionCases.length ||
    92.1;

  const diseaseBreakdown =
    detectionCases.map((c) => `${c.disease}:${c.confidence.toFixed(1)}%`).join(
      "; ",
    );

  return [
    { metric: "Total submissions (demo)", value: total },
    { metric: "Case table diseases", value: diseaseBreakdown },
    {
      metric: "Sample table avg confidence",
      value: `${avgConf.toFixed(1)}%`,
    },
    { metric: "Alert items count", value: String(alerts.length) },
    { metric: "Active tehsils tracked", value: String(tehsilRisk.length) },
    ...Object.entries(byDisease).map(([metric, count]) => ({
      metric: `Cases in dashboard sample — ${metric}`,
      value: String(count),
    })),
  ];
}

export function getSeverityFromConfidence(confidence: number): SeverityLevel {
  if (confidence >= 94) return "High";
  if (confidence >= 90) return "Moderate";
  return "Low";
}
