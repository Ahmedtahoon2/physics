# مذكرة المراجعة النهائية الشاملة — الفيزياء 2 (Physics II — PHY211)

إعداد وتنسيق شامل يغطي جميع موضوعات المنهج من الشحنات والمجالات الكهربية وقانون جاوس والجهد والمكثفات، مروراً بالتيار المستمر وقواعد كيرشوف والمغناطيسية والحث الكهرومغناطيسي والتيار المتردد، وصولاً إلى البصريات الهندسية والمرايا والعدسات، مع حلول تفصيلية لجميع أمثلة المحاضرات وأسئلة الواجبات وتصنيف أنماط الامتحان.

---

## 1. فهرس المحتويات (Table of Contents)

1. فهرس المحتويات (Table of Contents)
2. ورقة القوانين الشاملة (Formula Sheet)
3. المحاضرة الأولى: الشحنة الكهربية وقانون كولوم (Electric Charge & Coulomb's Law)
4. المحاضرة الثانية: المجال الكهربي وحركة الجسيمات المشحونة (Electric Field & Motion of Charged Particles)
5. المحاضرة الثالثة: الفيض الكهربي وقانون جاوس (Electric Flux & Gauss's Law)
6. المحاضرة الرابعة: الجهد الكهربي وطاقة الوضع الكهربية (Electric Potential & Potential Energy)
7. المحاضرة الخامسة: السعة الكهربية والمكثفات والمواد العازلة (Capacitance & Dielectrics)
8. المحاضرة السادسة: التيار الكهربي والمقاومة ودوائر التيار المستمر (Current, Resistance & DC Circuits)
9. المحاضرة السابعة: قواعد كيرشوف لتحليل الدوائر (Kirchhoff's Rules)
10. المحاضرة الثامنة: المغناطيسية وقانون فراداي للحث (Magnetism & Faraday's Law)
11. المحاضرة التاسعة: دوائر التيار المتردد (Alternating Current Circuits)
12. المحاضرة العاشرة: البصريات الهندسية والمرايا والعدسات (Geometric Optics, Mirrors & Lenses)
13. بنك أسئلة الواجبات المرجعي (Assignment Question Bank)
14. أهم أسئلة وتدريبات الامتحان (Most Important Exam Practice)
15. مراجعة الدقائق الأخيرة (Last-Minute Revision)

---

## 2. ورقة القوانين الشاملة (Formula Sheet)

تجمع هذه الورقة كافة القوانين الفيزيائية الأساسية الواردة في المنهج، مصنفة حسب المحاضرات، مع توضيح رموزها ووحداتها وشروط استخدامها.

### الثوابت الفيزيائية الأساسية (Fundamental Constants)

| الثابت | الرمز | القيمة | الوحدة |
| :--- | :--- | :--- | :--- |
| الشحنة الأساسية (شحنة البروتون/الإلكترون) | $e$ | $1.60 \times 10^{-19}$ | $\text{C}$ |
| ثابت كولوم | $k = \frac{1}{4\pi\varepsilon_0}$ | $8.9876 \times 10^9 \approx 9 \times 10^9$ | $\text{N}\cdot\text{m}^2/\text{C}^2$ |
| سماحية الفراغ | $\varepsilon_0$ | $8.8542 \times 10^{-12}$ | $\text{C}^2/(\text{N}\cdot\text{m}^2)$ أو $\text{F/m}$ |
| سرعة الضوء في الفراغ | $c$ | $3.00 \times 10^8$ | $\text{m/s}$ |
| ثابت بلانك | $h$ | $6.63 \times 10^{-34}$ | $\text{J}\cdot\text{s}$ |
| كتلة الإلكترون | $m_e$ | $9.11 \times 10^{-31}$ | $\text{kg}$ |
| كتلة البروتون | $m_p$ | $1.67 \times 10^{-27}$ | $\text{kg}$ |

### قوانين الكهرباء الساكنة (Electrostatics — المحاضرات 1 إلى 4)

| الموضوع | القانون الرياضي | الرموز والوحدات | شروط الاستخدام |
| :--- | :--- | :--- | :--- |
| تكميم الشحنة | $q = \pm N e$ | $N$: عدد صحيح، $e$: الشحنة الأساسية ($\text{C}$) | لأي شحنة معزولة |
| قانون كولوم (المقدار) | $F_e = k \frac{\|q_1 q_2\|}{r^2}$ | $F_e$ ($\text{N}$)، $q$ ($\text{C}$)، $r$ ($\text{m}$) | شحنات نقطية ساكنة |
| محصلة القوى المتجهة | $F_x = \sum F \cos\theta$, $F_y = \sum F \sin\theta$, $F = \sqrt{F_x^2 + F_y^2}$ | $\phi = \tan^{-1}(F_y / F_x)$ | تعدد الشحنات في المستوى |
| شدة المجال الكهربي | $\vec{E} = \frac{\vec{F}_e}{q_0}$ | $E$ ($\text{N/C}$ أو $\text{V/m}$) | شحنة اختبار موجبة $q_0$ |
| مجال شحنة نقطية | $E = k \frac{\|q\|}{r^2}$ | $q$: الشحنة المصدر ($\text{C}$)، $r$: البعد ($\text{m}$) | شحنة نقطية أو خارج كرة مشحونة |
| كثافات الشحنة | $\lambda = \frac{Q}{l}$، $\sigma = \frac{Q}{A}$، $\rho = \frac{Q}{V}$ | $\lambda$ ($\text{C/m}$)، $\sigma$ ($\text{C/m}^2$)، $\rho$ ($\text{C/m}^3$) | توزيع منتظم خطي/سطحي/حجمي |
| الفيض الكهربي | $\Phi_E = E A \cos\theta = \int \vec{E}\cdot d\vec{A}$ | $\Phi_E$ ($\text{N}\cdot\text{m}^2/\text{C}$) | $\theta$ بين $\vec{E}$ والعمودي على السطح |
| قانون جاوس | $\Phi_E = \oint \vec{E}\cdot d\vec{A} = \frac{q_{\text{in}}}{\varepsilon_0}$ | $q_{\text{in}}$: صافي الشحنة داخل السطح ($\text{C}$) | لأي سطح مغلق |
| مجال كرة عازلة ($r < a$) | $E = \frac{\rho r}{3\varepsilon_0}$ | $\rho$: الكثافة الحجمية، $r$: البعد من المركز | داخل كرة عازلة مشحونة بانتظام |
| مجال سلك لا نهائي | $E = \frac{\lambda}{2\pi\varepsilon_0 r}$ | $\lambda$: الكثافة الخطية ($\text{C/m}$) | سلك مستقيم طويل جداً |
| مجال صفيحة لا نهائية | $E = \frac{\sigma}{2\varepsilon_0}$ | $\sigma$: الكثافة السطحية ($\text{C/m}^2$) | صفيحة رقيقة مشحونة بانتظام |
| طاقة الوضع والشغل | $\Delta U = -W = -q_0 \int_A^B \vec{E}\cdot d\vec{l}$ | $U, W$ ($\text{J}$) | حركة شحنة في مجال كهربي |
| فرق الجهد الكهربي | $\Delta V = \frac{\Delta U}{q_0} = -\int_A^B \vec{E}\cdot d\vec{l}$ | $V$ ($\text{V} = \text{J/C}$) | كمية قياسية (Scalar) |
| الجهد في مجال منتظم | $\Delta V = -E d$ | $d$: الإزاحة الموازية للمجال ($\text{m}$) | مجال كهربي منتظم فقط |
| جهد شحنة نقطية | $V = k \frac{q}{r}$ | $V_\infty = 0$ (مرجع) | شحنة نقطية (تُعوض إشارة $q$) |
| طاقة الوضع لنظام شحنات | $U = k \sum_{i<j} \frac{q_i q_j}{r_{ij}}$ | $U$ ($\text{J}$) | تُعوض إشارات الشحنات جبرياً |
| الإلكترون-فولت | $1\,\text{eV} = 1.60 \times 10^{-19}\,\text{J}$ | وحدة طاقة ذرية | تحويل الطاقة |

### قوانين المكثفات والدوائر المستمرة (Capacitors & DC Circuits — المحاضرات 5 إلى 7)

| الموضوع | القانون الرياضي | الرموز والوحدات | شروط الاستخدام |
| :--- | :--- | :--- | :--- |
| تعريف السعة | $C = \frac{Q}{\Delta V}$ | $C$ ($\text{F} = \text{C/V}$) | دائماً موجبة وثابتة هندسياً |
| المكثف متوازي الألواح | $C = \frac{\varepsilon_0 A}{d}$ | $A$ ($\text{m}^2$)، $d$ ($\text{m}$) | هواء أو فراغ بين اللوحين |
| المكثف مع مادة عازلة | $C = \kappa C_0 = \frac{\kappa \varepsilon_0 A}{d}$، $\kappa = \frac{E_0}{E}$ | $\kappa$: ثابت العزل (بلا وحدة، $\kappa > 1$) | عند ملء الفراغ بالعازل |
| توصيل المكثفات | توازي: $C_{\text{eq}} = \sum C_i$، توالي: $\frac{1}{C_{\text{eq}}} = \sum \frac{1}{C_i}$ | توازي: $\Delta V$ ثابت، توالي: $Q$ ثابت | دوائر المكثفات |
| الطاقة المخزنة في مكثف | $U = \frac{Q^2}{2C} = \frac{1}{2}Q\Delta V = \frac{1}{2}C(\Delta V)^2$ | $U$ ($\text{J}$) | أي مكثف مشحون |
| كثافة الطاقة الكهربية | $u = \frac{1}{2}\varepsilon_0 E^2$ | $u$ ($\text{J/m}^3$) | الطاقة لكل وحدة حجم |
| التيار الكهربي وسرعة الانجراف | $I_{\text{avg}} = \frac{\Delta Q}{\Delta t}$، $I = n A v_d q$ | $I$ ($\text{A} = \text{C/s}$)، $v_d$ ($\text{m/s}$) | $n$: عدد الحاملات لكل وحدة حجم |
| قانون أوم والمقاومة | $R = \frac{\Delta V}{I} = \rho \frac{L}{A}$، $J = \sigma E$، $\rho = \frac{1}{\sigma}$ | $R$ ($\Omega = \text{V/A}$)، $\rho$ ($\Omega\cdot\text{m}$) | المواد الأومية |
| القدرة الكهربية | $P = I\Delta V = I^2 R = \frac{(\Delta V)^2}{R}$ | $P$ ($\text{W}$) | القدرة المستهلكة في مقاومة |
| البطارية والمقاومة الداخلية | $\mathcal{E} = I(R + r)$، $\Delta V = \mathcal{E} - I r$ | $\mathcal{E}$ ($\text{V}$)، $r$ ($\Omega$) | بطارية غير مثالية |
| توصيل المقاومات | توالي: $R_{\text{eq}} = \sum R_i$، توازي: $\frac{1}{R_{\text{eq}}} = \sum \frac{1}{R_i}$ | توالي: $I$ ثابت، توازي: $\Delta V$ ثابت | دوائر التيار المستمر |
| قواعد كيرشوف | $\sum_{\text{junction}} I = 0$، $\sum_{\text{loop}} \Delta V = 0$ | حفظ الشحنة وحفظ الطاقة | الدوائر متعددة الحلقات |

### قوانين المغناطيسية والتيار المتردد والبصريات (Magnetism, AC & Optics — المحاضرات 8 إلى 10)

| الموضوع | القانون الرياضي | الرموز والوحدات | شروط الاستخدام |
| :--- | :--- | :--- | :--- |
| القوة المغناطيسية على شحنة | $\vec{F}_B = q\vec{v}\times\vec{B}$، $F_B = \|q\|vB\sin\theta$ | $B$ ($\text{T} = \text{N/(A}\cdot\text{m)}$) | $\theta$ بين $\vec{v}$ و $\vec{B}$ |
| الحركة الدائرية في مجال مغناطيسي | $r = \frac{mv}{qB}$، $\omega = \frac{qB}{m}$، $T = \frac{2\pi m}{qB}$ | $r$ ($\text{m}$)، $\omega$ ($\text{rad/s}$)، $T$ ($\text{s}$) | عندما $\vec{v} \perp \vec{B}$ |
| قوة لورنتز | $\vec{F} = q\vec{E} + q\vec{v}\times\vec{B}$ | $F$ ($\text{N}$) | وجود مجالين كهربي ومغناطيسي |
| القوة المغناطيسية على سلك | $\vec{F}_B = I\vec{L}\times\vec{B}$، $F_B = ILB\sin\theta$ | $L$: طول السلك ($\text{m}$) | سلك مستقيم يحمل تياراً $I$ |
| الفيض المغناطيسي وقانون فراداي | $\Phi_B = BA\cos\theta$، $\mathcal{E} = -N\frac{d\Phi_B}{dt}$ | $\Phi_B$ ($\text{Wb} = \text{T}\cdot\text{m}^2$) | ملف من $N$ لفة |
| المولد الكهربي (AC Generator) | $\mathcal{E} = NBA\omega\sin(\omega t)$، $\mathcal{E}_{\max} = NBA\omega$ | $\omega = 2\pi f$ ($\text{rad/s}$) | ملف يدور بسرعة زاوية ثابتة |
| الحث الذاتي | $\mathcal{E}_L = -L\frac{dI}{dt}$ | $L$ ($\text{H} = \text{V}\cdot\text{s/A}$) | ملف حثي |
| القيم الفعالة (rms) | $I_{\text{rms}} = \frac{I_{\max}}{\sqrt{2}}$، $\Delta V_{\text{rms}} = \frac{\Delta V_{\max}}{\sqrt{2}}$ | $P_{\text{av}} = I_{\text{rms}}^2 R$ | تيار وجهد جيبي متردد |
| المفاعلة الحثية والسعوية | $X_L = \omega L = 2\pi f L$، $X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$ | $X_L, X_C$ ($\Omega$) | دوائر التيار المتردد |
| دائرة RLC على التوالي | $Z = \sqrt{R^2 + (X_L - X_C)^2}$، $\tan\phi = \frac{X_L - X_C}{R}$ | $Z$: المعاوقة ($\Omega$)، $\phi$: زاوية الطور | $I_{\max} = \Delta V_{\max} / Z$ |
| طاقة الفوتون ومعامل الانكسار | $E = hf$، $n = \frac{c}{v} = \frac{\lambda}{\lambda_n}$ | $n$: معامل الانكسار (بلا وحدة) | $n \ge 1$، التردد $f$ ثابت بين الأوساط |
| قانون سنيل والزاوية الحرجة | $n_1\sin\theta_1 = n_2\sin\theta_2$، $\sin\theta_c = \frac{n_2}{n_1}$ | $\theta_c$: الزاوية الحرجة | شرط الزاوية الحرجة: $n_1 > n_2$ |
| معادلة المرايا والعدسات والتكبير | $\frac{1}{x_o} + \frac{1}{x_i} = \frac{1}{f}$، $M = \frac{h_i}{h_o} = -\frac{x_i}{x_o}$ | $f = \frac{R}{2}$ (للمرايا)، $F = \frac{100}{f(\text{cm})}$ | مع مراعاة قاعدة الإشارات بدقة |

---

## 3. المحاضرة الأولى: الشحنة الكهربية وقانون كولوم (Electric Charge & Coulomb's Law)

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

عند التحليل في المستوى $(x, y)$:

$$F_x = F \cos\theta, \qquad F_y = F \sin\theta, \qquad F = \sqrt{F_x^2 + F_y^2}, \qquad \phi = \tan^{-1}\left(\frac{F_y}{F_x}\right)$$

> **شرح الرسومات الفيزيائية:** في رسم تفاعل الشحنات، إذا كانت الشحنتان متشابهتين في الإشارة تتجه أسهم القوى للخارج مبتعدة عن بعضها (تنافر)، وإذا كانتا مختلفتين تتجه الأسهم للداخل مقتربة من بعضها (تجاذب). وفي رسم تحليل المتجهات، تُحلل القوة المائلة بزاوية $\theta$ إلى مركبة أفقية $F_x$ ومركبة رأسية $F_y$ لإيجاد المحصلة الكلية.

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
* **Law:** القوى المؤثرة على كل كرة هي الشد $T$، والوزن $mg$ للأسفل، وقوة التنافر الكهربي $F_e$ أفقياً للخارج. من شروط الاتزان:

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

## 4. المحاضرة الثانية: المجال الكهربي وحركة الجسيمات المشحونة (Electric Field & Motion of Charged Particles)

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

$$\phi = \tan^{-1}\left(\frac{2.5 \times 10^5}{1.1 \times 10^5}\right) \approx 66^\circ$$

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

## 5. المحاضرة الثالثة: الفيض الكهربي وقانون جاوس (Electric Flux & Gauss's Law)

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

## 6. المحاضرة الرابعة: الجهد الكهربي وطاقة الوضع الكهربية (Electric Potential & Potential Energy)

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
   * **الحل:** $q_1^2 + 2 q_1 q_3 = 0 \implies q_3 = -0.5 q_1$. → **الإجابة: −0.5 q1**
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

## 7. المحاضرة الخامسة: السعة الكهربية والمكثفات والمواد العازلة (Capacitance & Dielectrics)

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

* **كثافة الطاقة الكهربية ($u$):** الطاقة المخزنة لكل وحدة حجم ($A \cdot d$):

$$u = \frac{1}{2}\varepsilon_0 E^2$$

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

## 8. المحاضرة السادسة: التيار الكهربي والمقاومة ودوائر التيار المستمر (Current, Resistance & DC Circuits)

### 8.1 التيار الكهربي وسرعة الانجراف (Electric Current & Drift Speed)
**التيار الكهربي (Electric Current):** هو معدل تدفق الشحنات الكهربية عبر مقطع عرضي معين من الموصل بالنسبة للزمن:

$$I_{\text{avg}} = \frac{\Delta Q}{\Delta t}, \qquad I = \frac{dQ}{dt}$$

* **وحدة القياس:** الأمبير ($\text{Ampere - A}$)، حيث $1\,\text{A} = 1\,\text{C/s}$.
* **اتجاه التيار:** يُعرَّف التيار الاصطلاحي (Conventional Current) بأنه في اتجاه حركة الشحنات الموجبة. وفي الموصلات المعدنية العادية، تتحرك الإلكترونات السالبة **عكس اتجاه التيار الاصطلاحي**.
* **العلاقة مع سرعة الانجراف ($v_d$):** لموصل مساحة مقطعه $A$ ويحتوي على $n$ حامل شحنة في وحدة الحجوم، شحنة كل منها $q$:

$$\Delta Q = (n A v_d \Delta t) q \implies I = n A v_d q$$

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
* **Law:** $I = n q A v_d \implies v_d = \frac{I}{n q A}$.
* **Substitution & Calculations:**

$$v_d = \frac{10}{(8.48 \times 10^{28})(1.6 \times 10^{-19})(3.31 \times 10^{-6})} = 2.46 \times 10^{-4}\,\text{m/s}$$

* **Final Answer:** $v_d = 2.46 \times 10^{-4}\,\text{m/s}$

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

## 9. المحاضرة السابعة: قواعد كيرشوف لتحليل الدوائر (Kirchhoff's Rules)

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

## 10. المحاضرة الثامنة: المغناطيسية وقانون فراداي للحث (Magnetism & Faraday's Law)

### 10.1 المجال المغناطيسي والقوة المغناطيسية على شحنة متحركة
لكل مغناطيس قطبان (شمالي $N$ وجنوبي $S$) لا ينفصلان أبداً (توجد دائماً في أزواج)، والأقطاب المتشابهة تتنافر والمختلفة تتجاذب. تشير خطوط المجال المغناطيسي $\vec{B}$ خارج المغناطيس من القطب الشمالي إلى الجنوبي.

* **القوة المغناطيسية على شحنة متحركة ($\vec{F}_B$):**

$$\vec{F}_B = q \vec{v} \times \vec{B}, \qquad F_B = |q| v B \sin\theta$$

حيث $\theta$ هي الزاوية الصغرى بين متجه السرعة $\vec{v}$ والمجال $\vec{B}$.
* **حالات خاصة:** تنعدم القوة عندما تتحرك الشحنة موازية أو مضادة للمجال ($\theta = 0^\circ$ أو $180^\circ$)، أو عندما تكون الشحنة ساكنة ($v = 0$). وتبلغ أقصاها عند التعامد ($\theta = 90^\circ$).
* **قاعدة اليد اليمنى (Right-Hand Rule):** نوجه أصابع اليد اليمنى نحو $\vec{v}$ ونثنيها نحو $\vec{B}$، فيشير الإبهام إلى اتجاه $\vec{F}_B$ للشحنة **الموجبة**، ويكون الاتجاه **معاكساً للإبهام** للشحنة **السالبة**.
* **وحدة قياس المجال المغناطيسي:** التسلا ($\text{Tesla - T}$)، حيث $1\,\text{T} = \frac{\text{Wb}}{\text{m}^2} = \frac{\text{N}}{\text{C}\cdot\text{m/s}} = \frac{\text{N}}{\text{A}\cdot\text{m}}$، والجاوس ($1\,\text{T} = 10^4\,\text{G}$).

* **الفرق بين المجال الكهربي والمغناطيسي:**
  * القوة الكهربية تعمل **في نفس اتجاه المجال الكهربي** وتؤثر على الشحنة **ساكنة أو متحركة**.
  * القوة المغناطيسية تعمل **عمودياً على المجال المغناطيسي والسرعة** وتؤثر على الشحنة **المتحركة فقط**.

### 10.2 الحركة الدائرية وقوة لورنتز والقوة على سلك
* **الحركة الدائرية المنتظمة ($\vec{v} \perp \vec{B}$):** تعمل القوة المغناطيسية كقوة جذب مركزية:

$$q v B = \frac{m v^2}{r} \implies r = \frac{m v}{q B}, \qquad \omega = \frac{v}{r} = \frac{q B}{m}, \qquad T = \frac{2\pi}{\omega} = \frac{2\pi m}{q B}$$

* **قوة لورنتز (Lorentz Force):** عند وجود مجالين كهربي ومغناطيسي معاً:

$$\vec{F} = q\vec{E} + q\vec{v}\times\vec{B}$$

* **القوة المغناطيسية على موصل يحمل تياراً:**

$$\vec{F}_B = I \vec{L} \times \vec{B}, \qquad F_B = I L B \sin\theta$$

### 10.3 قانون فراداي للحث والمولد الكهربي (Faraday's Law & AC Generator)
عند تحريك مغناطيس نحو ملف أو بعيداً عنه تتولد قوة دافعة مستحثة (Induced emf)، بينما تنعدم عند ثبات المغناطيس.

* **نص قانون فراداي:** القوة الدافعة المستحثة في دائرة تتناسب طردياً مع المعدل الزمني لتغير الفيض المغناطيسي ($\Phi_B = B A \cos\theta$) عبر الدائرة:

$$\mathcal{E} = -N \frac{d\Phi_B}{dt}$$

* **المولد الكهربي (AC Generator):** عند دوران ملف من $N$ لفة مساحة كل منها $A$ بسرعة زاوية $\omega = 2\pi f$ داخل مجال $\vec{B}$ ($\theta = \omega t$):

$$\Phi_B = B A \cos(\omega t) \implies \mathcal{E} = -N B A \frac{d}{dt}\cos(\omega t) = N B A \omega \sin(\omega t)$$

$$\mathcal{E}_{\max} = N B A \omega = N B A (2\pi f)$$

* تبلغ $\mathcal{E}$ أقصى قيمة عند $\omega t = 90^\circ$ أو $270^\circ$ (المجال في مستوى الملف)، وتساوي صفراً عند $\omega t = 0^\circ$ أو $180^\circ$ (المجال عمودي على مستوى الملف).

### 10.3.1 تنبيهات وخدع الدكتور في المحاضرة الثامنة (محتوى شفهي ومؤكد للامتحان)

1. **خدعة الضرب الاتجاهي في القوة المغناطيسية (MCQ متكرر):** ذكر الدكتور أنه سبق ووضع الاختيارات $qvB$ و$q(\vec{v}\cdot\vec{B})$ و$q(\vec{v}\times\vec{B})$ وظن الطلاب أنها متشابهة؛ الإجابة الصحيحة هي الضرب الاتجاهي $q(\vec{v}\times\vec{B})$ فقط.
2. **المقارنة بين القوة الكهربية والقوة المغناطيسية:** ركز الدكتور عليها في تسجيلين متتاليين بفرقين أساسيين: القوة المغناطيسية تتطلب **شحنة متحركة** (عكس الكهربية التي تؤثر على الساكنة والمتحركة)، واتجاهها **عمودي** على المجال والسرعة (عكس الكهربية التي تكون في نفس اتجاه المجال).
3. **تطبيق المسرّعات النووية (Cyclotron):** يُستخدم المجال الكهربي لتسريع الشحنة وزيادة طاقتها، بينما يُستخدم المجال المغناطيسي لحرفها وجعلها تدور في مسار دائري.
4. **سؤال (صح أم خطأ) في قانون فاراداي:** حذّر الدكتور حرفياً من عبارة: *"القوة الدافعة المستحثة تتناسب طردياً مع الفيض المغناطيسي"* — هذه العبارة **خاطئة**، الصواب أنها تتناسب طردياً مع **معدل التغير في الفيض المغناطيسي** ($\Delta\Phi_B / \Delta t$).
5. **خدعة مسألة المولد الكهربي (AC Generator):** يعطيك التردد $f$ (مثل $60\,\text{Hz}$) بدلاً من السرعة الزاوية $\omega$، فتحتاج للتعويض بـ $\omega = 2\pi f$ لحساب $\mathcal{E}_{\max} = NBA\omega$ (عند زاوية $90^\circ$) ثم قسمتها على $R$ لإيجاد $I_{\max}$.

### 10.4 مسائل المحاضرة الثامنة (Lecture 8 Examples)

#### مثال (1) — القوة المغناطيسية على إلكترون في أنبوبة تلفاز
* **Question:** An electron in an old-style television picture tube moves toward the front of the tube with a speed of $8 \times 10^6\,\text{m/s}$ along the $x$ axis. Coils create a magnetic field of magnitude $0.025\,\text{T}$, directed at an angle of $60^\circ$ to the $x$ axis and lying in the $xy$ plane. Calculate the magnetic force on the electron.
* **Given:** $|q| = 1.6 \times 10^{-19}\,\text{C}$، $v = 8 \times 10^6\,\text{m/s}$، $B = 0.025\,\text{T}$، $\theta = 60^\circ$.
* **Required:** مقدار القوة المغناطيسية $F_B$.
* **Law:** $F_B = |q| v B \sin\theta$.
* **Substitution & Calculations:**

$$F_B = (1.6 \times 10^{-19})(8 \times 10^6)(0.025)\sin(60^\circ) = 2.8 \times 10^{-14}\,\text{N}$$

* **Final Answer:** $F_B = 2.8 \times 10^{-14}\,\text{N}$

#### مثال (2) — سرعة بروتون يتحرك في مسار دائري
* **Question:** A proton is moving in a circular orbit of radius $14\,\text{cm}$ in a uniform $0.35\text{-T}$ magnetic field perpendicular to the velocity of the proton. Find the speed of the proton.
* **Given:** $r = 14\,\text{cm} = 0.14\,\text{m}$، $B = 0.35\,\text{T}$، $q = 1.6 \times 10^{-19}\,\text{C}$، $m = 1.67 \times 10^{-27}\,\text{kg}$.
* **Required:** سرعة البروتون $v$.
* **Law:** $r = \frac{m v}{q B} \implies v = \frac{q B r}{m}$.
* **Substitution & Calculations:**

$$v = \frac{(1.6 \times 10^{-19})(0.35)(0.14)}{1.67 \times 10^{-27}} = 4.7 \times 10^6\,\text{m/s}$$

* **Final Answer:** $v = 4.7 \times 10^6\,\text{m/s}$

#### مثال (3) — القوة الدافعة والتيار الأقصى في مولد تيار متردد
* **Question:** The coil in an AC generator consists of $8$ turns of wire, each of area $A = 0.090\,\text{m}^2$, and total resistance $R = 12.0\,\Omega$. The coil rotates in a $0.50\text{-T}$ magnetic field at a constant frequency of $60.0\,\text{Hz}$. (A) Find the maximum induced emf in the coil. (B) What is the maximum induced current?
* **Given:** $N = 8$، $A = 0.090\,\text{m}^2$، $R = 12.0\,\Omega$، $B = 0.50\,\text{T}$، $f = 60.0\,\text{Hz}$.
* **Required:** (A) $\mathcal{E}_{\max}$، (B) $I_{\max}$.
* **Law:** $\mathcal{E}_{\max} = N B A (2\pi f)$، و $I_{\max} = \frac{\mathcal{E}_{\max}}{R}$.
* **Substitution & Calculations:**
  * **(A):** $\mathcal{E}_{\max} = 8 \times 0.50 \times 0.090 \times 2\pi(60.0) \approx 136\,\text{V}$.
  * **(B):** $I_{\max} = \frac{136}{12.0} \approx 11.3\,\text{A}$.
* **Final Answer:** (A) $\mathcal{E}_{\max} = 136\,\text{V}$، (B) $I_{\max} = 11.3\,\text{A}$.

### 10.5 أسئلة الواجبات المرتبطة بالمحاضرة الثامنة (Assignments 5–9 — الأسئلة 11 إلى 24)

11. **The SI unit of magnetic field is the tesla, which is equivalent to a:** (A. magnon, B. $\text{A/m}$, C. $\text{N/(A}\cdot\text{m)}$, D. $\text{N/C}$, E. None)
    * **الحل:** من $F = I L B \implies B = \frac{F}{IL} \implies \text{N/(A}\cdot\text{m)}$. → **الإجابة: C) N/(A·m).**
12. **The magnitude of the magnetic force on a charge depends on all of the following except for which one?** (A. magnitude of $B$, B. magnitude of $v$, C. magnitude of $q$, D. the sign of the charge, E. angle between $v$ and $B$, F. perpendicular velocity component)
    * **الحل:** إشارة الشحنة تحدد الاتجاه فقط وليس المقدار. → **الإجابة: D) the sign of the charge**
13. **A proton is moving perpendicular to a magnetic field at $3.0 \times 10^6\,\text{m/s}$ and experiences a magnetic force of magnitude $2.5 \times 10^{-16}\,\text{N}$. What is the magnitude of the magnetic field?** (A. $3.8 \times 10^{-2}\,\text{T}$, B. $2.6 \times 10^{-4}\,\text{T}$, C. $0.52\,\text{T}$, D. $1.9 \times 10^{-3}\,\text{T}$, E. $5.2 \times 10^{-4}\,\text{T}$)
    * **الحل:** $B = \frac{F}{q v} = \frac{2.5 \times 10^{-16}}{(1.6 \times 10^{-19})(3.0 \times 10^6)} \approx 5.2 \times 10^{-4}\,\text{T}$. → **الإجابة: E) 5.2 × 10⁻⁴ T**
14. **An electron is moving at $2.5 \times 10^6\,\text{m/s}$ perpendicular to a uniform $3.5\,\text{mT}$ magnetic field. What is the radius of its path?** (A. $3.9\,\text{cm}$, B. $2.0\,\text{mm}$, C. $5.1\,\text{cm}$, D. $4.1\,\text{mm}$, E. $1.6\,\text{cm}$)
    * **الحل:** $r = \frac{m v}{q B} = \frac{(9.11 \times 10^{-31})(2.5 \times 10^6)}{(1.6 \times 10^{-19})(3.5 \times 10^{-3})} \approx 4.1 \times 10^{-3}\,\text{m} = 4.1\,\text{mm}$. → **الإجابة: D) 4.1 mm**
15. **An electron is moving at $3.0 \times 10^6\,\text{m/s}$ perpendicular to a uniform magnetic field. If the radius of the motion is $18\,\text{mm}$, what is the magnitude of the magnetic field?** (A. $1.6\,\mu\text{T}$, B. $8.9\,\text{nT}$, C. $70\,\text{mT}$, D. $9.3\,\text{mT}$, E. $0.95\,\text{mT}$)
    * **الحل:** $B = \frac{m v}{q r} = \frac{(9.11 \times 10^{-31})(3.0 \times 10^6)}{(1.6 \times 10^{-19})(18 \times 10^{-3})} \approx 0.95\,\text{mT}$. → **الإجابة: E) 0.95 mT**
16. **An electron is moving at $3.0 \times 10^6\,\text{m/s}$ at an angle of $40^\circ$ to a $0.80\,\text{T}$ magnetic field. What is the magnitude of the force on the electron?** (A. $2.9\times 10^{-13}\,\text{N}$, B. $1.2\times 10^{-13}\,\text{N}$, C. $4.8\times 10^{-13}\,\text{N}$, D. $3.8\times 10^{-13}\,\text{N}$, E. $2.5\times 10^{-13}\,\text{N}$)
    * **الحل:** $F = (1.6 \times 10^{-19})(3.0 \times 10^6)(0.80)\sin(40^\circ) \approx 2.47 \times 10^{-13} \approx 2.5 \times 10^{-13}\,\text{N}$. → **الإجابة: E) 2.5 × 10⁻¹³ N**
17. **If a charged particle is moving through a magnetic field with its velocity at an angle of $45^\circ$ with respect to the field, what happens to the magnetic force on it if both the speed and magnetic field are doubled?** (A. stays same, B. halves, C. $5.66\times$, D. quadruples, E. doubles)
    * **الحل:** $F' = q(2v)(2B)\sin 45^\circ = 4F$. → **الإجابة: D) It quadruples.**
18. **A $3.0\,\text{cm}$ section of a horizontal wire, carrying a $6.7\,\text{A}$ current from east to west, is placed in a horizontal north-to-south $0.42\,\text{T}$ uniform magnetic field. What is the magnitude of the force on the $3.0\,\text{cm}$ section of the wire?** (A. $0.17\,\text{N}$, B. $0.084\,\text{N}$, C. $0.0017\,\text{N}$, D. $0.0025\,\text{N}$, E. $0.25\,\text{N}$)
    * **الحل:** شرق-غرب متعامد مع شمال-جنوب ($\theta = 90^\circ$): $F = I L B = (6.7)(0.030)(0.42) \approx 0.084\,\text{N}$. → **الإجابة: B) 0.084 N**
19. **The emf produced by an ac generator is given by $\mathcal{E} = \omega N B A \sin\omega t$. In SI units, what is the value of $\omega$ for a frequency of $60.0\,\text{Hz}$?** (A. $2.00\pi\,\text{rad/s}$, B. $60.0\,\text{Hz}$, C. $377\,\text{Hz}$, D. $120\,\text{rad/s}$, E. $377\,\text{rad/s}$)
    * **الحل:** $\omega = 2\pi f = 2\pi(60.0) \approx 377\,\text{rad/s}$. → **الإجابة: E) 377 rad/s**
20. **The SI unit $\text{H}$ (the henry) is equal to a:** (A. $\text{V}\cdot\text{s}$, B. $\text{V/m}$, C. $\text{V}\cdot\text{s/A}$, D. $\text{V}\cdot\text{A/s}$, E. $\text{V/A}$)
    * **الحل:** من $\mathcal{E}_L = -L\frac{dI}{dt} \implies 1\,\text{H} = 1\,\text{V}\cdot\text{s/A}$. → **الإجابة: C) V·s/A.**
21. **Faraday's law of induction states that the emf induced in a rectangular loop of wire is proportional to:** (A. the rate of change of the magnetic flux, B. flux density $\times$ area, C. magnetic flux, D. current/time)
    * **الحل:** $\mathcal{E} = -d\Phi_B/dt$. → **الإجابة: A) the rate of change of the magnetic flux.**
22. **A $20$ turn coil of area $10\,\text{cm}^2$ is placed in a magnetic field so that the normal to the coil's area is in the same direction as the field. If the field has a value of $0.25\,\text{T}$, what is the total flux through the coil?** (A. $5.0\times 10^{-3}\,\text{T}\cdot\text{m}^2$, B. $25\times 10^{-5}\,\text{T}\cdot\text{m}^2$, C. $50\,\text{T}\cdot\text{m}^2$, D. $25\,\text{T}\cdot\text{m}^2$, E. $0.0$)
    * **الحل:** $\Phi_{\text{total}} = N B A \cos 0^\circ = 20 \times 0.25 \times (10 \times 10^{-4}) = 5.0 \times 10^{-3}\,\text{T}\cdot\text{m}^2$. → **الإجابة: A) 5.0 × 10⁻³ T·m²**
23. **A $33\,\text{mH}$ inductor has a current going through it that is increasing at a rate of $2.3\,\text{A/s}$. What is the magnitude of the induced emf in this coil?** (A. $2.5\,\text{V}$, B. $95\,\text{mV}$, C. $33\,\text{mV}$, D. $13\,\text{mV}$, E. $76\,\text{mV}$)
    * **الحل:** $|\mathcal{E}| = L \frac{dI}{dt} = (33 \times 10^{-3})(2.3) = 0.0759\,\text{V} \approx 76\,\text{mV}$. → **الإجابة: E) 76 mV**
24. **A generator is designed to produce a maximum emf of $170\,\text{V}$ while rotating at $3200\,\text{rpm}$. The $1531$ coils of the generator are circular with diameter $7.5\,\text{cm}$. What is the necessary magnetic field for the generator?** (A. $0.30\,\text{T}$, B. $0.24\,\text{T}$, C. $0.0079\,\text{T}$, D. $0.075\,\text{T}$)
    * **الحل:** $r = 0.0375\,\text{m} \implies A = \pi(0.0375)^2 = 4.418 \times 10^{-3}\,\text{m}^2$، $\omega = \frac{3200 \times 2\pi}{60} = 335.1\,\text{rad/s}$.

$$B = \frac{\mathcal{E}_{\max}}{N A \omega} = \frac{170}{1531 \times 4.418 \times 10^{-3} \times 335.1} \approx 0.075\,\text{T}$$

      → **الإجابة: D) 0.075 T**

---

## 11. المحاضرة التاسعة: دوائر التيار المتردد (Alternating Current Circuits)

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

$$\Delta V_R = (0.293\,\text{A})(425\,\Omega) = 124\,\text{V}, \quad \Delta V_L = (0.293\,\text{A})(471\,\Omega) = 138\,\text{V}, \quad \Delta V_C = (0.293\,\text{A})(758\,\Omega) = 222\,\text{V}$$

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

## 12. المحاضرة العاشرة: البصريات الهندسية والمرايا والعدسات (Geometric Optics, Mirrors & Lenses)

### 12.1 طبيعة الضوء والموجات الكهرومغناطيسية (Nature of Light)

- **الموجات الكهرومغناطيسية (Electromagnetic Waves):** لا تحتاج إلى وسط مادي وتنتقل في الفراغ بسرعة الضوء $c = 3.00 \times 10^8\,\text{m/s}$. وهي موجات **مستعرضة (Transverse waves)** لأن مركبتي المجال الكهربي والمغناطيسي متعامدتان على بعضهما البعض ومتعامدتان على اتجاه الانتشار.
- **الطبيعة المزدوجة للضوء (Dual Nature of Light):**
  1. **الطبيعة الموجية (Wave Nature):** أثبت توماس يونغ (Thomas Young) تداخل الضوء، وأكد ماكسويل وهيرتز أنه موجات كهرومغناطيسية عالية التردد.
  2. **الطبيعة الجسيمية (Particle Nature):** لتفسير الظاهرة الكهروضوئية، افترض أينشتاين أن طاقة موجة الضوء توجد في جسيمات تُسمى **الفوتونات (Photons)**، طاقة كل فوتون:

$$E = h f$$

  حيث $h = 6.63 \times 10^{-34}\,\text{J}\cdot\text{s}$ هو ثابت بلانك.
- **البصريات الهندسية (Geometric Optics):** تدرس انتشار الضوء بافتراض أنه يسير في خطوط مستقيمة داخل الوسط المتجانس، ويتغير اتجاهه عند مقابلة سطح وسط آخر.

### 12.2 الانعكاس والانكسار والانعكاس الكلي الداخلي (Reflection, Refraction & Total Internal Reflection)

- **الانعكاس (Reflection):**
  - **الانعكاس المنتظم (Specular Reflection):** يحدث على الأسطح الملساء (الخشونة أصغر بكثير من الطول الموجي للضوء)، فتنعكس الأشعة المتوازية متوازية وبنفس الزاوية.
  - **الانعكاس غير المنتظم / المشتت (Diffuse Reflection):** يحدث على الأسطح الخشنة، فتتشتت الأشعة المنعكسة في اتجاهات متعددة.
  - **قانون الانعكاس (Law of Reflection):**
    1. زاوية الانعكاس تساوي زاوية السقوط: $\theta_1' = \theta_1$ (مقاسة بالنسبة للعمود المقام Normal).
    2. الشعاع الساقط والشعاع المنعكس والعمود المقام تقع جميعها في مستوى واحد.
- **الانكسار ومعامل الانكسار (Refraction & Index of Refraction):**
  - سرعة الضوء في أي مادة $v$ أقل من سرعته في الفراغ $c$. يُعرَّف معامل الانكسار $n$ (كمية لا بُعدية، $n=1$ للفراغ، و$n > 1$ لأي وسط آخر) بأنه:

$$n \equiv \frac{c}{v}$$

  - **ثبات التردد:** عند انتقال الضوء من وسط لآخر، **لا يتغير التردد ($f_1 = f_2$)**، بينما تتغير السرعة والطول الموجي ($V = f\lambda$):

$$\frac{\lambda_1}{\lambda_2} = \frac{v_1}{v_2} = \frac{n_2}{n_1} \implies \lambda_1 n_1 = \lambda_2 n_2, \qquad n = \frac{\lambda}{\lambda_n}$$

  - **قانون سنيل للانكسار (Snell's Law):**

$$n_1 \sin\theta_1 = n_2 \sin\theta_2$$

- **الانعكاس الكلي الداخلي (Total Internal Reflection):**
  - يحدث **فقط** عندما ينتقل الضوء من وسط أكبر كثافة ضوئية (معامل انكسار أكبر $n_1$) إلى وسط أقل كثافة ضوئية ($n_2 < n_1$).
  - **الزاوية الحرجة ($\theta_c$):** زاوية السقوط التي تقابل زاوية انكسار مقدارها $90^\circ$:

$$\sin\theta_c = \frac{n_2}{n_1} \quad (\text{حيث } n_1 > n_2)$$

  - لأي زاوية سقوط أكبر من $\theta_c$ ينعكس الشعاع كلياً عند السطح الفاصل.
  - **الألياف الضوئية (Fiber Optics):** تطبيق للانعكاس الكلي الداخلي في الطب والاتصالات؛ حيث يكون معامل انكسار الغلاف (Cladding) أقل من معامل انكسار القلب (Core).

### 12.3 تكوّن الصور بالمرايا الكروية والعدسات (Mirrors & Lenses)

| وجه المقارنة | الصورة الحقيقية (Real Image) | الصورة التقديرية (Virtual Image) |
| :--- | :--- | :--- |
| **التكون** | ناتجة عن تقاطع الأشعة الفعلي | ناتجة عن تقاطع امتدادات الأشعة (تبدو قادمة من نقطة) |
| **الاستقبال على حائل** | يمكن استقبالها على شاشة | لا يمكن استقبالها على شاشة |
| **الوضع** | مقلوبة (Inverted) | معتدلة (Erect / Upright) |
| **الأداة البصرية** | عدسة مجمعة (Convex) أو مرآة مقعرة (Concave) | عدسة مفرقة (Concave) أو مرآة مستوية/محدبة |

- **المرايا الكروية (Spherical Mirrors):**
  - البعد البؤري يساوي نصف نصف قطر التكور: $f = \frac{R}{2}$.
  - **المرآة المقعرة (Concave):** مرآة مجمعة ($f > 0$)، تكوّن صوراً حقيقية مقلوبة (عند $x_o > f$) وصوراً تقديرية معتدلة (عند $x_o < f$).
  - **المرآة المحدبة (Convex):** مرآة مفرقة ($f < 0$)، تكوّن دائماً صورة **تقديرية ومعتدلة ومصغرة**.
- **العدسات الرقيقة (Thin Lenses):**
  - **العدسة المحدبة (Convex / Converging):** مجمعة ($f > 0$)، تكوّن صوراً حقيقية أو تقديرية حسب موضع الجسم.
  - **العدسة المقعرة (Concave / Diverging):** مفرقة ($f < 0$)، لا تكوّن صورة حقيقية أبداً بمفردها.
  - **قوة العدسة ($F$):** إذا كان البعد البؤري $f$ بالسنتيمتر، فإن $F = \frac{100}{f}$ وتُقاس بالديوبتر ($\Delta$ أو $\text{m}^{-1}$).
- **معادلة المرايا والعدسات والتكبير (Mirror/Lens Equation & Magnification):**

$$\frac{1}{x_o} + \frac{1}{x_i} = \frac{1}{f}, \qquad M = \frac{h_i}{h_o} = -\frac{x_i}{x_o}$$

**قاعدة الإشارات (Sign Conventions):**
- $x_o$: مسافة الجسم، موجبة دائماً للجسم الحقيقي المنفرد.
- $f$: موجب للمرآة المقعرة والعدسة المحدبة (المجمعة)، وسالب للمرآة المحدبة والعدسة المقعرة (المفرقة).
- $x_i$ في المرايا: موجب إذا كانت الصورة في نفس جهة الجسم (أمام المرآة — حقيقية)، وسالب إذا كانت خلف المرآة (تقديرية).
- $x_i$ في العدسات: موجب إذا كانت الصورة في الجهة المقابلة للجسم (حقيقية)، وسالب إذا كانت في نفس جهة الجسم (تقديرية).
- $M$: موجب للصورة المعتدلة (التقديرية)، وسالب للصورة المقلوبة (الحقيقية).

### 12.4 أمثلة المحاضرة العاشرة

#### Example (1)
- **Question:** A light ray is incident at an angle of $25^\circ$ on the surface between air and water. What angle does the refracted ray make with the perpendicular to the surface when the ray is incident from (a) the air side, (b) the water side? Knowing that the refractive index of water $= 1.333$.
- **Given:** $\theta_1 = 25^\circ$، $n_{\text{air}} = 1$، $n_{\text{water}} = 1.333$.
- **Required:** زاوية الانكسار $\theta_2$ في الحالتين (a) و(b).
- **Law:** $n_1 \sin\theta_1 = n_2 \sin\theta_2$.
- **Substitution & Calculations:**
  - **(a) من الهواء إلى الماء ($n_1 = 1, n_2 = 1.333$):**

$$1 \times \sin 25^\circ = 1.333 \times \sin\theta_2 \implies \theta_2 = \sin^{-1}\left(\frac{\sin 25^\circ}{1.333}\right) = 18.5^\circ$$

  - **(b) من الماء إلى الهواء ($n_1 = 1.333, n_2 = 1$):**

$$1.333 \times \sin 25^\circ = 1 \times \sin\theta_2 \implies \theta_2 = \sin^{-1}(1.333 \times \sin 25^\circ) = 34.3^\circ$$

- **Final Answer:** (a) $\theta_2 = 18.5^\circ$، (b) $\theta_2 = 34.3^\circ$.

#### Example (2)
- **Question:** What is the critical angle for a water–Lucite boundary? Given $n(\text{Lucite}) = 1.4913$ and $n(\text{Water}) = 1.333$.
- **Given:** $n_1 = n_{\text{Lucite}} = 1.4913$ (الوسط الأكبر كثافة ضوئية)، $n_2 = n_{\text{Water}} = 1.333$.
- **Required:** $\theta_c$.
- **Law:** $\sin\theta_c = \frac{n_2}{n_1}$.
- **Substitution & Calculations:**

$$\theta_c = \sin^{-1}\left(\frac{1.333}{1.4913}\right) = 63.4^\circ$$

- **Final Answer:** $\theta_c = 63.4^\circ$.

#### Example (3)
- **Question:** An object is placed $12\,\text{cm}$ to the left of a lens that has a focal length of $8\,\text{cm}$. Where is the image located?
- **Given:** $x_o = 12\,\text{cm}$، $f = 8\,\text{cm}$.
- **Required:** $x_i$ والتكبير $M$ وصفات الصورة.
- **Law:** $\frac{1}{x_o} + \frac{1}{x_i} = \frac{1}{f}$، و$M = -\frac{x_i}{x_o}$.
- **Substitution & Calculations:**

$$\frac{1}{12} + \frac{1}{x_i} = \frac{1}{8} \implies \frac{1}{x_i} = \frac{1}{8} - \frac{1}{12} = \frac{3 - 2}{24} = \frac{1}{24} \implies x_i = 24\,\text{cm}$$

$$M = -\frac{24}{12} = -2$$

- **Final Answer:** $x_i = 24\,\text{cm}$ (صورة حقيقية Real Image)، والتكبير $M = -2$ (مقلوبة ومكبرة مرتين).

#### Example (4)
- **Question:** Suppose that the object in the preceding example is moved closer to the lens so that $x_o = 6\,\text{cm}$. What is the new image distance?
- **Given:** $x_o = 6\,\text{cm}$، $f = 8\,\text{cm}$.
- **Required:** $x_i$ و$M$ وصفات الصورة.
- **Law:** $\frac{1}{x_o} + \frac{1}{x_i} = \frac{1}{f}$، و$M = -\frac{x_i}{x_o}$.
- **Substitution & Calculations:**

$$\frac{1}{6} + \frac{1}{x_i} = \frac{1}{8} \implies \frac{1}{x_i} = \frac{1}{8} - \frac{1}{6} = \frac{3 - 4}{24} = -\frac{1}{24} \implies x_i = -24\,\text{cm}$$

$$M = -\frac{-24}{6} = +4$$

- **Final Answer:** $x_i = -24\,\text{cm}$ (صورة تقديرية Virtual Image في نفس جهة الجسم)، والتكبير $M = +4$ (معتدلة Upright ومكبرة 4 مرات).

### 12.5 أسئلة الواجبات المرتبطة بالمحاضرة العاشرة (Assignments 5–9 — الأسئلة 35 إلى 40)

35. **Specular reflection occurs whenever:** (1. rays reflect in all directions from a surface, 2. parallel rays all reflect at the same angle from a surface, 3. rays reflect from a surface, 4. rays reflect at only one angle from a surface, 5. visible light rays reflect)
    * **الحل (مستنتج):** الانعكاس المنتظم يحدث من السطح الأملس بحيث تنعكس الأشعة المتوازية بنفس الزاوية وتظل متوازية. → **الإجابة: 2) parallel rays all reflect at the same angle from a surface.**
36. **A light ray reflects from a surface. If the angle of incidence is $24^\circ$, what is the angle between the reflected ray and the incident ray at the surface?** (A. $48^\circ$, B. $66^\circ$, C. $102^\circ$, D. $24^\circ$, E. $12^\circ$)
    * **الحل (مستنتج):** زاوية الانعكاس تساوي زاوية السقوط ($\theta_1' = \theta_1 = 24^\circ$)، والزاوية بين الشعاعين تساوي مجموعهما مع العمود المقام: $24^\circ + 24^\circ = 48^\circ$. → **الإجابة: A) 48°**
37. **What is the critical angle for diamond ($n = 2.42$) in air?** (A. $65.6^\circ$, B. $67.5^\circ$, C. $37.1^\circ$, D. $2.42^\circ$, E. $24.4^\circ$)
    * **الحل (مستنتج):** $\theta_c = \sin^{-1}\left(\frac{1}{2.42}\right) \approx 24.4^\circ$. → **الإجابة: E) 24.4°**
38. **A convex mirror has a radius of $10\,\text{cm}$. What is its focal length?** (A. $20\,\text{cm}$, B. $-10\,\text{cm}$, C. $5.0\,\text{cm}$, D. $10\,\text{cm}$, E. $-5.0\,\text{cm}$)
    * **الحل (مستنتج):** للمرآة المحدبة (المفرقة) البعد البؤري سالب: $f = -\frac{R}{2} = -\frac{10}{2} = -5.0\,\text{cm}$. → **الإجابة: E) −5.0 cm**
39. **A mirror has a focal length $-20\,\text{cm}$. If an object is placed $10\,\text{cm}$ in front of the mirror, where will the image form?** (1. $6.7$ behind the mirror, 2. $20\,\text{cm}$ in front of the mirror, 3. $6.7$ in front of the mirror, 4. $20\,\text{cm}$ behind the mirror, 5. no image will form)
    * **الحل (مستنتج):** $\frac{1}{x_i} = \frac{1}{f} - \frac{1}{x_o} = \frac{1}{-20} - \frac{1}{10} = -\frac{3}{20} \implies x_i = -6.7\,\text{cm}$ (الإشارة السالبة تعني خلف المرآة). → **الإجابة: 1) 6.7 behind the mirror**
40. **An object is placed $60\,\text{cm}$ in front of a mirror and the image is upright and $1/4$ the size of the object. What is the focal length of the mirror?** (1. $-75\,\text{cm}$, 2. $-20\,\text{cm}$, 3. $-45\,\text{cm}$, 4. $-12\,\text{cm}$, 5. some positive value not given)
    * **الحل (مستنتج):** بما أن الصورة معتدلة فالتكبير موجب: $M = +\frac{1}{4} = -\frac{x_i}{x_o} \implies x_i = -\frac{60}{4} = -15\,\text{cm}$. بالتعويض في معادلة المرآة: $\frac{1}{f} = \frac{1}{60} + \frac{1}{-15} = \frac{1 - 4}{60} = -\frac{3}{60} = -\frac{1}{20} \implies f = -20\,\text{cm}$. → **الإجابة: 2) −20 cm**

---

## 13. بنك أسئلة الواجبات المرجعي (Assignment Question Bank)

تم دمج جميع أسئلة الواجبات وحلولها التفصيلية تحت المحاضرات المرتبطة بها مباشرة لتسهيل المذاكرة المتكاملة. يوضح الجدول التالي خريطة التوزيع المرجعية الكاملة والمحدثة للتأكد من تغطية كل سؤال دون استثناء:

| الواجب (Assignment) | نطاق الأسئلة | المحاضرة المرتبطة | الفهرس السريع للإجابات النهائية |
| :--- | :--- | :--- | :--- |
| **Assignment 1** | Q1 – Q10 | المحاضرة 1 | Q1: c | Q2: c | Q3: c ($4F$) | Q4: a ($16F$) | Q5: d ($F/9$) | Q6: b ($64F$) | Q7: c ($3Q$) | Q8: b | Q9: a | Q10: b ($30\,\text{N}$) |
| **Assignment 2 (Test Bank)** | Q1 – Q6, Q12 | المحاضرة 2 | Q1: D ($3.5\times 10^4\,\text{N/C}$) | Q2: C ($120\,\text{pC}$) | Q3: E ($2.2\times 10^5\,\text{N/C}$) | Q4: D | Q5: B ($120\,\text{mC}$) | Q6: C | Q12: C |
| **Assignment 2 (Test Bank)** | Q7 – Q11 | المحاضرة 3 | Q7: B ($103\,\text{N/C}$) | Q8: C ($3.5\times 10^{-5}\,\text{C/m}^2$) | Q9: C ($2.3\times 10^5\,\text{N}\cdot\text{m}^2/\text{C}$) | Q10: C | Q11: E ($0$) |
| **Assignment 3** | Q2 | المحاضرة 1 | Q2: a ($+3q$) |
| **Assignment 3** | Q1, Q3–Q8, Q10, Q12, Q14–Q16 | المحاضرة 2 | Q1: d | Q3: a | Q4: a | Q5: b | Q6: d | Q7: b | Q8: c | Q10: d | Q12: c ($1/r^3$) | Q14: b ($100\,\text{N}$) | Q15: d ($50\,\text{N/C}$) | Q16: c |
| **Assignment 3** | Q9, Q11, Q13, Q17–Q22, Q30 | المحاضرة 3 | Q9: c | Q11: d | Q13: c | Q17: a | Q18: b | Q19: c ($0$) | Q20: c (Cylinder) | Q21: c | Q22: d ($3.7\times 10^{-3}\,\text{C}$) | Q30: a |
| **Assignment 3** | Q23 – Q29 | المحاضرة 4 | Q23: d ($18\,\text{V}$) | Q24: c ($10\,\text{J}$) | Q25: c | Q26: a ($0$) | Q27: b | Q28: a (smaller sphere) | Q29: c |
| **Assignment 4** | Q1 – Q11 | المحاضرة 4 | Q1: A ($4$) | Q2: E ($1/3$) | Q3: E ($8.1\times 10^{-7}\,\text{J}$) | Q4: B ($\text{V}\cdot\text{C}$) | Q5: C ($0$) | Q6: C ($-0.5q_1$) | Q7: C ($\text{J/C}$) | Q8: E (no direction) | Q9: B ($2000\,\text{V}$) | Q10: D ($27.2\,\text{V}$) | Q11: E ($56\times 10^{-18}\,\text{C}$) |
| **Assignment 4** | Q12 – Q20 | المحاضرة 5 | Q12: B ($0.35\,\text{nF}$) | Q13: D ($16\,\text{nF}$) | Q14: D ($159\,\text{nC}$) | Q15: E ($\text{C/V}$) | Q16: C ($6\times$) | Q17: C (doubles) | Q18: A (quadruples) | Q19: B ($0.11\,\text{J}$) | Q20: C ($40\,\text{V}$) |
| **Assignments 5–9** | Q1 – Q10 | المحاضرة 6 | Q1: B ($16\,\text{A}$) | Q2: D ($\text{C/s}$) | Q3: D | Q4: A ($\text{V/A}$) | Q5: E ($0.40\,\Omega$) | Q6: C ($0.286\,\Omega$) | Q7: C ($48\,\Omega$) | Q8: D ($3.0\,\Omega$) | Q9: A ($0.17\,\text{A}$) | Q10: B ($0.50\,\text{A}$) |
| **Assignments 5–9** | Q11 – Q24 | المحاضرة 8 | Q11: C | Q12: D | Q13: E ($5.2\times 10^{-4}\,\text{T}$) | Q14: D ($4.1\,\text{mm}$) | Q15: E ($0.95\,\text{mT}$) | Q16: E ($2.5\times 10^{-13}\,\text{N}$) | Q17: D ($4\times$) | Q18: B ($0.084\,\text{N}$) | Q19: E ($377\,\text{rad/s}$) | Q20: C | Q21: A | Q22: A ($5.0\times 10^{-3}\,\text{T}\cdot\text{m}^2$) | Q23: E ($76\,\text{mV}$) | Q24: D ($0.075\,\text{T}$) |
| **Assignments 5–9** | Q25 – Q34 | المحاضرة 9 | Q25: C ($(1/60)\,\text{s}$) | Q26: D ($109\,\text{V}$) | Q27: A ($85\,\text{V}, 9.5\,\text{Hz}$) | Q28: A ($332\,\Omega$) | Q29: A ($0.36\,\text{A}$) | Q30: A | Q31: A ($150\,\text{Hz}$) | Q32: E ($1.59\,\text{A}$) | Q33: A ($50\,\Omega$) | Q34: B ($-37^\circ$) |
| **Assignments 5–9** | Q35 – Q40 | المحاضرة 10 | Q35: B | Q36: A ($48^\circ$) | Q37: E ($24.4^\circ$) | Q38: E ($-5.0\,\text{cm}$) | Q39: A ($6.7$ behind) | Q40: B ($-20\,\text{cm}$) |

---

## 14. أهم أسئلة وتدريبات الامتحان (Most Important Exam Practice)

تم تصنيف أنماط المسائل التالية بناءً على تكرارها في المحاضرات والواجبات:

### 14.1 أولوية قصوى (High Priority — أنماط متكررة بقوة في المحاضرات والواجبات)

1. **تطبيقات قانون كولوم والنسب (Scaling):** ماذا يحدث للقوة عند مضاعفة الشحنات أو تقليل المسافة للربع ($F \propto \frac{q_1 q_2}{r^2}$)، ومحصلة القوى على شحنة في مثلث أو خط مستقيم.
2. **المجال الكهربي وقانون جاوس:** حساب شدة المجال عند نقطة من شحنتين، وحركة البروتون/الإلكترون في مجال منتظم، وتطبيقات جاوس للكرة الموصلة والعازلة والأسطوانة والمستوى، وقاعدة أن الفيض الكلي يعتمد فقط على $q_{\text{in}}/\varepsilon_0$.
3. **الجهد وطاقة الوضع الكهربية:** الفرق بين الجهد (كمية قياسية تُجمع جبرياً بالإشارات) والمجال (متجه)، وحساب جهد وشغل نظام من 3 شحنات في مثلث، وجهد الكرة الموصلة ($V = kq/R$).
4. **المكثفات وتبسيط الدوائر:** السعة المكافئة لدوائر التوالي والتوازي المختلطة، وتأثير إدخال عازل ($\kappa$) على السعة والمجال والجهد، ونسب تغير السعة ($C = \kappa\varepsilon_0 A/d$) والطاقة ($U = \frac{1}{2}C\Delta V^2$).
5. **دوائر التيار المستمر وقواعد كيرشوف:** تبسيط المقاومات، الجهد الطرفي للبطارية ($\Delta V = \mathcal{E} - Ir$)، وكتابة وتحلّ معادلات كيرشوف للوصلة والمسار المغلق في دائرة ذات بطاريتين.
6. **القوة المغناطيسية والحث:** نصف قطر المسار الدائري ($r = mv/qB$)، قانون فراداي ($\mathcal{E} = -N\Delta\Phi_B/\Delta t$)، وقمة القوة الدافعة للمولد ($\mathcal{E}_{\max} = N B A \omega$).
7. **دوائر RLC المترددة:** حساب $X_L, X_C, Z, I_{\text{rms}}, \phi$ وعلاقات الطور في المقاومة والملف والمكثف.
8. **قانون سنيل والزاوية الحرجة ومعادلة المرايا والعدسات:** تطبيق $n_1\sin\theta_1 = n_2\sin\theta_2$، $\sin\theta_c = n_2/n_1$، و$\frac{1}{x_o} + \frac{1}{x_i} = \frac{1}{f}$ مع مراعاة إشارة $f$ و$x_i$.

### 14.2 أولوية متوسطة (Medium Priority — أفكار مهمة للتدريب)

- حساب القيمة اللحظية للجهد المتردد بالراديان واستخراج $V_{\text{rms}}$ و$f$ من معادلة الموجة $v(t) = V_{\max}\sin(\omega t)$.
- حساب المقاومة بدلالة المقاومية والطول والمساحة ($R = \rho L/A$).
- علاقة التكبير $M = -x_i/x_o$ لتحديد البعد البؤري عندما تُعطى نسبة طول الصورة إلى طول الجسم (كما في سؤال المرآة ذات التكبير $+1/4$).
- حساب الكثافة الطاقية للمجال الكهربي داخل المكثف ($u = \frac{1}{2}\varepsilon_0 E^2$).

### 14.3 تدريبات إضافية (Additional Practice)

- حساب طاقة الفوتون ($E = hf$) وطول الموجة داخل الوسط ($\lambda_n = \lambda / n$).
- الوحدات المكافئة للكميات الفيزيائية (التسلا $\text{N}/(\text{A}\cdot\text{m})$، الهنري $\text{V}\cdot\text{s}/\text{A}$، الفولت $\text{J}/\text{C}$، الجول $\text{V}\cdot\text{C}$، شدة المجال $\text{N/C}$ أو $\text{V/m}$).
- تردد الرنين $\omega_0 = 1/\sqrt{LC}$ واستقلاله عن قيمة المقاومة $R$.

---

## 15. مراجعة الدقائق الأخيرة (Last-Minute Revision)

### 15.1 أهم التحذيرات والأخطاء الشائعة في الامتحان

1. **الإشارات في القوانين القياسية مقابل المتجهة:**
   - في **القوة ($F$) والمجال ($E$)**: عوّض بمقادير الشحنات **بدون إشارة**، وحدد الاتجاه بالرسم (التنافر/التجاذب أو خروج/دخول خطوط المجال) ثم اجمع المتجهات بالمركبات.
   - في **الجهد ($V$) وطاقة الوضع ($U$)**: عوّض بالشحنات **بإشاراتها الموجبة والسالبة** لأنها كميات قياسية.
2. **وحدة الزاوية في معادلة التيار المتردد:** في $v(t) = V_{\max}\sin(\omega t)$، الزاوية $\omega t$ تكون بـ **الراديان (rad)**، لذا حوّل الآلة الحاسبة إلى نظام `RAD` عند التعويض بالزمن $t$.
3. **إشارات المرايا والعدسات:**
   - **المجمعة** (مرآة مقعرة، عدسة محدبة): $f > 0$.
   - **المفرقة** (مرآة محدبة، عدسة مقعرة): $f < 0$.
   - الصورة **المعتدلة** تعني $M > 0$ (تقديرية و$x_i < 0$)، والصورة **المقلوبة** تعني $M < 0$ (حقيقية و$x_i > 0$).
4. **زاوية السقوط والانعكاس والانكسار:** تُقاس جميعها بالنسبة للـ **العمود المقام (Normal)** على السطح وليس بالنسبة للسطح نفسه.
5. **علاقة الطور في AC:** تذكر دائماً: في المقاومة ($0^\circ$ متفقان)، في الملف (التيار **يتأخر** بـ $90^\circ$)، في المكثف (التيار **يسبق** بـ $90^\circ$).
6. **التحويلات السريعة:**
   - $\text{cm} \to \text{m}$: $\times 10^{-2}$، $\text{cm}^2 \to \text{m}^2$: $\times 10^{-4}$، $\text{mm} \to \text{m}$: $\times 10^{-3}$.
   - $\text{m}$ (milli) $= 10^{-3}$، $\mu$ (micro) $= 10^{-6}$، $\text{n}$ (nano) $= 10^{-9}$، $\text{p}$ (pico) $= 10^{-12}$.
   - $\text{rpm} \to \text{rad/s}$: $\omega = \frac{\text{rpm} \times 2\pi}{60}$.

### 15.2 إرشادات الامتحان النظري والعملي (ملاحظات المحاضرات)

1. **الإثباتات الرياضية (Derivations):** الإثباتات الرياضية المشروحة في المحاضرات هدفها الفهم فقط وليست مطلوبة للحفظ في الامتحان؛ التركيز الأساسي يكون على **القوانين النهائية، المصطلحات العلمية، وحل المسائل** (مسائل المحاضرات والواجبات).
2. **طبيعة أسئلة الواجبات في الامتحان:** أفكار الـ Assignments تأتي في الامتحان بنفس الفكرة الفيزيائية، وليس بالضرورة بنفس الأرقام أو النص الحرفي.
3. **توزيع درجات العملي (20 درجة):** ينقسم إلى $15$ درجة للامتحان النهائي العملي + $5$ درجات للحضور والكتاب. في الامتحان العملي يُخصص $7$ درجات للجزء النظري (القوانين، الرسومات، الدوائر، والتعريفات)، و$8$ درجات على إجراء التجربة والنتائج.
