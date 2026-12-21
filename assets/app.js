(function () {
  "use strict";
  var DATA = window.GAME_DATA;
  var SAVE_KEY = "tach-tra-cuoi-cung-v1";
  var CORE_EVIDENCE = ["bodyReport", "labTea", "ledger", "memo", "cabinetLog", "phoneLog", "camera", "glove", "windowMark"];
  var CORE_SCENES = ["body", "tea", "ledger", "cabinet", "phone", "cameraBox", "trash", "window"];

  function defaultState() {
    return {
      started: false,
      startedAt: null,
      endedAt: null,
      view: "intro",
      selectedScene: null,
      currentSuspect: "mai",
      sceneFound: {},
      evidence: {},
      evidenceSeen: {},
      topicsDone: {},
      flags: {},
      transcripts: {},
      deductionSolved: [],
      accuseSel: {},
      stats: { deductionWrong: 0, finalWrong: 0, lockedClicks: 0 },
      log: []
    };
  }

  var state = defaultState();
  try {
    var raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") state = Object.assign(defaultState(), parsed);
    }
  } catch (e) { /* ignore corrupt save */ }

  var deductionSelection = null;
  var deductionFeedback = null;
  var justSolvedDeduction = null;
  var toastTimer = null;

  var showLandingBoot = !state.started || !state.endedAt;
  var justGrantedEvidence = [];

  /* ---------- Visual assets (redesign layer; gameplay data unchanged) ---------- */
  var IMG_ROOT = "assets/images/";
  var SUSPECT_IMG = {
    mai: IMG_ROOT + "characters/mai.jpg",
    linh: IMG_ROOT + "characters/linh.jpg",
    bao: IMG_ROOT + "characters/bao.jpg",
    tuan: IMG_ROOT + "characters/tuan.jpg"
  };
  var EVIDENCE_IMG = {
    bodyReport: IMG_ROOT + "evidence/body-report.jpg",
    labTea: IMG_ROOT + "evidence/lab-tea.jpg",
    fingerprint: IMG_ROOT + "evidence/fingerprint.jpg",
    cupShelf: IMG_ROOT + "evidence/cup-shelf.jpg",
    ledger: IMG_ROOT + "evidence/ledger.jpg",
    memo: IMG_ROOT + "evidence/memo.jpg",
    cabinetLog: IMG_ROOT + "evidence/cabinet-log.jpg",
    phoneLog: IMG_ROOT + "evidence/phone-log.jpg",
    camera: IMG_ROOT + "evidence/camera.jpg",
    glove: IMG_ROOT + "evidence/glove.jpg",
    windowMark: IMG_ROOT + "evidence/window-mark.jpg",
    cafeBill: IMG_ROOT + "evidence/cafe-bill.jpg",
    shiftLog: IMG_ROOT + "evidence/shift-log.jpg"
  };
  var SCENE_CLOSEUP = {
    body: IMG_ROOT + "scenes/closeups/body-desk.jpg",
    tea: IMG_ROOT + "evidence/lab-tea.jpg",
    ledger: IMG_ROOT + "evidence/ledger.jpg",
    phone: IMG_ROOT + "evidence/phone-log.jpg",
    cabinet: IMG_ROOT + "evidence/cabinet-log.jpg",
    shelf: IMG_ROOT + "evidence/cup-shelf.jpg",
    window: IMG_ROOT + "evidence/window-mark.jpg",
    cameraBox: IMG_ROOT + "evidence/camera.jpg",
    trash: IMG_ROOT + "evidence/glove.jpg",
    safe: IMG_ROOT + "scenes/closeups/safe.jpg"
  };
  /* Hotspot positions matched to the generated wide scene photograph. */
  var HOTSPOT_POS = {
    body: [56, 72], tea: [62, 54], ledger: [49, 57], phone: [41, 55],
    cabinet: [31, 36], shelf: [5, 64], window: [78, 27], cameraBox: [55, 22],
    trash: [12, 84], safe: [84, 63]
  };
  function evidenceImg(id) { return EVIDENCE_IMG[id] || (IMG_ROOT + "scenes/pharmacy-room-wide.jpg"); }
  function evidenceCode(id) {
    var idx = Object.keys(DATA.evidence).indexOf(id);
    return "EV-" + String(idx + 1).padStart(2, "0");
  }
  function evidenceSource(id) {
    var sc = DATA.scenes.find(function (x) { return (x.evidence || []).indexOf(id) >= 0; });
    if (sc) return "Hiện trường: " + sc.label;
    for (var i = 0; i < DATA.suspects.length; i++) {
      var su = DATA.suspects[i];
      for (var j = 0; j < su.topics.length; j++) {
        if (su.topics[j].grantsEvidence === id) return "Lời khai của " + su.name + " trong phòng thẩm vấn";
      }
    }
    return "Hồ sơ vụ án";
  }

  /* ---------- Audio engine: local original synthesized assets, no autoplay ---------- */
  var AudioEngine = {
    ready: false, muted: false, sceneView: "scene", els: {},
    safePlay: function (el) { try { var pr = el.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} },
    vol: function (id, def) { var el = document.getElementById(id); var v = el ? parseInt(el.value, 10) : def; return isNaN(v) ? def / 100 : v / 100; },
    apply: function () {
      if (!this.ready) return;
      var m = this.muted ? 0 : this.vol("volMaster", 80);
      var mus = m * this.vol("volMusic", 55);
      var amb = m * this.vol("volAmbience", 60);
      var ambMap = { scene: [0.55, 0.95], interrogate: [1, 0.08], deduction: [0.8, 0.15], accuse: [0.7, 0.1], ending: [0.5, 0.35], intro: [0.65, 0.5] };
      var pair = ambMap[this.sceneView] || [0.8, 0.3];
      try {
        if (this.els.music) this.els.music.volume = Math.min(1, mus);
        if (this.els.room) this.els.room.volume = Math.min(1, amb * pair[0]);
        if (this.els.rain) this.els.rain.volume = Math.min(1, amb * pair[1]);
      } catch (e) {}
    },
    init: function () {
      if (this.ready || typeof Audio === "undefined") return;
      try {
        this.els.music = new Audio("assets/audio/music-noir.wav");
        this.els.room = new Audio("assets/audio/ambience-room.wav");
        this.els.rain = new Audio("assets/audio/ambience-rain.wav");
        [this.els.music, this.els.room, this.els.rain].forEach(function (el) { el.loop = true; el.preload = "auto"; });
        this.ready = true;
        this.safePlay(this.els.music); this.safePlay(this.els.room); this.safePlay(this.els.rain);
        this.apply();
      } catch (e) { this.ready = false; }
    },
    setScene: function (view) { this.sceneView = view; this.apply(); },
    stopAll: function () {
      var els = this.els;
      [els.music, els.room, els.rain].forEach(function (el) { try { if (el) { el.pause(); el.currentTime = 0; } } catch (e) {} });
    },
    sfx: function (name) {
      if (!this.ready || this.muted) return;
      var files = { paper: "assets/audio/sfx-paper.wav", thock: "assets/audio/sfx-thock.wav", camera: "assets/audio/sfx-camera.wav", sting: "assets/audio/sfx-sting.wav", wrong: "assets/audio/sfx-wrong.wav" };
      if (!files[name]) return;
      try {
        var el = new Audio(files[name]);
        el.volume = Math.min(1, this.vol("volMaster", 80) * this.vol("volSfx", 75));
        this.safePlay(el);
      } catch (e) {}
    }
  };
  function initAudio() { AudioEngine.init(); }
  function playSfx(name) { AudioEngine.sfx(name); }
  (function landingParallax() {
    try {
      var panel = document.getElementById("introPanel");
      var bg = panel ? panel.querySelector(".intro-bg") : null;
      if (!panel || !bg) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      panel.addEventListener("pointermove", function (e) {
        try {
          var r = panel.getBoundingClientRect();
          var x = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
          var y = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
          bg.style.transform = "scale(1.07) translate(" + (x * -10).toFixed(1) + "px," + (y * -7).toFixed(1) + "px)";
        } catch (err) {}
      });
      panel.addEventListener("pointerleave", function () { bg.style.transform = "scale(1.06)"; });
    } catch (e) {}
  })();
  (function bindAudioPanel() {
    var btn = document.getElementById("audioBtn"), panel = document.getElementById("audioPanel");
    if (btn && panel) btn.addEventListener("click", function () {
      initAudio();
      var opening = panel.classList.contains("hidden");
      panel.classList.toggle("hidden", !opening);
      btn.setAttribute("aria-expanded", opening ? "true" : "false");
    });
    var AUDIO_PREFS_KEY = "tach-tra-audio-v1";
    function saveAudioPrefs() {
      try {
        var prefs = { muted: AudioEngine.muted };
        ["volMaster", "volMusic", "volAmbience", "volSfx"].forEach(function (id) { var el = document.getElementById(id); prefs[id] = el ? el.value : null; });
        localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(prefs));
      } catch (e) {}
    }
    try {
      var savedPrefs = JSON.parse(localStorage.getItem(AUDIO_PREFS_KEY) || "null");
      if (savedPrefs) {
        ["volMaster", "volMusic", "volAmbience", "volSfx"].forEach(function (id) { var el = document.getElementById(id); if (el && savedPrefs[id] !== null && savedPrefs[id] !== undefined) el.value = savedPrefs[id]; });
        AudioEngine.muted = !!savedPrefs.muted;
      }
    } catch (e) {}
    ["volMaster", "volMusic", "volAmbience", "volSfx"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", function () { AudioEngine.apply(); saveAudioPrefs(); });
    });
    var mute = document.getElementById("muteAudio");
    if (mute && AudioEngine.muted) mute.textContent = "Bật tiếng";
    if (mute) mute.addEventListener("click", function () {
      AudioEngine.muted = !AudioEngine.muted;
      mute.textContent = AudioEngine.muted ? "Bật tiếng" : "Tắt tiếng";
      AudioEngine.apply(); saveAudioPrefs();
    });
  })();


  function $(id) { return document.getElementById(id); }
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function elapsedSeconds() {
    if (!state.startedAt) return 0;
    var end = state.endedAt || Date.now();
    return Math.max(0, Math.floor((end - state.startedAt) / 1000));
  }
  function fmtTime(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    function p(n) { return String(n).padStart(2, "0"); }
    return h > 0 ? h + ":" + p(m) + ":" + p(s) : p(m) + ":" + p(s);
  }
  function logEvent(type, detail) {
    state.log.push({ atSecond: elapsedSeconds(), wallTime: new Date().toISOString(), type: type, detail: detail });
  }
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.add("hidden"); }, 4200);
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function hasEvidence(id) { return !!state.evidence[id]; }
  function grantEvidence(id, silent) {
    if (!DATA.evidence[id] || state.evidence[id]) return false;
    state.evidence[id] = true;
    justGrantedEvidence.push(id);
    logEvent("evidence", DATA.evidence[id].name);
    if (!silent) toast("Thu thập được vật chứng: " + DATA.evidence[id].name);
    return true;
  }
  function suspectById(id) {
    return DATA.suspects.find(function (s) { return s.id === id; });
  }
  function topicById(suspect, topicId) {
    return suspect.topics.find(function (t) { return t.id === topicId; });
  }
  function isTopicLocked(topic) {
    return topic.requiresEvidence && !hasEvidence(topic.requiresEvidence);
  }
  function topicsDoneCount(suspect) {
    return suspect.topics.filter(function (t) { return state.topicsDone[t.id]; }).length;
  }

  /* ---------- Navigation ---------- */
  function setView(view) {
    if (!state.started) {
      toast("Hãy bấm “Mở hồ sơ & vào hiện trường” để bắt đầu cuộc điều tra.");
      return;
    }
    state.view = view;
    showLandingBoot = false;
    initAudio(); AudioEngine.setScene(view);
    save();
    render();
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {}
  }
  document.querySelectorAll("[data-nav]").forEach(function (btn) {
    btn.addEventListener("click", function () { setView(btn.getAttribute("data-nav")); });
  });

  /* ---------- Intro / restart ---------- */
  $("startBtn").addEventListener("click", function () {
    if (!state.started) {
      state.started = true;
      state.startedAt = Date.now();
      logEvent("game_start", "Mở hồ sơ vụ án (save trắng)");
      toast("Cuộc điều tra bắt đầu. Không có giới hạn thời gian — hãy khám hiện trường trước.");
    }
    state.view = (state.view && state.view !== "intro") ? state.view : "scene";
    showLandingBoot = false;
    initAudio(); AudioEngine.setScene(state.view);
    save(); render();
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {}
  });
  var continueBtnEl = document.getElementById("continueBtn");
  if (continueBtnEl) continueBtnEl.addEventListener("click", function () {
    initAudio();
    if (!state.started) { var sb = document.getElementById("startBtn"); if (sb) sb.click(); return; }
    setView(state.view && state.view !== "intro" ? state.view : "scene");
  });
  $("restartBtn").addEventListener("click", function () {
    if (confirm("Xóa toàn bộ tiến trình hiện tại và chơi lại từ save trắng? (Hành động này cũng dùng để bắt đầu một lượt playtest mới.)")) {
      try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
      state = defaultState();
      deductionSelection = null; deductionFeedback = null; justSolvedDeduction = null;
      justGrantedEvidence = []; showLandingBoot = true;
      try { AudioEngine.stopAll(); } catch (e) {}
      save(); render();
      toast("Đã xóa save. Bấm “Mở hồ sơ” để bắt đầu lượt chơi mới.");
    }
  });

  /* ---------- Scene ---------- */
  function renderHotspots() {
    var wrap = $("hotspots");
    wrap.innerHTML = "";
    DATA.scenes.forEach(function (sc, i) {
      var b = document.createElement("button");
      b.type = "button";
      var pos = HOTSPOT_POS[sc.id] || [sc.x, sc.y];
      b.className = "hotspot" + (state.sceneFound[sc.id] ? " found" : "") + (state.selectedScene === sc.id ? " selected" : "");
      b.style.left = pos[0] + "%";
      b.style.top = pos[1] + "%";
      b.textContent = state.sceneFound[sc.id] ? (i + 1) : (i + 1);
      b.title = sc.label;
      b.setAttribute("aria-label", "Khám: " + sc.label);
      b.setAttribute("data-label", sc.label);
      b.addEventListener("click", function () { examineScene(sc.id); });
      wrap.appendChild(b);
    });
    var n = Object.keys(state.sceneFound).length;
    $("sceneProgress").textContent = n + "/" + DATA.scenes.length;
  }
  function examineScene(id) {
    var sc = DATA.scenes.find(function (s) { return s.id === id; });
    if (!sc) return;
    var first = !state.sceneFound[id];
    state.sceneFound[id] = true;
    state.selectedScene = id;
    if (first) {
      logEvent("scene_examined", sc.label);
      (sc.evidence || []).forEach(function (eid) { grantEvidence(eid, true); });
      var names = (sc.evidence || []).map(function (eid) { return DATA.evidence[eid] ? DATA.evidence[eid].name : eid; });
      if (names.length) toast("Đã khám “" + sc.label + "” — thu thập: " + names.join(", "));
      else toast("Đã khám “" + sc.label + "”.");
    }
    if (first) playSfx(id === "cameraBox" ? "camera" : "thock");
    else playSfx("paper");
    save(); renderSceneDetail(); renderSidebar(); renderHotspots(); applySceneZoom();
  }
  function applySceneZoom() {
    var t = $("sceneTransform"), r = $("sceneResetBtn");
    var sc = DATA.scenes.find(function (s) { return s.id === state.selectedScene; });
    if (!t || !sc || !state.selectedScene) { if (t) t.classList.remove("zoomed"); if (r) r.classList.add("hidden"); return; }
    var pos = HOTSPOT_POS[sc.id] || [sc.x, sc.y];
    t.style.transformOrigin = pos[0] + "% " + pos[1] + "%";
    t.classList.add("zoomed");
    if (r) r.classList.remove("hidden");
  }
  var sceneResetEl = document.getElementById("sceneResetBtn");
  if (sceneResetEl) sceneResetEl.addEventListener("click", function () {
    var t = $("sceneTransform"); if (t) t.classList.remove("zoomed");
    sceneResetEl.classList.add("hidden"); playSfx("paper");
  });
  function renderSceneDetail() {
    var box = $("sceneDetail");
    var sc = DATA.scenes.find(function (s) { return s.id === state.selectedScene; });
    if (!sc) {
      box.classList.remove("has-inspector");
      box.innerHTML = '<p class="empty-note">Chọn một điểm đánh dấu để bắt đầu khám xét. Cảnh sát đã phong tỏa hiện trường; thi thể được đưa đi khám nghiệm, nhưng phòng vẫn giữ nguyên như đêm qua.</p>';
      return;
    }
    box.classList.add("has-inspector");
    var img = SCENE_CLOSEUP[sc.id] || (IMG_ROOT + "scenes/pharmacy-room-wide.jpg");
    var html = '<div class="inspector-media"><img src="' + img + '" alt="' + escapeHtml(sc.label) + '"><span class="inspector-tag">KHẢO SÁT GẦN</span></div><div class="inspector-body">';
    html += '<p class="kicker">Inspector · Hiện trường</p><h3>' + escapeHtml(sc.title) + "</h3>";
    sc.body.forEach(function (p) { html += "<p>" + escapeHtml(p) + "</p>"; });
    html += '<div class="finding-box"><b>Kết luận tại chỗ:</b> ' + sc.finding + "</div>";
    if (sc.evidence && sc.evidence.length) {
      html += '<div class="evidence-alert"><strong>Đưa vào túi vật chứng:</strong>';
      sc.evidence.forEach(function (eid) {
        var ev = DATA.evidence[eid];
        if (ev) html += '<button type="button" class="ev-chip" data-evidence="' + eid + '"><img src="' + evidenceImg(eid) + '" alt=""><span>' + evidenceCode(eid) + " · " + escapeHtml(ev.name) + "</span></button>";
      });
      html += "</div>";
    }
    html += "</div>";
    box.innerHTML = html;
    box.querySelectorAll("[data-evidence]").forEach(function (b) {
      b.addEventListener("click", function () { openEvidence(b.getAttribute("data-evidence")); });
    });
  }

  /* ---------- Interrogation ---------- */
  function renderSuspects() {
    var wrap = $("suspectCards");
    wrap.innerHTML = "";
    DATA.suspects.forEach(function (su) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "suspect-card" + (state.currentSuspect === su.id ? " selected" : "") + (topicsDoneCount(su) > 0 ? " done-talk" : "");
      card.innerHTML =
        '<span class="suspect-photo-wrap"><img class="suspect-photo" src="' + SUSPECT_IMG[su.id] + '" alt="Chân dung ' + escapeHtml(su.name) + '"><span class="suspect-live">HỒ SƠ NHÂN VẬT</span></span>' +
        '<span class="suspect-meta"><h3>' + escapeHtml(su.name) + "</h3>" +
        '<span class="role">' + escapeHtml(su.role) + "</span>" +
        '<span class="mini-stat">ĐÃ HỎI ' + topicsDoneCount(su) + "/" + su.topics.length + " CHỦ ĐỀ</span></span>";
      card.addEventListener("click", function () {
        state.currentSuspect = su.id;
        playSfx("paper");
        logEvent("suspect_selected", su.name);
        save(); renderInterrogation();
      });
      wrap.appendChild(card);
    });
  }
  function appendTranscript(suspectId, entries) {
    if (!state.transcripts[suspectId]) state.transcripts[suspectId] = [];
    entries.forEach(function (e) { state.transcripts[suspectId].push(e); });
  }
  function renderDialogue() {
    var log = $("dialogueLog");
    var su = suspectById(state.currentSuspect);
    var html = "";
    var spot = document.getElementById("suspectSpotlight");
    if (spot) spot.innerHTML = '<img class="spot-photo" src="' + SUSPECT_IMG[su.id] + '" alt="Chân dung ' + escapeHtml(su.name) + '"><div class="spot-info"><p class="kicker">Đang thẩm vấn</p><h3>' + escapeHtml(su.name) + '</h3><span class="role">' + escapeHtml(su.role) + "</span><p>" + escapeHtml(su.summary) + '</p><div class="spot-progress">TIẾN ĐỘ HỎI ĐÁP · ' + topicsDoneCount(su) + "/" + su.topics.length + " CHỦ ĐỀ</div></div>";
    var tr = state.transcripts[su.id] || [];
    if (!tr.length) {
      html += '<div class="dialogue-entry narrator"><p>Chọn một chủ đề bên dưới để bắt đầu thẩm vấn.</p></div>';
    }
    tr.forEach(function (e) {
      if (e.w === "heading") {
        html += '<div class="dialogue-entry topic-heading' + (e.present ? " confront" : "") + '">' + escapeHtml(e.t) + "</div>";
      } else if (e.w === "you") {
        html += '<div class="dialogue-entry you"><span class="speaker">Điều tra viên (bạn)</span><p>' + escapeHtml(e.t) + "</p></div>";
      } else if (e.w === "narrator") {
        html += '<div class="dialogue-entry narrator"><p>' + escapeHtml(e.t) + "</p></div>";
      } else {
        html += '<div class="dialogue-entry suspect"><span class="speaker">' + escapeHtml(su.name.split(" ").slice(-1)[0]) + '</span><p>' + escapeHtml(e.t) + "</p></div>";
      }
    });
    log.innerHTML = html;
    log.scrollTop = log.scrollHeight;
  }
  function renderTopicButtons() {
    var su = suspectById(state.currentSuspect);
    var askWrap = $("topicButtons"), presentWrap = $("presentButtons");
    askWrap.innerHTML = ""; presentWrap.innerHTML = "";
    su.topics.forEach(function (topic) {
      var btn = document.createElement("button");
      btn.type = "button";
      var done = !!state.topicsDone[topic.id];
      var locked = isTopicLocked(topic) && !done;
      btn.className = "topic-btn" + (done ? " done" : "") + (locked ? " locked" : "") + (topic.present ? " present" : "");
      btn.textContent = (done ? "✓ " : locked ? "[KHÓA] " : topic.present ? "ĐỐI CHẤT · " : "") + topic.label;
      btn.disabled = done;
      btn.addEventListener("click", function () { askTopic(su, topic); });
      (topic.present ? presentWrap : askWrap).appendChild(btn);
    });
    // hint for present buttons
    var hint = $("presentHint");
    var nextLocked = su.topics.filter(function (t) { return t.present && isTopicLocked(t) && !state.topicsDone[t.id]; })[0];
    if (nextLocked) hint.textContent = "Bằng chứng còn thiếu để đối chất sâu: " + (nextLocked.lockedHint || "");
    else if (su.topics.some(function (t) { return t.present && state.topicsDone[t.id]; })) hint.textContent = "Đã đối chất bằng các vật chứng hiện có. Mỗi mâu thuẫn mới đều mở thêm một hướng suy luận.";
    else hint.textContent = "Khám hiện trường để thu thập vật chứng, rồi quay lại đây đưa bằng chứng cho từng người.";
  }
  function askTopic(su, topic) {
    if (state.topicsDone[topic.id]) return;
    if (isTopicLocked(topic)) {
      state.stats.lockedClicks++;
      logEvent("locked_topic", topic.label);
      toast("Chưa thể hỏi chủ đề này. " + (topic.lockedHint || "Hãy tìm thêm vật chứng liên quan ở hiện trường."));
      save();
      return;
    }
    initAudio();
    appendTranscript(su.id, [{ w: "heading", t: topic.label, present: !!topic.present }].concat(topic.responses));
    state.topicsDone[topic.id] = true;
    if (topic.flag) state.flags[topic.flag] = true;
    if (topic.grantsEvidence) grantEvidence(topic.grantsEvidence, true);
    logEvent(topic.present ? "confrontation" : "interrogation", su.name + " — " + topic.label);
    playSfx(topic.present ? "sting" : "paper");
    save();
    renderInterrogation(); renderSidebar();
    if (topic.grantsEvidence && DATA.evidence[topic.grantsEvidence]) {
      toast("Thu thập được vật chứng từ lời khai: " + DATA.evidence[topic.grantsEvidence].name);
    }
    var log = $("dialogueLog");
    setTimeout(function () { log.scrollTop = log.scrollHeight; }, 30);
  }
  function renderInterrogation() {
    renderSuspects(); renderDialogue(); renderTopicButtons();
  }

  /* ---------- Sidebar ---------- */
  function gateChecks() {
    var sceneCoreHit = CORE_SCENES.filter(function (id) { return state.sceneFound[id]; }).length;
    var evHit = CORE_EVIDENCE.filter(function (id) { return state.evidence[id]; }).length;
    var confrontHit = ["baoReturned", "baoMotiveAdmitted", "tuanInvoiceDone", "maiSecret"].filter(function (f) { return state.flags[f]; }).length;
    return [
      { label: "Khám hiện trường (" + Object.keys(state.sceneFound).length + "/" + DATA.scenes.length + " điểm)", done: sceneCoreHit === CORE_SCENES.length, hint: nextSceneHint() },
      { label: "Thu thập vật chứng then chốt (" + evHit + "/" + CORE_EVIDENCE.length + ")", done: evHit === CORE_EVIDENCE.length, hint: nextEvidenceHint() },
      { label: "Thẩm vấn cả bốn nghi phạm", done: !!state.flags.maiTeaDone && hasEvidence("shiftLog") && hasEvidence("cafeBill"), hint: "Hỏi bà Mai cách pha trà, xin Linh bằng chứng ca trực bệnh viện, xin Tuấn bằng chứng ngoại phạm ở quán café." },
      { label: "Đối chất các mâu thuẫn then chốt (" + confrontHit + "/4)", done: confrontHit >= 3 && !!state.flags.baoReturned, hint: "Đưa giấy kiểm kê cho Bảo, ảnh camera cho Bảo, hóa đơn giả cho Tuấn. Đối chất bà Mai khi đã có giấy kiểm kê." },
      { label: "Giải bảng suy luận (" + state.deductionSolved.length + "/4 câu hỏi)", done: state.deductionSolved.length === DATA.deductions.length, hint: "Mở mục “Suy luận” khi đã đủ bằng chứng và lời đối chất." },
      { label: "Đưa ra kết luận cuối cùng", done: !!state.endedAt, hint: "Buộc tội đúng người, đúng cách thức, đúng động cơ." }
    ];
  }
  function nextSceneHint() {
    var next = DATA.scenes.find(function (s) { return CORE_SCENES.indexOf(s.id) >= 0 && !state.sceneFound[s.id]; });
    return next ? "Tiếp theo hãy khám: " + next.label + "." : "Đã khám đủ các điểm then chốt của hiện trường.";
  }
  function nextEvidenceHint() {
    var next = CORE_EVIDENCE.find(function (id) { return !state.evidence[id]; });
    if (!next) return "Đã đủ vật chứng then chốt.";
    var names = { bodyReport: "bàn làm việc (pháp y)", labTea: "tách trà & ấm sâm", ledger: "sổ quỹ trên bàn", memo: "giấy kiểm kê trong sổ quỹ", cabinetLog: "tủ thuốc độc", phoneLog: "điện thoại bàn", camera: "đầu ghi camera", glove: "thùng rác hẻm sau", windowMark: "cửa sổ phòng bào chế" };
    return "Còn thiếu chứng cứ từ: " + (names[next] || next) + ".";
  }
  function renderObjectives() {
    var wrap = $("objectives");
    var checks = gateChecks();
    var nextMarked = false;
    wrap.innerHTML = "";
    checks.forEach(function (c) {
      var div = document.createElement("div");
      var isNext = !c.done && !nextMarked;
      if (isNext) nextMarked = true;
      div.className = "objective" + (c.done ? " done" : "") + (isNext ? " next" : "");
      div.innerHTML = '<span class="box">' + (c.done ? "✓" : "") + "</span><span>" + escapeHtml(c.label) + (isNext && c.hint ? '<span class="hint">' + escapeHtml(c.hint) + "</span>" : "") + "</span>";
      wrap.appendChild(div);
    });
    // overall progress
    var totalTopics = DATA.suspects.reduce(function (a, s) { return a + s.topics.length; }, 0);
    var doneTopics = Object.keys(state.topicsDone).length;
    var total = DATA.scenes.length + Object.keys(DATA.evidence).length + totalTopics + DATA.deductions.length + 1;
    var got = Object.keys(state.sceneFound).length + Object.keys(state.evidence).length + doneTopics + state.deductionSolved.length + (state.endedAt ? 1 : 0);
    var pct = Math.min(100, Math.round(got / total * 100));
    $("overallBar").style.width = pct + "%";
    $("overallText").textContent = state.endedAt ? "Vụ án đã khép lại. Cảm ơn bạn đã điều tra đến cùng."
      : !state.started ? "Hãy bắt đầu khám hiện trường."
      : "Tiến độ điều tra khoảng " + pct + "%. Hoàn thành từng mục tiêu trong sổ tay để mở bảng suy luận.";
  }
  function renderTimelineMini() {
    var wrap = $("timelineMini");
    wrap.innerHTML = "";
    DATA.timeline.forEach(function (tl) {
      var unlocked = false;
      if (tl.requiresEvidence && hasEvidence(tl.requiresEvidence)) unlocked = true;
      if (tl.flag && state.flags[tl.flag]) unlocked = true;
      if (!tl.requiresEvidence && !tl.flag) unlocked = true;
      var div = document.createElement("div");
      div.className = "tl-item " + (unlocked ? "unlocked" : "locked");
      div.innerHTML = "<b>" + escapeHtml(tl.time) + "</b><span>" + escapeHtml(unlocked ? tl.text : "Chưa đủ dữ kiện để xác minh mốc thời gian này…") + "</span>";
      wrap.appendChild(div);
    });
  }
  function renderEvidenceGrid() {
    var wrap = $("evidenceGrid");
    wrap.innerHTML = "";
    var owned = Object.keys(DATA.evidence).filter(function (id) { return state.evidence[id]; });
    if (!owned.length) {
      wrap.innerHTML = '<p class="mini-hint" style="grid-column:1/-1">Túi vật chứng trống. Hãy khám các điểm đánh dấu ở hiện trường.</p>';
      return;
    }
    if (!state.evidenceSeen) state.evidenceSeen = {};
    var kindOf = {
      bodyReport: "document", memo: "document", ledger: "document", phoneLog: "document", cafeBill: "document", shiftLog: "document",
      fingerprint: "forensic", camera: "forensic", windowMark: "forensic", glove: "forensic",
      labTea: "object", cupShelf: "object", cabinetLog: "object"
    };
    var groupOrder = ["Pháp y", "Xét nghiệm", "Hiện trường", "Thẩm vấn"];
    groupOrder.forEach(function (cat) {
      var ids = owned.filter(function (id) { return DATA.evidence[id].category === cat; });
      if (!ids.length) return;
      var title = document.createElement("div");
      title.className = "ev-group-title";
      title.textContent = cat;
      wrap.appendChild(title);
      ids.forEach(function (id) {
        var ev = DATA.evidence[id];
        var isNew = !state.evidenceSeen[id];
        var b = document.createElement("button");
        b.type = "button";
        b.className = "evidence-item ev-kind-" + (kindOf[id] || "object") + (isNew ? " is-new" : "");
        b.innerHTML = (isNew ? '<span class="ev-new">NEW</span>' : "") + '<img class="ev-thumb" src="' + evidenceImg(id) + '" alt="">' +
          '<span class="ev-body"><span class="ev-code">' + evidenceCode(id) + " · " + escapeHtml(ev.category) + "</span><b>" + escapeHtml(ev.name) + "</b></span>";
        b.addEventListener("click", function () { openEvidence(id); });
        wrap.appendChild(b);
      });
    });
    justGrantedEvidence = [];
  }
  function suspectNote(su) {
    if (su.id === "mai") {
      if (state.flags.maiSecret) return { text: "Đã thừa nhận biết chuyện Bảo biển thủ từ tuần trước và giấu gia đình. Là người che giấu — không phải hung thủ.", tag: "Người che giấu", cls: "" };
      if (state.flags.maiTeaDone) return { text: "Lời khai pha trà khớp với chén sạch độc còn trên kệ. Không có chìa tủ độc.", tag: "Chưa có mâu thuẫn", cls: "" };
      return { text: "Chưa thẩm vấn kỹ. Người pha tách trà cuối cùng cho nạn nhân.", tag: "Chưa rõ", cls: "" };
    }
    if (su.id === "linh") {
      if (hasEvidence("shiftLog")) return { text: "Bảng trực bệnh viện và chấm vân tay 20:02 đặt cô ở bệnh viện suốt đêm. Bánh mang đến sạch độc.", tag: "Đã loại trừ phần lớn", cls: "clear" };
      if (state.flags.linhCallDone) return { text: "Nhận cuộc gọi cuối của cha lúc 20:42 khi đang trực. Còn cần bằng chứng ca trực.", tag: "Cần kiểm chứng ngoại phạm", cls: "" };
      return { text: "Muốn bán nhà thuốc, vừa cãi với cha tối qua. Cần kiểm chứng lịch trình rời nhà.", tag: "Chưa rõ", cls: "" };
    }
    if (su.id === "bao") {
      if (state.flags.baoReturned) return { text: "Thừa nhận quay lại tiệm lúc 20:24 lấy điện thoại, nhưng chối vào phòng và chối bỏ độc. Mâu thuẫn với lời khai đầu “về thẳng nhà”.", tag: "Mâu thuẫn lớn", cls: "hot" };
      if (state.flags.baoMotiveAdmitted) return { text: "Thừa nhận biết lịch kiểm kê sáng nay và khoản thâm hụt, phủ nhận giết người.", tag: "Động cơ rõ", cls: "hot" };
      if (state.flags.baoShiftDone) return { text: "Khai về nhà từ 19:30, không ai làm chứng. Giữ chìa dự phòng tủ độc.", tag: "Cần đối chất", cls: "" };
      return { text: "Dược sĩ phụ việc mười năm, giữ chìa dự phòng tủ thuốc độc.", tag: "Chưa rõ", cls: "" };
    }
    if (su.id === "tuan") {
      if (state.flags.tuanInvoiceDone && hasEvidence("cafeBill")) return { text: "Ngoại phạm quán café được kiểm chứng; xác nhận hai hóa đơn là giả mạo mang tên công ty mình.", tag: "Đã loại trừ phần lớn", cls: "clear" };
      if (hasEvidence("cafeBill")) return { text: "Hóa đơn và ảnh định vị đặt anh ta ở quán café đến 21:42. Còn cần đối chất hóa đơn giả.", tag: "Ngoại phạm mạnh", cls: "clear" };
      return { text: "Cãi nhau đòi nợ 200 triệu lúc 18:10 — động cơ bề mặt lớn nhất, cũng dễ kiểm chứng nhất.", tag: "Chưa rõ", cls: "" };
    }
    return { text: su.summary, tag: "", cls: "" };
  }
  function renderSuspectNotes() {
    var wrap = $("suspectNotes");
    wrap.innerHTML = "";
    DATA.suspects.forEach(function (su) {
      var n = suspectNote(su);
      var div = document.createElement("div");
      div.className = "suspect-note";
      div.innerHTML = '<img src="' + SUSPECT_IMG[su.id] + '" alt=""><b>' + escapeHtml(su.name) + "</b>" + escapeHtml(n.text) + (n.tag ? '<br><span class="tag ' + n.cls + '">' + escapeHtml(n.tag) + "</span>" : "");
      wrap.appendChild(div);
    });
  }
  function renderSidebar() {
    renderObjectives(); renderTimelineMini(); renderEvidenceGrid(); renderSuspectNotes();
  }

  /* ---------- Evidence modal ---------- */
  function openEvidence(id) {
    var ev = DATA.evidence[id];
    if (!ev) return;
    var img = document.getElementById("modalImg");
    if (img) { img.src = evidenceImg(id); img.alt = ev.name; }
    $("modalCategory").textContent = "Vật chứng · " + ev.category;
    $("modalTitle").textContent = ev.name;
    $("modalMeta").textContent = evidenceCode(id) + "  ·  Nguồn: " + evidenceSource(id);
    $("modalBody").innerHTML = "<p>" + ev.desc + '</p><div class="sig-box"><b>Ý nghĩa suy luận:</b> ' + ev.significance + "</div>";
    if (!state.evidenceSeen) state.evidenceSeen = {};
    if (!state.evidenceSeen[id]) { state.evidenceSeen[id] = true; save(); renderEvidenceGrid(); }
    $("evidenceModal").classList.remove("hidden");
    playSfx("paper");
  }
  function closeModal() { $("evidenceModal").classList.add("hidden"); }
  document.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  var modalTalkBtn = document.getElementById("modalToInterrogateBtn");
  if (modalTalkBtn) modalTalkBtn.addEventListener("click", function () { closeModal(); setView("interrogate"); });

  /* ---------- Deduction gating ---------- */
  function deductionGateMissing() {
    var missing = [];
    CORE_SCENES.forEach(function (id) {
      if (!state.sceneFound[id]) {
        var sc = DATA.scenes.find(function (s) { return s.id === id; });
        missing.push("Khám hiện trường: " + (sc ? sc.label : id));
      }
    });
    CORE_EVIDENCE.forEach(function (id) {
      if (!state.evidence[id]) missing.push("Thu thập vật chứng: " + DATA.evidence[id].name);
    });
    if (!state.flags.maiTeaDone) missing.push("Thẩm vấn bà Mai về cách pha trà tối qua");
    if (!hasEvidence("shiftLog")) missing.push("Xin Linh bằng chứng ca trực bệnh viện");
    if (!hasEvidence("cafeBill")) missing.push("Xin Tuấn bằng chứng ngoại phạm ở quán café");
    if (!state.flags.tuanInvoiceDone) missing.push("Đối chất Tuấn bằng hai hóa đơn giả");
    if (!state.flags.baoMotiveAdmitted) missing.push("Đưa giấy kiểm kê đối chất với Bảo");
    if (!state.flags.baoReturned) missing.push("Đưa ảnh camera 20:24 đối chất với Bảo");
    return missing;
  }
  function canDeduce() { return deductionGateMissing().length === 0; }

  /* ---------- Deduction board ---------- */
  function currentDeduction() {
    return DATA.deductions.find(function (d) { return state.deductionSolved.indexOf(d.id) < 0; }) || null;
  }
  function renderDeduction() {
    var card = $("deductionCard");
    $("deductionProgress").textContent = state.deductionSolved.length + "/" + DATA.deductions.length;
    if (!canDeduce()) {
      var missing = deductionGateMissing();
      var html = '<div class="locked-panel"><div class="big-icon">✕</div><h3>Bảng suy luận chưa đủ dữ kiện</h3>' +
        "<p>Một kết luận chắc chắn cần cả vật chứng lẫn lời đối chất khớp nhau. Bạn còn thiếu:</p></div><ul>";
      missing.forEach(function (m) { html += "<li>" + escapeHtml(m) + "</li>"; });
      html += '</ul><div class="action-row"><button type="button" class="primary-btn" id="goSceneBtn">Về hiện trường thu thập</button>' +
        '<button type="button" class="secondary-btn" id="goTalkBtn">Đến phòng thẩm vấn</button></div>';
      card.innerHTML = html;
      $("goSceneBtn").addEventListener("click", function () { setView("scene"); });
      $("goTalkBtn").addEventListener("click", function () { setView("interrogate"); });
      return;
    }
    if (justSolvedDeduction) {
      var d = DATA.deductions.find(function (x) { return x.id === justSolvedDeduction; });
      var opt = d.options.find(function (o) { return o.correct; });
      card.innerHTML =
        '<span class="d-qnum">ĐÃ GIẢI · ' + escapeHtml(d.title) + "</span>" +
        '<div class="feedback correct"><strong>Chính xác.</strong> ' + escapeHtml(opt.explain) + "</div>" +
        '<div class="action-row"><button type="button" class="primary-btn" id="nextDeductionBtn">' +
        (currentDeduction() ? "Tiếp tục câu hỏi kế tiếp" : "Đến bước kết luận cuối cùng") + "</button></div>";
      $("nextDeductionBtn").addEventListener("click", function () {
        justSolvedDeduction = null; deductionSelection = null; deductionFeedback = null;
        save();
        if (currentDeduction()) renderDeduction(); else setView("accuse");
      });
      return;
    }
    var cur = currentDeduction();
    if (!cur) {
      card.innerHTML = '<div class="locked-panel"><div class="big-icon">✓</div><h3>Đã kết nối trọn chuỗi chứng cứ</h3><p>Bốn mắt xích — cách bỏ độc, đường lấy độc, người có mặt, động cơ — giờ đã khớp thành một lời giải duy nhất. Hãy đưa ra kết luận buộc tội.</p><div class="action-row" style="justify-content:center"><button type="button" class="primary-btn" id="toAccuseBtn">Đến bước kết luận</button></div></div>';
      $("toAccuseBtn").addEventListener("click", function () { setView("accuse"); });
      return;
    }
    var idx = DATA.deductions.indexOf(cur);
    var html2 = '<span class="d-qnum">CÂU HỎI ' + (idx + 1) + "/" + DATA.deductions.length + "</span>" +
      "<h3>" + escapeHtml(cur.title) + "</h3><p>" + escapeHtml(cur.intro) + "</p>";
    var refs = (cur.evidenceRefs || []).filter(function (id) { return DATA.evidence[id]; });
    if (refs.length) {
      html2 += '<div class="ev-ref"><strong style="align-self:center">Chứng cứ liên quan:</strong>';
      refs.forEach(function (id) {
        html2 += '<button type="button" class="ev-chip" data-evidence="' + id + '"><img src="' + evidenceImg(id) + '" alt=""><span>' + evidenceCode(id) + " · " + escapeHtml(DATA.evidence[id].name) + "</span></button>";
      });
      html2 += "</div>";
    }
    html2 += '<div class="option-list">';
    cur.options.forEach(function (opt, i) {
      html2 += '<button type="button" class="option-card' + (deductionSelection === i ? " selected" : "") + '" data-opt="' + i + '">' +
        '<span class="letter">' + "ABCD"[i] + "</span>" + escapeHtml(opt.text) + "</button>";
    });
    html2 += "</div>";
    if (deductionFeedback) {
      html2 += '<div class="feedback ' + deductionFeedback.type + '">' + deductionFeedback.html + "</div>";
    }
    html2 += '<div class="action-row"><button type="button" class="primary-btn" id="checkDeductionBtn">Kiểm chứng kết luận này</button>' +
      '<span class="mini-hint">Chọn đáp án rồi kiểm chứng. Sai thì đọc kỹ phản biện và chọn lại — không có hình phạt, chỉ tính vào nhật ký playtest.</span></div>';
    card.innerHTML = html2;
    card.querySelectorAll("[data-evidence]").forEach(function (b) {
      b.addEventListener("click", function () { openEvidence(b.getAttribute("data-evidence")); });
    });
    card.querySelectorAll("[data-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        deductionSelection = parseInt(b.getAttribute("data-opt"), 10);
        deductionFeedback = null;
        renderDeduction();
      });
    });
    $("checkDeductionBtn").addEventListener("click", function () {
      if (deductionSelection === null || deductionSelection === undefined) { toast("Hãy chọn một kết luận trước khi kiểm chứng."); return; }
      var chosen = cur.options[deductionSelection];
      if (chosen.correct) {
        state.deductionSolved.push(cur.id);
        justSolvedDeduction = cur.id;
        deductionFeedback = null;
        logEvent("deduction_correct", cur.title);
        playSfx("sting");
        save(); renderDeduction(); renderSidebar();
      } else {
        state.stats.deductionWrong++;
        deductionFeedback = { type: "wrong", html: "<strong>Chưa khớp.</strong> " + escapeHtml(chosen.wrong || "Hãy đối chiếu lại chứng cứ liên quan ở trên.") };
        logEvent("deduction_wrong", cur.title + " → " + chosen.text);
        playSfx("wrong");
        save(); renderDeduction(); renderSidebar();
      }
    });
  }

  /* ---------- Accusation ---------- */
  function renderAccuse() {
    var card = $("accuseCard");
    if (!canDeduce() || state.deductionSolved.length < DATA.deductions.length) {
      card.innerHTML = '<div class="locked-panel"><div class="big-icon">!</div><h3>Chưa đủ cơ sở để buộc tội</h3><p>Một cáo buộc sai người là một bất công thứ hai với gia đình nạn nhân. Hãy hoàn thành bảng suy luận trước — đó là nơi bốn mắt xích chứng cứ được kiểm chứng từng cái một.</p><div class="action-row" style="justify-content:center"><button type="button" class="primary-btn" id="toDeductionBtn2">Mở bảng suy luận</button></div></div>';
      $("toDeductionBtn2").addEventListener("click", function () { setView("deduction"); });
      return;
    }
    function groupHtml(title, key, items, renderMain, renderSub) {
      var h = '<div class="accuse-group"><h4>' + title + '</h4><div class="mini-options">';
      items.forEach(function (it) {
        h += '<button type="button" class="mini-option' + (state.accuseSel[key] === it.id ? " selected" : "") + '" data-group="' + key + '" data-value="' + it.id + '">' + (key === "killer" ? '<img src="' + SUSPECT_IMG[it.id] + '" alt="">' : "") + "<b>" + escapeHtml(renderMain(it)) + "</b>" + escapeHtml(renderSub(it)) + "</button>";
      });
      return h + "</div></div>";
    }
    var decisive = ["labTea", "cabinetLog", "camera", "ledger", "memo"];
    var reportStrip = '<div class="report-strip"><h4>BÁO CÁO KẾT LUẬN — Bằng chứng quyết định</h4><p>Mở từng vật chứng để kiểm chứng lại trước khi đọc kết luận. Ba lựa chọn dưới đây phải khớp với đúng chuỗi chứng cứ này.</p><div class="ev-ref" style="margin:0;border:0;padding:10px 4px 2px;background:transparent">' +
      decisive.map(function (eid) { return '<button type="button" class="ev-chip" data-evidence="' + eid + '"><img src="' + evidenceImg(eid) + '" alt=""><span>' + evidenceCode(eid) + " · " + escapeHtml(DATA.evidence[eid].name) + "</span></button>"; }).join("") + "</div></div>";
    var html = reportStrip +
      groupHtml("1 · Hung thủ là ai?", "killer", DATA.accusation.killers, function (i) { return i.name; }, function (i) { return i.desc; }) +
      groupHtml("2 · Cách thức gây án?", "method", DATA.accusation.methods, function (i) { return i.name; }, function (i) { return i.desc; }) +
      groupHtml("3 · Động cơ là gì?", "motive", DATA.accusation.motives, function (i) { return i.name; }, function (i) { return i.desc; });
    html += '<div id="accuseFeedback"></div>' +
      '<div class="action-row"><button type="button" class="primary-btn big" id="submitAccuseBtn">Đọc kết luận buộc tội</button>' +
      '<span class="mini-hint">Cả ba lựa chọn phải đúng đồng thời. Nếu sai, hệ thống sẽ chỉ ra mảnh ghép nào chưa khớp để bạn tự suy luận lại.</span></div>';
    card.innerHTML = html;
    card.querySelectorAll("[data-group]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.accuseSel[b.getAttribute("data-group")] = b.getAttribute("data-value");
        save(); renderAccuse();
      });
    });
    card.querySelectorAll("[data-evidence]").forEach(function (b) {
      b.addEventListener("click", function () { openEvidence(b.getAttribute("data-evidence")); });
    });
    $("submitAccuseBtn").addEventListener("click", submitAccusation);
  }
  function submitAccusation() {
    var sel = state.accuseSel, cor = DATA.accusation.correct;
    if (!sel.killer || !sel.method || !sel.motive) { toast("Hãy chọn đủ hung thủ, cách thức và động cơ trước khi kết luận."); return; }
    var wrongs = [];
    if (sel.killer !== cor.killer) wrongs.push(DATA.accusation.feedback.killerWrong);
    if (sel.method !== cor.method) wrongs.push(DATA.accusation.feedback.methodWrong);
    if (sel.motive !== cor.motive) wrongs.push(DATA.accusation.feedback.motiveWrong);
    var fb = $("accuseFeedback");
    if (wrongs.length) {
      state.stats.finalWrong++;
      logEvent("final_wrong", JSON.stringify(sel));
      playSfx("wrong");
      save(); renderSidebar();
      fb.innerHTML = '<div class="feedback wrong"><strong>Chưa đủ thuyết phục.</strong><ul style="margin:8px 0 0;padding-left:19px">' +
        wrongs.map(function (w) { return "<li>" + escapeHtml(w) + "</li>"; }).join("") + "</ul></div>";
      try { fb.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
      return;
    }
    state.endedAt = Date.now();
    logEvent("case_solved", "Kết luận đúng: Bảo / thạch tín trong tách / che giấu biển thủ");
    playSfx("sting");
    save();
    state.view = "ending";
    save(); render();
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {}
  }

  /* ---------- Ending ---------- */
  function renderEnding() {
    var card = $("endingCard");
    var totalEvidence = Object.keys(DATA.evidence).length;
    var html =
      '<div class="ending-hero"><p class="kicker" style="color:#ffb59b">Vụ án Phúc Thọ · Đã khép lại</p>' +
      "<h2>“Tôi chỉ định làm bố đau bụng…”</h2>" +
      "<p>Trước đầy đủ chứng cứ — vân tay trên tách, thạch tín trong tủ độc chỉ anh ta có chìa, camera 20:24 anh ta chối quanh — Trần Quốc Bảo cúi đầu thừa nhận toàn bộ. Dưới đây là lời thú tội của anh ta và bản dựng lại vụ án từ chính những gì bạn đã suy luận.</p></div>" +
      '<div class="ending-body"><div class="confession"><span class="speaker">LỜI THÚ TỘI · TRẦN QUỐC BẢO</span>';
    DATA.confession.forEach(function (line) { html += "<p>" + escapeHtml(line) + "</p>"; });
    html += "</div>";

    html += "<h3>Ngày 14/11 đã thực sự diễn ra như thế nào?</h3><div class=\"reconstruction\">";
    var steps = [
      ["Tháng 9–10", "Bảo làm giả hai hóa đơn của công ty Thiên Minh, rút <b>182 triệu</b> từ quỹ tiệm để trả nợ đánh bạc bên ngoài. Ông Phúc chưa phát hiện."],
      ["13/11", "Ông Phúc phát hiện sổ quỹ không khớp kho, gọi cho Tuấn xác minh hóa đơn và ghi giấy hẹn <b>kiểm kê 9h sáng 15/11</b> trước mặt bà Mai. Bảo nghe thấy — và hoảng sợ."],
      ["Chiều 13/11", "Ngay sau khi nghe lén cuộc điện thoại đó, Bảo lén lấy <b>một lọ thạch tín 50g</b> từ tủ độc (anh ta giữ chìa dự phòng), tẩy xóa dòng nhật ký xuất thuốc ngày 13/11 và giấu lọ trong tủ đồ cá nhân ở tiệm để chờ cơ hội."],
      ["18:10", "Tuấn đến đòi nợ 200 triệu và cãi lớn với ông Phúc. Bảo nhìn thấy cơ hội giá họa: một người ngoài có động cơ công khai, một cái chết bất thường đêm đó sẽ tự động trỏ về Tuấn."],
      ["19:30", "Bảo giả vờ hết ca về nhà — nhưng thực chất chờ trong quán nước đầu ngõ, tính đường quay lại."],
      ["20:10–20:14", "Bà Mai pha trà sâm như mọi tối, bưng tách của chồng vào phòng bào chế, tự uống chén của mình ở bếp rồi lên lầu. Tách của ông Phúc lúc này <b>sạch độc</b>."],
      ["20:24", "Bảo từ hẻm sau mở cửa sổ bằng điểm lỏng then mà chính anh ta từng sửa, lén khuấy thạch tín vào tách trà. Dấu vân tay của anh ta in trên thành tách."],
      ["20:31", "Bảo rời hẻm, vứt găng tay dính bột và lọ rỗng xuống thùng rác đầu hẻm rồi về nhà. Camera ghi lại toàn bộ."],
      ["20:42", "Ông Phúc gọi cho Linh, giọng khàn đặc vì ngộ độc thạch tín bắt đầu phát tác. Ông gọi Bảo lúc 20:48 — Bảo không dám nghe."],
      ["21:05–21:35", "Ông Phúc tử vong. Lúc 21:15, Bảo nhắn tin chúc ông ngủ ngon và hẹn kiểm kê sáng mai — như thể chưa từng quay lại."],
      ["22:05", "Bà Mai phá cửa khóa trong, phát hiện thi thể, báo cảnh sát. Điểm yếu then cửa sổ và thùng rác hẻm sau là nơi sự thật bắt đầu lộ ra."]
    ];
    steps.forEach(function (st) {
      html += '<div class="recon-step"><b>' + st[0] + "</b><span>" + st[1] + "</span></div>";
    });
    html += "</div>";

    html += "<h3>Những người còn lại — họ vô tội thế nào?</h3><ul>" +
      "<li><b>Nguyễn Thu Mai:</b> pha trà bằng cả thói quen 40 năm, không có chìa tủ độc, chén trà của bà sạch độc. Bí mật của bà — biết chuyện biển thủ mà giấu — là lỗi của một người mẹ/mẹ chồng yếu lòng, không phải của kẻ giết người. Bà là người đầu tiên phá cửa cầu cứu.</li>" +
      "<li><b>Đỗ Khánh Linh:</b> cãi nhau về việc bán nhà là thật, nhưng bằng chứng ca trực và chấm vân tay 20:02 đặt cô ở bệnh viện suốt đêm; bánh cô mang đến sạch độc. Cô nhận cuộc gọi cuối cùng của cha khi đã không còn kịp cứu ông.</li>" +
      "<li><b>Vũ Minh Tuấn:</b> đòi nợ gay gắt là thật, nhưng hóa đơn quán café, ảnh định vị và nhân chứng độc lập xác nhận anh ở cách hiện trường sáu cây số. Cái chết của con nợ còn hại anh hơn có lợi — và chính anh là người vạch trần hai hóa đơn giả mạo danh công ty mình.</li>" +
      "</ul>";

    html += "<h3>Kết quả điều tra của bạn</h3><div class=\"stats-grid\">" +
      '<div class="stat-box"><span>Thời gian phá án</span><strong>' + fmtTime(elapsedSeconds()) + "</strong></div>" +
      '<div class="stat-box"><span>Hiện trường đã khám</span><strong>' + Object.keys(state.sceneFound).length + "/" + DATA.scenes.length + "</strong></div>" +
      '<div class="stat-box"><span>Vật chứng thu thập</span><strong>' + Object.keys(state.evidence).length + "/" + totalEvidence + "</strong></div>" +
      '<div class="stat-box"><span>Đoán sai suy luận</span><strong>' + (state.stats.deductionWrong + state.stats.finalWrong) + "</strong></div>" +
      "</div>";

    html += '<p>Trần Quốc Bảo bị bắt giữ và khởi tố về tội giết người cùng tội chiếm đoạt tài sản. Nhà thuốc Phúc Thọ đóng cửa một thời gian; bà Mai bàn giao sổ sách cho cơ quan điều tra, Linh quyết định giữ lại tiệm như một lời xin lỗi muộn gửi cha — sau khi khoản nợ của Tuấn được xử lý bằng tài sản thừa kế được công chứng rõ ràng.</p>' +
      '<div class="ending-credit"><span>AN ORIGINAL DETECTIVE MINI GAME</span><b>BY xer0n. FOR HIMORIE</b><small>HIMORIE COMMUNITY · CRE — CREATIVE DEVELOPMENT</small></div>' +
      '<div class="action-row"><button type="button" class="primary-btn" id="replayBtn">Chơi lại một lượt mới</button>' +
      '<button type="button" class="secondary-btn" id="exportLogBtn2">Xuất nhật ký playtest (JSON)</button></div>' +
      "</div>";
    card.innerHTML = html;
    $("replayBtn").addEventListener("click", function () { $("restartBtn").click(); });
    $("exportLogBtn2").addEventListener("click", exportPlaytestLog);
  }

  /* ---------- Playtest log export ---------- */
  function exportPlaytestLog() {
    var payload = {
      game: "Tách Trà Cuối Cùng — Vụ án nhà thuốc Phúc Thọ",
      exportedAt: new Date().toISOString(),
      durationSeconds: elapsedSeconds(),
      durationFormatted: fmtTime(elapsedSeconds()),
      solved: !!state.endedAt,
      scenesFound: Object.keys(state.sceneFound),
      evidenceCollected: Object.keys(state.evidence),
      topicsCompleted: Object.keys(state.topicsDone),
      deductionsSolved: state.deductionSolved,
      wrongDeductionAttempts: state.stats.deductionWrong,
      wrongFinalAttempts: state.stats.finalWrong,
      lockedTopicClicks: state.stats.lockedClicks,
      events: state.log
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "playtest-tach-tra-cuoi-cung.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
    toast("Đã xuất nhật ký playtest JSON để đối chiếu thời lượng của từng người chơi.");
  }
  $("exportLogBtn").addEventListener("click", exportPlaytestLog);

  /* ---------- Render root ---------- */
  function render() {
    document.querySelectorAll("[data-nav]").forEach(function (b) {
      var v = b.getAttribute("data-nav");
      b.classList.toggle("active", state.started && state.view === v);
      var ready = false;
      if (v === "deduction" && canDeduce()) ready = true;
      if (v === "accuse" && canDeduce() && state.deductionSolved.length === DATA.deductions.length) ready = true;
      b.classList.toggle("ready", ready);
    });
    var landing = !state.started || showLandingBoot;
    $("introPanel").classList.toggle("hidden", !landing);
    ["scene", "interrogate", "deduction", "accuse", "ending"].forEach(function (v) {
      var el = $(v + "View");
      if (el) el.classList.toggle("hidden", !(state.started && !landing && state.view === v));
    });
    var startBtnEl = $("startBtn");
    if (startBtnEl) startBtnEl.textContent = state.started ? "TIẾP TỤC ĐIỀU TRA" : "BẮT ĐẦU ĐIỀU TRA";
    var saveNoteEl = $("saveNote");
    if (saveNoteEl) saveNoteEl.textContent = state.started
      ? "Đã có tiến trình điều tra được lưu trong trình duyệt này. Bấm TIẾP TỤC để trở lại đúng vị trí bạn dừng lại."
      : "Tiến trình tự động lưu trong trình duyệt này. Bấm “Chơi lại từ đầu” để xóa save trắng cho mỗi người playtest.";
    applySceneZoom();
    renderHotspots();
    renderSceneDetail();
    renderInterrogation();
    renderDeduction();
    renderAccuse();
    if (state.view === "ending" && state.endedAt) renderEnding();
    renderSidebar();
  }

  /* ---------- Clock ---------- */
  setInterval(function () { $("elapsed").textContent = fmtTime(elapsedSeconds()); }, 1000);
  $("elapsed").textContent = fmtTime(elapsedSeconds());

  render();
})();
