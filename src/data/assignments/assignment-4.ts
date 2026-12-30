import rawQuestions from './questions.json';
import type { CanonicalQuestionRecord } from './types';

export const ASSIGNMENT_4_QUESTIONS: CanonicalQuestionRecord[] = (
  rawQuestions as CanonicalQuestionRecord[]
).filter((q) => q.assignmentSlug === 'assignment-4');
