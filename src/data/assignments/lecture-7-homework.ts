import rawQuestions from './questions.json';
import type { CanonicalQuestionRecord } from './types';

export const LECTURE_7_HOMEWORK_QUESTIONS: CanonicalQuestionRecord[] = (
  rawQuestions as CanonicalQuestionRecord[]
).filter((q) => q.assignmentSlug === 'lecture-7-homework');
