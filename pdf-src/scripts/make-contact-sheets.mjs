import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { findChromiumExecutable } from './chromium-path.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const ASSETS_DIR = path.join(ROOT, 'assets');
const OUT_DIR = path.join(ROOT, 'pdf-src', 'qa', 'contacts');

fs.mkdirSync(OUT_DIR, { recursive: true });

const files = fs
  .readdirSync(ASSETS_DIR)
  .filter((f) => /\.(jpe?g|png|webp|gif|bmp)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

console.log(`Found ${files.length} image files in ${ASSETS_DIR}`);

const PER_SHEET = 16; // 4x4 grid, high readability
const COLS = 4;
const ROWS = 4;
const TILE_W = 420;
const TILE_H = 320;
const SHEET_W = COLS * TILE_W + (COLS + 1) * 16;
const SHEET_H = ROWS * TILE_H + (ROWS + 1) * 16 + 56;

const browser = await chromium.launch({
  executablePath: findChromiumExecutable(),
  headless: true,
});

const page = await browser.newPage({ viewport: { width: SHEET_W, height: SHEET_H } });

const meta = [];

for (let s = 0; s < Math.ceil(files.length / PER_SHEET); s++) {
  const chunk = files.slice(s * PER_SHEET, (s + 1) * PER_SHEET);
  const sheetNum = String(s + 1).padStart(2, '0');
  const firstFile = chunk[0];
  const lastFile = chunk[chunk.length - 1];

  const tilesHtml = chunk
    .map((file) => {
      const fullPath = path.join(ASSETS_DIR, file);
      const url = pathToFileURL(fullPath).href;
      const stat = fs.statSync(fullPath);
      const seq = parseInt(path.parse(file).name, 10);
      return `
        <div class="tile" data-file="${file}" data-seq="${seq}" data-size="${stat.size}">
          <div class="img-wrap"><img src="${url}" alt="${file}" /></div>
          <div class="label">#${seq} — ${file} <span class="dims"></span></div>
        </div>
      `;
    })
    .join('\n');

  const html = `<!doctype html>
  <html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #eef2f6; font-family: "Segoe UI", Arial, sans-serif; padding: 16px; width: ${SHEET_W}px; }
    h1 { font-size: 20px; color: #0f172a; margin-bottom: 12px; height: 28px; }
    .grid { display: grid; grid-template-columns: repeat(${COLS}, ${TILE_W}px); gap: 16px; }
    .tile { background: #fff; border: 1px solid #cbd5e1; border-radius: 6px; overflow: hidden; height: ${TILE_H}px; display: flex; flex-direction: column; }
    .img-wrap { flex: 1; display: flex; align-items: center; justify-content: center; background: #f8fafc; overflow: hidden; padding: 6px; }
    .img-wrap img { max-width: 100%; max-height: 100%; object-fit: contain; }
    .label { background: #1e293b; color: #f8fafc; font-size: 14px; font-weight: 600; padding: 6px 10px; display: flex; justify-content: space-between; }
    .dims { font-weight: 400; color: #94a3b8; font-size: 12px; }
  </style></head>
  <body>
    <h1>PHY211 Assets Contact Sheet ${sheetNum} (${firstFile} – ${lastFile})</h1>
    <div class="grid">${tilesHtml}</div>
  </body></html>`;

  const tmpHtml = path.join(OUT_DIR, `_sheet_${sheetNum}.html`);
  fs.writeFileSync(tmpHtml, html, 'utf8');
  await page.goto(pathToFileURL(tmpHtml).href, { waitUntil: 'load' });
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? Promise.resolve() : new Promise((res) => { img.onload = img.onerror = res; })
      )
    );
  });
  const chunkMeta = await page.evaluate(() => {
    const out = [];
    for (const tile of document.querySelectorAll('.tile')) {
      const img = tile.querySelector('img');
      const dims = tile.querySelector('.dims');
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      dims.textContent = `${w}×${h}`;
      out.push({
        file: tile.dataset.file,
        seq: Number(tile.dataset.seq),
        bytes: Number(tile.dataset.size),
        width: w,
        height: h,
      });
    }
    return out;
  });
  meta.push(...chunkMeta);

  const outPng = path.join(OUT_DIR, `sheet_${sheetNum}.png`);
  await page.screenshot({ path: outPng, fullPage: true });
  fs.unlinkSync(tmpHtml);
  console.log(`Saved ${outPng} (${chunk.length} images)`);
}

await browser.close();

fs.writeFileSync(path.join(ROOT, 'pdf-src', 'qa', 'assets_meta.json'), JSON.stringify(meta, null, 2));
console.log(`Wrote assets_meta.json with ${meta.length} entries.`);
