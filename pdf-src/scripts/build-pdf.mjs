import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { findChromiumExecutable } from './chromium-path.mjs';
import { renderInline, renderMarkdownBlocks, renderMath, katexErrors } from './md-katex.mjs';
import { IMAGE_MANIFEST } from '../data/image-manifest.mjs';
import { LECTURES_META, SUBSECTION_HOOKS, EXAMPLE_HOOKS } from '../data/lecture-meta.mjs';
import { applyScientificRefinements } from '../data/scientific-corrections.mjs';
import { EXAM_PRACTICE_QUESTIONS } from '../data/exam-practice.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const MANUSCRIPT_PATH = path.join(ROOT, 'PHY211_Final_Revision-v2.md');
const BUILD_DIR = path.join(ROOT, 'pdf-src', 'build');
const QA_DIR = path.join(ROOT, 'pdf-src', 'qa');
const HTML_OUT = path.join(BUILD_DIR, 'book.html');
const PDF_OUT = path.join(ROOT, 'PHY211_Final_Revision.pdf');
const MANIFEST_CSV_OUT = path.join(ROOT, 'PHY211_Image_Manifest.csv');
const ASSETS_META_PATH = path.join(QA_DIR, 'assets_meta.json');

fs.mkdirSync(BUILD_DIR, { recursive: true });
fs.mkdirSync(QA_DIR, { recursive: true });

// Load measured asset dimensions if available
const assetDims = new Map();
if (fs.existsSync(ASSETS_META_PATH)) {
  for (const item of JSON.parse(fs.readFileSync(ASSETS_META_PATH, 'utf8'))) {
    assetDims.set(item.seq, item);
  }
}

// Track figure numbers & used hooks for CSV manifest
const figureCounters = {};
const usedFigures = new Map();

// Track every assignment question & Lecture 7 HW for traceable Question Bank + internal links
const ASSIGNMENT_REGISTRY = [];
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

function renderFigureHook(hookName, lecNum, sectionLabel) {
  const imgs = IMAGE_MANIFEST.filter((m) => m.selected && m.hook === hookName);
  if (imgs.length === 0) return '';

  const renderSingle = (img) => {
    figureCounters[lecNum] = (figureCounters[lecNum] || 0) + 1;
    const figNum = `${lecNum}.${figureCounters[lecNum]}`;
    usedFigures.set(img.seq, { figNum: `شكل ${figNum}`, sectionLabel });
    const src = `../../assets/${img.file}`;
    return `
      <figure class="figure-card">
        <img src="${src}" alt="${img.desc.replace(/"/g, '&quot;')}" />
        <figcaption class="figure-caption">
          <span class="figure-num">شكل (${figNum}):</span> ${renderInline(img.caption)}
        </figcaption>
      </figure>
    `;
  };

  if (imgs.length === 1) return renderSingle(imgs[0]);
  if (imgs.length === 2) return `<div class="figure-grid">${renderSingle(imgs[0])}${renderSingle(imgs[1])}</div>`;
  return `<div class="figure-grid">${renderSingle(imgs[0])}${renderSingle(imgs[1])}</div>${renderSingle(imgs[2])}`;
}

function renderHooksList(hooks, lecNum, sectionLabel) {
  if (!hooks || hooks.length === 0) return '';
  return hooks.map((h) => renderFigureHook(h, lecNum, sectionLabel)).join('\n');
}

// Parse manuscript into top-level `## N. ...` sections (read-only; P0 refinements applied in memory)
const rawMd = applyScientificRefinements(fs.readFileSync(MANUSCRIPT_PATH, 'utf8'));
const sectionRegex = /^## (\d+)\.\s+(.+)$/gm;
const matches = [...rawMd.matchAll(sectionRegex)];
const sections = new Map();

for (let i = 0; i < matches.length; i++) {
  const num = Number(matches[i][1]);
  const title = matches[i][2].trim();
  const start = matches[i].index + matches[i][0].length;
  const end = i + 1 < matches.length ? matches[i + 1].index : rawMd.length;
  const body = rawMd.slice(start, end).trim();
  sections.set(num, { num, title, body });
}

/**
 * Renders a solved example block (#### ...) as a structured .example-card.
 */
function renderExampleCard(heading, bodyText, lecNum) {
  const lines = bodyText.split('\n');
  let questionHtml = '';
  const bodyParts = [];
  let answerHtml = '';
  let rawAnswerText = '';
  let i = 0;

  const hookRule = EXAMPLE_HOOKS.find((r) => r.lec === lecNum && r.match.test(heading));
  const figHtml = hookRule ? renderHooksList(hookRule.hooks, lecNum, `المحاضرة ${lecNum} — ${heading}`) : '';

  const stepMap = [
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

  let currentStep = null;
  const steps = [];

  while (i < lines.length) {
    const t = lines[i].trim();
    // Skip trailing horizontal rules (fixes `---` artifact on Lecture 7 HW2 / page 61!)
    if (t === '---') {
      i++;
      continue;
    }
    const stepMatch = t.match(/^(\*|-)\s+\*\*(Question|Given|Required|Law & Calculations|Law|Substitution & Calculations|Substitution|Calculations|Final Answer):\*\*\s*(.*)$/);
    if (stepMatch) {
      if (currentStep) steps.push(currentStep);
      currentStep = { key: stepMatch[2], lines: [stepMatch[3]] };
      i++;
      continue;
    }
    if (currentStep) {
      currentStep.lines.push(lines[i]);
    } else if (t) {
      steps.push({ key: 'RAW', lines: [lines[i]] });
    }
    i++;
  }
  if (currentStep) steps.push(currentStep);

  for (const st of steps) {
    const def = stepMap.find((s) => s.key === st.key);
    const contentText = st.lines.join('\n').trim();
    if (def?.isQuestion) {
      questionHtml = `<div class="example-question"><strong>Question:</strong> ${renderInline(contentText)}</div>`;
    } else if (def?.isAnswer) {
      rawAnswerText = contentText;
      answerHtml = `<div class="example-answer">✓ الإجابة النهائية: ${renderInline(contentText)}</div>`;
    } else if (def) {
      const hasMulti = contentText.includes('\n') || contentText.includes('$$');
      if (hasMulti) {
        const firstLine = st.lines[0].trim();
        const rest = st.lines.slice(1).join('\n').trim();
        const firstHtml = firstLine ? renderInline(firstLine) : '';
        const restHtml = rest ? renderMarkdownBlocks(rest) : '';
        bodyParts.push(`<div class="example-step"><div class="step-head-row"><span class="step-badge">${def.label}</span>${firstHtml}</div>${restHtml}</div>`);
      } else {
        bodyParts.push(`<div class="example-step avoid-break"><span class="step-badge">${def.label}</span>${renderInline(contentText)}</div>`);
      }
    } else {
      bodyParts.push(renderMarkdownBlocks(contentText));
    }
  }

  let auditNote = '';
  if (lecNum === 6 && /مثال\s*\(1\)/.test(heading)) {
    auditNote = `<div class="callout callout-info" style="margin-top:6px;margin-bottom:0;font-size:8.4pt;">
      <strong>ملاحظة توثيق حسابي:</strong> أوردت المذكرة المصدرية الناتج ${renderMath('2.46 \\times 10^{-4}\\,\\text{m/s}', false)} دون توفر شريحة المحاضرة الأصلية للتحقق من اختلاف معطيات المساحة أو التيار؛ لذا تم توحيد خطوات التعويض والإجابة النهائية أعلاه على القيمة الصحيحة حسابياً للمعطيات المطبوعة (${renderMath('2.23 \\times 10^{-4}\\,\\text{m/s}', false)}).
    </div>`;
  }

  // Register Lecture 7 Homework problems in the traceable bank!
  let cardIdAttr = '';
  if (lecNum === 7 && /واجب المحاضرة السابعة/.test(heading)) {
    const hwNumMatch = heading.match(/مسألة\s*\((\d+)\)/);
    const hwNum = hwNumMatch ? hwNumMatch[1] : '1';
    const anchorId = makeUniqueId(`q-l7-hw${hwNum}`);
    cardIdAttr = ` id="${anchorId}"`;
    ASSIGNMENT_REGISTRY.push({
      id: anchorId,
      assignment: 'Lecture 7 Homework',
      assignmentSort: 45, // between Assignment 4 (40) and Assignments 5-9 (50)
      qNum: `HW${hwNum}`,
      qSort: Number(hwNum),
      lecNum: 7,
      answerRaw:
        hwNum === '2'
          ? '$I_1 = 0.492\\,\\text{A},\\; I_2 = 0.148\\,\\text{A},\\; I_3 = 0.639\\,\\text{A}$; $P = 6.77,\\, 0.26,\\, 6.54\\,\\text{W}$'
          : rawAnswerText,
      status: 'hw',
    });
  }

  return `
    <div class="example-card"${cardIdAttr}>
      <div class="example-header">${renderInline(heading)}</div>
      <div class="example-body">
        ${questionHtml}
        ${figHtml}
        ${bodyParts.join('\n')}
        ${answerHtml}
        ${auditNote}
      </div>
    </div>
  `;
}

function formatAnswerBadge(rawAns) {
  const stripped = rawAns.replace(/\*\*/g, '').trim();
  const m = stripped.match(/^(الإجابة(?:\s+الصحيحة)?)\s*:\s*(.+)$/);
  if (m) {
    return {
      html: `<div class="q-answer-line">✓ <span>${m[1]}:</span> <bdi class="ltr" style="font-family:'Segoe UI',Arial,sans-serif;">${renderInline(m[2].trim())}</bdi></div>`,
      cleanAnswer: m[2].trim(),
    };
  }
  return {
    html: `<div class="q-answer-line">✓ <bdi class="ltr">${renderInline(stripped)}</bdi></div>`,
    cleanAnswer: stripped,
  };
}

/**
 * Renders assignment question sections into structured .assignment-card items.
 * Fixes blank-line lookahead so display equations & final answers NEVER detach from their card!
 */
function renderAssignmentsSection(bodyText, lecNum) {
  const lines = bodyText.split('\n');
  const out = [];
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
      out.push(`<h4>${renderInline(subHeading)}</h4>`);
      i++;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<div class="callout callout-info"><p style="margin:0;">${renderInline(qLines.join(' '))}</p></div>`);
      continue;
    }

    if (trimmed.startsWith('*(') || trimmed.startsWith('*(ملاحظة:')) {
      out.push(`<p class="muted">${renderInline(trimmed)}</p>`);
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
          // Look ahead past blank line(s) to see if a display equation `$$` or continuation bullet belongs to THIS question!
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
      out.push(formatSingleAssignmentCard(itemLines, itemOfficial, itemAssign, assignmentSortOf(itemAssign), lecNum));
      continue;
    }

    out.push(renderMarkdownBlocks(trimmed));
    i++;
  }

  return out.join('\n');
}

function formatSingleAssignmentCard(itemLines, isOfficial, assignName, assignSort, lecNum) {
  const first = itemLines[0].trim();
  let qNumStr = 'Q1';
  let qNumInt = 1;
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

  const anchorId = makeUniqueId(`q-${assignName.replace(/[^a-z0-9]+/gi, '').slice(0, 12)}-${qNumStr}`);

  const badge = isOfficial
    ? `<span class="key-badge key-official">مفتاح إجابة رسمي — Official Key</span>`
    : `<span class="key-badge key-derived">حل مستنتج ومشروح — Derived</span>`;

  const bodyLines = itemLines.slice(1).map((l) => l.trim()).filter(Boolean);

  // One-line compact Q format
  if (bodyLines.length === 0 && qRest.includes('→')) {
    const [left, right] = qRest.split('→');
    const boldMatch = left.trim().match(/^\*\*(.+?)\*\*\s*(.*)$/);
    const stem = boldMatch ? boldMatch[1].trim() : left.replace(/\*\*/g, '').trim();
    const opts = boldMatch ? boldMatch[2].trim() : '';
    const optHtml = opts ? `<div class="q-options">${renderInline(opts)}</div>` : '';
    const ansObj = formatAnswerBadge(right.trim());

    ASSIGNMENT_REGISTRY.push({
      id: anchorId,
      assignment: assignName,
      assignmentSort: assignSort,
      qNum: qNumStr,
      qSort: qNumInt,
      lecNum,
      answerRaw: ansObj.cleanAnswer,
      status: isOfficial ? 'official' : 'derived',
    });

    return `
      <div class="assignment-card" id="${anchorId}">
        <div class="assignment-top"><span class="q-num-badge">${qNumStr}</span>${badge}</div>
        <div class="q-text">${renderInline(stem)}</div>
        ${optHtml}
        ${ansObj.html}
      </div>
    `;
  }

  let qText = qRest;
  let inlineOptions = '';
  const boldStem = qRest.match(/^\*\*(.+?)\*\*\s*(.*)$/);
  if (boldStem) {
    qText = boldStem[1];
    inlineOptions = boldStem[2].trim();
  }

  const optionLines = [];
  const solutionLines = [];
  let answerLine = '';

  if (inlineOptions) optionLines.push(inlineOptions);

  for (const bl of bodyLines) {
    if (/^\*\s+\*\*الإجابة(\s+الصحيحة)?:\*\*/.test(bl)) {
      answerLine = bl.replace(/^\*\s+/, '');
    } else if (bl.includes('→ **الإجابة')) {
      const [leftPart, ans] = bl.split('→');
      const cleanLeft = leftPart.replace(/^\*\s+/, '').trim();
      if (/^[a-eA-E1-5][\.\)]\s+/.test(cleanLeft)) {
        optionLines.push(cleanLeft);
      } else if (cleanLeft) {
        solutionLines.push(cleanLeft);
      }
      answerLine = ans.trim();
    } else if (/^\*\s+\*\*(الشرح والحل|الحل|الحل \(مستنتج\)):\*\*/.test(bl)) {
      solutionLines.push(bl.replace(/^\*\s+/, ''));
    } else if (bl.startsWith('$$') && bl.endsWith('$$')) {
      solutionLines.push(bl);
    } else if (/^→\s*\*\*الإجابة/.test(bl)) {
      answerLine = bl.replace(/^→\s*/, '').trim();
    } else if (solutionLines.length > 0) {
      solutionLines.push(bl);
    } else {
      optionLines.push(bl);
    }
  }

  const optHtml = optionLines.length
    ? `<div class="q-options">${optionLines.map((o) => renderInline(o)).join('<br/>')}</div>`
    : '';

  const solHtml = solutionLines.length
    ? `<div class="q-solution">${solutionLines
        .map((s) => (s.startsWith('$$') && s.endsWith('$$') ? renderMath(s.slice(2, -2), true) : renderInline(s)))
        .join(' ')}</div>`
    : '';

  const ansObj = answerLine ? formatAnswerBadge(answerLine) : { html: '', cleanAnswer: '' };

  ASSIGNMENT_REGISTRY.push({
    id: anchorId,
    assignment: assignName,
    assignmentSort: assignSort,
    qNum: qNumStr,
    qSort: qNumInt,
    lecNum,
    answerRaw: ansObj.cleanAnswer,
    status: isOfficial ? 'official' : 'derived',
  });

  // Cross-register Assignment 3 Q13 duplicate note (per manuscript Section 3.4 Q8 note)
  if (assignName === 'Assignment 1' && qNumInt === 8) {
    ASSIGNMENT_REGISTRY.push({
      id: anchorId,
      assignment: 'Assignment 3',
      assignmentSort: 30,
      qNum: 'Q13',
      qSort: 13,
      lecNum: 1,
      answerRaw: 'C² N⁻¹ m⁻² (مكرر مع A1 Q8)',
      status: 'official',
    });
  }

  return `
    <div class="assignment-card" id="${anchorId}">
      <div class="assignment-top"><span class="q-num-badge">${qNumStr}</span>${badge}</div>
      <div class="q-text">${renderInline(qText)}</div>
      ${optHtml}
      ${solHtml}
      ${ansObj.html}
    </div>
  `;
}

/**
 * Renders a complete lecture chapter (sections 3..12 -> Lectures 1..10).
 */
function renderLectureChapter(secNum) {
  const sec = sections.get(secNum);
  const meta = LECTURES_META[secNum];
  const lecNum = meta.num;
  const lecAnchor = `lec-${lecNum}`;

  const subRegex = /^### (.+)$/gm;
  const subMatches = [...sec.body.matchAll(subRegex)];

  const parts = [];
  parts.push(`
    <section class="section-break" id="${lecAnchor}">
      <div class="chapter-banner">
        <div class="chapter-badge-row">
          <span class="chapter-badge">المحاضرة ${String(lecNum).padStart(2, '0')}</span>
          <span class="chapter-en-sub">Lecture ${lecNum}: ${meta.en}</span>
        </div>
        <h2 class="chapter-title">المحاضرة ${lecNum}: ${meta.ar}</h2>
        <p class="chapter-overview">${meta.overview}</p>
      </div>
  `);

  if (subMatches.length > 0 && subMatches[0].index > 0) {
    const intro = sec.body.slice(0, subMatches[0].index).trim();
    if (intro) parts.push(renderMarkdownBlocks(intro));
  }

  for (let i = 0; i < subMatches.length; i++) {
    const subTitle = subMatches[i][1].trim();
    const start = subMatches[i].index + subMatches[i][0].length;
    const end = i + 1 < subMatches.length ? subMatches[i + 1].index : sec.body.length;
    const subBody = sec.body.slice(start, end).trim();

    const codeMatch = subTitle.match(/^(\d+\.\d+(?:\.\d+)?)\s+/);
    const subCode = codeMatch ? codeMatch[1] : '';
    const subId = makeUniqueId(`lec-${lecNum}-s-${subCode || i + 1}`);

    if (/تنبيهات|خدع الدكتور|تنبيه الدكتور/.test(subTitle)) {
      parts.push(`
        <div class="instructor-notes-box" id="${subId}">
          <div class="callout-title" style="justify-content:space-between;">
            <span>⚠️ ${renderInline(subTitle)}</span>
            <span class="key-badge status-hw">ملاحظة محاضرة — Student Lecture Note</span>
          </div>
          ${renderMarkdownBlocks(subBody)}
        </div>
      `);
      continue;
    }

    if (/مسائل المحاضرة|أمثلة المحاضرة/.test(subTitle)) {
      parts.push(`<h3 id="${subId}">${renderInline(subTitle)}</h3>`);
      const exRegex = /^#### (.+)$/gm;
      const exMatches = [...subBody.matchAll(exRegex)];
      if (exMatches.length > 0 && exMatches[0].index > 0) {
        const pre = subBody.slice(0, exMatches[0].index).trim();
        if (pre) parts.push(renderMarkdownBlocks(pre));
      }
      for (let j = 0; j < exMatches.length; j++) {
        const exTitle = exMatches[j][1].trim();
        const exStart = exMatches[j].index + exMatches[j][0].length;
        const exEnd = j + 1 < exMatches.length ? exMatches[j + 1].index : subBody.length;
        const exBody = subBody.slice(exStart, exEnd).trim();
        parts.push(renderExampleCard(exTitle, exBody, lecNum));
      }
      continue;
    }

    if (/أسئلة الواجبات/.test(subTitle)) {
      parts.push(`<h3 id="${subId}">${renderInline(subTitle)}</h3>`);
      parts.push(renderAssignmentsSection(subBody, lecNum));
      continue;
    }

    parts.push(`<h3 id="${subId}">${renderInline(subTitle)}</h3>`);
    parts.push(renderMarkdownBlocks(subBody));
    if (subCode && SUBSECTION_HOOKS[subCode]) {
      parts.push(renderHooksList(SUBSECTION_HOOKS[subCode], lecNum, `المحاضرة ${lecNum} — ${subTitle}`));
    }
  }

  const summaryLis = meta.summary.map((s) => `<li>${renderInline(s)}</li>`).join('\n');
  parts.push(`
      <div class="callout callout-summary">
        <div class="callout-title">📌 ملخص سريع لنهاية المحاضرة ${lecNum} (${meta.en})</div>
        <ul style="margin-bottom:0;">${summaryLis}</ul>
      </div>
    </section>
  `);

  return parts.join('\n');
}

// === BUILD DOCUMENT SECTIONS ===
const selectedCount = IMAGE_MANIFEST.filter((m) => m.selected).length;

const coverHtml = `
<div class="cover-page">
  <div class="cover-decor-circle-1"></div>
  <div class="cover-decor-circle-2"></div>

  <div class="cover-top">
    <span class="cover-code-badge">PHY211 • PHYSICS II</span>
    <span class="cover-edition">طبعة المراجعة النهائية الشاملة (النسخة المنقحة)</span>
  </div>

  <div class="cover-hero">
    <div class="cover-kicker">كتاب المراجعة النهائية الأكاديمي — منهج الفيزياء 2</div>
    <h1 class="cover-title-ar">الفيزياء 2 (PHY211)<br/>المراجعة النهائية الشاملة</h1>
    <div class="cover-title-en">Physics II (PHY211) — Comprehensive Final Revision</div>
    <div class="cover-rule"></div>
    <p class="cover-desc">
      مرجع دراسي متكامل يغطي المحاضرات العشر بالكامل من الكهرباء الساكنة وقانون جاوس والجهد والمكثفات، مروراً بدوائر التيار المستمر وقواعد كيرشوف والمغناطيسية والحث الكهرومغناطيسي والتيار المتردد، وصولاً إلى البصريات الهندسية والمرايا والعدسات — مدعماً بالرسومات الأصلية للمحاضرات، والحلول النموذجية المفصلة، وبنك أسئلة الواجبات المفهرس والمرتبط بصفحات الحل، وتدريبات الامتحان.
    </p>
  </div>

  <div class="cover-topics-box">
    <div class="cover-topics-title">محتويات المنهج (المحاضرات العشر):</div>
    <div class="cover-topics-grid">
      ${Object.values(LECTURES_META)
        .map(
          (l) => `
        <div class="cover-topic-item">
          <span class="cover-topic-num">${String(l.num).padStart(2, '0')}</span>
          <span>${l.ar}</span>
        </div>`
        )
        .join('')}
    </div>
  </div>

  <div class="cover-footer">
    <div class="cover-stats">
      <span class="cover-stat-pill">10 محاضرات كاملة</span>
      <span class="cover-stat-pill">${selectedCount} شكلاً ومخططاً أصلياً</span>
      <span class="cover-stat-pill">فهرس تفاعلي + بنك واجبات مرتبط</span>
    </div>
    <span dir="ltr">A4 Print-Ready Academic Edition</span>
  </div>
</div>
`;

const tocItems = [
  { num: '01', id: 'sec-formula', ar: 'ورقة القوانين الشاملة والثوابت الفيزيائية', en: 'Comprehensive Formula Sheet & Constants' },
  ...Object.values(LECTURES_META).map((l) => ({
    num: String(l.num + 1).padStart(2, '0'),
    id: `lec-${l.num}`,
    ar: `المحاضرة ${l.num}: ${l.ar}`,
    en: `Lecture ${l.num}: ${l.en}`,
  })),
  { num: '12', id: 'sec-bank', ar: 'بنك أسئلة الواجبات المرجعي المفهرس', en: 'Traceable Assignment Question Bank' },
  { num: '13', id: 'sec-exam', ar: 'أولويات الامتحان ونماذج الأسئلة التطبيقية', en: 'Exam Priority Topics & Practice Questions' },
  { num: '14', id: 'sec-revision', ar: 'مراجعة الدقائق الأخيرة وإرشادات الامتحان', en: 'Last-Minute Revision & Exam Guidelines' },
  { num: '15', id: 'sec-audit', ar: 'ملحق التدقيق الأكاديمي والمنهجي', en: 'Academic Validation & Audit Summary' },
];

const frontMatterHtml = `
<section class="section-break" id="sec-toc">
  <div class="front-banner">
    <h2>فهرس المحتويات ودليل الاستخدام</h2>
    <p class="sub">Table of Contents & Study Guide — Physics II (PHY211) — جميع العناوين قابلة للنقر للانتقال المباشر</p>
  </div>

  <div class="toc-list">
    ${tocItems
      .map(
        (t) => `
      <a class="toc-item" href="#${t.id}">
        <div class="toc-left">
          <span class="toc-num">${t.num}</span>
          <span class="toc-ar">${t.ar}</span>
        </div>
        <div class="toc-right">
          <span class="toc-en">${t.en}</span>
          <span class="toc-page-badge">ص <span class="pg-slot" data-ref="${t.id}">00</span></span>
        </div>
      </a>`
      )
      .join('')}
  </div>

  <h3>كيف تستفيد بأقصى قدر من كتاب المراجعة؟</h3>
  <div class="guide-grid">
    <div class="guide-card">
      <div class="guide-card-title">1. التنقل التفاعلي والفهرس</div>
      <p>كل بند في فهرس المحتويات وبنك الواجبات مرتبط مباشرة بصفحته داخل ملف PDF مع إشارات مرجعية هرمية (PDF Bookmarks) للتنقل السريع.</p>
    </div>
    <div class="guide-card">
      <div class="guide-card-title">2. ورقة القوانين والثوابت</div>
      <p>مجمّعة في صفحتين متوازنتين ومصنّفة حسب المحاضرات مع توضيح الكميات المتجهة والقياسية، ووحدات SI، وشروط الاستخدام.</p>
    </div>
    <div class="guide-card">
      <div class="guide-card-title">3. الرسومات الأصلية والحلول المفصلة</div>
      <p>تم دمج ${selectedCount} شكلاً أصلياً من المحاضرات مع ترقيم موحد، وتنسيق كل مسألة بخطوات واضحة تنتهي بالإجابة النهائية المميزة.</p>
    </div>
    <div class="guide-card">
      <div class="guide-card-title">4. تمييز مفاتيح الإجابة والتنبيهات</div>
      <p>تحمل الأسئلة شارة صريحة للتمييز بين <strong>مفتاح الإجابة الرسمي</strong> و<strong>الحل المستنتج والمشروح</strong>، بينما تبرز الصناديق الصفراء تنبيهات المحاضر.</p>
    </div>
  </div>
</section>
`;

// === FORMULA SHEET (Section 2) with clickable lecture links ===
const formulaSec = sections.get(2);
let formulaRendered = renderMarkdownBlocks(formulaSec.body, { tableClass: 'formula-table compact-table' });
formulaRendered = formulaRendered
  .replace(
    '<h3>قوانين الكهرباء الساكنة <bdi class="en-term">(Electrostatics — المحاضرات 1 إلى 4)</bdi></h3>',
    '<h3><span>قوانين الكهرباء الساكنة <bdi class="en-term">(Electrostatics — المحاضرات 1 إلى 4)</bdi></span><a class="xref-link" href="#lec-1">← المحاضرة 1</a></h3>'
  )
  .replace(
    '<h3>قوانين الكهرباء الساكنة (Electrostatics — المحاضرات 1 إلى 4)</h3>',
    '<h3><span>قوانين الكهرباء الساكنة (Electrostatics — المحاضرات 1 إلى 4)</span><a class="xref-link" href="#lec-1">← المحاضرة 1</a></h3>'
  )
  .replace(
    '<h3>قوانين المكثفات والدوائر المستمرة (Capacitors &amp; DC Circuits — المحاضرات 5 إلى 7)</h3>',
    '<h3><span>قوانين المكثفات والدوائر المستمرة (Capacitors &amp; DC Circuits — المحاضرات 5 إلى 7)</span><a class="xref-link" href="#lec-5">← المحاضرة 5</a></h3>'
  )
  .replace(
    '<h3>قوانين المغناطيسية والتيار المتردد والبصريات (Magnetism, AC &amp; Optics — المحاضرات 8 إلى 10)</h3>',
    '<h3><span>قوانين المغناطيسية والتيار المتردد والبصريات (Magnetism, AC &amp; Optics — المحاضرات 8 إلى 10)</span><a class="xref-link" href="#lec-8">← المحاضرة 8</a></h3>'
  );

const formulaHtml = `
<section class="section-break formula-sheet-section" id="sec-formula">
  <div class="front-banner">
    <h2>ورقة القوانين الشاملة (Formula Sheet)</h2>
    <p class="sub">الثوابت الفيزيائية الأساسية وكافة قوانين المنهج مع الرموز والوحدات وشروط الاستخدام والتمييز بين المتجهات والكميات القياسية</p>
  </div>
  ${formulaRendered}
</section>
`;

// === 10 LECTURE CHAPTERS (Sections 3..12) ===
const chaptersHtml = [];
for (let s = 3; s <= 12; s++) {
  chaptersHtml.push(renderLectureChapter(s));
}

// === SECTION 13: REDESIGNED TRACEABLE ASSIGNMENT QUESTION BANK ===
ASSIGNMENT_REGISTRY.sort((a, b) => a.assignmentSort - b.assignmentSort || a.qSort - b.qSort);

const bankRowsHtml = ASSIGNMENT_REGISTRY.map((item) => {
  const statusPill =
    item.status === 'official'
      ? '<span class="status-pill status-official">رسمي</span>'
      : item.status === 'hw'
      ? '<span class="status-pill status-hw">واجب محاضرة</span>'
      : '<span class="status-pill status-derived">مستنتج</span>';

  return `
    <tr>
      <td>${item.assignment}</td>
      <td>${item.qNum}</td>
      <td><a class="xref-link" href="#lec-${item.lecNum}">م ${item.lecNum}</a></td>
      <td>${renderInline(item.answerRaw)}</td>
      <td>${statusPill}</td>
      <td><a class="page-ref-link" href="#${item.id}">ص <span class="pg-slot" data-ref="${item.id}">00</span></a></td>
    </tr>
  `;
}).join('\n');

const sec13Html = `
<section class="section-break" id="sec-bank">
  <div class="front-banner">
    <h2>بنك أسئلة الواجبات المرجعي المفهرس (Assignment Question Bank)</h2>
    <p class="sub">تتبع كامل لكل سؤال (${ASSIGNMENT_REGISTRY.length} بنداً): الواجب الأصلي، رقم السؤال، المحاضرة، الإجابة النهائية، حالة المفتاح، ورابط مباشر لصفحة الحل التفصيلي</p>
  </div>
  <div class="callout callout-info" style="font-size:8.6pt;margin-bottom:8px;">
    <strong>ملاحظات منهجية حول مصدر الواجبات:</strong>
    (1) الأسئلة المجمّعة تحت <strong>Assignments 5–9 (Q1–Q40)</strong> وردت في المذكرة الأصلية كحزمة واحدة دون تقسيم فرعي لأرقام الواجبات الفردية، لذا أُبقيت بتسميتها الأصلية دون تخمين.
    (2) <strong>المحاضرة السابعة (قواعد كيرشوف)</strong> لا تضم أسئلة ضمن بنك الواجبات المرقم، ولكنها تضم مسألتي واجب محاضرة محلولتين بالكامل (<strong>HW1, HW2</strong>) وأُدرجتا صراحةً أدناه.
    (3) <strong>Assignment 3 Q13</strong> مكرر مع <strong>Assignment 1 Q8</strong> (وحدة ${renderMath('\\varepsilon_0', false)}) ومرتبط مباشرة بالحل المفصل.
  </div>
  <table class="bank-table">
    <thead>
      <tr>
        <th style="width:18%;">الواجب الأصلي (Assignment)</th>
        <th style="width:7%;">السؤال</th>
        <th style="width:9%;">المحاضرة</th>
        <th style="width:43%;">الإجابة الصحيحة (Correct Answer)</th>
        <th style="width:11%;">حالة الإجابة</th>
        <th style="width:12%;">موقع الحل</th>
      </tr>
    </thead>
    <tbody>
      ${bankRowsHtml}
    </tbody>
  </table>
</section>
`;

// === SECTION 14: EXAM PRIORITY TOPICS + REPRESENTATIVE EXAM-STYLE PRACTICE QUESTIONS ===
const sec14 = sections.get(14);
const sec14Subs = [...sec14.body.matchAll(/^### (.+)$/gm)];
const sec14Parts = [
  `
<section class="section-break" id="sec-exam">
  <div class="front-banner">
    <h2>أولويات موضوعات الامتحان ونماذج الأسئلة التطبيقية</h2>
    <p class="sub">Exam Priority Topics &amp; Representative Exam-Style Practice Questions — توصيات دراسية مستنتجة من التكرار وملاحظات المحاضرات</p>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
    <h3 id="sec-exam-topics" style="margin:0;border:none;">أولاً: تصنيف أولويات الموضوعات (Exam Priority Topics)</h3>
    <span class="key-badge key-derived">توصية دراسية مستنتجة — Derived Study Recommendation</span>
  </div>
`,
];
for (let i = 0; i < sec14Subs.length; i++) {
  const title = sec14Subs[i][1].trim();
  const start = sec14Subs[i].index + sec14Subs[i][0].length;
  const end = i + 1 < sec14Subs.length ? sec14Subs[i + 1].index : sec14.body.length;
  const body = sec14.body.slice(start, end).trim();
  const cls = i === 0 ? 'priority-high' : i === 1 ? 'priority-medium' : 'priority-extra';
  sec14Parts.push(`
    <div class="priority-box ${cls}">
      <h4 style="margin-top:0;color:#0F2942;">${renderInline(title)}</h4>
      ${renderMarkdownBlocks(body)}
    </div>
  `);
}

// Representative Exam-Style Practice Questions
const practiceCardsHtml = EXAM_PRACTICE_QUESTIONS.map((q, idx) => {
  const pCls =
    q.priority === 'High Priority'
      ? 'background:#FEE2E2;color:#991B1B;border:1px solid #FCA5A5;'
      : q.priority === 'Medium Priority'
      ? 'background:#FEF3C7;color:#92400E;border:1px solid #FCD34D;'
      : 'background:#E0F2FE;color:#075985;border:1px solid #7DD3FC;';
  return `
    <div class="assignment-card" id="${q.id}">
      <div class="assignment-top">
        <div>
          <span class="q-num-badge">Practice ${idx + 1}</span>
          <span class="key-badge" style="${pCls}margin-inline-start:4px;">${q.priorityAr} — ${q.priority}</span>
          <a class="xref-link" style="margin-inline-start:4px;" href="#lec-${q.lec}">راجع المحاضرة ${q.lec}</a>
        </div>
        <span class="key-badge key-derived">${q.status}</span>
      </div>
      <div style="font-size:8.2pt;color:#475569;margin-bottom:4px;"><strong>مبرر الأولوية:</strong> ${renderInline(q.rationale)} <em>(${q.source})</em></div>
      <div class="q-text">${renderInline(q.question)}</div>
      <div class="q-options">${renderInline(q.options)}</div>
      <div class="q-solution"><strong>الحل والشرح:</strong> ${renderInline(q.solution)}</div>
      <div class="q-answer-line">✓ <span>الإجابة النهائية:</span> <bdi class="ltr" style="font-family:'Segoe UI',Arial,sans-serif;">${renderInline(q.answer)}</bdi></div>
    </div>
  `;
}).join('\n');

sec14Parts.push(`
  <h3 id="sec-exam-practice">ثانياً: نماذج أسئلة تطبيقية للامتحان (Representative Exam-Style Practice)</h3>
  <p class="muted" style="margin-bottom:8px;">ملاحظة أكاديمية: هذه الأسئلة مختارة ومصاغة كنماذج تدريبية تمثل أكثر الأنماط تكراراً في المحاضرات والواجبات للتمرين العملي، ولا تمثل ضماناً حرفياً لأسئلة الامتحان النهائي.</p>
  ${practiceCardsHtml}
</section>
`);

// === SECTION 15: LAST-MINUTE REVISION + SECTION 16: ACADEMIC AUDIT APPENDIX ===
const sec15 = sections.get(15);
let sec15Body = sec15.body.replace(
  /6\.\s+\*\*التحويلات السريعة:\*\*[\s\S]*?(?=\n### 15\.2)/,
  `6. **التحويلات السريعة:**
   - تحويلات الطول والمساحة: $\\text{cm} \\to \\text{m} : \\times 10^{-2}$ ، $\\text{cm}^2 \\to \\text{m}^2 : \\times 10^{-4}$ ، $\\text{mm} \\to \\text{m} : \\times 10^{-3}$.
   - البادئات العشرية (SI Prefixes): $\\text{m (milli)} = 10^{-3}$ ، $\\mu\\text{ (micro)} = 10^{-6}$ ، $\\text{n (nano)} = 10^{-9}$ ، $\\text{p (pico)} = 10^{-12}$.
   - تحويل السرعة الزاوية: $\\text{rpm} \\to \\text{rad/s} : \\omega = \\frac{\\text{rpm} \\times 2\\pi}{60}$.\n`
);
sec15Body = sec15Body.replace(
  '### 15.2 إرشادات الامتحان النظري والعملي (ملاحظات المحاضرات)',
  '### 15.2 إرشادات الامتحان النظري والعملي *(ملاحظة محاضرة — Student Lecture Note؛ غير مؤكدة بوثيقة رسمية منفصلة)*'
);

const auditItems = [
  '**التدقيق الرياضي والفيزيائي:** تم توحيد اتجاه المحصلة باستخدام $\\phi = \\operatorname{atan2}(F_y, F_x)$ لضمان الربع الصحيح، واستخدام مقدار الشحنة $|q|$ في قوانين الحركة الدائرية المغناطيسية ($r = mv/(|q|B)$) وتيار الانجراف ($|I| = nA|q|v_d$)، وتمييز رمز قوة العدسة $P_{\\text{lens}}$ (بـ $\\text{D} = \\text{m}^{-1}$) عن القوة الميكانيكية، وتمييز $\\lambda_n = \\lambda_0/n$، وتفريق $\\rho$ بين كثافة الشحنة الحجمية ($\\text{C/m}^3$) والمقاومة النوعية ($\\Omega\\cdot\\text{m}$)، وتقييد $u = \\frac{1}{2}\\varepsilon_0 E^2$ بالفراغ/الهواء مقابل $\\frac{1}{2}\\kappa\\varepsilon_0 E^2$ في العوازل.',
  '**حسم التناقض الحسابي في المحاضرة السادسة (مثال 1):** تم تصحيح وتوحيد خطوات الحل والإجابة النهائية لسرعة الانجراف إلى القيمة الصحيحة حسابياً للمعطيات المطبوعة ($v_d = 2.23\\times 10^{-4}\\,\\text{m/s}$) بدلاً من $2.46\\times 10^{-4}\\,\\text{m/s}$ مع توثيق عدم توفر شريحة المحاضرة الأصلية للتحقق من مصدر الفارق.',
  `**الرسومات والأصول:** تم فحص جميع الأصول المستخرجة المتوفرة (158 ملفاً؛ الملف \`115.jpg\` غير موجود في مجلد الأصول ولا تتوفر ملفات PDF أصلية للمحاضرات لإعادة استخراجه، ولا يؤثر غيابه على اكتمال شرح دائرة المكثف المتردد) ودمج ${selectedCount} شكلاً تعليمياً معتمداً دون تعديل الأصول.`,
  '**ملفات التدقيق المرفقة بحزمة المشروع (خارج هذا الملف):** يتضمن هذا الملحق خلاصة التدقيق داخل الكتاب، بينما تتوفر التقارير التفصيلية الكاملة كملفات مستقلة في حزمة المشروع: `PHY211_Content_Audit.md` و`PHY211_Image_Manifest.csv` و`PHY211_PDF_QA.md`.',
];

const sec15AndAuditHtml = `
<section class="section-break" id="sec-revision">
  <div class="front-banner">
    <h2>مراجعة الدقائق الأخيرة (Last-Minute Revision)</h2>
    <p class="sub">أهم التحذيرات والأخطاء الشائعة والتحويلات السريعة وإرشادات الامتحان النظري والعملي</p>
  </div>
  ${renderMarkdownBlocks(sec15Body)}

  <div id="sec-audit" style="margin-top:12px;">
    <h2 style="font-size:12.5pt;border-bottom:2px solid #0F2942;padding-bottom:3px;margin-bottom:6px;">ملحق: ملخص التدقيق الأكاديمي والمنهجي (Academic Validation Summary)</h2>
    <div class="callout callout-info" style="margin-top:0;font-size:8.6pt;">
      <ul style="margin:0;padding-inline-start:18px;">
        ${auditItems.map((it) => `<li>${renderInline(it)}</li>`).join('\n')}
      </ul>
    </div>
  </div>
</section>
`;

function assembleHtml(pageMap = null) {
  let html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <title>Physics II (PHY211) — Comprehensive Final Revision</title>
  <link rel="stylesheet" href="../node_modules/katex/dist/katex.min.css" />
  <link rel="stylesheet" href="../styles/book.css" />
</head>
<body>
  ${coverHtml}
  ${frontMatterHtml}
  ${formulaHtml}
  ${chaptersHtml.join('\n')}
  ${sec13Html}
  ${sec14Parts.join('\n')}
  ${sec15AndAuditHtml}
</body>
</html>
`;

  if (pageMap) {
    html = html.replace(/<span class="pg-slot" data-ref="([^"]+)">00<\/span>/g, (_, refId) => {
      const pg = pageMap.get(refId);
      return pg ? String(pg) : '—';
    });
  }
  return html;
}

// === WRITE PHY211_Image_Manifest.csv ===
const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const csvRows = [
  ['sequence', 'filename', 'status', 'recovery_status', 'width_px', 'height_px', 'lecture', 'category', 'selected_for_pdf', 'figure_number', 'pdf_section', 'description', 'notes'].join(','),
];

for (const item of IMAGE_MANIFEST) {
  const dims = assetDims.get(item.seq);
  const placed = usedFigures.get(item.seq);
  const fileExists = item.category !== 'missing';
  csvRows.push(
    [
      item.seq,
      item.file,
      fileExists ? 'present' : 'missing',
      fileExists ? 'verified_present' : 'unrecoverable_no_source_pdf_in_workspace',
      dims ? dims.width : '',
      dims ? dims.height : '',
      item.lecture,
      item.category,
      placed ? 'YES' : 'NO',
      placed ? placed.figNum : '',
      placed ? placed.sectionLabel : '',
      item.desc,
      item.notes,
    ]
      .map(csvEsc)
      .join(',')
  );
}
fs.writeFileSync(MANIFEST_CSV_OUT, '\uFEFF' + csvRows.join('\r\n'), 'utf8');
console.log(`KaTeX errors: ${katexErrors.length} | Selected images: ${selectedCount} (Placed: ${usedFigures.size}) | Bank items: ${ASSIGNMENT_REGISTRY.length}`);

// === TWO-PASS PDF EXPORT WITH AUTO-COMPUTED EXACT PAGE NUMBERS & BOOKMARKS ===
const browser = await chromium.launch({
  executablePath: findChromiumExecutable(),
  headless: true,
});

async function renderAndExport(htmlContent, outPath = null) {
  fs.writeFileSync(HTML_OUT, htmlContent, 'utf8');
  const page = await browser.newPage();
  await page.goto(pathToFileURL(HTML_OUT).href, { waitUntil: 'load' });
  await page.waitForFunction(() => document.readyState === 'complete');

  const domCheck = await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.images);
    await Promise.all(
      imgs.map((img) =>
        img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; })
      )
    );
    const brokenImgs = imgs.filter((img) => img.naturalWidth === 0).map((img) => img.getAttribute('src'));
    const loadedFonts = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family}:${f.weight}`);

    let scaledMathBlocks = 0;
    for (const box of document.querySelectorAll('.math-block')) {
      const katexEl = box.querySelector('.katex-display, .katex');
      if (katexEl && box.scrollWidth > box.clientWidth + 2) {
        const ratio = (box.clientWidth - 16) / box.scrollWidth;
        const clamped = Math.max(0.72, Math.min(0.95, ratio));
        katexEl.style.fontSize = `${(clamped * 100).toFixed(1)}%`;
        scaledMathBlocks++;
      }
    }

    return {
      totalImgs: imgs.length,
      brokenImgs,
      loadedFonts: [...new Set(loadedFonts)],
      scaledMathBlocks,
    };
  });

  if (domCheck.brokenImgs.length > 0) {
    console.error('BROKEN IMAGES:', domCheck.brokenImgs);
    await browser.close();
    process.exit(1);
  }

  const pdfOpts = {
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    outline: true,
    tagged: true,
  };
  if (outPath) pdfOpts.path = outPath;
  const buf = await page.pdf(pdfOpts);
  await page.close();
  return { buf, domCheck };
}

// Pass 1: Export in-memory PDF to resolve exact 1-based page numbers for every named destination
console.log('Pass 1: Resolving exact PDF page numbers for TOC & Question Bank...');
const pass1 = await renderAndExport(assembleHtml(null), null);
const doc1 = await pdfjsLib.getDocument({ data: new Uint8Array(pass1.buf) }).promise;
const dests1 = await doc1.getDestinations();
const pageMap = new Map();

for (const [name, destArr] of Object.entries(dests1 || {})) {
  if (Array.isArray(destArr) && destArr[0]) {
    try {
      const idx = await doc1.getPageIndex(destArr[0]);
      pageMap.set(name, idx + 1);
    } catch {
      // ignore unresolvable
    }
  }
}
console.log(`Pass 1 resolved ${pageMap.size} named destinations across ${doc1.numPages} pages.`);

// Pass 2: Inject exact resolved page numbers & export final PDF
console.log('Pass 2: Exporting final PDF with real TOC/Bank page numbers, links, and bookmarks...');
const pass2 = await renderAndExport(assembleHtml(pageMap), PDF_OUT);
await browser.close();

// Save expected page map for QA verification
fs.writeFileSync(
  path.join(QA_DIR, 'expected_pages.json'),
  JSON.stringify(Object.fromEntries(pageMap), null, 2),
  'utf8'
);

console.log(`DOM check -> Images: ${pass2.domCheck.totalImgs}, Broken: ${pass2.domCheck.brokenImgs.length}, Auto-fitted wide math blocks: ${pass2.domCheck.scaledMathBlocks}`);
console.log(`Loaded fonts: ${pass2.domCheck.loadedFonts.join(', ')}`);
const pdfSize = fs.statSync(PDF_OUT).size;
console.log(`Successfully exported PDF: ${PDF_OUT} (${(pdfSize / 1024 / 1024).toFixed(2)} MB)`);
