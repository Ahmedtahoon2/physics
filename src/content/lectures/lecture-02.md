---
{
  "lectureNumber": 2,
  "sectionNumber": 4,
  "slug": "02-electric-field-charged-particles",
  "titleAr": "المجال الكهربي وحركة الجسيمات المشحونة",
  "titleEn": "Electric Field & Motion of Charged Particles",
  "overview": "تعريف شدة المجال الكهربي ومجال الشحنات النقطية والتوزيعات المتصلة، خصائص خطوط المجال الكهربي، وحركة البروتون والإلكترون في مجال منتظم.",
  "pdfStartPage": 12,
  "pdfEndPage": 19,
  "figuresCount": 11,
  "examplesCount": 2,
  "assignmentsCount": 19,
  "summary": [
    "المجال الكهربي $\\vec{E} = \\vec{F}_e / q_0$ بوحدة $\\text{N/C}$ أو $\\text{V/m}$، ويخرج من الشحنة الموجبة ويدخل إلى السالبة.",
    "كثافات الشحنة: الطولية $\\lambda = Q/l$، السطحية $\\sigma = Q/A$، والحجمية $\\rho = Q/V$.",
    "خطوط المجال لا تتقاطع أبداً، وتقاربها يدل على شدة مجال أكبر، وعددها يتناسب طردياً مع مقدار الشحنة.",
    "الشحنة الموجبة تتسارع مع اتجاه المجال، والسالبة (الإلكترون) تتسارع عكسه في مسار مكافئ."
  ],
  "toc": [
    {
      "id": "lec-2-s-4-1",
      "title": "4.1 تعريف المجال الكهربي ومجال الشحنة النقطية",
      "code": "4.1"
    },
    {
      "id": "lec-2-s-4-2",
      "title": "4.2 توزيع الشحنات المتصل (Continuous Charge Distribution)",
      "code": "4.2"
    },
    {
      "id": "lec-2-s-4-3",
      "title": "4.3 خطوط المجال الكهربي (Electric Field Lines)",
      "code": "4.3"
    },
    {
      "id": "lec-2-s-4-4",
      "title": "4.4 حركة الجسيمات المشحونة في مجال منتظم (Motion of Charged Particles)",
      "code": "4.4"
    },
    {
      "id": "lec-2-s-4-5",
      "title": "4.5 مسائل المحاضرة الثانية (Lecture 2 Examples)",
      "code": "4.5"
    },
    {
      "id": "lec-2-s-4-6",
      "title": "4.6 أسئلة الواجبات المرتبطة بالمحاضرة الثانية",
      "code": "4.6"
    }
  ]
}
---

### 4.1 تعريف المجال الكهربي ومجال الشحنة النقطية
يُعرَّف متجه المجال الكهربي $\vec{E}$ عند نقطة ما بأنه القوة الكهربية $\vec{F}_e$ المؤثرة على شحنة اختبار موجبة $q_0$ مقسوماً على مقدار تلك الشحنة:

$$\vec{E} = \frac{\vec{F}_e}{q_0} \implies \vec{F}_e = q_0 \vec{E}$$

* **وحدة القياس:** نيوتن/كولوم ($\text{N/C}$).
* **مجال شحنة نقطية $q$ على بُعد $r$:**

$$E = k \frac{|q|}{r^2}$$

* **اتجاه المجال:** يبتعد قطرياً للخارج عن الشحنة المصدر الموجبة ($q > 0$)، ويتجه قطرياً للداخل نحو الشحنة المصدر السالبة ($q < 0$).
* **المجال الناتج عن عدة شحنات نقطية:** يساوي المجموع الاتجاهي للمجالات الناتجة عن كل شحنة:

$$\vec{E} = \vec{E}_1 + \vec{E}_2 + \dots = k \sum_i \frac{q_i}{r_i^2} \hat{r}_i$$

### 4.2 توزيع الشحنات المتصل (Continuous Charge Distribution)
عندما تكون الشحنة موزعة بانتظام على جسم متصل وليس في نقاط منفردة، نقسم الجسم إلى عناصر صغيرة $\Delta q$ ونُجري التكامل:

$$\vec{E} = k \int \frac{dq}{r^2} \hat{r}$$

| نوع التوزيع | الرمز | التعريف الرياضي | الوحدة |
| :--- | :--- | :--- | :--- |
| الكثافة الطولية (Linear) | $\lambda$ | $\lambda = \frac{Q}{l}$ | $\text{C/m}$ |
| الكثافة السطحية (Surface) | $\sigma$ | $\sigma = \frac{Q}{A}$ | $\text{C/m}^2$ |
| الكثافة الحجمية (Volume) | $\rho$ | $\rho = \frac{Q}{V}$ | $\text{C/m}^3$ |

### 4.3 خطوط المجال الكهربي (Electric Field Lines)
* تخرج الخطوط من الشحنة الموجبة وتنتهي عند الشحنة السالبة (في الاتجاه التقليدي من الموجب إلى السالب).
* **كثافة الخطوط** (عدد الخطوط المارة عمودياً بوحدة المساحة) تتناسب طردياً مع شدة المجال الكهربي؛ فكلما تقاربت الخطوط كان المجال أقوى، وكلما تباعدت كان أضعف.
* **عدد الخطوط** الخارجة من الشحنة أو الداخلة إليها يتناسب طردياً مع مقدار الشحنة (مثلاً: شحنة $+2q$ يخرج منها ضعف عدد الخطوط التي تنتهي عند $-q$).
* **لا تتقاطع خطوط المجال الكهربي أبداً** لأن تقاطعها يعني وجود اتجاهين مختلفين للمجال عند نفس النقطة.

> **شرح الرسومات الفيزيائية:** في رسم ثنائي القطب ($+q, -q$) تتساوى أعداد الخطوط الخارجة من الموجب والداخلة للسالب. في رسم شحنتين متشابهتين ($+q, +q$) تتنافر الخطوط وتوجد نقطة انعدام للمجال في المنتصف ($C$). وفي رسم شحنتين غير متساويتين ($+2q, -q$) يخرج ضعف عدد الخطوط من $+2q$ مقارنة بالداخلة في $-q$.

### 4.4 حركة الجسيمات المشحونة في مجال منتظم (Motion of Charged Particles)
* إذا وُضع جسيم موجب الشحنة في مجال كهربي، تكون عجلته (تسارعه) **في نفس اتجاه المجال الكهربي**.
* إذا وُضع جسيم سالب الشحنة (مثل الإلكترون)، تكون عجلته **في عكس اتجاه المجال الكهربي**، ويتحرك في مسار مكافئ (Parabolic) إذا دخل أفقياً بين لوحين مشحونين.

### 4.5 مسائل المحاضرة الثانية (Lecture 2 Examples)

#### مثال (1) — القوة الكهربية على بروتون في مجال منتظم
* **Question:** Find the electric force on a proton placed in an electric field of $2 \times 10^4\,\text{N/C}$ directed along the positive X-axis.
* **Given:** $E = 2 \times 10^4\,\text{N/C}$ باتجاه $+x$، شحنة البروتون $q_0 = +e = 1.6 \times 10^{-19}\,\text{C}$.
* **Required:** القوة الكهربية $F$ واتجاهها.
* **Law:** $F = q_0 E$.
* **Substitution:** $F = (1.6 \times 10^{-19})(2 \times 10^4)$.
* **Calculations:** $F = 3.2 \times 10^{-15}\,\text{N}$. وبما أن الشحنة موجبة فالاتجاه مع المجال ($+x$).
* **Final Answer:** $F = 3.2 \times 10^{-15}\,\text{N}$ في اتجاه محور $+x$.

#### مثال (2) — محصلة المجال الكهربي لشحنتين في المستوى
* **Question:** A charge $q_1 = 7\,\mu\text{C}$ is located at the origin, and a second charge $q_2 = -5\,\mu\text{C}$ is located on the X-axis at $0.3\,\text{m}$ from the origin. Find the electric field at the point $P$ with coordinates $(0, 0.4)\,\text{m}$.
* **Given:** $q_1 = +7 \times 10^{-6}\,\text{C}$ عند $(0,0)$، $q_2 = -5 \times 10^{-6}\,\text{C}$ عند $(0.3, 0)$، النقطة $P$ عند $(0, 0.4)\,\text{m}$.
* **Required:** مقدار واتجاه المجال الكهربي الكلي $\vec{E}$ عند $P$.
* **Law:** $E = k\frac{|q|}{r^2}$، والتحليل إلى مركبتي $x$ و$y$.
* **Substitution & Calculations:**
  1. **مجال الشحنة الأولى $E_1$:** المسافة $r_1 = 0.4\,\text{m}$، وبما أن $q_1$ موجبة يتجه $\vec{E}_1$ للأعلى ($+y$):

$$E_1 = \frac{(9 \times 10^9)(7 \times 10^{-6})}{(0.4)^2} = 3.94 \times 10^5\,\text{N/C}$$

  2. **مجال الشحنة الثانية $E_2$:** المسافة $r_2 = \sqrt{0.3^2 + 0.4^2} = 0.5\,\text{m}$، وبما أن $q_2$ سالبة يتجه $\vec{E}_2$ نحوها (في الربع الرابع بزاوية $\theta$ حيث $\cos\theta = \frac{0.3}{0.5}$ و$\sin\theta = \frac{0.4}{0.5}$):

$$E_2 = \frac{(9 \times 10^9)(5 \times 10^{-6})}{(0.5)^2} = 1.8 \times 10^5\,\text{N/C}$$

  3. **المركبات الكلية:**

$$E_x = E_2 \cos\theta = (1.8 \times 10^5)\left(\frac{0.3}{0.5}\right) = 1.08 \times 10^5 \approx 1.1 \times 10^5\,\text{N/C}$$

$$E_y = E_1 - E_2 \sin\theta = 3.94 \times 10^5 - (1.8 \times 10^5)\left(\frac{0.4}{0.5}\right) = 2.5 \times 10^5\,\text{N/C}$$

  4. **المقدار والاتجاه:**

$$E = \sqrt{(1.1 \times 10^5)^2 + (2.5 \times 10^5)^2} = 2.7 \times 10^5\,\text{N/C}$$

$$\Phi = \operatorname{atan2}(E_y, E_x) = \tan^{-1}\left(\frac{2.5 \times 10^5}{1.1 \times 10^5}\right) \approx 66^\circ \quad (E_x > 0,\, E_y > 0 \implies \text{Q1})$$

* **Final Answer:** $E = 2.7 \times 10^5\,\text{N/C}$ بزاوية $66^\circ$ مع محور $+x$.

### 4.6 أسئلة الواجبات المرتبطة بالمحاضرة الثانية

#### من الواجب الثاني (Assignment 2):
1. **What is the magnitude of the electric field $30.0\,\text{cm}$ from a point charge of $0.35\,\mu\text{C}$?**
   A) $1.2 \times 10^{-2}\,\text{N/C}$  B) $9.5 \times 10^4\,\text{N/C}$  C) $9.5 \times 10^{-4}\,\text{N/C}$  D) $3.5 \times 10^4\,\text{N/C}$  E) $1.1 \times 10^4\,\text{N/C}$
   * **الشرح والحل:** $E = k\frac{q}{r^2} = \frac{(8.99 \times 10^9)(0.35 \times 10^{-6})}{(0.30)^2} \approx 3.5 \times 10^4\,\text{N/C}$.
   * **الإجابة الصحيحة:** **D) 3.5 × 10⁴ N/C**

2. **The electric field has a magnitude of $3.00\,\text{N/C}$ at a distance of $60.0\,\text{cm}$ from a point charge. What is the charge?**
   A) $3.00\,\text{nC}$  B) $1.40\,\text{nC}$  C) $120\,\text{pC}$  D) $12.0\,\mu\text{C}$  E) $36.0\,\text{mC}$
   * **الشرح والحل:** $q = \frac{E r^2}{k} = \frac{3.00 \times (0.60)^2}{8.99 \times 10^9} = 1.20 \times 10^{-10}\,\text{C} = 120\,\text{pC}$.
   * **الإجابة الصحيحة:** **C) 120 pC**

3. **A $3.7\,\text{pC}$ charge experiences a force of $8.1 \times 10^{-7}\,\text{N}$ in an electric field. What is the magnitude of the electric field?**
   A) $1.2 \times 10^{-3}\,\text{N/C}$  B) $3.00 \times 10^5\,\text{N/C}$  C) $12\,\text{N/C}$  D) $4.3 \times 10^{-6}\,\text{N/C}$  E) $2.2 \times 10^5\,\text{N/C}$
   * **الشرح والحل:** $E = \frac{F}{q} = \frac{8.1 \times 10^{-7}}{3.7 \times 10^{-12}} \approx 2.2 \times 10^5\,\text{N/C}$.
   * **الإجابة الصحيحة:** **E) 2.2 × 10⁵ N/C**

4. **In a diagram of electric field lines, what is represented by lines that are drawn closer together?**
   A) a more positive field  B) a more negative field  C) nothing (artistic license)  D) a stronger field  E) a weaker field
   * **الشرح والحل:** تقارب خطوط المجال يدل على زيادة كثافتها، أي مجال أقوى.
   * **الإجابة الصحيحة:** **D) a stronger field**

5. **In a diagram of electric field lines, $q_1$ has $9$ lines going into it and $q_2$ has $27$ lines going out of it. If one of the charges is $-40\,\text{mC}$, which of the following could be the other one?**
   A) $18.0\,\text{mC}$  B) $120\,\text{mC}$  c) $-120\,\text{mC}$  D) $-18.0\,\text{mC}$  E) none of these choices are correct
   * **الشرح والحل:** الخطوط داخلة إلى $q_1$ إذن $q_1$ سالبة ($-40\,\text{mC}$)، والخطوط خارجة من $q_2$ إذن $q_2$ موجبة. وبما أن عدد خطوط $q_2$ ثلاثة أضعاف $q_1$ ($27 / 9 = 3$)، فإن $q_2 = +3 \times 40 = +120\,\text{mC}$.
   * **الإجابة الصحيحة:** **B) 120 mC**

6. **A proton is moving in an electric field. The direction of the acceleration of the proton is**
   A) in the direction the proton is moving.  B) perpendicular to the direction the proton is moving.  C) in the direction of the electric field.  D) opposite the direction of the electric field.  E) opposite the direction the proton is moving.
   * **الشرح والحل:** البروتون موجب الشحنة، لذا تتجه قوته وعجلته في نفس اتجاه المجال الكهربي.
   * **الإجابة الصحيحة:** **C) in the direction of the electric field.**

12. **The symbols $\rho$, $\lambda$, and $\sigma$ are used to represent, respectively, the charge density per unit**
    A) area, length, and volume.  B) length, volume, and area.  C) volume, length, and area.  D) volume, area, and length.  E) area, volume, and length.
    * **الشرح والحل:** $\rho$ حجمية (volume)، $\lambda$ طولية (length)، $\sigma$ سطحية (area).
    * **الإجابة الصحيحة:** **C) volume, length, and area.**

#### من الواجب الثالث (Assignment 3):
* **Q1. Which one of the following is the unit of electric field?** a. Coulomb  b. Newton  c. Volt  d. N/C → **الإجابة الصحيحة: d. N/C** (من $E = F/q$).
* **Q3. The conventional direction of electric field is…….** a. Positive to negative  b. Negative to positive  c. No specific direction  d. Direction cannot be determined → **الإجابة الصحيحة: a. Positive to negative**.
* **Q4. Electric field originates at ………** a. Positive charge  b. Negative charge  c. Neither positive nor negative  d. Both positive and negative → **الإجابة الصحيحة: a. Positive charge**.
* **Q5. Electric field terminates at ……** a. Positive charge  b. Negative charge  c. Neither positive nor negative  d. Both positive and negative → **الإجابة الصحيحة: b. Negative charge**.
* **Q6. Which among the following statements is true with regard to electric field lines?** a. Electric field lines always intersect  b. Electric field lines may or may not intersect  c. Electric field lines can be seen  d. Electric field lines never intersect → **الإجابة الصحيحة: d. Electric field lines never intersect**.
* **Q7. In uniform fields, all points have ………. field strength.** a. Zero  b. Same  c. Infinity  d. Different → **الإجابة الصحيحة: b. Same**.
* **Q8. Which, among the following is the correct expression for an electric field?** a. $E=F/C$  b. $E=F*C$  c. $E=F/Q$  d. $E=F*Q$ → **الإجابة الصحيحة: c. E=F/Q**.
* **Q10. Electric field lines provide information about ……………** a. field strength  b. direction  c. nature of charge  d. all of these → **الإجابة الصحيحة: d. all of these**.
* **Q12. Consider a region inside which, there are various types of charges, but the total charge is zero. At points outside the region**
  a. the electric field is necessarily zero.
  b. the electric field is due to the dipole moment of the charge distribution only.
  c. the dominant electric field is inversely proportional to $r^3$, (distance from origin).
  d. the work done to move a charged particle along a closed path, away from the region will not be zero.
  * **الشرح والحل:** عندما تكون الشحنة الكلية صفراً (مثل ثنائي القطب الكهربي)، يتلاشى حد الشحنة المفردة ($1/r^2$) ويسود المجال الناتج عن عزم ثنائي القطب الذي يتناسب عكسياً مع مكعب المسافة ($E \propto 1/r^3$).
  * **الإجابة الصحيحة:** **c. the dominant electric field is inversely proportional to r³, (distance from origin).**
* **Q14. A point charge $Q$ is far from all other charges. At a distance of $2\,\text{m}$ from $Q$, the electric field is $20\,\text{N/C}$. What is the force a charge of $5\,\text{Coulombs}$ feels?**
  a. $4\,\text{N}$  b. $100\,\text{N}$  c. $40\,\text{N}$  d. $10\,\text{N}$
  * **الشرح والحل:** $F = q E = 5 \times 20 = 100\,\text{N}$.
  * **الإجابة الصحيحة:** **b. 100 N**
* **Q15. An electrostatic force of $2 \times 10^2$ newtons is exerted on a charge of $4\,\text{coulomb}$ at point $P$ in an electric field. The magnitude of the electric field intensity at $P$ is**
  a. $8 \times 10^2\,\text{N/C}$  b. $5\,\text{N/C}$  c. $2 \times 10^{-2}\,\text{N/C}$  d. $50\,\text{N/C}$
  * **الشرح والحل:** $E = \frac{F}{q} = \frac{200}{4} = 50\,\text{N/C}$.
  * **الإجابة الصحيحة:** **d. 50 N/C**
* **Q16. $Q_A$ and $Q_B$ are two charges creating an electric field. Based on the electric field lines (lines leaving $Q_A$ and entering $Q_B$), we can conclude**
  a. $Q_A$ and $Q_B$ are both positive  b. $Q_A$ and $Q_B$ are both negative  c. $Q_A$ is positive and $Q_B$ is negative  d. $Q_A$ is negative and $Q_B$ is positive
  * **الشرح والحل:** تخرج الخطوط من $Q_A$ فهي موجبة، وتدخل إلى $Q_B$ فهي سالبة.
  * **الإجابة الصحيحة:** **c. QA is positive and QB is negative**

---
