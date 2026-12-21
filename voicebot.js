/* ===== بوت يتكلم بصوت: ياخد مايك ويقرا كلامه بـspeechSynthesis ===== */
(function () {
  "use strict";
  var A = function () { return window.__fn || null; };
  var ST = function () { return window.__app || {}; };
  function S() { try { return ST(); } catch (e) { return {}; } }
  function me() { return (S().prof) || {}; }
  function botName() {
    var st = S().settings || {};
    return String(st.botName || "").trim() || "عواطلي باشا (بوت)";
  }
  var BOT_UID = "bot_voice";
  var VB = { on: false, seat: null, room: null, seen: {}, lastAct: 0, speaking: false, off: false, guard: 0, based: 0 };
  try { VB.off = localStorage.getItem("md_vb_off") === "1"; } catch (e) {}

  /* ---------- الصوت ---------- */
  function arVoice() {
    try {
      var vs = window.speechSynthesis.getVoices() || [];
      var eg = null, any = null;
      for (var i = 0; i < vs.length; i++) {
        var l = String(vs[i].lang || "");
        if (/^ar[-_]?eg/i.test(l) && !eg) eg = vs[i];
        if (/^ar/i.test(l) && !any) any = vs[i];
      }
      return eg || any || null;
    } catch (e) { return null; }
  }
  function clampText(t) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    if (t.length <= 300) return t;
    var c = t.slice(0, 290), k = Math.max(c.lastIndexOf(" "), c.lastIndexOf("،"), c.lastIndexOf("."));
    return (k > 150 ? c.slice(0, k) : c) + "…";
  }
  function quietOthers() {
    try { window.__quranRadio && window.__quranRadio.stop && window.__quranRadio.stop(); } catch (e) {}
    try {
      var els = document.querySelectorAll("audio,video");
      for (var i = 0; i < els.length; i++) { try { els[i].pause(); } catch (e) {} }
    } catch (e) {}
    try {
      var fr = document.querySelectorAll("iframe");
      for (var j = 0; j < fr.length; j++) {
        try { fr[j].contentWindow.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), "*"); } catch (e) {}
      }
    } catch (e) {}
  }
  function speak(text) {
    if (VB.off) return;
    var t = clampText(text);
    if (!t) return;
    try {
      if (!("speechSynthesis" in window)) return;
      quietOthers();
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t);
      var v = arVoice();
      if (v) u.voice = v;
      u.lang = (v && v.lang) || "ar-EG";
      u.rate = 1; u.pitch = 1; u.volume = 1;
      u.onstart = function () { VB.speaking = true; pill(); };
      u.onend = function () { VB.speaking = false; pill(); };
      u.onerror = function () { VB.speaking = false; pill(); };
      window.speechSynthesis.speak(u);
      VB.speaking = true; pill();
      /* شبكة أمان: بعض الأجهزة ما فيهاش أصوات عربية أو onend مبيوصلش */
      clearTimeout(VB.guard);
      var est = Math.min(25000, 1500 + t.length * 90);
      if (!(window.speechSynthesis.getVoices() || []).length) est = 2500;
      VB.guard = setTimeout(function () { VB.speaking = false; pill(); }, est);
    } catch (e) {}
  }
  function stopSpeech() {
    try { window.speechSynthesis.cancel(); } catch (e) {}
    VB.speaking = false; pill();
  }

  /* ---------- شريط صغير فوق الشيتات (z-index 58) ---------- */
  function pill() {
    var el = document.getElementById("vbPill");
    var show = VB.speaking || VB.on;
    if (!show) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement("div");
      el.id = "vbPill";
      el.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:128px;z-index:58;display:flex;align-items:center;gap:6px;" +
        "background:rgba(23,20,35,.92);color:#fff;border:1px solid rgba(124,58,237,.55);border-radius:999px;padding:6px 10px;font-size:12px;font-weight:800;max-width:92vw";
      document.body.appendChild(el);
    }
    el.textContent = "";
    var t = document.createElement("span");
    t.textContent = (VB.speaking ? "🎙️ " + botName() + " بيتكلم…" : "🎙️ " + botName() + " على المايك") + (VB.seat ? "" : "");
    el.appendChild(t);
    var b = document.createElement("button");
    b.type = "button"; b.textContent = "⏹";
    b.style.cssText = "background:#7c3aed;color:#fff;border:0;border-radius:999px;width:26px;height:26px;font-size:12px;line-height:1";
    b.onclick = function (ev) { ev.stopPropagation(); stopSpeech(); };
    el.appendChild(b);
    var m = document.createElement("button");
    m.type = "button"; m.textContent = VB.off ? "🔇" : "🔊";
    m.style.cssText = "background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:999px;width:26px;height:26px;font-size:12px;line-height:1";
    m.onclick = function (ev) {
      ev.stopPropagation();
      VB.off = !VB.off;
      try { localStorage.setItem("md_vb_off", VB.off ? "1" : "0"); } catch (e) {}
      if (VB.off) stopSpeech();
      pill();
    };
    el.appendChild(m);
  }

  /* ---------- مايك ---------- */
  function micSeats() {
    var st = S(), room = st.room, out = [];
    if (!room) return out;
    var m = (st.mics && st.mics[room]) || {};
    var n = Number(((st.rooms && st.rooms[room]) || {}).maxMics);
    if (!(n > 0)) n = 3;
    n = Math.max(1, Math.min(12, Math.round(n)));
    for (var i = 1; i <= n; i++) out.push({ seat: i, who: m[i] || null });
    return out;
  }
  async function takeSeat() {
    var st = S(), room = st.room, F = A();
    if (!room || !F) return false;
    var seats = micSeats(), free = null;
    for (var i = 0; i < seats.length; i++) if (!seats[i].who) { free = seats[i].seat; break; }
    if (!free) { say("المايكات مليانة"); return false; }
    var ok = false;
    try {
      ok = await F.dbSet("mics/" + room + "/" + free, { uid: BOT_UID, name: botName(), ts: F.nowTs(), bot: 1 });
    } catch (e) { ok = false; }
    if (ok) VB.seat = free;
    return ok;
  }
  async function dropSeat() {
    if (!VB.seat || !VB.room) { VB.seat = null; return; }
    try { await A().dbSet("mics/" + VB.room + "/" + VB.seat, null); } catch (e) {}
    VB.seat = null;
  }

  /* ---------- رسائل البوت ---------- */
  function botSay(text) {
    var st = S(), room = st.room, F = A();
    if (!room || !F) return;
    try {
      F.push(F.dbRef("rooms/" + room + "/messages"), {
        uid: BOT_UID, name: botName(), role: "bot", color: "#8b5cf6",
        type: "sys", bot: 1, vb: 1, text: String(text).slice(0, 300), ts: F.nowTs()
      });
    } catch (e) {}
    speak(text);
  }
  function say(t) { try { A().toast(t); } catch (e) {} }

  async function activate() {
    if (VB.on || Date.now() - VB.lastAct < 20000) return;
    VB.lastAct = Date.now();
    VB.room = S().room;
    if (!VB.room) return say("ادخل غرفة الأول");
    VB.on = true;
    var seated = await takeSeat();
    pill();
    botSay(seated
      ? "أنا " + botName() + ". طلعت على المايك 🎙️"
      : "أنا " + botName() + ". هتكلم من غير ما اخد مقعد مايك");
  }
  async function deactivate() {
    if (!VB.on) return;
    VB.on = false;
    await dropSeat();
    botSay("نزلت من المايك 👋");
    setTimeout(function () { pill(); }, 2500);
  }

  /* ---------- متابعة الشات ---------- */
  function tick() {
    try {
      var st = S(), room = st.room, ms = st.msgs || {};
      if (!room) return;
      if (!VB.based) {
        /* أول قراءة بعد التحميل: علّم كل الرسايل القديمة كمقروءة، عشان «بوت» قديمة متشغّلش البوت */
        VB.based = 1;
        Object.keys(ms).forEach(function (k) { VB.seen[k] = 1; });
        return;
      }
      if (VB.room && VB.room !== room) { VB.on = false; VB.seat = null; stopSpeech(); }
      Object.keys(ms).forEach(function (k) {
        var m = ms[k] || {};
        if (VB.seen[k]) return;
        VB.seen[k] = 1;
        if (m.bot && m.vb) { speak(m.text || ""); return; }
        if (m.bot || m.type === "sys") return;
        var t = String(m.text || "").trim();
        if (!t || t.length > 60) return;
        var low = t.replace(/[!؟.,،]/g, "").trim();
        if (/^(بوت|البوت|يا بوت)$/.test(low) || /(^|\s)بوت(\s|$)/.test(low)) { activate(); return; }
        if (/^(انزل|انزل من المايك|انزل يا بوت)$/.test(low)) { deactivate(); return; }
      });
    } catch (e) {}
  }
  setInterval(tick, 1200);

  /* أي صوت تاني يشتغل يوقف كلام البوت */
  document.addEventListener("play", function () { try { window.speechSynthesis && window.speechSynthesis.cancel(); VB.speaking = false; pill(); } catch (e) {} }, true);
  try { if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = function () { arVoice(); }; } catch (e) {}
  window.__voicebot = { activate: activate, deactivate: deactivate, speak: speak, stop: stopSpeech, state: function () { return { on: VB.on, seat: VB.seat, speaking: VB.speaking, off: VB.off }; } };
})();
