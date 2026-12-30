---
{
  "lectureNumber": 3,
  "sectionNumber": 5,
  "slug": "03-electric-flux-gauss-law",
  "titleAr": "الفيض الكهربي وقانون جاوس",
  "titleEn": "Electric Flux & Gauss's Law",
  "overview": "حساب الفيض الكهربي عبر السطوح المستوية والمنحنية والمغلقة، وتطبيق قانون جاوس لإيجاد المجال الكهربي للتوزيعات ذات التماثل الكروي والأسطواني والمستوي.",
  "pdfStartPage": 20,
  "pdfEndPage": 28,
  "figuresCount": 11,
  "examplesCount": 4,
  "assignmentsCount": 14,
  "summary": [
    "الفيض الكهربي $\\Phi_E = EA\\cos\\theta$ حيث $\\theta$ هي الزاوية بين $\\vec{E}$ والعمودي على السطح (أقصى فيض عند $\\theta = 0^\\circ$ وصفر عند $90^\\circ$).",
    "قانون جاوس $\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = q_{\\text{in}}/\\varepsilon_0$: يعتمد فقط على صافي الشحنة المحصورة ولا يعتمد على نصف القطر أو شكل السطح.",
    "الفيض عبر سطح مغلق يحيط بثنائيات قطب أو مكعب في مجال منتظم يساوي صفراً دائماً.",
    "تطبيقات جاوس: داخل كرة عازلة $E = \\frac{\\rho r}{3\\varepsilon_0}$، سلك لا نهائي $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$ (سطح أسطواني)، صفيحة لا نهائية $E = \\frac{\\sigma}{2\\varepsilon_0}$."
  ],
  "toc": [
    {
      "id": "lec-3-s-5-1",
      "title": "5.1 الفيض الكهربي (Electric Flux)",
      "code": "5.1"
    },
    {
      "id": "lec-3-s-5-2",
      "title": "5.2 قانون جاوس (Gauss's Law)",
      "code": "5.2"
    },
    {
      "id": "lec-3-s-5-2-1",
      "title": "5.2.1 تنبيهات وخدع الدكتور في المحاضرة الثالثة (محتوى شفهي ومؤكد للامتحان)",
      "code": "5.2.1"
    },
    {
      "id": "lec-3-s-5-3",
      "title": "5.3 مسائل المحاضرة الثالثة (Lecture 3 Examples)",
      "code": "5.3"
    },
    {
      "id": "lec-3-s-5-4",
      "title": "5.4 أسئلة الواجبات المرتبطة بالمحاضرة الثالثة",
      "code": "5.4"
    }
  ]
}
---

### 5.1 الفيض الكهربي (Electric Flux)
الفيض الكهربي ($\Phi_E$) هو مقياس لعدد خطوط المجال الكهربي التي تخترق سطحاً معيناً، ويُعرَّف رياضياً بأنه حاصل الضرب القياسي لمتجه المجال الكهربي $\vec{E}$ في متجه المساحة $\vec{A}$ (العمودي على السطح):

$$\Phi_E = \vec{E}\cdot\vec{A} = E A \cos\theta$$

ولسطح عام غير منتظم أو مجال متغير، نقسم السطح إلى عناصر مساحة صغيرة $d\vec{A}$ ونُجري التكامل السطحي:

$$\Phi_E = \int_{\text{surface}} \vec{E}\cdot d\vec{A}$$

* **وحدة القياس:** $\text{N}\cdot\text{m}^2/\text{C}$.
* **الحالات الخاصة للزاوية $\theta$** (بين $\vec{E}$ والعمودي على السطح):
  1. إذا كان السطح عمودياً على المجال ($\theta = 0^\circ$): $\cos 0^\circ = 1 \implies \Phi_E = EA$ (**أقصى فيض**).
  2. إذا كان السطح موازياً للمجال ($\theta = 90^\circ$): $\cos 90^\circ = 0 \implies \Phi_E = 0$ (**ينعدم الفيض**).
  3. في السطوح المغلقة: يكون الفيض موجباً للخطوط الخارجة من السطح، وسالباً للخطوط الداخلة إليه.

### 5.2 قانون جاوس (Gauss's Law)
ينص قانون جاوس على أن **صافي الفيض الكهربي عبر أي سطح مغلق يحيط بشحنة يساوي صافي الشحنة المحصورة داخل السطح ($q_{\text{in}}$) مقسوماً على سماحية الفراغ ($\varepsilon_0$)**، ولا يعتمد على شكل السطح المغلق:

$$\Phi_E = \oint \vec{E}\cdot d\vec{A} = \frac{q_{\text{in}}}{\varepsilon_0}$$

* **شروط واستراتيجية الاستخدام:**
  * يعتمد قانون جاوس على التناسب العكسي مع مربع المسافة في قانون كولوم.
  * يُعد مفيداً جداً لحساب المجال الكهربي للتوزيعات ذات **التماثل العالي (High Symmetry)** مثل الكرات والأسطوانات والصفائح اللانهائية.
  * نختار **سطح جاوس (Gaussian Surface)** بحيث يكون $\vec{E}$ ثابتاً في المقدار وعمودياً أو موازياً لمتجه المساحة $d\vec{A}$ لتبسيط التكامل.

### 5.2.1 تنبيهات وخدع الدكتور في المحاضرة الثالثة (محتوى شفهي ومؤكد للامتحان)

1. **خدعة الكرة المشحونة ومعطى التمويه:** أكد الدكتور أن هذا السؤال يتكرر دائماً في الامتحان؛ حيث يعطيك كرة عليها شحنة (مثلاً $15\,\text{C}$) ويعطيك نصف قطرها (مثلاً $10\,\text{cm}$) ويطلب الفيض الكهربي الكلي ($\Phi$). **الخدعة** أن نصف القطر لا يُستخدم إطلاقاً، والحل المباشر هو $\Phi_E = \frac{Q}{\varepsilon_0}$.
2. **خدعة ثنائيات القطب (Dipoles) داخل مكعب:** إذا وُضع عدد من ثنائيات القطب (مثل $8$ ثنائيات قطب) داخل مكعب وطُلب الفيض الكلي، فالنتيجة دائماً **صفر** (لا تضرب عددها في قيمة الشحنة) لأن محصلة شحنة كل ثنائي قطب تساوي صفراً ($+q - q = 0 \implies q_{\text{in}} = 0$). وبالمثل، الفيض الكلي على مكعب في مجال كهربي منتظم يساوي صفراً ($+EL^2 - EL^2 + 0 = 0$).
3. **سؤال اختياري على سطح جاوس:** نبّه الدكتور لاحتمال مجيء سؤال يسأل عن سطح جاوس المناسب لشكل معين، وتحديداً الخط المشحون اللانهائي وإجابته **أسطوانة (Cylinder)**.

### 5.3 مسائل المحاضرة الثالثة (Lecture 3 Examples)

#### مثال (1) — الفيض الكهربي عبر مكعب في مجال منتظم
* **Question:** Consider a uniform electric field $\vec{E}$ oriented in the $x$ direction in empty space. A cube of edge length $L$ is placed in the field. Find the net electric flux through the surface of the cube.
* **Given:** مجال منتظم $\vec{E}$ في اتجاه $+x$، مكعب طول ضلعه $L$، لا توجد شحنات داخله.
* **Required:** صافي الفيض الكهربي $\Phi_T$ عبر أوجه المكعب الستة.
* **Law:** $\Phi_T = \sum_{i=1}^{6} \int \vec{E}\cdot d\vec{A}_i$.
* **Substitution & Calculations:**
  * الأوجه الأربعة الجانبية والعلوي والسفلي (3، 4، 5، 6): متجه المساحة $d\vec{A}$ عمودي على $\vec{E}$ ($\theta = 90^\circ$)، إذن الفيض عبر كل منها يساوي $0$.
  * الوجه الأيسر (1): $\vec{E}$ للداخل و$d\vec{A}_1$ للخارج ($\theta = 180^\circ$):

$$\Phi_1 = \int E \cos(180^\circ)\,dA = -E L^2$$

  * الوجه الأيمن (2): $\vec{E}$ و$d\vec{A}_2$ في نفس الاتجاه ($\theta = 0^\circ$):

$$\Phi_2 = \int E \cos(0^\circ)\,dA = +E L^2$$

  * المحصلة: $\Phi_T = -E L^2 + E L^2 + 0 + 0 + 0 + 0 = 0$.
* **Final Answer:** $\Phi_T = 0$

#### مثال (2) — المجال الكهربي لكرة عازلة مصمتة مشحونة بانتظام
* **Question:** An insulating solid sphere of radius $a$ has a uniform volume charge density $\rho$ and carries a total positive charge $Q$. Calculate the magnitude of the electric field (A) at a point outside the sphere ($r > a$), and (B) at a point inside the sphere ($r < a$).
* **Given:** كرة عازلة نصف قطرها $a$، كثافتها الحجمية $\rho$، شحنتها الكلية $Q$.
* **Required:** شدة المجال الكهربي $E$ عند $r > a$ وعند $r < a$.
* **Law:** $\oint \vec{E}\cdot d\vec{A} = \frac{q_{\text{in}}}{\varepsilon_0}$ مع اختيار سطح جاوس كروي متحد المركز نصف قطره $r$.
* **Substitution & Calculations:**
  * **(A) خارج الكرة ($r > a$):** الشحنة المحصورة هي $Q$ كاملة، ومساحة سطح جاوس $A = 4\pi r^2$:

$$E(4\pi r^2) = \frac{Q}{\varepsilon_0} \implies E = \frac{Q}{4\pi\varepsilon_0 r^2} = k\frac{Q}{r^2}$$

  * **(B) داخل الكرة ($r < a$):** الشحنة المحصورة $q'$ تتناسب مع الحجم $V' = \frac{4}{3}\pi r^3$:

$$q' = \rho V' = \rho \left(\frac{4}{3}\pi r^3\right)$$

$$E(4\pi r^2) = \frac{\rho \left(\frac{4}{3}\pi r^3\right)}{\varepsilon_0} \implies E = \frac{\rho r}{3\varepsilon_0}$$

    *(نلاحظ أن $E \propto r$ داخل الكرة حتى السطح $r = a$ ثم يتناقص عكسياً مع $r^2$ خارجها).*
* **Final Answer:** للخارج $E = k\frac{Q}{r^2}$، وللداخل $E = \frac{\rho r}{3\varepsilon_0}$.

#### مثال (3) — المجال الكهربي لسلك لا نهائي الطول مشحون بانتظام
* **Question:** Find the electric field a distance $r$ from a line of positive charge of infinite length and constant charge per unit length $\lambda$.
* **Given:** سلك لا نهائي بكثافة شحنة خطية $\lambda$، البعد العمودي $r$.
* **Required:** شدة المجال الكهربي $E$.
* **Law:** نختار سطح جاوس أسطواني نصف قطره $r$ وطوله $l$ متحد المحور مع السلك.
* **Substitution & Calculations:**
  * القاعدتان العلوي والسفلي للأسطوانة موازيتان للمجال ($\theta = 90^\circ$) فالفيض خلالهما صفر.
  * السطح الجانبي المنحني مساحته $2\pi r l$ والمجال عمودي عليه ($\theta = 0^\circ$):

$$\Phi_E = E(2\pi r l) = \frac{q_{\text{in}}}{\varepsilon_0} = \frac{\lambda l}{\varepsilon_0} \implies E = \frac{\lambda}{2\pi\varepsilon_0 r}$$

* **Final Answer:** $E = \frac{\lambda}{2\pi\varepsilon_0 r}$ (يتناسب عكسياً مع $r$).

#### مثال (4) — المجال الكهربي لصفيحة مستوية لا نهائية مشحونة بانتظام
* **Question:** Find the electric field due to an infinite plane of positive charge with uniform surface charge density $\sigma$.
* **Given:** صفيحة لا نهائية بكثافة شحنة سطحية $\sigma$.
* **Required:** شدة المجال الكهربي $E$.
* **Law:** نختار سطح جاوس أسطواني يخترق الصفيحة عمودياً ومساحة قاعدته $A$.
* **Substitution & Calculations:**
  * يخرج الفيض من قاعدتي الأسطوانة فقط (اليمين واليسار): $\Phi_E = E A + E A = 2 E A$.
  * الشحنة المحصورة: $q_{\text{in}} = \sigma A$.

$$2 E A = \frac{\sigma A}{\varepsilon_0} \implies E = \frac{\sigma}{2\varepsilon_0}$$

* **Final Answer:** $E = \frac{\sigma}{2\varepsilon_0}$ (مجال منتظم لا يعتمد على المسافة عن الصفيحة).

### 5.4 أسئلة الواجبات المرتبطة بالمحاضرة الثالثة

#### من الواجب الثاني (Assignment 2):
7. **A long wire with uniform linear charge density $1.35\,\text{nC/m}$ is surrounded by a concentric cylindrical surface of length $1.60\,\text{m}$ and radius $23.6\,\text{cm}$. What is the magnitude of the electric field at the curved surface of the cylinder?**
   A) $51.5\,\text{N/C}$  B) $103\,\text{N/C}$  C) $0.0$  D) $436\,\text{N/C}$  E) $135\,\text{N/C}$
   * **الشرح والحل:** $E = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2 k \lambda}{r} = \frac{2 (8.99 \times 10^9)(1.35 \times 10^{-9})}{0.236} \approx 103\,\text{N/C}$.
   * **الإجابة الصحيحة:** **B) 103 N/C**

8. **A conducting sphere of radius $10.0\,\text{cm}$ holds a net charge of $4.4\,\mu\text{C}$. What is the surface charge density?**
   A) $1.1 \times 10^{-5}\,\text{C/m}^2$  B) $5.6 \times 10^{-3}\,\text{C/m}^2$  C) $3.5 \times 10^{-5}\,\text{C/m}^2$  D) $0.0$  E) $2.2 \times 10^{-4}\,\text{C/m}^2$
   * **الشرح والحل:** مساحة سطح الكرة $A = 4\pi r^2 = 4\pi (0.100)^2 = 0.1257\,\text{m}^2$.

$$\sigma = \frac{Q}{A} = \frac{4.4 \times 10^{-6}}{0.1257} \approx 3.5 \times 10^{-5}\,\text{C/m}^2$$

   * **الإجابة الصحيحة:** **C) 3.5 × 10⁻⁵ C/m²**

9. **What is the total electric flux through a closed surface containing a $2.0\,\mu\text{C}$ charge?**
   A) $0$  B) $1.8 \times 10^4\,\text{N}\cdot\text{m}^2/\text{C}$  C) $2.3 \times 10^5\,\text{N}\cdot\text{m}^2/\text{C}$  D) $1.4 \times 10^5\,\text{N}\cdot\text{m}^2/\text{C}$  E) $4.5 \times 10^3\,\text{N}\cdot\text{m}^2/\text{C}$
   * **الشرح والحل:** $\Phi_E = \frac{q_{\text{in}}}{\varepsilon_0} = \frac{2.0 \times 10^{-6}}{8.854 \times 10^{-12}} \approx 2.26 \times 10^5 \approx 2.3 \times 10^5\,\text{N}\cdot\text{m}^2/\text{C}$.
   * **الإجابة الصحيحة:** **C) 2.3 × 10⁵ N·m²/C**

10. **We find from Gauss's law that the flux through a closed surface**
    A) is zero.  B) is less the larger the closed surface.  C) is proportional to the net charge enclosed.  D) is proportional to the square root of the charge enclosed.  E) is inversely proportional to the net charge enclosed.
    * **الشرح والحل:** من قانون جاوس $\Phi_E = \frac{q_{\text{in}}}{\varepsilon_0}$، إذن الفيض يتناسب طردياً مع صافي الشحنة المحصورة.
    * **الإجابة الصحيحة:** **C) is proportional to the net charge enclosed.**

11. **An electric dipole is surrounded by a closed surface with the surface nearer to the negative end of the dipole than the positive end. The flux through the surface is**
    A) inversely proportional to the positive charge.  B) negative.  C) proportional to the negative charge.  D) positive.  E) zero.
    * **الشرح والحل:** ثنائي القطب يتكون من شحنتين متساويتين ومتعاكستين ($+q$ و$-q$)، لذا صافي الشحنة المحصورة $q_{\text{in}} = +q - q = 0$، ومن ثم فإن الفيض الكلي يساوي صفراً بغض النظر عن موضع السطح.
    * **الإجابة الصحيحة:** **E) zero.**

#### من الواجب الثالث (Assignment 3):
* **Q9. Which of the following statements is not true about Gauss’s law?**
  a. Gauss’s law is true for any closed surface.
  b. The term $q$ on the right side of Gauss’s law includes the sum of all charges enclosed by the surface.
  c. Gauss’s law is not much useful in calculating electrostatic field when the system has some symmetry.
  d. Gauss’s law is based on the inverse square dependence on distance contained in the coulomb’s law.
  * **الشرح والحل:** العبارة الخاطئة هي (c) لأن قانون جاوس في الحقيقة **مفيد جداً** عند وجود تماثل (Symmetry).
  * **الإجابة الصحيحة:** **c. Gauss’s law is not much useful in calculating electrostatic field when the system has some symmetry.**
* **Q11. The SI unit of electric flux is …….**
  a. $\text{N C}^{-1}\text{ m}^{-2}$  b. $\text{N C m}^{-2}$  c. $\text{N C}^{-2}\text{ m}^2$  d. $\text{N C}^{-1}\text{ m}^2$ → **الإجابة الصحيحة: d. N C⁻¹ m²**
* **Q17. Gauss Law states that the total electric flux out of a closed surface is equal to the charge enclosed divided by the permittivity.**
  a. True  b. False  c. Can be true or false  d. Can not say → **الإجابة الصحيحة: a. True**
* **Q18. In Gauss law formula, Q stands for?**
  a. The electric constant  b. Total charge within the given surface  c. Magnetic field  d. None of these → **الإجابة الصحيحة: b. Total charge within the given surface**
* **Q19. If there are no charges enclosed by a surface, then the net electric flux?**
  a. $1$  b. $-1$  c. $0$  d. infinite → **الإجابة الصحيحة: c. 0**
* **Q20. The Gaussian surface for a line charge will be……**
  a. Sphere  b. Cube  c. Cylinder  d. Rectangle → **الإجابة الصحيحة: c. Cylinder**
* **Q21. In Gauss Theorem, Number of electric field lines entering the surface is ……….. the field lines leaving the surface (when no net charge is enclosed / in a uniform field).**
  a. Greater than  b. Less than  c. Equal to  d. None of these → **الإجابة الصحيحة: c. Equal to**
* **Q22. A uniformly charged conducting sphere of $4.4\,\text{m}$ diameter has a surface charge density of $60\,\mu\text{C m}^{-2}$. The charge on the sphere is**
  a. $7.3 \times 10^{-3}\,\text{C}$  b. $3.7 \times 10^{-6}\,\text{C}$  c. $7.3 \times 10^{-6}\,\text{C}$  d. $3.7 \times 10^{-3}\,\text{C}$
  * **الشرح والحل:** نصف القطر $r = 4.4 / 2 = 2.2\,\text{m}$، المساحة $A = 4\pi (2.2)^2 = 60.82\,\text{m}^2$. الشحنة $Q = \sigma A = (60 \times 10^{-6})(60.82) = 3.65 \times 10^{-3} \approx 3.7 \times 10^{-3}\,\text{C}$.
  * **الإجابة الصحيحة:** **d. 3.7 × 10⁻³ C**
* **Q30. Gauss’s Law can be represented as ….**
  a. $\oint \vec{E}\cdot d\vec{A} = \frac{q_{\text{in}}}{\varepsilon_0}$  b. $\oint \vec{E}\cdot d\vec{A} = \frac{\varepsilon_0}{q_{\text{in}}}$  c. $\oint \phi\cdot d\vec{A} = \frac{q_{\text{in}}}{\varepsilon_0}$  d. $\oint \phi\cdot d\vec{A} = \frac{\varepsilon_0}{q_{\text{in}}}$ → **الإجابة الصحيحة: a. $\oint \vec{E}\cdot d\vec{A} = q_{\text{in}} / \varepsilon_0$**

---
