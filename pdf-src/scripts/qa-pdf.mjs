import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { findChromiumExecutable } from './chromium-path.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const PDF_PATH = path.join(ROOT, 'PHY211_Final_Revision.pdf');
const QA_DIR = path.join(ROOT, 'pdf-src', 'qa');
const PAGES_DIR = path.join(QA_DIR, 'pages');
const CONTACTS_DIR = path.join(QA_DIR, 'pdf_contacts');

fs.mkdirSync(PAGES_DIR, { recursive: true });
fs.mkdirSync(CONTACTS_DIR, { recursive: true });

// Clean old renders
for (const dir of [PAGES_DIR, CONTACTS_DIR]) {
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.png')) fs.unlinkSync(path.join(dir, f));
  }
}

if (!fs.existsSync(PDF_PATH)) {
  console.error(`ERROR: PDF not found at ${PDF_PATH}`);
  process.exit(1);
}

const pdfBytes = new Uint8Array(fs.readFileSync(PDF_PATH));
const pdfByteLen = pdfBytes.length;
console.log(`PDF size: ${(pdfByteLen / 1024 / 1024).toFixed(2)} MB (${pdfByteLen} bytes)`);

// 1. Structural validation with pdfjs-dist
const loadingTask = pdfjsLib.getDocument({
  data: pdfBytes,
  useSystemFonts: true,
  disableFontFace: false,
});
const pdfDoc = await loadingTask.promise;
const numPages = pdfDoc.numPages;
console.log(`Total pages: ${numPages}`);

// 1b. Outline (PDF Bookmarks) & Internal Links validation
const outline = await pdfDoc.getOutline();
function countOutlineNodes(nodes) {
  if (!Array.isArray(nodes)) return 0;
  return nodes.reduce((sum, n) => sum + 1 + countOutlineNodes(n.items), 0);
}
const outlineTotalNodes = countOutlineNodes(outline);
const dests = (await pdfDoc.getDestinations()) || {};
const resolvedFinalPages = {};
for (const [name, destArr] of Object.entries(dests)) {
  if (Array.isArray(destArr) && destArr[0]) {
    try {
      resolvedFinalPages[name] = (await pdfDoc.getPageIndex(destArr[0])) + 1;
    } catch {}
  }
}

let stalePageRefs = [];
const expectedPath = path.join(QA_DIR, 'expected_pages.json');
if (fs.existsSync(expectedPath)) {
  const expected = JSON.parse(fs.readFileSync(expectedPath, 'utf8'));
  for (const [k, expPage] of Object.entries(expected)) {
    if (resolvedFinalPages[k] !== expPage) {
      stalePageRefs.push({ id: k, expected: expPage, actual: resolvedFinalPages[k] });
    }
  }
}

let totalInternalLinks = 0;
let brokenInternalLinks = [];
const pageStats = [];
let totalChars = 0;
let rawLatexHits = [];
let replacementCharPages = [];
let sparsePages = [];
let allTextConcat = '';

for (let i = 1; i <= numPages; i++) {
  const page = await pdfDoc.getPage(i);
  const vp = page.getViewport({ scale: 1.0 });
  const widthMm = +(vp.width * 25.4 / 72).toFixed(1);
  const heightMm = +(vp.height * 25.4 / 72).toFixed(1);
  const textContent = await page.getTextContent();
  const text = textContent.items.map((it) => it.str).join(' ');
  allTextConcat += '\n' + text;
  const charCount = text.replace(/\s+/g, '').length;
  totalChars += charCount;

  const annots = await page.getAnnotations();
  for (const a of annots) {
    if (a.subtype === 'Link' && typeof a.dest === 'string') {
      totalInternalLinks++;
      if (!(a.dest in resolvedFinalPages)) {
        brokenInternalLinks.push({ page: i, dest: a.dest });
      }
    }
  }

  const hasArabic = /[\u0600-\u06FF]/.test(text);
  const hasReplacement = text.includes('\uFFFD');
  if (hasReplacement) replacementCharPages.push(i);

  const rawLatexMatch = text.match(/\\(frac|sqrt|oint|vec|Delta|varepsilon|Phi|omega|sigma|lambda|rho|theta|sin|cos|tan|mu|Omega)\b|\$\$/g);
  if (rawLatexMatch) {
    rawLatexHits.push({ page: i, matches: [...new Set(rawLatexMatch)] });
  }
  if (charCount < 80 && i > 1) {
    sparsePages.push({ page: i, chars: charCount, snippet: text.slice(0, 120) });
  }

  pageStats.push({ page: i, widthMm, heightMm, chars: charCount, hasArabic });
}

// Searchability & Arabic text extraction probe (checks zero NULL bytes + NFKC/BiDi normalization)
const nullCharCount = (allTextConcat.match(/\u0000/g) || []).length;
const nfkcText = allTextConcat.normalize('NFKC');
const rev = (s) => [...s].reverse().join('');
const searchTerms = ['كولوم', 'جاوس', 'كيرشوف', 'فراداي', 'المعاوقة', 'سنيل', 'PHY211', 'atan2', 'Lecture 7 Homework'];
const searchResults = Object.fromEntries(
  searchTerms.map((t) => [t, nfkcText.includes(t) || nfkcText.includes(rev(t))])
);

// 2. Render every page at 150 DPI using Chromium + pdfjs-dist served via local in-process HTTP
const pdfjsBuildDir = path.join(ROOT, 'pdf-src', 'node_modules', 'pdfjs-dist', 'build');
const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html><body style="margin:0;background:#fff;"><canvas id="c"></canvas>
      <script type="module">
        import * as pdfjsLib from '/pdf.mjs';
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.mjs';
        window.__pdfDoc = await pdfjsLib.getDocument('/target.pdf').promise;
        window.__renderPage = async (pageNum, dpi) => {
          const page = await window.__pdfDoc.getPage(pageNum);
          const scale = dpi / 72;
          const viewport = page.getViewport({ scale });
          const canvas = document.getElementById('c');
          canvas.width = Math.round(viewport.width);
          canvas.height = Math.round(viewport.height);
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport }).promise;
          // Measure visual vertical fill (excluding top 7% header and bottom 7% footer)
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          const yStart = Math.floor(canvas.height * 0.08);
          const yEnd = Math.floor(canvas.height * 0.91);
          let lastInkY = yStart;
          for (let y = yEnd; y >= yStart; y -= 2) {
            let rowHasInk = false;
            for (let x = 40; x < canvas.width - 40; x += 4) {
              const idx = (y * canvas.width + x) * 4;
              if (imgData[idx] < 245 || imgData[idx + 1] < 245 || imgData[idx + 2] < 245) {
                rowHasInk = true;
                break;
              }
            }
            if (rowHasInk) { lastInkY = y; break; }
          }
          const fillPct = Math.round(((lastInkY - yStart) / (yEnd - yStart)) * 100);
          return { dataUrl: canvas.toDataURL('image/png'), fillPct };
        };
        window.__ready = true;
      </script></body></html>`);
    return;
  }
  if (urlPath === '/target.pdf') {
    res.writeHead(200, { 'Content-Type': 'application/pdf' });
    res.end(fs.readFileSync(PDF_PATH));
    return;
  }
  if (urlPath === '/pdf.mjs' || urlPath === '/pdf.worker.mjs') {
    const fp = path.join(pdfjsBuildDir, urlPath.slice(1));
    res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
    res.end(fs.readFileSync(fp));
    return;
  }
  res.writeHead(404);
  res.end('Not found');
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

const browser = await chromium.launch({
  executablePath: findChromiumExecutable(),
  headless: true,
});

const renderPage = await browser.newPage({ viewport: { width: 1240, height: 1754 } });
renderPage.on('pageerror', (err) => console.error('Render page error:', err));

await renderPage.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load' });
await renderPage.waitForFunction(() => window.__ready === true, { timeout: 60000 });

const pagePngs = [];
const lowFillPages = [];
for (let i = 1; i <= numPages; i++) {
  const { dataUrl, fillPct } = await renderPage.evaluate(({ p, dpi }) => window.__renderPage(p, dpi), { p: i, dpi: 150 });
  const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
  const outPath = path.join(PAGES_DIR, `page_${String(i).padStart(3, '0')}.png`);
  fs.writeFileSync(outPath, Buffer.from(base64Data, 'base64'));
  pagePngs.push(outPath);
  pageStats[i - 1].fillPct = fillPct;
  if (i > 1 && fillPct < 45) {
    lowFillPages.push({ page: i, fillPct });
  }
}
server.close();
console.log(`Rendered ${pagePngs.length} pages at 150 DPI to ${PAGES_DIR}`);

// 3. Build 3x3 PDF Page Contact Sheets
const PER_SHEET = 9;
const COLS = 3;
const TILE_W = 420;
const TILE_H = 594; // A4 aspect ratio
const SHEET_W = COLS * TILE_W + (COLS + 1) * 16;
const SHEET_H = 3 * (TILE_H + 30) + 4 * 16 + 52;

const contactPage = await browser.newPage({ viewport: { width: SHEET_W, height: SHEET_H } });
const contactPaths = [];

for (let s = 0; s < Math.ceil(pagePngs.length / PER_SHEET); s++) {
  const chunk = pagePngs.slice(s * PER_SHEET, (s + 1) * PER_SHEET);
  const sheetNum = String(s + 1).padStart(2, '0');
  const startP = s * PER_SHEET + 1;
  const endP = startP + chunk.length - 1;

  const tiles = chunk
    .map((p, idx) => {
      const pNum = startP + idx;
      const url = pathToFileURL(p).href;
      return `
        <div class="tile">
          <div class="img-wrap"><img src="${url}" /></div>
          <div class="lbl">Page ${pNum} of ${numPages}</div>
        </div>
      `;
    })
    .join('\n');

  const tmpContactHtml = path.join(CONTACTS_DIR, `_contact_${sheetNum}.html`);
  fs.writeFileSync(
    tmpContactHtml,
    `<!doctype html><html><head><style>
      *{box-sizing:border-box;margin:0;padding:0;}
      body{background:#e2e8f0;font-family:"Segoe UI",Arial,sans-serif;padding:16px;width:${SHEET_W}px;}
      h1{font-size:20px;color:#0f172a;margin-bottom:12px;}
      .grid{display:grid;grid-template-columns:repeat(${COLS},${TILE_W}px);gap:16px;}
      .tile{background:#fff;border:1px solid #94a3b8;border-radius:4px;overflow:hidden;}
      .img-wrap{width:${TILE_W}px;height:${TILE_H}px;background:#fff;display:flex;align-items:center;justify-content:center;}
      .img-wrap img{max-width:100%;max-height:100%;object-fit:contain;}
      .lbl{background:#0f2942;color:#fff;font-size:13px;font-weight:600;padding:6px 10px;text-align:center;}
    </style></head><body>
      <h1>PHY211_Final_Revision.pdf — Contact Sheet ${sheetNum} (Pages ${startP}–${endP})</h1>
      <div class="grid">${tiles}</div>
    </body></html>`,
    'utf8'
  );
  await contactPage.goto(pathToFileURL(tmpContactHtml).href, { waitUntil: 'load' });

  const outContact = path.join(CONTACTS_DIR, `pdf_sheet_${sheetNum}.png`);
  await contactPage.screenshot({ path: outContact, fullPage: true });
  fs.unlinkSync(tmpContactHtml);
  contactPaths.push(outContact);
}

await browser.close();

const summary = {
  pdfPath: PDF_PATH,
  bytes: pdfByteLen,
  sizeMB: +(pdfByteLen / 1024 / 1024).toFixed(2),
  numPages,
  totalChars,
  a4Check: pageStats.every((p) => Math.abs(p.widthMm - 210) <= 1.5 && Math.abs(p.heightMm - 297) <= 1.5),
  samplePageSizeMm: pageStats[0] ? `${pageStats[0].widthMm} x ${pageStats[0].heightMm}` : 'none',
  outlineTopCount: Array.isArray(outline) ? outline.length : 0,
  outlineTotalNodes,
  totalInternalLinks,
  brokenInternalLinks,
  stalePageRefs,
  replacementCharPages,
  nullCharCount,
  rawLatexHits,
  sparsePages,
  lowFillPages,
  searchResults,
  contactSheetsCount: contactPaths.length,
  pageStats,
};

fs.writeFileSync(path.join(QA_DIR, 'qa_summary.json'), JSON.stringify(summary, null, 2));
console.log('QA Summary:', JSON.stringify({
  numPages: summary.numPages,
  sizeMB: summary.sizeMB,
  a4Check: summary.a4Check,
  outlineTopCount: summary.outlineTopCount,
  outlineTotalNodes: summary.outlineTotalNodes,
  totalInternalLinks: summary.totalInternalLinks,
  brokenInternalLinks: summary.brokenInternalLinks.length,
  stalePageRefs: summary.stalePageRefs.length,
  replacementCharPages: summary.replacementCharPages,
  nullCharCount: summary.nullCharCount,
  rawLatexHits: summary.rawLatexHits,
  sparsePages: summary.sparsePages,
  lowFillPages: summary.lowFillPages,
  searchResults: summary.searchResults,
  contactSheetsCount: summary.contactSheetsCount,
}, null, 2));
