import rawQuestions from './questions.json';
import type { CanonicalQuestionRecord } from './types';

export const ASSIGNMENTS_5_9_QUESTIONS: CanonicalQuestionRecord[] = (
  rawQuestions as CanonicalQuestionRecord[]
).filter((q) => q.assignmentSlug === 'assignments-5-9');
