import katex from 'katex';

export const katexErrors = [];

export function renderMath(expr, displayMode = false) {
  // Remove Arabic \text{حيث } inside KaTeX math to prevent BiDi parenthesis mirroring
  const cleaned = expr.trim().replace(/\\quad\s*\(\\text\{حيث\s*\}\s*([^)]+)\)/g, '\\quad ($1)');
  try {
    const html = katex.renderToString(cleaned, {
      displayMode,
      throwOnError: true,
      strict: 'ignore',
      trust: false,
    });
    return displayMode
      ? `<div class="math-block" dir="ltr">${html}</div>`
      : `<span class="math-inline" dir="ltr">${html}</span>`;
  } catch (err) {
    katexErrors.push({ expr: cleaned, displayMode, error: err.message });
    const fallback = katex.renderToString(cleaned, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
    });
    return displayMode
      ? `<div class="math-block" dir="ltr">${fallback}</div>`
      : `<span class="math-inline" dir="ltr">${fallback}</span>`;
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Renders inline Markdown + inline KaTeX ($...$) + BiDi isolation for English terms.
 */
export function renderInline(text) {
  if (!text) return '';

  // 1. Extract inline math $...$ (not $$)
  const placeholders = [];
  let s = text.replace(/(?<!\$)\$(?!\$)([^\n$]+?)(?<!\$)\$(?!\$)/g, (_, expr) => {
    const id = `\uE000MATH${placeholders.length}\uE001`;
    placeholders.push(renderMath(expr, false));
    return id;
  });

  // 2. Escape HTML
  s = escapeHtml(s);

  // 3. Inline code `...`
  s = s.replace(/`([^`]+)`/g, '<code dir="ltr" style="font-family:Consolas,monospace;background:#F1F5F9;padding:1px 4px;border-radius:3px;font-size:0.9em;">$1</code>');

  // 4. Bold **...** and italic *...*
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');

  // 5. Isolate pure Latin/English parenthetical phrases like (Electric Field) for clean RTL punctuation
  s = s.replace(/\(([A-Za-z][A-Za-z0-9\s\-/,.'&:;+–—]+)\)/g, '<bdi class="en-term">($1)</bdi>');

  // 6. Restore math placeholders
  s = s.replace(/\uE000MATH(\d+)\uE001/g, (_, idx) => placeholders[Number(idx)]);

  return s;
}

/**
 * Splits a Markdown table row by unescaped `|` pipes, preserving `\|` inside LaTeX.
 */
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

/**
 * Renders a Markdown table block into HTML.
 */
export function renderTable(lines, extraClass = '') {
  const rows = lines
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|'))
    .map((l) => splitTableRow(l));

  if (rows.length < 2) return '';
  const header = rows[0];
  const colCount = header.length;
  // row[1] is alignment separator (| :--- | ...)
  const bodyRows = rows.slice(2);

  const ths = header.map((h) => `<th>${renderInline(h)}</th>`).join('');
  const trs = bodyRows
    .map((rawRow) => {
      // If a body row has extra pipes (e.g. Section 13 quick-answer bank `Q1: c | Q2: c | ...`),
      // or is a single-item Q# cell in a bank table, render the last column as clean LTR chips!
      let r = rawRow;
      if (rawRow.length > colCount || (rawRow.length === colCount && /^Q\d+:/i.test(rawRow[colCount - 1]))) {
        const leading = rawRow.slice(0, colCount - 1).map((c) => `<td>${renderInline(c)}</td>`);
        const extraChips = rawRow
          .slice(colCount - 1)
          .filter(Boolean)
          .map((chip) => `<span class="q-bank-chip">${renderInline(chip)}</span>`)
          .join('');
        return `<tr>${leading.join('')}<td><div class="q-bank-list">${extraChips}</div></td></tr>`;
      }
      return `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`;
    })
    .join('\n');

  const cls = extraClass ? ` class="${extraClass}"` : '';
  return `<table${cls}><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table>`;
}

/**
 * Generic Markdown block renderer (paragraphs, lists, display math, tables, blockquotes, subheadings).
 */
export function renderMarkdownBlocks(mdText, opts = {}) {
  const lines = mdText.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Blank or horizontal rule
    if (!trimmed || trimmed === '---') {
      i++;
      continue;
    }

    // Display math block $$...$$
    if (trimmed.startsWith('$$')) {
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        out.push(renderMath(trimmed.slice(2, -2), true));
        i++;
        continue;
      }
      let mathLines = [trimmed.slice(2)];
      i++;
      while (i < lines.length && !lines[i].trim().endsWith('$$')) {
        mathLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) {
        mathLines.push(lines[i].trim().slice(0, -2));
        i++;
      }
      out.push(renderMath(mathLines.join('\n'), true));
      continue;
    }

    // Table
    if (trimmed.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|') && lines[i + 1].includes('---')) {
      const tblLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tblLines.push(lines[i]);
        i++;
      }
      out.push(renderTable(tblLines, opts.tableClass || ''));
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const combined = qLines.join(' ');
      const isWarn = /تنبيه|تحذير|خدعة|مهم|هام/.test(combined);
      const cls = isWarn ? 'callout callout-warning' : 'callout callout-info';
      out.push(`<div class="${cls}"><p style="margin:0;">${renderInline(combined)}</p></div>`);
      continue;
    }

    // Headings h3 / h4
    if (trimmed.startsWith('### ')) {
      out.push(`<h3>${renderInline(trimmed.slice(4))}</h3>`);
      i++;
      continue;
    }
    if (trimmed.startsWith('#### ')) {
      out.push(`<h4>${renderInline(trimmed.slice(5))}</h4>`);
      i++;
      continue;
    }

    // Unordered list
    if (/^(\*|-)\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length) {
        const t = lines[i].trim();
        if (/^(\*|-)\s+/.test(t)) {
          items.push(t.replace(/^(\*|-)\s+/, ''));
          i++;
        } else if (t.startsWith('$$') && t.endsWith('$$') && t.length > 4 && items.length > 0) {
          items[items.length - 1] += `\n${t}`;
          i++;
        } else if (lines[i].startsWith('  ') && t && items.length > 0) {
          items[items.length - 1] += ` ${t}`;
          i++;
        } else {
          break;
        }
      }
      const lis = items
        .map((it) => {
          const parts = it.split('\n');
          const rendered = parts
            .map((p) => (p.startsWith('$$') && p.endsWith('$$') ? renderMath(p.slice(2, -2), true) : renderInline(p)))
            .join('');
          return `<li>${rendered}</li>`;
        })
        .join('\n');
      out.push(`<ul>\n${lis}\n</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length) {
        const t = lines[i].trim();
        if (/^\d+\.\s+/.test(t)) {
          items.push(t.replace(/^\d+\.\s+/, ''));
          i++;
        } else if (t.startsWith('$$') && t.endsWith('$$') && t.length > 4 && items.length > 0) {
          items[items.length - 1] += `\n${t}`;
          i++;
        } else if (lines[i].startsWith('  ') && t && items.length > 0) {
          items[items.length - 1] += ` ${t}`;
          i++;
        } else {
          break;
        }
      }
      const lis = items
        .map((it) => {
          const parts = it.split('\n');
          const rendered = parts
            .map((p) => (p.startsWith('$$') && p.endsWith('$$') ? renderMath(p.slice(2, -2), true) : renderInline(p)))
            .join('');
          return `<li>${rendered}</li>`;
        })
        .join('\n');
      out.push(`<ol>\n${lis}\n</ol>`);
      continue;
    }

    // Normal paragraph
    const pLines = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('$$') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('>') &&
      !/^(\*|-|\d+\.)\s+/.test(lines[i].trim()) &&
      lines[i].trim() !== '---'
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${renderInline(pLines.join(' '))}</p>`);
  }

  return out.join('\n');
}
