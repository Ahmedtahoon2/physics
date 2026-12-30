import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  computeResultantForce,
  resolveForceComponents,
  sumForceVectors,
} from '../src/lib/vector-math.ts';
import {
  parseNumericalInput,
  validateQuestionSubmission,
  type QuestionValidationConfig,
} from '../src/lib/question-validation.ts';
import {
  computeProgressStats,
  loadProgressStore,
  markSelfAssessmentStatus,
  QUESTION_PROGRESS_KEY,
  recordQuestionAttempt,
  resetAllProgress,
  type StorageLike,
} from '../src/lib/question-progress.ts';

function approx(actual: number | null, expected: number, eps = 1e-3, msg = '') {
  assert.notEqual(actual, null, `Expected number near ${expected}, got null. ${msg}`);
  assert.ok(
    Math.abs((actual as number) - expected) <= eps,
    `Expected ${actual} to be within ${eps} of ${expected}. ${msg}`
  );
}

// ============================================================================
// PART 10.1 — Vector Formula & Quadrant Tests (θ vs Φ)
// ============================================================================

test('Vector resolution uses Fx = F cos(θ) and Fy = F sin(θ)', () => {
  const r30 = resolveForceComponents(10, 30);
  approx(r30.fx, 10 * Math.cos(Math.PI / 6), 1e-6);
  approx(r30.fy, 5, 1e-6);

  const r150 = resolveForceComponents(20, 150);
  assert.ok(r150.fx < 0, 'Q2 Fx must be negative');
  assert.ok(r150.fy > 0, 'Q2 Fy must be positive');
  approx(r150.fx, -20 * Math.cos(Math.PI / 6), 1e-6);
  approx(r150.fy, 10, 1e-6);

  const r225 = resolveForceComponents(10, 225);
  assert.ok(r225.fx < 0 && r225.fy < 0, 'Q3 Fx and Fy must both be negative');
});

test('Resultant magnitude F = sqrt(Fx^2 + Fy^2) and Φ = atan2(Fy, Fx) across all 4 quadrants', () => {
  // Q1: (+3, +4)
  const q1 = computeResultantForce(3, 4);
  approx(q1.magnitude, 5);
  approx(q1.phiDeg, 53.1301, 1e-2);
  approx(q1.phiNormalizedDeg, 53.1301, 1e-2);
  assert.equal(q1.quadrant, 'Q1');

  // Q2: (-3, +4) — atan(-4/3) = -53.13°, atan2(4, -3) = +126.87°
  const q2 = computeResultantForce(-3, 4);
  approx(q2.magnitude, 5);
  approx(q2.phiDeg, 126.8699, 1e-2);
  approx(q2.phiNormalizedDeg, 126.8699, 1e-2);
  approx(q2.atanRawDeg, -53.1301, 1e-2);
  assert.equal(q2.quadrant, 'Q2');

  // Q3: (-3, -4) — atan(4/3) = +53.13°, atan2(-4, -3) = -126.87° (or 233.13°)
  const q3 = computeResultantForce(-3, -4);
  approx(q3.magnitude, 5);
  approx(q3.phiDeg, -126.8699, 1e-2);
  approx(q3.phiNormalizedDeg, 233.1301, 1e-2);
  approx(q3.atanRawDeg, 53.1301, 1e-2);
  assert.equal(q3.quadrant, 'Q3');

  // Q4: (+3, -4) — atan2(-4, 3) = -53.13° (or 306.87°)
  const q4 = computeResultantForce(3, -4);
  approx(q4.magnitude, 5);
  approx(q4.phiDeg, -53.1301, 1e-2);
  approx(q4.phiNormalizedDeg, 306.8699, 1e-2);
  assert.equal(q4.quadrant, 'Q4');
});

test('Resultant angle Φ handles all 4 coordinate axes and zero vector safely', () => {
  const posX = computeResultantForce(7, 0);
  assert.equal(posX.quadrant, '+x-axis');
  approx(posX.phiDeg, 0);

  const negX = computeResultantForce(-7, 0);
  assert.equal(negX.quadrant, '-x-axis');
  approx(negX.phiDeg, 180);

  const posY = computeResultantForce(0, 5);
  assert.equal(posY.quadrant, '+y-axis');
  approx(posY.phiDeg, 90);
  assert.equal(posY.atanRawDeg, null);

  const negY = computeResultantForce(0, -5);
  assert.equal(negY.quadrant, '-y-axis');
  approx(negY.phiDeg, -90);
  approx(negY.phiNormalizedDeg, 270);
  assert.equal(negY.atanRawDeg, null);

  const zero = computeResultantForce(0, 0);
  assert.equal(zero.isZeroVector, true);
  assert.equal(zero.phiDeg, null);
});

test('Superposition of multiple individual forces (θ_i) produces correct resultant (F, Φ)', () => {
  // F1 = 10 N at θ1 = 180° (-10, 0), F2 = 10 N at θ2 = 270° (0, -10) => Q3 (-10, -10), Φ = -135°
  const res = sumForceVectors([
    { F: 10, thetaDeg: 180 },
    { F: 10, thetaDeg: 270 },
  ]);
  approx(res.fx, -10, 1e-6);
  approx(res.fy, -10, 1e-6);
  approx(res.magnitude, Math.SQRT2 * 10, 1e-4);
  approx(res.phiDeg, -135, 1e-4);
  approx(res.phiNormalizedDeg, 225, 1e-4);
  assert.equal(res.quadrant, 'Q3');
});

// ============================================================================
// PART 10.2 — Question Validation Tests (MCQ, Numerical, T/F, Short, Multi, Incomplete)
// ============================================================================

test('Single-choice MCQ validation', () => {
  const cfg: QuestionValidationConfig = {
    id: 'assignment-1-q3',
    questionType: 'mcq',
    correctChoiceKey: 'C',
    answerLabel: 'c. 4 F',
  };
  assert.equal(validateQuestionSubmission(cfg, { selectedKey: null }).outcome, 'invalid-input');
  assert.equal(validateQuestionSubmission(cfg, { selectedKey: 'A' }).outcome, 'incorrect');
  assert.equal(validateQuestionSubmission(cfg, { selectedKey: 'c' }).outcome, 'correct');
});

test('Numerical parsing and tolerance validation (decimal, sci-notation, units, multi-part)', () => {
  approx(parseNumericalInput('40'), 40);
  approx(parseNumericalInput('4e1'), 40);
  approx(parseNumericalInput('4.0E+1'), 40);
  approx(parseNumericalInput('4 × 10^1'), 40);
  approx(parseNumericalInput('40 V'), 40);
  approx(parseNumericalInput('−37°'), -37);
  approx(parseNumericalInput('2.23 x 10^-4'), 2.23e-4, 1e-8);
  assert.equal(parseNumericalInput('not a number'), null);

  const cfg: QuestionValidationConfig = {
    id: 'assignment-4-q20',
    questionType: 'numerical',
    numericalFields: [
      { id: 'voltage', label: 'V', unit: 'V', expected: 40, relativeTolerance: 0.02, absoluteTolerance: 0.5 },
    ],
    answerLabel: '40 V',
  };
  assert.equal(validateQuestionSubmission(cfg, { numericalValues: { voltage: '4e1' } }).outcome, 'correct');
  assert.equal(validateQuestionSubmission(cfg, { numericalValues: { voltage: '40.6 V' } }).outcome, 'correct');
  assert.equal(validateQuestionSubmission(cfg, { numericalValues: { voltage: '55' } }).outcome, 'incorrect');
  assert.equal(validateQuestionSubmission(cfg, { numericalValues: { voltage: '' } }).outcome, 'invalid-input');
});

test('True/False, Multi-Select, Short-Answer (self-assessment), and Incomplete-Source validation', () => {
  // True/False
  const tfCfg: QuestionValidationConfig = {
    id: 'tf-sample',
    questionType: 'true-false',
    correctChoiceKey: 'TRUE',
    answerLabel: 'True',
  };
  assert.equal(validateQuestionSubmission(tfCfg, { selectedKey: 'TRUE' }).outcome, 'correct');
  assert.equal(validateQuestionSubmission(tfCfg, { selectedKey: 'FALSE' }).outcome, 'incorrect');

  // Multi-Select
  const msCfg: QuestionValidationConfig = {
    id: 'ms-sample',
    questionType: 'multi-select',
    correctChoiceKeys: ['A', 'C'],
    answerLabel: 'A, C',
  };
  assert.equal(validateQuestionSubmission(msCfg, { selectedKeys: ['C', 'A'] }).outcome, 'correct');
  assert.equal(validateQuestionSubmission(msCfg, { selectedKeys: ['A'] }).outcome, 'incorrect');
  assert.equal(validateQuestionSubmission(msCfg, { selectedKeys: ['A', 'B', 'C'] }).outcome, 'incorrect');

  // Short-Answer with reasoning -> NEVER falsely auto-graded!
  const saCfg: QuestionValidationConfig = {
    id: 'exam-practice-5',
    questionType: 'short-answer',
    shortAnswer: { requiresSelfAssessment: true, modelAnswer: '0.33 A (counter-clockwise)' },
    answerLabel: '0.33 A',
  };
  const saRes = validateQuestionSubmission(saCfg, { textAnswer: 'I = (6-12)/18 = -0.33 A' });
  assert.equal(saRes.outcome, 'self-assessment');
  assert.equal(saRes.isCorrect, null);

  // Incomplete-source record
  const incCfg: QuestionValidationConfig = {
    id: 'inc-sample',
    questionType: 'incomplete-source',
    answerLabel: '',
  };
  assert.equal(validateQuestionSubmission(incCfg, {}).outcome, 'incomplete-source');
});

// ============================================================================
// PART 5 — Progress Persistence & Resilience Tests
// ============================================================================

function makeMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => (map.has(k) ? map.get(k)! : null),
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k),
  };
}

test('Progress store records attempts, computes accuracy, resets safely, and recovers from corrupt JSON', () => {
  const mem = makeMemoryStorage();

  // Corrupted storage recovery
  mem.setItem(QUESTION_PROGRESS_KEY, '{corrupt json!!!');
  const recovered = loadProgressStore(mem);
  assert.deepEqual(recovered.questions, {});

  recordQuestionAttempt('assignment-1-q1', { selectedAnswer: 'A', status: 'incorrect' }, mem);
  recordQuestionAttempt('assignment-1-q1', { selectedAnswer: 'C', status: 'correct' }, mem);
  recordQuestionAttempt('assignment-1-q2', { selectedAnswer: 'B', status: 'incorrect' }, mem);
  markSelfAssessmentStatus('exam-practice-5', 'understood', mem);

  const state = loadProgressStore(mem);
  assert.equal(state.questions['assignment-1-q1'].attempts, 2);
  assert.equal(state.questions['assignment-1-q1'].status, 'correct');

  const stats = computeProgressStats(['assignment-1-q1', 'assignment-1-q2', 'assignment-1-q3'], state);
  assert.equal(stats.answered, 2);
  assert.equal(stats.correct, 1);
  assert.equal(stats.incorrect, 1);
  assert.equal(stats.completionPct, 67);
  assert.equal(stats.accuracyPct, 50);

  // Scoped reset only clears specified question IDs
  resetAllProgress({ resetLectures: false, resetQuestions: true, questionIds: ['assignment-1-q2'] }, mem);
  const afterScoped = loadProgressStore(mem);
  assert.equal(afterScoped.questions['assignment-1-q2'], undefined);
  assert.equal(afterScoped.questions['assignment-1-q1'].status, 'correct');

  // Full reset clears everything
  resetAllProgress({}, mem);
  const afterFull = loadProgressStore(mem);
  assert.deepEqual(afterFull.questions, {});
});

// ============================================================================
// PART 10.3 — Canonical Data Integrity Check (All 114 + 11)
// ============================================================================

test('All 114 canonical assignment entries have unique stable IDs and valid interactive schemas', () => {
  const raw = JSON.parse(
    fs.readFileSync(path.resolve('src/data/assignments/questions.json'), 'utf8')
  );
  assert.equal(raw.length, 114);
  const ids = new Set(raw.map((q: { id: string }) => q.id));
  assert.equal(ids.size, 114, 'All 114 IDs must be strictly unique');

  // Verify A1 Q8 & A3 Q13 duplicate link without ID conflict
  const a1q8 = raw.find((q: { id: string }) => q.id === 'assignment-1-q8');
  const a3q13 = raw.find((q: { id: string }) => q.id === 'assignment-3-q13');
  assert.ok(a1q8 && a3q13);
  assert.equal(a1q8.duplicateOf, 'assignment-3-q13');
  assert.equal(a3q13.duplicateOf, 'assignment-1-q8');
  assert.equal(a1q8.status, 'derived');
  assert.equal(a3q13.status, 'official');
});
