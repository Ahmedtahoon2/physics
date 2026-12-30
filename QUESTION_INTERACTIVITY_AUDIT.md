# PHY211 Question Interactivity & Coverage Audit (`QUESTION_INTERACTIVITY_AUDIT.md`)

> Machine-readable counterpart: [`question-interactivity-report.json`](file:///d:/dev%20folder/physics/question-interactivity-report.json) (generated automatically on every `npm run validate` run).

## 1. Executive Summary

| Metric | Count | Status |
| :--- | :---: | :---: |
| **Total Indexed Assignment-Bank Entries** | **114** | 100% preserved from authoritative 90-page PDF & site data |
| **Fully Interactive Assignment-Bank Entries** | **114 / 114 (100%)** | Zero static-only assignment entries remain |
| **Incomplete-Source Entries** | **0** | Schema & UI (`incomplete-source` state) supported and tested if future incomplete records are added |
| **Unique Stable Question IDs** | **114** | Zero ID collisions (`assignment-1-q8` and `assignment-3-q13` preserved as distinct linked IDs) |
| **Exam-Practice Interactive Questions** | **11 / 11 (100%)** | Integrated into the same shared quiz & question engine |
| **Dedicated Interactive Assignment Practice Pages** | **6** | `/assignments/assignment-1/` through `/assignments/lecture-7-homework/` |

---

## 2. Assignment Coverage Breakdown (All 114 Canonical Entries)

| Source Assignment | Canonical ID Pattern | Total | Interactive | Question Types | Answer Provenance | Dedicated Practice Route |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- |
| **Assignment 1** | `assignment-1-q1` … `assignment-1-q10` | 10 | 10 | 10 MCQ | `Derived Answer` (`derived`) | `/assignments/assignment-1/` |
| **Assignment 2 (Test Bank)** | `assignment-2-testbank-q1` … `q12` | 12 | 12 | 12 MCQ | `Official Key` (`official`) | `/assignments/assignment-2-testbank/` |
| **Assignment 3** | `assignment-3-q1` … `assignment-3-q30` | 30 | 30 | 30 MCQ | `Official Key` (`official`) | `/assignments/assignment-3/` |
| **Assignment 4** | `assignment-4-q1` … `assignment-4-q20` | 20 | 20 | 19 MCQ + 1 Numerical (`Q20`) | `Official Key` (`official`) | `/assignments/assignment-4/` |
| **Assignments 5–9 (Combined)** | `assignment-5-9-q1` … `assignment-5-9-q40` | 40 | 40 | 40 MCQ | `Derived Answer` (`derived`) | `/assignments/assignments-5-9/` |
| **Lecture 7 Homework** | `lecture-7-hw1`, `lecture-7-hw2` | 2 | 2 | 2 Multi-Part Numerical (with original circuit figures) | `Lecture Homework` (`hw`) | `/assignments/lecture-7-homework/` |
| **Total Assignment Bank** | — | **114** | **114** | **111 MCQ + 3 Numerical** | **62 Official / 50 Derived / 2 HW** | **6 dedicated routes + `/assignments/`** |

### Exam Practice Integration (11 Representative Questions)
| Route | Canonical ID Pattern | Total | Interactive | Question Types | Priority Breakdown |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `/exam-practice/` | `exam-practice-1` … `exam-practice-11` | **11** | **11** | 9 MCQ + 1 Multi-Part Numerical (`Practice 7`) + 1 Short-Answer Self-Assessment (`Practice 5`) | 8 High Priority / 2 Medium Priority / 1 Additional Practice |

---

## 3. Site-Wide Placement Verification (Built `dist/` HTML)

Verified automatically by `scripts/validate-content.mjs` against the compiled static production HTML:

- **Consolidated Question Bank (`/assignments/`):** `114` interactive `<article data-interactive-question>` components + 114-row live-synced Quick Index table + 6 per-assignment progress cards + 7-control filter toolbar (including Answered / Unanswered / Correct / Incorrect filters).
- **Dedicated Assignment Practice Pages (`/assignments/[slug]/`):** `114` interactive questions across 6 routes (`10 + 12 + 30 + 20 + 40 + 2`), each equipped with **Study Mode**, **Exam Mode**, **Review Mode**, Question Number Grid (`✓` / `✗` / `●` / `○`), Previous/Next navigation, Final Score Summary, and **Retry Incorrect Questions**.
- **Individual Lecture Pages (`/lectures/01-.../` through `/lectures/10-.../`):** `113` interactive question placements (Lecture 1: 11, Lecture 2: 19, Lecture 3: 14, Lecture 4: 18, Lecture 5: 9, Lecture 6: 10, **Lecture 7: 2 interactive homework cards HW1 & HW2 with original circuit diagrams**, Lecture 8: 14, Lecture 9: 10, Lecture 10: 6). The single duplicate alias `assignment-3-q13` is linked directly from `assignment-1-q8` on Lecture 1 and appears as its own full interactive card in `/assignments/` and `/assignments/assignment-3/`.
- **Exam Practice (`/exam-practice/`):** `11` interactive questions powered by the shared `AssignmentQuiz` and `InteractiveQuestion` components.
- **No Static Assignment Duplicates:** Lecture 7 HW1 & HW2 were migrated out of static `ExampleCard`s into the shared `InteractiveQuestion` system; all lecture-end assignment lists now default to hidden solutions before first attempt (Study Mode) while allowing revision reveal on demand.

---

## 4. Supported Interaction Types & Source Fidelity

| Interaction Type | Component | Validation Logic | Used In |
| :--- | :--- | :--- | :--- |
| **Single-Choice MCQ** (`mcq`) | `MultipleChoiceQuestion.astro` | Exact choice key match; highlights correct & incorrect choices; never reveals answer before attempt by default | 111 Assignment Bank + 9 Exam Practice |
| **Numerical** (`numerical`) | `NumericalQuestion.astro` | Parses decimal, negative, unicode minus, scientific notation (`4e1`, `2.5×10^-4`), and optional unit suffixes; validates against configurable relative & absolute tolerances; displays rounding/precision notes **after** submission | `assignment-4-q20`, `lecture-7-hw1`, `lecture-7-hw2`, `exam-practice-7` |
| **Short-Answer** (`short-answer`) | `ShortAnswerQuestion.astro` | Reasoning/derivation questions NEVER use brittle string-match auto-grading; reveals model answer and invites explicit **Understood (`✓ فهمت الإجابة`)** or **Needs Review (`↻ يحتاج مراجعة`)** self-assessment | `exam-practice-5` (+ ready for any future short-answer questions) |
| **True / False** (`true-false`) | `TrueFalseQuestion.astro` | Two-option radio group with explanation & retry | Supported & unit-tested in engine |
| **Multi-Select** (`multi-select`) | `MultipleChoiceQuestion.astro` (`multiSelect=true`) | Checkbox set equality check (order-independent) | Supported & unit-tested in engine |
| **Incomplete Source** (`incomplete-source`) | `InteractiveQuestion.astro` | Displays non-gradeable warning notice explaining what source data is missing | Supported & unit-tested (0 entries currently incomplete) |

---

## 5. Source Integrity & Remaining Limitations

1. **Combined `Assignments 5–9` identity preserved:** Q1–Q40 remain grouped as `Assignments 5–9` because the source PDF/manuscript does not assign verified individual assignment numbers (5, 6, 7, 8, or 9).
2. **Duplicate relationship preserved (`assignment-1-q8` ↔ `assignment-3-q13`):** Both entries remain interactive in the 114-entry bank with unique IDs (`assignment-1-q8` as `Derived Answer`, `assignment-3-q13` as `Official Key`) and explicit cross-links so neither is deleted and progress never collides.
3. **Answer provenance transparency:** Official keys (`Assignment 2 Test Bank`, `Assignment 3`, `Assignment 4` = 62 entries), derived solutions (`Assignment 1`, `Assignments 5–9` = 50 entries), and Lecture Homework (`Lecture 7 HW1–HW2` = 2 entries) retain explicit bilingual badges everywhere.
4. **Browser-local persistence only:** Progress is stored locally in `localStorage` under `phy211-question-progress-v2` (with safe fallback for unavailable or corrupted storage and an accessible confirmation modal for resetting). No backend, login, or cross-device sync is claimed or required.
5. **Exam priority disclaimer:** Exam Practice priority labels (`High Priority`, `Medium Priority`, `Additional Practice`) are derived study recommendations and do not guarantee exact exam appearance.
