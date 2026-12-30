---
{
  "lectureNumber": 9,
  "sectionNumber": 11,
  "slug": "09-alternating-current",
  "titleAr": "دوائر التيار المتردد",
  "titleEn": "Alternating Current Circuits",
  "overview": "الجهد والتيار الجيبي والقيم الفعالة (rms)، سلوك المقاومة والملف والمكثف وعلاقات الطور ومخططات الطور (Phasors)، ودائرة RLC على التوالي وحالة الرنين.",
  "pdfStartPage": 63,
  "pdfEndPage": 71,
  "figuresCount": 16,
  "examplesCount": 4,
  "assignmentsCount": 10,
  "summary": [
    "القيم الفعالة: $I_{\\text{rms}} = I_{\\max}/\\sqrt{2}$ و$\\Delta V_{\\text{rms}} = \\Delta V_{\\max}/\\sqrt{2}$، ومتوسط القدرة $P_{\\text{av}} = I_{\\text{rms}}^2 R$.",
    "المفاعلات: الحثية $X_L = \\omega L = 2\\pi f L$ (التيار يتأخر $90^\\circ$)، والسعوية $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$ (التيار يسبق $90^\\circ$).",
    "في دائرة RLC على التوالي: المعاوقة $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ وزاوية الطور $\\tan\\phi = \\frac{X_L - X_C}{R}$.",
    "يحدث الرنين عند $X_L = X_C$ وتردد الرنين $\\omega_0 = 1/\\sqrt{LC}$ (لا يعتمد على $R$) فتصبح $Z = R$ والتيار أقصى ما يمكن."
  ],
  "toc": [
    {
      "id": "lec-9-s-11-1",
      "title": "11.1 مفاهيم أساسية في التيار المتردد (AC Fundamentals)",
      "code": "11.1"
    },
    {
      "id": "lec-9-s-11-2",
      "title": "11.2 عناصر الدائرة في التيار المتردد (AC Circuit Elements)",
      "code": "11.2"
    },
    {
      "id": "lec-9-s-11-3",
      "title": "11.3 دائرة RLC على التوالي والرنين (RLC Series Circuit & Resonance)",
      "code": "11.3"
    },
    {
      "id": "lec-9-s-11-4",
      "title": "11.4 أمثلة المحاضرة التاسعة",
      "code": "11.4"
    },
    {
      "id": "lec-9-s-11-5",
      "title": "11.5 أسئلة الواجبات المرتبطة بالمحاضرة التاسعة (Assignments 5–9 — الأسئلة 25 إلى 34)",
      "code": "11.5"
    }
  ]
}
---

### 11.1 مفاهيم أساسية في التيار المتردد (AC Fundamentals)

- **مصدر التيار المتردد (AC Source):** يُنتج جهداً وتياراً يتغيران جيبياً مع الزمن (Sinusoidally with time)، حيث يكون الجهد موجباً في نصف الدورة وسالباً في النصف الآخر:

$$\Delta v = \Delta V_{\max} \sin(\omega t)$$

- **التردد الزاوي ($\omega$):** يرتبط بالتردد ($f$) والزمن الدوري ($T$) بالعلاقة:

$$\omega = 2\pi f = \frac{2\pi}{T}$$

- **القيم الفعالة (Root Mean Square — rms):** بما أن متوسط التيار الجيبي خلال دورة كاملة يساوي صفراً، بينما تعتمد القدرة على مربع التيار ($P = i^2 R$)، تُستخدم القيم الفعالة (وهي التي تقيسها أجهزة الأميتر والفولتميتر للتيار المتردد):

$$I_{\text{rms}} = \frac{I_{\max}}{\sqrt{2}} = 0.707\, I_{\max}, \qquad \Delta V_{\text{rms}} = \frac{\Delta V_{\max}}{\sqrt{2}} = 0.707\, \Delta V_{\max}$$

- **متوسط القدرة المستهلكة في مقاومة:**

$$P_{\text{av}} = I_{\text{rms}}^2 R$$

- **مخطط الطور (Phasor Diagram):** أداة هندسية لتبسيط تحليل دوائر التيار المتردد؛ حيث يُمثَّل كل متغير بمتجه دوار (Phasor) طوله يتناسب مع القيمة العظمى ($\Delta V_{\max}$ أو $I_{\max}$)، ويدور عكس عقارب الساعة بسرعة زاوية $\omega$، ويمثل مسقطه على المحور الرأسي القيمة اللحظية للمتغير.

### 11.2 عناصر الدائرة في التيار المتردد (AC Circuit Elements)

| العنصر | الممانعة / المقاومة | علاقة الطور بين التيار والجهد | الجهد والتيار (العظمى والفعالة) |
| :--- | :--- | :--- | :--- |
| **المقاومة ($R$)** | المقاومة الأومية $R$ ($\Omega$) | **متفقان في الطور (In phase):** $\phi = 0^\circ$ | $I_{\max} = \frac{\Delta V_{\max}}{R}$، $I_{\text{rms}} = \frac{\Delta V_{\text{rms}}}{R}$ |
| **الملف ($L$)** | المفاعلة الحثية $X_L = \omega L = 2\pi f L$ ($\Omega$) | **التيار يتأخر عن الجهد بـ $90^\circ$ ($\pi/2$):** $i_L = I_{\max}\sin(\omega t - \pi/2)$ | $I_{\max} = \frac{\Delta V_{\max}}{X_L}$، $I_{\text{rms}} = \frac{\Delta V_{\text{rms}}}{X_L}$ |
| **المكثف ($C$)** | المفاعلة السعوية $X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$ ($\Omega$) | **التيار يسبق الجهد بـ $90^\circ$ ($\pi/2$):** $i_C = I_{\max}\sin(\omega t + \pi/2)$ | $I_{\max} = \frac{\Delta V_{\max}}{X_C}$، $I_{\text{rms}} = \frac{\Delta V_{\text{rms}}}{X_C}$ |

**ملاحظات مهمة:**
- **الحث الذاتي (Self-Inductance):** عندما يتغير التيار في ملف يتغير الفيض المغناطيسي خلاله، فتتولد قوة دافعة كهربية مستحثة تعاكس التغير في التيار:

$$\varepsilon_L = -L \frac{dI}{dt}$$

  حيث $L$ معامل الحث الذاتي وتُقاس وحدته بالهنري ($\text{H}$)، ويكافئ $1\,\text{H} = 1\,\text{V}\cdot\text{s}/\text{A}$.
- **تأثير التردد:** بزيادة التردد $f$، تزداد المفاعلة الحثية $X_L$ طردياً، بينما تقل المفاعلة السعوية $X_C$ عكسياً (ويزداد التيار في دائرة المكثف).

### 11.3 دائرة RLC على التوالي والرنين (RLC Series Circuit & Resonance)

عند توصيل مقاومة $R$ وملف $L$ ومكثف $C$ على التوالي مع مصدر تيار متردد:
- يكون للتيار نفس السعة ونفس الطور في جميع العناصر.
- **الجهود اللحظية:** $\Delta v_R$ متفق في الطور مع التيار، $\Delta v_L$ يسبق التيار بـ $90^\circ$، و$\Delta v_C$ يتأخر عن التيار بـ $90^\circ$ (أي أن $\Delta V_L$ و$\Delta V_C$ متعاكسان في الاتجاه على مخطط الطور).
- **الجهد الكلي الأقصى:** من جمع المتجهات على مخطط الطور:

$$\Delta V_{\max} = \sqrt{\Delta V_R^2 + (\Delta V_L - \Delta V_C)^2} = I_{\max}\sqrt{R^2 + (X_L - X_C)^2}$$

- **المعاوقة الكلية (Impedance, $Z$):**

$$Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad I_{\max} = \frac{\Delta V_{\max}}{Z}, \qquad I_{\text{rms}} = \frac{\Delta V_{\text{rms}}}{Z}$$

- **زاوية الطور ($\phi$):** الزاوية بين الجهد الكلي والتيار:

$$\tan\phi = \frac{X_L - X_C}{R} \implies \phi = \tan^{-1}\left(\frac{X_L - X_C}{R}\right)$$

- **الجهود العظمى عبر كل عنصر:**

$$\Delta V_R = I_{\max} R, \qquad \Delta V_L = I_{\max} X_L, \qquad \Delta V_C = I_{\max} X_C$$

- **الرنين في دوائر التيار المتردد (Resonance):** يحدث عندما يصل التيار إلى أقصى قيمة له، وذلك عندما تتساوى المفاعلتان ($X_L = X_C$) فتصبح المعاوقة أقل ما يمكن ($Z = R$). تردد الرنين الزاوي هو:

$$\omega_0 = \frac{1}{\sqrt{LC}}$$

  ويحدث الرنين عند نفس التردد $\omega_0$ بغض النظر عن قيمة المقاومة $R$ (بينما يحدد $R$ ارتفاع القمة في منحنى الرنين).

### 11.4 أمثلة المحاضرة التاسعة

#### Example (1)
- **Question:** The voltage output of an AC source is given by the expression $\Delta V = 200 \sin(\omega t)$, where $\Delta V$ is in volts. Find the rms current in the circuit when this source is connected to a $100\text{-}\Omega$ resistor.
- **Given:** $\Delta V_{\max} = 200\,\text{V}$، $R = 100\,\Omega$.
- **Required:** $I_{\text{rms}}$.
- **Law:** $I_{\max} = \frac{\Delta V_{\max}}{R}$، و$I_{\text{rms}} = \frac{I_{\max}}{\sqrt{2}} = \frac{\Delta V_{\max}}{\sqrt{2}R}$.
- **Substitution & Calculations:**

$$I_{\text{rms}} = \frac{200\,\text{V}}{\sqrt{2}(100\,\Omega)} = \frac{2.00}{\sqrt{2}} \approx 1.41\,\text{A}$$

- **Final Answer:** $I_{\text{rms}} = 1.41\,\text{A}$.

#### Example (2)
- **Question:** In a purely inductive AC circuit, $L = 25.0\,\text{mH}$ and the rms voltage is $150\,\text{V}$. Calculate the inductive reactance and rms current in the circuit if the frequency is $60.0\,\text{Hz}$.
- **Given:** $L = 25.0\,\text{mH} = 25.0 \times 10^{-3}\,\text{H}$، $\Delta V_{\text{rms}} = 150\,\text{V}$، $f = 60.0\,\text{Hz}$.
- **Required:** $X_L$ و$I_{\text{rms}}$.
- **Law:** $X_L = \omega L = 2\pi f L$، و$I_{\text{rms}} = \frac{\Delta V_{\text{rms}}}{X_L}$.
- **Substitution & Calculations:**

$$X_L = 2\pi(60.0\,\text{Hz})(25.0 \times 10^{-3}\,\text{H}) = 9.42\,\Omega$$

$$I_{\text{rms}} = \frac{150\,\text{V}}{9.42\,\Omega} = 15.9\,\text{A}$$

- **Final Answer:** $X_L = 9.42\,\Omega$، $I_{\text{rms}} = 15.9\,\text{A}$.

#### Example (3)
- **Question:** An $8.0\,\mu\text{F}$ capacitor is connected to the terminals of a $60.0\text{-Hz}$ AC source whose rms voltage is $150\,\text{V}$. Find the capacitive reactance and the rms current in the circuit.
- **Given:** $C = 8.00 \times 10^{-6}\,\text{F}$، $f = 60.0\,\text{Hz}$، $\Delta V_{\text{rms}} = 150\,\text{V}$.
- **Required:** $X_C$ و$I_{\text{rms}}$.
- **Law:** $X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$، و$I_{\text{rms}} = \frac{\Delta V_{\text{rms}}}{X_C}$.
- **Substitution & Calculations:**

$$X_C = \frac{1}{2\pi(60.0\,\text{Hz})(8.00 \times 10^{-6}\,\text{F})} = 332\,\Omega$$

$$I_{\text{rms}} = \frac{150\,\text{V}}{332\,\Omega} = 0.452\,\text{A}$$

- **Final Answer:** $X_C = 332\,\Omega$، $I_{\text{rms}} = 0.452\,\text{A}$.

#### Example (4)
- **Question:** A series RLC circuit has $R = 425\,\Omega$, $L = 1.25\,\text{H}$, and $C = 3.50\,\mu\text{F}$. It is connected to an AC source with $f = 60.0\,\text{Hz}$ and $\Delta V_{\max} = 150\,\text{V}$.
  1. Determine the inductive reactance, the capacitive reactance, and the impedance of the circuit.
  2. Find the maximum current in the circuit.
  3. Find the phase angle between the current and voltage.
  4. Find the maximum voltage across each element.
- **Given:** $R = 425\,\Omega$، $L = 1.25\,\text{H}$، $C = 3.50 \times 10^{-6}\,\text{F}$، $f = 60.0\,\text{Hz}$، $\Delta V_{\max} = 150\,\text{V}$.
- **Required:** $X_L, X_C, Z, I_{\max}, \phi, \Delta V_R, \Delta V_L, \Delta V_C$.
- **Law:**
  - $\omega = 2\pi f$، $X_L = \omega L$، $X_C = \frac{1}{\omega C}$، $Z = \sqrt{R^2 + (X_L - X_C)^2}$.
  - $I_{\max} = \frac{\Delta V_{\max}}{Z}$، $\phi = \tan^{-1}\left(\frac{X_L - X_C}{R}\right)$.
  - $\Delta V_R = I_{\max} R$، $\Delta V_L = I_{\max} X_L$، $\Delta V_C = I_{\max} X_C$.
- **Substitution & Calculations:**

$$\omega = 2\pi(60.0\,\text{Hz}) = 377\,\text{s}^{-1}$$

$$X_L = (377\,\text{s}^{-1})(1.25\,\text{H}) = 471\,\Omega$$

$$X_C = \frac{1}{(377\,\text{s}^{-1})(3.50 \times 10^{-6}\,\text{F})} = 758\,\Omega$$

$$Z = \sqrt{(425\,\Omega)^2 + (471\,\Omega - 758\,\Omega)^2} = \sqrt{180625 + 82369} = 513\,\Omega$$

$$I_{\max} = \frac{150\,\text{V}}{513\,\Omega} = 0.293\,\text{A}$$

$$\phi = \tan^{-1}\left(\frac{471 - 758}{425}\right) = \tan^{-1}(-0.675) = -34.0^\circ$$

$$\begin{aligned} \Delta V_R &= (0.293\,\text{A})(425\,\Omega) = 124\,\text{V} \\ \Delta V_L &= (0.293\,\text{A})(471\,\Omega) = 138\,\text{V} \\ \Delta V_C &= (0.293\,\text{A})(758\,\Omega) = 222\,\text{V} \end{aligned}$$

- **Final Answer:** $X_L = 471\,\Omega$، $X_C = 758\,\Omega$، $Z = 513\,\Omega$، $I_{\max} = 0.293\,\text{A}$، $\phi = -34.0^\circ$، $\Delta V_R = 124\,\text{V}$، $\Delta V_L = 138\,\text{V}$، $\Delta V_C = 222\,\text{V}$.

### 11.5 أسئلة الواجبات المرتبطة بالمحاضرة التاسعة (Assignments 5–9 — الأسئلة 25 إلى 34)

25. **What is the period for a frequency of $60\,\text{Hz}$?** (1. $120\,\text{s}$, 2. $60\,\text{s}$, 3. $(1/60)\,\text{s}$, 4. $(1/120)\,\text{s}$, 5. $(1/377)\,\text{s}$)
    * **الحل (مستنتج):** الزمن الدوري هو مقلوب التردد: $T = \frac{1}{f} = \frac{1}{60}\,\text{s}$. → **الإجابة: 3) (1/60) s**
26. **The voltage supplied to an ac circuit is given by $v(t) = (120\,\text{V}) \sin(377t)$. What is the voltage at $t = 3.00 \times 10^{-3}\,\text{s}$?** (A. $0.00\,\text{V}$, B. $2.37\,\text{V}$, C. $119\,\text{V}$, D. $109\,\text{V}$, E. $63.0\,\text{V}$)
    * **الحل (مستنتج):** بالتعويض بالراديان: $377 \times 3.00 \times 10^{-3} = 1.131\,\text{rad}$، ومنه $v = 120 \sin(1.131) = 120 \times 0.9048 \approx 109\,\text{V}$. → **الإجابة: D) 109 V**
27. **The voltage supplied to an ac circuit is given by $v(t) = (120\,\text{V}) \sin(60t)$. What are the rms voltage and the frequency?** (1. $85\,\text{V}, 9.5\,\text{Hz}$, 2. $120\,\text{V}, 60\,\text{Hz}$, 3. $170\,\text{V}, 9.5\,\text{Hz}$, 4. $240\,\text{V}, 30\,\text{Hz}$, 5. $120\,\text{V}, 380\,\text{Hz}$)
    * **الحل (مستنتج):** $\Delta V_{\max} = 120\,\text{V} \implies \Delta V_{\text{rms}} = \frac{120}{\sqrt{2}} \approx 85\,\text{V}$، و$\omega = 60\,\text{rad/s} \implies f = \frac{60}{2\pi} \approx 9.5\,\text{Hz}$. → **الإجابة: 1) 85 V, 9.5 Hz**
28. **What is the capacitive reactance of an $8.00\,\mu\text{F}$ capacitor attached to $120\,\text{V}$ rms at $60.0\,\text{Hz}$?** (A. $332\,\Omega$, B. $166\,\Omega$, C. $960\,\Omega$, D. $480\,\Omega$, E. $663\,\Omega$)
    * **الحل (مستنتج):** $X_C = \frac{1}{2\pi(60.0)(8.00\times 10^{-6})} \approx 332\,\Omega$. → **الإجابة: A) 332 Ω**
29. **What is the rms current for an $8.0\,\mu\text{F}$ capacitor attached to a $120\,\text{V}$ rms $60\,\text{Hz}$ source?** (A. $0.36\,\text{A}$, B. $0.18\,\text{A}$, C. $1.4\,\text{A}$, D. $2.8\,\text{A}$, E. $0.72\,\text{A}$)
    * **الحل (مستنتج):** من السؤال السابق $X_C \approx 331.6\,\Omega$، إذن $I_{\text{rms}} = \frac{\Delta V_{\text{rms}}}{X_C} = \frac{120}{331.6} \approx 0.36\,\text{A}$. → **الإجابة: A) 0.36 A**
30. **In an ac circuit, the current in a capacitor:** (1. leads the voltage by $90^\circ$, 2. lags the voltage by $\pi$ radians, 3. leads the voltage by $\pi$ radians, 4. is in phase with the voltage, 5. lags the voltage by $90^\circ$)
    * **الحل (مستنتج):** في المكثف يسبق التيار فرق الجهد بزاوية $90^\circ$ ($\pi/2$). → **الإجابة: 1) leads the voltage by 90°.**
31. **At what frequency is the reactance of a $20.0\,\text{mH}$ inductor equal to $18.8\,\Omega$?** (A. $150\,\text{Hz}$, B. $75.0\,\text{Hz}$, C. $1500\,\text{Hz}$, D. $15.0\,\text{Hz}$)
    * **الحل (مستنتج):** $X_L = 2\pi f L \implies f = \frac{18.8}{2\pi(20.0 \times 10^{-3})} \approx 150\,\text{Hz}$. → **الإجابة: A) 150 Hz**
32. **What is the rms current in a $200\,\text{mH}$ inductor attached to a $120\,\text{V}$ rms, $60.0\,\text{Hz}$ source?** (A. $1.00\,\text{A}$, B. $600\,\text{A}$, C. $12.0\,\text{A}$, D. $100\,\text{A}$, E. $1.59\,\text{A}$)
    * **الحل (مستنتج):** $X_L = 2\pi(60.0)(0.200) = 75.4\,\Omega \implies I_{\text{rms}} = \frac{120}{75.4} \approx 1.59\,\text{A}$. → **الإجابة: E) 1.59 A**
33. **A series RLC ac circuit has a capacitive reactance of $55\,\Omega$, an inductive reactance of $25\,\Omega$, and a resistance of $40\,\Omega$. What is the impedance of this circuit?** (A. $50\,\Omega$, B. $12\,\Omega$, C. $10\,\Omega$, D. $70\,\Omega$, E. $95\,\Omega$)
    * **الحل (مستنتج):** $Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{40^2 + (25 - 55)^2} = \sqrt{1600 + 900} = 50\,\Omega$. → **الإجابة: A) 50 Ω**
34. **A series RLC ac circuit has a capacitive reactance of $55\,\Omega$, an inductive reactance of $25\,\Omega$, and a resistance of $40\,\Omega$. What is the phase constant of this circuit?** (A. $37^\circ$, B. $-37^\circ$, C. $66^\circ$, D. $53^\circ$, E. $-53^\circ$)
    * **الحل (مستنتج):** $\phi = \tan^{-1}\left(\frac{X_L - X_C}{R}\right) = \tan^{-1}\left(\frac{25 - 55}{40}\right) = \tan^{-1}(-0.75) \approx -37^\circ$. → **الإجابة: B) −37°**

---
