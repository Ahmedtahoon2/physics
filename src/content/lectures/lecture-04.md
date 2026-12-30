---
{
  "lectureNumber": 4,
  "sectionNumber": 6,
  "slug": "04-electric-potential",
  "titleAr": "الجهد الكهربي وطاقة الوضع الكهربية",
  "titleEn": "Electric Potential & Potential Energy",
  "overview": "الشغل وطاقة الوضع وفرق الجهد الكهربي ككميات قياسية، العلاقة بين الجهد والمجال المنتظم وأسطح تساوي الجهد، وحساب الجهد وطاقة الوضع لأنظمة الشحنات النقطية.",
  "pdfStartPage": 29,
  "pdfEndPage": 36,
  "figuresCount": 9,
  "examplesCount": 3,
  "assignmentsCount": 18,
  "summary": [
    "الجهد الكهربي $V$ وطاقة الوضع $U$ كميات قياسية تُجمع جبرياً مع تعويض إشارة كل شحنة ($+$ أو $-$).",
    "في المجال المنتظم: $\\Delta V = -Ed$؛ خطوط المجال تتجه دائماً من الجهد المرتفع إلى الجهد المنخفض، وأسطح تساوي الجهد عمودية عليها.",
    "لشحنة نقطية: $V = kq/r$؛ ولنظام شحنات تُجمع طاقة كل زوج على حدة: $U = k\\sum_{i<j}\\frac{q_i q_j}{r_{ij}}$.",
    "تذكر وحدة الطاقة الذرية: $1\\,\\text{eV} = 1.60 \\times 10^{-19}\\,\\text{J}$، والوحدة المكافئة للفولت $\\text{J/C}$."
  ],
  "toc": [
    {
      "id": "lec-4-s-6-1",
      "title": "6.1 الشغل وطاقة الوضع وفرق الجهد الكهربي",
      "code": "6.1"
    },
    {
      "id": "lec-4-s-6-2",
      "title": "6.2 فرق الجهد في مجال منتظم وأسطح تساوي الجهد",
      "code": "6.2"
    },
    {
      "id": "lec-4-s-6-3",
      "title": "6.3 الجهد وطاقة الوضع لشحنة نقطية ونظام شحنات",
      "code": "6.3"
    },
    {
      "id": "lec-4-s-6-3-1",
      "title": "6.3.1 تنبيهات وخدع الدكتور في المحاضرة الرابعة (محتوى شفهي ومؤكد للامتحان)",
      "code": "6.3.1"
    },
    {
      "id": "lec-4-s-6-4",
      "title": "6.4 مسائل المحاضرة الرابعة (Lecture 4 Examples)",
      "code": "6.4"
    },
    {
      "id": "lec-4-s-6-5",
      "title": "6.5 أسئلة الواجبات المرتبطة بالمحاضرة الرابعة",
      "code": "6.5"
    }
  ]
}
---

### 6.1 الشغل وطاقة الوضع وفرق الجهد الكهربي
عند وضع شحنة اختبار $q_0$ في مجال كهربي $\vec{E}$، تتأثر بقوة $\vec{F} = q_0\vec{E}$. إذا تحركت إزاحة تفاضلية $d\vec{l}$، فإن الشغل الذي يبذله المجال يساوي $dW = q_0\vec{E}\cdot d\vec{l}$. وبما أن الشغل المبذول بواسطة المجال يُستنزف من طاقة الوضع ($dU = -dW$):

$$\Delta U = U_B - U_A = -q_0 \int_A^B \vec{E}\cdot d\vec{l}$$

يُعرَّف **فرق الجهد الكهربي ($\Delta V$)** بين نقطتين $A$ و$B$ بأنه التغير في طاقة الوضع مقسوماً على الشحنة:

$$\Delta V = V_B - V_A = \frac{\Delta U}{q_0} = -\int_A^B \vec{E}\cdot d\vec{l}$$

* **وحدة القياس:** جول/كولوم ($\text{J/C}$) وتكافئ **الفولت ($\text{Volt - V}$)**.
* **الطبيعة القياسية للجهد:** الجهد وطاقة الوضع **كميات قياسية (Scalar Quantities)** لا اتجاه لها، ولا تُحلل لمركبات، وتُجمع جمعاً جبرياً مع مراعاة إشارة كل شحنة.
* **الجهد عند نقطة واحدة $V_P$:** باعتبار المرجع في المالانهاية ($V_\infty = 0$):

$$V_P = -\int_\infty^P \vec{E}\cdot d\vec{l}$$

* **وحدة الإلكترون-فولت (Electron-Volt: $\text{eV}$):** هي الطاقة التي يكتسبها أو يفقدها نظام (شحنة-مجال) عندما تتحرك شحنة مقدارها $e$ عبر فرق جهد مقداره $1\,\text{V}$:

$$1\,\text{eV} = 1.60 \times 10^{-19}\,\text{J}$$

### 6.2 فرق الجهد في مجال منتظم وأسطح تساوي الجهد
في المجال الكهربي المنتظم ($\vec{E}$ ثابت مقداراً واتجاهاً):

$$\Delta V = V_B - V_A = -E \cdot d$$

حيث $d$ هي الإزاحة الموازية لخطوط المجال.

* **دلالة الإشارة السالبة:** تتجه خطوط المجال الكهربي دائماً **من منطقة الجهد المرتفع إلى منطقة الجهد المنخفض** ($V_B < V_A$). إذا تحركت شحنة موجبة في اتجاه المجال تقل طاقة وضعها ($\Delta U < 0$)، وإذا تحركت عكسه باتجاه اللوح الموجب تزداد طاقة وضعها.
* **أسطح تساوي الجهد (Equipotential Surfaces):** هي سطوح عمودية دائماً على خطوط المجال، وتكون جميع نقاطها متساوية في الجهد (فرق الجهد بين أي نقطتين عليها يساوي صفراً).

### 6.3 الجهد وطاقة الوضع لشحنة نقطية ونظام شحنات
* **الجهد الناتج عن شحنة نقطية** (بالتكامل من $\infty$ إلى $r$):

$$V = k \frac{q}{r}$$

* **الجهد الكلي لعدة شحنات نقطية:**

$$V = k \sum_i \frac{q_i}{r_i}$$

* **طاقة الوضع لزوج من الشحنات:**

$$U = q_2 V_1 = k \frac{q_1 q_2}{r_{12}}$$

* **طاقة الوضع لنظام من 3 شحنات** (نجمع لكل زوج شحنات على حدة جمعاً جبرياً):

$$U = k \left( \frac{q_1 q_2}{r_{12}} + \frac{q_1 q_3}{r_{13}} + \frac{q_2 q_3}{r_{23}} \right)$$

### 6.3.1 تنبيهات وخدع الدكتور في المحاضرة الرابعة (محتوى شفهي ومؤكد للامتحان)

1. **مسألة البطارية بين لوحين (تكررت 4 مرات في الامتحانات):** بطارية $12\,\text{V}$ متصلة بلوحين المسافة بينهما $d = 0.3\,\text{cm}$ ($0.3 \times 10^{-2}\,\text{m}$) في مجال منتظم، المطلوب حساب شدة المجال $E = \frac{\Delta V}{d} = \frac{12}{0.3 \times 10^{-2}} = 4000\,\text{V/m}$ (مع الانتباه لتحويل المسافة إلى متر).
2. **أسئلة الفهم على الجهد واتجاه المجال وأسطح تساوي الجهد:** أشار الدكتور إلى أهمية سؤال: ماذا يحدث للجهد أو طاقة الوضع عند تحريك شحنة موجبة ناحية اللوح الموجب (**تزداد**) أو مع اتجاه المجال (**تقل**)، بالإضافة لمقارنة جهد نقاط على رسمة لمعرفة النقاط الواقعة على سطح تساوي الجهد (Equipotential Surface) حيث تتساوى النقاط الواقعة على نفس العمودي على خطوط المجال ($V_B = V_C < V_A$).
3. **خدعة الإشارات والمطلوب في باب الجهد:** شدد الدكتور على التفريق الدقيق بين طلب **Electric Potential** ($V$) وطلب **Electric Potential Energy** ($U$)، والتنبيه على أننا في قوانين الجهد نعوّض **بإشارة الشحنة** ($+$ أو $-$) دون تحليل متجهات لأنها كميات قياسية، عكس القوة والمجال.
4. **مسألة الواجب المرشحة بقوة:** أكد الدكتور صراحة أنه سيأتي في الامتحان النهائي بمثل مسألة الواجب التي تطلب حساب طاقة الوضع الكلية لنظام مكون من **3 شحنات** (أو مسألة الشحنتين مع إضافة شحنة ثالثة عند نقطة معينة).

### 6.4 مسائل المحاضرة الرابعة (Lecture 4 Examples)

#### مثال (1) — شدة المجال بين لوحين متصلين ببطارية
* **Question:** A battery has a potential difference $\Delta V = 12\,\text{V}$ connected between two parallel plates separated by $d = 0.3\,\text{cm}$. Assuming the electric field between the plates is uniform, calculate the magnitude of the electric field $E$.
* **Given:** $\Delta V = 12\,\text{V}$، $d = 0.3\,\text{cm} = 0.3 \times 10^{-2}\,\text{m}$.
* **Required:** مقدار شدة المجال الكهربي $E$.
* **Law:** $E = \frac{|\Delta V|}{d}$.
* **Substitution & Calculations:**

$$E = \frac{12\,\text{V}}{0.3 \times 10^{-2}\,\text{m}} = 4 \times 10^3\,\text{V/m} = 4000\,\text{V/m}$$

* **Final Answer:** $E = 4000\,\text{V/m}$

#### مثال (2) — حركة بروتون في مجال كهربي منتظم
* **Question:** A proton is released from rest ($v_A = 0$) in a uniform electric field of magnitude $E = 8.0 \times 10^4\,\text{V/m}$ directed along the $+x$ axis. The proton undergoes a displacement of $d = 0.5\,\text{m}$ in the direction of the field. Find (A) the change in electric potential $\Delta V$, and (B) the change in electric potential energy $\Delta U$.
* **Given:** $E = 8.0 \times 10^4\,\text{V/m}$، $d = 0.5\,\text{m}$، $q_0 = +1.6 \times 10^{-19}\,\text{C}$.
* **Required:** (A) $\Delta V$، (B) $\Delta U$.
* **Law:** $\Delta V = -E d$، و $\Delta U = q_0 \Delta V$.
* **Substitution & Calculations:**
  * **(A):** $\Delta V = -(8.0 \times 10^4)(0.5) = -4.0 \times 10^4\,\text{V}$.
  * **(B):** $\Delta U = (1.6 \times 10^{-19})(-4.0 \times 10^4) = -6.4 \times 10^{-15}\,\text{J}$.
* **Final Answer:** (A) $\Delta V = -4.0 \times 10^4\,\text{V}$، (B) $\Delta U = -6.4 \times 10^{-15}\,\text{J}$.

#### مثال (3) — الجهد وطاقة الوضع لنظام شحنات نقطية
* **Question:** A charge $q_1 = 2.00\,\mu\text{C}$ is located at the origin $(0,0)$ and a charge $q_2 = -6.00\,\mu\text{C}$ is located at $(0, 3.00)\,\text{m}$. (A) Find the total electric potential due to these charges at point $P(4.00, 0)\,\text{m}$. (B) Find the change in potential energy of the system plus a third charge $q_3 = 3.00\,\mu\text{C}$ as it moves from infinity to point $P$.
* **Given:** $q_1 = +2.00\,\mu\text{C}$ عند $(0,0)$، $q_2 = -6.00\,\mu\text{C}$ عند $(0, 3.00)\,\text{m}$، النقطة $P(4.00, 0)\,\text{m}$، $q_3 = +3.00\,\mu\text{C}$.
* **Required:** (A) $V_P$، (B) $U_P$.
* **Law:** $V_P = k\left(\frac{q_1}{r_1} + \frac{q_2}{r_2}\right)$، و $U_P = q_3 V_P$.
* **Substitution & Calculations:**
  * المسافات: $r_1 = 4.00\,\text{m}$، ومن فيثاغورس $r_2 = \sqrt{3.00^2 + 4.00^2} = 5.00\,\text{m}$.
  * **(A):**

$$V_P = (8.988 \times 10^9)\left(\frac{2 \times 10^{-6}}{4.00} + \frac{-6 \times 10^{-6}}{5.00}\right) = (8.988 \times 10^9)(-0.7 \times 10^{-6}) = -6.29 \times 10^3\,\text{V}$$

  * **(B):**

$$U_P = q_3 V_P = (3 \times 10^{-6})(-6.29 \times 10^3) = -1.89 \times 10^{-2}\,\text{J}$$

* **Final Answer:** (A) $V_P = -6.29 \times 10^3\,\text{V}$، (B) $U_P = -1.89 \times 10^{-2}\,\text{J}$.

### 6.5 أسئلة الواجبات المرتبطة بالمحاضرة الرابعة

#### من الواجب الثالث (Assignment 3):
* **Q23. A point charge $2\,\text{nC}$ is located at origin. What is the potential at $(1,0,0)$?**
  a. $12\,\text{V}$  b. $14\,\text{V}$  c. $16\,\text{V}$  d. $18\,\text{V}$
  * **الشرح والحل:** $r = 1\,\text{m}$، $V = \frac{k q}{r} = \frac{(9 \times 10^9)(2 \times 10^{-9})}{1} = 18\,\text{V}$. → **الإجابة: d. 18 V**
* **Q24. How much work is done in moving a charge of $2\,\text{C}$ across two points having a potential difference of $5\,\text{V}$?**
  a. $0.4\,\text{J}$  b. $2.5\,\text{J}$  c. $10\,\text{J}$  d. $20\,\text{J}$
  * **الشرح والحل:** $W = q \Delta V = 2 \times 5 = 10\,\text{J}$. → **الإجابة: c. 10 J**
* **Q25. $1\,\text{volt}$ is equivalent to ……**
  a. Newton/sec  b. Newton/Coulomb  c. Joule/Coulomb  d. Joule/sec → **الإجابة: c. Joule/Coulomb**
* **Q26. If the charge is placed at infinity, its potential is**
  a. zero  b. infinite  c. $1$  d. $-1$ → **الإجابة: a. zero**
* **Q27. If we move a positive charge to a positive plate, then potential energy of charge is…….**
  a. decreased  b. increased  c. remains constant  d. dissipated
  * **الشرح والحل:** التحرك نحو اللوح الموجب يعني التحرك عكس المجال إلى جهد أعلى، مما يزيد طاقة الوضع للشحنة الموجبة. → **الإجابة: b. increased**
* **Q28. Two isolated metallic spheres, one with a radius $R$ and another with a radius $3R$, each carries a charge $Q$ uniformly distributed over the entire surface. Which sphere stores more electric energy ($U$)?**
  a. the smaller sphere  b. the larger sphere  c. both have the same energy  d. needs more information
  * **الشرح والحل:** طاقة الكرة المشحونة $U = \frac{k Q^2}{2r}$ (أو $U = \frac{Q^2}{2C}$ حيث $C = \frac{r}{k}$). بثبات $Q$، تتناسب الطاقة عكسياً مع نصف القطر، فتخزن الكرة الأصغر طاقة أكبر. → **الإجابة: a. the smaller sphere**
* **Q29. The energy a charge-field system gains or loses when a charge of magnitude $e$ is moved through a potential difference of $1\,\text{volt}$.**
  a. Potential energy  b. Kinetic energy  c. Electron-volt  d. Electrical power → **الإجابة: c. Electron-volt**

#### من الواجب الرابع (Assignment 4 — الأسئلة 1 إلى 11):
1. **Doubling both charges changes the potential energy for a pair of point charges by a factor of:** ($2$, $4$, $1/2$, $1/4$, $1$)
   * **الحل:** $U = k\frac{q_1 q_2}{r} \implies U' = k\frac{(2q_1)(2q_2)}{r} = 4U$. → **الإجابة: 4.**
2. **Tripling the separation between charges changes the potential energy of a pair of point charges by a factor of:** ($3$, $9$, $1/3$, $1/9$, $1$)
   * **الحل:** $U$ يتناسب عكسياً مع $r$، إذن يتغير بمعامل $1/3$. → **الإجابة: 1/3.**
3. **The potential energy of a $3.5\,\text{pC}$ charge separated by $6.2\,\text{cm}$ from a $1.6\,\mu\text{C}$ charge is:** ($1.3\times 10^{-7}\,\text{J}$, $8.1\times 10^{-7}\,\text{J}$, $1.2\times 10^{-5}\,\text{J}$, $8.1\times 10^{-5}\,\text{J}$, $1.0\times 10^{-5}\,\text{J}$)
   * **الحل:** $U = \frac{(8.99 \times 10^9)(3.5 \times 10^{-12})(1.6 \times 10^{-6})}{0.062} \approx 8.1 \times 10^{-7}\,\text{J}$. → **الإجابة: 8.1 × 10⁻⁷ J.**
4. **The SI unit for electric potential energy is equivalent to:** ($\text{N}\cdot\text{m}^2$, $\text{V}\cdot\text{C}$, $\text{N/m}$, $\text{C}\cdot\text{m}^2$, none)
   * **الحل:** $U = q V$ فالوحدة هي $\text{V}\cdot\text{C}$ (تكافئ الجول). → **الإجابة: V·C.**
5. **Three point charges, $q_1 = 2.0\,\mu\text{C}$, $q_2 = 2.0\,\mu\text{C}$, and $q_3 = -1.0\,\mu\text{C}$, are located at the vertices of an equilateral triangle of side length $30\,\text{cm}$. What is the potential energy of this arrangement?** ($0.24\,\text{J}$, $0.12\,\text{J}$, $-0.24\,\text{J}$, $-0.12\,\text{J}$, $0$)
   * **الحل:** $q_1 q_2 + q_1 q_3 + q_2 q_3 = (2)(2) + (2)(-1) + (2)(-1) = 4 - 2 - 2 = 0 \implies U = 0$. → **الإجابة: 0**
6. **Three point charges, $q_1$, $q_2$, and $q_3$, are located at the vertices of an equilateral triangle. If $q_1 = q_2$, what value must $q_3$ have so that the total potential energy of the arrangement is zero?** ($q_1$, $0.5q_1$, $-0.5q_1$, $(q_1+q_2)/2$, no value)
   * **الحل:** $q_1^2 + 2 q_1 q_3 = 0 \implies q_3 = -0.5 q_1$. → **الإجابة: $-0.5\,q_1$**
7. **The unit of electric potential, the volt, is equal to a:** ($\text{C}\cdot\text{N}$, $\text{C}^2\cdot\text{N/s}$, $\text{J}^2/\text{C}$, $\text{J/C}$, $\text{J/C}^2$)
   * **الحل:** $V = U/q \implies \text{J/C}$. → **الإجابة: J/C.**
8. **A $2.5\text{-mC}$ charge is on the y-axis at $y = 3.0\,\text{m}$, and a $6.3\text{-mC}$ charge is on the x-axis at $x = 3.0\,\text{m}$. What is the direction of the electric potential at the origin?** ($22.0^\circ$, $168^\circ$, $292^\circ$, $332^\circ$, potential has no direction)
   * **الحل:** الجهد كمية قياسية (Scalar) وليس له اتجاه. → **الإجابة: potential has no direction**
9. **A $3.6\,\mu\text{C}$ charge is moved from a position where its electric potential energy is $7.2\,\text{mJ}$ to a position where its potential energy is $1.8\,\text{mJ}$. What is the potential at the first position?** ($1500\,\text{V}$, $2000\,\text{V}$, $-2000\,\text{V}$, $3500\,\text{V}$, $-1500\,\text{V}$)
   * **الحل:** $V_1 = \frac{U_1}{q} = \frac{7.2 \times 10^{-3}}{3.6 \times 10^{-6}} = 2000\,\text{V}$. → **الإجابة: 2000 V**
10. **What is the potential at a distance of $0.0529\,\text{nm}$ from a proton?** ($13.6\,\text{V}$, $-13.6\,\text{V}$, $27.2\,\text{V}$, $-27.2\,\text{V}$, $9.11\,\text{pC}$)
    * **الحل:** $V = \frac{(8.99 \times 10^9)(1.60 \times 10^{-19})}{0.0529 \times 10^{-9}} \approx 27.2\,\text{V}$. → **الإجابة: 27.2 V**
11. **How much charge is on a conducting sphere of diameter $20\,\mu\text{m}$ if its surface potential is $50\,\text{mV}$?** ($50 \times 10^{-19}\,\text{C}$, $56 \times 10^{-18}\,\text{C}$, $14 \times 10^{-17}\,\text{C}$, $32 \times 10^{-16}\,\text{C}$, $1.6 \times 10^{-19}\,\text{C}$)
    * **الحل:** $r = 10\,\mu\text{m} = 10 \times 10^{-6}\,\text{m}$، $q = \frac{V r}{k} = \frac{(50 \times 10^{-3})(10 \times 10^{-6})}{8.99 \times 10^9} \approx 5.56 \times 10^{-17}\,\text{C} = 56 \times 10^{-18}\,\text{C}$. → **الإجابة: 56 × 10⁻¹⁸ C**

---
