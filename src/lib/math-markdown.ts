import katex from 'katex';

export interface KatexRenderError {
  expr: string;
  displayMode: boolean;
  error: string;
}

export const katexErrors: KatexRenderError[] = [];

export function renderMath(expr: string, displayMode = false): string {
  const cleaned = expr
    .trim()
    .replace(/\\quad\s*\(\\text\{حيث\s*\}\s*([^)]+)\)/g, '\\quad ($1)');

  try {
    const html = katex.renderToString(cleaned, {
      displayMode,
      throwOnError: true,
      strict: 'ignore',
      trust: false,
    });
    return displayMode
      ? `<div class="math-block" dir="ltr" role="math" aria-label="${escapeAttr(cleaned)}">${html}</div>`
      : `<span class="math-inline" dir="ltr">${html}</span>`;
  } catch (err) {
    katexErrors.push({
      expr: cleaned,
      displayMode,
      error: err instanceof Error ? err.message : String(err),
    });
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

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escapeAttr(str: string): string {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

/**
 * Renders inline Markdown + inline KaTeX ($...$) + BiDi isolation for English scientific terms.
 */
export function renderInline(text: string): string {
  if (!text) return '';

  const placeholders: string[] = [];
  let s = text.replace(/(?<!\$)\$(?!\$)([^\n$]+?)(?<!\$)\$(?!\$)/g, (_, expr: string) => {
    const id = `\uE000MATH${placeholders.length}\uE001`;
    placeholders.push(renderMath(expr, false));
    return id;
  });

  s = escapeHtml(s);
  s = s.replace(/`([^`]+)`/g, '<code dir="ltr" class="inline-code">$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');
  s = s.replace(/\(([A-Za-z][A-Za-z0-9\s\-/,.'&:;+–—]+)\)/g, '<bdi class="en-term">($1)</bdi>');
  s = s.replace(/\uE000MATH(\d+)\uE001/g, (_, idx: string) => placeholders[Number(idx)] ?? '');

  return s;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells: string[] = [];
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

export function renderTable(lines: string[], extraClass = ''): string {
  const rows = lines
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|'))
    .map((l) => splitTableRow(l));

  if (rows.length < 2) return '';
  const header = rows[0];
  const bodyRows = rows.slice(2);

  const ths = header.map((h) => `<th scope="col">${renderInline(h)}</th>`).join('');
  const trs = bodyRows
    .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
    .join('\n');

  const cls = extraClass ? ` class="data-table ${extraClass}"` : ' class="data-table"';
  return `<div class="table-wrapper" tabindex="0" role="region" aria-label="جدول بيانات علمية"><table${cls}><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

export function renderMarkdownBlocks(mdText: string, opts: { tableClass?: string } = {}): string {
  const lines = mdText.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed || trimmed === '---') {
      i++;
      continue;
    }

    if (trimmed.startsWith('$$')) {
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        out.push(renderMath(trimmed.slice(2, -2), true));
        i++;
        continue;
      }
      const mathLines = [trimmed.slice(2)];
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

    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      lines[i + 1].trim().startsWith('|') &&
      lines[i + 1].includes('---')
    ) {
      const tblLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tblLines.push(lines[i]);
        i++;
      }
      out.push(renderTable(tblLines, opts.tableClass || ''));
      continue;
    }

    if (trimmed.startsWith('>')) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const combined = qLines.join(' ');
      const isWarn = /تنبيه|تحذير|خدعة|مهم|هام/.test(combined);
      const cls = isWarn ? 'callout callout-warning' : 'callout callout-info';
      out.push(`<div class="${cls}"><p>${renderInline(combined)}</p></div>`);
      continue;
    }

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

    if (/^(\*|-)\s+/.test(trimmed)) {
      const items: string[] = [];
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

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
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

export function stripMarkdownForSearch(text: string): string {
  return text
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$([^$]+)\$/g, ' $1 ')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[*_`>#|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
