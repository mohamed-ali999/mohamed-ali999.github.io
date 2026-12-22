/* lock.js v9 — «حماية حسابك»: باسورد إضافي قبل الدخول للحساب.
   - الباسورد مش متخزن زي ما هو: SHA-256 مع salt عشوائي لكل مستخدم (Web Crypto).
   - التخزين: locks/<uid> = {salt, hash, enabled, lastOk} — قراءة وكتابة لصاحب الحساب بس (قواعد Firebase v36).
   - القفل بيظهر قبل الغرفة وقبل أي بيانات لو آخر دخول ناجح عدّى عليه أكتر من ساعة.
   - مفيش استرجاع: لا كود ولا أدمن. التعطيل بس من داخل الحساب بالباسورد الصح.
   - ملف مستقل: مش بيلمس منطق الموقع، بيضيف كارت في الإعدادات وشاشة قفل بس.
   - v6: بياخد Firebase من window.__app، ولو مش موجود بيهيّئ نسخته بنفسه — عشان ما يتكسرش لو الموقع غيّر أسماء الدوال العامة.
   - v7: الشاشة بتفرض pointer-events:auto!important على نفسها — سكربت «sweep» في index.html بيلغي الضغط على أي طبقة فوق شاشة الدخول.
   - v9: كارت الشاشة بقى كلاس مستقل (mdlk-card) عشان ما يورثش شكل .card بتاع الموقع؛ ألوان الشاشة والكارت من متغيرات الموقع نفسه (--bg/--line/--txt/--dim/--acc/--err/--ok): كارت أبيض، حدود زرقا خفيفة، أيقونة غامقة، زرار زي أزرار الموقع. */
(function () {
  if (window.__acctLockGuard) return;

  var HOUR = 3600000, MINLEN = 6, PATH = "locks/", MAXTRY = 5, COOL = 30000;
  var HINT = "خد سكرين، من غير الباس مش هتعرف تدخل حسابك";

  var S = { uid: null, lock: null, released: false, tries: 0, coolUntil: 0, el: null };

  /* ---------- أدوات ---------- */
  function $(id) { return document.getElementById(id); }
  function hex(buf) {
    var o = "", i, v;
    for (i = 0; i < buf.length; i++) { v = buf[i].toString(16); o += v.length < 2 ? "0" + v : v; }
    return o;
  }
  function saltHex() {
    var a = new Uint8Array(16);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return hex(a);
  }
  async function hashPw(pw, salt) {
    var data = new TextEncoder().encode(salt + ":" + pw);
    var d = await window.crypto.subtle.digest("SHA-256", data);
    return hex(new Uint8Array(d));
  }
  /* ---------- فايربيز: من الموقع لو متاح، وإلا نسخة خاصة بالميزة ---------- */
  var CFG = {
    apiKey: "AIzaSyAwSu43CiHHXTwZmcYr26NonC7efzVbVw4",
    authDomain: "mafiachat99.firebaseapp.com",
    databaseURL: "https://mafiachat99-default-rtdb.firebaseio.com",
    projectId: "mafiachat99"
  };
  var F = null, Fwait = null;
  function fb() {
    if (F) return Promise.resolve(F);
    if (Fwait) return Fwait;
    Fwait = (async function () {
      try {
        var d = await import("https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js");
        var a = await import("https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js");
        var app = window.__app, auth, db;
        if (app && app.db && app.auth) { auth = app.auth; db = app.db; }
        else {
          var am = await import("https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js");
          var apps = (am.getApps ? am.getApps() : []);
          var fbapp = apps.length ? am.getApp() : am.initializeApp(CFG);
          auth = a.getAuth(fbapp); db = d.getDatabase(fbapp);
        }
        F = { auth: auth, db: db, ref: d.ref, get: d.get, set: d.set, signOut: a.signOut, authStateReady: a.authStateReady };
        return F;
      } catch (e) { Fwait = null; return null; }
    })();
    return Fwait;
  }
  function myUid() {
    var a = window.__app;
    return (a && a.auth && a.auth.currentUser && a.auth.currentUser.uid) || (a && a.prof && a.prof.uid) || "";
  }
  function profName() {
    var a = window.__app;
    return (a && a.prof && a.prof.username) || "";
  }
  async function readLock(uid) {
    var f = await fb();
    if (!f) return { ok: false, err: "NOFB" };
    try {
      var snap = await f.get(f.ref(f.db, PATH + uid));
      return { ok: true, val: snap.val() };
    } catch (e) {
      return { ok: false, err: (e && (e.code || e.message)) || "ERR" };
    }
  }
  async function writeLock(uid, obj) {
    var f = await fb();
    if (!f) return { ok: false, err: "NOFB" };
    try { await f.set(f.ref(f.db, PATH + uid), obj); return { ok: true }; }
    catch (e) { return { ok: false, err: (e && (e.code || e.message)) || "ERR" }; }
  }
  function rulesMsg(err) {
    return /permission|denied/i.test(String(err || ""))
      ? "قواعد Firebase الجديدة (v36) لسه مترفعتش — لازم تترفع الأول عشان الميزة تشتغل."
      : "مش قادر أحفظ دلوقتي — جرّب تاني بعد شوية.";
  }
  function say(el, msg) { if (el) { el.textContent = msg || ""; } }

  /* ---------- الشكل ---------- */
  function css() {
    if ($("mdlkCSS")) return;
    var st = document.createElement("style");
    st.id = "mdlkCSS";
    st.textContent =
      "#mdlkS{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:20px;background:var(--bg,#eaf4ff);color:var(--txt,#0f2138);direction:rtl;font-family:inherit;text-align:center;pointer-events:auto!important}" +
      "#mdlkS .mdlk-card{max-width:420px;width:100%;box-sizing:border-box;background:#fff;border:1px solid var(--line,rgba(59,130,246,.28));border-radius:14px;padding:22px 18px;box-shadow:0 6px 18px rgba(76,29,149,.10)}" +
      "#mdlkS .ic{width:52px;height:52px;margin:0 auto 10px;border-radius:14px;background:var(--bg,#eaf4ff);border:1px solid var(--line,rgba(59,130,246,.28));display:flex;align-items:center;justify-content:center}" +
      "#mdlkS .ic svg{width:26px;height:26px;stroke:var(--txt,#0f2138);fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}" +
      "#mdlkS h2{margin:0 0 6px;font-size:19px;font-weight:800;color:var(--txt,#0f2138)}" +
      "#mdlkS .who{display:inline-block;margin:0 0 12px;padding:3px 10px;border-radius:999px;background:var(--bg,#eaf4ff);border:1px solid var(--line,rgba(59,130,246,.28));color:var(--acc,#2563eb);font-size:12px;font-weight:700;direction:ltr}" +
      "#mdlkS p{margin:0 0 14px;font-size:13px;line-height:1.8;color:var(--dim,#5b7695)}" +
      "#mdlkS input{width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid var(--line,rgba(59,130,246,.28));border-radius:12px;background:#fff;font:inherit;font-size:16px;color:var(--txt,#0f2138);direction:ltr;text-align:left;outline:none}" +
      "#mdlkS input:focus{border-color:var(--acc,#2563eb);box-shadow:0 0 0 3px rgba(37,99,235,.14)}" +
      "#mdlkS .go{width:100%;margin-top:10px;padding:12px;border:1px solid var(--line,rgba(59,130,246,.28));border-radius:12px;background:rgba(226,240,255,.94);color:var(--txt,#0f2138);font:inherit;font-weight:800;font-size:16px;cursor:pointer;box-shadow:0 8px 20px rgba(109,40,217,.25)}" +
      "#mdlkS .go:disabled{opacity:.6}" +
      "#mdlkS .er{min-height:18px;margin-top:8px;font-size:12.5px;font-weight:700;color:var(--err,#dc2626)}" +
      "#mdlkS .out{display:block;width:100%;margin-top:12px;padding:10px;border:1px solid var(--line,rgba(59,130,246,.28));border-radius:12px;background:transparent;color:var(--dim,#5b7695);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}" +
      "#mdlkS.shake .mdlk-card{animation:mdlkShake .32s}" +
      "@keyframes mdlkShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}" +
      "#mdlkS .mdlk-card,#mdlkS input,#mdlkS button{pointer-events:auto!important}" +
      ".mdlk-ok{color:var(--ok,#15803d);font-size:12.5px;font-weight:700;margin-top:6px}";
    document.head.appendChild(st);
  }

  var LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10.5" width="16" height="10" rx="2.6"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/><circle cx="12" cy="15.6" r="1.3" fill="#7c3aed" stroke="none"/></svg>';

  function veil(on) {
    var v = $("mdlkV");
    if (!on) { if (v) v.remove(); return; }
    if (v) return;
    v = document.createElement("div");
    v.id = "mdlkV";
    var s = document.createElement("div");
    s.className = "sp";
    v.appendChild(s);
    document.body.appendChild(v);
  }

  function gate(on) {
    if (!document.body) return;
    document.body.classList.toggle("mdlk-gate", !!on);
  }

  /* ---------- شاشة القفل ---------- */
  function buildLock() {
    if ($("mdlkS")) return $("mdlkS");
    var w = document.createElement("div");
    w.id = "mdlkS";
    w.setAttribute("role", "dialog");
    w.setAttribute("aria-modal", "true");

    var card = document.createElement("div");
    card.className = "mdlk-card";

    var ic = document.createElement("div");
    ic.className = "ic";
    ic.innerHTML = LOCK_SVG;

    var h = document.createElement("h2");
    h.textContent = "حماية حسابك";

    var who = document.createElement("div");
    who.className = "who";
    who.id = "mdlkWho";
    who.style.display = "none";

    var p = document.createElement("p");
    p.textContent = "اكتب باسورد الحماية عشان تدخل حسابك. من غير الباس مش هتقدر تكمل.";

    var inp = document.createElement("input");
    inp.id = "mdlkPass";
    inp.type = "password";
    inp.dir = "ltr";
    inp.autocomplete = "current-password";
    inp.setAttribute("aria-label", "باسورد الحماية");

    var go = document.createElement("button");
    go.className = "go";
    go.id = "mdlkGo";
    go.type = "button";
    go.textContent = "دخول";

    var er = document.createElement("div");
    er.className = "er";
    er.id = "mdlkErr";

    var out = document.createElement("button");
    out.className = "out";
    out.id = "mdlkOut";
    out.type = "button";
    out.textContent = "مش حسابك؟ خروج";

    card.appendChild(ic); card.appendChild(h); card.appendChild(who); card.appendChild(p);
    card.appendChild(inp); card.appendChild(go); card.appendChild(er); card.appendChild(out);
    w.appendChild(card);
    document.body.appendChild(w);

    go.onclick = submit;
    out.onclick = doLogout;
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); submit(); } });
    return w;
  }

  function showLock() {
    var w = buildLock();
    w.style.display = "flex";
    var who = $("mdlkWho");
    if (who) {
      var uname = profName();
      if (uname) { who.textContent = "@" + uname; who.style.display = "inline-block"; }
      else if (S.uid) {
        fb().then(function (f) {
          if (!f) return;
          return f.get(f.ref(f.db, "users/" + S.uid + "/username")).then(function (snap) {
            var u = snap.val();
            if (u && $("mdlkWho")) { $("mdlkWho").textContent = "@" + u; $("mdlkWho").style.display = "inline-block"; }
          });
        }).catch(function () {});
      }
    }
    say($("mdlkErr"), "");
    var i = $("mdlkPass");
    if (i) { i.value = ""; setTimeout(function () { try { i.focus(); } catch (e) {} }, 120); }
  }

  function hideLock() {
    var w = $("mdlkS");
    if (w) w.style.display = "none";
    var i = $("mdlkPass");
    if (i) i.value = "";
  }

  async function submit() {
    var inp = $("mdlkPass"), er = $("mdlkErr"), go = $("mdlkGo");
    if (!inp || !S.lock) return;
    if (Date.now() < S.coolUntil) {
      say(er, "استنى " + Math.ceil((S.coolUntil - Date.now()) / 1000) + " ثانية وجرّب تاني.");
      return;
    }
    var pw = inp.value || "";
    if (!pw) { say(er, "اكتب الباسورد الأول."); return; }
    go.disabled = true; say(er, "");
    var h = await hashPw(pw, S.lock.salt);
    go.disabled = false;
    if (h === S.lock.hash) {
      S.tries = 0;
      try { var _f = await fb(); if (_f) await _f.set(_f.ref(_f.db, PATH + S.uid + "/lastOk"), Date.now()); } catch (e) {}
      S.released = true;
      hideLock();
      release();
      try { if (window.toast) window.toast("أهلاً بيك 👋"); } catch (e) {}
      return;
    }
    S.tries++;
    if (S.tries >= MAXTRY) { S.coolUntil = Date.now() + COOL; S.tries = 0; }
    inp.value = "";
    try { inp.focus(); } catch (e) {}
    var w = $("mdlkS");
    if (w) { w.classList.remove("shake"); void w.offsetWidth; w.classList.add("shake"); }
    say(er, S.coolUntil > Date.now()
      ? "باسورد غلط. استنى " + Math.round(COOL / 1000) + " ثانية."
      : "الباسورد غلط. جرّب تاني.");
  }

  function doLogout() {
    (async function () {
      try {
        var f = await fb();
        if (f && f.auth) await f.signOut(f.auth);
      } catch (e) {}
      try { localStorage.removeItem("md_authuid"); localStorage.removeItem("md_authmode"); } catch (e) {}
      location.reload();
    })();
  }

  /* ---------- البوابة ---------- */
  function release() {
    gate(false);
    veil(false);
  }

  async function check(user) {
    try { await check2(user); } catch (e) { release(); }
  }

  async function check2(user) {
    if (!user) { S.uid = null; S.lock = null; S.released = false; release(); return; }
    if (S.uid === user.uid && (S.released || (S.lock && $("mdlkS") && $("mdlkS").style.display === "flex"))) return;
    var switched = S.uid !== user.uid;
    S.uid = user.uid;
    if (switched) { S.released = false; S.lock = null; S.tries = 0; S.coolUntil = 0; }
    gate(true);
    var r = await readLock(user.uid);
    if (!r.ok) { S.released = true; release(); return; }   /* مقدرتش أقرأ (قواعد لسه مترفعتش مثلًا) → مش هقفل حد بره ومش هفضل أعيد */
    var lk = r.val;
    if (!lk || !lk.enabled || !lk.hash || !lk.salt) { S.lock = null; S.released = true; release(); return; }
    S.lock = lk;
    if (Date.now() - (Number(lk.lastOk) || 0) < HOUR) { S.released = true; hideLock(); release(); return; }
    S.released = false;
    veil(false);
    showLock();
    gate(true);
  }

  function watch() {
    var started = Date.now();
    (function wait() {
      var a = window.__app;
      var auth = a && a.auth;
      if (!auth) {
        if (Date.now() - started > 15000) { release(); return; }   /* مفيش فايربيز → متقفلش الموقع */
        setTimeout(wait, 150); return;
      }
      /* بنستنى فايربيز يحدد حالة الدخول الأول، عشان مفتحش الموقع غلط قبل ما أعرف مين داخل */
      var ready = (typeof auth.authStateReady === "function") ? auth.authStateReady().catch(function () {}) : Promise.resolve();
      Promise.race([ready, new Promise(function (r) { setTimeout(r, 3000); })]).then(function () { poll(auth); });
    })();

    function poll(auth) {
      var lastUid = "\u0000";
      (function tick() {
        var u = (auth && auth.currentUser) || null;
        var id = u ? u.uid : "";
        if (id !== lastUid) { lastUid = id; check(u); }
        setTimeout(tick, 1200);
      })();
    }
  }

  /* ---------- كارت الإعدادات ---------- */
  function cardHTML() {
    var w = document.createElement("div");
    w.className = "acard";
    w.id = "setLockCard";
    w.innerHTML =
      '<div class="acard-h">حماية حسابك<span id="setLockState">—</span></div>' +
      '<div class="acard-b">' +
        '<div class="hint" style="margin-bottom:8px">باسورد إضافي بيتطلب قبل دخول حسابك. الباسورد مش متخزن زي ما هو.</div>' +
        '<div id="setLockOffBox">' +
          '<label class="tiny" for="setLkP1">باسورد الحماية (6 أحرف على الأقل)</label>' +
          '<input id="setLkP1" class="field" type="password" dir="ltr" autocomplete="new-password" placeholder="••••••">' +
          '<label class="tiny" for="setLkP2" style="display:block;margin-top:8px">تأكيد الباسورد</label>' +
          '<input id="setLkP2" class="field" type="password" dir="ltr" autocomplete="new-password" placeholder="••••••">' +
          '<div class="hint" style="margin-top:6px;font-size:11px">' + HINT + '</div>' +
          '<button class="btn small" id="setLkOn" type="button" style="margin-top:8px">تفعيل الحماية</button>' +
          '<div class="err" id="setLkErr"></div>' +
        '</div>' +
        '<div id="setLockOnBox" class="hidden">' +
          '<div class="hint" style="margin-bottom:8px">الحماية مفعّلة. مفيش استرجاع لباسورد الحماية — التعطيل بس من هنا بعد ما تكتبه.</div>' +
          '<label class="tiny" for="setLkCur">باسورد الحماية الحالي</label>' +
          '<input id="setLkCur" class="field" type="password" dir="ltr" autocomplete="current-password" placeholder="••••••">' +
          '<button class="btn small ghost" id="setLkDis" type="button" style="margin-top:8px">تعطيل الحماية</button>' +
          '<div class="err" id="setLkErr2"></div>' +
        '</div>' +
      '</div>';
    return w;
  }

  function mountCard() {
    if ($("setLockCard")) return;
    var panel = document.querySelector("#sheetSettings .panel");
    if (!panel) return;
    var card = cardHTML();
    var cards = panel.querySelectorAll(".acard");
    var anchor = null, i;
    for (i = 0; i < cards.length; i++) {
      var hd = cards[i].querySelector(".acard-h");
      if (hd && /الحساب/.test(hd.textContent || "")) { anchor = cards[i]; break; }
    }
    if (anchor && anchor.parentNode === panel) panel.insertBefore(card, anchor.nextSibling);
    else panel.appendChild(card);

    $("setLkOn").onclick = enable;
    $("setLkDis").onclick = disable;
    var p2 = $("setLkP2");
    if (p2) p2.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); enable(); } });
  }

  function paintCard() {
    mountCard();
    if (!$("setLockCard")) return;
    var on = !!(S.lock && S.lock.enabled);
    var st = $("setLockState");
    if (st) { st.textContent = on ? "مفعّلة" : "مقفولة"; st.style.color = on ? "var(--ok,#15803d)" : ""; }
    var off = $("setLockOffBox"), onb = $("setLockOnBox");
    if (off) off.classList.toggle("hidden", on);
    if (onb) onb.classList.toggle("hidden", !on);
  }

  async function refresh() {
    var uid = myUid();
    if (!uid) return;
    S.uid = uid;
    var r = await readLock(uid);
    S.lock = r.ok && r.val && r.val.enabled ? r.val : null;
    paintCard();
  }

  async function enable() {
    var uid = myUid() || S.uid;
    var p1 = ($("setLkP1") || {}).value || "", p2 = ($("setLkP2") || {}).value || "";
    var er = $("setLkErr");
    if (!uid) { say(er, "مش قادر أحدد حسابك — حدّث الصفحة."); return; }
    if (p1.length < MINLEN) { say(er, "الباسورد لازم " + MINLEN + " أحرف على الأقل."); return; }
    if (p1 !== p2) { say(er, "الباسوردين مش زي بعض."); return; }
    var btn = $("setLkOn");
    if (btn) btn.disabled = true;
    say(er, "");
    /* ممنوع تعيين باسورد جديد فوق واحد قديم من غير ما تعرف القديم — ده هيكون استرجاع من الباب الخلفي */
    var cur = await readLock(uid);
    if (cur.ok && cur.val && cur.val.enabled && cur.val.hash) {
      if (btn) btn.disabled = false;
      S.lock = cur.val; S.released = true; paintCard();
      say(er, "الحماية مفعّلة بالفعل. عطّلها الأول بالباسورد الحالي لو عايز تغيّره.");
      return;
    }
    var salt = saltHex(), hash = await hashPw(p1, salt);
    var w = await writeLock(uid, { salt: salt, hash: hash, enabled: true, lastOk: Date.now() });
    if (btn) btn.disabled = false;
    if (!w.ok) { say(er, rulesMsg(w.err)); return; }
    S.lock = { salt: salt, hash: hash, enabled: true, lastOk: Date.now() };
    S.released = true;
    if ($("setLkP1")) $("setLkP1").value = "";
    if ($("setLkP2")) $("setLkP2").value = "";
    paintCard();
    try { if (window.toast) window.toast("حماية حسابك اتفعّلت"); } catch (e) {}
  }

  async function disable() {
    var uid = myUid() || S.uid;
    var er = $("setLkErr2");
    var pw = ($("setLkCur") || {}).value || "";
    if (!uid) { say(er, "مش قادر أحدد حسابك — حدّث الصفحة."); return; }
    if (!pw) { say(er, "اكتب باسورد الحماية الأول."); return; }
    if (!S.lock) await refresh();
    if (!S.lock) { say(er, "الحماية مش مفعّلة أصلاً."); return; }
    var h = await hashPw(pw, S.lock.salt);
    if (h !== S.lock.hash) { say(er, "الباسورد غلط."); return; }
    var btn = $("setLkDis");
    if (btn) btn.disabled = true;
    var w = await writeLock(uid, { enabled: false });
    if (btn) btn.disabled = false;
    if (!w.ok) { say(er, rulesMsg(w.err)); return; }
    S.lock = null;
    S.released = true;
    if ($("setLkCur")) $("setLkCur").value = "";
    paintCard();
    try { if (window.toast) window.toast("حماية الحساب اتقفلت (اتعطّلت)"); } catch (e) {}
  }

  /* ---------- تشغيل ---------- */
  function bindOpen() {
    ["moreSettings", "profSettingsBtn"].forEach(function (id) {
      var b = $(id);
      if (b && !b.dataset.mdlock) {
        b.dataset.mdlock = "1";
        b.addEventListener("click", function () {
          setTimeout(function () { refresh(); }, 180);
        });
      }
    });
  }

  function watchSheet() {
    var sheet = $("sheetSettings");
    if (!sheet || sheet.__mdlockObs) return;
    sheet.__mdlockObs = 1;
    try {
      new MutationObserver(function () {
        if (sheet.classList.contains("open")) refresh();
      }).observe(sheet, { attributes: true, attributeFilter: ["class"] });
    } catch (e) {}
  }

  function boot() {
    css();
    gate(true);
    veil(true);
    try { mountCard(); } catch (e) {}
    try { watchSheet(); } catch (e) {}
    bindOpen();
    watch();
    setTimeout(function () { try { bindOpen(); } catch (e) {} }, 2500);
  }

  window.__acctLockGuard = {
    v: 9,
    state: function () { return { uid: S.uid, enabled: !!(S.lock && S.lock.enabled), released: S.released }; },
    check: function (u) { return check(u); },
    submit: submit,
    enable: enable,
    disable: disable,
    refresh: refresh,
    paint: paintCard
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
