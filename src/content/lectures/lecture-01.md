---
{
  "lectureNumber": 1,
  "sectionNumber": 3,
  "slug": "01-electric-charge-coulombs-law",
  "titleAr": "الشحنة الكهربية وقانون كولوم",
  "titleEn": "Electric Charge & Coulomb's Law",
  "overview": "خصائص الشحنة الكهربية وحفظها وتكميمها، قانون كولوم بالصيغة القياسية والمتجهة، ومبدأ التراكب لحساب محصلة القوى واتزان الشحنات.",
  "pdfStartPage": 5,
  "pdfEndPage": 11,
  "figuresCount": 7,
  "examplesCount": 2,
  "assignmentsCount": 11,
  "summary": [
    "الشحنة محفوظة ومكمّاة: $q = \\pm N e$ حيث $e = 1.60 \\times 10^{-19}\\,\\text{C}$.",
    "قانون كولوم $F_e = k\\frac{|q_1 q_2|}{r^2}$ يخضع لقانون نيوتن الثالث ($\\vec{F}_{21} = -\\vec{F}_{12}$) مهما اختلف مقداري الشحنتين.",
    "عند حساب محصلة القوى عوّض بالمقادير فقط دون إشارات، وحدد الاتجاه من التجاذب والتنافر ثم حلّل كل قوة للمركبتين $F_x = F\\cos\\theta$ و$F_y = F\\sin\\theta$ واحسب المحصلة $F = \\sqrt{F_x^2 + F_y^2}$ واتجاهها $\\Phi = \\operatorname{atan2}(F_y, F_x)$ (مع التمييز بين $\\theta$ لتحليل القوة الفردية و$\\Phi$ لاتجاه المحصلة).",
    "عند تلامس كرتين موصلتين متماثلتين تتوزع الشحنة الكلية بالتساوي: $q_{\\text{new}} = (q_1 + q_2)/2$."
  ],
  "toc": [
    {
      "id": "lec-1-s-3-1",
      "title": "3.1 خصائص الشحنة الكهربية وحفظها وتكميمها",
      "code": "3.1"
    },
    {
      "id": "lec-1-s-3-2",
      "title": "3.2 قانون كولوم (Coulomb's Law)",
      "code": "3.2"
    },
    {
      "id": "lec-1-s-3-3",
      "title": "3.3 مسائل المحاضرة الأولى (Lecture 1 Examples)",
      "code": "3.3"
    },
    {
      "id": "lec-1-s-3-4",
      "title": "3.4 أسئلة الواجبات المرتبطة بالمحاضرة الأولى (Assignment 1)",
      "code": "3.4"
    }
  ]
}
---

### 3.1 خصائص الشحنة الكهربية وحفظها وتكميمها
تُعد الشحنة الكهربية خاصية أساسية للمادة، وتنقسم إلى نوعين: موجبة (Positive) وسالبة (Negative). القاعدة الأساسية للتفاعل بين الشحنات هي أن **الشحنات المتشابهة تتنافر والشحنات المختلفة تتجاذب** (Like charges repel and unlike charges attract).

* **حفظ الشحنة الكهربية (Conservation of Electric Charge):** الشحنة الكلية في أي نظام معزول تظل ثابتة (محفوظة)؛ فعند دلك جسم بآخر لا تُخلق الشحنة من العدم بل تنتقل الإلكترونات من جسم إلى آخر. مثال: عند دلك ساق زجاجية بالحرير، تنتقل الإلكترونات من الزجاج إلى الحرير، فيكتسب الحرير شحنة سالبة وتبقى على الساق الزجاجية شحنة موجبة مساوية لها في المقدار.
* **تكميم الشحنة الكهربية (Quantization of Electric Charge):** الشحنة الكهربية $q$ توجد في صورة كمات أو حزم منفصلة (Discrete packets) من مضاعفات الشحنة الأساسية $e$:

$$q = \pm N e$$

حيث $N$ عدد صحيح، و$|e| = 1.6 \times 10^{-19}\,\text{C}$ (شحنة الإلكترون $q = -e$ وشحنة البروتون $q = +e$).

### 3.2 قانون كولوم (Coulomb's Law)
يُستخدم قانون كولوم لحساب مقدار القوة الكهربية المتبادلة ($F_e$) بين شحنتين نقطيتين ساكنتين $q_1$ و$q_2$ تفصلهما مسافة $r$:

1. تتناسب القوة طردياً مع حاصل ضرب الشحنتين ($F_e \propto q_1 q_2$).
2. تتناسب القوة عكسياً مع مربع المسافة الفاصلة بينهما ($F_e \propto \frac{1}{r^2}$)، وتعمل على طول الخط الواصل بينهما.

$$F_e = k \frac{|q_1 q_2|}{r^2}$$

* **الرموز والوحدات:** $F_e$ القوة بالنيوتن ($\text{N}$)، $q_1, q_2$ الشحنتان بالكولوم ($\text{C}$)، $r$ المسافة بالمتر ($\text{m}$)، و$k$ ثابت كولوم:

$$k = \frac{1}{4\pi\varepsilon_0} = 8.9876 \times 10^9 \approx 9 \times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$$

حيث $\varepsilon_0$ هي سماحية الفراغ (Permittivity of free space) وتساوي $\varepsilon_0 = 8.8542 \times 10^{-12}\,\text{C}^2/(\text{N}\cdot\text{m}^2)$.

* **الصيغة المتجهة وقانون نيوتن الثالث (Vector Nature):**

$$\vec{F}_{12} = k \frac{q_1 q_2}{r^2} \hat{r}_{12}, \qquad \vec{F}_{21} = -\vec{F}_{12}$$

حيث $\hat{r}_{12}$ متجه وحدة يتجه من $q_1$ نحو $q_2$. لاحظ أن القوة التي تؤثر بها $q_1$ على $q_2$ تساوي تماماً في المقدار وتعاكس في الاتجاه القوة التي تؤثر بها $q_2$ على $q_1$ بغض النظر عن اختلاف مقداري الشحنتين.

* **مبدأ التراكب لتعدد الشحنات (Superposition Principle):** محصلة القوة المؤثرة على أي شحنة تساوي المجموع الاتجاهي للقوى المؤثرة عليها من جميع الشحنات الأخرى:

$$\vec{F}_1 = \vec{F}_{21} + \vec{F}_{31} + \vec{F}_{41} + \dots$$

عند التحليل في المستوى $(x, y)$، نفرّق بوضوح بين زاويتين مختلفتين:
* **زاوية القوة الفردية ($\theta$):** الزاوية المقاسة من المحور السيني الموجب ($+x$) لتحليل كل قوة إلى مركبتيها الأفقية والرأسية:

$$F_x = F \cos\theta, \qquad F_y = F \sin\theta$$

*(تعتمد إشارتا $F_x$ و$F_y$ على الاتجاه الفعلي لكل قوة في الأرباع الأربعة، ولا يُفترض دائماً أنهما موجبتان؛ وعند وجود عدة قوى نجمع المركبات جبرياً: $F_x = \sum F_i\cos\theta_i$ و$F_y = \sum F_i\sin\theta_i$).*

* **مقدار المحصلة ($F$) وزاوية اتجاه المحصلة ($\Phi$):** بعد حساب المركبتين الكليتين $(F_x, F_y)$ يكون مقدار المحصلة واتجاهها (برمز الزاوية $\Phi$ المميز عن $\theta$):

$$F = \sqrt{F_x^2 + F_y^2}, \qquad \Phi = \tan^{-1}\left(\frac{F_y}{F_x}\right) \equiv \operatorname{atan2}(F_y, F_x)$$

*(ملاحظة تحديد الربع: نستخدم $\operatorname{atan2}(F_y, F_x)$ في الحسابات الدقيقة، أو نصحح ناتج $\tan^{-1}(F_y/F_x)$ اعتماداً على إشارتي $F_x$ و$F_y$ معاً: في الربع الأول بدون تصحيح، وعندما يكون $F_x < 0$ في الربعين الثاني والثالث نضيف $180^\circ$، وعندما يكون $F_x = 0$ تكون $\Phi = +90^\circ$ إذا كان $F_y > 0$ أو $-90^\circ$ إذا كان $F_y < 0$).*

> **شرح الرسومات الفيزيائية:** في رسم تفاعل الشحنات، إذا كانت الشحنتان متشابهتين في الإشارة تتجه أسهم القوى للخارج مبتعدة عن بعضها (تنافر)، وإذا كانتا مختلفتين تتجه الأسهم للداخل مقتربة من بعضها (تجاذب). وفي رسم تحليل المتجهات أدناه، تُحلل القوة الفردية المائلة بزاوية $\theta$ عن محور $+x$ إلى $F_x = F\cos\theta$ و$F_y = F\sin\theta$، بينما تُمثّل $\Phi$ زاوية اتجاه المحصلة النهائية.

### 3.3 مسائل المحاضرة الأولى (Lecture 1 Examples)

#### مثال (1) — اتزان شحنة ثالثة بين شحنتين على محور السينات
* **Question:** Three charges lie along the X axis. The positive charge $q_1 = 15\,\mu\text{C}$ is at $x = 2\,\text{m}$, and the positive charge $q_2 = 6\,\mu\text{C}$ is at the origin. Where must a negative charge $q_3$ be placed on the X axis such that the resultant force on it is zero?
* **Given:** $q_1 = +15\,\mu\text{C}$ عند $x_1 = 2.00\,\text{m}$، $q_2 = +6\,\mu\text{C}$ عند $x_2 = 0\,\text{m}$، $q_3 < 0$.
* **Required:** موضع الشحنة $q_3$ (الإحداثي $x$) بحيث تكون محصلة القوى عليها صفراً ($\vec{F}_3 = 0$).
* **Law:** لكي تتزن $q_3$ السالبة بين الشحنتين الموجبتين، يجب أن تتساوى قوتا الجذب $\vec{F}_{13}$ (باتجاه $+x$) و$\vec{F}_{23}$ (باتجاه $-x$) في المقدار:

$$F_{13} = F_{23} \implies k \frac{|q_3| q_1}{(2 - x)^2} = k \frac{|q_3| q_2}{x^2}$$

* **Substitution:** باختصار $k |q_3|$ من الطرفين والتعويض عن $q_1 = 15\,\mu\text{C}$ و$q_2 = 6\,\mu\text{C}$:

$$\frac{15}{(2 - x)^2} = \frac{6}{x^2}$$

* **Calculations:** بالقسمة على $3$ والضرب التبادلي:

$$\frac{5}{(2 - x)^2} = \frac{2}{x^2} \implies 5x^2 = 2(4 - 4x + x^2) = 8 - 8x + 2x^2$$

$$3x^2 + 8x - 8 = 0$$

بحل المعادلة التربيعية بالقانون العام $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$:

$$x = \frac{-8 \pm \sqrt{64 - 4(3)(-8)}}{2(3)} = \frac{-8 \pm \sqrt{160}}{6}$$

ينتج جذران: $x = 0.775\,\text{m}$ أو $x = -3.442\,\text{m}$. (نرفض الحل السالب لأنه خارج المنطقة بين الشحنتين حيث تكون القوتان في نفس الاتجاه ولا يمكن أن تتعادلا).
* **Final Answer:** $x = 0.775\,\text{m}$

#### مثال (2) — اتزان كرتين مشحونتين معلقتين بخيطين
* **Question:** Two identical small charged spheres each have a mass of $3 \times 10^{-2}\,\text{kg}$ and hang in equilibrium. If the length of each string is $0.15\,\text{m}$ and the angle $\theta = 5^\circ$, find the magnitude of the charge on each sphere, assuming the spheres have identical charges.
* **Given:** $m = 3 \times 10^{-2}\,\text{kg}$، $L = 0.15\,\text{m}$، $\theta = 5^\circ$، $g = 9.8\,\text{m/s}^2$.
* **Required:** مقدار الشحنة $q$ على كل كرة.
* **Law:** القوى المؤثرة على كل كرة هي الشد $T$، والوزن $mg$ للأسفل، وقوة التنافر الكهربي $F_e$ أفقياً للخارج. *(تنبيه هندسي: في هذا المثال الخاص تُقاس الزاوية $\theta = 5^\circ$ مع **المحور الرأسي $y$** كما في مخطط الجسم الحر، لذا يأخذ المحور الرأسي $\cos\theta$ والأفقي $\sin\theta$، بخلاف الاصطلاح القياسي مع محور $+x$ حيث $F_x = F\cos\theta$ و$F_y = F\sin\theta$).* من شروط الاتزان:

$$\sum F_x = T\sin\theta - F_e = 0 \implies F_e = T\sin\theta$$

$$\sum F_y = T\cos\theta - mg = 0 \implies mg = T\cos\theta$$

بقسمة المعادلتين:

$$F_e = mg\tan\theta, \qquad F_e = k\frac{q^2}{r^2}$$

حيث المسافة الأفقية بين الكرتين $r = 2a = 2L\sin\theta$.
* **Substitution & Calculations:**
  1. حساب نصف المسافة $a$ والمسافة الكلية $r$:

$$a = L\sin\theta = 0.15 \times \sin(5^\circ) = 0.013\,\text{m} \implies r = 2a = 0.026\,\text{m}$$

  2. حساب القوة الكهربية $F_e$:

$$F_e = (3 \times 10^{-2})(9.8)\tan(5^\circ) = 2.57 \times 10^{-2}\,\text{N}$$

  3. حساب الشحنة $q$:

$$q = \sqrt{\frac{F_e r^2}{k}} = \sqrt{\frac{(2.57 \times 10^{-2})(0.026)^2}{9 \times 10^9}} \approx 4.4 \times 10^{-8}\,\text{C}$$

* **Final Answer:** $q = 4.4 \times 10^{-8}\,\text{C}$

### 3.4 أسئلة الواجبات المرتبطة بالمحاضرة الأولى (Assignment 1)

> **ملاحظة:** تتوفر مفاتيح إجابة رسمية لبنك أسئلة الواجب الثاني والواجبات (3 و4)، أما بقية أسئلة الواجبات فإجاباتها مستنتجة ومشروحة بالكامل اعتماداً على قوانين المحاضرات.

1. **A plastic rod is rubbed with a piece of animal fur. The plastic rod acquires a negative charge during this process. Which of the following is true about the charge on the piece of fur?**
   a. It acquires a positive charge but greater in magnitude than the rod
   b. It acquires a positive charge but less in magnitude than the rod
   c. It acquires a positive charge with the same magnitude as the rod
   d. Does not acquire any charge
   * **الشرح والحل:** حسب مبدأ حفظ الشحنة، انتقال الإلكترونات من الفراء إلى الساق البلاستيكية يترك على الفراء شحنة موجبة **مساوية تماماً في المقدار** للشحنة السالبة التي اكتسبتها الساق.
   * **الإجابة الصحيحة:** **c. It acquires a positive charge with the same magnitude as the rod**

2. **Two positive charges with magnitudes $4Q$ and $Q$ are separated by a distance $r$. Which of the following statements is true?**
   a. The charge with a greater magnitude exerts a larger force on the small charge
   b. The charge with a greater magnitude exerts a smaller force on the small charge
   c. The forces on each charge are the same in magnitude and opposite in direction
   d. The forces on each charge are the same in magnitude and pointing in the same direction
   * **الشرح والحل:** طبقاً للصيغة المتجهة لقانون كولوم ($\vec{F}_{21} = -\vec{F}_{12}$)، القوتان متساويتان في المقدار ($k\frac{4Q^2}{r^2}$) ومتعاكستان في الاتجاه.
   * **الإجابة الصحيحة:** **c. The forces on each charge are the same in magnitude and opposite in direction**

3. **Two positive charges $Q_1$ and $Q_2$ are separated by a distance $r$. The charges repel each other with a force $F$. If the magnitude of each charge is doubled and the distance stays unchanged what is the new force between the charges?**
   a. $F$  b. $2F$  c. $4F$  d. $F/4$
   * **الشرح والحل:** $F' = k\frac{(2Q_1)(2Q_2)}{r^2} = 4\left(k\frac{Q_1 Q_2}{r^2}\right) = 4F$.
   * **الإجابة الصحيحة:** **c. 4 F**

4. **Two positive charges $Q_1$ and $Q_2$ are separated by a distance $r$. The charges repel each other with a force $F$. If the distance between the charges is cut to one-fourth what is the new force acting on each charge?**
   a. $16F$  b. $2F$  c. $4F$  d. $F/4$
   * **الشرح والحل:** القوة تتناسب عكسياً مع مربع المسافة: $F' = \frac{F}{(1/4)^2} = 16F$.
   * **الإجابة الصحيحة:** **a. 16 F**

5. **Two charges $Q_1$ and $-Q_2$ are separated by a distance $r$. The charges attract each other with a force $F$. What is the new force between the charges if the distance is tripled?**
   a. $3F$  b. $9F$  c. $F/6$  d. $F/9$
   * **الشرح والحل:** عند مضاعفة المسافة $3$ مرات: $F' = \frac{F}{3^2} = \frac{F}{9}$.
   * **الإجابة الصحيحة:** **d. F / 9**

6. **Two charges $Q_1$ and $-Q_2$ are separated by a distance $r$. The charges attract each other with a force $F$. What is the new force between the charges if the distance is cut to one-fourth and the magnitude of each charge is doubled?**
   a. $16F$  b. $64F$  c. $48F$  d. $F/16$
   * **الشرح والحل:** $F' = \frac{(2)(2)}{(1/4)^2} F = 4 \times 16 F = 64F$.
   * **الإجابة الصحيحة:** **b. 64 F**

7. **A positively charged sphere with a charge of $+8Q$ is separated from a negatively charged sphere $-2Q$ by a distance $r$. The spheres briefly touch each other and move to the original distance $r$. What is the new charge on each sphere after they move to the distance $r$?**
   a. $Q$  b. $2Q$  c. $3Q$  d. $Q/4$
   * **الشرح والحل:** عند تلامس كرتين متماثلتين تتوزع الشحنة الكلية بالتساوي حسب مبدأ حفظ الشحنة:

$$q_{\text{new}} = \frac{+8Q + (-2Q)}{2} = \frac{6Q}{2} = 3Q$$

   * **الإجابة الصحيحة:** **c. 3 Q**

8. **SI unit of permittivity of free space is**
   a. $\text{C}^2\,\text{N}^{-2}\,\text{m}^{-1}$  b. $\text{C}^2\,\text{N}^{-1}\,\text{m}^{-2}$  c. $\text{C}^2\,\text{N}\,\text{m}^2$  d. $\text{C}\,\text{N}^{-1}\,\text{m}^{-2}$
   * **الشرح والحل:** من قانون كولوم $\varepsilon_0 = \frac{q_1 q_2}{4\pi F r^2}$ فتكون وحدتها $\frac{\text{C}^2}{\text{N}\cdot\text{m}^2} = \text{C}^2\,\text{N}^{-1}\,\text{m}^{-2}$. (مكرر أيضاً في الواجب الثالث السؤال 13).
   * **الإجابة الصحيحة:** **b. C² N⁻¹ m⁻²**

9. **Where an electric charge experiences a force, there is an …...**
   a. Electric Field  b. Magnetic Field  c. Electric current  d. Conventional current
   * **الشرح والحل:** المنطقة المحيطة بالشحنة والتي تظهر فيها قوة كهربية على أي شحنة اختبار تُسمى المجال الكهربي (Electric Field).
   * **الإجابة الصحيحة:** **a. Electric Field**

10. **The force between two charges is $120\,\text{N}$. If the distance between the charges is doubled, the force will be**
    a. $60\,\text{N}$  b. $30\,\text{N}$  c. $40\,\text{N}$  d. $15\,\text{N}$
    * **الشرح والحل:** $F' = \frac{120}{2^2} = \frac{120}{4} = 30\,\text{N}$.
    * **الإجابة الصحيحة:** **b. 30 N**

*(ملاحظة: يرتبط أيضاً السؤال 2 من الواجب الثالث بهذا الموضوع، وحله كالتالي:)*
* **Assignment 3 — Q2:** **Three charges $+3q$, $+q$, and $Q$ are placed on a straight line with equal separation. In order to make the net force on $q$ to be zero, the value of $Q$ will be:**
  a. $+3q$  b. $+2q$  c. $-3q$  d. $-4q$
  * **الشرح والحل:** الشحنة $+q$ في المنتصف على مسافة متساوية $d$ من $+3q$ ومن $Q$. لكي تتلاشى المحصلة عليها يجب أن تكون القوة من $Q$ مساوية ومعاكسة للقوة من $+3q$، أي يجب أن تكونا من نفس الإشارة (كلاهما تنافر أو كلاهما تجاذب)، وبما أن المسافتين متساويتان فإن $Q = +3q$.
  * **الإجابة الصحيحة:** **a. +3q**

---
