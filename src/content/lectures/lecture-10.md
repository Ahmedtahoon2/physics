---
{
  "lectureNumber": 10,
  "sectionNumber": 12,
  "slug": "10-geometric-optics",
  "titleAr": "البصريات الهندسية والمرايا والعدسات",
  "titleEn": "Geometric Optics, Mirrors & Lenses",
  "overview": "الطبيعة المزدوجة للضوء وطاقة الفوتون، قوانين الانعكاس والانكسار (سنيل) والانعكاس الكلي الداخلي والألياف الضوئية، وتكوين الصور بالمرايا الكروية والعدسات الرقيقة.",
  "pdfStartPage": 72,
  "pdfEndPage": 80,
  "figuresCount": 23,
  "examplesCount": 4,
  "assignmentsCount": 6,
  "summary": [
    "معامل الانكسار $n = c/v = \\lambda_0/\\lambda_n \\ge 1$ ($\\lambda_n = \\lambda_0/n$ مع ثبات التردد $f$)؛ وطاقة الفوتون $E = hf$.",
    "قانون سنيل $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$، والزاوية الحرجة $\\sin\\theta_c = n_2/n_1$ بشرط الانتقال من وسط أكبر كثافة ($n_1 > n_2$).",
    "معادلة المرايا والعدسات: $\\frac{1}{x_o} + \\frac{1}{x_i} = \\frac{1}{f}$، التكبير $M = \\frac{h_i}{h_o} = -\\frac{x_i}{x_o}$، قوة العدسة $P_{\\text{lens}} = \\frac{1}{f(\\text{m})} = \\frac{100}{f(\\text{cm})}$ بالديوبتر ($\\text{D} = \\text{m}^{-1}$)، وللمرايا $f = R/2$.",
    "قاعدة الإشارات: $f > 0$ للمجمعة (مرآة مقعرة / عدسة محدبة)، $f < 0$ للمفرقة؛ $M > 0$ معتدلة تقديرية ($x_i < 0$) و$M < 0$ مقلوبة حقيقية ($x_i > 0$)."
  ],
  "toc": [
    {
      "id": "lec-10-s-12-1",
      "title": "12.1 طبيعة الضوء والموجات الكهرومغناطيسية (Nature of Light)",
      "code": "12.1"
    },
    {
      "id": "lec-10-s-12-2",
      "title": "12.2 الانعكاس والانكسار والانعكاس الكلي الداخلي (Reflection, Refraction & Total Internal Reflection)",
      "code": "12.2"
    },
    {
      "id": "lec-10-s-12-3",
      "title": "12.3 تكوّن الصور بالمرايا الكروية والعدسات (Mirrors & Lenses)",
      "code": "12.3"
    },
    {
      "id": "lec-10-s-12-4",
      "title": "12.4 أمثلة المحاضرة العاشرة",
      "code": "12.4"
    },
    {
      "id": "lec-10-s-12-5",
      "title": "12.5 أسئلة الواجبات المرتبطة بالمحاضرة العاشرة (Assignments 5–9 — الأسئلة 35 إلى 40)",
      "code": "12.5"
    }
  ]
}
---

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

$$\frac{\lambda_1}{\lambda_2} = \frac{v_1}{v_2} = \frac{n_2}{n_1} \implies \lambda_1 n_1 = \lambda_2 n_2, \qquad \lambda_n = \frac{\lambda_0}{n}$$

*(حيث $\lambda_0$ هو الطول الموجي في الفراغ و$\lambda_n$ هو الطول الموجي داخل الوسط ذي معامل الانكسار $n$، بينما يبقى التردد $f$ ثابتاً).* 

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
  - **قوة العدسة ($P_{\text{lens}}$ — Lens Power):** تُعرَّف بمقلوب البعد البؤري بالمتر، وإذا كان $f$ بالسنتيمتر فإن $P_{\text{lens}} = \frac{1}{f(\text{m})} = \frac{100}{f(\text{cm})}$ وتُقاس بوحدة **الديوبتر** ($1\,\text{D} = 1\,\text{m}^{-1}$). *(ملاحظة: قد يرد الرمز $F$ في شرائح المقرر لقوة العدسة، لكننا نستخدم $P_{\text{lens}}$ منعاً للالتباس مع القوة الميكانيكية).* 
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
