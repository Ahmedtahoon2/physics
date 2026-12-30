import { ASSIGNMENT_1_QUESTIONS } from './assignment-1';
import { ASSIGNMENT_2_QUESTIONS } from './assignment-2';
import { ASSIGNMENT_3_QUESTIONS } from './assignment-3';
import { ASSIGNMENT_4_QUESTIONS } from './assignment-4';
import { ASSIGNMENTS_5_9_QUESTIONS } from './assignments-5-9';
import { LECTURE_7_HOMEWORK_QUESTIONS } from './lecture-7-homework';
import type { AssignmentSetMeta, CanonicalQuestionRecord } from './types';

export * from './types';

export const ALL_ASSIGNMENT_QUESTIONS: CanonicalQuestionRecord[] = [
  ...ASSIGNMENT_1_QUESTIONS,
  ...ASSIGNMENT_2_QUESTIONS,
  ...ASSIGNMENT_3_QUESTIONS,
  ...ASSIGNMENT_4_QUESTIONS,
  ...LECTURE_7_HOMEWORK_QUESTIONS,
  ...ASSIGNMENTS_5_9_QUESTIONS,
].sort((a, b) => a.assignmentSort - b.assignmentSort || a.questionSort - b.questionSort);

export const ASSIGNMENT_SETS: AssignmentSetMeta[] = [
  {
    slug: 'assignment-1',
    name: 'Assignment 1',
    titleAr: 'الواجب الأول — الشحنة الكهربية وقانون كولوم',
    titleEn: 'Assignment 1 (Q1–Q10)',
    descriptionAr: 'تطبيقات حفظ وتكميم الشحنة، نسب قانون كولوم، تلامس الكرات المشحونة، ووحدة سماحية الفراغ.',
    status: 'derived',
    statusLabelAr: 'حل مستنتج ومشروح',
    statusLabelEn: 'Derived Answer',
    questionCount: ASSIGNMENT_1_QUESTIONS.length,
    lecturesCovered: [1],
    pdfPages: '9–11, 81',
    sourceNote: 'إجابات مستنتجة ومشروحة بالكامل من قوانين المحاضرة الأولى؛ السؤال Q8 مكرر مع Assignment 3 Q13.',
  },
  {
    slug: 'assignment-2-testbank',
    name: 'Assignment 2 (Test Bank)',
    titleAr: 'الواجب الثاني (بنك الأسئلة) — المجال الكهربي وقانون جاوس',
    titleEn: 'Assignment 2 — Test Bank (Q1–Q12)',
    descriptionAr: 'شدة المجال الكهربي، خطوط المجال، حركة البروتون، قانون جاوس، والفيض عبر الأسطح المغلقة.',
    status: 'official',
    statusLabelAr: 'مفتاح إجابة رسمي',
    statusLabelEn: 'Official Key',
    questionCount: ASSIGNMENT_2_QUESTIONS.length,
    lecturesCovered: [2, 3],
    pdfPages: '16–18, 25–27, 81',
  },
  {
    slug: 'assignment-3',
    name: 'Assignment 3',
    titleAr: 'الواجب الثالث — المجال الكهربي، جاوس، والجهد الكهربي',
    titleEn: 'Assignment 3 (Q1–Q30)',
    descriptionAr: '30 سؤالاً بمفتاح إجابة رسمي تغطي قانون كولوم، المجال الكهربي، الفيض وقانون جاوس، والجهد الكهربي.',
    status: 'official',
    statusLabelAr: 'مفتاح إجابة رسمي',
    statusLabelEn: 'Official Key',
    questionCount: ASSIGNMENT_3_QUESTIONS.length,
    lecturesCovered: [1, 2, 3, 4],
    pdfPages: '11, 18–19, 27–28, 35, 81–82',
    sourceNote: 'السؤال Q13 مكرر حرفياً مع Assignment 1 Q8 (كلا البندين محفوظان في بنك الأسئلة).',
  },
  {
    slug: 'assignment-4',
    name: 'Assignment 4',
    titleAr: 'الواجب الرابع — الجهد الكهربي، طاقة الوضع، والمكثفات',
    titleEn: 'Assignment 4 (Q1–Q20)',
    descriptionAr: '20 سؤالاً (19 اختيار من متعدد + سؤال عددي Q20) بمفتاح إجابة رسمي حول الجهد الكهربي والسعة والطاقة المخزنة.',
    status: 'official',
    statusLabelAr: 'مفتاح إجابة رسمي',
    statusLabelEn: 'Official Key',
    questionCount: ASSIGNMENT_4_QUESTIONS.length,
    lecturesCovered: [4, 5],
    pdfPages: '35–36, 42–43, 82–83',
  },
  {
    slug: 'assignments-5-9',
    name: 'Assignments 5–9',
    titleAr: 'الواجبات المجمّعة (5–9) — التيار، المغناطيسية، المتردد، والبصريات',
    titleEn: 'Combined Assignments 5–9 (Q1–Q40)',
    descriptionAr: '40 سؤالاً تغطي المحاضرات 6 و8 و9 و10 بحلول مستنتجة ومشروحة بالكامل.',
    status: 'derived',
    statusLabelAr: 'حل مستنتج ومشروح',
    statusLabelEn: 'Derived Answer',
    questionCount: ASSIGNMENTS_5_9_QUESTIONS.length,
    lecturesCovered: [6, 8, 9, 10],
    pdfPages: '49–50, 60–62, 69–71, 78–80, 83–84',
    sourceNote: 'وردت الأسئلة Q1–Q40 في المصدر كحزمة مجمّعة واحدة دون ترقيم فردي موثوق لكل واجب (5–9).',
  },
  {
    slug: 'lecture-7-homework',
    name: 'Lecture 7 Homework',
    titleAr: 'واجب المحاضرة السابعة — مسائل قواعد كيرشوف',
    titleEn: 'Lecture 7 Homework (HW1–HW2)',
    descriptionAr: 'مسألتان تطبيقيتان محلولتان على الدوائر متعددة الحلقات وحساب التيارات والقدرة الكهربية (تفاعليتان بعدة حقول عددية).',
    status: 'hw',
    statusLabelAr: 'واجب محاضرة محلول',
    statusLabelEn: 'Lecture Homework',
    questionCount: LECTURE_7_HOMEWORK_QUESTIONS.length,
    lecturesCovered: [7],
    pdfPages: '54–55, 84',
    sourceNote: 'مسألتا واجب محاضرة من المحاضرة السابعة وليستا ضمن الواجبات المرقمة.',
  },
];

export function getQuestionsByAssignmentSlug(slug: string): CanonicalQuestionRecord[] {
  return ALL_ASSIGNMENT_QUESTIONS.filter((q) => q.assignmentSlug === slug);
}

export function getAssignmentMetaBySlug(slug: string): AssignmentSetMeta | undefined {
  return ASSIGNMENT_SETS.find((s) => s.slug === slug);
}

export function getQuestionsForLecture(lectureNumber: number): CanonicalQuestionRecord[] {
  return ALL_ASSIGNMENT_QUESTIONS.filter(
    (q) => q.lecture === lectureNumber && q.id !== 'assignment-3-q13'
  );
}
