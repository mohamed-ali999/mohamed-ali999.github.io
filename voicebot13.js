/* ===== بوت يتكلم بصوت: ياخد مايك ويقرا كلامه بـspeechSynthesis ===== */
(function () {
  "use strict";
  /* لو الملف اتحمّل أكتر من مرة: نخرج فورًا ومانسيبش مستمع تاني */
  if (window.__vbLoaded) { return; }
  window.__vbLoaded = 1;
  if (window.__vbTick) { try { clearInterval(window.__vbTick); } catch (e) {} }
  var A = function () { return window.__fn || null; };
  var ST = function () { return window.__app || {}; };
  function S() { try { return ST(); } catch (e) { return {}; } }
  function me() { return (S().prof) || {}; }
  function botName() {
    var st = S().settings || {};
    return String(st.botName || "").trim() || "عواطلي باشا (بوت)";
  }
  var BOT_UID = "bot_voice";
  /* روم «اسأل الغباء الاصطناعي»: البوت يرد في الشات بس ومش يقعد على مايك */
  var NO_MIC_ROOMS = { room_ai_ask: 1 };
  function isNoMicRoom(r) { return !!NO_MIC_ROOMS[String(r || "")]; }
  /* عنوان Worker الصوت (جيمناي). بيتقرأ من settings.ttsProxy ولو مش موجود يستخدم الثابت ده */
  var TTS_PROXY = "https://mafia-tts.max62076207.workers.dev";
  /* هوية النسخة: كل تاب/جهاز ليه iid — اللي ماسك مقعد البوت هو القائد الوحيد */
  var IID = (function () {
    try {
      var v = sessionStorage.getItem("md_vb_iid");
      if (!v) { v = "i" + Math.random().toString(36).slice(2) + Date.now().toString(36); sessionStorage.setItem("md_vb_iid", v); }
      return v;
    } catch (e) { return "i" + Math.random().toString(36).slice(2); }
  })();
  function botSeatRec() {
    var st = S(), room = st.room, m = (st.mics && st.mics[room]) || {};
    for (var k in m) { var r = m[k]; if (r && String(r.uid) === BOT_UID) return { seat: k, rec: r }; }
    return null;
  }
  function isLeader() {
    var b = botSeatRec();
    return !!(b && String(b.rec.iid || "") === IID);
  }
  /* قفل بين التابات: أول تاب ياخد الرسالة هو اللي ينطقها — مش لازم يكون «القائد» */
  function claim(key) {
    try {
      var raw = localStorage.getItem("md_vb_claim");
      if (raw) { var o = JSON.parse(raw); if (o && o.k === key && Date.now() - (o.ts || 0) < 8000) return false; }
      localStorage.setItem("md_vb_claim", JSON.stringify({ k: key, ts: Date.now() }));
      return true;
    } catch (e) { return true; }
  }
  /* طابور النطق: لو فيه صوت شغال، الرد الجديد يستنى دوره بدل ما يضيع */
  function drainQ() {
    try {
      while (VB.q.length && !VB.speaking && !VB.off) {
        var nx = VB.q.shift();
        if (nx && nx.t && !VB.spoken[nx.k] && !playedBefore(nx.k)) {
          try { var raw = localStorage.getItem("md_vb_claim"); if (raw) { var o = JSON.parse(raw); if (o && o.k === nx.k) localStorage.removeItem("md_vb_claim"); } } catch (e) {}
          speak(nx.t, nx.k); break;
        }
      }
    } catch (e) {}
  }
  var VB = { on: false, seat: null, room: null, seen: {}, lastAct: 0, speaking: false, off: false, guard: 0, based: 0, wowEnabled: false, audio: null, queue: 0, gen: 0, spoken: {}, plays: 0, hold: false, busy: false, lastSay: "", purged: {}, aiDown: 0, q: [] };
  VB.engine = "auto";
  try { localStorage.removeItem("md_vb_engine"); } catch (e) {}
  function normalizeEngine() {
    if (VB.engine !== "auto") return;
    VB.engine = ttsProxy() ? "gemini" : "azure:shakir";
  }
  /* الصوت مش مكتوم افتراضيًا — أي مفتاح كتم قديم بيتمسح */
  VB.off = false;
  try {
    localStorage.removeItem("md_vb_off");
    localStorage.removeItem("md_vb_muted");
    localStorage.removeItem("botMuted");
    localStorage.removeItem("audioMuted");
  } catch (e) {}
  /* صوت البوت: القرار الرسمي «Charon» — وبيتغيّر من settings/botVoice (بيسمعه كل الموجودين) */
  VB.geminiVoice = "Charon";
  try { var _sv = localStorage.getItem("md_vb_voice2"); if (_sv) VB.geminiVoice = _sv; } catch (e) {}

  /* ---------- الصوت ---------- */
  /* ---------- اختيار أحسن صوت عربي ---------- */
  var BAD_VOICE = /(compact|robot|espeak|pico|festival|sam\b|albert|zarvox|trinoids|whisper|bells|bubbles|cellos|wobble|boing|jester|organ|superstar)/i;
  var GOOD_NAME = /(google|majed|maged|majid|laila|layla|sana|hoda|naayf|zeina|maged|hala|amina|amany|shakir|mounir|natural|neural|premium|enhanced)/i;
  function arVoices() {
    var out = [];
    try {
      var vs = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < vs.length; i++) {
        var v = vs[i], l = String(v.lang || "");
        if (!/^ar/i.test(l)) continue;
        if (BAD_VOICE.test(String(v.name || ""))) continue;
        out.push(v);
      }
    } catch (e) {}
    /* الترتيب: ar-EG الأول، بعدين ar-SA، بعدين أي عربي — وجوه كل مجموعة أسماء الأصوات الطبيعية الأول */
    function score(v) {
      var l = String(v.lang || "").toLowerCase(), n = String(v.name || "");
      var sc = 0;
      if (/^ar[-_]?eg/.test(l)) sc += 40;
      else if (/^ar[-_]?sa/.test(l)) sc += 30;
      else sc += 10;
      if (GOOD_NAME.test(n)) sc += 12;
      if (/google/i.test(n)) sc += 8;
      if (/network|online|remote/i.test(n)) sc += 4;
      if (/local/i.test(n)) sc -= 2;
      return sc;
    }
    out.sort(function (a, b) { return score(b) - score(a); });
    return out;
  }
  function savedVoiceName() { try { return localStorage.getItem("md_vb_voice") || ""; } catch (e) { return ""; } }
  function arVoice() {
    var list = arVoices();
    if (!list.length) return null;
    var want = savedVoiceName();
    if (want) for (var i = 0; i < list.length; i++) if (String(list[i].name) === want) return list[i];
    return list[0];
  }
  function clampText(t) {
    /* للنطق: أول 120 حرف بس — الصوت بياخد وقت طويل كل ما الجملة تطول */
    t = String(t || "").replace(/\s+/g, " ").trim();
    if (t.length <= 110) return t;
    var c = t.slice(0, 110), k = Math.max(c.lastIndexOf(" "), c.lastIndexOf("،"), c.lastIndexOf("."), c.lastIndexOf("؟"));
    return k > 60 ? c.slice(0, k) : c;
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
  /* ---------- صوت طبيعي: Google TTS (مجاني، بدون مفتاح) ---------- */
  function splitText(t, n) {
    var out = [], s = String(t || "");
    while (s.length > n) {
      var cut = s.lastIndexOf(" ", n);
      if (cut < Math.floor(n * 0.5)) cut = n;
      out.push(s.slice(0, cut).trim());
      s = s.slice(cut).trim();
    }
    if (s) out.push(s);
    return out;
  }
  function googleUrl(chunk) {
    return "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&textlen=" +
      chunk.length + "&q=" + encodeURIComponent(chunk);
  }
  /* أصوات مايكروسوفت العصبية (Azure) — مصرية، مجانية وبدون أي مفتاح */
  var AZURE_VOICES = {
    shakir: { id: "2be99df8-e6df-5019-8b85-af9ef9e1c8d3", label: "عواطلي (مصري)" },
    salma: { id: "9e446139-7e4d-59de-a3b5-62f564f3a1b2", label: "سلمى (مصري)" },
    hamed: { id: "e5055158-7754-5f22-978d-12e90ec9c118", label: "حامد (سعودي)" }
  };
  function azureKey() {
    var k = String(VB.engine || "").replace(/^azure:/, "");
    return AZURE_VOICES[k] ? k : "shakir";
  }
  function azureUrl(chunk) {
    return "https://api.flowery.pw/v1/tts?text=" + encodeURIComponent(chunk) + "&voice=" + AZURE_VOICES[azureKey()].id;
  }
  function ttsProxy() {
    var st = S().settings || {};
    return String(st.ttsProxy || TTS_PROXY || "").replace(/\/+$/, "");
  }
  function geminiUrl(chunk) {
    return ttsUrlFor(VB.geminiVoice, chunk);
  }
  function engineUrl(chunk) {
    normalizeEngine();                       /* auto → gemini لو فيه Worker */
    if (/^gemini/.test(VB.engine)) return geminiUrl(chunk) || azureUrl(chunk);
    if (/^azure/.test(VB.engine)) return azureUrl(chunk);
    return googleUrl(chunk);
  }
  function stopAudio() {
    try {
      if (VB.audio) {
        VB.audio.onended = null;
        VB.audio.onerror = null;
        VB.audio.pause();
        VB.audio.src = "";
      }
    } catch (e) {}
    VB.audio = null;
  }
  function playChunks(list, i, gen) {
    if (gen === undefined) gen = VB.gen;
    if (gen !== VB.gen) return;              /* اتلغى: جملة أحدث بدأت */
    if (VB.off) { VB.speaking = false; pill(); return; }
    if (i >= list.length) { VB.speaking = false; VB.audio = null; pill(); drainQ(); return; }
    var a;
    try {
      if (!VB.el) VB.el = new Audio();
      a = VB.el;
    } catch (e) { return speakDevice(list.slice(i).join(" ")); }
    a.preload = "auto";
    try { a.muted = false; a.volume = 1; } catch (e) {}
    a.__fb = 0;
    a.src = engineUrl(list[i]);
    VB.audio = a;
    a.onended = function () { if (gen === VB.gen) playChunks(list, i + 1, gen); };
    a.onerror = function () {
      if (gen !== VB.gen) return;
      /* جيمناي مش متاح (حصة/429): نجرب أزور مرة واحدة بس لنفس الجملة — مفيش loop ومفيش تكرار */
      if (/^gemini/.test(VB.engine) && !a.__fb) {
        a.__fb = 1;
        try {
          a.src = azureUrl(list[i]);
          var pr2 = a.play();
          if (pr2 && pr2.catch) pr2.catch(function () { VB.audio = null; if (gen === VB.gen) { VB.speaking = false; pill(); drainQ(); } });
          return;
        } catch (e) {}
      }
      VB.audio = null;
      /* مفيش إعادة تشغيل ولا loop: بنقفل الصوت الحالي وخلاص */
      VB.speaking = false;
      pill();
      drainQ();
    };
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () {
      /* المتصفح رفض التشغيل التلقائي: نحاول مرة واحدة بعد 400ms (لو المستخدم لمس الصفحة بقى مسموح) */
      VB.unlocked = 0; unlockAudio();
      setTimeout(function () {
        if (gen !== VB.gen) return;
        try {
          var p2 = a.play();
          if (p2 && p2.catch) p2.catch(function () { VB.audio = null; if (gen === VB.gen) { VB.speaking = false; pill(); drainQ(); } });
        } catch (e) { VB.speaking = false; pill(); drainQ(); }
      }, 400);
    });
    VB.speaking = true; pill();
    /* شبكة أمان: لو onended ماجاش (ملف تالف/متصفح) منسيبش البوت مقفول للأبد */
    clearTimeout(VB.safeT);
    VB.safeT = setTimeout(function () { if (gen === VB.gen && VB.speaking) { VB.speaking = false; VB.audio = null; pill(); drainQ(); } }, 45000);
  }
  function playedBefore(key) {
    try {
      var arr = JSON.parse(localStorage.getItem("md_vb_played") || "[]");
      return arr.indexOf(key) >= 0;
    } catch (e) { return false; }
  }
  function markPlayed(key) {
    try {
      var arr = JSON.parse(localStorage.getItem("md_vb_played") || "[]");
      if (arr.indexOf(key) < 0) arr.push(key);
      if (arr.length > 300) arr = arr.slice(-300);
      localStorage.setItem("md_vb_played", JSON.stringify(arr));
    } catch (e) {}
  }
  function speak(text, id) {
    if (VB.off) return;
    /* روم «اسأل الغباء الاصطناعي»: البوت يرد في الشات بس، مفيش صوت على المايك */
    if (isNoMicRoom((S() || {}).room)) return;
    var t = clampText(text);
    if (!t) return;
    var key = String(id || (t.slice(0, 40) + "|" + t.length));
    if (VB.spoken[key] || playedBefore(key)) return;   /* نفس الرسالة متتقراش تاني أبدًا */
    if (VB.speaking) {                                  /* فيه صوت شغال: طابور بدل ما الرد يضيع */
      VB.q.push({ t: t, k: key });
      if (VB.q.length > 3) VB.q.shift();
      return;
    }
    if (!claim(key)) return;                            /* تاب تاني سبقنا على نفس الرسالة */
    VB.spoken[key] = 1;
    markPlayed(key);
    var keys = Object.keys(VB.spoken);
    if (keys.length > 400) { for (var q = 0; q < 150; q++) delete VB.spoken[keys[q]]; }
    VB.gen++;                                  /* يلغي أي جملة شغالة */
    quietOthers();
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    stopAudio();
    VB.plays++;
    VB.busy = false;
    try { clearTimeout(VB.busyT); } catch (e) {}
    normalizeEngine();
    if (VB.engine !== "device" && !/^v:/.test(VB.engine)) { playChunks(splitText(t, 110), 0, VB.gen); return; }
    speakDevice(t);
  }
  /* ---------- احتياطي: صوت الجهاز ---------- */
  function speakDevice(t) {
    if (VB.off) return;
    try {
      if (!("speechSynthesis" in window)) return;
      var u = new SpeechSynthesisUtterance(t);
      var v = arVoice();
      if (v) u.voice = v;
      u.lang = (v && v.lang) || "ar-EG";
      /* أقرب لصوت إنسان: سرعة أهدى شوية ونبرة طبيعية */
      u.rate = 0.96; u.pitch = 1.02; u.volume = 1;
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
    stopAudio();
    VB.speaking = false; pill();
  }

  /* ---------- فتح قفل الصوت بأول لمسة (سياسة المتصفح: مفيش صوت قبل تفاعل) ---------- */
  var SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQAAAAA=";
  function unlockAudio() {
    if (VB.unlocked) return;
    try {
      if (!VB.el) VB.el = new Audio();
      var a = VB.el;
      a.muted = false;
      a.src = SILENT;
      var p = a.play();
      if (p && p.then) {
        p.then(function () {
          VB.unlocked = 1;
          try { a.pause(); a.src = ""; } catch (e) {}
        }).catch(function () {});
      }
    } catch (e) {}
  }
  ["pointerdown", "touchstart", "mousedown", "keydown", "click"].forEach(function (ev) {
    try { document.addEventListener(ev, unlockAudio, true); } catch (e) {}
  });

  /* ---------- شريط صغير فوق الشيتات (z-index 58) ---------- */
  function pill() {
    var el = document.getElementById("vbPill");
    /* مفيش مستطيل أسود: أيقونة صغيرة شفافة — «بجهز الصوت…» وقت التحضير، ⏹ وقت الكلام */
    if (!VB.speaking) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement("div");
      el.id = "vbPill";
      el.style.cssText = "position:fixed;right:12px;bottom:96px;z-index:58;display:flex;align-items:center;justify-content:center;background:transparent;border:0;padding:0";
      document.body.appendChild(el);
    }
    el.textContent = "";
    var b = document.createElement("button");
    b.type = "button"; b.textContent = "⏹";
    b.title = "إيقاف صوت البوت";
    b.style.cssText = "background:rgba(23,20,35,.45);color:#fff;border:1px solid rgba(255,255,255,.28);border-radius:999px;width:24px;height:24px;font-size:10px;line-height:1;opacity:.7";
    b.onclick = function (ev) { ev.stopPropagation(); stopSpeech(); };
    el.appendChild(b);
  }

  /* زر التجربة بقى من غير أي عنصر عائم — بنستخدم window.__voicebot.test() */
  function testBtnBoot() {}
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
  async function dedupeSeats(keep) {
    try {
      var st = S(), room = st.room, F = A();
      var m = (st.mics && st.mics[room]) || {};
      for (var k in m) {
        var rec = m[k];
        if (rec && String(rec.uid) === BOT_UID && String(k) !== String(keep)) {
          try { await F.dbSet("mics/" + room + "/" + k, null); } catch (e) {}
        }
      }
    } catch (e) {}
  }
  async function takeSeat() {
    var st = S(), room = st.room, F = A();
    if (!room || !F) return false;
    if (isNoMicRoom(room)) { if (VB.seat) { try { await dropSeat(); } catch (e) {} } return false; }
    var mine = botSeatRec();
    if (mine) {
      /* فيه مقعد بوت موجود: لو مش بتاعي وحد لسه حي — أنا مش القائد، أسكت */
      var age = Date.now() - Number(mine.rec.ts || 0);
      if (String(mine.rec.iid || "") === IID) { VB.seat = Number(mine.seat); VB.room = room; return true; }
      if (age < 15000) { VB.seat = null; return false; }
      /* القفل قديم: أستلمه أنا */
      var okc = false;
      try { okc = await F.dbSet("mics/" + room + "/" + mine.seat, { uid: BOT_UID, name: botName(), ts: F.nowTs(), bot: 1, iid: IID }); } catch (e) {}
      if (okc) { VB.seat = Number(mine.seat); VB.room = room; return true; }
      return false;
    }
    var seats = micSeats(), free = null;
    for (var i = 0; i < seats.length; i++) if (!seats[i].who) { free = seats[i].seat; break; }
    if (!free) { say("المايكات مليانة"); return false; }
    for (var attempt = 0; attempt < 3; attempt++) {
      var ok = false;
      try {
        ok = await F.dbSet("mics/" + room + "/" + free, { uid: BOT_UID, name: botName(), ts: F.nowTs(), bot: 1, iid: IID });
      } catch (e) { ok = false; }
      if (ok) {
        VB.seat = free; VB.room = room;
        await dedupeSeats(free);
        return true;
      }
      await new Promise(function (r) { setTimeout(r, 700); });
    }
    return false;
  }
  /* لو حد واخد المقعد من البوت أو المقعد اتمسح: البوت يرجّع ياخده لوحده (من غير ما ينزل) */
  async function keepSeat() {
    if (!VB.on) return;
    var st = S(), room = st.room;
    if (!room) return;
    if (VB.seat) {
      var m = (st.mics && st.mics[room]) || {};
      var who = m[VB.seat] || null;
      if (who && String(who.uid || "") === BOT_UID) return;
      VB.seat = null;
    }
    await takeSeat();
    await dedupeSeats(VB.seat);
    pill();
  }
  async function dropSeat() {
    if (!VB.seat || !VB.room) { VB.seat = null; return; }
    try { await A().dbSet("mics/" + VB.room + "/" + VB.seat, null); } catch (e) {}
    VB.seat = null;
  }

  /* ---------- رسائل البوت ---------- */
  function botSay(text) {
    var st = S(), room = st.room, F = A();
    if (!room || !F) return "";
    try {
      var r = F.push(F.dbRef("rooms/" + room + "/messages"), {
        uid: BOT_UID, name: botName(), role: "bot", color: "#8b5cf6",
        type: "sys", bot: 1, vb: 1, text: String(text).slice(0, 300), ts: F.nowTs()
      });
      /* منعلّمش الرسالة «مقروءة» هنا — بنرجع المفتاح عشان ننطق فورًا من غير انتظار الـtick */
      try { return (r && r.key) || ""; } catch (e) { return ""; }
    } catch (e) {}
  }
  function say(t) { try { A().toast(t); } catch (e) {} }

  async function activate() {
    if (VB.on || Date.now() - VB.lastAct < 20000) return;
    VB.lastAct = Date.now();
    VB.room = S().room;
    if (!VB.room) return say("ادخل غرفة الأول");
    VB.on = true;
    VB.hold = true;                 /* أمر صريح: يفضل على المايك لحد ما يتقاله ينزل */
    var seated = await takeSeat();
    pill();
    botSay(isNoMicRoom(VB.room)
      ? "أنا " + botName() + ". برد هنا في الشات بس، ومش بنزل على المايك في الروم دي."
      : (seated
        ? "أنا " + botName() + ". طلعت على المايك 🎙️"
        : "أنا " + botName() + ". هتكلم من غير ما اخد مقعد مايك"));
  }
  async function deactivate(quiet) {
    if (!VB.on) return;
    VB.on = false;
    VB.hold = false;
    await dropSeat();
    if (!quiet) botSay("نزلت من المايك 👋");
    setTimeout(function () { pill(); }, 2500);
  }
  /* مقعد بوت قديم موجود عند التحميل من غير أمر حالي = يتمسح */
  async function purgeStale(all) {
    var st = S(), room = st.room, F = A();
    if (!room || !F || VB.on) return;
    if (VB.purged[room] && !all) return;
    VB.purged[room] = 1;
    var m = (st.mics && st.mics[room]) || {};
    for (var k in m) {
      var rec = m[k];
      if (rec && String(rec.uid) === BOT_UID) {
        /* أول تحميل: نمسح أي مقعد بوت قديم. بعد كده: الميت بس (>20 ثانية بلا نبض) */
        if (!all && Date.now() - Number(rec.ts || 0) < 20000) continue;
        try { await F.dbSet("mics/" + room + "/" + k, null); } catch (e) {}
      }
    }
  }

  /* ---------- رد البوت بالصوت على «عواطلي <رسالة>» ---------- */
  function pickReply(text, who) {
    var t = String(text || "").trim().replace(/[!؟.,،]+$/g, "");
    var n = who || "يا صاحبي";
    if (!t || /^(هاي|هلا|سلام|أهلاً|اهلا|ازيك|إزيك|عامل ايه|إيه أخبارك|اخبارك|صباح الخير|مساء الخير)/.test(t))
      return "أهلاً بيك يا " + n + "، أنا عواطلي. تمام والحمد لله، إنت عامل إيه؟";
    if (/اسمك|مين انت|مين إنت|انت مين|بتعمل ايه|بتعمل إيه/.test(t))
      return "أنا عواطلي، بوت الغرفة. بسمعك وبكلمك على المايك، ونازل بأمرك.";
    if (/شكرا|شكرًا|تسلم|ربنا يخليك/.test(t)) return "العفو يا " + n + "، تحت أمرك في أي وقت.";
    if (/سلام|باي|مع السلامة|تصبح على خير/.test(t)) return "سلام يا " + n + "، في رعاية الله.";
    if (/نكتة|ضحكني|اضحك/.test(t)) return "مرة واحد ركب أتوبيس، لاقى الكمسري بيقول له: شباك ولا ممر؟ قال له: أنا جاي أتفرج.";
    if (/غني|أغنية|اغنية/.test(t)) return "مش هغني أحسن ما الناس تزعل مني يا " + n + " 😄";
    if (/كورة|ماتش|الأهلي|الزمالك/.test(t)) return "الكورة حلوة يا " + n + "، بس أنا بوت مبعرفش ألعب.";
    if (/ازيك|إزيك|عامل ايه/.test(t)) return "أنا تمام يا " + n + "، وإنت؟";
    return "سمعتك يا " + n + ". " + t + " — قوللي أكتر وأنا معاك.";
  }
  function whoName(m) {
    var n = String((m && m.name) || "").trim();
    return n ? n.split(" ")[0].slice(0, 16) : "يا صاحبي";
  }
  /* ---------- الرد الذكي: من الـWorker الحقيقي، ومفيش ردود جاهزة متكررة ---------- */
  var AI_URL = "https://mafia-ai.max62076207.workers.dev";
  var AI_MODEL = "gemini-3.5-flash-lite";
  function aiProxy() {
    var st = S().settings || {};
    return String(st.aiProxy || AI_URL || "").replace(/\/+$/, "");
  }
  function roomHistory(limit) {
    var st = S(), room = st.room, ms = st.msgs || {}, arr = [];
    Object.keys(ms).forEach(function (k) {
      var m = ms[k] || {};
      if (!m || m.type === "sys" || m.bot) return;
      var t = String(m.text || "").trim();
      if (!t || t.length > 200) return;
      arr.push({ k: k, ts: Number(m.ts) || 0, who: String(m.uid || ""), name: String(m.name || ""), text: t });
    });
    arr.sort(function (a, b) { return a.ts - b.ts; });
    return arr.slice(-(limit || 6));
  }
  async function askAI(q, short, ms) {
    var proxy = aiProxy();
    if (!proxy) return { err: "no proxy" };
    var hist = roomHistory(6), contents = [];
    hist.forEach(function (h) {
      var role = "user";
      var line = (h.name ? h.name + ": " : "") + h.text.slice(0, 150);
      var last = contents[contents.length - 1];
      if (last && last.role === role) last.parts[0].text += "\n" + line;
      else contents.push({ role: role, parts: [{ text: line }] });
    });
    contents.push({ role: "user", parts: [{ text: q }] });
    var body = {
      system_instruction: { parts: [{ text: short
        ? "انت «عواطلي»، بوت في شات اسمه «قروب العواطلية». اتكلم مصري طبيعي، سطر أو اتنين (أقل من 140 حرف). لو حد سأل عن الموقع: قول إنه شات فيه غرف ومايكات صوتية وألعاب وهدايا. لو سؤال ديني أو علمي: إجابة قصيرة صحيحة ومحترمة، ولو مش متأكد قول «مش متأكد يا صاحبي». لو هزار شارك فيه. ممنوع تتهرب من السؤال أو ترد بكلام مالوش علاقة. متقولش انك بوت إداري."
        : "انت «عواطلي»، بوت في شات اسمه «قروب العواطلية». اتكلم مصري طبيعي، سطر أو اتنين (أقل من 140 حرف). لو حد سأل عن الموقع: قول إنه شات فيه غرف ومايكات صوتية وألعاب وهدايا. لو سؤال ديني أو علمي: إجابة قصيرة صحيحة ومحترمة، ولو مش متأكد قول «مش متأكد يا صاحبي». لو هزار شارك فيه. ممنوع تتهرب من السؤال أو ترد بكلام مالوش علاقة. متقولش انك بوت إداري." }] },
      contents: contents,
      generationConfig: { temperature: 0.95, maxOutputTokens: short ? 60 : 120, topP: 0.95 }
    };
    var ctrl = null, timer = 0, res = null;
    try {
      ctrl = new AbortController();
      timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, ms || 4000);
      res = await fetch(proxy, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ model: AI_MODEL, body: body }), signal: ctrl.signal
      });
    } catch (e) {
      clearTimeout(timer);
      return { err: "timeout/net" };
    }
    clearTimeout(timer);
    if (!res.ok) return { err: "http " + res.status, status: res.status };
    var data = null;
    try { data = await res.json(); } catch (e) { return { err: "bad json", status: res.status }; }
    if (data && data.error) return { err: "api error", status: res.status };
    var parts = (((data || {}).candidates || [])[0] || {}).content || {};
    var out = (parts.parts || []).map(function (p) { return String(p.text || ""); }).join(" ").trim();
    if (!out) return { err: "empty", status: res.status };
    return { text: out.replace(/\s+/g, " ").slice(0, 300), status: res.status };
  }
  function aiDownLine() {
    var now = Date.now();
    if (now - VB.aiDown < 120000) return "";
    VB.aiDown = now;
    return "الرد الذكي واقف مؤقتًا (الخدمة مش متاحة دلوقتي) — هحاول تاني بعد شوية.";
  }

  /* ---------- رد متدفق: ننطق أول جملة بمجرد وصولها ---------- */
  async function askAIStream(q, onFirst) {
    var proxy = aiProxy();
    if (!proxy) return null;
    var hist = roomHistory(6), contents = [];
    hist.forEach(function (h) {
      var line = (h.name ? h.name + ": " : "") + h.text.slice(0, 150);
      var last = contents[contents.length - 1];
      if (last && last.role === "user") last.parts[0].text += "\n" + line;
      else contents.push({ role: "user", parts: [{ text: line }] });
    });
    contents.push({ role: "user", parts: [{ text: q }] });
    var body = {
      system_instruction: { parts: [{ text: "انت «عواطلي»، بوت في شات اسمه «قروب العواطلية». اتكلم مصري طبيعي، سطر أو اتنين (أقل من 140 حرف). لو حد سأل عن الموقع: قول إنه شات فيه غرف ومايكات صوتية وألعاب وهدايا. لو سؤال ديني أو علمي: إجابة قصيرة صحيحة ومحترمة، ولو مش متأكد قول «مش متأكد يا صاحبي». لو هزار شارك فيه. ممنوع تتهرب من السؤال أو ترد بكلام مالوش علاقة. متقولش انك بوت إداري." }] },
      contents: contents,
      generationConfig: { temperature: 0.95, maxOutputTokens: 120, topP: 0.95 }
    };
    var ctrl = new AbortController();
    var timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 9000);
    var res;
    try {
      res = await fetch(proxy + "/stream", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ model: AI_MODEL, body: body }), signal: ctrl.signal
      });
    } catch (e) { clearTimeout(timer); return null; }
    if (!res.ok || !res.body || !res.body.getReader) { clearTimeout(timer); return null; }
    var ct = String(res.headers.get("content-type") || "");
    if (!/event-stream/.test(ct)) {
      clearTimeout(timer);
      var j = null;
      try { j = await res.json(); } catch (e) { return null; }
      var t0 = ((((j || {}).candidates || [])[0] || {}).content || {}).parts || [];
      var txt0 = t0.map(function (x) { return x.text || ""; }).join("").trim();
      if (!txt0) return null;
      if (onFirst) { try { onFirst(txt0); } catch (e) {} }
      return txt0;
    }
    var reader = res.body.getReader(), dec = new TextDecoder(), buf = "", full = "", spoke = false, spokeLen = 0;
    try {
      for (;;) {
        var rd = await reader.read();
        if (rd.done) break;
        buf += dec.decode(rd.value, { stream: true });
        var idx;
        while ((idx = buf.indexOf("\n")) >= 0) {
          var line = buf.slice(0, idx).trim();
          buf = buf.slice(idx + 1);
          if (line.indexOf("data:") !== 0) continue;
          var raw = line.slice(5).trim();
          if (!raw || raw === "[DONE]") continue;
          var jj = null;
          try { jj = JSON.parse(raw); } catch (e) { continue; }
          var parts = (((jj.candidates || [])[0] || {}).content || {}).parts || [];
          for (var i = 0; i < parts.length; i++) full += (parts[i].text || "");
          if (!spoke) {
            var mm = full.match(/^[\s\S]{10,}?[.!؟\n]/);
            if (mm && mm[0].trim().length >= 10) {
              spoke = true;
              spokeLen = full.length;
              if (onFirst) { try { onFirst(mm[0].trim()); } catch (e) {} }
            }
          }
        }
      }
    } catch (e) {}
    clearTimeout(timer);
    if (!full.trim()) return null;
    return full.trim();
  }

  async function replyVoice(text, m) {
    var k1 = "";
    VB.room = S().room;
    if (!VB.on) VB.on = true;
    if (!VB.seat) await takeSeat();
    /* منلمسش VB.hold: لو فيه أمر طلوع صريح البوت يفضل على المايك */
    pill();
    VB.busy = true; pill();
    var who = String((m && m.name) || "").trim().split(" ")[0].slice(0, 16);
    var q = (who ? who + ": " : "") + (String(text || "").trim() || "هاي");
    var firstSpoken = "";
    function sayFirst(t) {
      if (firstSpoken) return;
      firstSpoken = t;
      VB.busy = false;
      k1 = botSay(t);
      try { if (k1) { VB.seen[k1] = 1; speak(t, "msg:" + k1); } } catch (e) {}
    }
    var full = null;
    try { full = await askAIStream(q, sayFirst); } catch (e) { full = null; }
    if (full && !firstSpoken) sayFirst(full);
    if (!full) {
      /* المسار المتدفق فشل: نداء عادي بمهلة قصيرة */
      var r = null;
      try { r = await askAI(q, false, 4000); } catch (e) { r = { err: "throw" }; }
      if (r && r.text) { if (!firstSpoken) sayFirst(r.text); }
    }
    /* باقي الرد (بعد أول جملة) يتكتب نص في الشات من غير نطق */
    try {
      if (full && firstSpoken && full.length > firstSpoken.length + 8) {
        var rest = full.slice(full.indexOf(firstSpoken) + firstSpoken.length).trim();
        if (rest && rest.length > 3) { var kr = botSay(rest); if (kr) VB.seen[kr] = 1; try { speak(rest, "rest:" + k1); } catch (e) {} }
      }
    } catch (e) {}
    VB.busy = false;
    if (false && r && r.text) {
      if (r.text === VB.lastSay) { return; }
      VB.lastSay = r.text;
      var kk = botSay(r.text);
      /* نطق فورًا (من غير انتظار tick 1.2s) — وبنعلّمه مقروء للـtick */
      try { if (kk) { VB.seen[kk] = 1; speak(r.text, "msg:" + kk); } } catch (e) {}
      /* مهم: نمسك المقعد لحد ما الصوت يبدأ — وإلا البوت ينزل قبل ما ينطق */
      VB.busy = true;
      clearTimeout(VB.busyT);
      VB.busyT = setTimeout(function () { VB.busy = false; }, 20000);
      return;
    }
    /* فشل الرد الذكي: مفيش أي رد جاهز — نسكت بدل ما نكرر نفس الجملة */
    return;
  }

  /* ---------- متابعة الشات ---------- */
  function tick() {
    try {
      if (!VB.speaking && VB.q.length) drainQ();
      var st = S(), room = st.room, ms = st.msgs || {};
      if (!room) return;
      /* صوت البوت بيتزامن من الإعدادات: أي واحد يختار صوت، الكل يسمعه فورًا */
      var sv = String(((st.settings) || {}).botVoice || "").trim();
      if (sv && sv !== VB.geminiVoice) { VB.geminiVoice = sv; try { localStorage.setItem("md_vb_voice2", sv); } catch (e) {} }
      if (!VB.based) {
        /* أول قراءة بعد التحميل: علّم كل الرسايل القديمة كمقروءة، عشان «بوت» قديمة متشغّلش البوت */
        VB.based = 1;
        Object.keys(ms).forEach(function (k) { VB.seen[k] = 1; });
        return;
      }
      if (VB.room && VB.room !== room) {
        /* اتنقل لغرفة تانية: نسيب مقعد الغرفة القديمة ونقعد في الجديدة — من غير ما البوت ينزل */
        var oldRoom = VB.room, oldSeat = VB.seat;
        VB.room = room; VB.seat = null;
        if (oldSeat) { try { A().dbSet("mics/" + oldRoom + "/" + oldSeat, null); } catch (e) {} }
        if (VB.on) setTimeout(keepSeat, 400);
      }
      Object.keys(ms).forEach(function (k) {
        var m = ms[k] || {};
        if (VB.seen[k]) return;
        VB.seen[k] = 1;
        if (m.bot && m.vb) { speak(m.text || "", "msg:" + k); return; }
        if (m.bot || m.type === "sys") return;
        var t = String(m.text || "").trim();
        if (!t || t.length > 60) return;
        var low = t.replace(/[!؟.,،]/g, "").trim();
        /* كلمة التشغيل بقت «عواطلي» — و«بوت» سايبينها للغباء الاصطناعي */
        var atMe = /^(يا\s+)?عواطلي(\s|$)/.test(low) || low === "عواطلي";
        if (atMe) {
          var rest = low.replace(/^(يا\s+)?عواطلي\s*/, "").trim();
          /* أمر صريح بس: جملة قصيرة تبدأ بفعل الطلوع/النزول — أي سؤال فيه «اطلع» مش أمر */
          var isAsk = /(مين|ليه|ليش|ازاي|إزاي|قالك|قالت|مش|هل|هو|هي|\?|؟)/.test(rest);
          var shortCmd = rest.length <= 26 && !isAsk;
          if (shortCmd && /^(انزل|نزل|انزل من|قوم|اطلع برة|اطلع بره)/.test(rest)) { deactivate(); return; }
          if (shortCmd && /^(اطلع|طلع|تعالى|يلا اطلع|يلا طلع)/.test(rest)) { activate(); return; }
          replyVoice(rest || "هاي", m); return;
        }
        /* جاهز ومقفول: «بوت دبل واو» — محمد لسه بيأكد المعنى، بنشغّله لما يقول */
        if (VB.wowEnabled && /^بوت\s+دبل\s*واو$/.test(low)) { botSay("دبل واو 🔥"); return; }
      });
    } catch (e) {}
  }
  setTimeout(testBtnBoot, 1200);
  /* إبقاء الـSpace صاحي: ping كل 4 دقايق (بدون توليد) */
  setInterval(function () {
    try { fetch(ttsProxy() + "/warm", { mode: "cors" }).catch(function () {}); } catch (e) {}
  }, 240000);
  window.__vbTick = setInterval(tick, 1200);
  /* مقعد البوت عند التحميل يتمسح — البوت ميقعدش على المايك لوحده */
  setTimeout(function () { try { purgeStale(true); } catch (e) {} }, 1500);
  setInterval(function () { try { purgeStale(); } catch (e) {} }, 5000);
  /* خلص كلامه ومحدش قاله يفضل: ينزل لوحده بعد ثانيتين */
  var IDLE = 0;
  setInterval(function () {
    try {
      if (!VB.on || VB.hold || VB.speaking || VB.busy) { IDLE = 0; return; }
      if (!IDLE) { IDLE = Date.now(); return; }
      if (Date.now() - IDLE > 60000) { IDLE = 0; deactivate(true); }
    } catch (e) {}
  }, 700);
  /* heartbeat للقفل كل 5 ثواني */
  window.__vbBeat = setInterval(function () {
    try {
      if (!VB.on) return;
      if (!isLeader()) { if (VB.seat && !botSeatRec()) { VB.seat = null; } return; }
      var f = A(), b = botSeatRec();
      if (b) f.dbUpdate("mics/" + S().room + "/" + b.seat, { ts: f.nowTs() });
    } catch (e) {}
  }, 5000);
  setInterval(function () { if (VB.on) keepSeat(); }, 6000);

  /* أي صوت تاني يشتغل يوقف كلام البوت */
  document.addEventListener("play", function () { try { window.speechSynthesis && window.speechSynthesis.cancel(); VB.speaking = false; pill(); } catch (e) {} }, true);
  try { if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = function () { arVoice(); }; } catch (e) {}

  /* ---------- اختيار صوت البوت (أدمن/مالك بس) ---------- */
  var VOICES = [
    ["chatbot-eg", "صوت البوت (مصري)", "Chatterbox — لهجة مصرية · الأسرع", "", ""],
    ["el-george", "چورچ", "ElevenLabs — عربي بلكنة أجنبية", "eleven", "JBFqnCBsd6RMkjVDRZzb"],
    ["el-adam", "آدم", "ElevenLabs — عربي بلكنة أجنبية", "eleven", "pNInz6obpgDQGcFmaJgB"],
    ["el-brian", "برايان", "ElevenLabs — عربي بلكنة أجنبية", "eleven", "nPczCjzI2devNBz1zQrb"],
    ["el-charlie", "تشارلي", "ElevenLabs — عربي بلكنة أجنبية", "eleven", "IKne3meq5aSn9XLyUdCD"],
    ["el-roger", "روجر", "ElevenLabs — عربي بلكنة أجنبية", "eleven", "CwhRBWXzGAHq8TQ4Fs17"]
  ];
  function voiceEntry(id) {
    var s = String(id || "");
    for (var i = 0; i < VOICES.length; i++) if (VOICES[i][0] === s) return VOICES[i];
    return null;
  }
  function ttsUrlFor(id, chunk) {
    var base = ttsProxy();
    if (!base) return "";
    var e = voiceEntry(id) || VOICES[0];
    var eng = String(e[3] || ""), vid = String(e[4] || e[0]);
    return base + "/tts?voice=" + encodeURIComponent(vid) + "&text=" + encodeURIComponent(chunk) + (eng ? "&engine=" + eng : "");
  }
  var PV = null, PVID = null;
  function vName(id) {
    for (var i = 0; i < VOICES.length; i++) if (VOICES[i][0] === id) return VOICES[i][1];
    return id;
  }
  function sampleUrl(id) { return "voices/" + String(id).toLowerCase() + ".mp3"; }
  function isAdmin() {
    var r = String(me().role || "").toLowerCase();
    return r === "owner" || r === "owneress" || r === "admin";
  }
  function stopPreview() {
    try { if (PV) { PV.onended = null; PV.pause(); PV.src = ""; } } catch (e) {}
    PV = null; PVID = null;
  }
  function preview(id) {
    stopSpeech();
    stopPreview();
    try {
      PV = new Audio(ttsUrlFor(id, "أهلاً، أنا عواطلي، كده صوتي"));
      PVID = id;
      PV.onended = function () { stopPreview(); paintRows(); };
      var pr = PV.play();
      if (pr && pr.catch) pr.catch(function () { stopPreview(); paintRows(); say("مش قادر أشغّل العينة"); });
      paintRows();
    } catch (e) { say("مش قادر أشغّل العينة"); }
  }
  async function chooseVoice(id) {
    var F = A();
    if (!F) return;
    var ok = false;
    try { ok = await F.dbSet("settings/botVoice", id); } catch (e) { ok = false; }
    if (ok === false) { say("مش مسموح — الأدمن بس اللي يغيّر الصوت"); return; }
    VB.geminiVoice = id;
    try { localStorage.setItem("md_vb_voice2", id); } catch (e) {}
    stopPreview();
    say("صوت عواطلي بقى " + vName(id) + " ✅");
    paintRows();
  }
  function paintRows() {
    var box = document.getElementById("vbvList");
    if (!box) return;
    var cur = String(VB.geminiVoice || "Charon");
    for (var i = 0; i < box.children.length; i++) {
      var row = box.children[i], id = row.getAttribute("data-v");
      var on = id === cur, playing = id === PVID;
      row.style.borderColor = on ? "rgba(167,139,250,.95)" : "rgba(255,255,255,.10)";
      row.style.background = on ? "rgba(139,92,246,.22)" : "rgba(255,255,255,.05)";
      var pb = row.querySelector("[data-p]");
      if (pb) pb.textContent = playing ? "⏹ وقف" : "▶ سمّع";
      var sb = row.querySelector("[data-s]");
      if (sb) {
        sb.textContent = on ? "✓ الحالي" : "اختار";
        sb.style.background = on ? "rgba(139,92,246,.85)" : "rgba(255,255,255,.12)";
        sb.style.opacity = on ? "1" : ".95";
      }
    }
  }
  function closeSheet() {
    var el = document.getElementById("vbVoiceSheet");
    if (el) el.remove();
    stopPreview();
  }
  function openSheet() {
    closeSheet();
    var wrap = document.createElement("div");
    wrap.id = "vbVoiceSheet";
    wrap.setAttribute("dir", "rtl");
    wrap.style.cssText = "position:fixed;inset:0;z-index:61;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;-webkit-tap-highlight-color:transparent";
    var sheet = document.createElement("div");
    sheet.style.cssText = "width:100%;max-width:430px;margin:0 auto;max-height:78vh;overflow:auto;background:#171423;color:#fff;border-radius:20px 20px 0 0;padding:12px 12px 20px;box-sizing:border-box;box-shadow:0 -8px 30px rgba(0,0,0,.5);font-family:inherit";
    var h = document.createElement("div");
    h.style.cssText = "display:flex;align-items:center;gap:8px;padding:2px 4px 10px";
    h.innerHTML = '<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:15px">صوت عواطلي 🎙️</div>' +
      '<div style="font-size:11px;opacity:.6;margin-top:2px">اختار الصوت اللي البوت يتكلم بيه — بيتحفظ لكل اللي في الغرفة</div></div>';
    var x = document.createElement("button");
    x.type = "button"; x.textContent = "✕";
    x.style.cssText = "background:rgba(255,255,255,.10);color:#fff;border:0;border-radius:999px;width:30px;height:30px;font-size:14px;line-height:1;flex:0 0 auto";
    x.onclick = function (ev) { ev.stopPropagation(); closeSheet(); };
    h.appendChild(x);
    sheet.appendChild(h);

    var list = document.createElement("div");
    list.id = "vbvList";
    var cur = String(VB.geminiVoice || "Charon");
    for (var i = 0; i < VOICES.length; i++) {
      (function (v) {
        var row = document.createElement("div");
        row.setAttribute("data-v", v[0]);
        row.style.cssText = "display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:14px;border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.05);margin-bottom:8px";
        var info = document.createElement("div");
        info.style.cssText = "flex:1;min-width:0";
        info.innerHTML = '<div style="font-weight:700;font-size:14px;line-height:1.25">' + v[1] +
          ' <span style="opacity:.45;font-size:10px;font-weight:400">' + v[0] + '</span></div>' +
          '<div style="font-size:11px;opacity:.62;margin-top:1px">' + v[2] + '</div>';
        var pb = document.createElement("button");
        pb.type = "button"; pb.setAttribute("data-p", v[0]); pb.textContent = "▶ سمّع";
        pb.style.cssText = "background:rgba(255,255,255,.10);color:#fff;border:0;border-radius:999px;padding:7px 11px;font-size:12px;font-family:inherit;flex:0 0 auto";
        pb.onclick = function (ev) {
          ev.stopPropagation(); ev.preventDefault();
          if (PVID === v[0]) { stopPreview(); paintRows(); return; }
          preview(v[0]);
        };
        var sb = document.createElement("button");
        sb.type = "button"; sb.setAttribute("data-s", v[0]); sb.textContent = (v[0] === cur ? "✓ الحالي" : "اختار");
        sb.style.cssText = "background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:999px;padding:7px 11px;font-size:12px;font-family:inherit;flex:0 0 auto";
        sb.onclick = function (ev) { ev.stopPropagation(); ev.preventDefault(); chooseVoice(v[0]); };
        row.appendChild(info); row.appendChild(pb); row.appendChild(sb);
        list.appendChild(row);
      })(VOICES[i]);
    }
    sheet.appendChild(list);
    var foot = document.createElement("div");
    foot.style.cssText = "font-size:10.5px;opacity:.45;text-align:center;padding:6px 4px 0;line-height:1.5";
    foot.textContent = "العينة بتشتغل من ملف محفوظ — من غير ما تستهلك حصة الصوت.";
    sheet.appendChild(foot);
    wrap.appendChild(sheet);
    wrap.addEventListener("click", function (ev) { if (ev.target === wrap) closeSheet(); });
    document.body.appendChild(wrap);
    paintRows();
  }

  /* ضغطة على مقعد البوت وهو على المايك = قايمة الأصوات (أدمن/مالك) */
  document.addEventListener("click", function (ev) {
    try {
      var w = document.getElementById("micSeats");
      if (!w || !w.children) return;
      var el = ev.target;
      while (el && el.parentNode && el.parentNode !== w) el = el.parentNode;
      if (!el || el === w || el.parentNode !== w) return;
      var idx = Array.prototype.indexOf.call(w.children, el) + 1;
      if (!idx) return;
      var b = botSeatRec();
      if (!b || String(b.seat) !== String(idx)) return;   /* مش مقعد البوت */
      if (!VB.on) return;                                  /* البوت لازم يكون على المايك */
      if (!isAdmin()) return;
      ev.preventDefault(); ev.stopPropagation();
      openSheet();
    } catch (e) {}
  }, true);

  window.__voicebot = { activate: activate, deactivate: deactivate, speak: speak, stop: stopSpeech, voices: arVoices, seat: takeSeat, url: engineUrl, azure: azureUrl, gemini: geminiUrl, setProxy: function (u) { TTS_PROXY = String(u || ""); normalizeEngine(); }, state: function () { return { on: VB.on, seat: VB.seat, speaking: VB.speaking, off: VB.off, engine: VB.engine, plays: VB.plays, spokenCount: Object.keys(VB.spoken).length, voice: (arVoice() || {}).name || null, botVoice: VB.geminiVoice, hold: VB.hold, busy: VB.busy, lastSay: VB.lastSay, q: VB.q.length }; }, askAI: askAI, test: function () { unlockAudio(); VB.gen++; stopAudio(); playChunks(splitText("أهلاً بيك، أنا عواطلي، الصوت شغال كده", 120), 0, VB.gen); }, ask: function (t) { try { return replyVoice(String(t || ""), { name: (me().name || "") }); } catch (e) {} }, picker: openSheet, setVoice: chooseVoice, voices2: VOICES };
})();
