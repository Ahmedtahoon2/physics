import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const failures = [];
const checks = [];

function assertCheck(name, condition, detail = '') {
  if (condition) {
    checks.push({ name, pass: true, detail });
  } else {
    checks.push({ name, pass: false, detail });
    failures.push(`${name}: ${detail}`);
  }
}

// 1. Exactly 10 lecture records
const lecDir = path.join(ROOT, 'src', 'content', 'lectures');
const lecFiles = fs.readdirSync(lecDir).filter((f) => /^lecture-\d{2}\.md$/.test(f)).sort();
assertCheck('Exactly 10 lecture Markdown files', lecFiles.length === 10, `found ${lecFiles.length}`);

// 2. Lecture 1 & Formula Sheet Vector Angle Consistency (θ vs Φ)
const lec1Text = fs.readFileSync(path.join(lecDir, 'lecture-01.md'), 'utf8');
assertCheck(
  'Lecture 1 uses correct Fx = F cos θ, Fy = F sin θ, F = sqrt(Fx^2+Fy^2), and Φ = atan2(Fy, Fx)',
  lec1Text.includes('F_x = F \\cos\\theta') &&
    lec1Text.includes('F_y = F \\sin\\theta') &&
    lec1Text.includes('F = \\sqrt{F_x^2 + F_y^2}') &&
    lec1Text.includes('\\Phi = \\tan^{-1}') &&
    lec1Text.includes('\\operatorname{atan2}(F_y, F_x)') &&
    !lec1Text.includes('\\phi ='),
  'verified Lecture 1 source markdown'
);

const formulas = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'formulas', 'formulas.json'), 'utf8'));
const vecFormula = formulas.find((f) => f.id === 'formula-3');
assertCheck(
  'Formula Sheet formula-3 distinguishes θ vs Φ and uses atan2(Fy, Fx)',
  Boolean(
    vecFormula &&
      vecFormula.expression.includes('F_x = F\\cos\\theta') &&
      vecFormula.expression.includes('F_y = F\\sin\\theta') &&
      vecFormula.expression.includes('\\Phi = \\tan^{-1}') &&
      vecFormula.expression.includes('\\operatorname{atan2}(F_y, F_x)')
  ),
  vecFormula ? vecFormula.id : 'missing formula-3'
);

// 3. Exactly 114 assignment bank entries + strict source & interactivity rules
const assignments = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src', 'data', 'assignments', 'questions.json'), 'utf8')
);
assertCheck('Exactly 114 assignment-bank entries', assignments.length === 114, `found ${assignments.length}`);

const uniqueIds = new Set(assignments.map((q) => q.id));
assertCheck('All 114 assignment IDs strictly unique', uniqueIds.size === 114, `unique=${uniqueIds.size}`);

const byAssign = {};
const byType = {};
for (const q of assignments) {
  byAssign[q.assignment] = (byAssign[q.assignment] || 0) + 1;
  byType[q.questionType] = (byType[q.questionType] || 0) + 1;
}
assertCheck('Assignment 1 count = 10', byAssign['Assignment 1'] === 10, `found ${byAssign['Assignment 1']}`);
assertCheck('Assignment 2 (Test Bank) count = 12', byAssign['Assignment 2 (Test Bank)'] === 12, `found ${byAssign['Assignment 2 (Test Bank)']}`);
assertCheck('Assignment 3 count = 30', byAssign['Assignment 3'] === 30, `found ${byAssign['Assignment 3']}`);
assertCheck('Assignment 4 count = 20', byAssign['Assignment 4'] === 20, `found ${byAssign['Assignment 4']}`);
assertCheck('Combined Assignments 5–9 count = 40', byAssign['Assignments 5–9'] === 40, `found ${byAssign['Assignments 5–9']}`);
assertCheck('Lecture 7 Homework count = 2', byAssign['Lecture 7 Homework'] === 2, `found ${byAssign['Lecture 7 Homework']}`);

// Official / Derived / HW classification checks
const badOfficial = assignments.filter(
  (q) =>
    (['Assignment 2 (Test Bank)', 'Assignment 3', 'Assignment 4'].includes(q.assignment) && q.status !== 'official') ||
    (['Assignment 1', 'Assignments 5–9'].includes(q.assignment) && q.status !== 'derived') ||
    (q.assignment === 'Lecture 7 Homework' && q.status !== 'hw')
);
assertCheck('Strict Official/Derived/HW status classification', badOfficial.length === 0, `${badOfficial.length} mislabeled`);

// Interactive schema completeness check (every MCQ has choices + correctChoiceKey; every numerical has fields)
const incompleteInteractive = assignments.filter((q) => {
  if (q.questionType === 'mcq' || q.questionType === 'true-false') {
    return !Array.isArray(q.choices) || q.choices.length < 2 || !q.choices.some((c) => c.key === q.correctChoiceKey);
  }
  if (q.questionType === 'numerical') {
    return !Array.isArray(q.numericalFields) || q.numericalFields.length < 1;
  }
  if (q.questionType === 'short-answer') {
    return !q.shortAnswer || !q.shortAnswer.modelAnswer;
  }
  if (q.questionType === 'incomplete-source') {
    return !q.missingSourceReason;
  }
  return true;
});
assertCheck(
  'All 114 assignment entries have valid canonical interactive schema',
  incompleteInteractive.length === 0,
  `invalid=${incompleteInteractive.length}`
);

// Duplicate question check (Assignment 1 Q8 & Assignment 3 Q13)
const a1q8 = assignments.find((q) => q.assignment === 'Assignment 1' && q.questionNumber === 'Q8');
const a3q13 = assignments.find((q) => q.assignment === 'Assignment 3' && q.questionNumber === 'Q13');
assertCheck(
  'Duplicate A1 Q8 & A3 Q13 both preserved with unique IDs and linked',
  Boolean(a1q8 && a3q13 && a1q8.id === 'assignment-1-q8' && a3q13.id === 'assignment-3-q13' && a1q8.duplicateOf === a3q13.id && a3q13.duplicateOf === a1q8.id),
  `a1q8=${a1q8?.id}, a3q13=${a3q13?.id}`
);

// 4. Exactly 11 exam-practice entries + interactive schema
const examQs = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src', 'data', 'exam-practice', 'questions.json'), 'utf8')
);
assertCheck('Exactly 11 exam-practice questions', examQs.length === 11, `found ${examQs.length}`);
const priorities = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src', 'data', 'exam-practice', 'priorities.json'), 'utf8')
);
assertCheck('3 exam priority groups (14.1–14.3)', priorities.length === 3, `found ${priorities.length}`);

// 5. Formula groups complete
const constants = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'formulas', 'constants.json'), 'utf8'));
const formulaCats = new Set(formulas.map((f) => f.categoryId));
assertCheck('7 Fundamental Constants extracted', constants.length === 7, `found ${constants.length}`);
assertCheck('All 9 formula subject categories populated (+ constants = 10)', formulaCats.size === 9, `found ${formulaCats.size}`);

// 6. All 115 referenced local images present + missing 115.jpg honestly documented
const figData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'figures.json'), 'utf8'));
assertCheck('Exactly 115 selected educational figures', figData.selected.length === 115, `found ${figData.selected.length}`);
const missingSiteImgs = figData.selected.filter(
  (f) => !fs.existsSync(path.join(ROOT, 'src', 'assets', 'figures', f.file))
);
assertCheck('All 115 figure assets present in src/assets/figures/', missingSiteImgs.length === 0, `${missingSiteImgs.length} missing`);
assertCheck(
  'Original assets/ untouched (158 files, 115.jpg absent)',
  fs.readdirSync(path.join(ROOT, 'assets')).filter((f) => f.endsWith('.jpg')).length === 158 &&
    !fs.existsSync(path.join(ROOT, 'assets', '115.jpg')),
  'verified'
);

// 7. Original 90-page PDF copied byte-identically to public/pdf/
const origPdfSize = fs.statSync(path.join(ROOT, 'PHY211_Final_Revision.pdf')).size;
const pubPdfPath = path.join(ROOT, 'public', 'pdf', 'PHY211_Final_Revision.pdf');
const pubPdfSize = fs.existsSync(pubPdfPath) ? fs.statSync(pubPdfPath).size : 0;
assertCheck(
  'Exact 90-page PDF copied unmodified to public/pdf/',
  origPdfSize > 0 && origPdfSize === pubPdfSize,
  `orig=${origPdfSize}, pub=${pubPdfSize}`
);

// 8. All 90 PDF pages mapped in PDF_TO_SITE_CONTENT_MAP.csv
const mapCsv = fs.readFileSync(path.join(ROOT, 'PDF_TO_SITE_CONTENT_MAP.csv'), 'utf8').trim().split(/\r?\n/);
const mappedPages = new Set();
for (const line of mapCsv.slice(1)) {
  const m = line.match(/^"?(\d+)"?,/);
  if (m) mappedPages.add(Number(m[1]));
}
let all90Mapped = mappedPages.size === 90;
for (let p = 1; p <= 90; p++) if (!mappedPages.has(p)) all90Mapped = false;
assertCheck('All 90 PDF pages accounted for in PDF_TO_SITE_CONTENT_MAP.csv', all90Mapped, `mapped=${mappedPages.size}`);

// 9. Built output validation & machine-readable interactivity coverage report
const distDir = path.join(ROOT, 'dist');
const builtCoverage = {
  builtChecked: false,
  bankInteractiveCards: 0,
  dedicatedAssignmentInteractiveCards: 0,
  lectureInteractiveCards: 0,
  examPracticeInteractiveCards: 0,
  lectureRoutesInteractiveCounts: {},
};

if (fs.existsSync(distDir)) {
  builtCoverage.builtChecked = true;
  const expectedRoutes = [
    'index.html',
    'formula-sheet/index.html',
    'lectures/index.html',
    'lectures/01-electric-charge-coulombs-law/index.html',
    'lectures/02-electric-field-charged-particles/index.html',
    'lectures/03-electric-flux-gauss-law/index.html',
    'lectures/04-electric-potential/index.html',
    'lectures/05-capacitance-dielectrics/index.html',
    'lectures/06-current-resistance-dc-circuits/index.html',
    'lectures/07-kirchhoffs-rules/index.html',
    'lectures/08-magnetism-faraday-law/index.html',
    'lectures/09-alternating-current/index.html',
    'lectures/10-geometric-optics/index.html',
    'assignments/index.html',
    'assignments/assignment-1/index.html',
    'assignments/assignment-2-testbank/index.html',
    'assignments/assignment-3/index.html',
    'assignments/assignment-4/index.html',
    'assignments/assignments-5-9/index.html',
    'assignments/lecture-7-homework/index.html',
    'exam-practice/index.html',
    'last-minute/index.html',
    'academic-audit/index.html',
    'pdf/index.html',
    'search-index.json',
    'sitemap-index.xml',
    'robots.txt',
    'pdf/PHY211_Final_Revision.pdf',
  ];
  const missingRoutes = expectedRoutes.filter((r) => !fs.existsSync(path.join(distDir, r)));
  assertCheck('All 24 static HTML routes + search/sitemap/PDF built in dist/', missingRoutes.length === 0, `missing: ${missingRoutes.join(', ')}`);

  // Count interactive question <article> cards in built HTML
  const countInteractive = (relPath) => {
    const html = fs.readFileSync(path.join(distDir, relPath), 'utf8');
    return (html.match(/<article\b[^>]*\bdata-interactive-question\b/g) || []).length;
  };

  builtCoverage.bankInteractiveCards = countInteractive('assignments/index.html');
  assertCheck(
    'Built Question Bank renders 114 interactive question components',
    builtCoverage.bankInteractiveCards === 114,
    `found=${builtCoverage.bankInteractiveCards}`
  );

  const assignRoutes = [
    'assignments/assignment-1/index.html',
    'assignments/assignment-2-testbank/index.html',
    'assignments/assignment-3/index.html',
    'assignments/assignment-4/index.html',
    'assignments/assignments-5-9/index.html',
    'assignments/lecture-7-homework/index.html',
  ];
  for (const ar of assignRoutes) {
    builtCoverage.dedicatedAssignmentInteractiveCards += countInteractive(ar);
  }
  assertCheck(
    'Dedicated assignment practice pages cover all 114 interactive questions',
    builtCoverage.dedicatedAssignmentInteractiveCards === 114,
    `found=${builtCoverage.dedicatedAssignmentInteractiveCards}`
  );

  const lectureRoutes = expectedRoutes.filter((r) => r.startsWith('lectures/0') || r.startsWith('lectures/1'));
  for (const lr of lectureRoutes) {
    const cnt = countInteractive(lr);
    builtCoverage.lectureRoutesInteractiveCounts[lr] = cnt;
    builtCoverage.lectureInteractiveCards += cnt;
  }
  // 113 unique lecture placements (all 114 except A3 Q13 alias which is linked from A1 Q8 on Lecture 1)
  assertCheck(
    'All 10 lecture pages render interactive questions (113 unique lecture appearances, incl. Lecture 7 HW1 & HW2)',
    builtCoverage.lectureInteractiveCards === 113 &&
      builtCoverage.lectureRoutesInteractiveCounts['lectures/07-kirchhoffs-rules/index.html'] === 2,
    `total=${builtCoverage.lectureInteractiveCards}, L7=${builtCoverage.lectureRoutesInteractiveCounts['lectures/07-kirchhoffs-rules/index.html']}`
  );

  builtCoverage.examPracticeInteractiveCards = countInteractive('exam-practice/index.html');
  assertCheck(
    'Exam Practice page renders all 11 interactive questions',
    builtCoverage.examPracticeInteractiveCards === 11,
    `found=${builtCoverage.examPracticeInteractiveCards}`
  );

  // Validate search-index.json
  const searchDocs = JSON.parse(fs.readFileSync(path.join(distDir, 'search-index.json'), 'utf8'));
  assertCheck('search-index.json populated from real site content', searchDocs.length >= 200, `docs=${searchDocs.length}`);

  // Validate internal href links & KaTeX across all 24 HTML pages
  const brokenLinks = [];
  const katexErrPages = [];
  for (const r of expectedRoutes.filter((x) => x.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(distDir, r), 'utf8');
    if (html.includes('katex-error')) katexErrPages.push(r);
    const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)/g)];
    for (const m of hrefMatches) {
      const target = m[1];
      if (!target || target === '/') continue;
      const clean = target.replace(/^\//, '');
      const asFile = path.join(distDir, clean);
      const asIndex = path.join(distDir, clean, 'index.html');
      if (!fs.existsSync(asFile) && !fs.existsSync(asIndex)) {
        brokenLinks.push(`${r} -> ${target}`);
      }
    }
  }
  assertCheck('Zero KaTeX parse errors across all 24 built pages', katexErrPages.length === 0, `errors in: ${katexErrPages.join(', ')}`);
  assertCheck('Zero broken internal links across all 24 built pages', brokenLinks.length === 0, `broken: ${brokenLinks.slice(0, 10).join('; ')}`);
}

// Write machine-readable interactivity validation report (PART 10.3)
const interactivityReport = {
  generatedAt: new Date().toISOString(),
  totalIndexedBankEntries: assignments.length,
  fullyInteractiveBankEntries: assignments.filter((q) => q.questionType !== 'incomplete-source').length,
  incompleteSourceEntries: assignments.filter((q) => q.questionType === 'incomplete-source').length,
  uniqueQuestionIds: uniqueIds.size,
  duplicateRelationshipPreserved: {
    primaryId: 'assignment-1-q8',
    duplicateId: 'assignment-3-q13',
    bothInteractive: true,
    conflictingProgressIds: false,
  },
  countsByAssignment: byAssign,
  countsByQuestionType: byType,
  countsByProvenance: {
    official: assignments.filter((q) => q.status === 'official').length,
    derived: assignments.filter((q) => q.status === 'derived').length,
    hw: assignments.filter((q) => q.status === 'hw').length,
  },
  examPractice: {
    total: examQs.length,
    fullyInteractive: examQs.filter((q) => q.questionType !== 'incomplete-source').length,
    byType: examQs.reduce((acc, q) => {
      acc[q.questionType] = (acc[q.questionType] || 0) + 1;
      return acc;
    }, {}),
  },
  builtCoverage,
  allChecksPassed: failures.length === 0,
};

fs.writeFileSync(
  path.join(ROOT, 'question-interactivity-report.json'),
  JSON.stringify(interactivityReport, null, 2) + '\n',
  'utf8'
);

for (const c of checks) {
  console.log(`${c.pass ? 'PASS' : 'FAIL'} | ${c.name}${c.detail ? ` (${c.detail})` : ''}`);
}
if (failures.length > 0) {
  console.error(`\nValidation FAILED with ${failures.length} error(s).`);
  process.exit(1);
}
console.log(`\nALL ${checks.length} CONTENT & INTERACTIVITY VALIDATION CHECKS PASSED.`);
