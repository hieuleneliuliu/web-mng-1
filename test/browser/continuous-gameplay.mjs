import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Optional browser harness: no browser dependency is added to package.json.
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const chromiumPackage = process.env.CHROMIUM_MODULE ? await import(process.env.CHROMIUM_MODULE) : null;
const baseUrl = process.env.QA_BASE_URL || 'http://127.0.0.1:4173/';
const screenshotDir = process.env.QA_SCREENSHOT_DIR || fs.mkdtempSync(path.join(os.tmpdir(), 'tach-tra-continuous-'));
fs.mkdirSync(screenshotDir, { recursive: true });
if (!process.env.LD_LIBRARY_PATH && fs.existsSync('/tmp/al2023/lib')) process.env.LD_LIBRARY_PATH = '/tmp/al2023/lib';
const launch = { headless: true };
if (chromiumPackage) {
  launch.executablePath = process.env.CHROMIUM_PATH || await chromiumPackage.default.executablePath();
  launch.args = chromiumPackage.default.args;
} else if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;

const browser = await chromium.launch(launch);
const checks = [];
const failures = [];
const httpFailures = [];
const aborted = [];
const check = (condition, label) => {
  if (!condition) throw new Error(`ASSERTION FAILED: ${label}`);
  checks.push(label);
};
const waitForScaleOne = page => page.waitForFunction(() => {
  const element = document.querySelector('.scene-react-transform');
  if (!element) return false;
  const value = getComputedStyle(element).transform;
  if (value === 'none') return true;
  const matrix = new DOMMatrixReadOnly(value);
  return Math.abs(matrix.a - 1) < .002 && Math.abs(matrix.d - 1) < .002 && Math.abs(matrix.e) < .5 && Math.abs(matrix.f) < .5;
});
const waitForReplyQueue = async page => {
  await page.waitForFunction(() => !document.querySelector('.tg-typing'));
  while (await page.locator('.tg-followup button').count()) {
    const previous = await page.locator('.tg-message').count();
    await page.locator('.tg-followup button').click();
    await page.waitForFunction(count => document.querySelectorAll('.tg-message').length > count, previous);
    await page.waitForFunction(() => !document.querySelector('.tg-typing'));
  }
};

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
  await context.addInitScript(() => { window.__printCount = 0; window.print = () => { window.__printCount += 1; }; });
  const page = await context.newPage();
  page.on('pageerror', error => failures.push(`PAGE ${error.message}`));
  page.on('console', message => { if (message.type() === 'error') failures.push(`CONSOLE ${message.text()}`); });
  page.on('requestfailed', request => {
    const reason = request.failure()?.errorText || '';
    if (reason.includes('ERR_ABORTED')) aborted.push(request.url());
    else failures.push(`REQUEST ${request.url()} ${reason}`);
  });
  page.on('response', response => { if (response.status() >= 400) httpFailures.push(`${response.status()} ${response.url()}`); });

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  check((await page.title()).includes('Tách Trà'), 'Landing loaded');
  await page.screenshot({ path: path.join(screenshotDir, '01-landing.png'), fullPage: false });

  await page.getByRole('button', { name: 'Cách chơi', exact: true }).click();
  await page.locator('.guide-screen').waitFor({ state: 'visible' });
  check(await page.locator('.guide-chapter-link').count() === 8, 'Guide opened with all eight chapters');
  await page.keyboard.press('Escape');
  await page.locator('.guide-screen').waitFor({ state: 'detached' });
  check(true, 'Guide closed by Escape');

  await page.getByRole('button', { name: 'Bắt đầu điều tra' }).first().click();
  await page.locator('.hotspot').first().waitFor({ state: 'visible' });
  check(await page.locator('.hotspot').count() === 10, 'Investigation exposes all ten hotspots');
  await page.screenshot({ path: path.join(screenshotDir, '02-scene.png'), fullPage: false });

  // A hotspot zoom intentionally moves other markers. Return to the full frame and
  // wait for the transform to settle before clicking the next accessible marker.
  for (let index = 0; index < 10; index += 1) {
    if (await page.locator('.scene-reset').count()) {
      await page.getByRole('button', { name: /Toàn cảnh/ }).click();
      await waitForScaleOne(page);
    }
    const hotspot = page.locator('.hotspot').nth(index);
    await hotspot.click();
    await page.locator('.hotspot.found').nth(index).waitFor({ state: 'attached' });
    const chips = page.locator('.evidence-alert .ev-chip');
    for (let chipIndex = 0; chipIndex < await chips.count(); chipIndex += 1) {
      const chip = chips.nth(chipIndex);
      const label = (await chip.innerText()).trim();
      await chip.click();
      const modal = page.locator('.modal[role="dialog"]');
      await modal.waitFor({ state: 'visible' });
      check((await modal.innerText()).trim().length > 0, `Opened/read evidence detail: ${label}`);
      await page.getByRole('button', { name: 'Đóng', exact: true }).click();
      await modal.waitFor({ state: 'detached' });
    }
  }
  check(await page.locator('.hotspot.found').count() === 10, 'All ten hotspots discovered without duplicate collection');
  await page.locator('.scene-detail .inspector-media img').evaluate(image => image.complete ? true : new Promise(resolve => {
    image.addEventListener('load', () => resolve(true), { once: true });
    image.addEventListener('error', () => resolve(false), { once: true });
  }));
  await page.reload({ waitUntil: 'networkidle' });
  check(await page.locator('.hotspot.found').count() === 10, 'Investigation save restored after reload');

  await page.getByRole('button', { name: /Thẩm vấn/ }).click();
  await page.locator('.tg-chat-row').first().waitFor({ state: 'visible' });
  check(await page.locator('.tg-chat-row').count() === 4, 'All four suspects available for interrogation');
  await page.screenshot({ path: path.join(screenshotDir, '03-interrogation.png'), fullPage: false });

  const selectSuspect = async index => { await page.locator('.tg-chat-row').nth(index).click(); };
  const askTopic = async (label, kind = 'question') => {
    const before = await page.locator('.tg-message--suspect').count();
    if (kind === 'evidence') await page.getByRole('button', { name: 'Đính kèm vật chứng' }).click();
    else await page.getByRole('button', { name: 'Mở danh sách câu hỏi' }).click();
    const option = page.locator(kind === 'evidence' ? '.tg-evidence-option' : '.tg-question:not(.tg-evidence-option)')
      .filter({ hasText: label }).first();
    await option.waitFor({ state: 'visible' });
    check(await option.isEnabled(), `Interrogation topic is enabled: ${label}`);
    await option.click();
    await page.waitForFunction(count => document.querySelectorAll('.tg-message--suspect').length > count, before);
    await waitForReplyQueue(page);
  };

  await selectSuspect(0);
  await askTopic('Bà pha trà tối qua thế nào?');
  await selectSuspect(1);
  await askTopic('Cô có bằng chứng ở bệnh viện không?');
  await selectSuspect(2);
  await askTopic('Đưa giấy kiểm kê — anh sắp bị lộ chuyện tiền', 'evidence');
  await askTopic('Đưa ảnh camera 20:24 — anh quay lại tiệm', 'evidence');
  await selectSuspect(3);
  await askTopic('Sau 18:35 anh ở đâu?');
  await askTopic('Đưa hai hóa đơn giả — công ty anh có giao hàng không?', 'evidence');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('tach-tra-cuoi-cung-v1')));
  check(!!saved.flags.maiTeaDone && !!saved.flags.tuanInvoiceDone && !!saved.flags.baoMotiveAdmitted && !!saved.flags.baoReturned,
    'Required interrogation/confrontation gates recorded by gameplay');
  check(!!saved.evidence.shiftLog && !!saved.evidence.cafeBill, 'Interrogation earned hospital shift log and cafe alibi evidence');

  await page.getByRole('button', { name: /Bảng ghim/ }).click();
  await page.locator('.eb-node').first().waitFor({ state: 'visible' });
  const evidenceCount = await page.locator('.eb-node').count();
  const connections = await page.evaluate(() => window.GAME_DATA.boardConnections);
  check(evidenceCount === 13, `Evidence Board contains all thirteen collected evidence (${evidenceCount})`);
  check(connections.length === 7, 'Case data defines seven board links');
  await page.getByRole('button', { name: 'Vừa khung' }).click();
  await page.screenshot({ path: path.join(screenshotDir, '04-evidence-board.png'), fullPage: false });
  for (const connection of connections) {
    const prior = await page.locator('.eb-ledger li').count();
    await page.locator(`[data-board-node="${connection.a}"]`).click();
    await page.locator(`[data-board-node="${connection.b}"]`).click();
    await page.waitForFunction(count => document.querySelectorAll('.eb-ledger li').length > count, prior);
  }
  check(await page.locator('.eb-ledger li').count() === 7, 'All seven Evidence Board links created through UI and validated by gameplay');
  await page.reload({ waitUntil: 'networkidle' });
  check(await page.locator('.eb-ledger li').count() === 7, 'Seven board links restored after reload');

  await page.getByRole('button', { name: /Suy luận/ }).click();
  await page.locator('.deduction-option').first().waitFor({ state: 'visible' });
  const correctAnswers = await page.evaluate(() => window.GAME_DATA.deductions.map(question => question.options.findIndex(option => option.correct)));
  for (let index = 0; index < correctAnswers.length; index += 1) {
    await page.locator('.deduction-option').nth(correctAnswers[index]).click();
    await page.getByRole('button', { name: /Kiểm chứng câu trả lời/ }).click();
    await page.locator('.deduction-result.is-correct').waitFor({ state: 'visible' });
    if (index < correctAnswers.length - 1) await page.getByRole('button', { name: /Tiếp tục câu hỏi kế tiếp/ }).click();
  }
  check(await page.locator('.deduction-step.is-done').count() === 4, 'All four deduction questions solved through the UI');
  await page.screenshot({ path: path.join(screenshotDir, '05-deduction.png'), fullPage: false });

  await page.getByRole('button', { name: /Đến bước kết luận cuối cùng/ }).click();
  await page.locator('.accuse-group').first().waitFor({ state: 'visible' });
  const answer = await page.evaluate(() => window.GAME_DATA.accusation.correct);
  for (const [groupIndex, field] of ['killer', 'method', 'motive'].entries()) {
    const group = page.locator('.accuse-group').nth(groupIndex);
    const options = await page.evaluate(fieldName => {
      const groupKey = { killer: 'killers', method: 'methods', motive: 'motives' }[fieldName];
      return window.GAME_DATA.accusation[groupKey].map(option => option.id);
    }, field);
    await group.locator('.mini-option').nth(options.indexOf(answer[field])).click();
  }
  await page.getByRole('button', { name: 'Đọc kết luận buộc tội' }).click();
  await page.locator('.ending-claim-intro').waitFor({ state: 'visible' });
  check(await page.locator('.ending-section-nav button').count() === 6, 'Correct accusation opens the complete ending');
  await page.screenshot({ path: path.join(screenshotDir, '06-ending.png'), fullPage: false });

  await page.locator('.ending-claim-intro button').click();
  await page.getByLabel('Tên hiển thị').fill('QA Player');
  await page.getByLabel('Discord username').fill('qa_player');
  await page.getByRole('button', { name: /Tạo claim preview/ }).click();
  await page.locator('.claim-certificate').waitFor({ state: 'visible' });
  const reference = (await page.locator('.claim-certificate footer b').innerText()).trim();
  check(/^HMR-CASE-[A-F0-9]{12}$/.test(reference), 'Winner Claim generated correctly formatted reference');
  await page.locator('.claim-actions button').first().click();
  await page.waitForFunction(() => document.querySelector('.claim-actions button')?.textContent?.includes('Đã sao chép')
    || document.querySelector('.claim-copy-error textarea')?.value.includes('REFERENCE: HMR-CASE-'));
  if ((await page.locator('.claim-actions button').first().innerText()).includes('Đã sao chép')) {
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    check(copied.includes('QA Player') && copied.includes('qa_player') && copied.includes(reference), 'Clipboard copied complete real claim text and reference');
  } else {
    const fallback = await page.locator('.claim-copy-error textarea').inputValue();
    check(fallback.includes('QA Player') && fallback.includes(reference), 'Clipboard fallback displays complete claim text');
  }
  await page.emulateMedia({ media: 'print' });
  const printVisibility = await page.evaluate(() => ({ certificate: getComputedStyle(document.querySelector('.claim-certificate')).display,
    form: getComputedStyle(document.querySelector('.claim-entry')).display }));
  check(printVisibility.certificate !== 'none' && printVisibility.form === 'none', 'Print CSS isolates the certificate');
  await page.emulateMedia({ media: 'screen' });
  await page.getByRole('button', { name: 'In / Lưu PDF' }).click();
  check(await page.evaluate(() => window.__printCount) === 1, 'Print action invoked without changing claim state');
  await page.screenshot({ path: path.join(screenshotDir, '07-winner-claim.png'), fullPage: false });
  await page.reload({ waitUntil: 'networkidle' });
  const afterReload = await page.evaluate(() => JSON.parse(localStorage.getItem('tach-tra-cuoi-cung-v1')));
  check(afterReload.view === 'ending' && !!afterReload.endedAt, 'Winning game save remains after reload');
  check(!(await page.locator('.claim-certificate').count()), 'Claim/contact preview remains volatile and is not recreated on reload');

  const finale = await page.evaluate(() => ({ scenes: Object.values(JSON.parse(localStorage.getItem('tach-tra-cuoi-cung-v1')).sceneFound).filter(Boolean).length,
    evidence: Object.values(JSON.parse(localStorage.getItem('tach-tra-cuoi-cung-v1')).evidence).filter(Boolean).length,
    solved: JSON.parse(localStorage.getItem('tach-tra-cuoi-cung-v1')).deductionSolved.length,
    ending: !!JSON.parse(localStorage.getItem('tach-tra-cuoi-cung-v1')).endedAt }));
  check(finale.scenes === 10 && finale.evidence === 13 && finale.solved === 4 && finale.ending, 'Continuous real save contains 10 scenes, 13 evidence, four deductions and a valid ending');

  if (failures.length || httpFailures.length || aborted.length) throw new Error(JSON.stringify({ failures, httpFailures, aborted }, null, 2));
  console.log(JSON.stringify({ result: 'PASS', checks, screenshotDir, httpFailures, failures, aborted, finalSave: finale }, null, 2));
  await context.close();
} finally {
  await browser.close();
}
