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
  /* عنوان Worker الصوت (جيمناي). بيتقرأ من settings.ttsProxy ولو مش موجود يستخدم الثابت ده */
  var TTS_PROXY = "https://mafia-tts.max62076207.workers.dev";
  var VB = { on: false, seat: null, room: null, seen: {}, lastAct: 0, speaking: false, off: false, guard: 0, based: 0, wowEnabled: false, audio: null, queue: 0, gen: 0, spoken: {}, plays: 0 };
  try { VB.engine = localStorage.getItem("md_vb_engine") || "auto"; } catch (e) { VB.engine = "auto"; }
  function normalizeEngine() {
    if (VB.engine !== "auto") return;
    VB.engine = ttsProxy() ? "gemini" : "azure:shakir";
  }
  try { VB.off = localStorage.getItem("md_vb_off") === "1"; } catch (e) {}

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
    var base = ttsProxy();
    if (!base) return "";
    return base + "/tts?voice=" + encodeURIComponent(VB.geminiVoice || "Kore") + "&text=" + encodeURIComponent(chunk);
  }
  function engineUrl(chunk) {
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
    if (i >= list.length) { VB.speaking = false; VB.audio = null; pill(); return; }
    var a;
    try { a = new Audio(); } catch (e) { return speakDevice(list.slice(i).join(" ")); }
    a.preload = "auto";
    a.src = engineUrl(list[i]);
    VB.audio = a;
    a.onended = function () { if (gen === VB.gen) playChunks(list, i + 1, gen); };
    a.onerror = function () {
      VB.audio = null;
      if (gen !== VB.gen) return;
      /* لو الصوت العصبي فشل: جوجل، وبعدين صوت الجهاز */
      if (/^gemini/.test(VB.engine)) { VB.engine = "azure:shakir"; playChunks(list, i, gen); return; }
      if (/^azure/.test(VB.engine)) { VB.engine = "google"; playChunks(list, i, gen); return; }
      speakDevice(list.slice(i).join(" "));
    };
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () { VB.audio = null; if (gen === VB.gen) speakDevice(list.slice(i).join(" ")); });
    VB.speaking = true; pill();
  }
  function speak(text, id) {
    if (VB.off) return;
    var t = clampText(text);
    if (!t) return;
    var key = String(id || (t.slice(0, 40) + "|" + t.length));
    if (VB.spoken[key]) return;               /* نفس الرسالة متتقراش تاني أبدًا */
    VB.spoken[key] = 1;
    var keys = Object.keys(VB.spoken);
    if (keys.length > 400) { for (var q = 0; q < 150; q++) delete VB.spoken[keys[q]]; }
    VB.gen++;                                  /* يلغي أي جملة شغالة */
    quietOthers();
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    stopAudio();
    VB.plays++;
    normalizeEngine();
    if (VB.engine !== "device" && !/^v:/.test(VB.engine)) { playChunks(splitText(t, 220), 0, VB.gen); return; }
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
    /* اختيار الصوت: جوجل الطبيعي + أي أصوات عربية على الجهاز */
    try {
      var opts = [];
      if (ttsProxy()) opts.push({ id: "gemini", label: "جيمناي" });
      opts = opts.concat([
        { id: "azure:shakir", label: "عواطلي (مصري)" },
        { id: "azure:salma", label: "سلمى (مصري)" },
        { id: "azure:hamed", label: "حامد (سعودي)" },
        { id: "google", label: "جوجل" },
        { id: "device", label: "صوت الجهاز" }
      ]);
      var vs = arVoices();
      for (var q = 0; q < vs.length; q++) opts.push({ id: "v:" + vs[q].name, label: String(vs[q].name).slice(0, 12) });
      var curIdx = 0;
      for (var z0 = 0; z0 < opts.length; z0++) if (opts[z0].id === VB.engine) curIdx = z0;
      var vb2 = document.createElement("button");
      vb2.type = "button";
      vb2.textContent = "🔉 " + opts[curIdx].label + (opts.length > 1 ? " (" + (curIdx + 1) + "/" + opts.length + ")" : "");
      vb2.title = "غيّر صوت البوت";
      vb2.style.cssText = "background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:999px;height:26px;padding:0 8px;font-size:11px;line-height:1;max-width:46vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
      vb2.onclick = function (ev) {
        ev.stopPropagation();
        var list = [];
        if (ttsProxy()) list.push({ id: "gemini", label: "جيمناي" });
        list = list.concat([
          { id: "azure:shakir", label: "عواطلي (مصري)" },
          { id: "azure:salma", label: "سلمى (مصري)" },
          { id: "azure:hamed", label: "حامد (سعودي)" },
          { id: "google", label: "جوجل" },
          { id: "device", label: "صوت الجهاز" }
        ]);
        var vv = arVoices();
        for (var i2 = 0; i2 < vv.length; i2++) list.push({ id: "v:" + vv[i2].name, label: String(vv[i2].name).slice(0, 12) });
        var k2 = 0;
        for (var j2 = 0; j2 < list.length; j2++) if (list[j2].id === VB.engine) k2 = j2;
        var next = list[(k2 + 1) % list.length];
        VB.engine = next.id;
        try { localStorage.setItem("md_vb_engine", VB.engine); } catch (e) {}
        stopSpeech();
        speak("أهلاً بيك، ده صوتي الجديد");
        setTimeout(pill, 60);
      };
      el.appendChild(vb2);
    } catch (e) {}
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
    /* بنحاول كذا مرة — أول ثانية بعد ما العضو يكتب ممكن القواعد/الاتصال يكونوا لسه */
    for (var attempt = 0; attempt < 3; attempt++) {
      var ok = false;
      try {
        ok = await F.dbSet("mics/" + room + "/" + free, { uid: BOT_UID, name: botName(), ts: F.nowTs(), bot: 1 });
      } catch (e) { ok = false; }
      if (ok) { VB.seat = free; VB.room = room; return true; }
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
    if (!room || !F) return;
    try {
      var r = F.push(F.dbRef("rooms/" + room + "/messages"), {
        uid: BOT_UID, name: botName(), role: "bot", color: "#8b5cf6",
        type: "sys", bot: 1, vb: 1, text: String(text).slice(0, 300), ts: F.nowTs()
      });
      /* بنعلّمه مقروء عشان tick مايقراهوش تاني — البوت بيتكلم مرة واحدة بس */
      try {
        if (r && r.key) VB.seen[r.key] = 1;
      } catch (e) {}
    } catch (e) {}
    speak(text, "btext:" + String(text).slice(0, 80));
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
  async function replyVoice(text, m) {
    VB.room = S().room;
    if (!VB.seat) await takeSeat();
    VB.on = true;
    pill();
    var out = pickReply(text, whoName(m));
    setTimeout(function () { speak(out); }, 120);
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
        if (m.bot && m.vb) { speak(m.text || "", "btext:" + String(m.text || "").slice(0, 80)); return; }
        if (m.bot || m.type === "sys") return;
        var t = String(m.text || "").trim();
        if (!t || t.length > 60) return;
        var low = t.replace(/[!؟.,،]/g, "").trim();
        /* كلمة التشغيل بقت «عواطلي» — و«بوت» سايبينها للغباء الاصطناعي */
        var atMe = /^(يا\s+)?عواطلي(\s|$)/.test(low) || low === "عواطلي";
        if (atMe) {
          var rest = low.replace(/^(يا\s+)?عواطلي\s*/, "").trim();
          if (/انزل|نزل|قوم|اطلع برة|اطلع بره/.test(rest)) { deactivate(); return; }
          if (/اطلع|طلع|على المايك|عالمايك|المايك/.test(rest)) { activate(); return; }
          replyVoice(rest || "هاي", m); return;
        }
        /* جاهز ومقفول: «بوت دبل واو» — محمد لسه بيأكد المعنى، بنشغّله لما يقول */
        if (VB.wowEnabled && /^بوت\s+دبل\s*واو$/.test(low)) { botSay("دبل واو 🔥"); return; }
      });
    } catch (e) {}
  }
  window.__vbTick = setInterval(tick, 1200);
  setInterval(function () { if (VB.on) keepSeat(); }, 6000);

  /* أي صوت تاني يشتغل يوقف كلام البوت */
  document.addEventListener("play", function () { try { window.speechSynthesis && window.speechSynthesis.cancel(); VB.speaking = false; pill(); } catch (e) {} }, true);
  try { if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = function () { arVoice(); }; } catch (e) {}
  window.__voicebot = { activate: activate, deactivate: deactivate, speak: speak, stop: stopSpeech, voices: arVoices, seat: takeSeat, url: engineUrl, azure: azureUrl, gemini: geminiUrl, setProxy: function (u) { TTS_PROXY = String(u || ""); normalizeEngine(); }, state: function () { return { on: VB.on, seat: VB.seat, speaking: VB.speaking, off: VB.off, engine: VB.engine, plays: VB.plays, spokenCount: Object.keys(VB.spoken).length, voice: (arVoice() || {}).name || null }; } };
})();
