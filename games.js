/* ===== ألعاب الغرفة: أكمل الآية + تخمين الدولة ===== */
(function () {
  "use strict";
  var A = function () { return window.__fn || null; };
  var ST = function () { return window.__app || {}; };
  var DATA = { verses: null, countries: null };
  var ROUND_MS = 45000, POINTS = 10;
  var cur = null, seenStamp = 0, lastMsgKey = "", tickTimer = 0;

  function norm(s) {
    return String(s || "")
      .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, "")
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
  function promptRow(kind, item) {
    var box = document.getElementById("msgList");
    if (!box) return;
    var row = elx("div", "m gamesrow");
    row.id = "quizRow";
    var bub = elx("div", "bub");
    var who = elx("div", "who", kind === "ayah" ? "أكمل الآية" : "تخمين الدولة");
    bub.appendChild(who);
    if (kind === "ayah") {
      bub.appendChild(elx("div", "txt", item.head + " …"));
      bub.appendChild(elx("div", "t", "سورة " + item.name + " — الآية " + item.a));
    } else {
      var img = document.createElement("img");
      img.className = "flagimg";
      img.src = "assets/flags/" + item.c + ".svg";
      img.alt = "علم";
      bub.appendChild(img);
      bub.appendChild(elx("div", "t", "اكتب اسم الدولة في الشات"));
    }
    row.appendChild(bub);
    var old = document.getElementById("quizRow");
    if (old && old !== row) old.remove();
    box.appendChild(row);
    box.scrollTop = box.scrollHeight;
  }
  function clearRow() { var r = document.getElementById("quizRow"); r && r.remove(); }

  /* ---------- نهاية الجولة ---------- */
  function announce(text) {
    try { A().sendSys(text); } catch (e) {}
  }
  function finish(reason, item, winnerName) {
    var app = A(), r = room();
    clearRow();
    if (winnerName) announce("🏁 " + winnerName + " جاوب صح — " + POINTS + " نقطة");
    else if (reason === "timeout" && item) {
      announce("⌛ انتهى الوقت — الإجابة: " + (item.tail || item.ar));
    }
    try { app.dbSet("rooms/" + r + "/quiz", null).catch(function () {}); } catch (e) {}
    cur = null;
  }

  /* ---------- مطابقة الإجابة ---------- */
  function answerOf(item, kind) {
    return kind === "ayah" ? norm(item.tail) : norm(item.ar);
  }
  function accepts(item, kind, text) {
    var t = norm(text), want = answerOf(item, kind);
    if (!t || !want) return false;
    if (t.indexOf(want) >= 0) return true;
    if (kind === "country") {
      var al = item.al || [];
      for (var i = 0; i < al.length; i++) if (norm(al[i]) === t || t.indexOf(norm(al[i])) >= 0) return true;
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
      if (k <= cur.fromKey) continue;
      var m = S.msgs[k] || {};
      if (!m.text || m.uid === me().uid) continue;
      if (m.type && m.type !== "text") continue;
      if (accepts(cur.item, cur.kind, m.text)) {
        claimWin(m.uid, m.name || "عضو");
        return;
      }
    }
  }
  function claimWin(uid, name) {
    var app = A(), roomId = room(), quiz = cur;
    if (!quiz || quiz.claimed) return;
    quiz.claimed = true;
    var path = "rooms/" + roomId + "/quiz/claims/" + uid;
    try {
      app.dbSet(path, app.nowTs()).then(function () {
        /* أول إدعاء زمنيًا يفوز */
        return app.dbGet("rooms/" + roomId + "/quiz/claims");
      }).then(function (claims) {
        claims = claims || {};
        var best = null, bestTs = Infinity;
        Object.keys(claims).forEach(function (u) {
          var ts = Number(claims[u]) || 0;
          if (ts < bestTs) { bestTs = ts; best = u; }
        });
        if (best === uid) {
          try { app.dbUpdate("users/" + uid, { points: (Number((ST().usersCache[uid] || {}).points) || 0) + POINTS }); } catch (e) {}
          finish("win", quiz.item, name);
        }
      }).catch(unavailable);
    } catch (e) { unavailable(); }
  }

  /* ---------- بدء/إيقاف ---------- */
  function start(kind) {
    var app = A(), roomId = room(), u = me();
    if (!roomId) return say("ادخل غرفة الأول");
    if (u.isGuest) return say("سجّل حساب عشان تشارك في اللعبة");
    ensureData(kind).then(function (list) {
      var item = list[Math.floor(Math.random() * list.length)];
      var now = app.nowTs();
      var node = { kind: kind, id: item.id || item.c, startedAt: now, endsAt: now + ROUND_MS, by: u.uid, byName: u.name || "" };
      return app.dbSet("rooms/" + roomId + "/quiz", node).then(function () { return item; });
    }).catch(unavailable);
  }
  function stop() {
    var app = A(), roomId = room();
    if (!roomId) return;
    try { app.dbSet("rooms/" + roomId + "/quiz", null).catch(function () {}); } catch (e) {}
    clearRow(); cur = null; say("اللعبة اتوقفت");
  }

  /* ---------- الاستماع لعقدة الجولة ---------- */
  function watch() {
    var app = A(), roomId = room();
    if (!app || !roomId) return;
    if (watch.room === roomId && watch.unsub) return;
    if (watch.unsub) { try { watch.unsub(); } catch (e) {} }
    watch.room = roomId;
    watch.unsub = app.onValue(app.dbRef("rooms/" + roomId + "/quiz"), function (snap) {
      var q = snap.val();
      if (!q || !q.kind) { clearRow(); cur = null; return; }
      if (q.winner) return;
      if (cur && cur.stamp === q.startedAt) return;
      var stamp = q.startedAt;
      ensureData(q.kind).then(function (list) {
        var item = null;
        for (var i = 0; i < list.length; i++) {
          if (String(list[i].id || list[i].c) === String(q.id)) { item = list[i]; break; }
        }
        if (!item) return;
        var S = ST(), keys = Object.keys(S.msgs || {}).sort(function (a, b) { return (S.msgs[a].ts || 0) - (S.msgs[b].ts || 0); });
        cur = { kind: q.kind, item: item, stamp: stamp, endsAt: q.endsAt, fromKey: keys.length ? keys[keys.length - 1] : "", claimed: false };
        promptRow(q.kind, item);
        if (tickTimer) clearInterval(tickTimer);
        tickTimer = setInterval(function () {
          if (!cur) { clearInterval(tickTimer); return; }
          scan();
          if (Date.now() > cur.endsAt) { finish("timeout", cur.item, null); clearInterval(tickTimer); }
        }, 700);
      }).catch(unavailable);
    }, function () {});
  }

  /* ---------- الأوامر ---------- */
  function command(text) {
    var t = String(text || "").trim();
    if (t === "/آية" || t === "/ايه" || t === "/اية") { start("ayah"); return true; }
    if (t === "/دولة" || t === "/دوله") { start("country"); return true; }
    if (t === "/وقف") { stop(); return true; }
    return false;
  }

  setInterval(function () { try { watch(); } catch (e) {} }, 2500);
  window.__games = { command: command, start: start, stop: stop, watch: watch, norm: norm, accepts: accepts };
})();
