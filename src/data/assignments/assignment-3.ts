import rawQuestions from './questions.json';
import type { CanonicalQuestionRecord } from './types';

export const ASSIGNMENT_3_QUESTIONS: CanonicalQuestionRecord[] = (
  rawQuestions as CanonicalQuestionRecord[]
).filter((q) => q.assignmentSlug === 'assignment-3');
