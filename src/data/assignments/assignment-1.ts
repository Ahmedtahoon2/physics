import rawQuestions from './questions.json';
import type { CanonicalQuestionRecord } from './types';

export const ASSIGNMENT_1_QUESTIONS: CanonicalQuestionRecord[] = (
  rawQuestions as CanonicalQuestionRecord[]
).filter((q) => q.assignmentSlug === 'assignment-1');
