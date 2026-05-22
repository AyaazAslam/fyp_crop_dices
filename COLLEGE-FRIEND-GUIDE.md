# Crop Disease Detector — College Friend Guide (Read This First)

**Kis ne bheja:** Tumhara dost (FYP partner)  
**Yeh kya hai:** Ek **website / dashboard** jahan farmer ya expert **crop ki photo**, **likhi hui symptoms**, ya **voice note** se disease ka naam aur mashwara dekh sakta hai.  
**Abhi:** UI **poori tarah bani hui** hai — andar ka “AI brain” abhi **demo (mock)** hai. Asli model baad mein Python se lagayenge.

> Agar tum sirf **chalana** chahte ho → [Part A: 5-minute start](#part-a-5-minute-start-dusre-laptop-par)  
> Agar **samajhna** chahte ho → poori file padho (20–30 min). Roman Urdu + simple English.

---

## Part 0 — Ek line mein (elevator pitch)

> “Hum ne **doctor jaisa app** banaya hai — leaf ki **tasveer** dikhao, app **bimaari ka naam** + **ilaj ke tips** dikhati hai. Abhi demo data hai; baad mein **real AI model** lagega.”

Tum isko apne college project se relate kar sakte ho: **frontend (website) + backend (AI API) + database (history)** — abhi frontend ready, backend baaki.

---

## Part A: 5-minute start (dusre laptop par)
§
### Tumhein kya milega?

Dost tumhein **ZIP file** dega (~100KB–2MB), **786MB wali nahi** (wo `node_modules` hota hai jo zip mein nahi hona chahiye).

### Step-by-step (copy karo)

| Step | Kya karo | Kyun |
|------|----------|------|
| 1 | ZIP extract → folder `fyp` | Code yahan hai |
| 2 | [nodejs.org](https://nodejs.org) se **LTS** install | `npm` chalane ke liye |
| 3 | Terminal/CMD kholo, folder mein jao: `cd path/to/fyp` | Commands yahi chalti hain |
| 4 | `npm install` | Internet se libraries (2–5 min) |
| 5 | `npm run dev` | Server start |
| 6 | Browser: **http://localhost:3000** | UI yahan hai |

**Band karna:** Terminal mein `Ctrl + C`.

**Error?** → end par [FAQ](#part-f-faq--errors) dekho.

---

## Part B — Real life se relate karo (bina code ke)

Socho tum **hospital app** bana rahe ho, lekin **plants** ke liye:

| Real life | Is project mein |
|-----------|------------------|
| Patient ki **X-ray / photo** | **Leaf image** upload |
| Doctor ko **symptoms batana** | **Text** likhna (Urdu/English) |
| Phone par **voice note** | **Voice** record |
| Doctor **report** | **Detection result** (disease name, % confidence) |
| Doctor **prescription / advice** | **Advisor page** (symptoms, treatment, prevention) |
| Hospital **register / old visits** | **Cases** + **History** |
| City **outbreak news** | **Alerts** |
| Manager **charts** | **Dashboard**, **Insights**, **Reports** |

**Farq:** Abhi “doctor” asli nahi — computer **rules + fake scores** use karta hai (`mock`). Jaise medical students pehle **dummy patient** par practice karte hain, hum pehle **dummy AI** par UI test kar rahe hain.

---

## Part C — Poora flow (dimaag mein picture)

```text
   USER (tum browser mein)
        |
        v
   +-----------+
   |  WEBSITE  |  Next.js (React) — jo tum screen par dekhte ho
   +-----------+
        |
        |  "Detect" button dabaya
        v
   +-----------+
   |  ENGINE   |  Sochta hai: mock use karun ya real API?
   +-----------+
        |
   +----+----+
   |         |
   v         v
 MOCK      REAL API (abhi NAHI — baad mein Python)
 (abhi)         |
   |            v
   |       EfficientNet model
   v
 Result: "Tomato Early Blight", 91%, severity...
        |
        v
   Browser mein save (session) + Advisor page par tips
```

**Tumhara kaam abhi:** Website chalao, buttons try karo, samjho kahan kya dikhega.  
**Dost ka kaam baad mein:** Python mein model train karke `REAL API` connect karna.

---

## Part D — Har screen — kya hai, kyun hai, kya try karo

Sidebar left par — har link ek **page**:

### 1. Dashboard (`/dashboard`)

**Kya hai:** Home screen — numbers, charts, recent cases.  
**Kyun:** Supervisor ko ek nazar mein “system chal raha hai” dikhe.  
**Try:** Kholo, 4 metric cards + 3 columns dekho (trend, tehsil risk, latest farmers).

---

### 2. Detect Hub (`/detect`)

**Kya hai:** 3 cards — Image, Text, Voice.  
**Kyun:** FYP mein **multi-input** strong point hai (sirf photo nahi).  
**Try:** Teenon links kholo ek ek karke.

---

### 3. Image Detection (`/detect/image`)

**Kya hai:** Photo drag-drop → “Run Detection” → right side result.  
**Kyun:** Main FYP feature — **computer vision**.  
**Try:**
1. Koi leaf/plant image upload karo  
2. “Run Detection”  
3. Disease name + confidence dekho  
4. “Open AI Advisor” dabao  

**Note:** Alag file name → alag mock disease ho sakti hai (demo trick).

---

### 4. Text Detection (`/detect/text`)

**Kya hai:** Symptoms likho → detect.  
**Kyun:** Jo photo nahi bhej sakta, words se bata sakta hai.  
**Try:** Example chip dabao ya likho:  
`tamatar ke pattay par rings jaisay dhabbay` → Tomato disease mock.

---

### 5. Voice Detection (`/detect/voice`)

**Kya hai:** Mic se record → detect (andar text ban kar classify hota hai).  
**Kyun:** Field mein type mushkil — bol kar batao.  
**Try:** Allow microphone → record 3 sec → Run Detection.

---

### 6. History (`/detect/history`)

**Kya hai:** Is browser tab ki purani detections ki list.  
**Kyun:** “History dashboard” ka idea — baad mein database.  
**Try:** Pehle image detect karo, phir History kholo — nayi line dikhegi.

---

### 7. Advisor (`/advisor`)

**Kya hai:** Treatment tips — symptoms, causes, treatment, prevention, Urdu summary.  
**Kyun:** Sirf naam nahi — **mashwara** (thesis ka unique part).  
**Try:** **Pehle** koi detect chalao, **phir** Advisor — warna empty state aayegi.

---

### 8. Cases (`/cases`)

**Kya hai:** Table — farmer names, tehsil, status (In Review, Advised…).  
**Kyun:** Extension officer / admin **queue** jaisa view.  
**Try:** Search, severity filter, “View” detail.

---

### 9. Insights (`/insights`)

**Kya hai:** Color grid + tehsil risk cards.  
**Kyun:** “Kahan zyada outbreak” — map jaisa feel (mock data).

---

### 10. Alerts (`/alerts`)

**Kya hai:** Warnings (whitefly, spray window…).  
**Kyun:** District-level awareness.

---

### 11. Reports (`/reports`)

**Kya hai:** Summary + **Download CSV / TXT**.  
**Kyun:** Supervisor ko file dena — demo export.  
**Try:** “Download CSV” — file download honi chahiye.

---

### 12. Admin (`/admin`)

**Kya hai:** Settings-style demo (Admin role only in nav).  
**Kyun:** Enterprise app complete lagti hai.

---

### 13. Login (`/login`)

**Kya hai:** Email/password → Continue → dashboard.  
**Kyun:** Real app jaisa flow (password check **nahi**, seedha andar).

---

### 14. Role switch (sidebar)

**Kya hai:** Dropdown — Admin / Expert / **Farmer**.  
**Kyun:** Alag users ko alag menus (real apps mein common).  
**Try:** **Farmer** select karo — sirf Dashboard, Detect, Advisor dikhenge.

---

## Part E — Files — kaunsi file kis kaam ki (simple table)

Tumhein **har file yaad nahi** rakhni — bas **3 folders** yaad rakho:

```text
fyp/
  src/app/        → SCREENS (har page)
  src/components/ → BUTTONS, sidebar, cards (dobarā use)
  src/lib/        → BRAIN (mock data, fake AI, real API caller)
```

| File / folder | Simple meaning |
|---------------|----------------|
| `src/app/dashboard/page.tsx` | Dashboard screen ka code |
| `src/app/detect/image/page.tsx` | Image upload screen |
| `src/lib/detection/mockClient.ts` | **Fake AI** — abhi yahi chal raha |
| `src/lib/detection/realClient.ts` | **Real API** call — jab Python ready ho |
| `src/lib/detection/engine.ts` | Decide: mock ya real? |
| `src/lib/detection/session.ts` | Browser mein history save |
| `src/lib/mockData.ts` | Diseases, tips, sample farmers — sab text yahan |
| `package.json` | Project list + `npm run dev` command |
| `node_modules/` | Libraries (npm install se banti hai — zip mein mat bhejo) |

**Rule:** Screen change karni hai → `src/app/...`  
**Rule:** Fake result change karna hai → `mockClient.ts` ya `mockData.ts`

---

## Part G — Mock vs Real (sab se important)

| | **Mock (abhi)** | **Real (baad mein)** |
|---|-----------------|----------------------|
| **Kya hai** | Rules + random jaisa score | Trained neural network |
| **Model name** | Koi model nahi | EfficientNet-B3 + PlantVillage |
| **Kahan code** | `mockClient.ts` | Python FastAPI + `realClient.ts` |
| **Kaise on ho** | Default — kuch set na karo | `.env.local` mein API URL |
| **Thesis mein** | “UI prototype” | “Deployed classifier” |

**College friend ko samjhana:**  
“App **khana tayyar** hai; **asli chef (model)** abhi market se aa raha hai. Abhi **plastic food (mock)** se plate set kar rahe hain taake restaurant dikhe.”

---

## Part H — Tum kya kar sakte ho (roles)

| Tumhara interest | Kya karo |
|------------------|----------|
| Sirf demo dena | Part A + Part D “Try” steps |
| UI / design | `src/components/`, colors in `globals.css` |
| Frontend logic | `src/app/detect/*`, `detection-result.tsx` |
| Data / content | `mockData.ts` — diseases, Urdu text |
| Backend (dost ke sath) | Python API — baad mein |
| Documentation | `presntation.md`, screenshots in `docs/screenshots/` |

---

## Part I — 15-minute tour (dost ke sath pehli meeting)

1. `npm run dev` → browser  
2. Dashboard — 2 min  
3. Detect → Image → upload → result → Advisor  
4. Text — ek example sentence  
5. History — entry dikhao  
6. Role Farmer — menu chota ho jata hai  
7. Reports — CSV download  

Iske baad tum **khud samajh gaye** ke system kya karta hai.

---

## Part J — Zip bhejte waqt checklist (dost ke liye)

**Zip mein DAALO:**
- [ ] `src/` (poora folder)
- [ ] `public/`
- [ ] `package.json` + `package-lock.json`
- [ ] `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`
- [ ] `COLLEGE-FRIEND-GUIDE.md` (yeh file)
- [ ] `DOST-SETUP.txt`
- [ ] `presntation.md` (detail)

**Zip mein MAT DAALO:**
- [ ] `node_modules/`
- [ ] `.next/`

**Dost ko ek message:**  
“`COLLEGE-FRIEND-GUIDE.md` kholo, Part A follow karo, phir Part I tour.”

---

## Part F — FAQ / errors

**Q: Kya yeh asli AI hai?**  
A: Abhi **nahi** — mock. UI real jaisi dikhti hai.

**Q: Internet chahiye?**  
A: Sirf `npm install` ke waqt. Chalane ke liye localhost offline bhi chal sakta hai.

**Q: Mac vs Windows?**  
A: Dono par same commands (`cd`, `npm install`, `npm run dev`).

**Q: `npm` command not found**  
A: Node.js install karo, terminal band kholo dubara kholo.

**Q: Port 3000 already in use**  
A: `npm run dev -- -p 3001` → browser `http://localhost:3001`

**Q: Advisor khali kyun?**  
A: Pehle Detect chalao, phir Advisor.

**Q: History gayab ho gayi**  
A: Tab band ki to `sessionStorage` clear — normal. Baad mein database aayegi.

**Q: Agla step project ka?**  
A: PlantVillage par model train → Python API → `.env.local` se connect.

---

## Part K — Diagram (supervisor slide ke liye)

```mermaid
flowchart TB
  subgraph today [Aaj — tum dekh rahe ho]
    UI[Next.js Website]
    Mock[Mock Brain - rules]
    UI --> Mock
    Mock --> UI
  end

  subgraph future [Kal — FYP complete]
    UI2[Same Website]
    API[Python FastAPI]
    CNN[EfficientNet Model]
    LLM[LLM Advisor optional]
    UI2 --> API
    API --> CNN
    UI2 --> LLM
  end

  today -.->|same UI| future
```

---

## Quick links in this project

| File | Purpose |
|------|---------|
| `COLLEGE-FRIEND-GUIDE.md` | **Yeh file** — easy start |
| `DOST-SETUP.txt` | Short install steps |
| `presntation.md` | Deep technical + page tour |
| `docs/screenshots/README.md` | Screenshot names |

---

**Last tip:** Agar kuch samajh na aaye, **ek page kholo, uska naam `src/app/.../page.tsx` se match karo** — screen = wahi file. Baaki dheere dheere clear ho jayega.

**Questions?** Dost se poocho — wo `mockClient.ts` aur `engine.ts` explain kar sakta hai jab tum Part E + G padh chuke ho.
