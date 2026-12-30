import rawQuestions from './questions.json';
import type { CanonicalQuestionRecord } from './types';

export const ASSIGNMENT_2_QUESTIONS: CanonicalQuestionRecord[] = (
  rawQuestions as CanonicalQuestionRecord[]
).filter((q) => q.assignmentSlug === 'assignment-2-testbank');
