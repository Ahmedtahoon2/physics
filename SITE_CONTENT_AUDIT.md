# PHY211 Learning Portal — Site Content Audit Report

## 1. Source-of-Truth Verification

- **Authoritative Source PDF:** `PHY211_Final_Revision.pdf` located at workspace root (`c:\Users\Speedlink\Desktop\physics\PHY211_Final_Revision.pdf`).
- **Verified Specifications:** **90 A4 pages**, **8,573,056 bytes (8.18 MB)**, 81 PDF bookmarks, 128 named destinations, 115 embedded educational figures.
- **Filename Note:** The project brief referred to `PHY211_Final_Revision(2).pdf`, while the workspace contains `PHY211_Final_Revision.pdf` (built by `pdf-src/scripts/build-pdf.mjs` with exact page map in `pdf-src/qa/expected_pages.json`). Direct inspection with `pdfjs-dist` confirmed that `PHY211_Final_Revision.pdf` is the exact **90-page** revision matching every single page range in the specification (Cover p. 1, TOC p. 2, Formula Sheet pp. 3–4, Lectures 1–10 pp. 5–80, Question Bank pp. 81–84, Exam Priority Topics p. 85, Exam Practice pp. 86–88, Last-Minute Revision p. 89, Academic Audit p. 90).
- **Unmodified Source Guarantee:** `PHY211_Final_Revision.pdf`, `PHY211_Final_Revision-v2.md`, `PHY211_Content_Audit.md`, `PHY211_Image_Manifest.csv`, `PHY211_PDF_QA.md`, `AGENTS.md`, `assets/*`, and `pdf-src/*` were strictly preserved without modification. An exact byte-identical copy of the 90-page PDF is served at `public/pdf/PHY211_Final_Revision.pdf` (`8,573,056` bytes).

---

## 2. Exact Count Validation

| Content Category | Required / PDF Count | Website Extracted & Rendered Count | Verification Status |
| :--- | :---: | :---: | :---: |
| Complete Lectures | 10 | **10** (`src/content/lectures/lecture-01.md`–`lecture-10.md`) | PASS |
| Assignment Question Bank Entries | 114 | **114** (`src/data/assignments/questions.json`) | PASS |
| — Assignment 1 (`Q1–Q10`) | 10 | **10** (Derived Answer) | PASS |
| — Assignment 2 Test Bank (`Q1–Q12`) | 12 | **12** (Official Key) | PASS |
| — Assignment 3 (`Q1–Q30`) | 30 | **30** (Official Key, incl. `Q13` duplicate link) | PASS |
| — Assignment 4 (`Q1–Q20`) | 20 | **20** (Official Key) | PASS |
| — Assignments 5–9 (`Q1–Q40`, combined) | 40 | **40** (Derived Answer; combined label preserved) | PASS |
| — Lecture 7 Homework (`HW1`, `HW2`) | 2 | **2** (Lecture Homework) | PASS |
| Representative Exam-Style Practice Questions | 11 | **11** (8 High, 2 Medium, 1 Additional) | PASS |
| Exam Priority Topic Groups (14.1–14.3) | 3 | **3** (`src/data/exam-practice/priorities.json`) | PASS |
| Fundamental Physical Constants | 7 | **7** (`src/data/formulas/constants.json`) | PASS |
| Formula Sheet Laws & Equations | 42 | **42** across 9 subject groups (+ Constants = 10 groups) | PASS |
| Embedded Educational Figures | 115 | **115** (`src/assets/figures/`, optimized to WebP by Astro) | PASS |
| Original PDF Pages Accounted For | 90 | **90** (`PDF_TO_SITE_CONTENT_MAP.csv`) | PASS |
| Site-Wide Search Index Entries | Full site | **235** documents (`dist/search-index.json`) | PASS |

---

## 3. Missing, Uncertain, or Constrained Source Material

All limitations documented in the 90-page PDF and `PHY211_Content_Audit.md` are preserved transparently on `/academic-audit/`, `/assignments/`, `/exam-practice/`, and `/last-minute/`:

1. **Missing Asset `115.jpg`:**
   - `assets/` holds **158** `.jpg` files (`1.jpg`–`159.jpg`, with `115.jpg` absent).
   - No original lecture slide PDFs exist in the workspace, so `115.jpg` remains unrecoverable.
   - Because Lecture 9 already includes `114.jpg` (capacitor AC circuit), `116.jpg` (waveforms), and `117.jpg` (phasor diagram), there is no educational gap. No synthetic figure was fabricated, and the website explicitly distinguishes **115 embedded educational figures** from **158 files in `assets/`**.
2. **Lecture 6 Example 1 — Drift Velocity Consistency:**
   - Printed inputs: $I = 10\,\text{A}$, $n = 8.48 \times 10^{28}\,\text{m}^{-3}$, $|q| = 1.6 \times 10^{-19}\,\text{C}$, $A = 3.31 \times 10^{-6}\,\text{m}^2$.
   - Mathematically consistent result displayed in Lecture 6 Example 1 and `/academic-audit/`: $v_d = 2.23 \times 10^{-4}\,\text{m/s}$.
   - Preserved explicit note that the older manuscript value was $2.46 \times 10^{-4}\,\text{m/s}$ and that the original Lecture 6 slide was unavailable to verify the source of the older result.
3. **Combined `Assignments 5–9` Group:**
   - Questions `Q1–Q40` remain grouped under `Assignments 5–9` without inventing individual assignment numbers.
4. **Duplicate Question Pair (`Assignment 1 Q8` & `Assignment 3 Q13`):**
   - Both indexed entries are preserved in the 114-entry Question Bank and cross-linked to one another with an explicit source note.
5. **Lecture 7 Homework Classification:**
   - `HW1` and `HW2` are explicitly labeled `Lecture Homework — واجب محاضرة محلول`, not fabricated numbered assignments.
6. **Evidence Labels for Instructor Notes & Exam Guidance:**
   - Oral lecture callouts (Lectures 3, 4, 5, 6, 8) and Section 15.2 exam guidance carry `ملاحظة محاضرة — Student Lecture Note` badges and disclaimers rather than being presented as official university examination rules.
   - Section 14 Exam Priorities and the 11 practice questions carry `توصية دراسية مستنتجة — Derived Study Recommendation` labels and explicitly state that priority classification does not guarantee appearance in the final exam.

---

## 4. Image Provenance & Asset Handling

- **Source Directory (`assets/`):** Untouched, 158 `.jpg` files.
- **Website Source Assets (`src/assets/figures/`):** Copies of the exact **115 selected educational figures** matching `PHY211_Image_Manifest.csv` (`selected_for_pdf = YES`), retaining exact figure numbering (`شكل 1.1` through `شكل 10.22`) and original Arabic/KaTeX captions.
- **Build-Time Optimization:** Astro's `<Image>` pipeline optimizes the 115 figures into 275 responsive WebP variants (`360w`, `640w`, `960w`) with preserved aspect ratios, explicit width/height attributes to avoid CLS, lazy loading for non-critical figures, and click-to-zoom lightbox viewing.
- **No Full-Page Screenshots:** Zero PDF page screenshots are used as content substitutes.

---

## 5. PDF-to-Website Differences (Structural Enhancements Only)

Zero academic content was summarized, shortened, or altered in physical meaning. All differences are structural/interactive enhancements designed for web study:

1. **Formula Sheet Organization:** The PDF presents 3 broad tables plus 1 constants table across pages 3–4; the website preserves every single constant (7) and formula (42) verbatim (including all 7 P0 scientific refinements from `scientific-corrections.mjs`) while organizing them into the 10 requested subject categories with subject/lecture filters, instant search, expandable symbol/condition/convention panels, and copy-LaTeX buttons.
2. **Interactive Question Bank & Study Controls:** All 114 question-bank entries include full stems, options, status badges, expandable solutions, links to both the related lecture anchor and the exact source PDF page (`#page=N`), and optional browser-local progress tracking (`localStorage`).
3. **Navigation & Search:** Fixed PDF page numbers are replaced by semantic Astro routes (`/lectures/01-.../` etc.) while preserving original PDF page references on every lecture banner, formula card, question card, and in `PDF_TO_SITE_CONTENT_MAP.csv`.
