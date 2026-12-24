import fs from 'node:fs';

// Separate negative-permission test; no browser/dependency is bundled with the app.
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const chromiumPackage = process.env.CHROMIUM_MODULE ? await import(process.env.CHROMIUM_MODULE) : null;
const baseUrl = process.env.QA_BASE_URL || 'http://127.0.0.1:4173/';
if (!process.env.LD_LIBRARY_PATH) process.env.LD_LIBRARY_PATH = '/tmp/al2023/lib';
const launch = { headless: true };
if (chromiumPackage) {
  launch.executablePath = process.env.CHROMIUM_PATH || await chromiumPackage.default.executablePath();
  launch.args = chromiumPackage.default.args;
} else if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch(launch);

try {
  const page = await browser.newPage({ viewport: { width: 360, height: 844 } });
  const win = {
    saveVersion: 2, started: true, startedAt: Date.now(), endedAt: Date.now(), view: 'ending', landingBoot: false,
    currentSuspect: 'mai', sceneFound: {}, evidence: {}, evidenceSeen: {}, topicsDone: {}, flags: {}, transcripts: {}, chatQueues: {},
    deductionSolved: ['dq1', 'dq2', 'dq3', 'dq4'], boardLinks: [], accuseSel: { killer: 'bao', method: 'teaDrop', motive: 'theft' },
    accuseFeedback: [], stats: { deductionWrong: 0, finalWrong: 0, lockedClicks: 0, boardWrong: 0 },
    deductionSelection: null, deductionFeedback: null, justSolvedDeduction: null, activeEvidenceId: null,
  };
  await page.addInitScript(state => {
    if (localStorage.getItem('tach-tra-cuoi-cung-v1') === null) localStorage.setItem('tach-tra-cuoi-cung-v1', JSON.stringify(state));
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
  }, win);
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.locator('.ending-claim-intro button').click();
  await page.getByLabel('Tên hiển thị').fill('QA Fallback');
  await page.getByLabel('Discord username').fill('qa_fallback');
  await page.getByRole('button', { name: /Tạo claim preview/ }).click();
  const reference = (await page.locator('.claim-certificate footer b').innerText()).trim();
  await page.getByRole('button', { name: 'Sao chép hồ sơ' }).click();
  await page.locator('.claim-copy-error textarea').waitFor({ state: 'visible' });
  const fallback = await page.locator('.claim-copy-error textarea').inputValue();
  const dimensions = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, width: innerWidth }));
  if (!fallback.includes('QA Fallback') || !fallback.includes('qa_fallback') || !fallback.includes(reference)
    || !fallback.includes('Mã tham chiếu chỉ hỗ trợ trao đổi') || dimensions.scroll > dimensions.width) {
    throw new Error(JSON.stringify({ fallback, reference, dimensions }));
  }
  console.log(JSON.stringify({ result: 'PASS', viewport: dimensions.width, scrollWidth: dimensions.scroll, referenceIncluded: fallback.includes(reference), manualCopyVisible: true }));
} finally {
  await browser.close();
}
