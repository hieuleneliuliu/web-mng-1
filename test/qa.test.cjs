const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const context = { window: {} };
vm.runInNewContext(read('assets/data.js'), context);
const data = context.window.GAME_DATA;

test('Nội dung vụ án giữ đúng quy mô và đáp án chuẩn', () => {
  assert.equal(Object.keys(data.evidence).length, 13);
  assert.equal(data.scenes.length, 10);
  assert.equal(data.suspects.length, 4);
  assert.equal(data.suspects.reduce((n, s) => n + s.topics.length, 0), 20);
  assert.equal(data.deductions.length, 4);
  assert.equal(data.accusation.correct.killer, 'bao');
  assert.equal(data.boardConnections.length, 7);
});

test('Mọi tham chiếu vật chứng và liên kết suy luận đều hợp lệ', () => {
  for (const scene of data.scenes) for (const id of scene.evidence || []) assert.ok(data.evidence[id], `${scene.id} -> ${id}`);
  for (const suspect of data.suspects) for (const topic of suspect.topics) {
    for (const id of topic.requiresEvidence || []) assert.ok(typeof id === 'string', `${topic.id} có điều kiện hợp lệ`);
    if (topic.grantsEvidence) assert.ok(data.evidence[topic.grantsEvidence], `${topic.id} cấp ${topic.grantsEvidence}`);
  }
  assert.equal(new Set(data.boardConnections.map(link => link.id)).size, data.boardConnections.length, 'mã liên kết phải duy nhất');
  for (const link of data.boardConnections) {
    assert.ok(data.evidence[link.a] && data.evidence[link.b], `${link.id} cần hai vật chứng tồn tại`);
    assert.notEqual(link.a, link.b, `${link.id} phải nối hai vật chứng khác nhau`);
    assert.ok(link.label && link.insight, `${link.id} cần nội dung giải thích`);
  }
  for (const deduction of data.deductions) {
    assert.ok(deduction.options.length > 1, `${deduction.id} cần nhiều lựa chọn`);
    assert.equal(deduction.options.filter(option => option.correct).length, 1, `${deduction.id} phải có đúng một đáp án đúng`);
    for (const id of deduction.evidenceRefs || []) assert.ok(data.evidence[id], `${deduction.id} tham chiếu ${id}`);
  }
});

test('Tài nguyên hình, tiếng và phông chữ cục bộ đều tồn tại', () => {
  const app = read('assets/app.js'), html = read('index.html'), css = read('assets/style.css');
  const refs = new Set();
  for (const text of [app, html]) for (const match of text.matchAll(/assets\/(?:images|audio|fonts)\/[A-Za-z0-9_./-]+\.(?:jpg|png|webp|wav|woff2)/g)) refs.add(match[0]);
  for (const match of css.matchAll(/url\(["']?([^"')]+\.(?:jpg|png|webp|wav|woff2))["']?\)/g)) if (!match[1].startsWith('data:')) refs.add(path.posix.normalize(path.posix.join('assets', match[1])));
  for (const ref of refs) assert.ok(fs.existsSync(path.join(root, ref)), `thiếu ${ref}`);
});

test('Bộ chân dung hồ sơ có đủ bốn nghi phạm và nạn nhân, dùng đường dẫn cục bộ', () => {
  const characters = path.join(root, 'assets/images/characters');
  for (const id of ['mai', 'linh', 'bao', 'tuan', 'phuc']) assert.ok(fs.existsSync(path.join(characters, `${id}.jpg`)), `thiếu chân dung ${id}`);
  const landing = read('src/components/LandingPage.tsx');
  const portrait = read('src/components/CharacterPortraitGallery.tsx');
  assert.match(landing, /caseData\.suspects\.map/);
  assert.match(landing, /id:'phuc'/);
  assert.match(portrait, /showModal\(\)/);
  assert.match(portrait, /onClose/);
});

test('Thương hiệu, lưu tiến trình và nội dung vẫn thuộc vụ án Tách Trà', () => {
  const html = read('index.html') + read('src/components/LandingPage.tsx');
  const app = read('assets/app.js');
  assert.match(html, /CREATED FOR HIMORIE/);
  assert.match(html, /CREATED BY xer0n\./);
  assert.match(html, /CRE — CREATIVE DEVELOPMENT/);
  assert.match(read('src/game/state.ts'), /tach-tra-cuoi-cung-v1/);
  assert.doesNotMatch(`${html}\n${app}\n${read('assets/data.js')}`, /Nguyễn Minh Khải|Ngõ 17|Căn phòng số 04/);
});

test('Một React root thống nhất quản lý giao diện và renderer scene/sidebar cũ đã bỏ', () => {
  const main = read('src/main.tsx'), app = read('assets/app.js'), html = read('index.html');
  assert.equal((main.match(/createRoot\(/g) || []).length, 1);
  assert.doesNotMatch(main, /createPortal/);
  assert.match(main, /HeaderControls/);
  assert.match(main, /InvestigationSidebar/);
  assert.match(main, /SceneViewer/);
  assert.doesNotMatch(app, /function renderHotspots\s*\(/);
  assert.doesNotMatch(app, /function renderSceneDetail\s*\(/);
  assert.doesNotMatch(app, /function renderEvidenceGrid\s*\(/);
  const components = fs.readdirSync(path.join(root,'src/components')).filter(name=>name.endsWith('.tsx')).map(name=>read(`src/components/${name}`)).join('\\n');
  assert.doesNotMatch(app, /tachTra\w+Snapshot|function (?:scene|sidebar|interrogation|deduction|accusation|ending)Snapshot/);
  assert.doesNotMatch(components, /useRuntimeSnapshot|window\.tachTra\w+Snapshot|window\.GAME_DATA/);
  assert.doesNotMatch(app, /case:(?:start|continue|restart|view-enter|scene-select|ask-topic|accusation-submit|deduction-check|board-link)/);
  assert.match(app,/case:audio-sfx/);
  assert.match(main, /createRoot/);
  assert.match(main, /state\.view/);
  assert.match(main, /data=\{caseData\}/);
  assert.match(html, /id="reactAppShellRoot"/);
  assert.doesNotMatch(html, /id="(?:headerReactRoot|sidebarReactRoot|sceneView|interrogateView|boardView|deductionView|accuseView|endingView)"/);
});

test('assets/app.js phân tích cú pháp mô-đun JavaScript thành công', () => execFileSync(process.execPath, ['--check', path.join(root, 'assets/app.js')]));
test('assets/data.js giữ cú pháp JavaScript legacy hợp lệ', () => execFileSync(process.execPath, ['--check', path.join(root, 'assets/data.js')]));

test('Audio engine can retry after transient startup failure and cleans partial context', async () => {
  const handlers = {};
  let fetchCount = 0, contexts = 0, closes = 0;
  class FakeAudioContext {
    constructor() { contexts++; this.currentTime = 0; this.destination = {}; }
    createGain() { return { gain: { cancelScheduledValues() {}, setTargetAtTime() {} }, connect() {}, disconnect() {} }; }
    createBufferSource() { return { connect() {}, start() {}, stop() {}, disconnect() {} }; }
    async resume() {}
    async close() { closes++; }
    async decodeAudioData() { return {}; }
  }
  const sandbox = {
    window: { AudioContext: FakeAudioContext, addEventListener: (name, fn) => { handlers[name] = fn; } },
    document: { addEventListener() {}, getElementById: () => ({ value: '70' }) },
    localStorage: { getItem: () => null, setItem() {} },
    fetch: async () => {
      fetchCount++;
      if (fetchCount <= 3) return { ok: false, status: 503 };
      return { ok: true, arrayBuffer: async () => new ArrayBuffer(8) };
    },
    console: { warn() {} }, setTimeout, clearTimeout, Date, Promise,
  };
  vm.runInNewContext(read('assets/app.js'), sandbox);
  handlers['case:audio-init']();
  await new Promise(resolve => setTimeout(resolve, 10));
  assert.equal(fetchCount, 3, 'first attempt requests three audio loops and receives temporary failures');
  handlers['case:audio-init']();
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(fetchCount, 6, 'a later explicit init retries all three audio loops');
  assert.equal(contexts, 2, 'retry creates a fresh AudioContext');
  assert.equal(closes, 1, 'failed context is closed before retry');
});
