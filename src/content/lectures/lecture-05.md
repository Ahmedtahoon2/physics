---
{
  "lectureNumber": 5,
  "sectionNumber": 7,
  "slug": "05-capacitance-dielectrics",
  "titleAr": "السعة الكهربية والمكثفات والمواد العازلة",
  "titleEn": "Capacitance & Dielectrics",
  "overview": "تعريف السعة الكهربية والمكثف متوازي الألواح، قوانين توصيل المكثفات على التوالي والتوازي، الطاقة وكثافة الطاقة المخزنة، وتأثير المواد العازلة على السعة والمجال.",
  "pdfStartPage": 37,
  "pdfEndPage": 43,
  "figuresCount": 11,
  "examplesCount": 3,
  "assignmentsCount": 9,
  "summary": [
    "السعة $C = Q/\\Delta V$ (بوحدة الفاراد $\\text{C/V}$) وتعتمد هندسياً فقط على الأبعاد والوسط: $C = \\frac{\\kappa\\varepsilon_0 A}{d}$.",
    "توصيل المكثفات عكس المقاومات: في التوازي $C_{\\text{eq}} = \\sum C_i$ ($\\Delta V$ ثابت)، وفي التوالي $\\frac{1}{C_{\\text{eq}}} = \\sum \\frac{1}{C_i}$ ($Q$ ثابت).",
    "الطاقة المخزنة $U = \\frac{Q^2}{2C} = \\frac{1}{2}Q\\Delta V = \\frac{1}{2}C(\\Delta V)^2$، وكثافة الطاقة في الفراغ $u = \\frac{1}{2}\\varepsilon_0 E^2$ (وفي عازل خطي $u = \\frac{1}{2}\\kappa\\varepsilon_0 E^2$).",
    "فوائد المادة العازلة الثلاث: دعم ميكانيكي، زيادة السعة ($C = \\kappa C_0$) بسبب المجال المستحث المعاكس، ورفع أقصى جهد تشغيل."
  ],
  "toc": [
    {
      "id": "lec-5-s-7-1",
      "title": "7.1 تعريف السعة الكهربية والمكثف متوازي الألواح",
      "code": "7.1"
    },
    {
      "id": "lec-5-s-7-2",
      "title": "7.2 توصيل المكثفات (Combinations of Capacitors)",
      "code": "7.2"
    },
    {
      "id": "lec-5-s-7-3",
      "title": "7.3 الطاقة المخزنة وكثافة الطاقة والمواد العازلة",
      "code": "7.3"
    },
    {
      "id": "lec-5-s-7-3-1",
      "title": "7.3.1 تنبيهات وتشبيهات الدكتور في المحاضرة الخامسة (محتوى شفهي ومؤكد للامتحان)",
      "code": "7.3.1"
    },
    {
      "id": "lec-5-s-7-4",
      "title": "7.4 مسائل المحاضرة الخامسة (Lecture 5 Examples & Quiz)",
      "code": "7.4"
    },
    {
      "id": "lec-5-s-7-5",
      "title": "7.5 أسئلة الواجبات المرتبطة بالمحاضرة الخامسة (Assignment 4 — الأسئلة 12 إلى 20)",
      "code": "7.5"
    }
  ]
}
---

### 7.1 تعريف السعة الكهربية والمكثف متوازي الألواح
**المكثف (Capacitor)** هو جهاز يتكون من موصلين (Plates) يحملان شحنتين متساويتين في المقدار ومتعاكستين في الإشارة ($+Q, -Q$) وبينهما فرق جهد $\Delta V$، ويُستخدم لتخزين الشحنة والطاقة الكهربية على هيئة مجال كهربي.

* **تعريف السعة ($C$):**

$$C = \frac{Q}{\Delta V}$$

* **وحدة القياس:** الفاراد ($\text{Farad - F}$)، حيث $1\,\text{F} = 1\,\text{C/V}$، وأجزاؤه الشائعة: $\mu\text{F} = 10^{-6}\,\text{F}$، $\text{nF} = 10^{-9}\,\text{F}$، $\text{pF} = 10^{-12}\,\text{F}$.
* **خصائص السعة:** السعة دائماً موجبة ($C > 0$)، ولا تعتمد على الشحنة أو فرق الجهد بل تعتمد على **الأبعاد الهندسية** والوسط الفاصل.
* **المكثف متوازي الألواح (Parallel Plate Capacitor):** من قانون جاوس $E = \frac{\sigma}{\varepsilon_0}$ و$\Delta V = Ed = \frac{\sigma d}{\varepsilon_0}$، وبما أن $\sigma = \frac{Q}{A}$:

$$C = \frac{\varepsilon_0 A}{d}$$

### 7.2 توصيل المكثفات (Combinations of Capacitors)

| نوع التوصيل | فرق الجهد ($\Delta V$) | الشحنة ($Q$) | السعة المكافئة ($C_{\text{eq}}$) | ملاحظة مهمة |
| :--- | :--- | :--- | :--- | :--- |
| التوازي (Parallel) | متساوٍ: $\Delta V_1 = \Delta V_2 = \Delta V$ | تتوزع: $Q_{\text{total}} = Q_1 + Q_2$ | $C_{\text{eq}} = C_1 + C_2 + \dots$ | $C_{\text{eq}}$ أكبر من أي مكثف منفرد |
| التوالي (Series) | يتوزع: $\Delta V_{\text{total}} = \Delta V_1 + \Delta V_2$ | متساوية: $Q_1 = Q_2 = Q$ | $\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots$ | $C_{\text{eq}}$ أصغر من أي مكثف منفرد |

### 7.3 الطاقة المخزنة وكثافة الطاقة والمواد العازلة
* **الطاقة المخزنة في المكثف ($U$):**

$$U = \frac{Q^2}{2C} = \frac{1}{2}Q\Delta V = \frac{1}{2}C(\Delta V)^2$$

* **كثافة الطاقة الكهربية ($u$):** الطاقة المخزنة لكل وحدة حجم ($A \cdot d$) في الفراغ أو الهواء:

$$u = \frac{1}{2}\varepsilon_0 E^2$$

*(وفي وجود مادة عازلة خطية ثابت عزلها $\kappa$ وسماحيتها $\varepsilon = \kappa\varepsilon_0$ تصبح كثافة الطاقة $u = \frac{1}{2}\kappa\varepsilon_0 E^2 = \frac{1}{2}\varepsilon E^2$).* 

* **المواد العازلة (Dielectrics):** هي مواد غير موصلة توضع بين لوحي المكثف لثلاث فوائد: (1) زيادة السعة، (2) زيادة أقصى جهد تشغيل قبل الانهيار، (3) توفير دعم ميكانيكي يمنع تلامس اللوحين.
* **التفسير الذري:** عند تطبيق مجال خارجي $\vec{E}_0$، تصطف ثنائيات القطب الجزيئية جزئياً وتُولد مجالاً مستحثاً معاكساً $\vec{E}_{\text{ind}}$، فيقل المجال الكلي ($E = E_0 - E_{\text{ind}}$) ويقل الجهد وتزداد السعة بمعامل ثابت العزل $\kappa$ ($\kappa > 1$):

$$\kappa = \frac{E_0}{E}, \qquad C = \kappa C_0 = \frac{\kappa \varepsilon_0 A}{d}$$

### 7.3.1 تنبيهات وتشبيهات الدكتور في المحاضرة الخامسة (محتوى شفهي ومؤكد للامتحان)

1. **التفريغ التدريجي للمكثف (مثال عملي من المحاضرة):** عند فصل مصدر الجهد يحتفظ المكثف بطاقته ويفرغها تدريجياً للحظات، مثل استمرار إضاءة اللمبة الحمراء لشاشة التلفاز لثوانٍ بعد نزع القابس.
2. **الفرق بين السعة والطاقة المخزنة:** شبّه المحاضر السعة والطاقة بصندوق يحتوي عدداً من السندويشات لكل منها سعرات محددة؛ فالعدد يمثل سعة الشحنات ($C$) بينما محتواها من السعرات يمثل الطاقة المخزنة ($U$).
3. **العوازل (Dielectrics) — نقطة "مهمة جداً":** شدد الدكتور على حفظ الفوائد الثلاث للمادة العازلة: (1) الدعم الميكانيكي (Mechanical support) لمنع تلامس اللوحين، (2) زيادة السعة ($C = \kappa C_0$)، (3) رفع أقصى جهد تشغيل مسموح به (Maximum operating voltage). كما أكد على فهم آلية زيادة السعة عبر المجال المستحث المعاكس ($E = E_0 - E_{\text{ind}}$)، ومثال الورقة ذات ثابت العزل $\kappa = 8$ حيث تصبح السعة $C = 8C_0$.
4. **دوائر اختزال المكثفات:** نبّه الدكتور إلى مجيء دائرة مختلطة للمكثفات يطلب استبدالها بمكثف مكافئ واحد، مع تذكر أن قوانين توصيل المكثفات **عكس** قوانين توصيل المقاومات.

### 7.4 مسائل المحاضرة الخامسة (Lecture 5 Examples & Quiz)

#### مثال (1) — حساب سعة مكثف متوازي الألواح
* **Question:** A parallel plate capacitor with air between the plates has an area $A = 2 \times 10^{-4}\,\text{m}^2$ and a plate separation $d = 1\,\text{mm}$. Find the capacitance.
* **Given:** $A = 2 \times 10^{-4}\,\text{m}^2$، $d = 1\,\text{mm} = 1 \times 10^{-3}\,\text{m}$، $\varepsilon_0 = 8.85 \times 10^{-12}\,\text{F/m}$.
* **Required:** السعة $C$.
* **Law:** $C = \frac{\varepsilon_0 A}{d}$.
* **Substitution & Calculations:**

$$C = \frac{(8.85 \times 10^{-12})(2 \times 10^{-4})}{1 \times 10^{-3}} = 1.77 \times 10^{-12}\,\text{F} = 1.77\,\text{pF}$$

* **Final Answer:** $C = 1.77\,\text{pF}$

#### مثال (2) — اختزال دائرة مكثفات مركبة
* **Question:** Find the equivalent capacitance between points $a$ and $b$ for the network containing: top branch [$4.0\,\mu\text{F}$ in series with parallel ($1.0\,\mu\text{F}$ and $3.0\,\mu\text{F}$)], bottom branch [parallel ($6.0\,\mu\text{F}$ and $2.0\,\mu\text{F}$) in series with $8.0\,\mu\text{F}$].
* **Given:** قيم المكثفات بالميكروفاراد كما بالوصف.
* **Required:** السعة المكافئة $C_{\text{eq}}$.
* **Law:** توازي: $C_p = C_1 + C_2$، توالي: $\frac{1}{C_s} = \frac{1}{C_1} + \frac{1}{C_2}$.
* **Substitution & Calculations:**
  1. الفرع العلوي: توازي ($1.0 + 3.0 = 4.0\,\mu\text{F}$)، ثم توالي مع $4.0\,\mu\text{F}$ يعطي $\frac{4.0 \times 4.0}{4.0 + 4.0} = 2.0\,\mu\text{F}$.
  2. الفرع السفلي: توازي ($6.0 + 2.0 = 8.0\,\mu\text{F}$)، ثم توالي مع $8.0\,\mu\text{F}$ يعطي $\frac{8.0 \times 8.0}{8.0 + 8.0} = 4.0\,\mu\text{F}$.
  3. الفرعان متصلان على التوازي بين $a$ و$b$: $C_{\text{eq}} = 2.0 + 4.0 = 6.0\,\mu\text{F}$.
* **Final Answer:** $C_{\text{eq}} = 6.0\,\mu\text{F}$

#### الاختبار القصير (Quiz 2) — دائرة من 6 مكثفات متماثلة ($10\,\mu\text{F}$)
* **Question:** Find the equivalent capacitance of the circuit if each of the six capacitors has $C = 10\,\mu\text{F}$ ($C_1$ in series with parallel group $C_2, C_3, C_4$ and parallel group $C_5, C_6$).
* **Given:** $C_1 = C_2 = C_3 = C_4 = C_5 = C_6 = 10\,\mu\text{F}$.
* **Required:** $C_{\text{eq}}$.
* **Law & Calculations:**
  1. توازي ($C_2, C_3, C_4$): $C_{234} = 10 + 10 + 10 = 30\,\mu\text{F}$.
  2. توازي ($C_5, C_6$): $C_{56} = 10 + 10 = 20\,\mu\text{F}$.
  3. توالي ($C_1, C_{234}, C_{56}$):

$$\frac{1}{C_{\text{eq}}} = \frac{1}{10} + \frac{1}{30} + \frac{1}{20} = \frac{6 + 2 + 3}{60} = \frac{11}{60} \implies C_{\text{eq}} = \frac{60}{11} \approx 5.45\,\mu\text{F}$$

* **Final Answer:** $C_{\text{eq}} \approx 5.45\,\mu\text{F}$

### 7.5 أسئلة الواجبات المرتبطة بالمحاضرة الخامسة (Assignment 4 — الأسئلة 12 إلى 20)

12. **An air-filled parallel plate capacitor has plates of area $100\,\text{cm}^2$ and separation $0.25\,\text{mm}$. What is its capacitance?** ($40\,\text{nF}$, $0.35\,\text{nF}$, $4.4\,\mu\text{F}$, $88\,\text{pF}$, $88\,\mu\text{F}$)
    * **الحل:** $C = \frac{(8.854 \times 10^{-12})(100 \times 10^{-4})}{0.25 \times 10^{-3}} = 3.54 \times 10^{-10}\,\text{F} \approx 0.35\,\text{nF}$. → **الإجابة: 0.35 nF**
13. **A parallel plate capacitor has a paper dielectric having dielectric strength $8.0\,\text{kV/mm}$ and dielectric constant $3.0$. The plate area is $3000\,\text{cm}^2$ and the plate separation is $0.50\,\text{mm}$. What is the capacitance?** ($16\,\text{nF}$, $4.2\,\text{nF}$, $5.3\,\text{nF}$, $1.6\,\text{nF}$, $4.2\,\text{pF}$)
    * **الحل:** $C = \frac{\kappa \varepsilon_0 A}{d} = \frac{3.0 \times (8.854 \times 10^{-12}) \times 0.30}{0.50 \times 10^{-3}} \approx 1.59 \times 10^{-8}\,\text{F} \approx 16\,\text{nF}$. → **الإجابة: 16 nF**
14. **The unit $\text{F}$, the farad, is equal to which of the following?** ($\text{V/m}$, $\text{V/C}$, $\text{V}^2/\text{C}$, $\text{C/V}$, $\text{C/V}^2$)
    * **الحل:** من $C = Q/\Delta V \implies 1\,\text{F} = 1\,\text{C/V}$. → **الإجابة: C/V**
15. **A parallel plate capacitor has a paper dielectric having dielectric strength $8.00\,\text{kV/mm}$ and dielectric constant $3.00$. The plate area is $3000\,\text{cm}^2$ and the plate separation is $0.500\,\text{mm}$. If $10.0\,\text{V}$ are applied to this capacitor, what is the charge on the capacitor?** ($50.0\,\mu\text{C}$, $42.0\,\text{nC}$, $159\,\text{nC}$, $16.0\,\text{nC}$, $42.0\,\mu\text{C}$)
    * **الحل:** من السؤال 13، $C = 15.94\,\text{nF}$، إذن $Q = C \Delta V = (15.94\,\text{nF})(10.0\,\text{V}) \approx 159\,\text{nC}$. → **الإجابة: 159 nC**
16. **If the area of the plates of a parallel plate capacitor is tripled and the plate separation is halved, by what factor does the capacitance change?** (triples, doubles, increases by a factor of 6, increases 1.5 times, decreases to 2/3)
    * **الحل:** $C' = \frac{\varepsilon_0 (3A)}{d/2} = 6 C$. → **الإجابة: It increases by a factor of 6.**
17. **If the plate area, plate separation, and dielectric constant all are doubled for a parallel plate capacitor, what happens to the capacitance?** (stays same, doubles, quadruples, halves, quarters)
    * **الحل:** $C' = \frac{(2\kappa)\varepsilon_0 (2A)}{2d} = 2 C$. → **الإجابة: It doubles.**
18. **If the potential difference across the plates of a capacitor is doubled, what happens to the energy stored?** (stays same, doubles, quadruples, halves, increases by 1.414)
    * **الحل:** $U = \frac{1}{2}C(\Delta V)^2 \implies U' = \frac{1}{2}C(2\Delta V)^2 = 4 U$. → **الإجابة: It quadruples.**
19. **A $22\,\mu\text{F}$ capacitor is charged to $100\,\text{V}$. What is the energy stored in the capacitor?** ($0.22\,\text{J}$, $0.11\,\text{J}$, $22\,\text{J}$, $11\,\text{J}$, $44\,\text{mJ}$)
    * **الحل:** $U = \frac{1}{2}C V^2 = \frac{1}{2}(22 \times 10^{-6})(100)^2 = 0.11\,\text{J}$. → **الإجابة: 0.11 J**
20. **To store $80\,\text{mJ}$ of energy in a $100\,\mu\text{F}$ capacitor, what voltage is necessary?**
    * **الحل:** $V = \sqrt{\frac{2U}{C}} = \sqrt{\frac{2(80 \times 10^{-3})}{100 \times 10^{-6}}} = \sqrt{1600} = 40\,\text{V}$. → **الإجابة: 40 V**

---
