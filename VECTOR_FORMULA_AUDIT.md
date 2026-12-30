# PHY211 Vector Formula & Angle Convention Audit (`VECTOR_FORMULA_AUDIT.md`)

## 1. Authoritative Mathematical Equations

All Lecture 1 force-component and resultant-vector references across the PHY211 Learning Portal now strictly follow the authoritative mathematical convention:

### Individual Force Components (Angle $\theta$ from $+x$-axis)

$$F_x = F\cos\theta$$

$$F_y = F\sin\theta$$

Where:
- $F$: magnitude of the individual force vector ($\text{N}$).
- $\theta$: angle of the individual force vector measured from the positive $x$-axis ($+x$).
- $F_x, F_y$: horizontal and vertical components whose signs depend on the vector's actual direction (not assumed positive).
- For multiple forces (Superposition Principle): $F_x = \sum F_i\cos\theta_i$ and $F_y = \sum F_i\sin\theta_i$.

### Resultant Force Magnitude & Direction Angle ($\Phi$)

$$F = \sqrt{F_x^2 + F_y^2}$$

$$\Phi = \tan^{-1}\!\left(\frac{F_y}{F_x}\right) \equiv \operatorname{atan2}(F_y, F_x)$$

---

## 2. Explicit Distinction: $\theta$ vs. $\Phi$

| Symbol | Physical Role | Mathematical Usage |
| :---: | :--- | :--- |
| **$\theta$** | Individual force resolution angle (measured from $+x$) | Used to resolve each force into Cartesian components: $F_x = F\cos\theta$, $F_y = F\sin\theta$. |
| **$\Phi$** | Resultant force direction angle (measured from $+x$) | Computed **after** summing all components $(F_x, F_y)$ via $\Phi = \operatorname{atan2}(F_y, F_x)$ or $\tan^{-1}(F_y/F_x)$ with explicit quadrant correction. |

### Defects Found & Corrected
1. **Symbol conflation & lowercase `\phi`:** Previously, Lecture 1 (`src/content/lectures/lecture-01.md`), Lecture 2 Example 2 (`src/content/lectures/lecture-02.md`), Formula Sheet (`formula-3`), and Academic Audit (`src/data/academic-audit.json`) used lowercase `\phi` instead of `\Phi`, omitted the explicit $\Phi = \tan^{-1}(F_y/F_x)$ alongside $\operatorname{atan2}(F_y, F_x)$, and lacked an explicit $\theta$ vs. $\Phi$ contrast.
2. **Missing visual diagram for vector resolution:** Source asset `assets/6.jpg` was excluded from the original PDF/site because it was a low-resolution sketch labeling only $\Phi$ without distinguishing $\theta$ vs. $\Phi$ or quadrant signs. A dedicated, publication-grade, BiDi-isolated inline SVG + interactive quadrant explorer component (`src/components/lecture/VectorResolutionPanel.astro`) is now rendered inside Lecture 1 Section 3.2.
3. **Pedagogical clarification on Lecture 1 Example 2 (hanging spheres):** Added an explicit geometric note explaining why the pendulum tension components take $T_x = T\sin\theta$ and $T_y = T\cos\theta$ **only** because $\theta = 5^\circ$ is measured from the **vertical $y$-axis** in that FBD, whereas the standard positive $x$-axis convention in Section 3.2 is always $F_x = F\cos\theta$, $F_y = F\sin\theta$.
4. **Unrelated formulas preserved untouched:** AC RLC phase angle $\phi$ ($\tan\phi = (X_L - X_C)/R$ in Lecture 9, `formula-39`, `ep-7`, `lm-5`) and Assignment 3 Q30 distractor choices (`\oint \phi \cdot d\vec{A}`) were verified as unrelated to force resultant direction and intentionally preserved unchanged.

---

## 3. All Affected Files & Components Updated

| File | Update Summary |
| :--- | :--- |
| `src/lib/vector-math.ts` | New pure TypeScript vector math engine (`resolveForceComponents`, `computeResultantForce`, `sumForceVectors`) using `Math.atan2(fy, fx)` with complete 4-quadrant, axis, and zero-vector classification. |
| `src/components/lecture/VectorResolutionPanel.astro` | New visual & interactive Lecture 1 component: side-by-side $\theta$ vs. $\Phi$ cards, BiDi-isolated SVG diagrams, 4-quadrant + axes correction table, and interactive Vector & Quadrant Explorer with Q1/Q2/Q3/Q4/axis presets. |
| `src/content/lectures/lecture-01.md` | Corrected Section 3.2 equations ($F_x = F\cos\theta$, $F_y = F\sin\theta$, $F = \sqrt{F_x^2+F_y^2}$, $\Phi = \tan^{-1}(F_y/F_x) \equiv \operatorname{atan2}(F_y, F_x)$), explicit $\theta$ vs. $\Phi$ explanation, quadrant rules, summary item, and Example 2 vertical-angle note. |
| `src/pages/lectures/[slug].astro` | Mounted `<VectorResolutionPanel />` inside Lecture 1 Section 3.2. |
| `src/content/lectures/lecture-02.md` | Updated Example 2 resultant electric-field direction symbol from `\phi` to `\Phi` for consistency with $\theta$ (component angle) vs. $\Phi$ (resultant angle). |
| `src/data/formulas/formulas.json` | Updated `formula-2` and `formula-3` (`محصلة القوى المتجهة`) with full $F_x, F_y, F, \Phi$ equations, $\theta$ vs. $\Phi$ symbols, and quadrant correction conventions. |
| `src/pages/formula-sheet/index.astro` | Added English search keywords (`components fx fy cos sin theta phi atan2 quadrant`), LTR isolation on formula boxes, KaTeX rendering on conventions, and interactive question links. |
| `src/data/last-minute.json` | Updated Warning 1 (`lm-1`) to explicitly cite $F_x = F\cos\theta$, $F_y = F\sin\theta$, $F = \sqrt{F_x^2+F_y^2}$, and $\Phi = \operatorname{atan2}(F_y, F_x)$. |
| `src/data/academic-audit.json` | Updated scientific refinements entry #1 to document the $\theta$ vs. $\Phi$ correction and added `VECTOR_FORMULA_AUDIT.md` & `QUESTION_INTERACTIVITY_AUDIT.md` to external reports. |
| `tests/physics-portal.test.ts` | Automated unit tests covering component resolution, all 4 quadrants, all 4 axes, zero vector, and multi-force superposition. |

---

## 4. Quadrant & Axis Verification Results (`npm test` + Playwright QA)

All cases verified via automated unit tests (`node --test tests/physics-portal.test.ts`) and live browser tests on `/lectures/01-electric-charge-coulombs-law/`:

| Test Case | Input $(F_x, F_y)$ | Expected $F$ | Raw $\tan^{-1}(F_y/F_x)$ | Verified $\Phi = \operatorname{atan2}(F_y, F_x)$ | Normalized $[0^\circ, 360^\circ)$ | Quadrant / Axis | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| First Quadrant | $(+3, +4)$ | $5.00\,\text{N}$ | $+53.13^\circ$ | $+53.13^\circ$ | $53.13^\circ$ | `Q1` | **PASS** |
| Second Quadrant | $(-3, +4)$ | $5.00\,\text{N}$ | $-53.13^\circ$ *(needs $+180^\circ$)* | $+126.87^\circ$ | $126.87^\circ$ | `Q2` | **PASS** |
| Third Quadrant | $(-3, -4)$ | $5.00\,\text{N}$ | $+53.13^\circ$ *(needs $\pm 180^\circ$)* | $-126.87^\circ$ | $233.13^\circ$ | `Q3` | **PASS** |
| Fourth Quadrant | $(+3, -4)$ | $5.00\,\text{N}$ | $-53.13^\circ$ | $-53.13^\circ$ | $306.87^\circ$ | `Q4` | **PASS** |
| Positive $x$-axis | $(+7, 0)$ | $7.00\,\text{N}$ | $0^\circ$ | $0^\circ$ | $0^\circ$ | `+x-axis` | **PASS** |
| Negative $x$-axis | $(-7, 0)$ | $7.00\,\text{N}$ | $0^\circ$ *(needs $+180^\circ$)* | $+180^\circ$ | $180^\circ$ | `-x-axis` | **PASS** |
| Positive $y$-axis | $(0, +5)$ | $5.00\,\text{N}$ | Undefined ($F_x=0$) | $+90^\circ$ | $90^\circ$ | `+y-axis` | **PASS** |
| Negative $y$-axis | $(0, -5)$ | $5.00\,\text{N}$ | Undefined ($F_x=0$) | $-90^\circ$ | $270^\circ$ | `-y-axis` | **PASS** |
| Zero Vector | $(0, 0)$ | $0\,\text{N}$ | Undefined | `null` | `null` | `origin` | **PASS** |
| Superposition ($10\angle 180^\circ + 10\angle 270^\circ$) | $(-10, -10)$ | $14.14\,\text{N}$ | $+45^\circ$ | $-135^\circ$ | $225^\circ$ | `Q3` | **PASS** |
