/* ===== ألعاب الغرفة: أكمل الآية + تخمين الدولة ===== */
(function () {
  "use strict";
  var A = function () { return window.__fn || null; };
  var ST = function () { return window.__app || {}; };
  var DATA = { verses: null, countries: null };
  var ROUND_MS = 30000, POINTS = 10;
  var cur = null, seenStamp = 0, lastMsgKey = "", tickTimer = 0;
  var RUN = null; /* {kind, room, host, idx, on, timer, nextAt} */
  var stopSeen = {};

  function norm(s) {
    return String(s || "")
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u0640\u0653-\u0655\u06D6-\u06ED\u06DF-\u06E8\u06EA-\u06ED]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/[^\u0621-\u064A0-9a-zA-Z ]/g, " ")
      .replace(/\s+/g, " ").trim().toLowerCase();
  }
  function elx(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function room() { try { return ST().room; } catch (e) { return null; } }
  function me() { try { return ST().prof || {}; } catch (e) { return {}; } }
  function say(t) { try { A().toast(t); } catch (e) {} }
  function unavailable() { say("اللعبة مش متاحة دلوقتي — جرّب تاني بعد شوية"); }

  function loadJSON(url) {
    return fetch(url, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    });
  }
  function ensureData(kind) {
    if (kind === "ayah") {
      if (DATA.verses) return Promise.resolve(DATA.verses);
      return loadJSON("data/verses.json?v=1").then(function (v) { DATA.verses = v; return v; });
    }
    if (DATA.countries) return Promise.resolve(DATA.countries);
    return loadJSON("data/countries.json?v=1").then(function (v) { DATA.countries = v; return v; });
  }

  /* ---------- عرض السؤال داخل الغرفة (محلي، من نفس العقدة للكل) ---------- */
  function flagEmoji(c) {
    c = String(c || "").toUpperCase();
    if (c.length !== 2) return "";
    try {
      return String.fromCodePoint(0x1F1E6 + c.charCodeAt(0) - 65) + String.fromCodePoint(0x1F1E6 + c.charCodeAt(1) - 65);
    } catch (e) { return ""; }
  }
  /* السؤال بينزل من البوت زي أسئلة المسابقة، مش باسم العضو اللي بدأ الجولة */
  function botName() {
    var S = ST();
    var n = S && S.settings && String(S.settings.botName || "").trim();
    return n || "عواطلي باشا (بوت)";
  }
  function botSay(type, text, meta, who) {
    var app = A(), roomId = room();
    if (!app || !roomId) return;
    var rec = { uid: "bot_games", name: String(who || botName()), role: "bot", color: "#f59e0b", type: type || "sys", bot: 1, text: String(text || ""), ts: app.nowTs() };
    if (meta) rec.meta = meta;
    try { app.push(app.dbRef("rooms/" + roomId + "/messages"), rec).catch(function () {}); } catch (e) {}
  }
  function promptRow(kind, item) {
    clearRow();
    if (!isHost()) return;
    var who = kind === "ayah" ? "أكمل الآية" : "خمن الدولة";
    if (kind === "ayah") {
      botSay("sys", "📖 أكمل الآية:\n" + (item.head || "") + " …\n(سورة " + item.name + " — الآية " + item.a + ")", null, who);
      return;
    }
    var url = "assets/flags/" + item.c + ".svg";
    botSay("image", "", { src: url, flag: item.c }, who);
    setTimeout(function () {
      botSay("sys", "اكتب اسم الدولة في الشات", null, who);
    }, 400);
  }

  function clearRow() { var r = document.getElementById("quizRow"); r && r.remove(); }

  /* ---------- نهاية الجولة ---------- */
  function announce(text) {
    botSay("sys", text);
  }
  function isHost() {
    var u = me();
    return !!(RUN && RUN.on && RUN.host && u && u.uid && RUN.host === u.uid && RUN.room === room());
  }
  function nextIn(ms) {
    if (!isHost()) return;
    if (RUN.timer) clearTimeout(RUN.timer);
    var kind = RUN.kind, roomId = RUN.room, n = (RUN.idx || 1) + 1;
    RUN.timer = setTimeout(function () {
      if (RUN && RUN.on && RUN.host === (me() || {}).uid) start(kind, roomId, n);
    }, ms || 2000);
  }
  function finish(reason, item) {
    clearRow();
    cur = null;
    if (reason === "timeout" && item && isHost()) {
      announce("⌛ محدش جاوب — الإجابة: " + (item.tail || item.ar));
      nextIn(3000);
    }
  }

  /* ---------- مطابقة الإجابة ---------- */
  function answerOf(item, kind) {
    return kind === "ayah" ? norm(item.tail) : norm(item.ar);
  }
  function accepts(item, kind, text) {
    var t = norm(text), want = answerOf(item, kind);
    if (!t || !want) return false;
    var tn = t.replace(/ /g, ""), wn = want.replace(/ /g, "");
    if (tn === wn) return true;
    if (kind === "ayah" && wn.length > 6 && (tn.indexOf(wn) >= 0 || wn.indexOf(tn) >= 0)) return true;
    if (t.indexOf(want) >= 0) return true;
    if (kind === "country") {
      var al = item.al || [];
      for (var i = 0; i < al.length; i++) if (norm(al[i]) === t || t.indexOf(norm(al[i])) >= 0) return true;
      var en = "";
      try { en = norm(new Intl.DisplayNames(["en"], { type: "region" }).of(String(item.c).toUpperCase()) || ""); } catch (e) {}
      if (en && (t === en || (t.indexOf(en) >= 0 && t.length <= en.length + 12))) return true;
      return false;
    }
    var w = want.split(" ");
    var hit = 0;
    for (var j = 0; j < w.length; j++) if (w[j].length > 2 && t.indexOf(w[j]) >= 0) hit++;
    return hit >= Math.max(2, Math.ceil(w.length * 0.6));
  }

  /* ---------- استقبال الرسائل الجديدة ---------- */
  function scan() {
    if (!cur) return;
    var app = A(), S = ST(), roomId = room();
    if (!roomId || !S.msgs) return;
    var keys = Object.keys(S.msgs).sort(function (a, b) { return (S.msgs[a].ts || 0) - (S.msgs[b].ts || 0); });
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (cur.seen[k]) continue;
      cur.seen[k] = 1;
      var m = S.msgs[k] || {};
      if (!m.text) continue;
      if (m.bot || m.role === "bot" || String(m.uid || "").indexOf("bot") === 0) continue;
      if (cur.graceEnd && Date.now() > cur.graceEnd) continue;
      if (m.type && m.type !== "text") continue;
      if (accepts(cur.item, cur.kind, m.text)) {
        claimWin(m.uid, m.name || "عضو");
        return;
      }
    }
  }
  function claimWin(uid, name) {
    var app = A(), roomId = room();
    if (!cur) return;
    try { app.dbSet("quiz/" + roomId + "/claims/" + uid, app.nowTs()); } catch (e) {}
  }
  /* صاحب الإجابة الصح هو اللي بيكتب نقاطه بنفسه (القواعد بتسمح له بحسابه بس) */
  function checkWin() {
    if (!cur || cur.awarded) return;
    var app = A(), roomId = room(), meU = me().uid;
    if (!meU) return;
    app.dbGet("quiz/" + roomId + "/claims").then(function (c) {
      if (!cur || cur.awarded || !c) return;
      var best = null, bestTs = Infinity;
      Object.keys(c).forEach(function (u) { var t = Number(c[u]) || 0; if (t < bestTs) { bestTs = t; best = u; } });
      if (best !== meU) return;
      cur.awarded = true;
      var nm = me().name || "عضو";
      var nd = Object.assign({}, cur.node || {}, {
        kind: cur.kind, idx: Number((cur.node || {}).idx) || 1, q: "",
        id: (cur.node || {}).id || "", startedAt: cur.stamp, endsAt: cur.endsAt,
        by: (cur.node || {}).by || "", byName: (cur.node || {}).byName || "", winner: meU
      });
      app.dbGet("users/" + meU + "/points").then(function (p) {
        return app.dbSet("users/" + meU + "/points", (Number(p) || 0) + POINTS);
      }).then(function () {
        return app.dbSet("quiz/" + roomId, nd);
      }).then(function () {
        announce("🏁 " + nm + " جاوب صح — " + POINTS + " نقطة");
        clearRow(); cur = null;
      }).catch(unavailable);
    }).catch(function () {});
  }

  /* ---------- بدء/إيقاف ---------- */
  function blockedRoom(roomId) {
    try {
      var S = ST(), nm = ((S.rooms || {})[roomId] || {}).name;
      return roomId === "room_9czbo" || nm === "ألعاب ومسابقات";
    } catch (e) { return false; }
  }
  function start(kind, roomOverride, idx) {
    var app = A(), roomId = roomOverride || room(), u = me();
    if (!roomId) return say("ادخل غرفة الأول");
    if (blockedRoom(roomId)) return say("اللعبة دي مش متاحة في الغرفة دي");
    if (u.isGuest) return say("سجّل حساب عشان تشارك في اللعبة");
    var n = Number(idx) || 1;
    RUN = { kind: kind, room: roomId, host: u.uid, idx: n, on: true, timer: 0, nextAt: 0 };
    ensureData(kind).then(function (list) {
      var item = list[Math.floor(Math.random() * list.length)];
      var now = app.nowTs();
      var node = { kind: kind, idx: n, q: "", id: item.id || item.c, startedAt: now, endsAt: now + ROUND_MS, by: u.uid, byName: u.name || "", winner: "" };
      return app.dbSet("quiz/" + roomId, node).then(function () { return item; });
    }).catch(unavailable);
  }
  function stop() {
    var app = A(), roomId = room();
    if (!roomId) return;
    if (RUN && RUN.timer) { clearTimeout(RUN.timer); RUN.timer = 0; }
    if (RUN) RUN.on = false;
    RUN = null;
    try { app.dbSet("quiz/" + roomId, null).catch(function () {}); } catch (e) {}
    clearRow(); cur = null; say("اللعبة اتوقفت");
  }

  /* ---------- الاستماع لعقدة الجولة ---------- */
  function watch() {
    var app = A(), roomId = room();
    if (!app || !roomId) return;
    if (watch.room === roomId && watch.unsub) return;
    if (watch.unsub) { try { watch.unsub(); } catch (e) {} }
    watch.room = roomId;
    watch.unsub = app.onValue(app.dbRef("quiz/" + roomId), function (snap) {
      var q = snap.val();
      if (!q || !q.kind) { clearRow(); cur = null; return; }
      if (q.winner) {
        clearRow(); cur = null;
        if (isHost() && RUN.nextAt !== q.startedAt) {
          RUN.nextAt = q.startedAt; RUN.kind = q.kind; RUN.idx = Number(q.idx) || 1;
          nextIn(2000);
        }
        return;
      }
      if (cur && cur.stamp === q.startedAt) return;
      var stamp = q.startedAt;
      ensureData(q.kind).then(function (list) {
        var item = null;
        for (var i = 0; i < list.length; i++) {
          if (String(list[i].id || list[i].c) === String(q.id)) { item = list[i]; break; }
        }
        if (!item) return;
        var S = ST(), keys = Object.keys(S.msgs || {}).sort(function (a, b) { return (S.msgs[a].ts || 0) - (S.msgs[b].ts || 0); });
        cur = { kind: q.kind, item: item, stamp: stamp, endsAt: q.endsAt, node: q, fromKey: keys.length ? keys[keys.length - 1] : "", seen: (function () { var o = {}; for (var z = 0; z < keys.length; z++) o[keys[z]] = 1; return o; })(), claimed: false, awarded: false };
        promptRow(q.kind, item);
        if (tickTimer) clearInterval(tickTimer);
        tickTimer = setInterval(function () {
          if (!cur) { clearInterval(tickTimer); return; }
          scan();
          checkWin();
          if (cur && Date.now() > cur.endsAt) {
        if (!cur.graceEnd) cur.graceEnd = Date.now() + 1500;
        else if (Date.now() > cur.graceEnd) { clearInterval(tickTimer); finish("timeout", cur.item); }
      }
        }, 700);
      }).catch(unavailable);
    }, function () {});
  }

  /* ---------- كلمة إيقاف من أي عضو ---------- */
  function isStopWord(t) {
    var x = String(t || "").trim().toLowerCase().replace(/[!.,؟?]/g, "");
    return x === "stop" || x === "ستوب" || x === "قف" || x === "وقف" || x === "/وقف";
  }
  function stopScan() {
    var S = ST();
    if (!S || !S.msgs) return;
    var keys = Object.keys(S.msgs);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (stopSeen[k]) continue;
      stopSeen[k] = 1;
      var m = S.msgs[k] || {};
      if (m.type && m.type !== "text") continue;
      if (!isStopWord(m.text)) continue;
      var had = !!((RUN && RUN.on) || cur);
      if (!had) return;
      var who = m.name || "عضو", host = isHost();
      stop();
      if (host) announce("⏹ " + who + " وقّف اللعبة");
      return;
    }
  }
  setInterval(function () { try { stopScan(); } catch (e) {} }, 1000);

  /* ---------- الأوامر ---------- */
  function command(text) {
    var t = String(text || "").trim();
    if (t === "/آية" || t === "/ايه" || t === "/اية") { start("ayah"); return true; }
    if (t === "/دولة" || t === "/دوله") { start("country"); return true; }
    if (t === "/وقف") { stop(); return true; }
    return false;
  }

  setInterval(function () { try { watch(); } catch (e) {} }, 2500);

  /* ================= الثعابين ================= */
  var SNK = { timer: 0, N: 15, snake: [], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: null, score: 0, running: false, cv: null, ctx: null, cell: 0 };
  function bestKey(k) { return "md_best_" + k + "_" + (me().uid || "anon"); }
  function getBest(k) { try { return Number(localStorage.getItem(bestKey(k))) || 0; } catch (e) { return 0; } }
  function setBest(k, v) { try { localStorage.setItem(bestKey(k), String(v)); } catch (e) {} }
  function sheetShell(id, title, emoji) {
    var old = document.getElementById(id); if (old) old.remove();
    var box = elx("div", "sheet gameSheet"); box.id = id;
    var panel = elx("div", "panel");
    var head = elx("div", "gs-head");
    var t = elx("div", "gs-title", emoji + " " + title);
    var x = elx("button", "iconbtn mini", "✕");
    x.onclick = function () { try { snakeStop(); } catch (e) {} box.remove(); };
    head.appendChild(t); head.appendChild(x);
    panel.appendChild(head);
    box.appendChild(panel);
    document.body.appendChild(box);
    setTimeout(function () { box.classList.add("open"); }, 10);
    return { box: box, panel: panel };
  }
  function snakeStop() { if (SNK.timer) { clearInterval(SNK.timer); SNK.timer = 0; } SNK.running = false; }
  function snakeReset() {
    SNK.N = 15; SNK.snake = [{ x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 }];
    SNK.dir = { x: 1, y: 0 }; SNK.next = { x: 1, y: 0 }; SNK.score = 0; SNK.food = { x: 10, y: 7 };
  }
  function snakeFood() {
    var free = [], i, j, taken;
    for (i = 0; i < SNK.N; i++) for (j = 0; j < SNK.N; j++) {
      taken = false;
      for (var k = 0; k < SNK.snake.length; k++) if (SNK.snake[k].x === i && SNK.snake[k].y === j) { taken = true; break; }
      if (!taken) free.push({ x: i, y: j });
    }
    SNK.food = free.length ? free[Math.floor(Math.random() * free.length)] : { x: 0, y: 0 };
  }
  function snakeDraw() {
    var cv = SNK.cv, ctx = SNK.ctx; if (!cv || !ctx) return;
    var S = cv.width, c = S / SNK.N;
    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = "#f4f1fb"; ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = "#e6e0f5";
    for (var i = 0; i <= SNK.N; i++) { ctx.fillRect(i * c, 0, 1, S); ctx.fillRect(0, i * c, S, 1); }
    if (SNK.food) {
      ctx.fillStyle = "#ef4444";
      var fx = SNK.food.x * c + c / 2, fy = SNK.food.y * c + c / 2;
      ctx.beginPath(); ctx.arc(fx, fy, c * 0.34, 0, Math.PI * 2); ctx.fill();
    }
    for (var k = 0; k < SNK.snake.length; k++) {
      var p = SNK.snake[k];
      ctx.fillStyle = k === 0 ? "#7c3aed" : "#a78bfa";
      var r = c * 0.16;
      var x = p.x * c + 1, y = p.y * c + 1, w = c - 2, h = c - 2;
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.fill();
    }
  }
  function snakeStep() {
    if (!SNK.running) return;
    SNK.dir = SNK.next;
    var head = { x: SNK.snake[0].x + SNK.dir.x, y: SNK.snake[0].y + SNK.dir.y };
    if (head.x < 0 || head.y < 0 || head.x >= SNK.N || head.y >= SNK.N) return snakeOver();
    for (var i = 0; i < SNK.snake.length - 1; i++) if (SNK.snake[i].x === head.x && SNK.snake[i].y === head.y) return snakeOver();
    SNK.snake.unshift(head);
    if (SNK.food && head.x === SNK.food.x && head.y === SNK.food.y) {
      SNK.score += 1; snakeFood();
      var sc = document.getElementById("snkScore"); if (sc) sc.textContent = "النقاط: " + SNK.score;
    } else SNK.snake.pop();
    snakeDraw();
  }
  function snakeOver() {
    snakeStop();
    var best = getBest("snake");
    if (SNK.score > best) { setBest("snake", SNK.score); best = SNK.score; }
    var b = document.getElementById("snkBest"); if (b) b.textContent = String(best);
    var ov = document.getElementById("snkOver");
    if (ov) {
      ov.textContent = "خلصت — نتيجتك " + SNK.score + " | أحسن نتيجة " + best;
      ov.classList.add("on");
    }
  }
  function snakeTurn(dx, dy) {
    if (!SNK.running) return;
    if (SNK.dir.x === -dx && SNK.dir.y === -dy) return;
    SNK.next = { x: dx, y: dy };
  }
  function snakeOpen() {
    if (me().isGuest) return say("سجّل حساب عشان تلعب");
    var sh = sheetShell("snakeSheet", "الثعابين", "🐍");
    var panel = sh.panel;
    var bar = elx("div", "gs-bar");
    var sc = elx("div", "gs-chip", "النقاط: 0"); sc.id = "snkScore";
    var bs = elx("div", "gs-chip", "أحسن: " + getBest("snake")); bs.id = "snkBest";
    bar.appendChild(sc); bar.appendChild(bs);
    panel.appendChild(bar);
    var wrap = elx("div", "gs-canvas");
    var cv = document.createElement("canvas");
    cv.id = "snkCanvas"; cv.width = 300; cv.height = 300;
    wrap.appendChild(cv);
    panel.appendChild(wrap);
    var ov = elx("div", "gs-over"); ov.id = "snkOver";
    wrap.appendChild(ov);
    var pad = elx("div", "gs-pad");
    var mk = function (label, dx, dy, cls) {
      var b = elx("button", "gs-arrow " + (cls || ""), label);
      b.onclick = function () { snakeTurn(dx, dy); };
      return b;
    };
    pad.appendChild(elx("div", "gs-spacer"));
    pad.appendChild(mk("▲", 0, -1, "up"));
    pad.appendChild(elx("div", "gs-spacer"));
    pad.appendChild(mk("◀", -1, 0, "left"));
    pad.appendChild(mk("▼", 1, 0, "down"));
    pad.appendChild(mk("▶", 1, 0, "right"));
    panel.appendChild(pad);
    var go = elx("button", "btn gs-start", "ابدأ");
    go.onclick = function () {
      snakeStop(); snakeReset(); snakeDraw();
      ov.classList.remove("on");
      var s2 = document.getElementById("snkScore"); if (s2) s2.textContent = "النقاط: 0";
      SNK.running = true;
      SNK.timer = setInterval(snakeStep, 150);
      go.textContent = "من الأول";
    };
    panel.appendChild(go);
    SNK.cv = cv; SNK.ctx = cv.getContext("2d");
    snakeReset(); snakeDraw();
    var sx = 0, sy = 0;
    cv.addEventListener("touchstart", function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
    cv.addEventListener("touchend", function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) < 16 && Math.abs(dy) < 16) return;
      if (Math.abs(dx) > Math.abs(dy)) snakeTurn(dx > 0 ? 1 : -1, 0); else snakeTurn(0, dy > 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ================= إكس أو ================= */
  var TTO = { b: ["", "", "", "", "", "", "", "", ""], over: false, win: 0, lose: 0, draw: 0 };
  function ttoBest() {
    var u = me().uid || "anon";
    try { return JSON.parse(localStorage.getItem("md_tto_" + u) || '{"w":0,"l":0,"d":0}'); } catch (e) { return { w: 0, l: 0, d: 0 }; }
  }
  function ttoSave(v) { try { localStorage.setItem("md_tto_" + (me().uid || "anon"), JSON.stringify(v)); } catch (e) {} }
  function ttoLines() { return [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; }
  function ttoWinner(b) {
    var L = ttoLines();
    for (var i = 0; i < L.length; i++) { var a = L[i]; if (b[a[0]] && b[a[0]] === b[a[1]] && b[a[1]] === b[a[2]]) return { p: b[a[0]], line: a }; }
    return b.indexOf("") < 0 ? { p: "draw", line: null } : null;
  }
  function ttoBot() {
    var b = TTO.b, L = ttoLines(), i, a;
    for (i = 0; i < L.length; i++) { a = L[i]; var v = [b[a[0]], b[a[1]], b[a[2]]]; if (v.indexOf("O") >= 0 && v.indexOf("X") < 0 && v.indexOf("") >= 0) { b[a[v.indexOf("")]] = "O"; return; } }
    for (i = 0; i < L.length; i++) { a = L[i]; var w = [b[a[0]], b[a[1]], b[a[2]]]; if (w.indexOf("X") >= 0 && w.indexOf("O") < 0 && w.indexOf("") >= 0) { b[a[w.indexOf("")]] = "O"; return; } }
    if (!b[4]) { b[4] = "O"; return; }
    var corners = [0, 2, 6, 8].filter(function (k) { return !b[k]; });
    if (corners.length) { b[corners[Math.floor(Math.random() * corners.length)]] = "O"; return; }
    var free = []; for (i = 0; i < 9; i++) if (!b[i]) free.push(i);
    if (free.length) b[free[Math.floor(Math.random() * free.length)]] = "O";
  }
  function ttoPaint() {
    var st = document.getElementById("ttoState"), cells = document.querySelectorAll("#ttoGrid .tto-cell");
    for (var i = 0; i < cells.length; i++) {
      cells[i].textContent = TTO.b[i] === "X" ? "✕" : TTO.b[i] === "O" ? "◯" : "";
      cells[i].className = "tto-cell" + (TTO.b[i] === "X" ? " x" : TTO.b[i] === "O" ? " o" : "");
    }
    var r = ttoWinner(TTO.b);
    if (r && !TTO.over) {
      TTO.over = true;
      var s = ttoBest();
      if (r.p === "X") { s.w++; st.textContent = "كسبت! 🎉"; }
      else if (r.p === "O") { s.l++; st.textContent = "البوت كسب — جرّب تاني"; }
      else { s.d++; st.textContent = "تعادل"; }
      ttoSave(s);
      if (r.line) r.line.forEach(function (k) { var c = cells[k]; if (c) c.className += " win"; });
      var chip = document.getElementById("ttoScore");
      if (chip) chip.textContent = "فوز " + s.w + " · خسارة " + s.l + " · تعادل " + s.d;
    }
    if (!r && st && !st.textContent) st.textContent = "دورك — انت ✕";
  }
  function ttoPlay(i) {
    if (TTO.over || TTO.b[i]) return;
    TTO.b[i] = "X"; ttoPaint();
    if (ttoWinner(TTO.b)) return;
    setTimeout(function () { ttoBot(); ttoPaint(); }, 260);
  }
  function ttoNew() {
    TTO.b = ["", "", "", "", "", "", "", "", ""]; TTO.over = false;
    var st = document.getElementById("ttoState"); if (st) st.textContent = "دورك — انت ✕";
    ttoPaint();
  }
  function ttoOpen() {
    if (me().isGuest) return say("سجّل حساب عشان تلعب");
    var sh = sheetShell("ttoSheet", "إكس أو", "⭕");
    var panel = sh.panel;
    var s = ttoBest();
    var bar = elx("div", "gs-bar");
    var chip = elx("div", "gs-chip", "فوز " + s.w + " · خسارة " + s.l + " · تعادل " + s.d); chip.id = "ttoScore";
    bar.appendChild(chip); panel.appendChild(bar);
    var st = elx("div", "tto-state", "دورك — انت ✕"); st.id = "ttoState";
    panel.appendChild(st);
    var g = elx("div", "tto-grid"); g.id = "ttoGrid";
    for (var i = 0; i < 9; i++) {
      (function (k) {
        var c = elx("button", "tto-cell", "");
        c.onclick = function () { ttoPlay(k); };
        g.appendChild(c);
      })(i);
    }
    panel.appendChild(g);
    var again = elx("button", "btn gs-start", "جولة جديدة");
    again.onclick = ttoNew;
    panel.appendChild(again);
    TTO.b = ["", "", "", "", "", "", "", "", ""]; TTO.over = false;
    ttoPaint();
  }

  /* ================= عجلة الحظ اليومية ================= */
  var WHEEL_DEF = [
    { t: "points", n: 5, label: "+5 نقاط" },
    { t: "gold", n: 1, label: "+1 ذهب" },
    { t: "points", n: 10, label: "+10 نقاط" },
    { t: "none", n: 0, label: "حظ أوفر" },
    { t: "points", n: 25, label: "+25 نقطة" },
    { t: "gold", n: 5, label: "+5 ذهب" },
    { t: "points", n: 50, label: "+50 نقطة" },
    { t: "points", n: 100, label: "+100 نقطة" }
  ];
  var WHEEL = WHEEL_DEF.slice();
  var WCOL = ["#7c3aed", "#db2777", "#a78bfa", "#9ca3af", "#7c3aed", "#db2777", "#a78bfa", "#9ca3af"];
  function wKey() { return "md_wheel_" + (me().uid || "anon"); }
  function wToday() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function wState() { try { return JSON.parse(localStorage.getItem(wKey()) || "null"); } catch (e) { return null; } }
  function wSave(o) { try { localStorage.setItem(wKey(), JSON.stringify(o)); } catch (e) {} }
  /* الخيارات بتيجي من قاعدة البيانات عشان الأدمن يعدلها وتظهر للكل */
  function wLoad() {
    var app = A();
    if (!app) return Promise.resolve(WHEEL);
    return app.dbGet("settings/wheel").then(function (v) {
      var arr = [];
      if (v) {
        if (Object.prototype.toString.call(v) === "[object Array]") arr = v.slice();
        else Object.keys(v).forEach(function (k) { arr.push(v[k]); });
      }
      arr = arr.filter(function (o) { return o && String(o.label || "").trim(); }).map(function (o) {
        return { label: String(o.label).trim().slice(0, 24), t: String(o.t || "none"), n: Number(o.n) || 0 };
      });
      if (arr.length >= 2) WHEEL = arr;
      return WHEEL;
    }).catch(function () { return WHEEL; });
  }
  /* ---------- صوت اللف: تكتكة بتسرع وتتباطأ مع العجلة ---------- */
  var WAC = null;
  function wAudio() {
    try {
      if (!WAC) WAC = new (window.AudioContext || window.webkitAudioContext)();
      if (WAC && WAC.state === "suspended") WAC.resume();
    } catch (e) { WAC = null; }
    return WAC;
  }
  function wTick(fast) {
    var ac = wAudio(); if (!ac) return;
    try {
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(fast ? 1450 : 1050, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.15, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.07);
    } catch (e) {}
  }
  function wWinSound() {
    var ac = wAudio(); if (!ac) return;
    try {
      var notes = [659, 880, 1319], t = ac.currentTime;
      for (var i = 0; i < notes.length; i++) {
        var o = ac.createOscillator(), g = ac.createGain(), s0 = t + i * 0.12;
        o.type = "sine"; o.frequency.setValueAtTime(notes[i], s0);
        g.gain.setValueAtTime(0.0001, s0);
        g.gain.exponentialRampToValueAtTime(0.2, s0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, s0 + 0.3);
        o.connect(g); g.connect(ac.destination); o.start(s0); o.stop(s0 + 0.32);
      }
    } catch (e) {}
  }
  function wDraw(ctx, cv, rot, hot) {
    var R = cv.width / 2, seg = Math.PI * 2 / WHEEL.length;
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (var i = 0; i < WHEEL.length; i++) {
      var a0 = rot + i * seg - Math.PI / 2, a1 = a0 + seg;
      ctx.beginPath(); ctx.moveTo(R, R); ctx.arc(R, R, R - 6, a0, a1); ctx.closePath();
      ctx.fillStyle = WCOL[i % WCOL.length]; ctx.fill();
      if (hot === i) { ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fill(); }
      ctx.save(); ctx.translate(R, R); ctx.rotate(a0 + seg / 2);
      ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      ctx.fillText(WHEEL[i].label, R - 16, 0); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(R, R, 18, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
    ctx.fillStyle = "#7c3aed"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("🎡", R, R);
  }
  function wNextText() {
    var d = new Date(); var nx = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0);
    return "تيجي تاني بكره " + ("0" + nx.getHours()).slice(-2) + ":" + ("0" + nx.getMinutes()).slice(-2);
  }
  function wAward(p) {
    var app = A(), uid = me().uid;
    if (!p || p.t === "none" || !p.n) return Promise.resolve(true);
    var field = p.t === "gold" ? "gold" : "points";
    return app.dbGet("users/" + uid + "/" + field).then(function (cur) {
      var base = Number(cur) || 0;
      return app.dbSet("users/" + uid + "/" + field, base + p.n);
    }).then(function () { return true; }).catch(function () { return false; });
  }
  function wIsStaff() {
    var r = String((me() || {}).role || "");
    return r === "owner" || r === "owneress" || r === "admin";
  }
  /* ---------- تعديل الخيارات (أونر/أدمن بس) ---------- */
  function wEditOpen() {
    var sh = sheetShell("wheelEdit", "تعديل خيارات العجلة", "✏️");
    var panel = sh.panel;
    var rows = WHEEL.map(function (o) { return { label: o.label, t: o.t, n: o.n }; });
    var list = elx("div", "wh-edit"); list.id = "whEditList";
    list.style.cssText = "display:flex;flex-direction:column;gap:8px;max-height:46vh;overflow:auto;padding:2px";
    panel.appendChild(list);
    function paint() {
      list.textContent = "";
      rows.forEach(function (o, i) {
        var row = elx("div", "wh-erow");
        row.style.cssText = "display:flex;gap:6px;align-items:center";
        var inp = document.createElement("input");
        inp.className = "inp"; inp.type = "text"; inp.maxLength = 24; inp.value = o.label;
        inp.style.cssText = "flex:1;min-width:0;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.18);color:inherit;font:inherit;text-align:right";
        inp.oninput = function () { o.label = inp.value; };
        var del = elx("button", "iconbtn mini", "🗑");
        del.type = "button";
        del.style.cssText = "flex:0 0 auto";
        del.onclick = function () { rows.splice(i, 1); paint(); };
        row.appendChild(inp); row.appendChild(del); list.appendChild(row);
      });
      var add = elx("button", "btn", "＋ زود خيار");
      add.type = "button";
      add.style.cssText = "margin-top:6px";
      add.onclick = function () {
        if (rows.length >= 16) return say("الحد 16 خيار");
        rows.push({ label: "خيار جديد", t: "none", n: 0 });
        paint();
      };
      list.appendChild(add);
    }
    paint();
    var save = elx("button", "btn gs-start", "احفظ للكل");
    save.id = "whSave"; save.type = "button";
    save.onclick = function () {
      var clean = rows.map(function (o) {
        return { label: String(o.label || "").trim().slice(0, 24), t: String(o.t || "none"), n: Number(o.n) || 0 };
      }).filter(function (o) { return o.label; });
      if (clean.length < 2) return say("لازم خيارين على الأقل");
      save.disabled = true; save.textContent = "بيحفظ…";
      A().dbSet("settings/wheel", clean).then(function () {
        WHEEL = clean; say("اتحفظ ✔ هيظهر لكل الأعضاء");
        try { sh.remove(); } catch (e) {}
        try { var old = document.getElementById("wheelSheet"); old && old.remove(); wheelOpen(); } catch (e) {}
      }).catch(function () {
        save.disabled = false; save.textContent = "احفظ للكل";
        say("مش قادر أحفظ — صلاحيات قاعدة البيانات");
      });
    };
    panel.appendChild(save);
  }
  function wheelOpen() {
    if (me().isGuest) return say("سجّل حساب عشان تلف العجلة");
    var sh = sheetShell("wheelSheet", "عجلة الحظ", "🎡");
    var panel = sh.panel;
    var st = wState(), spun = st && st.d === wToday();
    /* شريط فوق العجلة بيعرض الخيارات وهي بتتبدل مع اللف */
    var ticker = elx("div", "wh-tick", spun ? "الجايزة النهاردة: " + (st.label || "—") : "جاهز تلف؟");
    ticker.id = "whTicker";
    ticker.style.cssText = "margin:2px auto 8px;padding:8px 12px;border-radius:12px;text-align:center;font-weight:700;font-size:15px;background:rgba(124,58,237,.18);border:1px solid rgba(124,58,237,.45);color:inherit;min-height:20px";
    panel.appendChild(ticker);
    var wrap = elx("div", "gs-canvas wh-wrap");
    var cv = document.createElement("canvas"); cv.id = "wheelCv"; cv.width = 300; cv.height = 300;
    wrap.appendChild(cv); panel.appendChild(wrap);
    var out = elx("div", "wh-out", spun ? "جايزتك النهاردة: " + (st.label || "—") : "عندك لفة واحدة كل يوم");
    out.id = "whOut"; panel.appendChild(out);
    var go = elx("button", "btn gs-start", spun ? "لفّيت النهاردة" : "لف العجلة");
    go.id = "whGo"; if (spun) go.disabled = true;
    panel.appendChild(go);
    var nxt = elx("div", "wh-next", spun ? wNextText() : "الفوز بيضاف على نقاطك أو الذهب على طول");
    panel.appendChild(nxt);
    if (wIsStaff()) {
      var ed = elx("button", "btn", "✏️ تعديل الخيارات");
      ed.id = "whEdit"; ed.type = "button";
      ed.style.cssText = "margin-top:8px";
      ed.onclick = function () { wEditOpen(); };
      panel.appendChild(ed);
    }
    var ctx = cv.getContext("2d");
    var rot = 0;
    wDraw(ctx, cv, rot, -1);
    wLoad().then(function () {
      if (spun && typeof st.i === "number" && st.i < WHEEL.length) {
        rot = -st.i * (Math.PI * 2 / WHEEL.length);
        wDraw(ctx, cv, rot, st.i);
      } else wDraw(ctx, cv, rot, -1);
    });
    go.onclick = function () {
      if (go.disabled) return;
      go.disabled = true; go.textContent = "بتلف…";
      wAudio();
      var idx = Math.floor(Math.random() * WHEEL.length);
      var segN = WHEEL.length, seg = Math.PI * 2 / segN;
      var target = Math.PI * 2 * 4 + (Math.PI * 2 - idx * seg - seg / 2);
      var t0 = Date.now(), dur = 3200, lastTick = -1;
      function frame() {
        var k = Math.min(1, (Date.now() - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        var ang = target * e;
        wDraw(ctx, cv, ang, -1);
        var ti = Math.floor((((-ang / seg) % segN) + segN) % segN);
        if (ti !== lastTick) {
          lastTick = ti;
          wTick(k < 0.7);
          if (WHEEL[ti]) ticker.textContent = WHEEL[ti].label;
        }
        if (k < 1) requestAnimationFrame(frame);
        else {
          var p = WHEEL[idx];
          wDraw(ctx, cv, target, idx);
          ticker.textContent = p ? p.label : "—";
          wWinSound();
          wAward(p).then(function (ok) {
            if (!ok) {
              out.textContent = "مش قادر أسجّل الجايزة دلوقتي — جرّب تاني بعد شوية";
              go.disabled = false; go.textContent = "لف العجلة";
              return;
            }
            wSave({ d: wToday(), i: idx, label: p.label });
            out.textContent = "مبروك! " + p.label;
            go.textContent = "لفّيت النهاردة";
            nxt.textContent = wNextText();
            try { A().toast("مبروك! " + p.label); } catch (e) {}
          });
        }
      }
      requestAnimationFrame(frame);
    };
  }
  function ensureWheelTile() {
    try {
      var g = document.querySelector("#sheetMore .grid2");
      if (!g || document.getElementById("wheelTile")) return;
      var b = elx("button", "toolbtn");
      var sp = elx("span", "wh-ico", "🎡");
      b.appendChild(sp);
      b.appendChild(elx("span", "", "عجلة الحظ"));
      b.id = "wheelTile";
      b.onclick = function () { wheelOpen(); };
      g.insertBefore(b, g.firstChild);
    } catch (e) {}
  }
  setInterval(function () { try { ensureWheelTile(); } catch (e) {} }, 2000);
  window.wheelOpen = wheelOpen;


  window.snakeOpen = snakeOpen;
  window.ttoOpen = ttoOpen;

  window.__games = { command: command, start: start, stop: stop, watch: watch, norm: norm, accepts: accepts, dbg: function () { return { hasCur: !!cur, stamp: cur && cur.stamp, claimed: cur && cur.claimed, seen: cur ? Object.keys(cur.seen || {}).length : 0, kind: cur && cur.kind, msgs: Object.keys((ST() || {}).msgs || {}).length, log: window.__scanLog || [] }; } };
})();
