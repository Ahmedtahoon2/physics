# PHY211 Learning Portal — Site Quality Assurance Report (`SITE_QA.md`)

## 1. Environment, Versions & Stack

| Component | Version / Configuration |
| :--- | :--- |
| **Framework** | **Astro** `v5.18.2` (static output, file-based routing, Content Layer API with Zod validation) |
| **Node.js / npm** | Node `v24.22.3` / npm `12.2.3` |
| **Integrations** | `@astrojs/sitemap` `^3.3.0` |
| **Math Rendering** | **KaTeX** `^0.16.21` (build-time static HTML + bundled WOFF2 fonts, strict LTR isolation) |
| **Typography** | Locally bundled `@fontsource/cairo` (`600`, `700`, `800`) + `@fontsource/noto-sans-arabic` (`400`, `600`, `700`) — zero external font requests |
| **Type Checking & Tests** | `@astrojs/check` `^0.9.4` + `typescript` `^5.8.3` (`strict`) + Node built-in test runner (`node --test`) |
| **Client JavaScript** | Lightweight vanilla TypeScript only (`10.95 kB` gzipped for site shell + question/quiz/progress engine, `1.96 kB` gzipped for Lecture 1 Vector Explorer; zero React/Vue runtime added) |
| **Browser QA Engine** | Headless Chromium via `playwright-core` (reusing existing `pdf-src` Playwright installation) |

---

## 2. Automated Tests, Type Checks, Build & Content Validation

| Check Command | Result | Key Metrics |
| :--- | :---: | :--- |
| `npm test` (`tests/physics-portal.test.ts`) | **PASS** | **9 / 9 unit tests passed**: vector resolution ($F_x = F\cos\theta$, $F_y = F\sin\theta$), resultant magnitude & $\Phi = \operatorname{atan2}(F_y, F_x)$ across all 4 quadrants + all 4 axes + zero vector + superposition, MCQ / Numerical (decimal, sci-notation, units, tolerance) / True-False / Multi-Select / Short-Answer self-assessment / Incomplete-Source validation, `localStorage` persistence + corrupted JSON recovery + scoped/full reset, and 114 unique canonical ID integrity |
| `npm run check` (`astro check`) | **PASS** | `0 errors`, `0 warnings`, `0 hints` across **50** Astro/TypeScript files |
| `npm run build` (`astro build`) | **PASS** | **24** static HTML pages (18 core routes + 6 dedicated interactive assignment practice pages) + `search-index.json` + `sitemap-index.xml` + 275 optimized WebP image variants built cleanly in ~4.7s |
| `npm run validate` (`scripts/validate-content.mjs`) | **PASS** | **31 / 31 automated checks passed**: Lecture 1 & Formula Sheet $\theta$ vs. $\Phi$ verification, 114 unique interactive assignment entries (10/12/30/20/40/2), 114 built bank cards, 114 dedicated assignment route cards, 113 lecture-page interactive cards (incl. Lecture 7 HW1 & HW2), 11 Exam Practice interactive cards, strict provenance badges, `A1 Q8 ↔ A3 Q13` duplicate link, 115 figures, 90 mapped PDF pages, byte-identical PDF (`8,573,056` bytes), `241` search docs, `0` KaTeX parse errors, `0` broken links; outputs `question-interactivity-report.json` |

---

## 3. Automated Playwright Browser QA (`scripts/qa-site.mjs`)

Tested against a live static HTTP server serving `dist/` across Desktop (`1440×900`) and Mobile (`390×844`) viewports:

### A. Desktop Route Health (`1440×900`) — **24 / 24 PASS**
- Verified `/`, `/formula-sheet/`, `/lectures/`, all 10 lecture pages (`/lectures/01-.../` through `/lectures/10-.../`), `/assignments/`, all 6 dedicated assignment practice pages (`/assignments/assignment-1/` through `/assignments/lecture-7-homework/`), `/exam-practice/`, `/last-minute/`, `/academic-audit/`, and `/pdf/`.
- **HTTP Status:** `200 OK` on all 24 routes.
- **Console / Page Errors:** `0` console errors and `0` uncaught page exceptions across all 24 routes.
- **Images Loaded:** `0` broken images across all routes (all 115 figures + HW1/HW2 figures decoded cleanly).
- **Direction & Language:** `<html lang="ar" dir="rtl">` verified on all 24 routes.
- **KaTeX Errors:** `0` `.katex-error` elements across all 24 routes.
- **Horizontal Overflow:** `0 px` across all 24 desktop routes.

### B. Mobile Viewport Checks (`390×844`) — **7 / 7 PASS**
- Verified `/`, `/lectures/01-electric-charge-coulombs-law/`, `/lectures/07-kirchhoffs-rules/`, `/formula-sheet/`, `/assignments/`, `/assignments/assignment-1/`, and `/exam-practice/`.
- **Horizontal Overflow:** `0 px` across all 7 tested mobile routes.

### C. Functional & Interaction Verification — **22 / 22 PASS**
1. Lecture 1 vector panel renders $\theta$ vs. $\Phi$, $F_x = F\cos\theta$, $F_y = F\sin\theta$, and $\operatorname{atan2}(F_y, F_x)$: **PASS**.
2. Lecture 1 Vector Explorer computes Q3 `(-3, -4)` → $F = 5\,\text{N}$, $\Phi = -126.87^\circ$ ($233.13^\circ$): **PASS**.
3. Lecture 1 Vector Explorer computes $-y$ axis `(0, -5)` → $F = 5\,\text{N}$, $\Phi = -90^\circ$ ($270^\circ$): **PASS**.
4. Formula Sheet `#formula-3` distinguishes $\theta$ vs. $\Phi$ with $\operatorname{atan2}(F_y, F_x)$: **PASS**.
5. Study Mode hides answer/solution before first attempt by default: **PASS**.
6. MCQ wrong answer shows incorrect feedback and highlights expected answer: **PASS**.
7. MCQ Retry button clears selection and hides solution for re-attempt: **PASS**.
8. MCQ correct answer shows correct feedback, reveals solution, and persists to `localStorage`: **PASS**.
9. Cross-page progress sync: answering `assignment-1-q1` on Lecture 1 reflects as `correct` on `/assignments/`: **PASS**.
10. Question Bank progress filter (`correct`) isolates answered questions: **PASS**.
11. Question Bank renders all 114 interactive entries: **PASS**.
12. Numerical question (`assignment-4-q20`) validates scientific notation (`4e1` → `40 V` within tolerance): **PASS**.
13. Lecture 7 interactive multi-part numerical homework (`lecture-7-hw1`: $I_1, I_2, \mathcal{E}$) grades accurately: **PASS**.
14. Assignment Practice page Previous/Next navigation (`1 من 10` ↔ `2 من 10`): **PASS**.
15. Exam Mode hides answers/solutions and displays Exam submission banner: **PASS**.
16. Exam Mode calculates final score (`1 / 10 (10%)`) and reveals Retry Incorrect Questions button: **PASS**.
17. Retry Incorrect Questions narrows quiz to the 9 incorrect/unanswered questions (`1 من 9`): **PASS**.
18. Exam Practice renders all 11 interactive questions: **PASS**.
19. Exam Practice Short-Answer (`exam-practice-5`) uses self-assessment (`self-assessment` outcome, never false auto-grade) and saves `understood`: **PASS**.
20. Progress Reset confirmation `<dialog>` clears saved progress (`0 / 114 سؤالاً`): **PASS**.
21. Site search modal returns assignment results: **PASS**.
22. Mobile navigation drawer opens and closes cleanly on 390px viewport: **PASS**.

---

## 4. Visual QA Inspection & Refinement Log

### Round 1 Visual QA (10 Desktop & Mobile Screenshots Inspected)
Caught and fixed 4 root-cause visual defects before final build:
1. **CSS `[hidden]` Override Bug (Fixed):** Author `display: flex/inline-flex` rules on `.badge`, `.iq-exam-results`, and `.iq-review-bar` overrode the UA `[hidden]` rule, causing `✓ مكتمل`, Exam Results, and Review filters to appear prematurely. Added global `[hidden] { display: none !important; }` in `src/styles/global.css` and explicitly hid the pre-submission Exam banner after exam submission.
2. **RTL BiDi Inversion in Vector SVGs & Angle Tables (Fixed):** SVGs inherited `dir="rtl"`, flipping axis labels (`x+`) and quadrant signs (`Q2 (+, -)`). Enforced explicit LTR isolation (`dir="ltr"` wrapper, `direction="ltr"` on `<svg>`, `unicode-bidi="bidi-override"` on coordinate strings), wrapped quadrant angle ranges and `Assignment 1` progress titles in `<bdi dir="ltr">`, and isolated tolerance readouts `(±0.8 V)`.
3. **Oversized Inputs & Pre-Submission Numerical Spoiler (Fixed):** Replaced `.filter-input` (`flex: 1 1 220px`) inside column flex labels with compact `.vec-num-input` in the Vector Explorer; removed the numerical `precisionNote` from pre-submission input hints and moved it inside `QuestionSolution` (revealed only after submission or explicit solution reveal); constrained numerical input group width (`max-inline-size: 320px`).
4. **Mobile 390px KaTeX Clipping (Fixed):** Stacked paired force-component and resultant-angle formulas onto separate lines inside `VectorResolutionPanel.astro` so equations fit cleanly at `390px` with zero clipping.

### Round 2 Visual Re-Inspection (8 Updated Screenshots) + Final Micro-Polish
- Confirmed all Round 1 defects resolved across `01-lecture1-vector-panel.png`, `02-formula-sheet-vector.png`, `05-numerical-question-correct.png`, `06-assignment-study-mode.png`, `07-assignment-exam-results.png`, `09-mobile-lecture1-vector.png`, and `10-mobile-assignment-quiz.png`.
- Applied one final BiDi micro-polish to `QuestionSolution.astro` (`dir={hasArabic ? 'rtl' : 'ltr'}`) and `exam-practice-5` (`$0.33\,\text{A}$ (عكس الاتجاه المفترض)`) so mixed Arabic/numerical approved answers read cleanly in RTL order right after the colon.

---

## 5. Known Limitations & Source Constraints

1. **Missing Source Asset `115.jpg`:** Documented transparently on `/academic-audit/`; absent from original `assets/` (`158` files present, `115` embedded figures, no Lecture 9 gap).
2. **Browser-Local Progress Only:** Study and quiz progress is stored in browser `localStorage` (`phy211-question-progress-v2`) and does not sync across devices or browsers.
3. **Embedded PDF Viewer Fallback:** Mobile browsers vary in inline `<object type="application/pdf">` support; `/pdf/` provides direct Download, Open in New Tab, and page-anchored links (`#page=N`).
4. **Offline Build Telemetry:** In offline/restricted environments, set `ASTRO_TELEMETRY_DISABLED=1` when running `npm run build`.
