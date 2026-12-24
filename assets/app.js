(function () {
  "use strict";
  // Infrastructure-only runtime. Gameplay projection and orchestration live in React.
  var toastTimer = null;
  var AUDIO_PREFS_KEY = "tach-tra-audio-v1";
  var audioPrefsLoaded = false;
  function $(id) { return document.getElementById(id); }
  function toast(message) {
    var el=$("toast");if(!el)return;
    el.textContent=message;el.classList.remove("hidden");clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){el.classList.add("hidden");},4200);
  }
  function loadAudioPrefs(){
    if(audioPrefsLoaded)return;audioPrefsLoaded=true;
    try{var prefs=JSON.parse(localStorage.getItem(AUDIO_PREFS_KEY)||"null");if(prefs)AudioEngine.muted=!!prefs.muted;}catch(e){}
  }
  function saveAudioPrefs(){
    try{var prefs={muted:AudioEngine.muted};["volMaster","volMusic","volAmbience","volSfx"].forEach(function(id){var el=$(id);prefs[id]=el?el.value:null;});localStorage.setItem(AUDIO_PREFS_KEY,JSON.stringify(prefs));}catch(e){}
  }
  var AudioEngine = {
    ready: false, muted: false, sceneView: "scene", ctx: null, master: null, buses: {}, stems: {}, buffers: {}, initTask: null, sfxTimes: {}, activeSfx: 0,
    vol: function (id, def) { var el = document.getElementById(id); var v = el ? parseInt(el.value, 10) : def; return isNaN(v) ? def / 100 : v / 100; },
    loadBuffer: async function (url) {
      if (this.buffers[url]) return this.buffers[url];
      var response = await fetch(url);
      if (!response.ok) throw new Error("Audio request failed: " + url);
      var buffer = await this.ctx.decodeAudioData(await response.arrayBuffer());
      this.buffers[url] = buffer;
      return buffer;
    },
    startLoop: async function (id, url, bus) {
      var buffer = await this.loadBuffer(url);
      if (this.stems[id] || !this.ctx) return;
      var source = this.ctx.createBufferSource(); source.buffer = buffer; source.loop = true; source.connect(bus);
      source.start(0); this.stems[id] = source;
    },
    init: function () {
      var self = this;
      if (this.ready) return Promise.resolve();
      if (this.initTask) return this.initTask;
      this.initTask = (async function () {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        self.ctx = new Ctx();
        self.master = self.ctx.createGain(); self.master.connect(self.ctx.destination);
        ["music", "room", "rain", "sfx"].forEach(function (id) { self.buses[id] = self.ctx.createGain(); self.buses[id].connect(id === "sfx" ? self.master : self.master); });
        self.ready = true;
        // Resume is called in response to an explicit player gesture; decode and
        // playback are otherwise deferred to satisfy browser autoplay policy.
        await self.ctx.resume();
        await Promise.all([
          self.startLoop("music", "assets/audio/music-noir.wav", self.buses.music),
          self.startLoop("room", "assets/audio/ambience-room.wav", self.buses.room),
          self.startLoop("rain", "assets/audio/ambience-rain.wav", self.buses.rain)
        ]);
        self.apply();
      })().catch(function (error) { console.warn("Audio engine unavailable; investigation remains playable.", error); self.stopAll(); self.initTask = null; });
      return this.initTask;
    },
    apply: function () {
      if (!this.ready || !this.ctx) return;
      var now = this.ctx.currentTime, master = this.muted ? 0 : this.vol("volMaster", 80);
      var music = master * this.vol("volMusic", 55), ambience = master * this.vol("volAmbience", 60);
      var mix = { scene: [0.55, 0.95], board: [0.75, 0.22], interrogate: [1, 0.08], deduction: [0.8, 0.15], accuse: [0.7, 0.1], ending: [0.5, 0.35], intro: [0.65, 0.5] }[this.sceneView] || [0.8, 0.3];
      function ramp(param, target) { param.cancelScheduledValues(now); param.setTargetAtTime(Math.max(0, Math.min(1, target)), now, 0.28); }
      ramp(this.master.gain, 1);
      ramp(this.buses.music.gain, music);
      ramp(this.buses.room.gain, ambience * mix[0]);
      ramp(this.buses.rain.gain, ambience * mix[1]);
      ramp(this.buses.sfx.gain, master * this.vol("volSfx", 75));
    },
    setScene: function (view) { this.sceneView = view; this.apply(); },
    stopAll: function () {
      var self = this;
      if (!this.ctx) return;
      Object.keys(this.stems).forEach(function (key) { try { self.stems[key].stop(); } catch (e) {} });
      this.stems = {}; this.ready = false; this.initTask = null;
      try { this.ctx.close(); } catch (e) {} this.ctx = null; this.master = null; this.buses = {};
    },
    sfx: async function (name) {
      var files = { paper: "assets/audio/sfx-paper.wav", thock: "assets/audio/sfx-thock.wav", camera: "assets/audio/sfx-camera.wav", sting: "assets/audio/sfx-sting.wav", wrong: "assets/audio/sfx-wrong.wav" };
      if (!files[name] || this.muted) return;
      var nowMs = Date.now(); if (nowMs - (this.sfxTimes[name] || 0) < 75 || this.activeSfx >= 5) return;
      this.sfxTimes[name] = nowMs;
      await this.init(); if (!this.ready || !this.ctx) return;
      try {
        var buffer = await this.loadBuffer(files[name]);
        var source = this.ctx.createBufferSource(), gain = this.ctx.createGain();
        source.buffer = buffer; source.connect(gain); gain.connect(this.buses.sfx); this.activeSfx++;
        source.onended = function () { try { source.disconnect(); gain.disconnect(); } catch (e) {} AudioEngine.activeSfx = Math.max(0, AudioEngine.activeSfx - 1); };
        source.start();
      } catch (error) { console.warn("Sound effect failed to load:", name); }
    }
  };
  document.addEventListener("visibilitychange",function(){
    if(!AudioEngine.ctx||!AudioEngine.ready)return;
    if(document.hidden)AudioEngine.ctx.suspend().catch(function(){});
    else if(!AudioEngine.muted)AudioEngine.ctx.resume().catch(function(){});
  });
  window.addEventListener("pagehide",function(){AudioEngine.stopAll();});
  window.addEventListener("case:audio-init",function(){loadAudioPrefs();AudioEngine.init();});
  window.addEventListener("case:audio-scene",function(event){AudioEngine.setScene(event.detail&&event.detail.view||"scene");});
  window.addEventListener("case:audio-stop",function(){AudioEngine.stopAll();});
  window.addEventListener("case:audio-sfx",function(event){loadAudioPrefs();AudioEngine.sfx(event.detail&&event.detail.name);});
  window.addEventListener("case:audio-volume",function(event){var detail=event.detail||{},control=$(detail.id);if(control)control.value=detail.value;AudioEngine.apply();saveAudioPrefs();});
  window.addEventListener("case:audio-mute",function(event){AudioEngine.muted=!!(event.detail&&event.detail.muted);AudioEngine.apply();saveAudioPrefs();});
  window.addEventListener("case:toast",function(event){if(event.detail&&event.detail.message)toast(event.detail.message);});
})();
