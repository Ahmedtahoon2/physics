/**
 * Non-destructive, auditable P0 scientific & mathematical refinements applied to
 * the in-memory manuscript text before HTML/KaTeX rendering.
 * Original PHY211_Final_Revision-v2.md remains untouched (read-only).
 * Every transformation here is documented in PHY211_Content_Audit.md.
 */

export function applyScientificRefinements(rawMd) {
  let md = rawMd.replace(/\r\n/g, '\n');

  // === A. Vector Resultant Direction: atan2(Fy, Fx) + quadrant awareness ===
  md = md.replace(
    '| محصلة القوى المتجهة | $F_x = \\sum F \\cos\\theta$, $F_y = \\sum F \\sin\\theta$, $F = \\sqrt{F_x^2 + F_y^2}$ | $\\phi = \\tan^{-1}(F_y / F_x)$ | تعدد الشحنات في المستوى |',
    () =>
      '| محصلة القوى المتجهة | $F_x = \\sum F \\cos\\theta$, $F_y = \\sum F \\sin\\theta$, $F = \\sqrt{F_x^2 + F_y^2}$، $\\phi = \\operatorname{atan2}(F_y, F_x)$ | $F_x, F_y$ ($\\text{N}$)، $\\phi$: الزاوية بالربع الصحيح | تعدد الشحنات في المستوى (يُحدد الربع من إشارتي $F_x, F_y$) |'
  );
  md = md.replace(
    '$$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta, \\qquad F = \\sqrt{F_x^2 + F_y^2}, \\qquad \\phi = \\tan^{-1}\\left(\\frac{F_y}{F_x}\\right)$$',
    () =>
      '$$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta, \\qquad F = \\sqrt{F_x^2 + F_y^2}, \\qquad \\phi = \\operatorname{atan2}(F_y, F_x)$$\n\n*(ملاحظة تحديد الربع: نستخدم $\\operatorname{atan2}(F_y, F_x)$ أو نحدد الربع الصحيح لـ $\\tan^{-1}(F_y/F_x)$ من إشارتي المركبتين $F_x$ و$F_y$ معاً؛ إذا كان $F_x < 0$ نضيف $180^\\circ$).* '
  );
  md = md.replace(
    '$$\\phi = \\tan^{-1}\\left(\\frac{2.5 \\times 10^5}{1.1 \\times 10^5}\\right) \\approx 66^\\circ$$',
    () =>
      '$$\\phi = \\operatorname{atan2}(E_y, E_x) = \\tan^{-1}\\left(\\frac{2.5 \\times 10^5}{1.1 \\times 10^5}\\right) \\approx 66^\\circ \\quad (E_x > 0,\\, E_y > 0 \\implies \\text{Q1})$$'
  );

  // === B. Magnetic Circular Motion: |q| for magnitudes + sign gives rotation direction ===
  md = md.replace(
    '| الحركة الدائرية في مجال مغناطيسي | $r = \\frac{mv}{qB}$، $\\omega = \\frac{qB}{m}$، $T = \\frac{2\\pi m}{qB}$ | $r$ ($\\text{m}$)، $\\omega$ ($\\text{rad/s}$)، $T$ ($\\text{s}$) | عندما $\\vec{v} \\perp \\vec{B}$ |',
    () =>
      '| الحركة الدائرية في مجال مغناطيسي | $r = \\frac{mv}{\\lvert q \\rvert B}$، $\\omega_c = \\frac{\\lvert q \\rvert B}{m}$، $T = \\frac{2\\pi m}{\\lvert q \\rvert B}$ | $r$ ($\\text{m}$)، $\\omega_c$ ($\\text{rad/s}$)، $T$ ($\\text{s}$) | $\\vec{v} \\perp \\vec{B}$؛ $\\lvert q \\rvert$ للمقدار وإشارة $q$ لاتجاه الدوران |'
  );
  md = md.replace(
    '$$q v B = \\frac{m v^2}{r} \\implies r = \\frac{m v}{q B}, \\qquad \\omega = \\frac{v}{r} = \\frac{q B}{m}, \\qquad T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi m}{q B}$$',
    () =>
      '$$|q| v B = \\frac{m v^2}{r} \\implies r = \\frac{m v}{|q| B}, \\qquad \\omega_c = \\frac{v}{r} = \\frac{|q| B}{m}, \\qquad T = \\frac{2\\pi}{\\omega_c} = \\frac{2\\pi m}{|q| B}$$\n\n*(ملاحظة الإشارة: نستخدم مقدار الشحنة $|q|$ لحساب نصف القطر $r$ والتردد الزاوي السيكلوتروني $\\omega_c$ والزمن الدوري $T$ ككميات موجبة، بينما تحدد **إشارة الشحنة** اتجاه الدوران عبر قاعدة اليد اليمنى؛ فالإلكترون والبروتون يدوران في اتجاهين متعاكسين في نفس المجال).* '
  );
  md = md.replace(
    'نصف قطر المسار الدائري ($r = mv/qB$)',
    () => 'نصف قطر المسار الدائري ($r = mv/(|q|B)$)'
  );

  // === C. Drift Current & Charge Sign: |I| = n A |q| v_d ===
  md = md.replace(
    '| التيار الكهربي وسرعة الانجراف | $I_{\\text{avg}} = \\frac{\\Delta Q}{\\Delta t}$، $I = n A v_d q$ | $I$ ($\\text{A} = \\text{C/s}$)، $v_d$ ($\\text{m/s}$) | $n$: عدد الحاملات لكل وحدة حجم |',
    () =>
      '| التيار الكهربي وسرعة الانجراف | $I_{\\text{avg}} = \\frac{\\Delta Q}{\\Delta t}$، $\\lvert I \\rvert = n A \\lvert q \\rvert v_d$ | $I$ ($\\text{A} = \\text{C/s}$)، $v_d$ ($\\text{m/s}$)، $n$ ($\\text{m}^{-3}$) | $\\lvert q \\rvert$ للمقدار؛ الإلكترونات تنجرف عكس التيار الاصطلاحي |'
  );
  md = md.replace(
    '$$\\Delta Q = (n A v_d \\Delta t) q \\implies I = n A v_d q$$',
    () =>
      '$$|\\Delta Q| = (n A v_d \\Delta t)|q| \\implies |I| = n A |q| v_d$$\n\n*(ملاحظة الإشارة: لحساب مقدار التيار نستخدم مقدار شحنة الحامل $|q|$ وسرعة الانجراف $v_d > 0$، بينما تتحرك الإلكترونات السالبة ($q = -e$) في الاتجاه المعاكس لاتجاه التيار الاصطلاحي).* '
  );
  md = md.replace(
    '$I = n q A v_d \\implies v_d = \\frac{I}{n q A}$',
    () => '$|I| = n |q| A v_d \\implies v_d = \\frac{|I|}{n |q| A}$'
  );

  // === C2. Lecture 6 Example 1 — Resolve Drift-Velocity Arithmetic Inconsistency ===
  // For I = 10 A, n = 8.48e28 m^-3, |q| = 1.6e-19 C, A = 3.31e-6 m^2:
  // v_d = 10 / (8.48e28 * 1.6e-19 * 3.31e-6) = 10 / 4.4910e4 = 2.2267e-4 ≈ 2.23e-4 m/s.
  // Original Lecture 6 PDF is not present in workspace; align calculation & final answer to verified math.
  md = md.replace(
    '$$v_d = \\frac{10}{(8.48 \\times 10^{28})(1.6 \\times 10^{-19})(3.31 \\times 10^{-6})} = 2.46 \\times 10^{-4}\\,\\text{m/s}$$',
    () =>
      '$$v_d = \\frac{10}{(8.48 \\times 10^{28})(1.6 \\times 10^{-19})(3.31 \\times 10^{-6})} = \\frac{10}{4.491 \\times 10^4} \\approx 2.23 \\times 10^{-4}\\,\\text{m/s}$$'
  );
  md = md.replace(
    '* **Final Answer:** $v_d = 2.46 \\times 10^{-4}\\,\\text{m/s}$',
    () => '* **Final Answer:** $v_d = 2.23 \\times 10^{-4}\\,\\text{m/s}$'
  );

  // === D. Lens Power & Ambiguous Symbols: P_lens = 1/f(m) = 100/f(cm), 1 D = 1 m^-1 ===
  md = md.replace(
    '| معادلة المرايا والعدسات والتكبير | $\\frac{1}{x_o} + \\frac{1}{x_i} = \\frac{1}{f}$، $M = \\frac{h_i}{h_o} = -\\frac{x_i}{x_o}$ | $f = \\frac{R}{2}$ (للمرايا)، $F = \\frac{100}{f(\\text{cm})}$ | مع مراعاة قاعدة الإشارات بدقة |',
    () =>
      '| معادلة المرايا والعدسات وقوة العدسة | $\\frac{1}{x_o} + \\frac{1}{x_i} = \\frac{1}{f}$، $M = \\frac{h_i}{h_o} = -\\frac{x_i}{x_o}$، $P_{\\text{lens}} = \\frac{1}{f(\\text{m})} = \\frac{100}{f(\\text{cm})}$ | $f = \\frac{R}{2}$ (للمرايا)، $P_{\\text{lens}}$ بوحدة الديوبتر ($1\\,\\text{D} = 1\\,\\text{m}^{-1}$) | مع قاعدة الإشارات؛ $P_{\\text{lens}}$ قوة العدسة (تُرمز $F$ في بعض الشرائح) |'
  );
  md = md.replace(
    '**قوة العدسة ($F$):** إذا كان البعد البؤري $f$ بالسنتيمتر، فإن $F = \\frac{100}{f}$ وتُقاس بالديوبتر ($\\Delta$ أو $\\text{m}^{-1}$).',
    () =>
      '**قوة العدسة ($P_{\\text{lens}}$ — Lens Power):** تُعرَّف بمقلوب البعد البؤري بالمتر، وإذا كان $f$ بالسنتيمتر فإن $P_{\\text{lens}} = \\frac{1}{f(\\text{m})} = \\frac{100}{f(\\text{cm})}$ وتُقاس بوحدة **الديوبتر** ($1\\,\\text{D} = 1\\,\\text{m}^{-1}$). *(ملاحظة: قد يرد الرمز $F$ في شرائح المقرر لقوة العدسة، لكننا نستخدم $P_{\\text{lens}}$ منعاً للالتباس مع القوة الميكانيكية).* '
  );

  // === E. Wavelength in a Medium: lambda_n = lambda_0 / n ===
  md = md.replace(
    '| طاقة الفوتون ومعامل الانكسار | $E = hf$، $n = \\frac{c}{v} = \\frac{\\lambda}{\\lambda_n}$ | $n$: معامل الانكسار (بلا وحدة) | $n \\ge 1$، التردد $f$ ثابت بين الأوساط |',
    () =>
      '| طاقة الفوتون ومعامل الانكسار | $E = hf$، $n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda_n} \\implies \\lambda_n = \\frac{\\lambda_0}{n}$ | $n$ (بلا وحدة)، $\\lambda_0$ في الفراغ، $\\lambda_n$ في الوسط ($\\text{m}$) | $n \\ge 1$، التردد $f$ ثابت بين الأوساط |'
  );
  md = md.replace(
    '$$\\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1} \\implies \\lambda_1 n_1 = \\lambda_2 n_2, \\qquad n = \\frac{\\lambda}{\\lambda_n}$$',
    () =>
      '$$\\frac{\\lambda_1}{\\lambda_2} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1} \\implies \\lambda_1 n_1 = \\lambda_2 n_2, \\qquad \\lambda_n = \\frac{\\lambda_0}{n}$$\n\n*(حيث $\\lambda_0$ هو الطول الموجي في الفراغ و$\\lambda_n$ هو الطول الموجي داخل الوسط ذي معامل الانكسار $n$، بينما يبقى التردد $f$ ثابتاً).* '
  );
  md = md.replace('($\\lambda_n = \\lambda / n$)', () => '($\\lambda_n = \\lambda_0 / n$)');

  // === F. Dual Use of rho (Volume Charge Density vs Electrical Resistivity) ===
  md = md.replace(
    '| كثافات الشحنة | $\\lambda = \\frac{Q}{l}$، $\\sigma = \\frac{Q}{A}$، $\\rho = \\frac{Q}{V}$ | $\\lambda$ ($\\text{C/m}$)، $\\sigma$ ($\\text{C/m}^2$)، $\\rho$ ($\\text{C/m}^3$) | توزيع منتظم خطي/سطحي/حجمي |',
    () =>
      '| كثافات الشحنة | $\\lambda = \\frac{Q}{l}$، $\\sigma = \\frac{Q}{A}$، $\\rho = \\frac{Q}{V}$ | $\\lambda$ ($\\text{C/m}$)، $\\sigma$ ($\\text{C/m}^2$)، $\\rho$: كثافة شحنة حجمية ($\\text{C/m}^3$) | توزيع منتظم خطي/سطحي/حجمي (تختلف عن المقاومة النوعية $\\rho$) |'
  );
  md = md.replace(
    '| قانون أوم والمقاومة | $R = \\frac{\\Delta V}{I} = \\rho \\frac{L}{A}$، $J = \\sigma E$، $\\rho = \\frac{1}{\\sigma}$ | $R$ ($\\Omega = \\text{V/A}$)، $\\rho$ ($\\Omega\\cdot\\text{m}$) | المواد الأومية |',
    () =>
      '| قانون أوم والمقاومة | $R = \\frac{\\Delta V}{I} = \\rho \\frac{L}{A}$، $J = \\sigma E$، $\\rho = \\frac{1}{\\sigma}$ | $R$ ($\\Omega = \\text{V/A}$)، $\\rho$: المقاومة النوعية ($\\Omega\\cdot\\text{m}$) | المواد الأومية (هنا $\\rho$ مقاومة نوعية وليست كثافة شحنة) |'
  );

  // === G. Electric Energy Density & Dielectrics ===
  md = md.replace(
    '| كثافة الطاقة الكهربية | $u = \\frac{1}{2}\\varepsilon_0 E^2$ | $u$ ($\\text{J/m}^3$) | الطاقة لكل وحدة حجم |',
    () =>
      '| كثافة الطاقة الكهربية | $u = \\frac{1}{2}\\varepsilon_0 E^2$ (فراغ/هواء)، $u = \\frac{1}{2}\\kappa\\varepsilon_0 E^2$ (بعازل) | $u$ ($\\text{J/m}^3$)، $\\kappa$: ثابت العزل | الصيغة $\\frac{1}{2}\\varepsilon_0 E^2$ للفراغ/الهواء؛ ومع عازل خطي نضرب في $\\kappa$ |'
  );
  md = md.replace(
    '* **كثافة الطاقة الكهربية ($u$):** الطاقة المخزنة لكل وحدة حجم ($A \\cdot d$):\n\n$$u = \\frac{1}{2}\\varepsilon_0 E^2$$',
    () =>
      '* **كثافة الطاقة الكهربية ($u$):** الطاقة المخزنة لكل وحدة حجم ($A \\cdot d$) في الفراغ أو الهواء:\n\n$$u = \\frac{1}{2}\\varepsilon_0 E^2$$\n\n*(وفي وجود مادة عازلة خطية ثابت عزلها $\\kappa$ وسماحيتها $\\varepsilon = \\kappa\\varepsilon_0$ تصبح كثافة الطاقة $u = \\frac{1}{2}\\kappa\\varepsilon_0 E^2 = \\frac{1}{2}\\varepsilon E^2$).* '
  );

  // === Layout / Math Formatting Polish ===
  // 1. Multi-line aligned voltages in Lecture 9 Example 4 (prevents horizontal clipping)
  md = md.replace(
    '$$\\Delta V_R = (0.293\\,\\text{A})(425\\,\\Omega) = 124\\,\\text{V}, \\quad \\Delta V_L = (0.293\\,\\text{A})(471\\,\\Omega) = 138\\,\\text{V}, \\quad \\Delta V_C = (0.293\\,\\text{A})(758\\,\\Omega) = 222\\,\\text{V}$$',
    () =>
      '$$\\begin{aligned} \\Delta V_R &= (0.293\\,\\text{A})(425\\,\\Omega) = 124\\,\\text{V} \\\\ \\Delta V_L &= (0.293\\,\\text{A})(471\\,\\Omega) = 138\\,\\text{V} \\\\ \\Delta V_C &= (0.293\\,\\text{A})(758\\,\\Omega) = 222\\,\\text{V} \\end{aligned}$$'
  );

  // 2. Clean subscript for Assignment 4 Q6 answer (-0.5 q1 -> $-0.5\\,q_1$)
  md = md.replace('**الإجابة: −0.5 q1**', () => '**الإجابة: $-0.5\\,q_1$**');

  return md;
}
