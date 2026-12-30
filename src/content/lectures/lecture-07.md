---
{
  "lectureNumber": 7,
  "sectionNumber": 9,
  "slug": "07-kirchhoffs-rules",
  "titleAr": "قواعد كيرشوف لتحليل الدوائر",
  "titleEn": "Kirchhoff's Rules",
  "overview": "تحليل الدوائر الكهربية متعددة الحلقات باستخدام قاعدة الوصلة (حفظ الشحنة) وقاعدة المسار المغلق (حفظ الطاقة) مع تطبيق دقيق لقواعد الإشارات للمقاومات والبطاريات.",
  "pdfStartPage": 51,
  "pdfEndPage": 55,
  "figuresCount": 7,
  "examplesCount": 4,
  "assignmentsCount": 2,
  "summary": [
    "قاعدة الوصلة $\\sum I = 0$ (حفظ الشحنة)، وقاعدة المسار المغلق $\\sum \\Delta V = 0$ (حفظ الطاقة).",
    "إشارات المقاومة: مع التيار $(-IR)$، عكس التيار $(+IR)$. إشارات البطارية: من $(-\\to +)$ تعطي $+\\mathcal{E}$، ومن $(+\\to -)$ تعطي $-\\mathcal{E}$.",
    "الإشارة السالبة لقيمة التيار الناتجة من الحل تعني ببساطة أن الاتجاه الفعلي للتيار عكس الاتجاه المفترض.",
    "في حالة الاستقرار (Steady-State) لدوائر DC يعمل المكثف كفرع مفتوح تياره صفر."
  ],
  "toc": [
    {
      "id": "lec-7-s-9-1",
      "title": "9.1 القاعدة الأولى والثانية وقواعد الإشارات",
      "code": "9.1"
    },
    {
      "id": "lec-7-s-9-2",
      "title": "9.2 مسائل المحاضرة السابعة (Lecture 7 Examples & Homework)",
      "code": "9.2"
    },
    {
      "id": "lec-7-homework-interactive",
      "title": "9.3 واجب المحاضرة السابعة التفاعلي (HW1 & HW2)",
      "code": "9.3"
    }
  ]
}
---

### 9.1 القاعدة الأولى والثانية وقواعد الإشارات
تُستخدم قواعد كيرشوف لتحليل الدوائر المعقدة التي لا يمكن اختزالها ببساطة إلى توالي وتوازي:

1. **قاعدة الوصلة (Kirchhoff's Junction Rule):** مجموع التيارات عند أي عقدة (وصلة) يساوي صفراً (تطبيق لحفظ الشحنة). التيار الداخل للعقدة يُؤخذ موجباً ($+I$) والخارج منها سالباً ($-I$):

$$\sum_{\text{junction}} I = 0 \implies I_1 - I_2 - I_3 = 0$$

2. **قاعدة المسار المغلق (Kirchhoff's Loop Rule):** المجموع الجبري لفروق الجهد عبر جميع العناصر في أي مسار مغلق يساوي صفراً (تطبيق لحفظ الطاقة):

$$\sum_{\text{closed loop}} \Delta V = 0$$

* **قواعد الإشارات عند عبور المسار (من $a$ إلى $b$):**
  * **المقاومة ($R$):** إذا عبرنا في **نفس اتجاه التيار** $\Delta V = -IR$، وإذا عبرنا **عكس اتجاه التيار** $\Delta V = +IR$.
  * **البطارية ($\mathcal{E}$):** إذا عبرنا **من القطب السالب إلى الموجب** ($-\to +$) فالتغير $+\mathcal{E}$، وإذا عبرنا **من الموجب إلى السالب** ($+\to -$) فالتغير $-\mathcal{E}$.
  * **ملاحظة المكثف في دوائر DC:** يعمل أي مكثف كفرع مفتوح (Open Branch) في حالة الاستقرار (Steady-State)، ويكون التيار في فرعه مساوياً للصفر.
  * **دلالة الإشارة السالبة للتيار:** إذا نتج عن الحل قيمة سالبة لأحد التيارات، فهذا يعني فقط أن الاتجاه الحقيقي للتيار عكس الاتجاه الذي افترضته.

### 9.2 مسائل المحاضرة السابعة (Lecture 7 Examples & Homework)

> **تنبيه هام جداً من الدكتور حول مسائل الواجب (Homework):** في نهاية المحاضرة السابعة أعطى الدكتور مسألتين واجب (الأولى تعطيك قراءة الأميتر لإيجاد التيارات والقوة الدافعة $\mathcal{E}$، والثانية تطلب حساب القدرة $P = I^2 R$ على كل مقاومة)، وحكى قصة أستاذه الذي وضع الامتحان النهائي بالكامل من مسائل الواجب التي أهملها الطلاب، في تلميح صريح جداً لضرورة إتقان هاتين المسألتين.

#### مثال (1) — دائرة ذات مسار مغلق واحد وبطاريتين
* **Question:** A single-loop circuit contains two resistors ($R_1 = 8.0\,\Omega$, $R_2 = 10\,\Omega$) and two batteries ($\mathcal{E}_1 = 6.0\,\text{V}$, $\mathcal{E}_2 = 12\,\text{V}$ opposing each other). Neglecting internal resistances, find the current in the circuit.
* **Given:** $\mathcal{E}_1 = 6.0\,\text{V}$، $\mathcal{E}_2 = 12\,\text{V}$، $R_1 = 8.0\,\Omega$، $R_2 = 10\,\Omega$.
* **Required:** التيار $I$.
* **Law:** $\sum \Delta V = 0$.
* **Substitution & Calculations:** بالدوران في اتجاه عقارب الساعة (مع التيار المفترض $I$):

$$\mathcal{E}_1 - I R_1 - \mathcal{E}_2 - I R_2 = 0 \implies I = \frac{\mathcal{E}_1 - \mathcal{E}_2}{R_1 + R_2} = \frac{6.0 - 12}{8.0 + 10} = -0.33\,\text{A}$$

* **Final Answer:** $I = -0.33\,\text{A}$ (أي $0.33\,\text{A}$ عكس الاتجاه المفترض).

#### مثال (2) — دائرة متعددة الحلقات (Multi-Loop Circuit)
* **Question:** Find the currents $I_1$, $I_2$, and $I_3$ in the two-loop circuit containing: top branch ($14.0\,\text{V}$ with $+$ on left and $4.0\,\Omega$ resistor, current $I_2$ flowing down at junction $c$), middle branch ($10.0\,\text{V}$ with $+$ on right and $6.0\,\Omega$ resistor, current $I_1$ flowing right into $c$), and bottom branch ($2.0\,\Omega$ resistor, current $I_3$ leaving $c$ downward).
* **Given:** قيم المقاومات والبطاريات كما في الدائرة.
* **Required:** $I_1, I_2, I_3$.
* **Law:** $\sum I = 0$ عند العقدة $c$، و$\sum \Delta V = 0$ للحلقتين.
* **Substitution & Calculations:**
  1. عند العقدة $c$: $I_1 + I_2 - I_3 = 0 \implies I_3 = I_1 + I_2$ (Eq 1).
  2. المسار السفلي $abcda$: $10 - 6 I_1 - 2 I_3 = 0$ (Eq 2).
  3. المسار العلوي $befcb$: $-14 + 6 I_1 - 4 I_2 - 10 = 0 \implies -24 + 6 I_1 - 4 I_2 = 0$ (Eq 3).
  4. بتعويض Eq 1 في Eq 2: $10 - 6 I_1 - 2(I_1 + I_2) = 0 \implies 10 - 8 I_1 - 2 I_2 = 0$ (Eq 4).
  5. بضرب Eq 3 في $4$ وEq 4 في $3$ والجمع لحذف $I_1$:

$$-96 + 24 I_1 - 16 I_2 = 0$$

$$30 - 24 I_1 - 6 I_2 = 0$$

     بالجمع: $-66 - 22 I_2 = 0 \implies I_2 = -3\,\text{A}$.
  6. بالتعويض في Eq 3: $-24 + 6 I_1 - 4(-3) = 0 \implies 6 I_1 = 12 \implies I_1 = 2\,\text{A}$.
  7. بالتعويض في Eq 1: $I_3 = 2 + (-3) = -1\,\text{A}$.
* **Final Answer:** $I_1 = 2\,\text{A}$، $I_2 = -3\,\text{A}$، $I_3 = -1\,\text{A}$.

#### واجب المحاضرة السابعة — مسألة (1) [محلولة للاستعداد للامتحان]
* **Question:** The ammeter in the middle branch (with $5.00\,\Omega$) reads $2.00\,\text{A}$ to the right. Top branch has $7.00\,\Omega$ and $15.0\,\text{V}$ ($I_1$ enters left junction), bottom branch has $2.00\,\Omega$ and $\mathcal{E}$ ($I_2$ enters left junction). Find (a) $I_1$, (b) $I_2$, and (c) $\mathcal{E}$.
* **Given:** $I_{\text{mid}} = 2.00\,\text{A}$، $R_{\text{mid}} = 5.00\,\Omega$، $R_1 = 7.00\,\Omega$، $\mathcal{E}_1 = 15.0\,\text{V}$، $R_2 = 2.00\,\Omega$.
* **Required:** $I_1, I_2, \mathcal{E}$.
* **Law & Calculations:**
  1. من قاعدة الوصلة عند اليسار: $I_1 + I_2 = 2.00\,\text{A}$.
  2. من الحلقة العلوية (مع التيار في الفرع الأوسط والأعلى):

$$-5.00(2.00) + 15.0 - 7.00 I_1 = 0 \implies 5.00 = 7.00 I_1 \implies I_1 = 0.714\,\text{A}$$

  3. إذن $I_2 = 2.00 - 0.714 = 1.29\,\text{A}$.
  4. من الحلقة السفلية:

$$-5.00(2.00) + \mathcal{E} - 2.00(1.286) = 0 \implies \mathcal{E} = 10.0 + 2.57 = 12.6\,\text{V}$$

* **Final Answer:** $I_1 = 0.714\,\text{A}$، $I_2 = 1.29\,\text{A}$، $\mathcal{E} = 12.6\,\text{V}$.

#### واجب المحاضرة السابعة — مسألة (2) [محلولة للاستعداد للامتحان]
* **Question:** Find (a) the current in each resistor and (b) the power delivered to each resistor in a circuit with top branch ($24.0\,\text{V}$, $28.0\,\Omega$, $I_1$ right), middle branch ($12.0\,\text{V}$, $12.0\,\Omega$, $I_2$ right), and bottom branch ($16.0\,\Omega$, $I_3$ returning left).
* **Given:** $\mathcal{E}_1 = 24.0\,\text{V}$، $R_1 = 28.0\,\Omega$، $\mathcal{E}_2 = 12.0\,\text{V}$، $R_2 = 12.0\,\Omega$، $R_3 = 16.0\,\Omega$.
* **Required:** $I_1, I_2, I_3$ والقدرة لكل مقاومة.
* **Law & Calculations:**
  1. الوصلة: $I_3 = I_1 + I_2$.
  2. الحلقة العلوية: $24.0 - 28.0 I_1 + 12.0 I_2 - 12.0 = 0 \implies 7 I_1 - 3 I_2 = 3$.
  3. الحلقة السفلية: $12.0 - 12.0 I_2 - 16.0(I_1 + I_2) = 0 \implies 4 I_1 + 7 I_2 = 3$.
  4. بحل المعادلتين آنياً: $I_1 = \frac{30}{61} \approx 0.492\,\text{A}$، $I_2 = \frac{9}{61} \approx 0.148\,\text{A}$، $I_3 = \frac{39}{61} \approx 0.639\,\text{A}$.
  5. القدرة ($P = I^2 R$): $P_{28} = (0.492)^2(28.0) = 6.77\,\text{W}$، $P_{12} = (0.148)^2(12.0) = 0.26\,\text{W}$، $P_{16} = (0.639)^2(16.0) = 6.54\,\text{W}$.
* **Final Answer:** $I_1 = 0.492\,\text{A}$، $I_2 = 0.148\,\text{A}$، $I_3 = 0.639\,\text{A}$؛ والقدرات $6.77\,\text{W}$ و$0.26\,\text{W}$ و$6.54\,\text{W}$.

---
