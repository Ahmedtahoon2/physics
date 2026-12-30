/**
 * PHY211 — Vector Resolution & Resultant Angle Math Engine
 *
 * Authoritative conventions (Lecture 1 — Electric Forces & Vector Components):
 * - Individual force resolution (angle θ measured from the positive x-axis):
 *     Fx = F * cos(θ)
 *     Fy = F * sin(θ)
 * - Resultant force magnitude:
 *     F = sqrt(Fx^2 + Fy^2)
 * - Resultant force direction angle (distinct symbol Φ):
 *     Φ = atan2(Fy, Fx)  (quadrant-safe equivalent of tan^-1(Fy / Fx))
 */

export type VectorQuadrant =
  | 'Q1'
  | 'Q2'
  | 'Q3'
  | 'Q4'
  | '+x-axis'
  | '-x-axis'
  | '+y-axis'
  | '-y-axis'
  | 'origin';

export interface ForceComponentsResult {
  F: number;
  thetaDeg: number;
  fx: number;
  fy: number;
}

export interface ResultantVectorResult {
  fx: number;
  fy: number;
  magnitude: number;
  /** Resultant angle Φ in (-180°, 180°] from atan2(Fy, Fx) */
  phiDeg: number | null;
  /** Resultant angle Φ normalized to [0°, 360°) */
  phiNormalizedDeg: number | null;
  /** Raw calculator tan^-1(Fy / Fx) in (-90°, 90°) when Fx ≠ 0 */
  atanRawDeg: number | null;
  quadrant: VectorQuadrant;
  quadrantLabelAr: string;
  quadrantLabelEn: string;
  correctionNoteAr: string;
  isZeroVector: boolean;
}

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;
const EPS = 1e-12;

function cleanZero(val: number): number {
  return Math.abs(val) < EPS ? 0 : val;
}

/**
 * Resolve an individual force vector of magnitude F at angle θ (measured from +x-axis)
 * into horizontal (Fx) and vertical (Fy) components.
 */
export function resolveForceComponents(F: number, thetaDeg: number): ForceComponentsResult {
  const rad = thetaDeg * DEG_TO_RAD;
  const fx = cleanZero(F * Math.cos(rad));
  const fy = cleanZero(F * Math.sin(rad));
  return { F, thetaDeg, fx, fy };
}

/**
 * Compute resultant magnitude F and quadrant-correct direction angle Φ = atan2(Fy, Fx)
 * from horizontal component Fx and vertical component Fy.
 */
export function computeResultantForce(fxRaw: number, fyRaw: number): ResultantVectorResult {
  const fx = cleanZero(fxRaw);
  const fy = cleanZero(fyRaw);
  const magnitude = cleanZero(Math.hypot(fx, fy));

  if (magnitude === 0) {
    return {
      fx: 0,
      fy: 0,
      magnitude: 0,
      phiDeg: null,
      phiNormalizedDeg: null,
      atanRawDeg: null,
      quadrant: 'origin',
      quadrantLabelAr: 'متجه صفري (نقطة الأصل)',
      quadrantLabelEn: 'Zero Vector (Origin)',
      correctionNoteAr: 'المتجه صفري ($F_x = 0$ و $F_y = 0$) فلا توجد زاوية اتجاه معرّفة.',
      isZeroVector: true,
    };
  }

  const phiDeg = cleanZero(Math.atan2(fy, fx) * RAD_TO_DEG);
  const phiNormalizedDeg = cleanZero(phiDeg < 0 ? phiDeg + 360 : phiDeg);
  const atanRawDeg = fx === 0 ? null : cleanZero(Math.atan(fy / fx) * RAD_TO_DEG);

  let quadrant: VectorQuadrant;
  let quadrantLabelAr: string;
  let quadrantLabelEn: string;
  let correctionNoteAr: string;

  if (fx > 0 && fy === 0) {
    quadrant = '+x-axis';
    quadrantLabelAr = 'على المحور السيني الموجب (+x)';
    quadrantLabelEn = 'Positive x-axis (+x)';
    correctionNoteAr = 'المتجه ينطبق على محور +x؛ الزاوية Φ = 0° مباشرة.';
  } else if (fx < 0 && fy === 0) {
    quadrant = '-x-axis';
    quadrantLabelAr = 'على المحور السيني السالب (−x)';
    quadrantLabelEn = 'Negative x-axis (−x)';
    correctionNoteAr = 'لأن Fx < 0 و Fy = 0 تعطي tan⁻¹(0) = 0° خطأً، ونضيف 180° لتصبح Φ = 180° (تعطيها atan2 مباشرة).';
  } else if (fx === 0 && fy > 0) {
    quadrant = '+y-axis';
    quadrantLabelAr = 'على المحور الصادي الموجب (+y)';
    quadrantLabelEn = 'Positive y-axis (+y)';
    correctionNoteAr = 'المقام Fx = 0 فلا تُستخدم tan⁻¹(Fy/Fx)؛ لأن Fy > 0 تكون Φ = +90° (تعطيها atan2 مباشرة).';
  } else if (fx === 0 && fy < 0) {
    quadrant = '-y-axis';
    quadrantLabelAr = 'على المحور الصادي السالب (−y)';
    quadrantLabelEn = 'Negative y-axis (−y)';
    correctionNoteAr = 'المقام Fx = 0 فلا تُستخدم tan⁻¹(Fy/Fx)؛ لأن Fy < 0 تكون Φ = −90° (أو 270°) وتعطيها atan2 مباشرة.';
  } else if (fx > 0 && fy > 0) {
    quadrant = 'Q1';
    quadrantLabelAr = 'الربع الأول (Q1: Fx > 0, Fy > 0)';
    quadrantLabelEn = 'Quadrant I (Fx > 0, Fy > 0)';
    correctionNoteAr = 'المركبتان موجبتان: ناتج tan⁻¹(Fy/Fx) يقع مباشرة في الربع الأول (لا حاجة لتصحيح).';
  } else if (fx < 0 && fy > 0) {
    quadrant = 'Q2';
    quadrantLabelAr = 'الربع الثاني (Q2: Fx < 0, Fy > 0)';
    quadrantLabelEn = 'Quadrant II (Fx < 0, Fy > 0)';
    correctionNoteAr = 'لأن Fx < 0 و Fy > 0 تعطي الآلة الحاسبة زاوية سالبة من tan⁻¹(Fy/Fx)، فنضيف 180° للانتقال للربع الثاني (atan2 تصححها تلقائياً).';
  } else if (fx < 0 && fy < 0) {
    quadrant = 'Q3';
    quadrantLabelAr = 'الربع الثالث (Q3: Fx < 0, Fy < 0)';
    quadrantLabelEn = 'Quadrant III (Fx < 0, Fy < 0)';
    correctionNoteAr = 'لأن Fx < 0 و Fy < 0 تكون النسبة Fy/Fx موجبة فتعطي tan⁻¹ زاوية في الربع الأول، لذا نضيف 180° (أو نطرح 180° في مدى −180°..180°).';
  } else {
    quadrant = 'Q4';
    quadrantLabelAr = 'الربع الرابع (Q4: Fx > 0, Fy < 0)';
    quadrantLabelEn = 'Quadrant IV (Fx > 0, Fy < 0)';
    correctionNoteAr = 'لأن Fx > 0 و Fy < 0 تقع الزاوية في الربع الرابع (زاوية سالبة من tan⁻¹، أو نضيف 360° للتعبير عنها في مدى 0°..360°).';
  }

  return {
    fx,
    fy,
    magnitude,
    phiDeg,
    phiNormalizedDeg,
    atanRawDeg,
    quadrant,
    quadrantLabelAr,
    quadrantLabelEn,
    correctionNoteAr,
    isZeroVector: false,
  };
}

/**
 * Sum multiple individual forces (each specified by magnitude F and angle θ from +x)
 * and return total components (Fx, Fy) and resultant vector (F, Φ).
 */
export function sumForceVectors(
  forces: Array<{ F: number; thetaDeg: number }>
): ResultantVectorResult {
  let sumFx = 0;
  let sumFy = 0;
  for (const f of forces) {
    const comp = resolveForceComponents(f.F, f.thetaDeg);
    sumFx += comp.fx;
    sumFy += comp.fy;
  }
  return computeResultantForce(sumFx, sumFy);
}
