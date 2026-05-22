# Crop Disease Detector (FYP) — Poora Project Samajhne Ki Guide

Yeh **ek hi file** hai jismein likha hai: kaunsi file kis liye hai, kyun hai, abhi kya chal raha hai, aur aage kya karna hai.

> **Screenshots / har page tour:** seedha **[Section 15](#15-page-tour--har-screen-kya-dikhti-hai-screenshots--wireframes)** · PNG files → `docs/screenshots/` (checklist: `docs/screenshots/README.md`)

---

## 1. Project kya hai? (2 minute summary)

| Cheez | Matlab |
|--------|--------|
| **Naam** | CropShield AI — Crop Disease Detector (Final Year Project) |
| **Frontend** | Next.js + React + TypeScript + Tailwind (website / dashboard) |
| **Abhi detection** | **Mock** — asli AI model abhi train/serve nahi hua |
| **Baad mein** | Python FastAPI + CNN (EfficientNet) + optional LLM mashwara |
| **Region demo** | Bahawalpur, multi-crop mock diseases |

**Important:** UI **ready** hai. Disease naam / confidence abhi **fake logic** se aate hain jab tak backend connect na ho.

---

## 2. Project folder — root files (bahar wali files)

```
fyp/
├── package.json          → Project naam, dependencies, scripts (dev, build)
├── package-lock.json     → npm ko exact versions batata hai (delete mat karo)
├── tsconfig.json         → TypeScript rules
├── next.config.ts        → Next.js settings
├── next-env.d.ts         → Next.js types (auto)
├── postcss.config.mjs    → CSS / Tailwind pipeline
├── eslint.config.mjs     → Code quality lint rules
├── .gitignore            → node_modules, .next git/zip mein na jaye
├── DOST-SETUP.txt        → Dost ke liye short: npm install + npm run dev
├── PROJECT-SAMAJH-GUIDE.md → Yeh file (poori samajh)
├── fyp-ui-handoff.zip    → (agar banayi ho) WhatsApp ke liye chhoti zip
├── public/               → Static images/icons (abhi khali ho sakta hai)
└── src/                  → Asli app code — neeche detail
```

### Har root file kyun hai?

| File | Kis liye | Kyun zaroori |
|------|----------|--------------|
| `package.json` | Dependencies list | `npm install` isi se packages laata hai |
| `package-lock.json` | Version lock | Dost ke PC par same versions |
| `tsconfig.json` | TypeScript | Errors compile time par pakadne ke liye |
| `next.config.ts` | Next.js | App routing, build behavior |
| `postcss.config.mjs` | Tailwind CSS | Styling compile |
| `eslint.config.mjs` | Lint | Code style / bugs |
| `.gitignore` | Ignore list | 786MB wala `node_modules` dubara zip mein na aaye |

**Delete kiya jata hai (dobara ban jata hai):**
- `node_modules/` → `npm install`
- `.next/` → `npm run dev` ya `npm run build`

---

## 3. `src/` — asli application

```
src/
├── app/                    → Pages (har URL = ek page)
├── components/             → Reusable UI parts
├── lib/                    → Logic, mock data, detection engine
└── types/                  → TypeScript types (shapes of data)
```

---

## 4. `src/app/` — har page kya karti hai

Next.js mein **folder = URL**.

| Path / File | URL | Kya dikhata / karta hai |
|-------------|-----|-------------------------|
| `app/page.tsx` | `/` | Seedha redirect → `/dashboard` |
| `app/layout.tsx` | (sab pages) | HTML shell, `AppRoot` wrap |
| `app/globals.css` | — | Global Tailwind / theme styles |
| `app/dashboard/page.tsx` | `/dashboard` | Stats, trends, latest cases (mock numbers) |
| `app/detect/page.tsx` | `/detect` | 3 modes choose: image / text / voice |
| `app/detect/image/page.tsx` | `/detect/image` | Photo upload → mock/real detect |
| `app/detect/text/page.tsx` | `/detect/text` | Symptom likho → detect |
| `app/detect/voice/page.tsx` | `/detect/voice` | Mic record → detect |
| `app/detect/history/page.tsx` | `/detect/history` | Session history (browser storage) |
| `app/advisor/page.tsx` | `/advisor` | Treatment tips — latest detection se |
| `app/cases/page.tsx` | `/cases` | Case table, filter, search (mock cases) |
| `app/insights/page.tsx` | `/insights` | Tehsil risk heat grid (mock) |
| `app/alerts/page.tsx` | `/alerts` | District alerts list |
| `app/reports/page.tsx` | `/reports` | CSV/TXT download (mock report) |
| `app/admin/page.tsx` | `/admin` | Admin settings view (demo) |
| `app/login/page.tsx` | `/login` | Mock login → dashboard |

**Kyun alag pages?** Supervisor / demo ke liye har feature alag screen par dikhe — thesis screenshots ke liye achha.

---

## 5. `src/components/` — UI building blocks

| File | Kis liye |
|------|----------|
| `app-shell.tsx` | Sidebar, nav, role switch, notifications, command palette |
| `app-root.tsx` | `RoleProvider` + `AppShell` wrap |
| `role-context.tsx` | Admin / Expert / Farmer role state |
| `farmer-route-guard.tsx` | Farmer ko cases/admin waghera se redirect |
| `detection-result.tsx` | Result card: disease, confidence, “Open Advisor” |
| `upload-dropzone.tsx` | Drag-drop image upload |
| `ui.tsx` | `SectionCard`, `MetricCard`, `StatusBadge` — common UI |
| `case-status.tsx` | Case status badge colors |
| `trend-bars.tsx` | Dashboard weekly bar chart |

**Kyun components?** Ek jagah likho, har page par reuse — maintain easy.

---

## 6. `src/lib/` — dimagh (logic)

### 6.1 `src/lib/mockData.ts`

| Cheez | Matlab |
|-------|--------|
| `diseaseCatalogue` | 7 diseases + symptoms/treatment text (mock LLM jaisa) |
| `detectionCases` | Dashboard/cases table ke 3 sample rows |
| `alerts`, `tehsilRisk`, `weeklyTrends` | Charts aur alerts |
| `getAdvisoryForDisease()` | Disease naam se advice blocks |
| `reportCsvRows()` | Reports page CSV ke liye |

**Kyun?** Backend na ho to bhi poora UI realistic dikhe.

---

### 6.2 `src/lib/detection/` — detection pipeline

```
User upload/text/voice
        ↓
   engine.ts  ← decide: mock ya real?
        ↓
   mockClient.ts  (abhi default)   OR   realClient.ts (API URL set ho to)
        ↓
   DetectionResult JSON
        ↓
   session.ts → browser mein save (history + latest)
        ↓
   UI result card + Advisor page
```

| File | Kis liye | Kyun |
|------|----------|------|
| `types.ts` | `DetectionResult` shape | Frontend + backend same JSON |
| `engine.ts` | `detectFromImage/Text/Voice` | Ek entry point — pages isi ko call karte hain |
| `mockClient.ts` | Fake AI | Hash/keywords se disease + confidence |
| `realClient.ts` | Real API calls | `POST /predict/image` etc. |
| `session.ts` | `sessionStorage` | History + advisor ke liye “latest” |

**Abhi model naam:** Koi trained model **nahi**. Mock = rules + random-ish scores.  
**Baad mein model:** EfficientNet-B3 (PlantVillage) Python service ke peeche.

---

### 6.3 `src/types/domain.ts`

Shared types: `DetectionCase`, `AdvisoryBlock`, `SeverityLevel`, `AlertItem`, etc.

**Kyun?** TypeScript errors kam, sab files same data shape use karein.

---

## 7. Data flow diagram (samajhne ke liye)

```mermaid
flowchart TB
  subgraph pages [Pages]
    ImgPage[detect/image]
    TxtPage[detect/text]
    VoicePage[detect/voice]
    AdvPage[advisor]
    HistPage[detect/history]
  end

  subgraph lib [lib/detection]
    Engine[engine.ts]
    Mock[mockClient.ts]
    Real[realClient.ts]
    Sess[session.ts]
  end

  subgraph data [lib]
    MockData[mockData.ts]
  end

  ImgPage --> Engine
  TxtPage --> Engine
  VoicePage --> Engine
  Engine -->|no API URL| Mock
  Engine -->|NEXT_PUBLIC_DETECTION_API_URL| Real
  Mock --> Sess
  Real --> Sess
  Sess --> AdvPage
  Sess --> HistPage
  MockData --> AdvPage
  MockData --> Dashboard[dashboard]
```

---

## 8. Mock vs Real — switch kaise hota hai?

| Halat | Kya chalta hai |
|-------|----------------|
| `.env.local` **nahi** / API URL khali | `mockClient.ts` — fake detection |
| `.env.local` mein `NEXT_PUBLIC_DETECTION_API_URL=http://localhost:8000` | `realClient.ts` — Python API |

Example `.env.local` (baad mein banao):

```
NEXT_PUBLIC_DETECTION_API_URL=http://127.0.0.1:8000
```

**Real API ko yeh endpoints chahiye (abhi Python mein banane hain):**
- `POST /predict/image` — file upload
- `POST /predict/text` — JSON `{ "text": "..." }`
- `POST /predict/voice` — audio file

Response shape = `DetectionResult` in `src/lib/detection/types.ts`:

```ts
{
  mode, disease, crop, confidence, severity,
  rationale[], city, receivedAt, transcript?
}
```

---

## 9. Roles (Admin / Expert / Farmer)

| Role | Nav mein kya dikhe |
|------|-------------------|
| Admin | Sab pages + Admin |
| Expert | Admin ke baghair sab |
| Farmer | Sirf Dashboard, Detect, Advisor |

`farmer-route-guard.tsx` — agar Farmer `/cases` khole to dashboard par wapas.

---

## 10. Aage kya karenge? (roadmap — phase by phase)

### Phase 1 — ✅ Ho chuka (tumhara current)
- [x] Next.js UI
- [x] Mock detection (image / text / voice)
- [x] Advisor + history (session)
- [x] Dashboard, cases, reports demo

### Phase 2 — Dataset + Model (Python / Colab)
- [ ] PlantVillage download (Kaggle)
- [ ] Train **EfficientNet-B3** (transfer learning)
- [ ] Confusion matrix, 90%+ target test par
- [ ] `class_labels.json` export

### Phase 3 — Backend (FastAPI)
- [ ] Folder `api/` ya alag repo
- [ ] `/predict/image` load model, return JSON
- [ ] `/predict/text` — keywords ya chhota classifier
- [ ] `/predict/voice` — Whisper STT → phir text pipeline
- [ ] CORS enable taake Next.js call kar sake

### Phase 4 — Connect UI
- [ ] `.env.local` mein API URL
- [ ] Test: image upload → **real** disease name

### Phase 5 — LLM Advisor (optional unique selling point)
- [ ] `POST /advise` — GPT/Gemini se symptoms, treatment, Urdu summary
- [ ] Advisor page mock catalogue ki jagah API response

### Phase 6 — Thesis / Defense
- [ ] Proposal, literature review, methodology diagrams
- [ ] Results chapter — charts from real metrics
- [ ] Limitations: PlantVillage vs Pakistani field photos

```mermaid
flowchart LR
  P1[Phase1 UI Mock] --> P2[Train CNN]
  P2 --> P3[FastAPI]
  P3 --> P4[Connect ENV]
  P4 --> P5[LLM Advisor]
  P5 --> P6[Thesis]
```

---

## 11. Roz marra commands (tum + dost)

```bash
cd /path/to/fyp
npm install          # pehli dafa ya zip ke baad
npm run dev          # http://localhost:3000
npm run build        # production build check
npm run lint         # code check
```

---

## 12. Thesis / supervisor ko ek line

> Hum ne **Next.js** par crop disease **enterprise-style UI** banayi hai jo **mock inference** se demo karti hai; asli system **EfficientNet fine-tuned classifier** (PlantVillage) **FastAPI** par serve hoga aur UI **`realClient`** se connect hogi — saath mein optional **LLM agronomic advisor**.

---

## 13. Agar kuch bhool jao — quick map

| Sawal | Jawab / File |
|-------|----------------|
| Page kahan hai? | `src/app/.../page.tsx` |
| Button / layout? | `src/components/` |
| Fake disease kaise? | `src/lib/detection/mockClient.ts` |
| Real API kab? | `realClient.ts` + env URL |
| Advice text kahan? | `src/lib/mockData.ts` → `getAdvisoryForDisease` |
| Types kahan? | `src/types/domain.ts`, `src/lib/detection/types.ts` |
| History kahan save? | `src/lib/detection/session.ts` (browser tab band = clear) |

---

## 14. Files jo abhi project mein NAHI hain (baad mein banogi)

| Future | Folder / naam |
|--------|----------------|
| Python API | `api/main.py`, `api/model_loader.py` |
| Trained weights | `models/efficientnet_b3_best.pth` |
| Label map | `models/class_labels.json` |
| Training notebook | `notebooks/train_plantvillage.ipynb` |
| Env example | `.env.example` |

Yeh intentionally alag phase hai taake UI pehle stable rahe.

---

## 15. Page Tour — har screen kya dikhti hai (screenshots + wireframes)

Yeh section **supervisor / dost / tum khud** ke liye hai: app khol kar har page samjho. Neeche **ASCII layout** hai (screenshot na ho to bhi samajh aa jaye). Asli tasveerain `docs/screenshots/` folder mein rakho — guide un paths se link karegi.

### Screenshots kaise add karein (5 minute)

```bash
npm install
npm run dev
# Browser → http://localhost:3000
```

Poori checklist: [`docs/screenshots/README.md`](docs/screenshots/README.md)

Jab PNG save kar lo, `presntation.md` / PowerPoint mein wahi images embed ho jayengi.

### App layout — har page par common cheez

```text
+------------------------------------------------------------------+
| SIDEBAR (260px)          |  HEADER: Bahawalpur · Notifications   |
| CropShield AI            |  Command Palette (Ctrl/Cmd+K)         |
| Role: Admin/Expert/Farmer|---------------------------------------|
| Nav links...             |  PAGE CONTENT (yahan har screen alag) |
|                          |                                       |
+------------------------------------------------------------------+
```

**Source files:** sidebar/header → `src/components/app-shell.tsx` · pages → `src/app/.../page.tsx`

### Navigation map (kis URL par kya hai)

```mermaid
flowchart TB
  Login["/login"]
  Dash["/dashboard"]
  Detect["/detect"]
  Img["/detect/image"]
  Txt["/detect/text"]
  Voice["/detect/voice"]
  Hist["/detect/history"]
  Adv["/advisor"]
  Cases["/cases"]
  Ins["/insights"]
  Alt["/alerts"]
  Rep["/reports"]
  Adm["/admin"]

  Login --> Dash
  Dash --> Detect
  Detect --> Img
  Detect --> Txt
  Detect --> Voice
  Detect --> Hist
  Img --> Adv
  Txt --> Adv
  Voice --> Adv
  Dash --> Cases
  Dash --> Ins
  Dash --> Alt
  Dash --> Rep
  Dash --> Adm
```

---

### Tour 01 — Dashboard (`/dashboard`)

**File:** `src/app/dashboard/page.tsx`  
**Screenshot:** `docs/screenshots/01-dashboard.png`

```text
[Metric] Active 58    [Metric] High sev 14    [Metric] Avg 92%    [Metric] Coverage
+------------------------+------------------------+------------------------+
| Weekly Detection Trend | Tehsil Risk Snapshot   | Latest Cases (3 rows)  |
| (bar chart W1–W5)      | Yazman, Hasilpur...    | farmer, disease, %     |
+------------------------+------------------------+------------------------+
```

**Kya samjhana hai supervisor ko:** Operational overview — trends, risk tehsils, recent farmer cases (abhi mock numbers).

![Dashboard — metrics, trends, latest cases](docs/screenshots/01-dashboard.png)

---

### Tour 02 — Detection Hub (`/detect`)

**File:** `src/app/detect/page.tsx`  
**Screenshot:** `docs/screenshots/02-detect-hub.png`

```text
|  Image Detection     |  Text Detection      |  Voice Detection     |
|  upload leaf photo   |  Urdu/English text   |  record voice note   |
|  Open image ->       |  Open text ->        |  Open voice ->       |
+------------------------------------------------------------------+
|  [View session history]  link                                    |
|  How detection works (4 steps: UI -> engine -> mock/real -> adv) |
+------------------------------------------------------------------+
```

**Flow:** Yahan se user mode choose karta hai — FYP ka “multi-modal input” point.

![Detection hub — three modes](docs/screenshots/02-detect-hub.png)

---

### Tour 03 — Image Detection (`/detect/image`)

**File:** `src/app/detect/image/page.tsx`  
**Screenshot:** `docs/screenshots/03-detect-image.png` — **best:** upload ke baad “advised” + disease name

```text
LEFT                          | RIGHT
Upload dropzone (drag/drop)   | Detection Result
Thumbnail grid                | Processing -> Advised
Run Detection on all          | Disease name, crop, confidence %
Detect Selected               | Rationale bullets
                              | [Open AI Advisor for treatment plan]
```

**Demo tip:** 2 alag images upload karo — mock alag disease de sakta hai (file name/size hash).

![Image detection — upload and result](docs/screenshots/03-detect-image.png)

---

### Tour 04 — Text Detection (`/detect/text`)

**File:** `src/app/detect/text/page.tsx`  
**Screenshot:** `docs/screenshots/04-detect-text.png`

```text
Textarea (symptoms)
Quick example chips (cotton curl / tomato rings / potato blight...)
Badges: Multi-crop mock · District Bahawalpur
[Run Detection]
                    | Result card (same as image)
```

**Demo tip:** “tamatar … target rings” likho → Tomato Early Blight mock.

![Text detection](docs/screenshots/04-detect-text.png)

---

### Tour 05 — Voice Detection (`/detect/voice`)

**File:** `src/app/detect/voice/page.tsx`  
**Screenshot:** `docs/screenshots/05-detect-voice.png`

```text
Start Recording / Stop
Duration timer
Audio player (after stop)
Run Detection
                    | Result + optional Transcript box
```

**Note:** Mic permission chahiye; unsupported browser par warning dikhti hai.

![Voice detection](docs/screenshots/05-detect-voice.png)

---

### Tour 06 — Session History (`/detect/history`)

**File:** `src/app/detect/history/page.tsx`  
**Screenshot:** `docs/screenshots/06-detect-history.png` — pehle 1–2 detect chalao

```text
List of past runs (this browser tab only — sessionStorage)
Each row: mode, time, disease, crop, confidence
[Use for advisor]  [Clear session]  [New detection]
```

**Kyun:** “History dashboard” ka prototype — baad mein database se replace.

![Session history](docs/screenshots/06-detect-history.png)

---

### Tour 07 — AI Advisor (`/advisor`)

**File:** `src/app/advisor/page.tsx`  
**Screenshot:** `docs/screenshots/07-advisor.png` — **zaroor** pehle detect run karo

```text
EMPTY (no detection yet):
  -> Start detection / Open session history

WITH latest detection:
  Latest: disease, crop, confidence, severity, city, mode
  Urdu summary (green box)
  4 cards: Symptoms | Causes | Treatment | Prevention
```

**Data:** `getAdvisoryForDisease()` from `src/lib/mockData.ts` — baad mein LLM API.

![AI Advisor — treatment panels](docs/screenshots/07-advisor.png)

---

### Tour 08 — Case Management (`/cases`)

**File:** `src/app/cases/page.tsx`  
**Screenshot:** `docs/screenshots/08-cases.png` — Admin/Expert role

```text
Severity filters: All | Low | Moderate | High
Search box + Sort by confidence
TABLE: Case ID | Farmer | Tehsil | Confidence | Severity | Status | View
Detail panel (after View): village, disease, etc.
```

![Cases table](docs/screenshots/08-cases.png)

---

### Tour 09 — Insights (`/insights`)

**File:** `src/app/insights/page.tsx`  
**Screenshot:** `docs/screenshots/09-insights.png`

```text
LEFT: 6x4 heat grid (red/amber/green cells — mock spread)
RIGHT: Tehsil risk cards with risk score badges
```

![Geo insights](docs/screenshots/09-insights.png)

---

### Tour 10 — Alerts (`/alerts`)

**File:** `src/app/alerts/page.tsx`  
**Screenshot:** `docs/screenshots/10-alerts.png`

```text
List: Whitefly pressure (Critical), Spray window (Warning), Scouting (Info)
```

Sidebar **Notifications** bhi same `alerts` data dikhata hai — extra screenshot:

![Alerts page](docs/screenshots/10-alerts.png)  
![Notifications dropdown open](docs/screenshots/14-notifications.png)

---

### Tour 11 — Reports (`/reports`)

**File:** `src/app/reports/page.tsx`  
**Screenshot:** `docs/screenshots/11-reports.png`

```text
4 summary metrics (submissions, CLCV count, avg confidence, severity %)
Buttons: PDF stub | Download TXT | Download CSV | Copy summary
```

**Demo:** CSV click karo — file download honi chahiye (mock data).

![Reports and export](docs/screenshots/11-reports.png)

---

### Tour 12 — Admin (`/admin`)

**File:** `src/app/admin/page.tsx`  
**Screenshot:** `docs/screenshots/12-admin.png` — Role = **Admin**

```text
District / disease config cards (demo placeholders)
```

![Admin panel](docs/screenshots/12-admin.png)

---

### Tour 13 — Login (`/login`)

**File:** `src/app/login/page.tsx`  
**Screenshot:** `docs/screenshots/13-login.png`

```text
Email + Password + Continue -> redirects to /dashboard (mock auth)
```

Note: Login **sidebar ke bina** alag simple card (layout sirf main area).

![Login mock](docs/screenshots/13-login.png)

---

### Tour 14 — Role: Farmer (nav chhoti)

**Screenshot:** `docs/screenshots/15-role-farmer.png`

Sidebar mein **Active Role → Farmer** select karo:

```text
Nav sirf: Dashboard | Detect | Advisor
/cases ya /admin kholo -> redirect dashboard (guard)
```

**File:** `src/components/role-context.tsx`, `farmer-route-guard.tsx`

![Farmer role — limited navigation](docs/screenshots/15-role-farmer.png)

---

### End-to-end demo script (supervisor ke samne 3 minute)

| Step | Action | Screen |
|------|--------|--------|
| 1 | `npm run dev`, open app | Dashboard |
| 2 | Detect → Image, upload leaf, Run | Image + result |
| 3 | Open AI Advisor | Advisor matched to disease |
| 4 | Detect → History | New row listed |
| 5 | Role Farmer, try Cases URL | Redirect / limited nav |
| 6 | Reports → Download CSV | File saves |

---

### Screenshot files — quick checklist

- [ ] `01-dashboard.png`
- [ ] `02-detect-hub.png`
- [ ] `03-detect-image.png` (with result)
- [ ] `04-detect-text.png`
- [ ] `05-detect-voice.png`
- [ ] `06-detect-history.png`
- [ ] `07-advisor.png` (after detect)
- [ ] `08-cases.png`
- [ ] `09-insights.png`
- [ ] `10-alerts.png`
- [ ] `11-reports.png`
- [ ] `12-admin.png`
- [ ] `13-login.png`
- [ ] `14-notifications.png`
- [ ] `15-role-farmer.png`

---

**Last update:** Project handoff ke baad — source-only zip, `node_modules` delete karke share kiya ja sakta hai. **Page tour + `docs/screenshots/`** add ho chuka hai.

**Padhne ka order:** Pehle section 1–3, phir **15 (page tour)**, phir 6.2 (detection), phir 10 (aage kya karna hai).
