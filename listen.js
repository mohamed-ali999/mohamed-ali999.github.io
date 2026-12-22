/* ===== سماع المايك: اللي على المايك يتكلم والبوت يسمعه ويرد بالصوت ===== */
(function () {
  "use strict";
  if (window.__listen) return;
  window.__listen = 1;
  var F = function () { return window.__fn || null; };
  var A = function () { return window.__app || {}; };
  var STT_URL = "https://mafia-tts.max62076207.workers.dev/stt";
  var LS = { on: true };
  try { LS.on = localStorage.getItem("md_ls_on") !== "0"; } catch (e) {}
  var R = { rec: null, running: false, mine: null, restarts: 0, lastRestart: 0, lastText: "", lastAt: 0, mode: "", media: null, chunks: [], rec2: null, busy: false };

  function me() { return (A().prof) || {}; }
  function room() { return A().room; }
  function mics() { return (A().mics && A().mics[room()]) || {}; }
  function mySeat() {
    var uid = String(me().uid || ""), m = mics();
    for (var k in m) if (m[k] && String(m[k].uid) === uid) return Number(k);
    return null;
  }
  function botSpeaking() {
    try { return !!(window.__voicebot && window.__voicebot.state && window.__voicebot.state().speaking); } catch (e) { return false; }
  }
  function botOnSeat() {
    var m = mics();
    for (var k in m) if (m[k] && String(m[k].uid) === "bot_voice") return true;
    return false;
  }

  /* ---------- المؤشر الصغير ---------- */
  function pill() {
    /* طلب محمد: شيل زرار/مؤشر «بسمعك» من الشاشة نهائيًا — السماع نفسه شغال زي ما هو */
    var old = document.getElementById("lsPill");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    return;
    if (!el) {
      el = document.createElement("div");
      el.id = "lsPill";
      el.style.cssText = "position:fixed;left:10px;bottom:150px;z-index:57;display:flex;align-items:center;gap:6px;" +
        "background:rgba(23,20,35,.72);border:1px solid rgba(167,139,250,.5);border-radius:999px;" +
        "padding:5px 10px;font-size:11px;color:#e9d5ff;font-family:inherit;backdrop-filter:blur(6px);max-width:52vw";
      el.onclick = function (ev) {
        ev.stopPropagation();
        LS.on = !LS.on;
        try { localStorage.setItem("md_ls_on", LS.on ? "1" : "0"); } catch (e) {}
        if (!LS.on) hardStop(); else sync();
        paint();
      };
      document.body.appendChild(el);
    }
    paint();
  }
  function paint() {
    var el = document.getElementById("lsPill");
    if (!el) return;
    if (!LS.on) { el.remove(); return; }
    var live = R.mode === "speech" && R.running;
    el.innerHTML = "";
    var d = document.createElement("span");
    d.textContent = live ? "🎙️" : "🔇";
    d.style.cssText = "font-size:12px;line-height:1";
    var t = document.createElement("span");
    t.textContent = live ? (R.interim ? String(R.interim).slice(0, 26) : "بسمعك") : "السماع مقفول";
    t.style.cssText = "white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
    el.appendChild(d); el.appendChild(t);
    el.style.borderColor = live ? "rgba(167,139,250,.95)" : "rgba(255,255,255,.2)";
    el.style.boxShadow = live ? "0 0 12px rgba(139,92,246,.55)" : "none";
  }

  /* ---------- إرسال النص: رسالة في الشات + رد البوت ---------- */
  async function handleText(txt) {
    var t = String(txt || "").replace(/\s+/g, " ").trim();
    if (t.length < 2) return;
    if (botSpeaking()) return;                       /* صوت البوت نفسه مش بنسمعه */
    var now = Date.now();
    if (t === R.lastText && now - R.lastAt < 4000) return;
    R.lastText = t; R.lastAt = now;
    var Fn = F(), p = me(), r = room();
    if (!Fn || !r) return;
    try {
      await Fn.push(Fn.dbRef("rooms/" + r + "/messages"), {
        uid: p.uid, name: p.name, role: p.role || "member", color: p.color || "#22c55e",
        type: "text", text: t, ts: Fn.nowTs(), mic: 1
      });
    } catch (e) {}
    /* لو الجملة بتبدأ بـ«عواطلي» الـvoicebot نفسه هيرد عليها — مانكررش */
    if (!/^(يا\s+)?عواطلي/.test(t)) {
      try { window.__voicebot && window.__voicebot.ask && window.__voicebot.ask(t); } catch (e) {}
    }
  }

  /* ---------- المسار الأول: Web Speech API ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function startSpeech() {
    if (!SR || !LS.on || R.running) return false;
    try {
      var rec = new SR();
      rec.lang = "ar-EG";
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.onstart = function () { R.running = true; R.mode = "speech"; R.fails = 0; paint(); };
      rec.onresult = function (ev) {
        var fin = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var res = ev.results[i];
          if (res.isFinal) fin += res[0].transcript + " ";
          else R.interim = res[0].transcript;
        }
        paint();
        if (fin.trim()) { R.interim = ""; handleText(fin); }
      };
      rec.onerror = function (ev) {
        var e = String((ev && ev.error) || "");
        R.running = false; R.mode = "err:" + e; paint();
        if (/not-allowed|service-not-allowed/.test(e)) { LS.on = false; return; }
        if (/no-speech|aborted/.test(e)) return;                 /* عادي: مش بنفتح مايك إضافي */
        if (/audio-capture|network/.test(e)) {
          R.fails = (R.fails || 0) + 1;
          if (R.fails >= 2 && mySeat()) startRecorder();          /* بديل: ويسبر */
        }
      };
      rec.onend = function () {
        R.running = false; paint();
        if (!LS.on || !mySeat()) return;
        var now = Date.now();
        if (now - R.lastRestart < 800) return;
        R.lastRestart = now;
        setTimeout(function () { if (LS.on && mySeat() && !R.running && R.mode !== "whisper") startSpeech(); }, 600);
      };
      rec.start();
      R.rec = rec;
      R.mode = "speech";
      return true;
    } catch (e) { R.mode = "speech-fail"; return false; }
  }
  function stopSpeech() {
    try { R.rec && R.rec.stop(); } catch (e) {}
    try { R.rec && R.rec.abort(); } catch (e) {}
    R.rec = null; R.running = false;
  }

  /* ---------- المسار التاني: تسجيل WAV + Whisper على الـWorker ---------- */
  function wavBlob(chunks, rate) {
    /* نخفّض لـ16kHz أحادي عشان الحجم يبقى صغير على ويسبر */
    var step = Math.max(1, Math.round(rate / 16000));
    if (step > 1) {
      var ds = [];
      for (var c0 = 0; c0 < chunks.length; c0++) {
        var ch = chunks[c0], out = new Float32Array(Math.floor(ch.length / step));
        for (var q = 0; q < out.length; q++) out[q] = ch[q * step];
        ds.push(out);
      }
      chunks = ds; rate = Math.round(rate / step);
    }
    var len = 0, i;
    for (i = 0; i < chunks.length; i++) len += chunks[i].length;
    var buf = new ArrayBuffer(44 + len * 2), v = new DataView(buf), o = 0;
    function ws(s) { for (var j = 0; j < s.length; j++) v.setUint8(o++, s.charCodeAt(j)); }
    function u32(n) { v.setUint32(o, n, true); o += 4; }
    function u16(n) { v.setUint16(o, n, true); o += 2; }
    ws("RIFF"); u32(36 + len * 2); ws("WAVE"); ws("fmt "); u32(16); u16(1); u16(1);
    u32(rate); u32(rate * 2); u16(2); u16(16); ws("data"); u32(len * 2);
    for (i = 0; i < chunks.length; i++) {
      var c = chunks[i];
      for (var j = 0; j < c.length; j++) { var s = Math.max(-1, Math.min(1, c[j])); v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true); o += 2; }
    }
    return new Blob([buf], { type: "audio/wav" });
  }
  async function startRecorder() {
    if (R.mode === "whisper" || !LS.on || !mySeat()) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { R.mode = "none"; paint(); return; }
    R.mode = "whisper";
    try {
      var st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var src = ctx.createMediaStreamSource(st);
      var sp = ctx.createScriptProcessor(4096, 1, 1);
      R.chunks = [];
      sp.onaudioprocess = function (e) { if (R.chunks.length < 400) R.chunks.push(new Float32Array(e.inputBuffer.getChannelData(0))); };
      src.connect(sp); sp.connect(ctx.destination);
      R.media = { st: st, ctx: ctx, sp: sp, src: src, rate: ctx.sampleRate, t0: Date.now() };
      paint();
      setTimeout(function () { flushRecorder(); }, 6000);
    } catch (e) { R.mode = "none"; paint(); }
  }
  async function flushRecorder(noRestart, discard) {
    if (!R.media) return;
    var m = R.media, blob = null;
    try { blob = wavBlob(R.chunks, m.rate); } catch (e) {}
    try { m.sp.disconnect(); m.src.disconnect(); m.st.getTracks().forEach(function (t) { t.stop(); }); m.ctx.close(); } catch (e) {}
    R.media = null; R.chunks = [];
    if (discard) return;
    if (!blob || blob.size < 9000) { if (!noRestart && LS.on && mySeat()) startRecorder(); return; }
    R.busy = true; paint();
    try {
      var res = await fetch(STT_URL, { method: "POST", headers: { "content-type": "audio/wav" }, body: blob });
      var js = await res.json().catch(function () { return null; });
      if (js && js.text) await handleText(js.text);
    } catch (e) {}
    R.busy = false;
    if (!noRestart && LS.on && mySeat()) startRecorder();
  }

  /* ---------- التزامن مع المايك ---------- */
  function hardStop() {
    stopSpeech();                       /* recognition.stop + abort دايمًا */
    if (R.media) flushRecorder(true, true);   /* اقفل الـstream، ومن غير إرسال ولا إعادة تشغيل */
    R.mode = ""; R.mine = null; R.interim = "";
    var el = document.getElementById("lsPill");
    if (el) el.remove();
  }
  function sync() {
    var seat = mySeat();
    /* مفيش مقعد مايك = مفيش أي حاجة بتشتغل، ومفيش مؤشر، ومفيش طلب مايك */
    if (!seat || !LS.on) { if (R.mode || R.rec || R.media || R.mine) hardStop(); return; }
    var gest = true;
    try { if (navigator.userActivation && navigator.userActivation.hasBeenActive === false) gest = false; } catch (e) {}
    var shouldListen = !R.busy && gest;
    if (!shouldListen) { hardStop(); return; }
    R.mine = seat;
    pill();
    if (R.mode === "speech" && R.running) return;
    if (R.mode === "whisper" && R.media) return;
    if (!SR) { startRecorder(); return; }
    if (!startSpeech()) startRecorder();
  }
  function stop() { hardStop(); }

  function boot() {
    setInterval(function () { try { sync(); } catch (e) {} }, 1500);
    document.addEventListener("click", function () { setTimeout(function () { try { sync(); } catch (e) {} }, 400); }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.__listenTest = function (t) { return handleText(t); };
  window.__listenState = function () {
    return { on: LS.on, mode: R.mode, running: R.running, seat: R.mine, busy: R.busy,
      sr: !!SR, interim: R.interim || null, botSpeaking: botSpeaking(), botOnSeat: botOnSeat() };
  };
})();
