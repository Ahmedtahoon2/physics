/**
 * Isolated client-side localStorage persistence for PHY211 interactive questions
 * and lecture completion. No backend, no login, safe against unavailable or
 * corrupted storage, synchronized across pages/components via custom events.
 */

export const QUESTION_PROGRESS_KEY = 'phy211-question-progress-v2';
export const LEGACY_PROGRESS_KEY = 'phy211-study-progress-v1';

export type QuestionProgressStatus =
  | 'unanswered'
  | 'correct'
  | 'incorrect'
  | 'understood'
  | 'needs-review';

export interface QuestionProgressEntry {
  questionId: string;
  answered: boolean;
  selectedAnswer: string | string[] | Record<string, string> | null;
  status: QuestionProgressStatus;
  attempts: number;
  lastAttemptAt: string;
  solutionRevealed: boolean;
}

export interface ProgressStoreState {
  version: 2;
  questions: Record<string, QuestionProgressEntry>;
  lectures: number[];
}

export interface ProgressStats {
  total: number;
  answered: number;
  correct: number;
  incorrect: number;
  understood: number;
  needsReview: number;
  unanswered: number;
  completionPct: number;
  accuracyPct: number;
  isCompleted: boolean;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getSafeStorage(override?: StorageLike): StorageLike | null {
  if (override) return override;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

function emptyStore(): ProgressStoreState {
  return { version: 2, questions: {}, lectures: [] };
}

function isValidStatus(s: unknown): s is QuestionProgressStatus {
  return (
    s === 'unanswered' ||
    s === 'correct' ||
    s === 'incorrect' ||
    s === 'understood' ||
    s === 'needs-review'
  );
}

export function loadProgressStore(storageOverride?: StorageLike): ProgressStoreState {
  const storage = getSafeStorage(storageOverride);
  if (!storage) return emptyStore();

  try {
    const raw = storage.getItem(QUESTION_PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const cleanQuestions: Record<string, QuestionProgressEntry> = {};
        if (parsed.questions && typeof parsed.questions === 'object') {
          for (const [qid, val] of Object.entries(parsed.questions)) {
            if (!val || typeof val !== 'object') continue;
            const entry = val as Record<string, unknown>;
            cleanQuestions[qid] = {
              questionId: qid,
              answered: Boolean(entry.answered),
              selectedAnswer:
                (entry.selectedAnswer as QuestionProgressEntry['selectedAnswer']) ?? null,
              status: isValidStatus(entry.status) ? entry.status : 'unanswered',
              attempts: typeof entry.attempts === 'number' && entry.attempts >= 0 ? entry.attempts : 0,
              lastAttemptAt: typeof entry.lastAttemptAt === 'string' ? entry.lastAttemptAt : '',
              solutionRevealed: Boolean(entry.solutionRevealed),
            };
          }
        }
        const lectures = Array.isArray(parsed.lectures)
          ? parsed.lectures.filter((n: unknown): n is number => typeof n === 'number' && n >= 1 && n <= 10)
          : [];
        return { version: 2, questions: cleanQuestions, lectures };
      }
    }

    // Migrate lecture completion gracefully from v1 if present
    const legacyRaw = storage.getItem(LEGACY_PROGRESS_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      const lectures = Array.isArray(legacy?.lectures)
        ? legacy.lectures.filter((n: unknown): n is number => typeof n === 'number')
        : [];
      return { version: 2, questions: {}, lectures };
    }
  } catch {
    return emptyStore();
  }

  return emptyStore();
}

export function saveProgressStore(
  state: ProgressStoreState,
  storageOverride?: StorageLike
): void {
  const storage = getSafeStorage(storageOverride);
  if (!storage) return;
  try {
    storage.setItem(QUESTION_PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota / private-mode storage errors safely
  }
  if (!storageOverride && typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('phy211:progress-updated', { detail: state }));
  }
}

export function recordQuestionAttempt(
  questionId: string,
  update: {
    selectedAnswer: string | string[] | Record<string, string> | null;
    status: QuestionProgressStatus;
    solutionRevealed?: boolean;
  },
  storageOverride?: StorageLike
): ProgressStoreState {
  const state = loadProgressStore(storageOverride);
  const prev = state.questions[questionId];
  state.questions[questionId] = {
    questionId,
    answered: update.status !== 'unanswered',
    selectedAnswer: update.selectedAnswer,
    status: update.status,
    attempts: (prev?.attempts ?? 0) + 1,
    lastAttemptAt: new Date().toISOString(),
    solutionRevealed: update.solutionRevealed ?? prev?.solutionRevealed ?? false,
  };
  saveProgressStore(state, storageOverride);
  return state;
}

export function markSelfAssessmentStatus(
  questionId: string,
  status: 'understood' | 'needs-review',
  storageOverride?: StorageLike
): ProgressStoreState {
  const state = loadProgressStore(storageOverride);
  const prev = state.questions[questionId];
  state.questions[questionId] = {
    questionId,
    answered: true,
    selectedAnswer: prev?.selectedAnswer ?? null,
    status,
    attempts: Math.max(1, prev?.attempts ?? 0),
    lastAttemptAt: new Date().toISOString(),
    solutionRevealed: true,
  };
  saveProgressStore(state, storageOverride);
  return state;
}

export function markSolutionRevealed(
  questionId: string,
  storageOverride?: StorageLike
): ProgressStoreState {
  const state = loadProgressStore(storageOverride);
  const prev = state.questions[questionId];
  state.questions[questionId] = {
    questionId,
    answered: prev?.answered ?? false,
    selectedAnswer: prev?.selectedAnswer ?? null,
    status: prev?.status ?? 'unanswered',
    attempts: prev?.attempts ?? 0,
    lastAttemptAt: prev?.lastAttemptAt || new Date().toISOString(),
    solutionRevealed: true,
  };
  saveProgressStore(state, storageOverride);
  return state;
}

export function toggleLectureDone(
  lectureNumber: number,
  storageOverride?: StorageLike
): ProgressStoreState {
  const state = loadProgressStore(storageOverride);
  const set = new Set(state.lectures);
  if (set.has(lectureNumber)) set.delete(lectureNumber);
  else set.add(lectureNumber);
  state.lectures = [...set].sort((a, b) => a - b);
  saveProgressStore(state, storageOverride);
  return state;
}

export function resetAllProgress(
  options: { resetLectures?: boolean; resetQuestions?: boolean; questionIds?: string[] } = {},
  storageOverride?: StorageLike
): ProgressStoreState {
  const { resetLectures = true, resetQuestions = true, questionIds } = options;
  const state = loadProgressStore(storageOverride);
  if (resetLectures) state.lectures = [];
  if (resetQuestions) {
    if (questionIds && questionIds.length > 0) {
      for (const id of questionIds) delete state.questions[id];
    } else {
      state.questions = {};
    }
  }
  saveProgressStore(state, storageOverride);
  return state;
}

export function computeProgressStats(
  questionIds: string[],
  state: ProgressStoreState
): ProgressStats {
  const total = questionIds.length;
  let answered = 0;
  let correct = 0;
  let incorrect = 0;
  let understood = 0;
  let needsReview = 0;

  for (const id of questionIds) {
    const entry = state.questions[id];
    if (!entry || !entry.answered || entry.status === 'unanswered') continue;
    answered++;
    if (entry.status === 'correct') correct++;
    else if (entry.status === 'incorrect') incorrect++;
    else if (entry.status === 'understood') understood++;
    else if (entry.status === 'needs-review') needsReview++;
  }

  const unanswered = Math.max(0, total - answered);
  const completionPct = total > 0 ? Math.round((answered / total) * 100) : 0;
  const positiveCount = correct + understood;
  const gradedCount = correct + incorrect + understood + needsReview;
  const accuracyPct = gradedCount > 0 ? Math.round((positiveCount / gradedCount) * 100) : 0;

  return {
    total,
    answered,
    correct,
    incorrect,
    understood,
    needsReview,
    unanswered,
    completionPct,
    accuracyPct,
    isCompleted: total > 0 && answered === total,
  };
}
