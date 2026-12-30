/**
 * Upgrades src/data/assignments/questions.json (114 entries) and
 * src/data/exam-practice/questions.json (11 entries) into canonical interactive
 * QuestionRecord structures with structured choices, verified correct keys,
 * numerical tolerances, and stable IDs — preserving 100% of original wording,
 * options, provenance, and source notes without fabricating any missing content.
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const ASSIGNMENTS_PATH = path.join(ROOT, 'src', 'data', 'assignments', 'questions.json');
const EXAM_PRACTICE_PATH = path.join(ROOT, 'src', 'data', 'exam-practice', 'questions.json');

function toAssignmentSlug(assignment) {
  if (assignment === 'Assignment 1') return 'assignment-1';
  if (assignment === 'Assignment 2 (Test Bank)') return 'assignment-2-testbank';
  if (assignment === 'Assignment 3') return 'assignment-3';
  if (assignment === 'Assignment 4') return 'assignment-4';
  if (assignment === 'Assignments 5–9') return 'assignments-5-9';
  if (assignment === 'Lecture 7 Homework') return 'lecture-7-homework';
  throw new Error(`Unknown assignment: ${assignment}`);
}

function toStableId(q) {
  const slug = toAssignmentSlug(q.assignment);
  const numPart = q.questionNumber.toLowerCase(); // q1, q13, hw1
  if (slug === 'lecture-7-homework') {
    return `lecture-7-${numPart}`;
  }
  if (slug === 'assignments-5-9') {
    return `assignment-5-9-${numPart}`;
  }
  return `${slug}-${numPart}`;
}

/**
 * Split a string by top-level commas (not inside $...$ math or parentheses).
 */
function splitTopLevelCommas(str) {
  const parts = [];
  let cur = '';
  let inMath = false;
  let parenDepth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '$' && str[i - 1] !== '\\') {
      inMath = !inMath;
      cur += ch;
    } else if (!inMath && ch === '(') {
      parenDepth++;
      cur += ch;
    } else if (!inMath && ch === ')' && parenDepth > 0) {
      parenDepth--;
      cur += ch;
    } else if (!inMath && parenDepth === 0 && ch === ',') {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

/**
 * Split inline labeled options like:
 *   "a. $F$  b. $2F$  c. $4F$  d. $F/4$"
 *   "A) $1.2$  B) $3.4$  c) $-120$  D) ..."
 *   "(A. $64\,\text{A}$, B. $16\,\text{A}$, ...)"
 *   "(1. $120\,\text{s}$, 2. $60\,\text{s}$, ...)"
 *   "a. $16F$  •  b. $64F$  •  c. $48F$  •  d. $F/16$"
 */
function parseOptionsToChoices(optionsArr, assignmentName) {
  if (!optionsArr || optionsArr.length === 0) return [];

  // Case 1: Already one choice per array element (e.g., A1 Q1, A1 Q2, A3 Q9, A3 Q12)
  if (optionsArr.length >= 2) {
    return optionsArr.map((line) => {
      const m = line.trim().match(/^([a-fA-F1-6])[\.\)]\s*(.+)$/);
      if (!m) throw new Error(`Could not parse multi-line option: ${line}`);
      const rawLabel = m[1];
      return {
        key: rawLabel.toUpperCase(),
        label: rawLabel,
        text: m[2].trim(),
      };
    });
  }

  let raw = optionsArr[0].trim();

  // Case 2: Bullet-separated exam practice options: "A) ...  •  B) ..."
  if (raw.includes('•')) {
    const segs = raw.split(/\s*•\s*/).filter(Boolean);
    return segs.map((seg) => {
      const m = seg.trim().match(/^([a-fA-F1-6])[\.\)]\s*(.+)$/);
      if (!m) throw new Error(`Could not parse bullet option: ${seg}`);
      return {
        key: m[1].toUpperCase(),
        label: m[1],
        text: m[2].trim(),
      };
    });
  }

  // Case 3: Parenthesized options "(...)" — either labeled "(A. ..., B. ...)" / "(1. ..., 2. ...)" or unlabeled "(val1, val2, ...)"
  if (raw.startsWith('(') && raw.endsWith(')')) {
    const inner = raw.slice(1, -1).trim();
    const commaParts = splitTopLevelCommas(inner);

    // Check if labeled like "A. ..." or "1. ..."
    const labeledMatch = commaParts.every((p) => /^([A-Fa-f1-6])[\.\)]\s+/.test(p));
    if (labeledMatch && commaParts.length >= 2) {
      return commaParts.map((p) => {
        const m = p.match(/^([A-Fa-f1-6])[\.\)]\s+(.+)$/);
        return {
          key: m[1].toUpperCase(),
          label: m[1],
          text: m[2].trim(),
        };
      });
    }

    // Special case: Assignments 5-9 Q27 has commas INSIDE choices like "(1. $85\,\text{V}, 9.5\,\text{Hz}$, 2. ...)"
    // Re-parse using regex lookahead on label tokens "(^|,\s+)([A-F1-6])\.\s+"
    const labeledRe = /(?:^|,\s*)(?=[A-F1-6]\.\s)/g;
    if (/^[A-F1-6]\.\s/.test(inner)) {
      const positions = [];
      const tokenRe = /(?:^|,\s+)([A-F1-6])\.\s+/g;
      let m;
      while ((m = tokenRe.exec(inner)) !== null) {
        // Ensure we are not inside $...$
        const prefix = inner.slice(0, m.index);
        const dollarCount = (prefix.match(/(?<!\\)\$/g) || []).length;
        if (dollarCount % 2 === 0) {
          positions.push({
            start: m.index,
            contentStart: m.index + m[0].length,
            label: m[1],
          });
        }
      }
      if (positions.length >= 2) {
        return positions.map((pos, idx) => {
          const end = idx + 1 < positions.length ? positions[idx + 1].start : inner.length;
          return {
            key: pos.label.toUpperCase(),
            label: pos.label,
            text: inner.slice(pos.contentStart, end).replace(/,\s*$/, '').trim(),
          };
        });
      }
    }

    // Otherwise unlabeled Assignment 4 tuple: "($2$, $4$, $1/2$, $1/4$, $1$)"
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    return commaParts.map((p, idx) => ({
      key: letters[idx],
      label: letters[idx],
      text: p.trim(),
    }));
  }

  // Case 4: Inline double-space separated labeled options:
  //   "a. $16F$  b. $2F$  c. $4F$  d. $F/4$"
  //   "A) ...  B) ...  c) ...  D) ...  E) ..."
  const tokenRe = /(?:^|\s{2,})([a-fA-F])([\.\)])\s+/g;
  const positions = [];
  let m;
  while ((m = tokenRe.exec(raw)) !== null) {
    const prefix = raw.slice(0, m.index);
    const dollarCount = (prefix.match(/(?<!\\)\$/g) || []).length;
    if (dollarCount % 2 === 0) {
      positions.push({
        start: m.index,
        contentStart: m.index + m[0].length,
        label: m[1],
      });
    }
  }
  if (positions.length >= 2) {
    return positions.map((pos, idx) => {
      const end = idx + 1 < positions.length ? positions[idx + 1].start : raw.length;
      return {
        key: pos.label.toUpperCase(),
        label: pos.label,
        text: raw.slice(pos.contentStart, end).trim(),
      };
    });
  }

  throw new Error(`Failed to parse options for ${assignmentName}: ${JSON.stringify(optionsArr)}`);
}

function normalizeForMatch(s) {
  return String(s || '')
    .replace(/\$/g, '')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\mu/g, 'μ')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\circ/g, '°')
    .replace(/\\varepsilon_0/g, 'ε0')
    .replace(/\\oint/g, 'oint')
    .replace(/\\vec\{([^}]+)\}/g, '$1')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/\\,|\\;|\\ /g, '')
    .replace(/−/g, '-')
    .replace(/⁻/g, '-')
    .replace(/⁰/g, '0')
    .replace(/¹/g, '1')
    .replace(/²/g, '2')
    .replace(/³/g, '3')
    .replace(/⁴/g, '4')
    .replace(/⁵/g, '5')
    .replace(/⁶/g, '6')
    .replace(/⁷/g, '7')
    .replace(/⁸/g, '8')
    .replace(/⁹/g, '9')
    .replace(/\^\{([^}]+)\}/g, '$1')
    .replace(/\^([\-0-9]+)/g, '$1')
    .replace(/_\{([^}]+)\}/g, '$1')
    .replace(/_([a-zA-Z0-9]+)/g, '$1')
    .replace(/\(مكرر[^)]*\)/g, '')
    .replace(/\(من[^)]*\)/g, '')
    .replace(/^it\s+/i, '')
    .replace(/[.،,\s]+$/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();
}

function findCorrectChoiceKey(choices, answerStr, id) {
  const trimmed = answerStr.trim();

  // 1. Check explicit leading letter/number prefix like "c. ..." or "D) ..." or "2) ..."
  const explicitPrefix = trimmed.match(/^([a-fA-F1-6])[\.\)]\s*/);
  if (explicitPrefix) {
    const key = explicitPrefix[1].toUpperCase();
    const found = choices.find((c) => c.key === key);
    if (found) return found.key;
  }

  // 2. Match by normalized text content (used for Assignment 4 unlabeled tuples & A3 Q13 duplicate)
  const normAns = normalizeForMatch(trimmed);
  for (const c of choices) {
    const normChoice = normalizeForMatch(c.text);
    if (normChoice === normAns) return c.key;
  }
  // Fuzzy containment fallback (e.g. "It increases by a factor of 6." vs "increases by a factor of 6")
  for (const c of choices) {
    const normChoice = normalizeForMatch(c.text);
    if (normAns.includes(normChoice) || normChoice.includes(normAns)) {
      if (normChoice.length >= 2) return c.key;
    }
  }

  throw new Error(`Could not match answer "${answerStr}" to any choice for ${id}: ${JSON.stringify(choices)}`);
}

// 1. Process all 114 Assignment Bank entries
const rawAssignments = JSON.parse(fs.readFileSync(ASSIGNMENTS_PATH, 'utf8'));
const upgradedAssignments = rawAssignments.map((q) => {
  const stableId = toStableId(q);
  const legacyId = q.id;
  const assignmentSlug = toAssignmentSlug(q.assignment);

  // Remap duplicateOf to stable IDs
  let duplicateOf = q.duplicateOf;
  if (stableId === 'assignment-1-q8') duplicateOf = 'assignment-3-q13';
  if (stableId === 'assignment-3-q13') duplicateOf = 'assignment-1-q8';

  // Special case 1: Assignment 4 Q20 -> Numerical question (40 V)
  if (stableId === 'assignment-4-q20') {
    return {
      ...q,
      id: stableId,
      legacyId,
      assignmentSlug,
      duplicateOf,
      questionType: 'numerical',
      choices: [],
      numericalFields: [
        {
          id: 'voltage',
          label: 'الجهد المطلوب ($\\Delta V$)',
          unit: 'V',
          expected: 40,
          relativeTolerance: 0.02,
          absoluteTolerance: 0.5,
          precisionNote: 'القيمة الدقيقة من $U = \\frac{1}{2}C(\\Delta V)^2$ هي $40\\,\\text{V}$ (بمعنويين، يُقبل هامش $\\pm 2\\%$ وصيغ مثل `40` أو `4e1` أو `40.0`).',
        },
      ],
      missingSourceReason: null,
    };
  }

  // Special case 2: Lecture 7 Homework HW1 -> Multi-part numerical problem with figure L7_HW1
  if (stableId === 'lecture-7-hw1') {
    return {
      ...q,
      id: stableId,
      legacyId,
      assignmentSlug,
      duplicateOf,
      questionType: 'numerical',
      choices: [],
      figureHooks: ['L7_HW1'],
      numericalFields: [
        {
          id: 'i1',
          label: '(a) التيار $I_1$',
          unit: 'A',
          expected: 0.714,
          relativeTolerance: 0.025,
          absoluteTolerance: 0.015,
          precisionNote: 'القيمة المضبوطة $5/7 \\approx 0.714\\,\\text{A}$ (3 أرقام معنوية، هامش $\\pm 2.5\\%$).',
        },
        {
          id: 'i2',
          label: '(b) التيار $I_2$',
          unit: 'A',
          expected: 1.29,
          relativeTolerance: 0.025,
          absoluteTolerance: 0.02,
          precisionNote: 'القيمة المضبوطة $9/7 \\approx 1.286 \\approx 1.29\\,\\text{A}$ (3 أرقام معنوية).',
        },
        {
          id: 'emf',
          label: '(c) القوة الدافعة $\\mathcal{E}$',
          unit: 'V',
          expected: 12.6,
          relativeTolerance: 0.025,
          absoluteTolerance: 0.15,
          precisionNote: 'القيمة المضبوطة $10 + 18/7 \\approx 12.57 \\approx 12.6\\,\\text{V}$ (3 أرقام معنوية).',
        },
      ],
      missingSourceReason: null,
    };
  }

  // Special case 3: Lecture 7 Homework HW2 -> Multi-part numerical problem with figure L7_HW2
  if (stableId === 'lecture-7-hw2') {
    return {
      ...q,
      id: stableId,
      legacyId,
      assignmentSlug,
      duplicateOf,
      questionType: 'numerical',
      choices: [],
      figureHooks: ['L7_HW2'],
      numericalFields: [
        {
          id: 'i1',
          label: '(a) التيار $I_1$ (في $28.0\\,\\Omega$)',
          unit: 'A',
          expected: 0.492,
          relativeTolerance: 0.025,
          absoluteTolerance: 0.01,
          precisionNote: '$I_1 = 30/61 \\approx 0.492\\,\\text{A}$.',
        },
        {
          id: 'i2',
          label: '(a) التيار $I_2$ (في $12.0\\,\\Omega$)',
          unit: 'A',
          expected: 0.148,
          relativeTolerance: 0.03,
          absoluteTolerance: 0.008,
          precisionNote: '$I_2 = 9/61 \\approx 0.148\\,\\text{A}$.',
        },
        {
          id: 'i3',
          label: '(a) التيار $I_3$ (في $16.0\\,\\Omega$)',
          unit: 'A',
          expected: 0.639,
          relativeTolerance: 0.025,
          absoluteTolerance: 0.015,
          precisionNote: '$I_3 = 39/61 \\approx 0.639\\,\\text{A}$.',
        },
        {
          id: 'p28',
          label: '(b) القدرة $P_{28}$',
          unit: 'W',
          expected: 6.77,
          relativeTolerance: 0.03,
          absoluteTolerance: 0.1,
          precisionNote: '$P_{28} = I_1^2(28.0) \\approx 6.77\\,\\text{W}$.',
        },
        {
          id: 'p12',
          label: '(b) القدرة $P_{12}$',
          unit: 'W',
          expected: 0.26,
          relativeTolerance: 0.05,
          absoluteTolerance: 0.02,
          precisionNote: '$P_{12} = I_2^2(12.0) \\approx 0.26\\,\\text{W}$.',
        },
        {
          id: 'p16',
          label: '(b) القدرة $P_{16}$',
          unit: 'W',
          expected: 6.54,
          relativeTolerance: 0.03,
          absoluteTolerance: 0.1,
          precisionNote: '$P_{16} = I_3^2(16.0) \\approx 6.54\\,\\text{W}$.',
        },
      ],
      missingSourceReason: null,
    };
  }

  // Standard MCQ (111 questions)
  const choices = parseOptionsToChoices(q.options, `${q.assignment} ${q.questionNumber}`);
  const correctChoiceKey = findCorrectChoiceKey(choices, q.answer, stableId);

  return {
    ...q,
    id: stableId,
    legacyId,
    assignmentSlug,
    duplicateOf,
    questionType: 'mcq',
    choices,
    correctChoiceKey,
    missingSourceReason: null,
  };
});

// Verify uniqueness of all 114 IDs
const idSet = new Set(upgradedAssignments.map((q) => q.id));
if (idSet.size !== 114) {
  throw new Error(`Expected 114 unique IDs, got ${idSet.size}`);
}

fs.writeFileSync(ASSIGNMENTS_PATH, JSON.stringify(upgradedAssignments, null, 2) + '\n', 'utf8');

// 2. Process all 11 Exam Practice questions into canonical interactive format
const rawExam = JSON.parse(fs.readFileSync(EXAM_PRACTICE_PATH, 'utf8'));
const upgradedExam = rawExam.map((q) => {
  const id = `exam-practice-${q.practiceNumber}`;
  const legacyId = q.id;
  const isOfficial = /Official Key|مفتاح إجابة رسمي/.test(q.status);
  const isHw = /Lecture 7 Ex|مثال محاضرة/.test(q.status);
  const status = isOfficial ? 'official' : isHw ? 'hw' : 'derived';
  const statusLabelAr = isOfficial ? 'مفتاح إجابة رسمي' : isHw ? 'مثال محاضرة محلول' : 'حل مستنتج ومشروح';
  const statusLabelEn = isOfficial ? 'Official Key' : isHw ? 'Lecture Example' : 'Derived Answer';

  const base = {
    id,
    legacyId,
    assignmentSlug: 'exam-practice',
    assignment: 'Exam Practice',
    assignmentSort: 100,
    questionNumber: `Practice ${q.practiceNumber}`,
    questionSort: q.practiceNumber,
    lecture: q.lecture,
    lectureSlug: q.lectureSlug,
    questionText: q.question,
    options: [q.options],
    answer: q.answer,
    explanation: q.solution,
    status,
    statusLabelAr,
    statusLabelEn,
    pdfPage: q.pdfPage,
    duplicateOf: null,
    sourceNote: null,
    missingSourceReason: null,
    priority: q.priority,
    priorityAr: q.priorityAr,
    priorityKey: q.priorityKey,
    rationale: q.rationale,
    sourceAttribution: q.source,
    // Keep original fields for backward compatibility with search-index / existing scripts
    practiceNumber: q.practiceNumber,
    source: q.source,
    question: q.question,
    solution: q.solution,
    statusOriginal: q.status,
  };

  if (q.practiceNumber === 5) {
    // Short-Answer / Multi-Step reasoning problem (magnitude + direction) -> self-assessment
    return {
      ...base,
      questionType: 'short-answer',
      choices: [],
      shortAnswer: {
        placeholder: 'اكتب خطوات تطبيق قاعدة المسار المغلق مع مقدار التيار واتجاهه (مثال: I = -0.33 A، أي 0.33 A عكس الاتجاه المفترض)...',
        requiresSelfAssessment: true,
        modelAnswer: q.answer,
      },
    };
  }

  if (q.practiceNumber === 7) {
    // Two-part RLC numerical question (Z and phase angle phi)
    return {
      ...base,
      questionType: 'numerical',
      choices: [],
      numericalFields: [
        {
          id: 'impedance-z',
          label: '(a) المعاوقة $Z$',
          unit: 'Ω',
          expected: 50,
          relativeTolerance: 0.02,
          absoluteTolerance: 0.5,
          precisionNote: '$Z = \\sqrt{40^2 + (25-55)^2} = 50\\,\\Omega$.',
        },
        {
          id: 'phase-phi',
          label: '(b) زاوية الطور $\\phi$',
          unit: '°',
          expected: -37,
          relativeTolerance: 0.03,
          absoluteTolerance: 0.8,
          precisionNote: '$\\phi = \\tan^{-1}((25-55)/40) \\approx -36.87^\\circ \\approx -37^\\circ$ (الإشارة السالبة أساسية لأن $X_C > X_L$).',
        },
      ],
    };
  }

  // Standard Exam Practice MCQ (9 questions)
  const choices = parseOptionsToChoices([q.options], `Practice ${q.practiceNumber}`);
  const correctChoiceKey = findCorrectChoiceKey(choices, q.answer, id);
  return {
    ...base,
    questionType: 'mcq',
    choices,
    correctChoiceKey,
  };
});

fs.writeFileSync(EXAM_PRACTICE_PATH, JSON.stringify(upgradedExam, null, 2) + '\n', 'utf8');

const summary = {
  assignmentsTotal: upgradedAssignments.length,
  assignmentsByType: upgradedAssignments.reduce((acc, q) => {
    acc[q.questionType] = (acc[q.questionType] || 0) + 1;
    return acc;
  }, {}),
  examPracticeTotal: upgradedExam.length,
  examPracticeByType: upgradedExam.reduce((acc, q) => {
    acc[q.questionType] = (acc[q.questionType] || 0) + 1;
    return acc;
  }, {}),
};
console.log('Upgrade complete:', JSON.stringify(summary, null, 2));
