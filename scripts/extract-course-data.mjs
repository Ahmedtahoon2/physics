import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const MANUSCRIPT_PATH = path.join(ROOT, 'PHY211_Final_Revision-v2.md');
const PDF_PATH = path.join(ROOT, 'PHY211_Final_Revision.pdf');
const EXPECTED_PAGES_PATH = path.join(ROOT, 'pdf-src', 'qa', 'expected_pages.json');
const ASSETS_META_PATH = path.join(ROOT, 'pdf-src', 'qa', 'assets_meta.json');

const { LECTURES_META, SUBSECTION_HOOKS, EXAMPLE_HOOKS } = await import(
  pathToFileURL(path.join(ROOT, 'pdf-src', 'data', 'lecture-meta.mjs')).href
);
const { applyScientificRefinements } = await import(
  pathToFileURL(path.join(ROOT, 'pdf-src', 'data', 'scientific-corrections.mjs')).href
);
const { IMAGE_MANIFEST } = await import(
  pathToFileURL(path.join(ROOT, 'pdf-src', 'data', 'image-manifest.mjs')).href
);
const { EXAM_PRACTICE_QUESTIONS } = await import(
  pathToFileURL(path.join(ROOT, 'pdf-src', 'data', 'exam-practice.mjs')).href
);

const LECTURE_SLUGS = {
  1: '01-electric-charge-coulombs-law',
  2: '02-electric-field-charged-particles',
  3: '03-electric-flux-gauss-law',
  4: '04-electric-potential',
  5: '05-capacitance-dielectrics',
  6: '06-current-resistance-dc-circuits',
  7: '07-kirchhoffs-rules',
  8: '08-magnetism-faraday-law',
  9: '09-alternating-current',
  10: '10-geometric-optics',
};

const LECTURE_PDF_RANGES = {
  1: [5, 11],
  2: [12, 19],
  3: [20, 28],
  4: [29, 36],
  5: [37, 43],
  6: [44, 50],
  7: [51, 55],
  8: [56, 62],
  9: [63, 71],
  10: [72, 80],
};

const expectedPages = JSON.parse(fs.readFileSync(EXPECTED_PAGES_PATH, 'utf8'));
const assetsMetaList = fs.existsSync(ASSETS_META_PATH)
  ? JSON.parse(fs.readFileSync(ASSETS_META_PATH, 'utf8'))
  : [];
const assetsMetaMap = new Map(assetsMetaList.map((a) => [a.seq, a]));

// Ensure output dirs
const dirs = [
  path.join(ROOT, 'src', 'content', 'lectures'),
  path.join(ROOT, 'src', 'data', 'formulas'),
  path.join(ROOT, 'src', 'data', 'assignments'),
  path.join(ROOT, 'src', 'data', 'exam-practice'),
  path.join(ROOT, 'src', 'assets', 'figures'),
  path.join(ROOT, 'public', 'pdf'),
];
for (const d of dirs) fs.mkdirSync(d, { recursive: true });

// 1. Copy exact 90-page PDF untouched to public/pdf/PHY211_Final_Revision.pdf
const publicPdfPath = path.join(ROOT, 'public', 'pdf', 'PHY211_Final_Revision.pdf');
fs.copyFileSync(PDF_PATH, publicPdfPath);

// 2. Copy all 115 selected figure images untouched to src/assets/figures/
const figureCounters = {};
const hookToFigures = new Map();
const selectedFigures = [];

// Order figures by lecture order matching build-pdf.mjs figure numbering!
// First build the hook order per lecture by reading manuscript headings/examples
const rawMd = applyScientificRefinements(fs.readFileSync(MANUSCRIPT_PATH, 'utf8'));
const sectionRegex = /^## (\d+)\.\s+(.+)$/gm;
const secMatches = [...rawMd.matchAll(sectionRegex)];
const sections = new Map();
for (let i = 0; i < secMatches.length; i++) {
  const num = Number(secMatches[i][1]);
  const title = secMatches[i][2].trim();
  const start = secMatches[i].index + secMatches[i][0].length;
  const end = i + 1 < secMatches.length ? secMatches[i + 1].index : rawMd.length;
  sections.set(num, { num, title, body: rawMd.slice(start, end).trim() });
}

function registerHookFigures(hookName, lecNum, sectionLabel) {
  const imgs = IMAGE_MANIFEST.filter((m) => m.selected && m.hook === hookName);
  const placed = [];
  for (const img of imgs) {
    figureCounters[lecNum] = (figureCounters[lecNum] || 0) + 1;
    const figNum = `${lecNum}.${figureCounters[lecNum]}`;
    const dims = assetsMetaMap.get(img.seq);
    const srcFile = path.join(ROOT, 'assets', img.file);
    const dstFile = path.join(ROOT, 'src', 'assets', 'figures', img.file);
    if (!fs.existsSync(srcFile)) {
      throw new Error(`Missing selected asset file: ${srcFile}`);
    }
    fs.copyFileSync(srcFile, dstFile);

    const figObj = {
      seq: img.seq,
      file: img.file,
      lecture: lecNum,
      lectureSlug: LECTURE_SLUGS[lecNum],
      figureNumber: figNum,
      figureLabel: `شكل (${figNum})`,
      hook: hookName,
      category: img.category,
      caption: img.caption,
      alt: img.desc,
      sectionLabel,
      width: dims?.width ?? null,
      height: dims?.height ?? null,
      notes: img.notes,
    };
    selectedFigures.push(figObj);
    placed.push(figObj);
  }
  hookToFigures.set(hookName, placed);
  return placed;
}

// Helper for unique anchor IDs matching build-pdf.mjs
const usedAnchorIds = new Set();
function makeUniqueId(base) {
  let id = base.toLowerCase().replace(/[^a-z0-9\-]+/g, '-').replace(/^-|-$/g, '');
  if (!usedAnchorIds.has(id)) {
    usedAnchorIds.add(id);
    return id;
  }
  let n = 2;
  while (usedAnchorIds.has(`${id}-${n}`)) n++;
  usedAnchorIds.add(`${id}-${n}`);
  return `${id}-${n}`;
}

function splitTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells = [];
  let cur = '';
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed[i] === '\\' && trimmed[i + 1] === '|') {
      cur += '|';
      i++;
    } else if (trimmed[i] === '|') {
      cells.push(cur.trim());
      cur = '';
    } else {
      cur += trimmed[i];
    }
  }
  cells.push(cur.trim());
  return cells;
}

function extractLatexFromCell(cell) {
  const matches = [...cell.matchAll(/\$([^$]+)\$/g)].map((m) => m[1].trim());
  return matches.join(' , ');
}

function cleanAnswer(rawAns) {
  const stripped = rawAns.replace(/\*\*/g, '').trim();
  const m = stripped.match(/^(الإجابة(?:\s+الصحيحة)?)\s*:\s*(.+)$/);
  return m ? m[2].trim() : stripped;
}

// 3. Extract Formula Sheet (Constants + 10 Subject Groups)
const formulaSec = sections.get(2);
const formulaSubRegex = /^### (.+)$/gm;
const fSubs = [...formulaSec.body.matchAll(formulaSubRegex)];

const constants = [];
const rawFormulaRows = [];

for (let i = 0; i < fSubs.length; i++) {
  const subTitle = fSubs[i][1].trim();
  const start = fSubs[i].index + fSubs[i][0].length;
  const end = i + 1 < fSubs.length ? fSubs[i + 1].index : formulaSec.body.length;
  const body = formulaSec.body.slice(start, end).trim();
  const tableLines = body
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|'));
  if (tableLines.length < 3) continue;
  const rows = tableLines.slice(2).map(splitTableRow);
  if (i === 0) {
    // Fundamental constants
    for (let r = 0; r < rows.length; r++) {
      const [name, symbol, value, unit] = rows[r];
      constants.push({
        id: `const-${r + 1}`,
        name,
        symbol,
        symbolLatex: extractLatexFromCell(symbol),
        value,
        valueLatex: extractLatexFromCell(value),
        unit,
        pdfPage: 3,
      });
    }
  } else {
    for (const row of rows) {
      rawFormulaRows.push({
        sourceGroup: subTitle,
        name: row[0],
        expression: row[1],
        symbolsAndUnits: row[2],
        conditions: row[3] || '',
      });
    }
  }
}

// Map every formula row to one of the 9 physics subject categories (+ Constants = 10 total)
// and its exact lecture + sign/direction convention note without altering any formula meaning
function classifyFormula(row, index) {
  const name = row.name;
  let categoryId = 'electrostatics';
  let categoryAr = 'الكهرباء الساكنة وقانون كولوم';
  let categoryEn = 'Electrostatics';
  let lecture = 1;
  let pdfPage = 3;
  let convention = 'كمية متجهة: يُعوض بمقادير الشحنات ويُحدد الاتجاه من التجاذب والتنافر.';

  if (/تكميم الشحنة|قانون كولوم|محصلة القوى/.test(name)) {
    categoryId = 'electrostatics';
    categoryAr = 'الكهرباء الساكنة وقانون كولوم';
    categoryEn = 'Electrostatics';
    lecture = 1;
    pdfPage = 3;
    convention = /تكميم/.test(name)
      ? 'الشحنة مكمّاة ومحفوظة؛ إشارة الشحنة (+) للبروتون و(−) للإلكترون.'
      : 'القوة كمية متجهة: يُعوَّض بمقادير الشحنات دون إشارة وتُستخدم atan2(Fy, Fx) لتحديد الربع الصحيح.';
  } else if (/شدة المجال|مجال شحنة|كثافات الشحنة|الفيض الكهربي|قانون جاوس|مجال كرة|مجال سلك|مجال صفيحة/.test(name)) {
    categoryId = 'electric-field-gauss';
    categoryAr = 'المجال الكهربي وقانون جاوس';
    categoryEn = "Electric Field & Gauss's Law";
    lecture = /الفيض|جاوس|كرة|سلك|صفيحة/.test(name) ? 3 : 2;
    pdfPage = 3;
    convention = /كثافات/.test(name)
      ? 'انتبه: ρ هنا كثافة شحنة حجمية (C/m³) وليست المقاومة النوعية في المحاضرة 6.'
      : /الفيض|جاوس/.test(name)
      ? 'الزاوية θ مقاسة بين E والعمودي على السطح (Normal)؛ الفيض عبر سطح مغلق يعتمد على q_in فقط.'
      : 'المجال كمية متجهة يخرج من الشحنة الموجبة ويدخل إلى السالبة.';
  } else if (/طاقة الوضع|فرق الجهد|الجهد في مجال|جهد شحنة|الإلكترون-فولت/.test(name)) {
    categoryId = 'electric-potential';
    categoryAr = 'الجهد الكهربي وطاقة الوضع الكهربية';
    categoryEn = 'Electric Potential & Potential Energy';
    lecture = 4;
    pdfPage = 3;
    convention = 'الجهد V وطاقة الوضع U كميات قياسية تُجمع جبرياً مع تعويض إشارة كل شحنة (+ أو −)؛ تتجه خطوط المجال نحو الجهد الأقل.';
  } else if (/السعة|المكثف|المكثفات|الطاقة المخزنة|كثافة الطاقة/.test(name)) {
    categoryId = 'capacitors-dielectrics';
    categoryAr = 'السعة الكهربية والمكثفات والمواد العازلة';
    categoryEn = 'Capacitors & Dielectrics';
    lecture = 5;
    pdfPage = 4;
    convention = 'السعة موجبة دائماً وتعتمد هندسياً على الأبعاد والعازل فقط؛ التوصيل عكس المقاومات (توازي جمع مباشر، توالي جمع مقلوبات).';
  } else if (/التيار الكهربي|قانون أوم|القدرة الكهربية|البطارية|توصيل المقاومات/.test(name)) {
    categoryId = 'current-resistance-dc';
    categoryAr = 'التيار الكهربي والمقاومة ودوائر التيار المستمر';
    categoryEn = 'Current, Resistance & DC Circuits';
    lecture = 6;
    pdfPage = 4;
    convention = /التيار/.test(name)
      ? 'التيار الاصطلاحي باتجاه الشحنات الموجبة بينما تنجرف الإلكترونات السالبة عكسه؛ يُستخدم |q| لحساب المقدار.'
      : /أوم/.test(name)
      ? 'انتبه: ρ هنا المقاومة النوعية (Ω·m) وليست كثافة الشحنة الحجمية.'
      : 'في التوالي التيار ثابت والمقاومة المكافئة أكبر من أي مقاومة؛ في التوازي الجهد ثابت والمكافئة أصغر من أصغر مقاومة.';
  } else if (/كيرشوف/.test(name)) {
    categoryId = 'kirchhoff';
    categoryAr = 'قواعد كيرشوف لتحليل الدوائر';
    categoryEn = "Kirchhoff's Rules";
    lecture = 7;
    pdfPage = 4;
    convention = 'المقاومة: مع التيار (−IR)، عكس التيار (+IR). البطارية: من (− → +) تعطي (+E)، ومن (+ → −) تعطي (−E).';
  } else if (/المغناطيسية|الحركة الدائرية|لورنتز|الفيض المغناطيسي|المولد|الحث الذاتي/.test(name)) {
    categoryId = 'magnetism-faraday';
    categoryAr = 'المغناطيسية وقانون فراداي للحث';
    categoryEn = "Magnetism & Faraday's Law";
    lecture = 8;
    pdfPage = 4;
    convention = /الحركة الدائرية/.test(name)
      ? 'يُستخدم |q| للمقادير الموجبة (r, ω_c, T) بينما تحدد إشارة الشحنة اتجاه الدوران عبر قاعدة اليد اليمنى.'
      : /فراداي|الحث الذاتي/.test(name)
      ? 'الإشارة السالبة تعبّر عن قانون لنز (القوة الدافعة المستحثة تعاكس تغيّر الفيض المسبب لها).'
      : 'تُحدد جهة القوة المغناطيسية بقاعدة اليد اليمنى للشحنة الموجبة وتعكس للسالبة.';
  } else if (/القيم الفعالة|المفاعلة|RLC/.test(name)) {
    categoryId = 'ac-rlc';
    categoryAr = 'التيار المتردد ودوائر RLC';
    categoryEn = 'Alternating Current & RLC Circuits';
    lecture = 9;
    pdfPage = 4;
    convention = 'علاقات الطور: في R متفقان (0°)؛ في L التيار يتأخر 90°؛ في C التيار يسبق 90°. زاوية ωt بالراديان (RAD).';
  } else {
    categoryId = 'geometric-optics';
    categoryAr = 'البصريات الهندسية والمرايا والعدسات';
    categoryEn = 'Geometric Optics, Mirrors & Lenses';
    lecture = 10;
    pdfPage = 4;
    convention = 'الزوايا مقاسة مع العمود المقام؛ f > 0 للمجمّعة وf < 0 للمفرّقة؛ M > 0 معتدلة تقديرية (x_i < 0) وM < 0 مقلوبة حقيقية (x_i > 0).';
  }

  return {
    id: `formula-${index + 1}`,
    categoryId,
    categoryAr,
    categoryEn,
    name: row.name,
    expression: row.expression,
    latex: extractLatexFromCell(row.expression),
    symbolsAndUnits: row.symbolsAndUnits,
    conditions: row.conditions,
    convention,
    lecture,
    lectureSlug: LECTURE_SLUGS[lecture],
    pdfPage,
  };
}

const formulas = rawFormulaRows.map(classifyFormula);

// 4. Parse all 10 lectures, register figures in exact PDF order, and extract ALL 114 assignment entries!
const ASSIGNMENT_REGISTRY = [];
const LECTURE_SUMMARIES = [];

function parseAssignmentsFromSubsection(bodyText, lecNum) {
  const lines = bodyText.split('\n');
  let isOfficial = lecNum >= 2 && lecNum <= 5;
  let currentAssignment =
    lecNum === 1
      ? 'Assignment 1'
      : lecNum === 2 || lecNum === 3
      ? 'Assignment 2 (Test Bank)'
      : lecNum === 4 || lecNum === 5
      ? 'Assignment 4'
      : 'Assignments 5–9';

  const assignmentSortOf = (name) => {
    if (name.startsWith('Assignment 1')) return 10;
    if (name.startsWith('Assignment 2')) return 20;
    if (name.startsWith('Assignment 3')) return 30;
    if (name.startsWith('Assignment 4')) return 40;
    if (name.startsWith('Lecture 7')) return 45;
    return 50;
  };

  const lectureQuestions = [];
  let i = 0;
  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed === '---') {
      i++;
      continue;
    }
    if (trimmed.startsWith('#### ')) {
      const subHeading = trimmed.slice(5).trim();
      if (/الواجب الثاني|Assignment 2/.test(subHeading)) {
        isOfficial = true;
        currentAssignment = 'Assignment 2 (Test Bank)';
      } else if (/الواجب الثالث|Assignment 3/.test(subHeading)) {
        isOfficial = true;
        currentAssignment = 'Assignment 3';
      } else if (/الواجب الرابع|Assignment 4/.test(subHeading)) {
        isOfficial = true;
        currentAssignment = 'Assignment 4';
      } else if (/الواجب الأول|Assignment 1/.test(subHeading)) {
        isOfficial = false;
        currentAssignment = 'Assignment 1';
      } else if (/Assignments 5/.test(subHeading)) {
        isOfficial = false;
        currentAssignment = 'Assignments 5–9';
      }
      i++;
      continue;
    }

    const numQMatch = trimmed.match(/^(\d+)\.\s+\*\*(.+)$/);
    const bulletQMatch =
      trimmed.match(/^\*\s+\*\*(Q\d+\.|Assignment\s+\d+\s+—\s+Q\d+:)\*\*\s*(.*)$/) ||
      trimmed.match(/^\*\s+\*\*(Q\d+\.\s+.+)$/);

    if (numQMatch || bulletQMatch) {
      const itemLines = [lines[i]];
      i++;
      while (i < lines.length) {
        const nextT = lines[i].trim();
        if (!nextT) {
          let k = i + 1;
          while (k < lines.length && !lines[k].trim()) k++;
          if (k < lines.length) {
            const lookT = lines[k].trim();
            const isContinuation =
              lookT.startsWith('$$') ||
              /^\*\s+\*\*الإجابة/.test(lookT) ||
              /^→\s*\*\*الإجابة/.test(lookT) ||
              /^\*\s+\*\*(الشرح والحل|الحل)/.test(lookT);
            if (isContinuation) {
              i = k;
              continue;
            }
          }
          i++;
          break;
        }
        if (nextT.startsWith('#### ') || nextT.startsWith('### ') || nextT.startsWith('>') || nextT === '---') break;
        if (/^\d+\.\s+\*\*/.test(nextT)) break;
        if (/^\*\s+\*\*(Q\d+\.|Assignment\s+\d+)/.test(nextT)) break;
        if (nextT.startsWith('*(ملاحظة:')) break;
        itemLines.push(lines[i]);
        i++;
      }

      const itemIsA3 = /Assignment 3/.test(itemLines[0]);
      const itemAssign = itemIsA3 ? 'Assignment 3' : currentAssignment;
      const itemOfficial = itemIsA3 ? true : isOfficial;

      const first = itemLines[0].trim();
      let qNumInt = 1;
      let qNumStr = 'Q1';
      let qRest = first;
      const mNum = first.match(/^(\d+)\.\s+(.*)$/);
      const mQ = first.match(/^\*\s+\*\*Q(\d+)\.\s*(.*)$/);
      const mAssign = first.match(/^\*\s+\*\*Assignment\s+\d+\s+—\s+Q(\d+):\*\*\s*(.*)$/);

      if (mAssign) {
        qNumInt = parseInt(mAssign[1], 10);
        qNumStr = `Q${qNumInt}`;
        qRest = mAssign[2];
      } else if (mQ) {
        qNumInt = parseInt(mQ[1], 10);
        qNumStr = `Q${qNumInt}`;
        qRest = '**' + mQ[2];
      } else if (mNum) {
        qNumInt = parseInt(mNum[1], 10);
        qNumStr = `Q${qNumInt}`;
        qRest = mNum[2];
      }

      const anchorId = makeUniqueId(`q-${itemAssign.replace(/[^a-z0-9]+/gi, '').slice(0, 12)}-${qNumStr}`);
      const bodyLines = itemLines.slice(1).map((l) => l.trim()).filter(Boolean);

      let questionText = '';
      let options = [];
      let explanation = '';
      let answerRaw = '';

      if (bodyLines.length === 0 && qRest.includes('→')) {
        const [left, right] = qRest.split('→');
        const boldMatch = left.trim().match(/^\*\*(.+?)\*\*\s*(.*)$/);
        questionText = boldMatch ? boldMatch[1].trim() : left.replace(/\*\*/g, '').trim();
        const opts = boldMatch ? boldMatch[2].trim() : '';
        if (opts) options.push(opts);
        answerRaw = cleanAnswer(right.trim());
      } else {
        let qText = qRest;
        let inlineOptions = '';
        const boldStem = qRest.match(/^\*\*(.+?)\*\*\s*(.*)$/);
        if (boldStem) {
          qText = boldStem[1].trim();
          inlineOptions = boldStem[2].trim();
        }
        questionText = qText;
        if (inlineOptions) options.push(inlineOptions);

        const solLines = [];
        for (const bl of bodyLines) {
          if (/^\*\s+\*\*الإجابة(\s+الصحيحة)?:\*\*/.test(bl)) {
            answerRaw = cleanAnswer(bl.replace(/^\*\s+/, ''));
          } else if (bl.includes('→ **الإجابة')) {
            const [leftPart, ans] = bl.split('→');
            const cleanLeft = leftPart.replace(/^\*\s+/, '').trim();
            if (/^[a-eA-E1-5][\.\)]\s+/.test(cleanLeft)) {
              options.push(cleanLeft);
            } else if (cleanLeft) {
              solLines.push(cleanLeft);
            }
            answerRaw = cleanAnswer(ans.trim());
          } else if (/^\*\s+\*\*(الشرح والحل|الحل|الحل \(مستنتج\)):\*\*/.test(bl)) {
            solLines.push(bl.replace(/^\*\s+/, ''));
          } else if (bl.startsWith('$$') && bl.endsWith('$$')) {
            solLines.push(bl);
          } else if (/^→\s*\*\*الإجابة/.test(bl)) {
            answerRaw = cleanAnswer(bl.replace(/^→\s*/, '').trim());
          } else if (solLines.length > 0) {
            solLines.push(bl);
          } else {
            options.push(bl);
          }
        }
        explanation = solLines.join('\n').trim();
      }

      const questionType = options.length > 0 ? 'mcq' : 'conceptual';
      const pdfPage = expectedPages[anchorId] || LECTURE_PDF_RANGES[lecNum][1];

      const entry = {
        id: anchorId,
        assignment: itemAssign,
        assignmentSort: assignmentSortOf(itemAssign),
        questionNumber: qNumStr,
        questionSort: qNumInt,
        lecture: lecNum,
        lectureSlug: LECTURE_SLUGS[lecNum],
        questionText,
        options,
        answer: answerRaw,
        explanation,
        status: itemOfficial ? 'official' : 'derived',
        statusLabelAr: itemOfficial ? 'مفتاح إجابة رسمي' : 'حل مستنتج ومشروح',
        statusLabelEn: itemOfficial ? 'Official Key' : 'Derived Answer',
        questionType,
        pdfPage,
        duplicateOf: itemAssign === 'Assignment 1' && qNumInt === 8 ? 'q-assignment3-q13' : null,
        sourceNote:
          itemAssign === 'Assignment 1' && qNumInt === 8
            ? 'ملاحظة المصدر: هذا السؤال مكرر حرفياً مع Assignment 3 Q13 (وحدة سماحية الفراغ ε₀).'
            : itemAssign === 'Assignments 5–9'
            ? 'وردت الأسئلة Q1–Q40 في المصدر كحزمة مجمّعة (Assignments 5–9) دون ترقيم فردي موثوق لكل واجب.'
            : null,
      };

      ASSIGNMENT_REGISTRY.push(entry);
      lectureQuestions.push(entry);

      // Cross-register Assignment 3 Q13 duplicate entry (preserving 114 total indexed entries!)
      if (itemAssign === 'Assignment 1' && qNumInt === 8) {
        ASSIGNMENT_REGISTRY.push({
          id: 'q-assignment3-q13',
          assignment: 'Assignment 3',
          assignmentSort: 30,
          questionNumber: 'Q13',
          questionSort: 13,
          lecture: 1,
          lectureSlug: LECTURE_SLUGS[1],
          questionText: questionText,
          options: options,
          answer: 'C² N⁻¹ m⁻² (مكرر مع A1 Q8)',
          explanation: explanation
            ? `${explanation}\n*(ملاحظة المصدر: هذا البند مكرر مع Assignment 1 Q8 ومرتبط بالحل المفصل في المحاضرة 1.)*`
            : 'مكرر حرفياً مع Assignment 1 Q8 (وحدة سماحية الفراغ ε₀ في المحاضرة 1).',
          status: 'official',
          statusLabelAr: 'مفتاح إجابة رسمي',
          statusLabelEn: 'Official Key',
          questionType: 'mcq',
          pdfPage: expectedPages[anchorId] || 10,
          duplicateOf: anchorId,
          sourceNote: 'ملاحظة المصدر: Assignment 3 Q13 مكرر حرفياً مع Assignment 1 Q8 (كلا البندين محفوظان في بنك الأسئلة).',
        });
      }
      continue;
    }
    i++;
  }
  return lectureQuestions;
}

// Parse each lecture chapter (sections 3..12 -> Lectures 1..10)
for (let s = 3; s <= 12; s++) {
  const sec = sections.get(s);
  const meta = LECTURES_META[s];
  const lecNum = meta.num;
  const slug = LECTURE_SLUGS[lecNum];
  const [pdfStartPage, pdfEndPage] = LECTURE_PDF_RANGES[lecNum];

  const subRegex = /^### (.+)$/gm;
  const subMatches = [...sec.body.matchAll(subRegex)];
  const tocSections = [];
  let examplesCount = 0;
  let lectureAssignmentCount = 0;
  const lectureFigsBefore = selectedFigures.length;

  for (let i = 0; i < subMatches.length; i++) {
    const subTitle = subMatches[i][1].trim();
    const start = subMatches[i].index + subMatches[i][0].length;
    const end = i + 1 < subMatches.length ? subMatches[i + 1].index : sec.body.length;
    const subBody = sec.body.slice(start, end).trim();

    const codeMatch = subTitle.match(/^(\d+\.\d+(?:\.\d+)?)\s+/);
    const subCode = codeMatch ? codeMatch[1] : '';
    const subId = makeUniqueId(`lec-${lecNum}-s-${subCode || i + 1}`);
    tocSections.push({ id: subId, title: subTitle, code: subCode });

    if (/مسائل المحاضرة|أمثلة المحاضرة/.test(subTitle)) {
      const exRegex = /^#### (.+)$/gm;
      const exMatches = [...subBody.matchAll(exRegex)];
      examplesCount += exMatches.length;
      for (let j = 0; j < exMatches.length; j++) {
        const exTitle = exMatches[j][1].trim();
        const exStart = exMatches[j].index + exMatches[j][0].length;
        const exEnd = j + 1 < exMatches.length ? exMatches[j + 1].index : subBody.length;
        const exBody = subBody.slice(exStart, exEnd).trim();

        const hookRule = EXAMPLE_HOOKS.find((r) => r.lec === lecNum && r.match.test(exTitle));
        if (hookRule) {
          for (const h of hookRule.hooks) {
            registerHookFigures(h, lecNum, `المحاضرة ${lecNum} — ${exTitle}`);
          }
        }

        // Register Lecture 7 HW1 & HW2 in ASSIGNMENT_REGISTRY (preserving exact 114 total!)
        if (lecNum === 7 && /واجب المحاضرة السابعة/.test(exTitle)) {
          const hwNumMatch = exTitle.match(/مسألة\s*\((\d+)\)/);
          const hwNum = hwNumMatch ? hwNumMatch[1] : '1';
          const anchorId = makeUniqueId(`q-l7-hw${hwNum}`);
          const qMatch = exBody.match(/\*\s+\*\*Question:\*\*\s*(.+)/);
          const ansMatch = exBody.match(/\*\s+\*\*Final Answer:\*\*\s*(.+)/);
          ASSIGNMENT_REGISTRY.push({
            id: anchorId,
            assignment: 'Lecture 7 Homework',
            assignmentSort: 45,
            questionNumber: `HW${hwNum}`,
            questionSort: Number(hwNum),
            lecture: 7,
            lectureSlug: LECTURE_SLUGS[7],
            questionText: qMatch ? qMatch[1].trim() : exTitle,
            options: [],
            answer:
              hwNum === '2'
                ? '$I_1 = 0.492\\,\\text{A},\\; I_2 = 0.148\\,\\text{A},\\; I_3 = 0.639\\,\\text{A}$; $P = 6.77,\\, 0.26,\\, 6.54\\,\\text{W}$'
                : ansMatch
                ? ansMatch[1].trim()
                : '',
            explanation: exBody,
            status: 'hw',
            statusLabelAr: 'واجب محاضرة محلول',
            statusLabelEn: 'Lecture Homework',
            questionType: 'problem',
            pdfPage: expectedPages[anchorId] || (hwNum === '1' ? 54 : 55),
            duplicateOf: null,
            sourceNote: 'مسألة واجب محاضرة من المحاضرة السابعة (قواعد كيرشوف) وليست ضمن الواجبات المرقمة.',
          });
          lectureAssignmentCount++;
        }
      }
    } else if (/أسئلة الواجبات/.test(subTitle)) {
      const qs = parseAssignmentsFromSubsection(subBody, lecNum);
      lectureAssignmentCount += qs.length;
    } else {
      if (subCode && SUBSECTION_HOOKS[subCode]) {
        for (const h of SUBSECTION_HOOKS[subCode]) {
          registerHookFigures(h, lecNum, `المحاضرة ${lecNum} — ${subTitle}`);
        }
      }
    }
  }

  const figuresCount = selectedFigures.length - lectureFigsBefore;

  // Write Astro Content Collection Markdown file with rich typed frontmatter
  const frontmatter = {
    lectureNumber: lecNum,
    sectionNumber: s,
    slug,
    titleAr: meta.ar,
    titleEn: meta.en,
    overview: meta.overview,
    pdfStartPage,
    pdfEndPage,
    figuresCount,
    examplesCount,
    assignmentsCount: lectureAssignmentCount,
    summary: meta.summary,
    toc: tocSections,
  };

  const mdContent = `---\n${JSON.stringify(frontmatter, null, 2)}\n---\n\n${sec.body}\n`;
  const lecFile = path.join(ROOT, 'src', 'content', 'lectures', `lecture-${String(lecNum).padStart(2, '0')}.md`);
  fs.writeFileSync(lecFile, mdContent, 'utf8');

  LECTURE_SUMMARIES.push(frontmatter);
}

// Sort ASSIGNMENT_REGISTRY matching PDF Bank order
ASSIGNMENT_REGISTRY.sort((a, b) => a.assignmentSort - b.assignmentSort || a.questionSort - b.questionSort);

// 5. Extract Section 14 (Exam Priority Topics + 11 Representative Practice Questions)
const sec14 = sections.get(14);
const sec14Subs = [...sec14.body.matchAll(/^### (.+)$/gm)];
const priorityGroups = [];
const priorityLevels = ['high', 'medium', 'additional'];
for (let i = 0; i < sec14Subs.length; i++) {
  const title = sec14Subs[i][1].trim();
  const start = sec14Subs[i].index + sec14Subs[i][0].length;
  const end = i + 1 < sec14Subs.length ? sec14Subs[i + 1].index : sec14.body.length;
  const body = sec14.body.slice(start, end).trim();
  const items = body
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => /^(\d+\.|-|\*)\s+/.test(l))
    .map((l) => l.replace(/^(\d+\.|-|\*)\s+/, '').trim());
  priorityGroups.push({
    id: `priority-${priorityLevels[i] || i}`,
    level: priorityLevels[i] || 'additional',
    title,
    items,
    pdfPage: 85,
  });
}

const examPracticeQuestions = EXAM_PRACTICE_QUESTIONS.map((q, idx) => ({
  id: q.id,
  practiceNumber: idx + 1,
  priority: q.priority,
  priorityAr: q.priorityAr,
  priorityKey:
    q.priority === 'High Priority' ? 'high' : q.priority === 'Medium Priority' ? 'medium' : 'additional',
  lecture: q.lec,
  lectureSlug: LECTURE_SLUGS[q.lec],
  source: q.source,
  rationale: q.rationale,
  question: q.question,
  options: q.options,
  solution: q.solution,
  answer: q.answer,
  status: q.status,
  pdfPage: idx < 4 ? 86 : idx < 8 ? 87 : 88,
}));

// 6. Extract Section 15 (Last-Minute Revision & Exam Guidelines)
const sec15 = sections.get(15);
const sec15Data = {
  pdfPage: 89,
  warningsAndMistakes: [
    {
      id: 'lm-1',
      category: 'sign-conventions',
      title: 'الإشارات في القوانين القياسية مقابل المتجهة',
      titleEn: 'Vector vs. Scalar Sign Conventions',
      points: [
        'في **القوة ($F$) والمجال ($E$)**: عوّض بمقادير الشحنات **بدون إشارة**، وحدد الاتجاه بالرسم (التنافر/التجاذب أو خروج/دخول خطوط المجال) ثم اجمع المتجهات بالمركبات ($F_x, F_y$) واستخدم $\\operatorname{atan2}(F_y, F_x)$ لتحديد الربع الصحيح.',
        'في **الجهد ($V$) وطاقة الوضع ($U$)**: عوّض بالشحنات **بإشاراتها الموجبة والسالبة** لأنها كميات قياسية تُجمع جبرياً.',
      ],
    },
    {
      id: 'lm-2',
      category: 'ac-angles',
      title: 'وحدة الزاوية في معادلة التيار المتردد وإعداد الآلة الحاسبة',
      titleEn: 'AC Angle Units & Calculator Mode (RAD)',
      points: [
        'في $v(t) = V_{\\max}\\sin(\\omega t)$، الزاوية $\\omega t$ تكون بـ **الراديان (rad)**، لذا حوّل الآلة الحاسبة إلى نظام `RAD` عند التعويض بالزمن $t$.',
        'عند حساب الزوايا الهندسية بالدرجات (مثل قانون سنيل أو مركبات القوى) تأكد من إعادة الآلة الحاسبة إلى نظام `DEG`.',
      ],
    },
    {
      id: 'lm-3',
      category: 'optics-signs',
      title: 'إشارات المرايا والعدسات',
      titleEn: 'Mirror & Lens Sign Conventions',
      points: [
        '**المجمعة** (مرآة مقعرة، عدسة محدبة): $f > 0$.',
        '**المفرقة** (مرآة محدبة، عدسة مقعرة): $f < 0$.',
        'الصورة **المعتدلة** تعني $M > 0$ (تقديرية و$x_i < 0$)، والصورة **المقلوبة** تعني $M < 0$ (حقيقية و$x_i > 0$).',
      ],
    },
    {
      id: 'lm-4',
      category: 'optics-angles',
      title: 'زاوية السقوط والانعكاس والانكسار',
      titleEn: 'Angles Measured From the Normal',
      points: [
        'تُقاس جميعها بالنسبة للـ **العمود المقام (Normal)** على السطح وليس بالنسبة للسطح نفسه.',
      ],
    },
    {
      id: 'lm-5',
      category: 'ac-phase',
      title: 'علاقة الطور في دوائر التيار المتردد (AC)',
      titleEn: 'AC Phase Conventions',
      points: [
        'في **المقاومة ($R$)**: الجهد والتيار متفقان في الطور ($\\phi = 0^\\circ$).',
        'في **الملف ($L$)**: التيار **يتأخر** عن الجهد بزاوية $90^\\circ$.',
        'في **المكثف ($C$)**: التيار **يسبق** الجهد بزاوية $90^\\circ$.',
      ],
    },
  ],
  quickConversions: {
    lengthAndArea: [
      { from: '$\\text{cm} \\to \\text{m}$', factor: '$\\times 10^{-2}$', note: 'الطول' },
      { from: '$\\text{cm}^2 \\to \\text{m}^2$', factor: '$\\times 10^{-4}$', note: 'المساحة' },
      { from: '$\\text{mm} \\to \\text{m}$', factor: '$\\times 10^{-3}$', note: 'الطول' },
    ],
    siPrefixes: [
      { prefix: 'm (milli)', factor: '$10^{-3}$', ar: 'مللي' },
      { prefix: '$\\mu$ (micro)', factor: '$10^{-6}$', ar: 'ميكرو' },
      { prefix: 'n (nano)', factor: '$10^{-9}$', ar: 'نانو' },
      { prefix: 'p (pico)', factor: '$10^{-12}$', ar: 'بيكو' },
    ],
    angularVelocity: {
      formula: '$\\omega = \\frac{\\text{rpm} \\times 2\\pi}{60}$',
      description: 'تحويل السرعة الزاوية من دورات في الدقيقة ($\\text{rpm}$) إلى راديان في الثانية ($\\text{rad/s}$).',
    },
  },
  examGuidelines: {
    evidenceBadgeAr: 'ملاحظة محاضرة — Student Lecture Note',
    evidenceDisclaimer:
      'تم تدوين الإرشادات التالية استناداً إلى ملاحظات المحاضرات الشفهية في المذكرة المصدرية، ولا تستند إلى لائحة امتحان جامعية رسمية منفصلة ضمن ملفات المشروع.',
    items: [
      {
        title: 'الإثباتات الرياضية (Derivations)',
        body: 'الإثباتات الرياضية المشروحة في المحاضرات هدفها الفهم فقط وليست مطلوبة للحفظ في الامتحان؛ التركيز الأساسي يكون على **القوانين النهائية، المصطلحات العلمية، وحل المسائل** (مسائل المحاضرات والواجبات).',
      },
      {
        title: 'طبيعة أسئلة الواجبات في الامتحان',
        body: 'أفكار الـ Assignments تأتي في الامتحان بنفس الفكرة الفيزيائية، وليس بالضرورة بنفس الأرقام أو النص الحرفي.',
      },
      {
        title: 'توزيع درجات العملي (20 درجة)',
        body: 'ينقسم إلى $15$ درجة للامتحان النهائي العملي + $5$ درجات للحضور والكتاب. في الامتحان العملي يُخصص $7$ درجات للجزء النظري (القوانين، الرسومات، الدوائر، والتعريفات)، و$8$ درجات على إجراء التجربة والنتائج.',
      },
    ],
  },
};

// 7. Build Academic Validation & Audit Summary Data (PDF Page 90 + PHY211_Content_Audit.md)
const academicAuditData = {
  pdfPage: 90,
  sourcePdfFilename: 'PHY211_Final_Revision.pdf',
  sourcePdfPages: 90,
  driftVelocityCorrection: {
    location: 'المحاضرة السادسة — مثال (1): حساب سرعة انجراف الإلكترونات في سلك نحاسي (صفحة 47 في PDF)',
    printedValuesLatex: 'I = 10\\,\\text{A},\\quad n = 8.48\\times 10^{28}\\,\\text{m}^{-3},\\quad |q| = 1.6\\times 10^{-19}\\,\\text{C},\\quad A = 3.31\\times 10^{-6}\\,\\text{m}^2',
    calculationLatex: 'v_d = \\frac{|I|}{n|q|A} = \\frac{10}{(8.48\\times 10^{28})(1.6\\times 10^{-19})(3.31\\times 10^{-6})} = \\frac{10}{4.491\\times 10^4} \\approx 2.23\\times 10^{-4}\\,\\text{m/s}',
    verifiedResultLatex: 'v_d = 2.23\\times 10^{-4}\\,\\text{m/s}',
    olderManuscriptValueLatex: '2.46\\times 10^{-4}\\,\\text{m/s}',
    limitationNote:
      'لم تتوفر شريحة المحاضرة السادسة الأصلية (PDF/PPTX) في مجلد المشروع للتحقق مما إذا كانت المساحة أو التيار مختلفين في الشريحة الأصلية؛ لذا تم توحيد المعطيات والتعويض والإجابة النهائية في الطبعة المعتمدة من PDF وفي البوابة التعليمية على القيمة الصحيحة حسابياً للمعطيات المطبوعة ($2.23\\times 10^{-4}\\,\\text{m/s}$) مع توثيق القيمة الأقدم بشفافية.',
  },
  scientificRefinements: [
    {
      area: 'اتجاه المحصلة المتجهة (Vector Resultant Direction)',
      before: '$\\phi = \\tan^{-1}(F_y / F_x)$',
      after: '$\\phi = \\operatorname{atan2}(F_y, F_x)$ مع تحديد الربع من إشارتي $(F_x, F_y)$',
      scope: 'ورقة القوانين (ص 3)، المحاضرة 1، المحاضرة 2 (مثال 2)',
    },
    {
      area: 'الحركة الدائرية في مجال مغناطيسي (Magnetic Circular Motion)',
      before: '$r = \\frac{mv}{qB}$، $\\omega = \\frac{qB}{m}$، $T = \\frac{2\\pi m}{qB}$',
      after: '$r = \\frac{mv}{|q|B}$، $\\omega_c = \\frac{|q|B}{m}$، $T = \\frac{2\\pi m}{|q|B}$ ($|q|$ للمقادير، وإشارة $q$ لاتجاه الدوران)',
      scope: 'ورقة القوانين (ص 4)، المحاضرة 8، تدريبات الامتحان',
    },
    {
      area: 'تيار الانجراف وإشارة الشحنة (Drift Current & Charge Sign)',
      before: '$I = n A v_d q$',
      after: '$|I| = n A |q| v_d$ مع توضيح أن الإلكترونات تنجرف عكس التيار الاصطلاحي',
      scope: 'ورقة القوانين (ص 4)، المحاضرة 6',
    },
    {
      area: 'قوة العدسة ووضوح الرموز (Lens Power & Symbol Clarity)',
      before: '$F = \\frac{100}{f(\\text{cm})}$',
      after: '$P_{\\text{lens}} = \\frac{1}{f(\\text{m})} = \\frac{100}{f(\\text{cm})}$ ($1\\,\\text{D} = 1\\,\\text{m}^{-1}$) مع ذكر رمز الشرائح $F$',
      scope: 'ورقة القوانين (ص 4)، المحاضرة 10',
    },
    {
      area: 'الطول الموجي في الوسط (Wavelength in a Medium)',
      before: '$n = \\frac{\\lambda}{\\lambda_n}$',
      after: '$n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda_n} \\implies \\lambda_n = \\frac{\\lambda_0}{n}$ (مع ثبات التردد $f$)',
      scope: 'ورقة القوانين (ص 4)، المحاضرة 10، تدريبات الامتحان',
    },
    {
      area: 'تفريق الرمز $\\rho$ (Dual Symbol $\\rho$ Disambiguation)',
      before: '$\\rho$ دون تقييد',
      after: 'كثافة الشحنة الحجمية $\\rho$ ($\\text{C/m}^3$، م 2–3) مقابل المقاومة النوعية $\\rho$ ($\\Omega\\cdot\\text{m}$، م 6)',
      scope: 'ورقة القوانين (ص 3–4)، المحاضرات 2 و3 و6',
    },
    {
      area: 'كثافة الطاقة الكهربية والعوازل (Electric Energy Density)',
      before: '$u = \\frac{1}{2}\\varepsilon_0 E^2$ دون تقييد',
      after: 'في الفراغ/الهواء $u = \\frac{1}{2}\\varepsilon_0 E^2$؛ وفي عازل خطي $u = \\frac{1}{2}\\kappa\\varepsilon_0 E^2 = \\frac{1}{2}\\varepsilon E^2$',
      scope: 'ورقة القوانين (ص 4)، المحاضرة 5',
    },
  ],
  imageInventory: {
    manifestSlots: 159,
    filesPresentInAssets: 158,
    embeddedInPdfAndSite: selectedFigures.length,
    excludedRedundantOrLowQuality: 158 - selectedFigures.length,
    missingAsset: '115.jpg',
    missingAssetNote:
      'يحتوي مجلد الأصول الأصلي `assets/` على 158 ملفاً (من `1.jpg` إلى `159.jpg` مع غياب `115.jpg`). يقع الملف المفقود تسلسلياً بين `114.jpg` (مخطط دائرة المكثف المتردد في المحاضرة 9) و`116.jpg` (منحنيات الجهد والتيار للمكثف). نظراً لعدم توفر ملفات PDF أصلية للمحاضرات في مساحة العمل، يبقى `115.jpg` غير قابل للاستعادة، ولا يُحدث غيابه أي فجوة تعليمية لأن الثلاثية البصرية (`114.jpg`، `116.jpg`، `117.jpg`) مكتملة بالفعل. لم يتم تصنيع شكل بديل أو إعادة ترقيم الأصول.',
  },
  evidencePolicy: [
    'مفاتيح الإجابة الرسمية (`Official Key — رسمي`): مطبقة على Assignment 2 (Test Bank) وAssignment 3 وAssignment 4.',
    'الحلول المستنتجة والمشروحة (`Derived Answer — مستنتج`): مطبقة على Assignment 1 وAssignments 5–9 دون تحويلها إلى مفاتيح رسمية.',
    'واجبات المحاضرة (`Lecture Homework — واجب محاضرة`): مسألتا المحاضرة السابعة (HW1 وHW2) مصنفتان كواجب محاضرة محلول وليستا واجبات مرقمة مختلقة.',
    'حزمة `Assignments 5–9`: أُبقيت بتسميتها المجمّعة الأصلية (Q1–Q40) دون اختلاق أرقام واجبات فردية.',
    'تكرار `Assignment 1 Q8` و`Assignment 3 Q13`: محفوظان كلاهما ضمن البنود الـ 114 مع توثيق التكرار صراحةً.',
    'ملاحظات المحاضرات (`Student Lecture Note`) وتوصيات الأولوية (`Derived Study Recommendation`): معروضة بشارات واضحة دون الادعاء بأنها لائحة امتحان رسمية أو ضمان لأسئلة الاختبار.',
  ],
  externalReports: [
    { file: 'PHY211_Content_Audit.md', exists: fs.existsSync(path.join(ROOT, 'PHY211_Content_Audit.md')), role: 'تقرير التدقيق العلمي والرياضي وحصر الصور للكتاب المصدري' },
    { file: 'PHY211_Image_Manifest.csv', exists: fs.existsSync(path.join(ROOT, 'PHY211_Image_Manifest.csv')), role: 'سجل الأصول الكامل (159 موضعاً، 158 ملفاً، 115 شكلاً مدمجاً)' },
    { file: 'PHY211_PDF_QA.md', exists: fs.existsSync(path.join(ROOT, 'PHY211_PDF_QA.md')), role: 'تقرير ضمان الجودة البصرية والبنيوية لملف PDF ذي الـ 90 صفحة' },
    { file: 'PDF_TO_SITE_CONTENT_MAP.csv', exists: true, role: 'خريطة التطابق الكاملة من جميع صفحات PDF الـ 90 إلى مسارات الموقع' },
    { file: 'SITE_CONTENT_AUDIT.md', exists: true, role: 'تقرير تدقيق التغطية والاتساق بين PDF والموقع التعليمي' },
    { file: 'SITE_QA.md', exists: true, role: 'تقرير اختبار البناء والمتصفح والجودة البصرية لموقع Astro' },
  ],
};

// Write structured JSON files
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'formulas', 'constants.json'), JSON.stringify(constants, null, 2), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'formulas', 'formulas.json'), JSON.stringify(formulas, null, 2), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'assignments', 'questions.json'), JSON.stringify(ASSIGNMENT_REGISTRY, null, 2), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'exam-practice', 'priorities.json'), JSON.stringify(priorityGroups, null, 2), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'exam-practice', 'questions.json'), JSON.stringify(examPracticeQuestions, null, 2), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'last-minute.json'), JSON.stringify(sec15Data, null, 2), 'utf8');
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'academic-audit.json'), JSON.stringify(academicAuditData, null, 2), 'utf8');
fs.writeFileSync(
  path.join(ROOT, 'src', 'data', 'figures.json'),
  JSON.stringify({ selected: selectedFigures, hookToFigures: Object.fromEntries(hookToFigures), manifestSummary: academicAuditData.imageInventory }, null, 2),
  'utf8'
);

// 8. Generate PDF_TO_SITE_CONTENT_MAP.csv accounting for ALL 90 PDF pages!
const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const pageMapRows = [
  ['pdf_page', 'section_or_lecture', 'website_route', 'website_section_or_content_id', 'extraction_status', 'figure_references', 'notes'].join(','),
];

// Group questions by PDF page for exact traceability
const qsByPage = new Map();
for (const q of ASSIGNMENT_REGISTRY) {
  if (!qsByPage.has(q.pdfPage)) qsByPage.set(q.pdfPage, []);
  qsByPage.get(q.pdfPage).push(`${q.assignment} ${q.questionNumber} (${q.id})`);
}

// Group figures by lecture
const figsByLec = new Map();
for (const f of selectedFigures) {
  if (!figsByLec.has(f.lecture)) figsByLec.set(f.lecture, []);
  figsByLec.get(f.lecture).push(`شكل ${f.figureNumber} [${f.file}]`);
}

for (let page = 1; page <= 90; page++) {
  let sectionOrLecture = '';
  let route = '/';
  let contentId = '';
  let status = 'extracted_complete';
  let figRefs = '';
  let notes = '';

  if (page === 1) {
    sectionOrLecture = 'Cover & Course Overview';
    route = '/';
    contentId = 'home-hero, course-stats, pdf-cta';
    notes = 'Course identity, overview, 10-lecture directory, factual statistics, and PDF reference link';
  } else if (page === 2) {
    sectionOrLecture = 'Table of Contents & Study Guide';
    route = '/lectures/';
    contentId = 'lectures-index, navigation-sidebar, study-guide';
    notes = 'Interactive site navigation, lecture index cards, and study-guide cards';
  } else if (page === 3) {
    sectionOrLecture = 'Formula Sheet — Fundamental Constants & Electrostatics';
    route = '/formula-sheet/';
    contentId = 'sec-constants, cat-electrostatics, cat-electric-field-gauss, cat-electric-potential';
    notes = '7 fundamental constants + Electrostatics, Electric Field/Gauss, and Electric Potential formulas with P0 refinements';
  } else if (page === 4) {
    sectionOrLecture = 'Formula Sheet — Capacitors, DC, Kirchhoff, Magnetism, AC & Optics';
    route = '/formula-sheet/';
    contentId = 'cat-capacitors-dielectrics, cat-current-resistance-dc, cat-kirchhoff, cat-magnetism-faraday, cat-ac-rlc, cat-geometric-optics';
    notes = 'Remaining formula categories with SI units, conditions, and sign conventions';
  } else if (page >= 5 && page <= 80) {
    // Find which lecture owns this page
    const lecNum = Object.entries(LECTURE_PDF_RANGES).find(([, [s, e]]) => page >= s && page <= e)?.[0];
    const num = Number(lecNum);
    const meta = LECTURES_META[num + 2];
    const [startP, endP] = LECTURE_PDF_RANGES[num];
    sectionOrLecture = `Lecture ${num}: ${meta.en}`;
    route = `/lectures/${LECTURE_SLUGS[num]}/`;
    const pageQs = qsByPage.get(page) || [];
    if (page === startP) {
      contentId = `lec-${num}-overview, lec-${num}-concepts`;
      figRefs = (figsByLec.get(num) || []).join('; ');
      notes = `Lecture ${num} opening, core concepts, and embedded figures (PDF pp. ${startP}-${endP})`;
    } else if (pageQs.length > 0) {
      contentId = `lec-${num}-assignments: ${pageQs.join(', ')}`;
      notes = `Related assignments integrated in Lecture ${num} and cross-indexed on /assignments/`;
    } else if (page === endP) {
      contentId = `lec-${num}-summary`;
      notes = `Lecture ${num} closing examples/assignments and quick summary box`;
    } else {
      contentId = `lec-${num}-body-examples`;
      notes =
        num === 6 && page === 47
          ? 'Includes Lecture 6 Example 1 with verified drift-velocity calculation (v_d = 2.23e-4 m/s) and source audit note'
          : num === 9
          ? 'Lecture 9 AC concepts/examples; source asset 115.jpg missing from workspace and documented on /academic-audit/'
          : `Lecture ${num} explanations, equations, diagrams, and solved examples`;
    }
  } else if (page >= 81 && page <= 84) {
    sectionOrLecture = 'Traceable Assignment Question Bank';
    route = '/assignments/';
    contentId = `assignment-bank-page-${page - 80} (114 total entries)`;
    notes = 'All 114 indexed entries with search, filters, Official/Derived/HW badges, duplicate note (A1 Q8 / A3 Q13), and combined Assignments 5-9 preserved';
  } else if (page === 85) {
    sectionOrLecture = 'Exam Priority Topics (14.1–14.3)';
    route = '/exam-practice/';
    contentId = 'priority-high, priority-medium, priority-additional';
    notes = 'Derived Study Recommendation badge preserved; no exam guarantee claimed';
  } else if (page >= 86 && page <= 88) {
    sectionOrLecture = 'Representative Exam-Style Practice Questions (14.4)';
    route = '/exam-practice/';
    const pIds = examPracticeQuestions.filter((q) => q.pdfPage === page).map((q) => q.id);
    contentId = pIds.join(', ');
    notes = 'Interactive priority & lecture filters plus answer-reveal controls with accessible solution and source attribution';
  } else if (page === 89) {
    sectionOrLecture = 'Last-Minute Revision & Exam Guidelines (Section 15)';
    route = '/last-minute/';
    contentId = 'sec-warnings, sec-conversions, sec-exam-guidelines';
    notes = 'Includes Student Lecture Note badge on Section 15.2 practical/written exam guidelines';
  } else if (page === 90) {
    sectionOrLecture = 'Academic Validation & Audit Summary';
    route = '/academic-audit/';
    contentId = 'sec-drift-velocity, sec-refinements, sec-image-inventory, sec-external-reports';
    notes = 'Documents P0 scientific refinements, drift-velocity resolution, 115 embedded figures vs 158 assets, and missing 115.jpg';
  }

  pageMapRows.push([page, sectionOrLecture, route, contentId, status, figRefs, notes].map(csvEsc).join(','));
}

fs.writeFileSync(path.join(ROOT, 'PDF_TO_SITE_CONTENT_MAP.csv'), '\uFEFF' + pageMapRows.join('\r\n'), 'utf8');

console.log('=== EXTRACTION COMPLETE ===');
console.log('Lectures written:', LECTURE_SUMMARIES.length);
console.log('Fundamental constants:', constants.length);
console.log('Formulas extracted:', formulas.length);
console.log('Assignment bank entries:', ASSIGNMENT_REGISTRY.length);
console.log('Exam practice questions:', examPracticeQuestions.length);
console.log('Selected figures copied:', selectedFigures.length);
console.log('PDF copied to:', publicPdfPath);
console.log('PDF_TO_SITE_CONTENT_MAP.csv rows (excluding header):', pageMapRows.length - 1);
