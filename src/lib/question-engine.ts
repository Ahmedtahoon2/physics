/**
 * Lightweight client-side engine hydrating:
 *  - [data-interactive-question] cards across lectures, question bank, assignment pages, and exam practice
 *  - [data-assignment-quiz] controllers (Study Mode, Exam Mode, Review Mode, Prev/Next, Q-grid, Score Summary, Retry Incorrect)
 *  - Global progress bars, sidebar widgets, and accessible <dialog> progress reset confirmation
 */

import {
  computeProgressStats,
  loadProgressStore,
  markSelfAssessmentStatus,
  markSolutionRevealed,
  recordQuestionAttempt,
  resetAllProgress,
  type ProgressStoreState,
} from './question-progress';
import {
  validateQuestionSubmission,
  type QuestionSubmission,
  type QuestionValidationConfig,
  type QuestionValidationResult,
} from './question-validation';

interface HydratedCard {
  el: HTMLElement;
  qid: string;
  config: QuestionValidationConfig;
  getSubmission: () => QuestionSubmission;
  applySubmissionVisual: (submission: QuestionSubmission) => void;
  showFeedback: (res: QuestionValidationResult) => void;
  clearFeedback: () => void;
  setSolutionVisible: (visible: boolean) => void;
  resetLocalInput: () => void;
  syncFromStore: (store: ProgressStoreState, mode?: 'study' | 'exam' | 'review') => void;
}

const hydratedCards = new Map<HTMLElement, HydratedCard>();

function parseConfig(cardEl: HTMLElement): QuestionValidationConfig | null {
  const scriptEl = cardEl.querySelector<HTMLScriptElement>('script[data-qconfig]');
  if (!scriptEl?.textContent) return null;
  try {
    return JSON.parse(scriptEl.textContent) as QuestionValidationConfig;
  } catch {
    return null;
  }
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function hydrateQuestionCard(cardEl: HTMLElement): HydratedCard | null {
  if (hydratedCards.has(cardEl)) return hydratedCards.get(cardEl)!;
  const config = parseConfig(cardEl);
  if (!config) return null;

  const qid = config.id;
  const checkBtn = cardEl.querySelector<HTMLButtonElement>('[data-q-check]');
  const retryBtn = cardEl.querySelector<HTMLButtonElement>('[data-q-retry]');
  const revealBtn = cardEl.querySelector<HTMLButtonElement>('[data-q-reveal]');
  const feedbackEl = cardEl.querySelector<HTMLElement>('[data-q-feedback]');
  const solutionEl = cardEl.querySelector<HTMLElement>('[data-q-solution]');
  const statusPill = cardEl.querySelector<HTMLElement>('[data-q-state-badge]');
  const selfAssessWrap = cardEl.querySelector<HTMLElement>('[data-q-self-assess]');
  const understoodBtn = cardEl.querySelector<HTMLButtonElement>('[data-q-mark="understood"]');
  const needsReviewBtn = cardEl.querySelector<HTMLButtonElement>('[data-q-mark="needs-review"]');

  const getQuizMode = (): 'study' | 'exam' | 'review' => {
    const quizEl = cardEl.closest<HTMLElement>('[data-assignment-quiz]');
    const m = quizEl?.dataset.quizMode;
    return m === 'exam' || m === 'review' ? m : 'study';
  };

  const isExamSubmitted = (): boolean => {
    const quizEl = cardEl.closest<HTMLElement>('[data-assignment-quiz]');
    return quizEl?.dataset.examSubmitted === 'true';
  };

  function getSubmission(): QuestionSubmission {
    if (config!.questionType === 'mcq' || config!.questionType === 'true-false') {
      const checked = cardEl.querySelector<HTMLInputElement>('input[type="radio"]:checked');
      return { selectedKey: checked?.value ?? null };
    }
    if (config!.questionType === 'multi-select') {
      const checked = Array.from(
        cardEl.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-choice-input]:checked')
      ).map((i) => i.value);
      return { selectedKeys: checked };
    }
    if (config!.questionType === 'numerical') {
      const values: Record<string, string> = {};
      cardEl.querySelectorAll<HTMLInputElement>('input[data-num-field]').forEach((inp) => {
        const fid = inp.dataset.numField || '';
        values[fid] = inp.value;
      });
      return { numericalValues: values };
    }
    if (config!.questionType === 'short-answer') {
      const ta = cardEl.querySelector<HTMLTextAreaElement>('textarea[data-short-input]');
      return { textAnswer: ta?.value ?? '' };
    }
    return {};
  }

  function applySubmissionVisual(submission: QuestionSubmission) {
    if (config!.questionType === 'mcq' || config!.questionType === 'true-false') {
      const key = submission.selectedKey?.toUpperCase() || '';
      cardEl.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) => {
        const match = r.value.toUpperCase() === key;
        r.checked = match;
        r.closest('.iq-choice')?.classList.toggle('is-selected', match);
      });
    } else if (config!.questionType === 'multi-select') {
      const set = new Set((submission.selectedKeys || []).map((k) => k.toUpperCase()));
      cardEl.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-choice-input]').forEach((c) => {
        const match = set.has(c.value.toUpperCase());
        c.checked = match;
        c.closest('.iq-choice')?.classList.toggle('is-selected', match);
      });
    } else if (config!.questionType === 'numerical' && submission.numericalValues) {
      cardEl.querySelectorAll<HTMLInputElement>('input[data-num-field]').forEach((inp) => {
        const fid = inp.dataset.numField || '';
        if (fid in submission.numericalValues!) {
          inp.value = submission.numericalValues![fid];
        }
      });
    } else if (config!.questionType === 'short-answer' && typeof submission.textAnswer === 'string') {
      const ta = cardEl.querySelector<HTMLTextAreaElement>('textarea[data-short-input]');
      if (ta) ta.value = submission.textAnswer;
    }
  }

  function clearChoiceHighlights() {
    cardEl.querySelectorAll('.iq-choice').forEach((el) => {
      el.classList.remove('is-correct', 'is-incorrect', 'is-expected');
    });
    cardEl.querySelectorAll('.iq-num-field-row').forEach((el) => {
      el.classList.remove('is-correct', 'is-incorrect');
    });
  }

  function highlightChoiceEvaluation(res: QuestionValidationResult) {
    clearChoiceHighlights();
    if (config!.questionType === 'mcq' || config!.questionType === 'true-false') {
      const expected = (config!.correctChoiceKey || '').toUpperCase();
      cardEl.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) => {
        const wrap = r.closest('.iq-choice');
        if (!wrap) return;
        const val = r.value.toUpperCase();
        if (val === expected) {
          wrap.classList.add(r.checked ? 'is-correct' : 'is-expected');
        } else if (r.checked && !res.isCorrect) {
          wrap.classList.add('is-incorrect');
        }
      });
    } else if (config!.questionType === 'multi-select') {
      const expectedSet = new Set((config!.correctChoiceKeys || []).map((k) => k.toUpperCase()));
      cardEl.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-choice-input]').forEach((c) => {
        const wrap = c.closest('.iq-choice');
        if (!wrap) return;
        const val = c.value.toUpperCase();
        if (expectedSet.has(val)) {
          wrap.classList.add(c.checked ? 'is-correct' : 'is-expected');
        } else if (c.checked) {
          wrap.classList.add('is-incorrect');
        }
      });
    } else if (config!.questionType === 'numerical' && res.fieldResults) {
      for (const fr of res.fieldResults) {
        const row = cardEl.querySelector(`.iq-num-field-row[data-num-row="${fr.fieldId}"]`);
        if (row) {
          row.classList.add(fr.isCorrect ? 'is-correct' : 'is-incorrect');
        }
      }
    }
  }

  function updateCardStateAttr(state: string) {
    cardEl.dataset.qState = state;
    if (!statusPill) return;
    const labels: Record<string, { text: string; cls: string }> = {
      unanswered: { text: '○ لم يُجب بعد', cls: 'iq-state-unanswered' },
      selected: { text: '● تم الاختيار', cls: 'iq-state-selected' },
      correct: { text: '✓ إجابة صحيحة', cls: 'iq-state-correct' },
      incorrect: { text: '✗ إجابة خاطئة', cls: 'iq-state-incorrect' },
      understood: { text: '✓ تم الفهم', cls: 'iq-state-correct' },
      'needs-review': { text: '↻ يحتاج مراجعة', cls: 'iq-state-review' },
      revealed: { text: '👁 تم عرض الحل', cls: 'iq-state-revealed' },
      'incomplete-source': { text: '⚠ مصدر غير مكتمل', cls: 'iq-state-incomplete' },
    };
    const info = labels[state] || labels.unanswered;
    statusPill.textContent = info.text;
    statusPill.className = `iq-state-pill ${info.cls}`;
  }

  function setSolutionVisible(visible: boolean) {
    if (!solutionEl) return;
    solutionEl.hidden = !visible;
    if (revealBtn) {
      revealBtn.setAttribute('aria-expanded', visible ? 'true' : 'false');
      revealBtn.textContent = visible ? 'إخفاء الحل التفصيلي' : 'عرض الحل الكامل';
    }
  }

  function showFeedback(res: QuestionValidationResult) {
    if (!feedbackEl) return;
    feedbackEl.hidden = false;
    feedbackEl.dataset.outcome = res.outcome;

    let icon = 'ℹ️';
    let heading = res.messageAr;
    if (res.outcome === 'correct') icon = '✓';
    else if (res.outcome === 'incorrect') icon = '✗';
    else if (res.outcome === 'self-assessment') icon = '📝';
    else if (res.outcome === 'invalid-input') icon = '⚠';

    let detailsHtml = '';
    if (res.fieldResults && res.outcome !== 'invalid-input') {
      detailsHtml = `<ul class="iq-num-breakdown">${res.fieldResults
        .map(
          (fr) => `
          <li class="${fr.isCorrect ? 'is-ok' : 'is-bad'}">
            <span>${fr.isCorrect ? '✓' : '✗'}</span>
            <span>القيمة المدخلة: <bdi dir="ltr"><strong>${escapeHtml(fr.rawInput)} ${escapeHtml(fr.unit)}</strong></bdi></span>
            <span>— المتوقعة: <bdi dir="ltr"><strong>${fr.expected} ${escapeHtml(fr.unit)}</strong> (±${Number(fr.tolerance.toPrecision(2))} ${escapeHtml(fr.unit)})</bdi></span>
          </li>`
        )
        .join('')}</ul>`;
    }

    feedbackEl.innerHTML = `
      <div class="iq-feedback-head">
        <span class="iq-feedback-icon" aria-hidden="true">${icon}</span>
        <strong>${escapeHtml(heading)}</strong>
      </div>
      ${detailsHtml}
    `;

    if (res.outcome === 'correct' || res.outcome === 'incorrect') {
      highlightChoiceEvaluation(res);
      setSolutionVisible(true);
      if (retryBtn) retryBtn.hidden = false;
      updateCardStateAttr(res.outcome);
    } else if (res.outcome === 'self-assessment') {
      setSolutionVisible(true);
      if (selfAssessWrap) selfAssessWrap.hidden = false;
      if (retryBtn) retryBtn.hidden = false;
      updateCardStateAttr('revealed');
    }
  }

  function clearFeedback() {
    if (feedbackEl) {
      feedbackEl.hidden = true;
      feedbackEl.innerHTML = '';
      delete feedbackEl.dataset.outcome;
    }
    if (selfAssessWrap) selfAssessWrap.hidden = true;
    clearChoiceHighlights();
  }

  function resetLocalInput() {
    cardEl.querySelectorAll<HTMLInputElement>('input[type="radio"], input[type="checkbox"][data-choice-input]').forEach((i) => {
      i.checked = false;
      i.closest('.iq-choice')?.classList.remove('is-selected', 'is-correct', 'is-incorrect', 'is-expected');
    });
    cardEl.querySelectorAll<HTMLInputElement>('input[data-num-field]').forEach((i) => {
      i.value = '';
    });
    cardEl.querySelectorAll<HTMLTextAreaElement>('textarea[data-short-input]').forEach((ta) => {
      ta.value = '';
    });
    clearFeedback();
    setSolutionVisible(false);
    if (retryBtn) retryBtn.hidden = true;
    updateCardStateAttr('unanswered');
  }

  function syncFromStore(store: ProgressStoreState, mode: 'study' | 'exam' | 'review' = getQuizMode()) {
    if (config!.questionType === 'incomplete-source') {
      updateCardStateAttr('incomplete-source');
      return;
    }
    const entry = store.questions[qid];
    if (!entry) {
      if (mode !== 'exam') {
        updateCardStateAttr('unanswered');
      }
      return;
    }

    // In active unsubmitted Exam Mode, do NOT reveal previous Study answers or solutions!
    if (mode === 'exam' && !isExamSubmitted()) {
      return;
    }

    if (entry.selectedAnswer !== null) {
      if (config!.questionType === 'mcq' || config!.questionType === 'true-false') {
        applySubmissionVisual({ selectedKey: String(entry.selectedAnswer) });
      } else if (config!.questionType === 'multi-select' && Array.isArray(entry.selectedAnswer)) {
        applySubmissionVisual({ selectedKeys: entry.selectedAnswer });
      } else if (
        config!.questionType === 'numerical' &&
        typeof entry.selectedAnswer === 'object' &&
        !Array.isArray(entry.selectedAnswer)
      ) {
        applySubmissionVisual({ numericalValues: entry.selectedAnswer });
      } else if (config!.questionType === 'short-answer' && typeof entry.selectedAnswer === 'string') {
        applySubmissionVisual({ textAnswer: entry.selectedAnswer });
      }
    }

    if (entry.answered && (entry.status === 'correct' || entry.status === 'incorrect')) {
      const sub = getSubmission();
      const res = validateQuestionSubmission(config!, sub);
      if (res.outcome === 'correct' || res.outcome === 'incorrect') {
        showFeedback(res);
      } else {
        updateCardStateAttr(entry.status);
        setSolutionVisible(true);
      }
      if (retryBtn) retryBtn.hidden = false;
    } else if (entry.status === 'understood' || entry.status === 'needs-review') {
      updateCardStateAttr(entry.status);
      setSolutionVisible(true);
      if (selfAssessWrap) selfAssessWrap.hidden = false;
      if (retryBtn) retryBtn.hidden = false;
    } else if (entry.solutionRevealed) {
      updateCardStateAttr('revealed');
      setSolutionVisible(true);
    }
  }

  // Choice change listeners (for immediate selection styling + Exam Mode tracking)
  cardEl.addEventListener('change', (e) => {
    const target = e.target as HTMLElement | null;
    if (target instanceof HTMLInputElement && (target.type === 'radio' || target.dataset.choiceInput !== undefined)) {
      if (target.type === 'radio') {
        cardEl.querySelectorAll('.iq-choice').forEach((c) => c.classList.remove('is-selected'));
        target.closest('.iq-choice')?.classList.add('is-selected');
      } else {
        target.closest('.iq-choice')?.classList.toggle('is-selected', target.checked);
      }
      if (cardEl.dataset.qState === 'unanswered' || getQuizMode() === 'exam') {
        updateCardStateAttr('selected');
      }
      cardEl.dispatchEvent(new CustomEvent('phy211:card-selection-changed', { bubbles: true, detail: { qid } }));
    }
  });

  cardEl.addEventListener('input', (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.matches('input[data-num-field], textarea[data-short-input]')) {
      if (getQuizMode() === 'exam') {
        const sub = getSubmission();
        const hasVal =
          (sub.textAnswer && sub.textAnswer.trim().length > 0) ||
          (sub.numericalValues && Object.values(sub.numericalValues).some((v) => v.trim().length > 0));
        updateCardStateAttr(hasVal ? 'selected' : 'unanswered');
        cardEl.dispatchEvent(new CustomEvent('phy211:card-selection-changed', { bubbles: true, detail: { qid } }));
      }
    }
  });

  // Allow Enter key inside numerical inputs to submit in Study Mode
  cardEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.target as HTMLElement)?.matches('input[data-num-field]')) {
      if (getQuizMode() !== 'exam') {
        e.preventDefault();
        checkBtn?.click();
      }
    }
  });

  // Check Answer button
  checkBtn?.addEventListener('click', () => {
    const sub = getSubmission();
    const res = validateQuestionSubmission(config!, sub);
    showFeedback(res);

    if (res.outcome === 'correct' || res.outcome === 'incorrect') {
      const selectedPayload =
        config!.questionType === 'mcq' || config!.questionType === 'true-false'
          ? sub.selectedKey ?? null
          : config!.questionType === 'multi-select'
          ? sub.selectedKeys ?? []
          : config!.questionType === 'numerical'
          ? sub.numericalValues ?? {}
          : sub.textAnswer ?? '';

      recordQuestionAttempt(qid, {
        selectedAnswer: selectedPayload,
        status: res.outcome,
        solutionRevealed: true,
      });
    } else if (res.outcome === 'self-assessment') {
      recordQuestionAttempt(qid, {
        selectedAnswer: sub.textAnswer ?? '',
        status: 'needs-review',
        solutionRevealed: true,
      });
    }
  });

  // Self-assessment buttons for short-answer questions
  understoodBtn?.addEventListener('click', () => {
    markSelfAssessmentStatus(qid, 'understood');
    updateCardStateAttr('understood');
    understoodBtn.classList.add('btn-primary');
    needsReviewBtn?.classList.remove('btn-primary');
  });

  needsReviewBtn?.addEventListener('click', () => {
    markSelfAssessmentStatus(qid, 'needs-review');
    updateCardStateAttr('needs-review');
    needsReviewBtn.classList.add('btn-primary');
    understoodBtn?.classList.remove('btn-primary');
  });

  // Retry button (clears UI state so student can attempt again while keeping attempt history count!)
  retryBtn?.addEventListener('click', () => {
    resetLocalInput();
    const firstInput = cardEl.querySelector<HTMLElement>('input, textarea');
    firstInput?.focus();
  });

  // Show/Hide Solution button (allowed without requiring a correct answer for revision!)
  revealBtn?.addEventListener('click', () => {
    if (!solutionEl) return;
    const willOpen = solutionEl.hidden;
    setSolutionVisible(willOpen);
    if (willOpen) {
      markSolutionRevealed(qid);
      if (cardEl.dataset.qState === 'unanswered' || cardEl.dataset.qState === 'selected') {
        updateCardStateAttr('revealed');
      }
    }
  });

  const api: HydratedCard = {
    el: cardEl,
    qid,
    config,
    getSubmission,
    applySubmissionVisual,
    showFeedback,
    clearFeedback,
    setSolutionVisible,
    resetLocalInput,
    syncFromStore,
  };

  hydratedCards.set(cardEl, api);
  api.syncFromStore(loadProgressStore());
  return api;
}

/**
 * Hydrate an AssignmentQuiz container (Study / Exam / Review modes, Q-grid nav,
 * Previous/Next, Exam submission & score summary, Retry Incorrect Questions).
 */
function hydrateAssignmentQuiz(quizEl: HTMLElement) {
  if (quizEl.dataset.quizHydrated === 'true') return;
  quizEl.dataset.quizHydrated = 'true';

  const cardEls = Array.from(quizEl.querySelectorAll<HTMLElement>('[data-interactive-question]'));
  const cards = cardEls.map((el) => hydrateQuestionCard(el)).filter((c): c is HydratedCard => Boolean(c));
  if (cards.length === 0) return;

  const modeBtns = Array.from(quizEl.querySelectorAll<HTMLButtonElement>('[data-quiz-mode-btn]'));
  const viewBtns = Array.from(quizEl.querySelectorAll<HTMLButtonElement>('[data-quiz-view-btn]'));
  const navBtns = Array.from(quizEl.querySelectorAll<HTMLButtonElement>('[data-qnav-idx]'));
  const prevBtn = quizEl.querySelector<HTMLButtonElement>('[data-quiz-prev]');
  const nextBtn = quizEl.querySelector<HTMLButtonElement>('[data-quiz-next]');
  const submitExamBtn = quizEl.querySelector<HTMLButtonElement>('[data-quiz-submit-exam]');
  const retryIncorrectBtn = quizEl.querySelector<HTMLButtonElement>('[data-quiz-retry-incorrect]');
  const restartExamBtn = quizEl.querySelector<HTMLButtonElement>('[data-quiz-restart-exam]');
  const examBanner = quizEl.querySelector<HTMLElement>('[data-quiz-exam-banner]');
  const examResultsEl = quizEl.querySelector<HTMLElement>('[data-quiz-exam-results]');
  const reviewBarEl = quizEl.querySelector<HTMLElement>('[data-quiz-review-bar]');
  const reviewFilterBtns = Array.from(quizEl.querySelectorAll<HTMLButtonElement>('[data-review-filter]'));
  const pagerInfoEl = quizEl.querySelector<HTMLElement>('[data-quiz-pager-info]');
  const pagerBarEl = quizEl.querySelector<HTMLElement>('[data-quiz-pager]');

  let currentMode: 'study' | 'exam' | 'review' = 'study';
  let viewLayout: 'single' | 'all' = (quizEl.dataset.defaultView as 'single' | 'all') || 'single';
  let currentIndex = 0;
  let reviewFilter: 'all' | 'incorrect' | 'unanswered' = 'all';
  let activeIndices: number[] = cards.map((_, i) => i);
  let examSubmitted = false;
  let examResultsMap = new Map<string, QuestionValidationResult>();

  function getVisibleCardsCount(): number {
    return activeIndices.length;
  }

  function applyVisibility() {
    if (activeIndices.length === 0) {
      cards.forEach((c) => (c.el.hidden = true));
      if (pagerInfoEl) pagerInfoEl.textContent = 'لا توجد أسئلة مطابقة للتصفية الحالية';
      return;
    }

    if (currentIndex >= activeIndices.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = 0;

    if (viewLayout === 'single') {
      const shownIdx = activeIndices[currentIndex];
      cards.forEach((c, idx) => {
        c.el.hidden = idx !== shownIdx;
      });
      if (pagerBarEl) pagerBarEl.hidden = false;
      if (pagerInfoEl) {
        pagerInfoEl.textContent = `السؤال ${currentIndex + 1} من ${activeIndices.length}`;
      }
      if (prevBtn) prevBtn.disabled = currentIndex <= 0;
      if (nextBtn) nextBtn.disabled = currentIndex >= activeIndices.length - 1;
    } else {
      const activeSet = new Set(activeIndices);
      cards.forEach((c, idx) => {
        c.el.hidden = !activeSet.has(idx);
      });
      if (pagerBarEl) pagerBarEl.hidden = true;
    }

    // Highlight active Q-nav button
    const activeOriginalIdx = activeIndices[currentIndex];
    navBtns.forEach((btn, idx) => {
      const isInScope = activeIndices.includes(idx);
      btn.hidden = !isInScope;
      btn.classList.toggle('is-current', viewLayout === 'single' && idx === activeOriginalIdx);
      btn.setAttribute('aria-current', viewLayout === 'single' && idx === activeOriginalIdx ? 'step' : 'false');
    });
  }

  function refreshNavStatuses() {
    const store = loadProgressStore();
    navBtns.forEach((btn, idx) => {
      const card = cards[idx];
      if (!card) return;
      const iconSpan = btn.querySelector<HTMLElement>('[data-qnav-icon]');
      let state = 'unanswered';
      let icon = '○';
      let ariaStatus = 'لم يُجب';

      if (currentMode === 'exam' && !examSubmitted) {
        const sub = card.getSubmission();
        const hasAnswer =
          Boolean(sub.selectedKey) ||
          (sub.selectedKeys && sub.selectedKeys.length > 0) ||
          (sub.textAnswer && sub.textAnswer.trim().length > 0) ||
          (sub.numericalValues && Object.values(sub.numericalValues).some((v) => v.trim().length > 0));
        if (hasAnswer) {
          state = 'selected';
          icon = '●';
          ariaStatus = 'تم اختيار إجابة';
        }
      } else if (currentMode === 'exam' && examSubmitted) {
        const res = examResultsMap.get(card.qid);
        if (res?.outcome === 'correct') {
          state = 'correct';
          icon = '✓';
          ariaStatus = 'إجابة صحيحة';
        } else if (res?.outcome === 'incorrect') {
          state = 'incorrect';
          icon = '✗';
          ariaStatus = 'إجابة خاطئة';
        } else if (res?.outcome === 'self-assessment') {
          state = 'selected';
          icon = '📝';
          ariaStatus = 'مراجعة ذاتية';
        }
      } else {
        const entry = store.questions[card.qid];
        if (entry?.status === 'correct' || entry?.status === 'understood') {
          state = 'correct';
          icon = '✓';
          ariaStatus = 'إجابة صحيحة';
        } else if (entry?.status === 'incorrect' || entry?.status === 'needs-review') {
          state = 'incorrect';
          icon = '✗';
          ariaStatus = 'إجابة خاطئة أو تحتاج مراجعة';
        }
      }

      btn.dataset.qnavState = state;
      if (iconSpan) iconSpan.textContent = icon;
      btn.setAttribute('aria-label', `${btn.dataset.qnavLabel || `Q${idx + 1}`} — ${ariaStatus}`);
    });
  }

  function applyMode(mode: 'study' | 'exam' | 'review') {
    currentMode = mode;
    quizEl.dataset.quizMode = mode;
    examSubmitted = false;
    quizEl.dataset.examSubmitted = 'false';
    examResultsMap.clear();

    modeBtns.forEach((b) => {
      const active = b.dataset.quizModeBtn === mode;
      b.classList.toggle('btn-primary', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (examBanner) examBanner.hidden = mode !== 'exam';
    if (examResultsEl) examResultsEl.hidden = true;
    if (reviewBarEl) reviewBarEl.hidden = mode !== 'review';

    const store = loadProgressStore();

    if (mode === 'exam') {
      // Fresh unspoiled exam attempt: hide solutions, check buttons, retry buttons, clear selections
      activeIndices = cards.map((_, i) => i);
      currentIndex = 0;
      cards.forEach((c) => {
        c.resetLocalInput();
        const checkBtn = c.el.querySelector<HTMLButtonElement>('[data-q-check]');
        const revealBtn = c.el.querySelector<HTMLButtonElement>('[data-q-reveal]');
        const retryBtn = c.el.querySelector<HTMLButtonElement>('[data-q-retry]');
        if (checkBtn) checkBtn.hidden = true;
        if (revealBtn) revealBtn.hidden = true;
        if (retryBtn) retryBtn.hidden = true;
      });
    } else if (mode === 'review') {
      // Restore stored states & allow filtering incorrect / unanswered
      cards.forEach((c) => {
        const checkBtn = c.el.querySelector<HTMLButtonElement>('[data-q-check]');
        const revealBtn = c.el.querySelector<HTMLButtonElement>('[data-q-reveal]');
        if (checkBtn) checkBtn.hidden = false;
        if (revealBtn) revealBtn.hidden = false;
        c.resetLocalInput();
        c.syncFromStore(store, 'review');
      });
      applyReviewFilter(reviewFilter);
    } else {
      // Study mode: immediate feedback & unlimited retries
      activeIndices = cards.map((_, i) => i);
      cards.forEach((c) => {
        const checkBtn = c.el.querySelector<HTMLButtonElement>('[data-q-check]');
        const revealBtn = c.el.querySelector<HTMLButtonElement>('[data-q-reveal]');
        if (checkBtn) checkBtn.hidden = false;
        if (revealBtn) revealBtn.hidden = false;
        c.resetLocalInput();
        c.syncFromStore(store, 'study');
      });
    }

    refreshNavStatuses();
    applyVisibility();
  }

  function applyReviewFilter(filter: 'all' | 'incorrect' | 'unanswered') {
    reviewFilter = filter;
    reviewFilterBtns.forEach((b) => {
      const active = b.dataset.reviewFilter === filter;
      b.classList.toggle('btn-primary', active);
    });
    const store = loadProgressStore();
    activeIndices = [];
    cards.forEach((c, idx) => {
      const entry = store.questions[c.qid];
      if (filter === 'all') activeIndices.push(idx);
      else if (filter === 'incorrect' && (entry?.status === 'incorrect' || entry?.status === 'needs-review')) {
        activeIndices.push(idx);
      } else if (filter === 'unanswered' && (!entry || !entry.answered || entry.status === 'unanswered')) {
        activeIndices.push(idx);
      }
    });
    currentIndex = 0;
    applyVisibility();
  }

  // Mode buttons
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.quizModeBtn;
      if (m === 'study' || m === 'exam' || m === 'review') applyMode(m);
    });
  });

  // View layout buttons (Single vs All)
  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.quizViewBtn;
      if (v === 'single' || v === 'all') {
        viewLayout = v;
        viewBtns.forEach((b) => b.classList.toggle('btn-primary', b.dataset.quizViewBtn === v));
        applyVisibility();
      }
    });
  });

  // Review filter buttons
  reviewFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.reviewFilter;
      if (f === 'all' || f === 'incorrect' || f === 'unanswered') applyReviewFilter(f);
    });
  });

  // Question grid navigation
  navBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const pos = activeIndices.indexOf(idx);
      if (pos >= 0) {
        currentIndex = pos;
        if (viewLayout === 'single') {
          applyVisibility();
          cards[idx]?.el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          cards[idx]?.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Prev / Next buttons
  prevBtn?.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      applyVisibility();
      quizEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (currentIndex < getVisibleCardsCount() - 1) {
      currentIndex++;
      applyVisibility();
      quizEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Submit Exam button
  submitExamBtn?.addEventListener('click', () => {
    examSubmitted = true;
    quizEl.dataset.examSubmitted = 'true';
    examResultsMap.clear();

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    let selfAssessCount = 0;
    const incorrectIndices: number[] = [];

    for (const idx of activeIndices) {
      const card = cards[idx];
      const sub = card.getSubmission();
      const res = validateQuestionSubmission(card.config, sub);
      examResultsMap.set(card.qid, res);

      const revealBtn = card.el.querySelector<HTMLButtonElement>('[data-q-reveal]');
      if (revealBtn) revealBtn.hidden = false;

      if (res.outcome === 'invalid-input') {
        unansweredCount++;
        incorrectIndices.push(idx);
        card.setSolutionVisible(true);
      } else if (res.outcome === 'correct') {
        correctCount++;
        card.showFeedback(res);
        recordQuestionAttempt(card.qid, {
          selectedAnswer:
            sub.selectedKey ?? sub.selectedKeys ?? sub.numericalValues ?? sub.textAnswer ?? null,
          status: 'correct',
          solutionRevealed: true,
        });
      } else if (res.outcome === 'incorrect') {
        incorrectCount++;
        incorrectIndices.push(idx);
        card.showFeedback(res);
        recordQuestionAttempt(card.qid, {
          selectedAnswer:
            sub.selectedKey ?? sub.selectedKeys ?? sub.numericalValues ?? sub.textAnswer ?? null,
          status: 'incorrect',
          solutionRevealed: true,
        });
      } else if (res.outcome === 'self-assessment') {
        selfAssessCount++;
        card.showFeedback(res);
        recordQuestionAttempt(card.qid, {
          selectedAnswer: sub.textAnswer ?? '',
          status: 'needs-review',
          solutionRevealed: true,
        });
      }
    }

    const totalExam = activeIndices.length;
    const autoGradable = totalExam - selfAssessCount;
    const scorePct = autoGradable > 0 ? Math.round((correctCount / autoGradable) * 100) : 0;

    if (examBanner) examBanner.hidden = true;
    if (examResultsEl) {
      examResultsEl.hidden = false;
      const scoreVal = examResultsEl.querySelector('[data-exam-score-val]');
      const scoreBreakdown = examResultsEl.querySelector('[data-exam-score-breakdown]');
      if (scoreVal) {
        scoreVal.textContent = `${correctCount} / ${autoGradable} (${scorePct}%)`;
      }
      if (scoreBreakdown) {
        scoreBreakdown.textContent = `صحيح: ${correctCount} • خطأ: ${incorrectCount} • غير مجاب: ${unansweredCount}${
          selfAssessCount > 0 ? ` • مراجعة ذاتية: ${selfAssessCount}` : ''
        }`;
      }
      if (retryIncorrectBtn) {
        retryIncorrectBtn.hidden = incorrectIndices.length === 0;
        retryIncorrectBtn.dataset.incorrectList = incorrectIndices.join(',');
      }
    }

    // Switch to all-questions view so student can review every explanation easily
    viewLayout = 'all';
    viewBtns.forEach((b) => b.classList.toggle('btn-primary', b.dataset.quizViewBtn === 'all'));
    refreshNavStatuses();
    applyVisibility();
    examResultsEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // Retry Incorrect Questions
  retryIncorrectBtn?.addEventListener('click', () => {
    const rawList = retryIncorrectBtn.dataset.incorrectList || '';
    const parsed = rawList
      .split(',')
      .map((s) => Number(s))
      .filter((n) => Number.isInteger(n) && n >= 0 && n < cards.length);
    if (parsed.length === 0) return;

    examSubmitted = false;
    quizEl.dataset.examSubmitted = 'false';
    examResultsMap.clear();
    if (examBanner) examBanner.hidden = false;
    if (examResultsEl) examResultsEl.hidden = true;

    activeIndices = parsed;
    currentIndex = 0;
    viewLayout = 'single';
    viewBtns.forEach((b) => b.classList.toggle('btn-primary', b.dataset.quizViewBtn === 'single'));

    for (const idx of activeIndices) {
      const c = cards[idx];
      c.resetLocalInput();
      const checkBtn = c.el.querySelector<HTMLButtonElement>('[data-q-check]');
      const revealBtn = c.el.querySelector<HTMLButtonElement>('[data-q-reveal]');
      if (checkBtn) checkBtn.hidden = true;
      if (revealBtn) revealBtn.hidden = true;
    }

    refreshNavStatuses();
    applyVisibility();
  });

  // Restart full exam
  restartExamBtn?.addEventListener('click', () => applyMode('exam'));

  // Listen for selection changes inside Exam Mode
  quizEl.addEventListener('phy211:card-selection-changed', () => {
    refreshNavStatuses();
  });

  window.addEventListener('phy211:progress-updated', () => {
    refreshNavStatuses();
  });

  // Initial render
  const urlMode = new URLSearchParams(window.location.search).get('mode');
  if (urlMode === 'exam' || urlMode === 'review') {
    applyMode(urlMode);
  } else {
    applyMode('study');
  }
}

/**
 * Update all progress widgets, per-assignment summary bars, and sidebar counters.
 */
export function updateAllProgressWidgets(store: ProgressStoreState = loadProgressStore()) {
  // 1. Progress bars with explicit question ID list ([data-qprogress-ids])
  document.querySelectorAll<HTMLElement>('[data-qprogress-widget]').forEach((widget) => {
    const idsAttr = widget.dataset.qprogressIds || '';
    const ids = idsAttr ? idsAttr.split(',').filter(Boolean) : [];
    const stats = computeProgressStats(ids, store);

    const answeredEl = widget.querySelector('[data-qp-answered]');
    const accuracyEl = widget.querySelector('[data-qp-accuracy]');
    const pctEl = widget.querySelector('[data-qp-pct]');
    const fillEl = widget.querySelector<HTMLElement>('[data-qp-fill]');
    const barEl = widget.querySelector<HTMLElement>('[role="progressbar"]');
    const badgeEl = widget.querySelector<HTMLElement>('[data-qp-complete-badge]');

    if (answeredEl) answeredEl.textContent = `${stats.answered} / ${stats.total} مُجاب`;
    if (accuracyEl) {
      accuracyEl.textContent =
        stats.answered > 0
          ? `الدقة: ${stats.accuracyPct}% (✓ ${stats.correct + stats.understood} | ✗ ${stats.incorrect + stats.needsReview})`
          : 'لم تبدأ بعد';
    }
    if (pctEl) pctEl.textContent = `${stats.completionPct}%`;
    if (fillEl) fillEl.style.width = `${stats.completionPct}%`;
    if (barEl) barEl.setAttribute('aria-valuenow', String(stats.completionPct));
    if (badgeEl) badgeEl.hidden = !stats.isCompleted;
  });

  // 2. Sidebar global counter (counts only the 114 canonical assignment entries)
  const bankAnsweredCount = Object.values(store.questions).filter(
    (q) => q.answered && !q.questionId.startsWith('exam-practice-')
  ).length;
  document.querySelectorAll('[data-progress-q-summary]').forEach((el) => {
    el.textContent = `${bankAnsweredCount} / 114 سؤالاً`;
  });

  // 3. Index table row status badges ([data-index-status-qid])
  document.querySelectorAll<HTMLElement>('[data-index-status-qid]').forEach((cell) => {
    const qid = cell.dataset.indexStatusQid || '';
    const entry = store.questions[qid];
    if (!entry || !entry.answered) {
      cell.textContent = '○ لم يُجب';
      cell.dataset.state = 'unanswered';
    } else if (entry.status === 'correct' || entry.status === 'understood') {
      cell.textContent = '✓ صحيح';
      cell.dataset.state = 'correct';
    } else {
      cell.textContent = '✗ خطأ';
      cell.dataset.state = 'incorrect';
    }
  });

  // 4. Sync bank filter data attributes ([data-bank-item])
  document.querySelectorAll<HTMLElement>('[data-bank-item]').forEach((wrap) => {
    const qid = wrap.dataset.qid || '';
    const entry = store.questions[qid];
    if (!entry || !entry.answered) {
      wrap.dataset.progressState = 'unanswered';
    } else if (entry.status === 'correct' || entry.status === 'understood') {
      wrap.dataset.progressState = 'correct';
    } else {
      wrap.dataset.progressState = 'incorrect';
    }
  });
}

function setupResetConfirmationModal() {
  const modal = document.getElementById('phy211-reset-progress-dialog') as HTMLDialogElement | null;
  if (!modal) return;
  const confirmBtn = modal.querySelector<HTMLButtonElement>('[data-confirm-reset-yes]');
  const cancelBtn = modal.querySelector<HTMLButtonElement>('[data-confirm-reset-no]');
  const msgEl = modal.querySelector<HTMLElement>('[data-confirm-reset-msg]');

  let pendingScopeIds: string[] | undefined;

  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>(
      '[data-open-reset-progress]'
    );
    if (!trigger) return;
    const scopeStr = trigger.dataset.resetScopeIds || '';
    pendingScopeIds = scopeStr ? scopeStr.split(',').filter(Boolean) : undefined;
    if (msgEl) {
      msgEl.textContent = pendingScopeIds
        ? 'هل تريد بالتأكيد مسح تقدمك المحلي وإجاباتك لهذا القسم فقط؟ لا يمكن التراجع عن هذا الإجراء.'
        : 'هل تريد بالتأكيد إعادة ضبط كامل تقدمك المحلي (المحاضرات وإجابات الأسئلة) على هذا المتصفح؟';
    }
    modal.showModal();
  });

  cancelBtn?.addEventListener('click', () => modal.close());

  confirmBtn?.addEventListener('click', () => {
    resetAllProgress({
      resetLectures: !pendingScopeIds,
      resetQuestions: true,
      questionIds: pendingScopeIds,
    });
    // Reset visual state of affected cards on page
    hydratedCards.forEach((card) => {
      if (!pendingScopeIds || pendingScopeIds.includes(card.qid)) {
        card.resetLocalInput();
      }
    });
    updateAllProgressWidgets();
    modal.close();
  });
}

function handleLegacyHashRedirect() {
  const hash = window.location.hash.slice(1);
  if (!hash) return;
  if (document.getElementById(hash)) return;
  const legacyMatch = document.querySelector<HTMLElement>(`[data-legacy-id="${CSS.escape(hash)}"]`);
  if (legacyMatch) {
    legacyMatch.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

let initialized = false;

export function initQuestionEngine() {
  if (initialized) return;
  initialized = true;

  // Hydrate quizzes first (which hydrate their nested cards)
  document.querySelectorAll<HTMLElement>('[data-assignment-quiz]').forEach((quizEl) => {
    hydrateAssignmentQuiz(quizEl);
  });

  // Hydrate standalone interactive question cards (e.g., on Lecture pages & Question Bank)
  document.querySelectorAll<HTMLElement>('[data-interactive-question]').forEach((cardEl) => {
    hydrateQuestionCard(cardEl);
  });

  setupResetConfirmationModal();
  updateAllProgressWidgets();
  handleLegacyHashRedirect();

  window.addEventListener('phy211:progress-updated', () => {
    const store = loadProgressStore();
    updateAllProgressWidgets(store);
    // Keep duplicate appearances on the same page in sync
    hydratedCards.forEach((card) => {
      const quizEl = card.el.closest<HTMLElement>('[data-assignment-quiz]');
      if (quizEl?.dataset.quizMode === 'exam' && quizEl.dataset.examSubmitted !== 'true') return;
      // Don't clobber active typing
      if (card.el.contains(document.activeElement)) return;
      card.syncFromStore(store);
    });
  });

  window.addEventListener('storage', (e) => {
    if (e.key === 'phy211-question-progress-v2') {
      const store = loadProgressStore();
      updateAllProgressWidgets(store);
      hydratedCards.forEach((card) => card.syncFromStore(store));
    }
  });
}
