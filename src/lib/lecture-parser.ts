import figuresData from '../data/figures.json';
import {
  ALL_ASSIGNMENT_QUESTIONS,
  type CanonicalQuestionRecord,
} from '../data/assignments/index';

export type AssignmentEntry = CanonicalQuestionRecord;

export interface FigureEntry {
  seq: number;
  file: string;
  lecture: number;
  lectureSlug: string;
  figureNumber: string;
  figureLabel: string;
  hook: string;
  category: string;
  caption: string;
  alt: string;
  sectionLabel: string;
  width: number | null;
  height: number | null;
  notes: string;
}

export interface ExampleStep {
  key: string;
  label: string | null;
  content: string;
  isQuestion?: boolean;
  isAnswer?: boolean;
}

export interface SolvedExampleBlock {
  id: string;
  heading: string;
  steps: ExampleStep[];
  figures: FigureEntry[];
  auditNote?: string;
  hwBadge?: string;
}

export interface LectureSubsection {
  id: string;
  code: string;
  title: string;
  kind: 'theory' | 'instructor-notes' | 'examples' | 'assignments';
  body: string;
  figures: FigureEntry[];
  examples?: SolvedExampleBlock[];
  introBeforeExamples?: string;
  assignments?: AssignmentEntry[];
  assignmentIntroNotes?: string[];
}

const SUBSECTION_HOOKS: Record<string, string[]> = {
  '3.1': ['L1_CONCEPTS'],
  '3.2': ['L1_COULOMB'],
  '4.1': ['L2_DEF'],
  '4.2': ['L2_CONT'],
  '4.3': ['L2_LINES', 'L2_LINES2', 'L2_LINES3'],
  '4.4': ['L2_MOTION'],
  '5.1': ['L3_FLUX', 'L3_FLUX2'],
  '5.2': ['L3_GAUSS'],
  '6.1': ['L4_POTENTIAL'],
  '6.2': ['L4_UNIFORM'],
  '6.3': ['L4_POINT', 'L4_POINT2'],
  '7.1': ['L5_CAP'],
  '7.2': ['L5_PARALLEL', 'L5_SERIES'],
  '7.3': ['L5_ENERGY', 'L5_DIELECTRIC', 'L5_DIELECTRIC2'],
  '8.1': ['L6_CURRENT'],
  '8.2': ['L6_OHM', 'L6_POWER'],
  '8.3': ['L6_EMF', 'L6_COMB', 'L6_COMB_EX'],
  '9.1': ['L7_RULES', 'L7_SIGNS'],
  '10.1': ['L8_MAG', 'L8_FORCE'],
  '10.2': ['L8_CIRCULAR'],
  '10.3': ['L8_FARADAY', 'L8_GEN'],
  '11.1': ['L9_FUND'],
  '11.2': ['L9_RES', 'L9_RES_WP', 'L9_IND', 'L9_IND_WP', 'L9_CAP', 'L9_CAP_WP'],
  '11.3': ['L9_RLC', 'L9_RLC2', 'L9_RESONANCE'],
  '12.1': ['L10_LIGHT'],
  '12.2': ['L10_REFL', 'L10_SNELL', 'L10_WAVE', 'L10_TIR', 'L10_FIBER'],
  '12.3': ['L10_MIRRORS', 'L10_MIRROR_RAYS', 'L10_MIRROR_RAYS2', 'L10_LENSES', 'L10_LENS_RAYS'],
};

const EXAMPLE_HOOKS: Array<{ lec: number; match: RegExp; hooks: string[] }> = [
  { lec: 1, match: /مثال\s*\(1\)/, hooks: ['L1_EX1'] },
  { lec: 1, match: /مثال\s*\(2\)/, hooks: ['L1_EX2'] },
  { lec: 2, match: /مثال\s*\(2\)/, hooks: ['L2_EX2'] },
  { lec: 3, match: /مثال\s*\(1\)/, hooks: ['L3_EX1'] },
  { lec: 3, match: /مثال\s*\(2\)/, hooks: ['L3_EX2', 'L3_EX2_GRAPH'] },
  { lec: 3, match: /مثال\s*\(3\)/, hooks: ['L3_EX3'] },
  { lec: 3, match: /مثال\s*\(4\)/, hooks: ['L3_EX4'] },
  { lec: 4, match: /مثال\s*\(1\)/, hooks: ['L4_EX1'] },
  { lec: 4, match: /مثال\s*\(2\)/, hooks: ['L4_EX2'] },
  { lec: 4, match: /مثال\s*\(3\)/, hooks: ['L4_EX3'] },
  { lec: 5, match: /مثال\s*\(2\)/, hooks: ['L5_EX2'] },
  { lec: 5, match: /Quiz\s*2|الاختبار القصير/, hooks: ['L5_QUIZ'] },
  { lec: 6, match: /اختبار قصير|Quiz/, hooks: ['L6_QUIZ'] },
  { lec: 7, match: /مثال\s*\(1\)/, hooks: ['L7_EX1'] },
  { lec: 7, match: /مثال\s*\(2\)/, hooks: ['L7_EX2'] },
  { lec: 7, match: /مسألة\s*\(1\)/, hooks: ['L7_HW1'] },
  { lec: 7, match: /مسألة\s*\(2\)/, hooks: ['L7_HW2'] },
  { lec: 8, match: /مثال\s*\(1\)/, hooks: ['L8_EX1'] },
  { lec: 10, match: /Example\s*\(3\)/, hooks: ['L10_EX3'] },
  { lec: 10, match: /Example\s*\(4\)/, hooks: ['L10_EX4'] },
];

const hookMap = figuresData.hookToFigures as Record<string, FigureEntry[]>;
const allAssignments = ALL_ASSIGNMENT_QUESTIONS;

function getFiguresForHooks(hooks: string[] | undefined): FigureEntry[] {
  if (!hooks) return [];
  const list: FigureEntry[] = [];
  for (const h of hooks) {
    const items = hookMap[h];
    if (items) list.push(...items);
  }
  return list;
}

const STEP_MAP = [
  { key: 'Question', label: null, isQuestion: true },
  { key: 'Given', label: 'المعطيات (Given)' },
  { key: 'Required', label: 'المطلوب (Required)' },
  { key: 'Law & Calculations', label: 'القانون والحل (Law & Calculations)' },
  { key: 'Law', label: 'القانون (Law)' },
  { key: 'Substitution & Calculations', label: 'التعويض والحسابات (Substitution & Calculations)' },
  { key: 'Substitution', label: 'التعويض (Substitution)' },
  { key: 'Calculations', label: 'الحسابات (Calculations)' },
  { key: 'Final Answer', label: 'الإجابة النهائية (Final Answer)', isAnswer: true },
];

function parseExampleBlock(heading: string, bodyText: string, lecNum: number, idx: number): SolvedExampleBlock {
  const lines = bodyText.split('\n');
  const steps: ExampleStep[] = [];
  let current: { key: string; lines: string[] } | null = null;

  for (const line of lines) {
    const t = line.trim();
    if (t === '---') continue;
    const stepMatch = t.match(
      /^(\*|-)\s+\*\*(Question|Given|Required|Law & Calculations|Law|Substitution & Calculations|Substitution|Calculations|Final Answer):\*\*\s*(.*)$/
    );
    if (stepMatch) {
      if (current) {
        const def = STEP_MAP.find((s) => s.key === current!.key);
        steps.push({
          key: current.key,
          label: def?.label ?? null,
          content: current.lines.join('\n').trim(),
          isQuestion: def?.isQuestion,
          isAnswer: def?.isAnswer,
        });
      }
      current = { key: stepMatch[2], lines: [stepMatch[3]] };
      continue;
    }
    if (current) {
      current.lines.push(line);
    } else if (t) {
      steps.push({ key: 'RAW', label: null, content: line });
    }
  }
  if (current) {
    const def = STEP_MAP.find((s) => s.key === current.key);
    steps.push({
      key: current.key,
      label: def?.label ?? null,
      content: current.lines.join('\n').trim(),
      isQuestion: def?.isQuestion,
      isAnswer: def?.isAnswer,
    });
  }

  const hookRule = EXAMPLE_HOOKS.find((r) => r.lec === lecNum && r.match.test(heading));
  const figures = getFiguresForHooks(hookRule?.hooks);
  const id = `lec-${lecNum}-ex-${idx + 1}`;

  let auditNote: string | undefined;
  if (lecNum === 6 && /مثال\s*\(1\)/.test(heading)) {
    auditNote =
      'أوردت المذكرة المصدرية الناتج $2.46 \\times 10^{-4}\\,\\text{m/s}$ دون توفر شريحة المحاضرة الأصلية للتحقق من اختلاف معطيات المساحة أو التيار؛ لذا تم توحيد خطوات التعويض والإجابة النهائية أعلاه على القيمة الصحيحة حسابياً للمعطيات المطبوعة ($2.23 \\times 10^{-4}\\,\\text{m/s}$).';
  }

  return { id, heading, steps, figures, auditNote };
}

export function parseLectureBody(
  body: string,
  lecNum: number,
  toc: Array<{ id: string; title: string; code: string }>
): { intro: string; subsections: LectureSubsection[] } {
  const subRegex = /^### (.+)$/gm;
  const subMatches = [...body.matchAll(subRegex)];

  const intro =
    subMatches.length > 0 && subMatches[0].index > 0
      ? body.slice(0, subMatches[0].index).trim()
      : '';

  const subsections: LectureSubsection[] = [];
  // Canonical questions belonging to this lecture (excluding duplicate A3 Q13 alias which is linked from A1 Q8)
  const lectureAssignments = allAssignments.filter(
    (a) => a.lecture === lecNum && a.status !== 'hw' && a.id !== 'assignment-3-q13'
  );
  const lectureHomework = allAssignments.filter(
    (a) => a.lecture === lecNum && a.status === 'hw'
  );

  for (let i = 0; i < subMatches.length; i++) {
    const title = subMatches[i][1].trim();
    const start = subMatches[i].index + subMatches[i][0].length;
    const end = i + 1 < subMatches.length ? subMatches[i + 1].index : body.length;
    const subBody = body.slice(start, end).trim();

    const tocEntry = toc[i];
    const id = tocEntry?.id ?? `lec-${lecNum}-sub-${i + 1}`;
    const codeMatch = title.match(/^(\d+\.\d+(?:\.\d+)?)\s+/);
    const code = tocEntry?.code ?? (codeMatch ? codeMatch[1] : '');

    if (/تنبيهات|خدع الدكتور|تنبيه الدكتور/.test(title)) {
      subsections.push({
        id,
        code,
        title,
        kind: 'instructor-notes',
        body: subBody,
        figures: [],
      });
      continue;
    }

    if (/مسائل المحاضرة|أمثلة المحاضرة/.test(title)) {
      const exRegex = /^#### (.+)$/gm;
      const exMatches = [...subBody.matchAll(exRegex)];
      const introBeforeExamples =
        exMatches.length > 0 && exMatches[0].index > 0
          ? subBody.slice(0, exMatches[0].index).trim()
          : '';
      const examples: SolvedExampleBlock[] = [];
      for (let j = 0; j < exMatches.length; j++) {
        const exTitle = exMatches[j][1].trim();
        // Lecture 7 HW1 & HW2 are rendered via the shared InteractiveQuestion system (no static duplicate!)
        if (lecNum === 7 && /واجب المحاضرة السابعة/.test(exTitle)) {
          continue;
        }
        const exStart = exMatches[j].index + exMatches[j][0].length;
        const exEnd = j + 1 < exMatches.length ? exMatches[j + 1].index : subBody.length;
        const exBody = subBody.slice(exStart, exEnd).trim();
        examples.push(parseExampleBlock(exTitle, exBody, lecNum, j));
      }
      subsections.push({
        id,
        code,
        title,
        kind: 'examples',
        body: subBody,
        figures: [],
        introBeforeExamples,
        examples,
      });

      // Append Lecture 7 interactive homework subsection immediately after examples
      if (lecNum === 7 && lectureHomework.length > 0) {
        subsections.push({
          id: 'lec-7-homework-interactive',
          code: '9.3',
          title: '9.3 واجب المحاضرة السابعة التفاعلي (Lecture 7 Homework — HW1 & HW2)',
          kind: 'assignments',
          body: '',
          figures: [],
          assignments: lectureHomework,
          assignmentIntroNotes: [
            'مسألتا واجب المحاضرة السابعة (قواعد كيرشوف) متاحتان الآن كمسألتين تفاعليتين بحقول عددية متعددة مع نفس تتبع التقدم في بنك الواجبات وصفحة الواجب المخصصة.',
          ],
        });
      }
      continue;
    }

    if (/أسئلة الواجبات/.test(title)) {
      const introNotes = subBody
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.startsWith('>') || l.startsWith('*(ملاحظة:'))
        .map((l) => l.replace(/^>\s?/, ''));
      subsections.push({
        id,
        code,
        title,
        kind: 'assignments',
        body: subBody,
        figures: [],
        assignments: lectureAssignments,
        assignmentIntroNotes: introNotes,
      });
      continue;
    }

    subsections.push({
      id,
      code,
      title,
      kind: 'theory',
      body: subBody,
      figures: code ? getFiguresForHooks(SUBSECTION_HOOKS[code]) : [],
    });
  }

  return { intro, subsections };
}
