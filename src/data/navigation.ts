export interface NavItem {
  labelAr: string;
  labelEn: string;
  href: string;
  icon: string;
  badge?: string;
}

export interface LectureNavItem {
  num: number;
  slug: string;
  href: string;
  titleAr: string;
  titleEn: string;
  pdfPages: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { labelAr: 'الرئيسية', labelEn: 'Home', href: '/', icon: 'home' },
  { labelAr: 'المحاضرات العشر', labelEn: 'Lectures', href: '/lectures/', icon: 'book', badge: '10' },
  { labelAr: 'ورقة القوانين', labelEn: 'Formula Sheet', href: '/formula-sheet/', icon: 'formula' },
  { labelAr: 'بنك الواجبات', labelEn: 'Question Bank', href: '/assignments/', icon: 'bank', badge: '114' },
  { labelAr: 'تدريبات الامتحان', labelEn: 'Exam Practice', href: '/exam-practice/', icon: 'exam', badge: '11' },
  { labelAr: 'مراجعة الدقائق الأخيرة', labelEn: 'Last-Minute', href: '/last-minute/', icon: 'flash' },
  { labelAr: 'التدقيق الأكاديمي', labelEn: 'Academic Audit', href: '/academic-audit/', icon: 'audit' },
  { labelAr: 'نسخة PDF الأصلية', labelEn: 'Original PDF', href: '/pdf/', icon: 'pdf', badge: '90 ص' },
];

export const LECTURE_NAV: LectureNavItem[] = [
  { num: 1, slug: '01-electric-charge-coulombs-law', href: '/lectures/01-electric-charge-coulombs-law/', titleAr: 'الشحنة الكهربية وقانون كولوم', titleEn: "Electric Charge & Coulomb's Law", pdfPages: '5–11' },
  { num: 2, slug: '02-electric-field-charged-particles', href: '/lectures/02-electric-field-charged-particles/', titleAr: 'المجال الكهربي وحركة الجسيمات المشحونة', titleEn: 'Electric Field & Motion of Charged Particles', pdfPages: '12–19' },
  { num: 3, slug: '03-electric-flux-gauss-law', href: '/lectures/03-electric-flux-gauss-law/', titleAr: 'الفيض الكهربي وقانون جاوس', titleEn: "Electric Flux & Gauss's Law", pdfPages: '20–28' },
  { num: 4, slug: '04-electric-potential', href: '/lectures/04-electric-potential/', titleAr: 'الجهد الكهربي وطاقة الوضع الكهربية', titleEn: 'Electric Potential & Potential Energy', pdfPages: '29–36' },
  { num: 5, slug: '05-capacitance-dielectrics', href: '/lectures/05-capacitance-dielectrics/', titleAr: 'السعة الكهربية والمكثفات والمواد العازلة', titleEn: 'Capacitance & Dielectrics', pdfPages: '37–43' },
  { num: 6, slug: '06-current-resistance-dc-circuits', href: '/lectures/06-current-resistance-dc-circuits/', titleAr: 'التيار الكهربي والمقاومة ودوائر التيار المستمر', titleEn: 'Current, Resistance & DC Circuits', pdfPages: '44–50' },
  { num: 7, slug: '07-kirchhoffs-rules', href: '/lectures/07-kirchhoffs-rules/', titleAr: 'قواعد كيرشوف لتحليل الدوائر', titleEn: "Kirchhoff's Rules", pdfPages: '51–55' },
  { num: 8, slug: '08-magnetism-faraday-law', href: '/lectures/08-magnetism-faraday-law/', titleAr: 'المغناطيسية وقانون فراداي للحث', titleEn: "Magnetism & Faraday's Law", pdfPages: '56–62' },
  { num: 9, slug: '09-alternating-current', href: '/lectures/09-alternating-current/', titleAr: 'دوائر التيار المتردد', titleEn: 'Alternating Current Circuits', pdfPages: '63–71' },
  { num: 10, slug: '10-geometric-optics', href: '/lectures/10-geometric-optics/', titleAr: 'البصريات الهندسية والمرايا والعدسات', titleEn: 'Geometric Optics, Mirrors & Lenses', pdfPages: '72–80' },
];
