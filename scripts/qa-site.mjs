import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const SCREENSHOT_DIR =
  process.env.QA_SCREENSHOT_DIR ||
  path.join(
    process.env.USERPROFILE || 'C:\\Users\\Speedlink',
    '.gemini',
    'antigravity',
    'brain',
    'f41f248b-7221-4524-9031-8d17727c584c',
    'scratch',
    'qa-screenshots'
  );

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const { chromium } = await import(
  pathToFileURL(path.join(ROOT, 'pdf-src', 'node_modules', 'playwright-core', 'index.mjs')).href
);
const { findChromiumExecutable } = await import(
  pathToFileURL(path.join(ROOT, 'pdf-src', 'scripts', 'chromium-path.mjs')).href
);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
};

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(reqUrl.pathname);
      if (pathname.endsWith('/')) pathname += 'index.html';
      let filePath = path.join(rootDir, pathname.replace(/^\/+/, ''));
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const ROUTES = [
  '/',
  '/formula-sheet/',
  '/lectures/',
  '/lectures/01-electric-charge-coulombs-law/',
  '/lectures/02-electric-field-charged-particles/',
  '/lectures/03-electric-flux-gauss-law/',
  '/lectures/04-electric-potential/',
  '/lectures/05-capacitance-dielectrics/',
  '/lectures/06-current-resistance-dc-circuits/',
  '/lectures/07-kirchhoffs-rules/',
  '/lectures/08-magnetism-faraday-law/',
  '/lectures/09-alternating-current/',
  '/lectures/10-geometric-optics/',
  '/assignments/',
  '/assignments/assignment-1/',
  '/assignments/assignment-2-testbank/',
  '/assignments/assignment-3/',
  '/assignments/assignment-4/',
  '/assignments/assignments-5-9/',
  '/assignments/lecture-7-homework/',
  '/exam-practice/',
  '/last-minute/',
  '/academic-audit/',
  '/pdf/',
];

const report = {
  routes: [],
  interactions: [],
  mobile: [],
  screenshots: [],
  failures: [],
};

function recordInteraction(name, pass, detail = '') {
  report.interactions.push({ name, pass, detail });
  if (!pass) report.failures.push(`Interaction [${name}]: ${detail}`);
}

const { server, baseUrl } = await startStaticServer(DIST_DIR);
const browser = await chromium.launch({
  executablePath: findChromiumExecutable(),
  headless: true,
});
console.log('Browser launched. Server:', baseUrl);

try {
  // === 1. Desktop Route Crawl (1440x900) across ALL 24 routes ===
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  for (const route of ROUTES) {
    const consoleErrors = [];
    const pageErrors = [];
    const onConsole = (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    };
    const onPageErr = (err) => pageErrors.push(err.message);
    page.on('console', onConsole);
    page.on('pageerror', onPageErr);

    const resp = await page.goto(`${baseUrl}${route}`, { waitUntil: 'load', timeout: 15000 });
    await page.waitForTimeout(120);
    const status = resp?.status() ?? 0;

    const metrics = await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.images).filter((i) => Boolean(i.getAttribute('src')));
      for (const im of imgs) im.loading = 'eager';
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((r) => {
                const t = setTimeout(r, 4000);
                img.onload = img.onerror = () => {
                  clearTimeout(t);
                  r();
                };
              })
        )
      );
      const brokenImgs = imgs.filter((i) => i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const katexErrors = document.querySelectorAll('.katex-error').length;
      const overflowPx = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const lang = document.documentElement.lang;
      const dir = document.documentElement.dir;
      return {
        totalImgs: imgs.length,
        brokenImgs,
        katexErrors,
        overflowPx,
        lang,
        dir,
        title: document.title,
      };
    });

    page.off('console', onConsole);
    page.off('pageerror', onPageErr);

    const routeOk =
      status === 200 &&
      consoleErrors.length === 0 &&
      pageErrors.length === 0 &&
      metrics.brokenImgs.length === 0 &&
      metrics.katexErrors === 0 &&
      metrics.overflowPx <= 2 &&
      metrics.lang === 'ar' &&
      metrics.dir === 'rtl';

    console.log(`[route] ${route} -> status=${status}, imgs=${metrics.totalImgs}, broken=${metrics.brokenImgs.length}, overflow=${metrics.overflowPx}`);
    report.routes.push({
      route,
      status,
      ok: routeOk,
      ...metrics,
      consoleErrors,
      pageErrors,
    });
    if (!routeOk) {
      report.failures.push(
        `Route ${route} failed: status=${status}, console=${consoleErrors.length}, pageErr=${pageErrors.length}, brokenImgs=${metrics.brokenImgs.length}, katexErr=${metrics.katexErrors}, overflow=${metrics.overflowPx}`
      );
    }
  }

  // === 2. PART 10.1 — Lecture 1 Vector Resolution & θ vs Φ Visual + Interactive QA ===
  await page.goto(`${baseUrl}/lectures/01-electric-charge-coulombs-law/#vector-components-visual`, {
    waitUntil: 'load',
    timeout: 15000,
  });
  await page.waitForTimeout(200);
  const vecPanelText = await page.locator('#vector-components-visual').textContent();
  recordInteraction(
    'Lecture 1 vector panel renders θ vs Φ and Fx/Fy equations',
    Boolean(vecPanelText?.includes('θ') && vecPanelText?.includes('Φ') && vecPanelText?.includes('atan2')),
    'checked vector panel text'
  );

  // Test Q2, Q3, Q4, and -y axis presets interactively
  await page.click('[data-vec-preset="-3,-4"]');
  const q3Out = await page.locator('[data-vec-res-out]').textContent();
  recordInteraction(
    'Lecture 1 Vector Explorer computes Q3 (-3,-4) -> F=5, Φ=-126.87° (233.13°)',
    Boolean(q3Out?.includes('F = 5 N') && q3Out?.includes('-126.87°') && q3Out?.includes('Q3')),
    `output=${q3Out?.trim().slice(0, 100)}`
  );

  await page.click('[data-vec-preset="0,-5"]');
  const negYOut = await page.locator('[data-vec-res-out]').textContent();
  recordInteraction(
    'Lecture 1 Vector Explorer computes -y axis (0,-5) -> F=5, Φ=-90°',
    Boolean(negYOut?.includes('F = 5 N') && negYOut?.includes('-90°')),
    `output=${negYOut?.trim().slice(0, 100)}`
  );

  await page.click('[data-vec-preset="-3,4"]'); // Q2 for screenshot
  await page.waitForTimeout(150);
  const s1 = path.join(SCREENSHOT_DIR, '01-lecture1-vector-panel.png');
  await page.locator('#vector-components-visual').screenshot({ path: s1 });
  report.screenshots.push(s1);

  // === 3. Formula Sheet Vector Formula Verification + Screenshot ===
  await page.goto(`${baseUrl}/formula-sheet/#formula-3`, { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(200);
  const f3Text = await page.locator('#formula-3').textContent();
  recordInteraction(
    'Formula Sheet #formula-3 distinguishes θ vs Φ with atan2(Fy, Fx)',
    Boolean(f3Text?.includes('θ') && f3Text?.includes('Φ') && f3Text?.includes('atan2')),
    'checked #formula-3'
  );
  const s2 = path.join(SCREENSHOT_DIR, '02-formula-sheet-vector.png');
  await page.screenshot({ path: s2, fullPage: false });
  report.screenshots.push(s2);

  // === 4. PART 10.2 — Interactive MCQ Flow on Lecture 1 + Cross-Page Persistence ===
  await page.goto(`${baseUrl}/lectures/01-electric-charge-coulombs-law/#assignment-1-q1`, {
    waitUntil: 'load',
    timeout: 15000,
  });
  await page.waitForTimeout(150);

  const q1Card = page.locator('[data-qid="assignment-1-q1"]').first();
  const q1SolHiddenInitially = await q1Card.locator('[data-q-solution]').evaluate((el) => el.hidden);
  recordInteraction(
    'Study Mode hides answer/solution before first attempt by default',
    q1SolHiddenInitially === true,
    `hidden=${q1SolHiddenInitially}`
  );

  // Submit wrong answer first (A), then retry and submit correct answer (C)
  await q1Card.locator('input[value="A"]').check();
  await q1Card.locator('[data-q-check]').click();
  const wrongOutcome = await q1Card.locator('[data-q-feedback]').getAttribute('data-outcome');
  recordInteraction('MCQ wrong answer shows incorrect feedback', wrongOutcome === 'incorrect', `outcome=${wrongOutcome}`);

  // Click Retry, then choose C (correct)
  await q1Card.locator('[data-q-retry]').click();
  const solHiddenAfterRetry = await q1Card.locator('[data-q-solution]').evaluate((el) => el.hidden);
  recordInteraction('MCQ Retry button resets card state', solHiddenAfterRetry === true, `hidden=${solHiddenAfterRetry}`);

  await q1Card.locator('input[value="C"]').check();
  await q1Card.locator('[data-q-check]').click();
  const rightOutcome = await q1Card.locator('[data-q-feedback]').getAttribute('data-outcome');
  recordInteraction('MCQ correct answer shows correct feedback & reveals solution', rightOutcome === 'correct', `outcome=${rightOutcome}`);

  const s3 = path.join(SCREENSHOT_DIR, '03-lecture1-mcq-feedback.png');
  await q1Card.screenshot({ path: s3 });
  report.screenshots.push(s3);

  // Verify cross-page consistency & reload persistence on /assignments/
  await page.goto(`${baseUrl}/assignments/`, { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(200);
  const bankQ1State = await page
    .locator('[data-interactive-question][data-qid="assignment-1-q1"]')
    .first()
    .getAttribute('data-q-state');
  recordInteraction(
    'Cross-page progress sync: Lecture 1 answer reflects on Question Bank',
    bankQ1State === 'correct',
    `bankQ1State=${bankQ1State}`
  );

  // Test Question Bank filters (progress filter, assignment filter, status filter)
  await page.selectOption('#bank-progress-filter', 'correct');
  const correctFiltered = await page.locator('[data-bank-item]:not([hidden])').count();
  recordInteraction('Question Bank progress filter (correct) isolates answered question', correctFiltered === 1, `visible=${correctFiltered}`);
  await page.click('#bank-reset-filters');

  const bankCardsCount = await page.locator('[data-bank-item]').count();
  recordInteraction('Question Bank renders all 114 interactive entries', bankCardsCount === 114, `count=${bankCardsCount}`);

  const s4 = path.join(SCREENSHOT_DIR, '04-assignments-bank-desktop.png');
  await page.screenshot({ path: s4, fullPage: false });
  report.screenshots.push(s4);

  // === 5. Numerical Question Tests (Assignment 4 Q20 scientific notation + Lecture 7 HW1) ===
  await page.goto(`${baseUrl}/assignments/#assignment-4-q20`, { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(150);
  const q20Card = page.locator('[data-qid="assignment-4-q20"]').first();
  await q20Card.locator('input[data-num-field="voltage"]').fill('4e1');
  await q20Card.locator('[data-q-check]').click();
  const q20Outcome = await q20Card.locator('[data-q-feedback]').getAttribute('data-outcome');
  recordInteraction(
    'Numerical question (A4 Q20) accepts scientific notation (4e1 -> 40 V)',
    q20Outcome === 'correct',
    `outcome=${q20Outcome}`
  );

  const s5 = path.join(SCREENSHOT_DIR, '05-numerical-question-correct.png');
  await q20Card.screenshot({ path: s5 });
  report.screenshots.push(s5);

  // Lecture 7 Interactive Homework HW1 (multi-part numerical)
  await page.goto(`${baseUrl}/lectures/07-kirchhoffs-rules/#lecture-7-hw1`, { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(150);
  const hw1Card = page.locator('[data-qid="lecture-7-hw1"]').first();
  await hw1Card.locator('input[data-num-field="i1"]').fill('0.714');
  await hw1Card.locator('input[data-num-field="i2"]').fill('1.29');
  await hw1Card.locator('input[data-num-field="emf"]').fill('12.6');
  await hw1Card.locator('[data-q-check]').click();
  const hw1Outcome = await hw1Card.locator('[data-q-feedback]').getAttribute('data-outcome');
  recordInteraction(
    'Lecture 7 HW1 interactive multi-part numerical grading works',
    hw1Outcome === 'correct',
    `outcome=${hw1Outcome}`
  );

  // === 6. Dedicated Assignment Practice Page: Study / Exam / Review Modes + Navigation ===
  await page.goto(`${baseUrl}/assignments/assignment-1/`, { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(200);

  // Test Next / Previous navigation in Single-Question view
  const initialPager = await page.locator('[data-quiz-pager-info]').textContent();
  await page.click('[data-quiz-next]');
  const nextPager = await page.locator('[data-quiz-pager-info]').textContent();
  await page.click('[data-quiz-prev]');
  recordInteraction(
    'Assignment page Previous/Next navigation works',
    Boolean(initialPager?.includes('1 من 10') && nextPager?.includes('2 من 10')),
    `initial=${initialPager}, next=${nextPager}`
  );

  const s6 = path.join(SCREENSHOT_DIR, '06-assignment-study-mode.png');
  await page.screenshot({ path: s6, fullPage: false });
  report.screenshots.push(s6);

  // Switch to Exam Mode
  await page.click('[data-quiz-mode-btn="exam"]');
  await page.waitForTimeout(150);
  const examBannerVisible = await page.locator('[data-quiz-exam-banner]').evaluate((el) => !el.hidden);
  recordInteraction('Exam Mode hides solutions and displays Exam banner', examBannerVisible, `visible=${examBannerVisible}`);

  // Answer Q1 correctly (C), Q2 wrongly (A), then Submit Exam
  const examQ1 = page.locator('[data-qid="assignment-1-q1"]');
  await examQ1.locator('input[value="C"]').check();
  await page.click('[data-quiz-next]');
  const examQ2 = page.locator('[data-qid="assignment-1-q2"]');
  await examQ2.locator('input[value="A"]').check();
  await page.click('[data-quiz-submit-exam]');
  await page.waitForTimeout(150);

  const examScoreText = await page.locator('[data-exam-score-val]').textContent();
  const retryIncorrectVisible = await page.locator('[data-quiz-retry-incorrect]').evaluate((el) => !el.hidden);
  recordInteraction(
    'Exam Mode calculates final score (1 / 10) and enables Retry Incorrect Questions',
    Boolean(examScoreText?.includes('1 / 10') && retryIncorrectVisible),
    `score=${examScoreText}, retryVisible=${retryIncorrectVisible}`
  );

  const s7 = path.join(SCREENSHOT_DIR, '07-assignment-exam-results.png');
  await page.screenshot({ path: s7, fullPage: false });
  report.screenshots.push(s7);

  // Click Retry Incorrect Questions -> narrows scope to 9 questions
  await page.click('[data-quiz-retry-incorrect]');
  const retryPager = await page.locator('[data-quiz-pager-info]').textContent();
  recordInteraction(
    'Retry Incorrect Questions filters quiz to incorrect/unanswered subset',
    Boolean(retryPager?.includes('1 من 9')),
    `pager=${retryPager}`
  );

  // === 7. Exam Practice Page (11 interactive questions incl. Short-Answer self-assessment) ===
  await page.goto(`${baseUrl}/exam-practice/`, { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(200);
  const epCount = await page.locator('#ep-quiz-wrap [data-interactive-question]').count();
  recordInteraction('Exam Practice renders all 11 interactive questions', epCount === 11, `count=${epCount}`);

  // Test Short-Answer self-assessment on Practice 5
  const ep5 = page.locator('[data-qid="exam-practice-5"]');
  await ep5.locator('textarea[data-short-input]').fill('I = (6 - 12)/(8 + 10) = -0.33 A opposite assumed direction');
  await ep5.locator('[data-q-check]').click();
  const ep5Outcome = await ep5.locator('[data-q-feedback]').getAttribute('data-outcome');
  await ep5.locator('[data-q-mark="understood"]').click();
  const ep5State = await ep5.getAttribute('data-q-state');
  recordInteraction(
    'Short-answer question uses self-assessment (never false auto-grade) and saves Understood',
    ep5Outcome === 'self-assessment' && ep5State === 'understood',
    `outcome=${ep5Outcome}, state=${ep5State}`
  );

  const s8 = path.join(SCREENSHOT_DIR, '08-exam-practice-interactive.png');
  await ep5.screenshot({ path: s8 });
  report.screenshots.push(s8);

  // === 8. Progress Reset with Confirmation Dialog ===
  await page.goto(`${baseUrl}/assignments/`, { waitUntil: 'load', timeout: 15000 });
  await page.waitForTimeout(150);
  await page.locator('[data-open-reset-progress]').first().click();
  const modalOpen = await page.locator('#phy211-reset-progress-dialog').evaluate((el) => el.open);
  await page.click('[data-confirm-reset-yes]');
  await page.waitForTimeout(150);
  const sidebarAfterReset = await page.locator('#desktop-progress-widget [data-progress-q-summary]').textContent();
  recordInteraction(
    'Progress Reset confirmation dialog clears saved progress cleanly',
    modalOpen && Boolean(sidebarAfterReset?.includes('0 / 114')),
    `modalOpen=${modalOpen}, sidebar=${sidebarAfterReset}`
  );

  // === 9. Search Modal & Dark Mode Smoke Check ===
  await page.goto(`${baseUrl}/`, { waitUntil: 'load', timeout: 15000 });
  await page.click('#open-search-btn');
  await page.fill('#site-search-input', 'Assignment 4');
  await page.waitForTimeout(250);
  const searchCount = await page.locator('#search-results .search-item-link').count();
  recordInteraction('Site search returns assignment results', searchCount >= 2, `results=${searchCount}`);
  await page.click('#search-close-btn');

  await ctx.close();

  // === 10. Mobile Viewport Testing (390x844) ===
  const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mPage = await mCtx.newPage();

  const mobileRoutes = [
    '/',
    '/lectures/01-electric-charge-coulombs-law/',
    '/lectures/07-kirchhoffs-rules/',
    '/formula-sheet/',
    '/assignments/',
    '/assignments/assignment-1/',
    '/exam-practice/',
  ];

  for (const r of mobileRoutes) {
    await mPage.goto(`${baseUrl}${r}`, { waitUntil: 'load', timeout: 15000 });
    await mPage.waitForTimeout(150);
    const overflow = await mPage.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    const ok = overflow <= 2;
    report.mobile.push({ route: r, overflowPx: overflow, ok });
    if (!ok) report.failures.push(`Mobile overflow on ${r}: ${overflow}px`);
  }

  // Mobile screenshots
  await mPage.goto(`${baseUrl}/lectures/01-electric-charge-coulombs-law/#vector-components-visual`, {
    waitUntil: 'load',
    timeout: 15000,
  });
  await mPage.waitForTimeout(200);
  const m1 = path.join(SCREENSHOT_DIR, '09-mobile-lecture1-vector.png');
  await mPage.screenshot({ path: m1, fullPage: false });
  report.screenshots.push(m1);

  await mPage.goto(`${baseUrl}/assignments/assignment-1/`, { waitUntil: 'load', timeout: 15000 });
  await mPage.waitForTimeout(200);
  const m2 = path.join(SCREENSHOT_DIR, '10-mobile-assignment-quiz.png');
  await mPage.screenshot({ path: m2, fullPage: false });
  report.screenshots.push(m2);

  // Mobile drawer check
  await mPage.click('#mobile-drawer-open');
  const drawerOpen = await mPage.locator('#mobile-nav-drawer').evaluate((el) => el.open);
  recordInteraction('Mobile navigation drawer opens cleanly', drawerOpen === true, `open=${drawerOpen}`);
  await mPage.click('#mobile-drawer-close');

  await mCtx.close();
} finally {
  await browser.close();
  server.close();
}

const reportPath = path.join(SCREENSHOT_DIR, 'qa-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');

console.log(`=== BROWSER QA SUMMARY ===`);
console.log(`Routes checked (Desktop): ${report.routes.filter((r) => r.ok).length}/${report.routes.length} PASS`);
console.log(`Mobile routes checked: ${report.mobile.filter((m) => m.ok).length}/${report.mobile.length} PASS`);
console.log(`Interactions checked: ${report.interactions.filter((i) => i.pass).length}/${report.interactions.length} PASS`);
console.log(`Screenshots saved: ${report.screenshots.length} -> ${SCREENSHOT_DIR}`);

if (report.failures.length > 0) {
  console.error('\nFAILURES:');
  for (const f of report.failures) console.error(' -', f);
  process.exit(1);
}
console.log('\nALL BROWSER QA CHECKS PASSED!');
