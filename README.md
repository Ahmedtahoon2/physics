# PHY211 Learning Portal — بوابة الفيزياء 2 التعليمية

A fast, static, RTL-first **Astro** educational website transforming the complete 90-page Physics II (`PHY211`) Final Revision PDF (`PHY211_Final_Revision.pdf`) into a structured, searchable, fully interactive learning and self-assessment portal.

## Key Features

- **Complete 10-Lecture Curriculum:** All 10 lectures (`/lectures/01-.../` through `/lectures/10-.../`) with Arabic explanations, isolated English scientific terminology, build-time KaTeX equations, 115 Astro-optimized original figures with lightbox zoom, solved examples, instructor lecture notes, interactive lecture-end questions, and summaries.
- **Corrected Lecture 1 Vector Components & Quadrant System:** Explicit mathematical and visual distinction between individual-force angle $\theta$ ($F_x = F\cos\theta$, $F_y = F\sin\theta$) and resultant direction angle $\Phi$ ($F = \sqrt{F_x^2 + F_y^2}$, $\Phi = \tan^{-1}(F_y/F_x) \equiv \operatorname{atan2}(F_y, F_x)$), complete with BiDi-isolated SVG diagrams, a 4-quadrant correction table, and an interactive Vector & Quadrant Explorer.
- **Fully Interactive Assignment System (114 / 114 Entries):**
  - Consolidated Interactive Question Bank (`/assignments/`) with 7-facet filtering (search, assignment, lecture, provenance status, question type, progress status, sort), live-synced 114-row Quick Index table, and per-assignment progress cards.
  - **6 Dedicated Interactive Assignment Practice Pages** (`/assignments/assignment-1/`, `/assignments/assignment-2-testbank/`, `/assignments/assignment-3/`, `/assignments/assignment-4/`, `/assignments/assignments-5-9/`, `/assignments/lecture-7-homework/`) supporting **Study Mode**, **Exam Mode** (hidden answers, final score summary, **Retry Incorrect Questions**), and **Review Mode**.
  - Supports **Single-Choice MCQ**, **Numerical** (decimal, scientific notation, physical units, configurable tolerances), **Short-Answer** (self-assessment without brittle text auto-grading), **True/False**, **Multi-Select**, and **Incomplete-Source** records.
  - Strict source provenance badges (`Official Key`, `Derived Answer`, `Lecture Homework`) and preserved `Assignment 1 Q8 ↔ Assignment 3 Q13` duplicate link with unique non-conflicting IDs.
- **Interactive Exam Practice (`/exam-practice/`):** Complete Section 14 priority topics (`14.1–14.3`) and all **11** representative exam-style practice questions powered by the same interactive quiz engine with Study/Exam/Review modes and priority/lecture filters.
- **Searchable Formula Sheet (`/formula-sheet/`):** All 7 fundamental constants and 42 formulas across 10 subject categories with subject/lecture filters, Arabic + English search, sign/direction conventions, interactive question links, and one-click LaTeX copy.
- **Browser-Local Progress Persistence:** Cross-page synchronized progress stored safely in `localStorage` (`phy211-question-progress-v2`) with an accessible confirmation modal for scoped or full reset (no backend or login required).
- **Site-Wide Arabic + English Search (`Ctrl+K`), Dark Mode, A4 Print CSS & Original 90-Page PDF Reference (`/pdf/`).**

---

## Commands

Run from the workspace root (`d:\dev folder\physics`):

| Command | Purpose |
| :--- | :--- |
| `npm install` | Install Astro and site dependencies |
| `npm run dev` | Start the local Astro development server (`http://localhost:4321`) |
| `npm test` | Run automated Node.js unit tests for vector math (`θ` vs `Φ`, 4 quadrants, axes), question validation, numerical tolerances, and progress persistence (`tests/physics-portal.test.ts`) |
| `npm run check` | Run Astro + TypeScript strict type checking (`astro check`) |
| `npm run build` | Build the static production site into `dist/` (set `ASTRO_TELEMETRY_DISABLED=1` in offline environments) |
| `npm run validate` | Run all 31 content, vector-formula, interactivity coverage, link, and KaTeX checks and generate `question-interactivity-report.json` |
| `npm run qa` | Run Playwright headless Chromium functional tests across all 24 desktop & 7 mobile routes plus screenshot capture |
| `npm run preview` | Preview the built static site locally from `dist/` |

---

## Project Structure

```text
d:\dev folder\physics\
├── src/
│   ├── assets/figures/            # 115 selected educational figures (optimized at build time)
│   ├── components/
│   │   ├── diagrams/              # FigureCard.astro, FigureLightbox.astro
│   │   ├── lecture/               # ExampleCard.astro, VectorResolutionPanel.astro
│   │   ├── navigation/            # SidebarNav.astro, Breadcrumbs.astro
│   │   ├── questions/             # InteractiveQuestion, MultipleChoiceQuestion, NumericalQuestion,
│   │   │                          # TrueFalseQuestion, ShortAnswerQuestion, QuestionFeedback,
│   │   │                          # QuestionSolution, QuestionProgress, AssignmentQuiz, QuestionFilters
│   │   └── search/                # SearchModal.astro
│   ├── content/
│   │   └── lectures/              # lecture-01.md .. lecture-10.md (Astro Content Collection)
│   ├── data/
│   │   ├── assignments/           # types.ts, questions.json (114 canonical entries),
│   │   │                          # assignment-1.ts .. lecture-7-homework.ts, index.ts
│   │   ├── exam-practice/         # priorities.json, questions.json (11 canonical entries)
│   │   ├── formulas/              # constants.json (7), formulas.json (42)
│   │   └── ...                    # academic-audit.json, figures.json, last-minute.json, course.ts
│   ├── lib/
│   │   ├── vector-math.ts         # Fx/Fy resolution & atan2 quadrant engine
│   │   ├── question-validation.ts # Validation for MCQ, numerical, T/F, multi-select, short-answer
│   │   ├── question-progress.ts   # Safe localStorage persistence & stats calculator
│   │   ├── question-engine.ts     # Lightweight vanilla TS hydrator for cards, quizzes, & reset modal
│   │   ├── lecture-parser.ts      # Parses lecture Markdown & links canonical interactive questions
│   │   └── math-markdown.ts       # Build-time KaTeX + Markdown + BiDi isolation renderer
│   ├── pages/                     # 24 static HTML routes (incl. /assignments/[slug]/) + search-index.json
│   └── styles/                    # tokens.css, typography.css, global.css, questions.css, print.css
├── tests/
│   └── physics-portal.test.ts     # Unit tests (Node built-in test runner)
├── scripts/
│   ├── extract-course-data.mjs    # Original source extractor
│   ├── upgrade-question-data.mjs  # Canonical interactive schema upgrader
│   ├── validate-content.mjs       # 31-check validator + question-interactivity-report.json generator
│   └── qa-site.mjs                # Playwright E2E + visual QA suite
├── VECTOR_FORMULA_AUDIT.md        # Vector equations, θ vs Φ distinction, & quadrant test audit
├── QUESTION_INTERACTIVITY_AUDIT.md# 114-entry interactivity coverage & provenance audit
├── question-interactivity-report.json # Machine-readable interactivity coverage report
├── SITE_QA.md                     # Build, test, Playwright, and Visual QA report
└── PHY211_Final_Revision.pdf      # Original unmodified 90-page source PDF
```

---

## Developer Guide: Managing Interactive Questions & Assignments

### 1. How to Add a New Question
1. Add a canonical `CanonicalQuestionRecord` object to `src/data/assignments/questions.json` (or `src/data/exam-practice/questions.json` for exam practice).
2. Assign a **unique stable `id`** following the convention:
   - `assignment-1-q11`, `assignment-2-testbank-q13`, `assignment-3-q31`, `assignment-5-9-q41`, `lecture-7-hw3`, etc.
3. Set `assignmentSlug`, `assignment`, `lecture`, `lectureSlug`, `status` (`official`, `derived`, or `hw`), `statusLabelAr`, `statusLabelEn`, `questionText` (inline KaTeX `$...$`), `answer`, and `explanation`.
4. Run `npm test`, `npm run check`, `npm run build`, and `npm run validate` to confirm schema integrity and zero KaTeX errors.

### 2. How to Configure MCQ, True/False, Multi-Select, and Short-Answer Questions
- **Single-Choice MCQ (`questionType: "mcq"`):**
  ```json
  {
    "questionType": "mcq",
    "choices": [
      { "key": "A", "label": "a", "text": "$F$" },
      { "key": "B", "label": "b", "text": "$2F$" },
      { "key": "C", "label": "c", "text": "$4F$" }
    ],
    "correctChoiceKey": "C"
  }
  ```
- **Multi-Select (`questionType: "multi-select"`):** Provide `choices` and `"correctChoiceKeys": ["A", "C"]`.
- **True / False (`questionType: "true-false"`):** Provide `"correctChoiceKey": "TRUE"` or `"FALSE"` (and optional localized `choices`).
- **Short-Answer (`questionType: "short-answer"`):**
  ```json
  {
    "questionType": "short-answer",
    "choices": [],
    "shortAnswer": {
      "placeholder": "Write your derivation and final answer...",
      "requiresSelfAssessment": true,
      "modelAnswer": "$0.33\\,\\text{A}$ (counter-clockwise)"
    }
  }
  ```
  Keep `"requiresSelfAssessment": true` for derivation/reasoning problems so the engine never claims false automatic correctness. Only set `"requiresSelfAssessment": false` with `"acceptedTerms": [...]` for exact single-term answers.

### 3. How to Configure Numerical Questions & Tolerances
Set `questionType: "numerical"` and define one or more entries in `numericalFields`:
```json
{
  "questionType": "numerical",
  "choices": [],
  "numericalFields": [
    {
      "id": "voltage",
      "label": "الجهد المطلوب ($\\Delta V$)",
      "unit": "V",
      "expected": 40,
      "relativeTolerance": 0.02,
      "absoluteTolerance": 0.5,
      "precisionNote": "القيمة الدقيقة $40\\,\\text{V}$ (بمعنويين، هامش $\\pm 2\\%$)."
    }
  ]
}
```
- The validator (`src/lib/question-validation.ts`) computes `tolerance = Math.max(absoluteTolerance ?? 0, Math.abs(expected) * (relativeTolerance ?? 0.02))`.
- Students may type decimals (`40`, `0.714`), negative numbers (`-37`, `−37`), scientific notation (`4e1`, `4.0E+1`, `2.5 × 10^-4`), or include the unit (`40 V`).
- `precisionNote` is shown **only inside the solution panel** after submission or explicit solution reveal so it never spoils the question beforehand.

### 4. How Local Progress Is Stored
- Progress is stored exclusively in browser `localStorage` under key `phy211-question-progress-v2` (managed by `src/lib/question-progress.ts`).
- Schema:
  ```json
  {
    "version": 2,
    "lectures": [1, 2],
    "questions": {
      "assignment-1-q1": {
        "questionId": "assignment-1-q1",
        "answered": true,
        "selectedAnswer": "C",
        "status": "correct",
        "attempts": 1,
        "lastAttemptAt": "2026-12-30T13:30:00.000Z",
        "solutionRevealed": true
      }
    }
  }
  ```
- Because Lecture pages, the Question Bank, and dedicated Assignment Practice pages all reference the same canonical `questionId`, progress stays automatically synchronized across every view and tab via `phy211:progress-updated` and `storage` events.
- Corrupted JSON or unavailable `localStorage` (e.g., private browsing restrictions) degrades safely to an in-memory empty state without runtime errors.
- Users can reset either a single section or all local progress via the accessible confirmation dialog (`#phy211-reset-progress-dialog`).

### 5. How to Add a New Assignment
1. Add the new questions to `src/data/assignments/questions.json` with a shared `assignmentSlug` (e.g., `"assignment-10"`).
2. Create a slice module `src/data/assignments/assignment-10.ts` filtering by that `assignmentSlug`.
3. Register the slice and add its `AssignmentSetMeta` entry in `src/data/assignments/index.ts`.
4. Astro's `src/pages/assignments/[slug].astro` automatically generates `/assignments/assignment-10/` with Study, Exam, and Review modes, and `/assignments/` + `/search-index.json` pick it up automatically at build time.
5. Update expected counts in `scripts/validate-content.mjs` and run `npm test && npm run check && npm run build && npm run validate`.
