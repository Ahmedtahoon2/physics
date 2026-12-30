export type QuestionType =
  | 'mcq'
  | 'numerical'
  | 'true-false'
  | 'short-answer'
  | 'multi-select'
  | 'incomplete-source';

export type AnswerProvenance = 'official' | 'derived' | 'hw';

export interface QuestionChoice {
  /** Normalized canonical key (e.g., 'A', 'B', 'C', 'D', 'E', '1', '2'...) */
  key: string;
  /** Original display label from source (e.g., 'a', 'B', '1') */
  label: string;
  /** Choice text with LaTeX preserved verbatim */
  text: string;
}

export interface NumericalFieldSpec {
  id: string;
  /** Human-readable label, may contain inline LaTeX (e.g., '$\\Delta V$', '$I_1$') */
  label: string;
  /** Expected physical unit displayed next to input (e.g., 'V', 'A', 'W', 'Ω', '°') */
  unit: string;
  /** Expected numeric value */
  expected: number;
  /** Relative tolerance fraction (e.g., 0.02 = ±2%) */
  relativeTolerance?: number;
  /** Absolute tolerance floor */
  absoluteTolerance?: number;
  /** Rounding / significant figure note shown after submission */
  precisionNote?: string;
}

export interface ShortAnswerConfig {
  placeholder?: string;
  acceptedTerms?: string[];
  requiresSelfAssessment: boolean;
  modelAnswer: string;
}

export interface CanonicalQuestionRecord {
  id: string;
  legacyId?: string;
  assignmentSlug: string;
  assignment: string;
  assignmentSort: number;
  questionNumber: string;
  questionSort: number;
  lecture: number;
  lectureSlug: string;
  questionText: string;
  choices: QuestionChoice[];
  correctChoiceKey?: string;
  correctChoiceKeys?: string[];
  numericalFields?: NumericalFieldSpec[];
  shortAnswer?: ShortAnswerConfig;
  options: string[];
  answer: string;
  explanation: string;
  status: AnswerProvenance;
  statusLabelAr: string;
  statusLabelEn: string;
  questionType: QuestionType;
  pdfPage: number;
  duplicateOf: string | null;
  sourceNote: string | null;
  figureHooks?: string[];
  missingSourceReason?: string | null;
  priority?: 'High Priority' | 'Medium Priority' | 'Additional Practice';
  priorityAr?: string;
  priorityKey?: 'high' | 'medium' | 'additional';
  rationale?: string;
  sourceAttribution?: string;
}

export interface AssignmentSetMeta {
  slug: string;
  name: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  status: AnswerProvenance;
  statusLabelAr: string;
  statusLabelEn: string;
  questionCount: number;
  lecturesCovered: number[];
  pdfPages: string;
  sourceNote?: string;
}
