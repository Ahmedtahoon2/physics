---
{
  "lectureNumber": 6,
  "sectionNumber": 8,
  "slug": "06-current-resistance-dc-circuits",
  "titleAr": "التيار الكهربي والمقاومة ودوائر التيار المستمر",
  "titleEn": "Current, Resistance & DC Circuits",
  "overview": "التيار الاصطلاحي وسرعة الانجراف، قانون أوم والمقاومة النوعية والفرق بين المواد الأومية وغير الأومية، القدرة الكهربية، القوة الدافعة والمقاومة الداخلية، وتوصيل المقاومات.",
  "pdfStartPage": 44,
  "pdfEndPage": 50,
  "figuresCount": 10,
  "examplesCount": 4,
  "assignmentsCount": 10,
  "summary": [
    "التيار $|I| = |\\Delta Q|/\\Delta t = n A |q| v_d$ بوحدة الأمبير ($\\text{C/s}$)، وتتحرك الإلكترونات السالبة عكس اتجاه التيار الاصطلاحي.",
    "قانون أوم $\\Delta V = IR$ والمقاومة الهندسية $R = \\rho L/A$ (حيث $\\rho$ المقاومة النوعية بـ $\\Omega\\cdot\\text{m}$)، والقدرة $P = I\\Delta V = I^2 R = (\\Delta V)^2/R$.",
    "في البطارية الحقيقية ذات المقاومة الداخلية $r$: $I = \\frac{\\mathcal{E}}{R+r}$ والجهد الطرفي $\\Delta V = \\mathcal{E} - Ir$.",
    "في التوالي $R_{\\text{eq}} = \\sum R_i$ (أكبر مقاومة)، وفي التوازي $\\frac{1}{R_{\\text{eq}}} = \\sum \\frac{1}{R_i}$ (أصغر مقاومة)؛ تتبّع العقد جيداً قبل الاختزال."
  ],
  "toc": [
    {
      "id": "lec-6-s-8-1",
      "title": "8.1 التيار الكهربي وسرعة الانجراف (Electric Current & Drift Speed)",
      "code": "8.1"
    },
    {
      "id": "lec-6-s-8-2",
      "title": "8.2 قانون أوم والمقاومة والمقاومة النوعية والقدرة الكهربية",
      "code": "8.2"
    },
    {
      "id": "lec-6-s-8-3",
      "title": "8.3 دوائر التيار المستمر والمقاومة الداخلية وتوصيل المقاومات",
      "code": "8.3"
    },
    {
      "id": "lec-6-s-8-3-1",
      "title": "8.3.1 تنبيه الدكتور على دوائر المقاومات (محتوى شفهي)",
      "code": "8.3.1"
    },
    {
      "id": "lec-6-s-8-4",
      "title": "8.4 مسائل المحاضرة السادسة (Lecture 6 Examples & Quiz)",
      "code": "8.4"
    },
    {
      "id": "lec-6-s-8-5",
      "title": "8.5 أسئلة الواجبات المرتبطة بالمحاضرة السادسة (Assignment 5 — الأسئلة 1 إلى 10)",
      "code": "8.5"
    }
  ]
}
---

### 8.1 التيار الكهربي وسرعة الانجراف (Electric Current & Drift Speed)
**التيار الكهربي (Electric Current):** هو معدل تدفق الشحنات الكهربية عبر مقطع عرضي معين من الموصل بالنسبة للزمن:

$$I_{\text{avg}} = \frac{\Delta Q}{\Delta t}, \qquad I = \frac{dQ}{dt}$$

* **وحدة القياس:** الأمبير ($\text{Ampere - A}$)، حيث $1\,\text{A} = 1\,\text{C/s}$.
* **اتجاه التيار:** يُعرَّف التيار الاصطلاحي (Conventional Current) بأنه في اتجاه حركة الشحنات الموجبة. وفي الموصلات المعدنية العادية، تتحرك الإلكترونات السالبة **عكس اتجاه التيار الاصطلاحي**.
* **العلاقة مع سرعة الانجراف ($v_d$):** لموصل مساحة مقطعه $A$ ويحتوي على $n$ حامل شحنة في وحدة الحجوم، شحنة كل منها $q$:

$$|\Delta Q| = (n A v_d \Delta t)|q| \implies |I| = n A |q| v_d$$

*(ملاحظة الإشارة: لحساب مقدار التيار نستخدم مقدار شحنة الحامل $|q|$ وسرعة الانجراف $v_d > 0$، بينما تتحرك الإلكترونات السالبة ($q = -e$) في الاتجاه المعاكس لاتجاه التيار الاصطلاحي).* 

### 8.2 قانون أوم والمقاومة والمقاومة النوعية والقدرة الكهربية
* **كثافة التيار ($J$):** التيار لكل وحدة مساحة، وتُقاس بـ $\text{A/m}^2$:

$$J = \frac{I}{A} = n v_d q$$

* **قانون أوم (Ohm's Law):** تتناسب كثافة التيار طردياً مع شدة المجال الكهربي: $J = \sigma E$ حيث $\sigma$ هي الموصلية (Conductivity). وبالصيغة الدائرية للموصلات الأومية (Ohmic Materials):

$$R = \frac{\Delta V}{I} \implies \Delta V = I R$$

* **وحدة المقاومة:** الأوم ($\text{Ohm - }\Omega$)، حيث $1\,\Omega = 1\,\text{V/A}$.
* **المواد الأومية وغير الأومية (Ohmic vs. Nonohmic):** المواد الأومية (مثل المعادن) تكون العلاقة فيها بين $I$ و$\Delta V$ خطية (ميل الخط $1/R$ ثابت). أما المواد غير الأومية (مثل الدايود Junction Diode) فتتغير مقاومتها مع الجهد أو التيار وتكون العلاقة غير خطية.
* **المقاومة النوعية ($\rho$):** هي مقلوب الموصلية ($\rho = 1/\sigma$)، ووحدتها $\Omega\cdot\text{m}$، وترتبط بالمقاومة الهندسية للسلك بالعلاقة:

$$R = \rho \frac{L}{A}$$

* **القدرة الكهربية (Electrical Power):** معدل توصيل الطاقة للمقاومة، ووحدتها الواط ($\text{Watt - W}$):

$$P = I \Delta V = I^2 R = \frac{(\Delta V)^2}{R}$$

### 8.3 دوائر التيار المستمر والمقاومة الداخلية وتوصيل المقاومات
* **القوة الدافعة الكهربية ($\mathcal{E}$ - emf):** أقصى فرق جهد يمكن للبطارية توفيره بين طرفيها.
* **المقاومة الداخلية ($r$):** في البطارية الحقيقية توجد مقاومة داخلية $r$، فيكون جهد الطرفين (Terminal Voltage):

$$\Delta V = \mathcal{E} - I r, \qquad I = \frac{\mathcal{E}}{R + r}$$

وتتوزع القدرة الصادرة من البطارية على المقاومة الخارجية والداخلية: $P = I^2 R + I^2 r$.

* **توصيل المقاومات:**
  * **على التوالي (Series):** التيار متساوٍ في جميع المقاومات ($I = I_1 = I_2$)، والجهد يتجزأ، والمقاومة المكافئة أكبر من أي مقاومة منفردة:

$$R_{\text{eq}} = R_1 + R_2 + R_3 + \dots$$

  * **على التوازي (Parallel):** فرق الجهد متساوٍ ($\Delta V = \Delta V_1 = \Delta V_2$)، والتيار يتجزأ، والمقاومة المكافئة أصغر من أصغر مقاومة في المجموعة:

$$\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \dots$$

### 8.3.1 تنبيه الدكتور على دوائر المقاومات (محتوى شفهي)

* **خدعة شكلية في توصيل المقاومات:** حذّر الدكتور في دوائر المقاومات من خدعة هندسية في الرسم تجعل 3 مقاومات متصلة فعلياً على **التوازي** تبدو للوهلة الأولى وكأنها دائرة توالي وتوازي مختلطة؛ لذا يجب تتبع العقد (Nodes) بدقة قبل الاختزال.

### 8.4 مسائل المحاضرة السادسة (Lecture 6 Examples & Quiz)

#### مثال (1) — حساب سرعة انجراف الإلكترونات في سلك نحاسي
* **Question:** A copper wire of cross-sectional area $3.31 \times 10^{-6}\,\text{m}^2$ carries a current of $10\,\text{A}$. What is the drift velocity of the electrons? (Given $n = 8.48 \times 10^{28}\,\text{electrons/m}^3$).
* **Given:** $A = 3.31 \times 10^{-6}\,\text{m}^2$، $I = 10\,\text{A}$، $n = 8.48 \times 10^{28}\,\text{m}^{-3}$، $q = 1.6 \times 10^{-19}\,\text{C}$.
* **Required:** سرعة الانجراف $v_d$.
* **Law:** $|I| = n |q| A v_d \implies v_d = \frac{|I|}{n |q| A}$.
* **Substitution & Calculations:**

$$v_d = \frac{10}{(8.48 \times 10^{28})(1.6 \times 10^{-19})(3.31 \times 10^{-6})} = \frac{10}{4.491 \times 10^4} \approx 2.23 \times 10^{-4}\,\text{m/s}$$

* **Final Answer:** $v_d = 2.23 \times 10^{-4}\,\text{m/s}$

#### مثال (2) — التيار والقدرة لسخان كهربي
* **Question:** An electric heater is constructed by applying a potential difference of $120\,\text{V}$ across a Nichrome wire that has a total resistance of $8\,\Omega$. Find the current carried by the wire and the power rating of the heater.
* **Given:** $\Delta V = 120\,\text{V}$، $R = 8\,\Omega$.
* **Required:** التيار $I$ والقدرة $P$.
* **Law:** $I = \frac{\Delta V}{R}$، $P = I^2 R$.
* **Substitution & Calculations:**

$$I = \frac{120}{8} = 15\,\text{A}, \qquad P = (15)^2 \times 8 = 1800\,\text{W} = 1.8\,\text{kW}$$

* **Final Answer:** $I = 15\,\text{A}$، $P = 1.8\,\text{kW}$.

#### اختبار قصير (Quiz) — مقاومات متصلة على التوازي مع مصدر $18.0\,\text{V}$
* **Question:** Find the equivalent resistor for three resistors $3.00\,\Omega$, $6.00\,\Omega$, and $9.00\,\Omega$ connected in parallel across an $18.0\,\text{V}$ battery.
* **Given:** $R_1 = 3.00\,\Omega$، $R_2 = 6.00\,\Omega$، $R_3 = 9.00\,\Omega$ (توازي).
* **Required:** $R_{\text{eq}}$.
* **Law:** $\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}$.
* **Substitution & Calculations:**

$$\frac{1}{R_{\text{eq}}} = \frac{1}{3} + \frac{1}{6} + \frac{1}{9} = \frac{6 + 3 + 2}{18} = \frac{11}{18} \implies R_{\text{eq}} = \frac{18}{11} \approx 1.64\,\Omega$$

* **Final Answer:** $R_{\text{eq}} \approx 1.64\,\Omega$.

#### مثال (3) — بطارية بمقاومة داخلية متصلة بحمل خارجي
* **Question:** A battery has an emf of $12.0\,\text{V}$ and an internal resistance of $0.050\,\Omega$. Its terminals are connected to a load resistance of $3.00\,\Omega$. (1) Find the current in the circuit and the terminal voltage of the battery. (2) Calculate the power delivered to the load resistor, the power delivered to the internal resistance, and the power delivered by the battery.
* **Given:** $\mathcal{E} = 12.0\,\text{V}$، $r = 0.050\,\Omega$، $R = 3.00\,\Omega$.
* **Required:** $I$، $\Delta V$، $P_R$، $P_r$، $P_{\text{total}}$.
* **Law:** $I = \frac{\mathcal{E}}{R+r}$، $\Delta V = \mathcal{E} - Ir$، $P_R = I^2 R$، $P_r = I^2 r$.
* **Substitution & Calculations:**
  1. $I = \frac{12.0}{3.00 + 0.050} = 3.93\,\text{A}$.
  2. $\Delta V = 12.0 - (3.93)(0.050) = 11.8\,\text{V}$ (وبالتحقق: $I R = 3.93 \times 3.00 = 11.8\,\text{V}$).
  3. $P_R = (3.93)^2 \times 3.00 = 46.3\,\text{W}$.
  4. $P_r = (3.93)^2 \times 0.050 = 0.772\,\text{W}$.
  5. $P_{\text{total}} = P_R + P_r = 46.3 + 0.772 = 47.1\,\text{W}$.
* **Final Answer:** $I = 3.93\,\text{A}$، $\Delta V = 11.8\,\text{V}$، $P_R = 46.3\,\text{W}$، $P_r = 0.772\,\text{W}$، $P_{\text{total}} = 47.1\,\text{W}$.

### 8.5 أسئلة الواجبات المرتبطة بالمحاضرة السادسة (Assignment 5 — الأسئلة 1 إلى 10)

1. **If $64$ coulombs flow along a wire in $4.0$ seconds, what is the average current?** (A. $64\,\text{A}$, B. $16\,\text{A}$, C. $32\,\text{A}$, D. $4.0\,\text{A}$, E. none)
   * **الحل:** $I_{\text{avg}} = \frac{\Delta Q}{\Delta t} = \frac{64}{4.0} = 16\,\text{A}$. → **الإجابة: B) 16 A**
2. **An ampere, $\text{A}$, is equivalent to a:** (A. $\text{V}\cdot\text{C}$, B. $\text{N/V}$, C. $\text{V/m}$, D. $\text{C/s}$, E. $\text{C}\cdot\text{s}$)
   * **الحل:** من $I = \Delta Q/\Delta t \implies 1\,\text{A} = 1\,\text{C/s}$. → **الإجابة: D) C/s.**
3. **When current flows through a wire:** (A. protons move in direction of current, B. electrons move in direction of current, C. both move in direction of current, D. electrons are moving opposite the direction of the current, E. protons move opposite)
   * **الحل:** الإلكترونات السالبة تتحرك عكس اتجاه التيار الاصطلاحي. → **الإجابة: D) electrons are moving opposite the direction of the current.**
4. **An ohm is equivalent to which of the following?** (A. volt/ampere, B. ampere/coulomb, C. ampere·coulomb, D. coulomb/volt, E. volt/meter)
   * **الحل:** من قانون أوم $R = \Delta V / I \implies 1\,\Omega = 1\,\text{V/A}$. → **الإجابة: A) volt/ampere**
5. **Aluminum has a resistivity of $2.65 \times 10^{-8}\,\Omega\cdot\text{m}$. What is the resistance of $15\,\text{m}$ of aluminum wire with cross-sectional area $1.0\,\text{mm}^2$?** (A. $0.13\,\Omega$, B. $1.6\,\Omega$, C. $56\,\Omega$, D. $1.3 \times 10^2\,\Omega$, E. $0.40\,\Omega$)
   * **الحل:** $A = 1.0 \times 10^{-6}\,\text{m}^2$، $R = \rho\frac{L}{A} = \frac{(2.65 \times 10^{-8})(15)}{1.0 \times 10^{-6}} \approx 0.40\,\Omega$. → **الإجابة: E) 0.40 Ω**
6. **A $12.0\,\text{V}$ battery is connected across a $4.00\text{-}\Omega$ resistor. If the current through the resistor is $2.80\,\text{A}$, what is the internal resistance of the battery?** (A. $0.200\,\Omega$, B. $0.800\,\Omega$, C. $0.286\,\Omega$, D. $3.71\,\Omega$, E. $4.29\,\Omega$)
   * **الحل:** $r = \frac{\mathcal{E}}{I} - R = \frac{12.0}{2.80} - 4.00 = 4.286 - 4.00 = 0.286\,\Omega$. → **الإجابة: C) 0.286 Ω**
7. **Four $12\,\Omega$ resistors are connected together. What is the maximum resistance that can be attained with these resistors by connecting them in various ways?** (A. $24\,\Omega$, B. $12\,\Omega$, C. $48\,\Omega$, D. $36\,\Omega$, E. $44\,\Omega$)
   * **الحل:** أقصى مقاومة بالتوصيل على التوالي: $R_{\max} = 4 \times 12 = 48\,\Omega$. → **الإجابة: C) 48 Ω**
8. **Four $12\,\Omega$ resistors are connected together. What is the least resistance that can be attained with these resistors by connecting them in various ways?** (A. $6.0\,\Omega$, B. $2.0\,\Omega$, C. $12\,\Omega$, D. $3.0\,\Omega$, E. $1.0\,\Omega$)
   * **الحل:** أقل مقاومة بالتوصيل على التوازي: $R_{\min} = \frac{12}{4} = 3.0\,\Omega$. → **الإجابة: D) 3.0 Ω**
9. **A $6.0\,\Omega$ resistor and a $3.0\,\Omega$ resistor are connected in series to a $1.5\,\text{V}$ battery of negligible internal resistance. What is the current in the $3.0\,\Omega$ resistor?** (A. $0.17\,\text{A}$, B. $0.75\,\text{A}$, C. $0.25\,\text{A}$, D. $0.50\,\text{A}$, E. $2.0\,\text{A}$)
   * **الحل:** $R_{\text{eq}} = 6.0 + 3.0 = 9.0\,\Omega$، $I = \frac{1.5}{9.0} \approx 0.17\,\text{A}$. → **الإجابة: A) 0.17 A**
10. **A $6.0\,\Omega$ resistor and a $3.0\,\Omega$ resistor are connected in parallel to a $1.5\,\text{V}$ battery of negligible internal resistance. What is the current in the $3.0\,\Omega$ resistor?** (A. $2.0\,\text{A}$, B. $0.50\,\text{A}$, C. $0.75\,\text{A}$, D. $0.25\,\text{A}$, E. $0.17\,\text{A}$)
    * **الحل:** في التوازي الجهد ثابت $1.5\,\text{V}$، إذن $I = \frac{1.5}{3.0} = 0.50\,\text{A}$. → **الإجابة: B) 0.50 A**

---
