export const COURSE = {
  portalName: 'PHY211 Learning Portal',
  portalNameAr: 'بوابة الفيزياء 2 التعليمية (PHY211)',
  courseCode: 'PHY211',
  courseTitleAr: 'الفيزياء 2 — المراجعة النهائية الشاملة',
  courseTitleEn: 'Physics II (PHY211) — Comprehensive Final Revision',
  descriptionAr:
    'بوابة تعليمية تفاعلية متكاملة تحوّل كتاب المراجعة النهائية لمقرر الفيزياء 2 (PHY211) بصفحاته التسعين إلى منصة دراسية قابلة للبحث والتصفح مع الحفاظ الكامل على الشرح العربي والمصطلحات الإنجليزية والمعادلات والرسومات الأصلية وبنك أسئلة الواجبات وتدريبات الامتحان.',
  pdfUrl: '/pdf/PHY211_Final_Revision.pdf',
  pdfFilename: 'PHY211_Final_Revision.pdf',
  stats: {
    lectures: 10,
    assignmentBankEntries: 114,
    examPracticeQuestions: 11,
    embeddedFigures: 115,
    sourceAssetFiles: 158,
    pdfPages: 90,
  },
} as const;

export interface PdfSectionLink {
  labelAr: string;
  labelEn: string;
  pageRange: string;
  startPage: number;
  siteHref: string;
}

export const PDF_SECTION_LINKS: PdfSectionLink[] = [
  { labelAr: 'الغلاف والنظرة العامة', labelEn: 'Cover & Course Overview', pageRange: '1', startPage: 1, siteHref: '/' },
  { labelAr: 'فهرس المحتويات ودليل الاستخدام', labelEn: 'Table of Contents & Study Guide', pageRange: '2', startPage: 2, siteHref: '/lectures/' },
  { labelAr: 'ورقة القوانين الشاملة والثوابت', labelEn: 'Comprehensive Formula Sheet & Constants', pageRange: '3–4', startPage: 3, siteHref: '/formula-sheet/' },
  { labelAr: 'المحاضرة 1: الشحنة الكهربية وقانون كولوم', labelEn: "Lecture 1: Electric Charge & Coulomb's Law", pageRange: '5–11', startPage: 5, siteHref: '/lectures/01-electric-charge-coulombs-law/' },
  { labelAr: 'المحاضرة 2: المجال الكهربي وحركة الجسيمات المشحونة', labelEn: 'Lecture 2: Electric Field & Motion of Charged Particles', pageRange: '12–19', startPage: 12, siteHref: '/lectures/02-electric-field-charged-particles/' },
  { labelAr: 'المحاضرة 3: الفيض الكهربي وقانون جاوس', labelEn: "Lecture 3: Electric Flux & Gauss's Law", pageRange: '20–28', startPage: 20, siteHref: '/lectures/03-electric-flux-gauss-law/' },
  { labelAr: 'المحاضرة 4: الجهد الكهربي وطاقة الوضع الكهربية', labelEn: 'Lecture 4: Electric Potential & Potential Energy', pageRange: '29–36', startPage: 29, siteHref: '/lectures/04-electric-potential/' },
  { labelAr: 'المحاضرة 5: السعة الكهربية والمكثفات والمواد العازلة', labelEn: 'Lecture 5: Capacitance & Dielectrics', pageRange: '37–43', startPage: 37, siteHref: '/lectures/05-capacitance-dielectrics/' },
  { labelAr: 'المحاضرة 6: التيار الكهربي والمقاومة ودوائر التيار المستمر', labelEn: 'Lecture 6: Current, Resistance & DC Circuits', pageRange: '44–50', startPage: 44, siteHref: '/lectures/06-current-resistance-dc-circuits/' },
  { labelAr: 'المحاضرة 7: قواعد كيرشوف لتحليل الدوائر', labelEn: "Lecture 7: Kirchhoff's Rules", pageRange: '51–55', startPage: 51, siteHref: '/lectures/07-kirchhoffs-rules/' },
  { labelAr: 'المحاضرة 8: المغناطيسية وقانون فراداي للحث', labelEn: "Lecture 8: Magnetism & Faraday's Law", pageRange: '56–62', startPage: 56, siteHref: '/lectures/08-magnetism-faraday-law/' },
  { labelAr: 'المحاضرة 9: دوائر التيار المتردد', labelEn: 'Lecture 9: Alternating Current Circuits', pageRange: '63–71', startPage: 63, siteHref: '/lectures/09-alternating-current/' },
  { labelAr: 'المحاضرة 10: البصريات الهندسية والمرايا والعدسات', labelEn: 'Lecture 10: Geometric Optics, Mirrors & Lenses', pageRange: '72–80', startPage: 72, siteHref: '/lectures/10-geometric-optics/' },
  { labelAr: 'بنك أسئلة الواجبات المرجعي المفهرس', labelEn: 'Traceable Assignment Question Bank', pageRange: '81–84', startPage: 81, siteHref: '/assignments/' },
  { labelAr: 'أولويات الامتحان', labelEn: 'Exam Priority Topics', pageRange: '85', startPage: 85, siteHref: '/exam-practice/#priorities' },
  { labelAr: 'نماذج الأسئلة التطبيقية للامتحان (11 سؤالاً)', labelEn: 'Representative Exam-Style Practice Questions', pageRange: '86–88', startPage: 86, siteHref: '/exam-practice/#practice-questions' },
  { labelAr: 'مراجعة الدقائق الأخيرة وإرشادات الامتحان', labelEn: 'Last-Minute Revision & Exam Guidelines', pageRange: '89', startPage: 89, siteHref: '/last-minute/' },
  { labelAr: 'التدقيق الأكاديمي وملخص المراجعة المنهجية', labelEn: 'Academic Validation & Audit Summary', pageRange: '90', startPage: 90, siteHref: '/academic-audit/' },
];

export function pdfPageUrl(page: number): string {
  return `${COURSE.pdfUrl}#page=${page}`;
}
