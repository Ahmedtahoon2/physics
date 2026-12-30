---
{
  "lectureNumber": 8,
  "sectionNumber": 10,
  "slug": "08-magnetism-faraday-law",
  "titleAr": "المغناطيسية وقانون فراداي للحث",
  "titleEn": "Magnetism & Faraday's Law",
  "overview": "القوة المغناطيسية على شحنة متحركة وسلك يحمل تياراً، قاعدة اليد اليمنى والحركة الدائرية وقوة لورنتز، والفيض المغناطيسي وقانون فراداي والمولد الكهربي المتردد.",
  "pdfStartPage": 56,
  "pdfEndPage": 62,
  "figuresCount": 10,
  "examplesCount": 3,
  "assignmentsCount": 14,
  "summary": [
    "القوة المغناطيسية $\\vec{F}_B = q\\vec{v}\\times\\vec{B}$ عمودية على $\\vec{v}$ و$\\vec{B}$ وتؤثر على الشحنة المتحركة فقط (تنعدم عند $v=0$ أو $\\theta=0^\\circ, 180^\\circ$).",
    "في المسار الدائري ($\\vec{v}\\perp\\vec{B}$): $r = \\frac{mv}{|q|B}$، $\\omega_c = \\frac{|q|B}{m}$، و$T = \\frac{2\\pi m}{|q|B}$ (إشارة $q$ تحدد اتجاه الدوران)؛ وللسلك $F_B = ILB\\sin\\theta$.",
    "قانون فراداي $\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$: القوة الدافعة تتناسب مع معدل تغيّر الفيض وليس مع الفيض نفسه.",
    "في المولد المتردد: $\\mathcal{E}_{\\max} = NBA\\omega = NBA(2\\pi f)$ وتبلغ قيمتها العظمى عند $\\omega t = 90^\\circ$."
  ],
  "toc": [
    {
      "id": "lec-8-s-10-1",
      "title": "10.1 المجال المغناطيسي والقوة المغناطيسية على شحنة متحركة",
      "code": "10.1"
    },
    {
      "id": "lec-8-s-10-2",
      "title": "10.2 الحركة الدائرية وقوة لورنتز والقوة على سلك",
      "code": "10.2"
    },
    {
      "id": "lec-8-s-10-3",
      "title": "10.3 قانون فراداي للحث والمولد الكهربي (Faraday's Law & AC Generator)",
      "code": "10.3"
    },
    {
      "id": "lec-8-s-10-3-1",
      "title": "10.3.1 تنبيهات وخدع الدكتور في المحاضرة الثامنة (محتوى شفهي ومؤكد للامتحان)",
      "code": "10.3.1"
    },
    {
      "id": "lec-8-s-10-4",
      "title": "10.4 مسائل المحاضرة الثامنة (Lecture 8 Examples)",
      "code": "10.4"
    },
    {
      "id": "lec-8-s-10-5",
      "title": "10.5 أسئلة الواجبات المرتبطة بالمحاضرة الثامنة (Assignments 5–9 — الأسئلة 11 إلى 24)",
      "code": "10.5"
    }
  ]
}
---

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

$$|q| v B = \frac{m v^2}{r} \implies r = \frac{m v}{|q| B}, \qquad \omega_c = \frac{v}{r} = \frac{|q| B}{m}, \qquad T = \frac{2\pi}{\omega_c} = \frac{2\pi m}{|q| B}$$

*(ملاحظة الإشارة: نستخدم مقدار الشحنة $|q|$ لحساب نصف القطر $r$ والتردد الزاوي السيكلوتروني $\omega_c$ والزمن الدوري $T$ ككميات موجبة، بينما تحدد **إشارة الشحنة** اتجاه الدوران عبر قاعدة اليد اليمنى؛ فالإلكترون والبروتون يدوران في اتجاهين متعاكسين في نفس المجال).* 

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
