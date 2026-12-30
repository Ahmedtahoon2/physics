import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import constants from '../data/formulas/constants.json';
import formulas from '../data/formulas/formulas.json';
import { ALL_ASSIGNMENT_QUESTIONS, ASSIGNMENT_SETS } from '../data/assignments/index';
import examPractice from '../data/exam-practice/questions.json';
import examPriorities from '../data/exam-practice/priorities.json';
import lastMinute from '../data/last-minute.json';
import academicAudit from '../data/academic-audit.json';
import { stripMarkdownForSearch } from '../lib/math-markdown';

export interface SearchDocument {
  id: string;
  category: 'lecture' | 'formula' | 'assignment' | 'exam' | 'revision';
  categoryLabel: string;
  lecture: number | null;
  title: string;
  subtitle: string;
  snippet: string;
  searchText: string;
  url: string;
}

export const GET: APIRoute = async () => {
  const docs: SearchDocument[] = [];

  // 1. Lectures & Subsections
  const lectures = (await getCollection('lectures')).sort(
    (a, b) => a.data.lectureNumber - b.data.lectureNumber
  );

  for (const lec of lectures) {
    const d = lec.data;
    const baseHref = `/lectures/${d.slug}/`;
    const plainBody = stripMarkdownForSearch(lec.body ?? '');

    docs.push({
      id: `lec-${d.lectureNumber}`,
      category: 'lecture',
      categoryLabel: `المحاضرة ${d.lectureNumber}`,
      lecture: d.lectureNumber,
      title: `المحاضرة ${d.lectureNumber}: ${d.titleAr}`,
      subtitle: d.titleEn,
      snippet: d.overview,
      searchText: `${d.titleAr} ${d.titleEn} ${d.overview} ${d.summary.join(' ')} ${plainBody.slice(0, 1400)}`,
      url: baseHref,
    });

    // Index individual subsections for granular deep links
    const subRegex = /^### (.+)$/gm;
    const body = lec.body ?? '';
    const matches = [...body.matchAll(subRegex)];
    for (let i = 0; i < matches.length; i++) {
      const subTitle = matches[i][1].trim();
      const tocMatch = d.toc[i];
      const start = matches[i].index! + matches[i][0].length;
      const end = i + 1 < matches.length ? matches[i + 1].index! : body.length;
      const subPlain = stripMarkdownForSearch(body.slice(start, end));
      if (/أسئلة الواجبات/.test(subTitle)) continue; // indexed individually below
      docs.push({
        id: `lec-${d.lectureNumber}-sub-${i}`,
        category: 'lecture',
        categoryLabel: `المحاضرة ${d.lectureNumber}`,
        lecture: d.lectureNumber,
        title: subTitle,
        subtitle: `المحاضرة ${d.lectureNumber} — ${d.titleEn}`,
        snippet: subPlain.slice(0, 180),
        searchText: `${subTitle} ${d.titleAr} ${d.titleEn} ${subPlain.slice(0, 900)}`,
        url: `${baseHref}#${tocMatch?.id ?? ''}`,
      });
    }
  }

  // 2. Constants & Formulas
  for (const c of constants) {
    docs.push({
      id: c.id,
      category: 'formula',
      categoryLabel: 'ثابت فيزيائي',
      lecture: null,
      title: c.name,
      subtitle: `${stripMarkdownForSearch(c.symbol)} = ${stripMarkdownForSearch(c.value)} ${stripMarkdownForSearch(c.unit)}`,
      snippet: `ثابت فيزيائي أساسي — ورقة القوانين (PDF ص ${c.pdfPage})`,
      searchText: `${c.name} ${c.symbol} ${c.symbolLatex} ${c.value} ${c.unit} fundamental constant`,
      url: `/formula-sheet/#${c.id}`,
    });
  }

  for (const f of formulas) {
    docs.push({
      id: f.id,
      category: 'formula',
      categoryLabel: 'ورقة القوانين',
      lecture: f.lecture,
      title: f.name,
      subtitle: `${f.categoryAr} (${f.categoryEn})`,
      snippet: `${stripMarkdownForSearch(f.expression)} — ${stripMarkdownForSearch(f.symbolsAndUnits)}`,
      searchText: `${f.name} ${f.categoryAr} ${f.categoryEn} ${f.latex} ${f.expression} ${f.symbolsAndUnits} ${f.conditions} ${f.convention}`,
      url: `/formula-sheet/#${f.id}`,
    });
  }

  // 3. Dedicated Interactive Assignment Sets + All 114 Assignment Bank Entries
  for (const set of ASSIGNMENT_SETS) {
    docs.push({
      id: `assign-set-${set.slug}`,
      category: 'assignment',
      categoryLabel: `تدريب تفاعلي • ${set.name}`,
      lecture: set.lecturesCovered[0] ?? null,
      title: `${set.name}: ${set.titleAr}`,
      subtitle: `${set.questionCount} سؤالاً — ${set.statusLabelAr} (Study / Exam / Review)`,
      snippet: set.descriptionAr,
      searchText: `${set.name} ${set.titleAr} ${set.titleEn} ${set.descriptionAr} ${set.statusLabelAr} ${set.statusLabelEn}`,
      url: `/assignments/${set.slug}/`,
    });
  }

  for (const q of ALL_ASSIGNMENT_QUESTIONS) {
    const cleanQ = stripMarkdownForSearch(q.questionText);
    const cleanAns = stripMarkdownForSearch(q.answer);
    const cleanExp = stripMarkdownForSearch(q.explanation);
    const cleanOpts = q.options.map(stripMarkdownForSearch).join(' ');
    docs.push({
      id: `bank-${q.id}`,
      category: 'assignment',
      categoryLabel: `${q.assignment} • ${q.questionNumber}`,
      lecture: q.lecture,
      title: `${q.assignment} — ${q.questionNumber} (المحاضرة ${q.lecture})`,
      subtitle: `${q.statusLabelAr} — الإجابة: ${cleanAns}`,
      snippet: cleanQ.slice(0, 185),
      searchText: `${q.id} ${q.assignment} ${q.questionNumber} ${cleanQ} ${cleanOpts} ${cleanAns} ${cleanExp} ${q.statusLabelAr} ${q.statusLabelEn}`,
      url: `/assignments/#${q.id}`,
    });
  }

  // 4. Exam Priorities & 11 Practice Questions
  for (const p of examPriorities) {
    const joined = p.items.map(stripMarkdownForSearch).join(' ');
    docs.push({
      id: p.id,
      category: 'exam',
      categoryLabel: 'أولويات الامتحان',
      lecture: null,
      title: p.title,
      subtitle: 'توصية دراسية مستنتجة — Exam Priority Topics',
      snippet: joined.slice(0, 185),
      searchText: `${p.title} ${joined}`,
      url: `/exam-practice/#${p.id}`,
    });
  }

  for (const ep of examPractice) {
    const cleanQ = stripMarkdownForSearch(ep.question);
    const cleanSol = stripMarkdownForSearch(ep.solution);
    docs.push({
      id: ep.id,
      category: 'exam',
      categoryLabel: `تدريب امتحان ${ep.practiceNumber} • ${ep.priorityAr}`,
      lecture: ep.lecture,
      title: `Practice ${ep.practiceNumber} — المحاضرة ${ep.lecture} (${ep.priority})`,
      subtitle: `${ep.source} — الإجابة: ${ep.answer}`,
      snippet: cleanQ.slice(0, 185),
      searchText: `Practice ${ep.practiceNumber} ${ep.priority} ${ep.priorityAr} ${ep.source} ${ep.rationale} ${cleanQ} ${ep.options} ${cleanSol} ${ep.answer}`,
      url: `/exam-practice/#${ep.id}`,
    });
  }

  // 5. Last-Minute Revision & Academic Audit
  for (const w of lastMinute.warningsAndMistakes) {
    const cleanPts = w.points.map(stripMarkdownForSearch).join(' ');
    docs.push({
      id: w.id,
      category: 'revision',
      categoryLabel: 'مراجعة الدقائق الأخيرة',
      lecture: null,
      title: w.title,
      subtitle: w.titleEn,
      snippet: cleanPts.slice(0, 180),
      searchText: `${w.title} ${w.titleEn} ${cleanPts}`,
      url: `/last-minute/#${w.id}`,
    });
  }

  docs.push({
    id: 'audit-drift',
    category: 'revision',
    categoryLabel: 'التدقيق الأكاديمي',
    lecture: 6,
    title: 'تصحيح سرعة الانجراف (Drift Velocity) وتدقيق الأصول (115.jpg)',
    subtitle: 'Academic Validation & Audit Summary (PDF p. 90)',
    snippet: stripMarkdownForSearch(academicAudit.driftVelocityCorrection.limitationNote).slice(0, 185),
    searchText: `drift velocity 2.23 2.46 سرعة الانجراف 115.jpg missing asset atan2 lens power P_lens audit تدقيق أكاديمي`,
    url: '/academic-audit/',
  });

  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
