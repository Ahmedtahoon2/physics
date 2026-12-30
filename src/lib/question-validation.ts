import type { NumericalFieldSpec, QuestionType } from '../data/assignments/types';

export interface QuestionValidationConfig {
  id: string;
  questionType: QuestionType;
  correctChoiceKey?: string;
  correctChoiceKeys?: string[];
  numericalFields?: NumericalFieldSpec[];
  shortAnswer?: {
    acceptedTerms?: string[];
    requiresSelfAssessment: boolean;
    modelAnswer: string;
  };
  answerLabel: string;
}

export interface NumericalFieldValidationResult {
  fieldId: string;
  label: string;
  unit: string;
  rawInput: string;
  parsedValue: number | null;
  expected: number;
  tolerance: number;
  validInput: boolean;
  isCorrect: boolean;
  precisionNote?: string;
}

export type ValidationOutcome =
  | 'correct'
  | 'incorrect'
  | 'self-assessment'
  | 'invalid-input'
  | 'incomplete-source';

export interface QuestionValidationResult {
  outcome: ValidationOutcome;
  isCorrect: boolean | null;
  messageAr: string;
  messageEn: string;
  correctDisplay?: string;
  fieldResults?: NumericalFieldValidationResult[];
}

export interface QuestionSubmission {
  selectedKey?: string | null;
  selectedKeys?: string[];
  numericalValues?: Record<string, string>;
  textAnswer?: string;
}

/**
 * Parse a student's numerical input supporting:
 * - Standard decimals & integers ("40", "0.714", "-37", "+12.6")
 * - Scientific / exponential notation ("4e1", "4.0E+1", "2.23e-4", "4 x 10^1", "2.5 × 10^-3", "4*10^1")
 * - Unicode minus signs ("−37") and Arabic decimal separator ("٫")
 * - Optional trailing unit suffixes ("40 V", "0.714 A", "-37°", "50 Ω")
 */
export function parseNumericalInput(raw: string): number | null {
  if (typeof raw !== 'string') return null;
  let s = raw
    .trim()
    .replace(/[−–—]/g, '-')
    .replace(/٫/g, '.')
    .replace(/,/g, '')
    .replace(/°|deg|Ω|ohm|ohms/gi, '')
    .trim();

  if (!s) return null;

  // Strip optional trailing SI unit letters (e.g. "40 V", "0.714 A", "6.77 W", "12.6 mV" only if bare unit; do NOT strip 'e' in sci-notation)
  // First normalize "a × 10^b" or "a x 10^b" or "a * 10^b" -> "aeb"
  s = s.replace(
    /^([+-]?\d+(?:\.\d+)?)\s*(?:×|x|\*)\s*10\s*\^\s*\(?([+-]?\d+)\)?/i,
    '$1e$2'
  );

  // Extract leading valid scientific/decimal number (allowing trailing whitespace + unit text)
  const m = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?:\s*[a-zA-Zµμ/·^0-9-]*)?$/i);
  if (!m) return null;

  const num = Number(m[1]);
  return Number.isFinite(num) ? num : null;
}

/**
 * Validate a single numerical input against a configured expected value & tolerance.
 */
export function validateNumericalField(
  rawInput: string,
  spec: NumericalFieldSpec
): NumericalFieldValidationResult {
  const parsedValue = parseNumericalInput(rawInput);
  const relTol = spec.relativeTolerance ?? 0.02;
  const absTol = spec.absoluteTolerance ?? 0;
  const tolerance = Math.max(absTol, Math.abs(spec.expected) * relTol);

  if (parsedValue === null) {
    return {
      fieldId: spec.id,
      label: spec.label,
      unit: spec.unit,
      rawInput,
      parsedValue: null,
      expected: spec.expected,
      tolerance,
      validInput: false,
      isCorrect: false,
      precisionNote: spec.precisionNote,
    };
  }

  const diff = Math.abs(parsedValue - spec.expected);
  // Add tiny floating-point epsilon so boundary values like 39.2 with ±0.8 pass reliably
  const isCorrect = diff <= tolerance + 1e-9;

  return {
    fieldId: spec.id,
    label: spec.label,
    unit: spec.unit,
    rawInput,
    parsedValue,
    expected: spec.expected,
    tolerance,
    validInput: true,
    isCorrect,
    precisionNote: spec.precisionNote,
  };
}

function normalizeShortText(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, ' ');
}

/**
 * Validate any canonical interactive question submission.
 */
export function validateQuestionSubmission(
  config: QuestionValidationConfig,
  submission: QuestionSubmission
): QuestionValidationResult {
  if (config.questionType === 'incomplete-source') {
    return {
      outcome: 'incomplete-source',
      isCorrect: null,
      messageAr: 'هذا البند غير مكتمل في المصدر ولا يمكن تصحيحه تلقائياً.',
      messageEn: 'Incomplete source record — automatic grading unavailable.',
    };
  }

  if (config.questionType === 'mcq' || config.questionType === 'true-false') {
    const selected = submission.selectedKey?.trim().toUpperCase();
    if (!selected) {
      return {
        outcome: 'invalid-input',
        isCorrect: null,
        messageAr: 'يرجى اختيار إجابة قبل الضغط على التحقق.',
        messageEn: 'Please select an answer before checking.',
      };
    }
    const expected = (config.correctChoiceKey || '').trim().toUpperCase();
    const isCorrect = selected === expected;
    return {
      outcome: isCorrect ? 'correct' : 'incorrect',
      isCorrect,
      messageAr: isCorrect ? 'إجابة صحيحة! أحسنت.' : 'إجابة غير صحيحة. راجع الشرح والحل الصحيح أدناه.',
      messageEn: isCorrect ? 'Correct!' : 'Incorrect. Review the correct answer and explanation below.',
      correctDisplay: config.answerLabel,
    };
  }

  if (config.questionType === 'multi-select') {
    const selected = Array.from(
      new Set((submission.selectedKeys || []).map((k) => k.trim().toUpperCase()).filter(Boolean))
    ).sort();
    if (selected.length === 0) {
      return {
        outcome: 'invalid-input',
        isCorrect: null,
        messageAr: 'يرجى اختيار خيار واحد على الأقل قبل التحقق.',
        messageEn: 'Please select at least one option before checking.',
      };
    }
    const expected = Array.from(
      new Set((config.correctChoiceKeys || []).map((k) => k.trim().toUpperCase()).filter(Boolean))
    ).sort();
    const isCorrect =
      selected.length === expected.length && selected.every((val, idx) => val === expected[idx]);
    return {
      outcome: isCorrect ? 'correct' : 'incorrect',
      isCorrect,
      messageAr: isCorrect
        ? 'إجابة صحيحة! جميع الخيارات المطلوبة مطابقة.'
        : 'الإجابة غير مطابقة بالكامل. تحقق من جميع الخيارات الصحيحة والخاطئة في الشرح.',
      messageEn: isCorrect
        ? 'Correct! All required options selected.'
        : 'Incorrect selection set. Review all correct and incorrect choices.',
      correctDisplay: config.answerLabel,
    };
  }

  if (config.questionType === 'numerical') {
    const fields = config.numericalFields || [];
    const values = submission.numericalValues || {};
    const fieldResults = fields.map((spec) =>
      validateNumericalField(values[spec.id] ?? '', spec)
    );

    const anyMissing = fieldResults.some((r) => !r.rawInput.trim());
    if (anyMissing) {
      return {
        outcome: 'invalid-input',
        isCorrect: null,
        messageAr: 'يرجى إدخال جميع القيم العددية المطلوبة قبل التحقق.',
        messageEn: 'Please enter all required numerical values before checking.',
        fieldResults,
      };
    }

    const anyInvalid = fieldResults.some((r) => !r.validInput);
    if (anyInvalid) {
      return {
        outcome: 'invalid-input',
        isCorrect: null,
        messageAr: 'تعذر قراءة إحدى القيم كرقم صالح (يُقبل النظام العشري والعلمي مثل 4e1 أو 2.5×10^-4).',
        messageEn: 'Invalid number format. Use decimal or scientific notation (e.g., 40, 4e1, 0.714).',
        fieldResults,
      };
    }

    const allCorrect = fieldResults.every((r) => r.isCorrect);
    const correctCount = fieldResults.filter((r) => r.isCorrect).length;
    return {
      outcome: allCorrect ? 'correct' : 'incorrect',
      isCorrect: allCorrect,
      messageAr: allCorrect
        ? 'إجابة عددية صحيحة ضمن هامش الدقة المعتمد!'
        : fields.length > 1
        ? `تمت مطابقة ${correctCount} من أصل ${fields.length} قيم عددية. راجع التفاصيل أدناه.`
        : 'القيمة المدخلة خارج هامش الدقة المعتمد. راجع خطوات الحل والتقريب أدناه.',
      messageEn: allCorrect
        ? 'Correct numerical answer within accepted tolerance!'
        : `${correctCount}/${fields.length} numerical values within tolerance.`,
      correctDisplay: config.answerLabel,
      fieldResults,
    };
  }

  if (config.questionType === 'short-answer') {
    const text = (submission.textAnswer || '').trim();
    if (!text) {
      return {
        outcome: 'invalid-input',
        isCorrect: null,
        messageAr: 'اكتب إجابتك أو خطوات حلك أولاً قبل مقارنة الإجابة النموذجية.',
        messageEn: 'Please write your answer before comparing with the model solution.',
      };
    }

    const sa = config.shortAnswer;
    if (sa && !sa.requiresSelfAssessment && sa.acceptedTerms && sa.acceptedTerms.length > 0) {
      const norm = normalizeShortText(text);
      const matched = sa.acceptedTerms.some((t) => normalizeShortText(t) === norm);
      return {
        outcome: matched ? 'correct' : 'incorrect',
        isCorrect: matched,
        messageAr: matched ? 'إجابة صحيحة ومطابقة للمصطلح المعتمد!' : 'الإجابة غير مطابقة للمصطلح المعتمد. راجع الإجابة النموذجية أدناه.',
        messageEn: matched ? 'Correct!' : 'Does not match the expected term. Review the model answer below.',
        correctDisplay: sa.modelAnswer || config.answerLabel,
      };
    }

    // Reasoning/derivation questions: NEVER falsely auto-grade via brittle string matching!
    return {
      outcome: 'self-assessment',
      isCorrect: null,
      messageAr: 'تم تسجيل إجابتك. قارن خطواتك بالإجابة النموذجية أدناه ثم حدد هل فهمت الحل أم يحتاج إلى مراجعة.',
      messageEn: 'Answer submitted. Compare with the model solution below and mark as Understood or Needs Review.',
      correctDisplay: sa?.modelAnswer || config.answerLabel,
    };
  }

  return {
    outcome: 'invalid-input',
    isCorrect: null,
    messageAr: 'نوع السؤال غير مدعوم.',
    messageEn: 'Unsupported question type.',
  };
}
