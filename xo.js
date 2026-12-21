/* ===== إكس أو أونلاين: تحدي عضو تاني في الغرفة ===== */
(function () {
  "use strict";
  var A = function () { return window.__fn || null; };
  var ST = function () { return window.__app || {}; };
  function me() { try { return ST().prof || {}; } catch (e) { return {}; } }
  function say(t) { try { A().toast(t); } catch (e) {} }
  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  var LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function win(b) {
    for (var i = 0; i < LINES.length; i++) { var a = LINES[i]; if (b[a[0]] && b[a[0]] === b[a[1]] && b[a[1]] === b[a[2]]) return { p: b[a[0]], line: a }; }
    return b.indexOf("") < 0 ? { p: "draw", line: null } : null;
  }
  function players(d) {
    var p = (d && d.players) || {};
    return Object.keys(p).sort(function (a, b) { return Number(p[a].seat || 0) - Number(p[b].seat || 0); }).map(function (u) { return Object.assign({ uid: u }, p[u]); });
  }
  function parseSt(d) { try { var s = JSON.parse(d.st || "null"); return s && s.b ? s : null; } catch (e) { return null; } }
  function present(uid) {
    try {
      var r = ST().room; var list = window.presOf ? window.presOf(r) : [];
      for (var i = 0; i < list.length; i++) if (list[i] && list[i].uid === uid) return true;
    } catch (e) {}
    return false;
  }

  var XO = { gid: null, unsub: null, d: null, rec: false, busy: false, joined: false, started: false, leftAt: 0, sawOpp: false, tick: 0, chip: { w: 0, l: 0, d: 0 } };

  function loadScore() {
    var uid = me().uid; if (!uid) return;
    try {
      A().dbGet("users/" + uid + "/games").then(function (g) {
        var s = Object.assign({ w: 0, l: 0, d: 0 }, (g && g.xo) || {});
        XO.chip = { w: Number(s.w) || 0, l: Number(s.l) || 0, d: Number(s.d) || 0 };
        paintChip();
      }).catch(function () {});
    } catch (e) {}
  }
  function paintChip() {
    var c = document.getElementById("xoScore");
    if (c) c.textContent = "أونلاين — فوز " + XO.chip.w + " · خسارة " + XO.chip.l + " · تعادل " + XO.chip.d;
  }
  function record(kind) {
    var uid = me().uid; if (!uid) return;
    try {
      A().dbGet("users/" + uid + "/games").then(function (g) {
        var s = Object.assign({ w: 0, l: 0, d: 0 }, (g && g.xo) || {});
        s[kind] = (Number(s[kind]) || 0) + 1;
        XO.chip = { w: Number(s.w) || 0, l: Number(s.l) || 0, d: Number(s.d) || 0 };
        paintChip();
        A().dbUpdate("users/" + uid + "/games", { xo: s }).catch(function () {});
      }).catch(function () {});
    } catch (e) {}
  }

  function build() {
    var old = document.getElementById("xoSheet"); if (old) old.remove();
    var box = el("div", "sheet gameSheet"); box.id = "xoSheet";
    var panel = el("div", "panel");
    try { panel.style.maxHeight = "90vh"; panel.style.overflowY = "auto"; } catch (e) {}
    var head = el("div", "gs-head");
    head.appendChild(el("div", "gs-title", "⭕ إكس أو — أونلاين"));
    var x = el("button", "iconbtn mini", "✕"); x.type = "button";
    x.onclick = function () { closeSheet(); };
    head.appendChild(x);
    panel.appendChild(head);
    var bar = el("div", "gs-bar");
    var chip = el("div", "gs-chip", "أونلاين — فوز 0 · خسارة 0 · تعادل 0"); chip.id = "xoScore";
    bar.appendChild(chip); panel.appendChild(bar);
    var stt = el("div", "tto-state", "…"); stt.id = "xoState"; panel.appendChild(stt);
    var g = el("div", "tto-grid"); g.id = "xoGrid";
    for (var i = 0; i < 9; i++) (function (k) {
      var c = el("button", "tto-cell", ""); c.type = "button";
      c.onclick = function () { play(k).catch(function () {}); };
      g.appendChild(c);
    })(i);
    panel.appendChild(g);
    var row = el("div", "gs-bar");
    var nb = el("button", "btn small", "تحدي جديد"); nb.type = "button";
    nb.onclick = function () { closeSheet(); challenge().catch(function () {}); };
    var bb = el("button", "btn small ghost", "العب مع البوت"); bb.type = "button";
    bb.onclick = function () { closeSheet(); try { window.__ttoOpenOrig && window.__ttoOpenOrig(); } catch (e) {} };
    row.appendChild(nb); row.appendChild(bb); panel.appendChild(row);
    panel.appendChild(el("div", "hint", "التحدي بيتبعت لعضو في الغرفة. لو الخصم خرج قبل ما تخلص بتتلغى."));
    box.appendChild(panel);
    document.body.appendChild(box);
    setTimeout(function () { box.classList.add("open"); }, 10);
    paintChip(); loadScore();
  }

  function closeSheet() {
    var b = document.getElementById("xoSheet"); if (b) b.remove();
    if (XO.unsub) { try { XO.unsub(); } catch (e) {} XO.unsub = null; }
    if (XO.tick) { clearInterval(XO.tick); XO.tick = 0; }
    XO.gid = null; XO.d = null;
  }

  function render() {
    var d = XO.d, stt = document.getElementById("xoState"), grid = document.getElementById("xoGrid");
    if (!stt || !grid) return;
    var uid = me().uid, pl = players(d), st = parseSt(d), cells = grid.children;
    var b = (st && st.b) || ["", "", "", "", "", "", "", "", ""];
    var res = win(b);
    for (var i = 0; i < cells.length; i++) {
      var v = b[i] || "";
      cells[i].textContent = v === "X" ? "✕" : v === "O" ? "◯" : "";
      var cls = "tto-cell" + (v === "X" ? " x" : v === "O" ? " o" : "");
      var isWin = !!(res && res.line && res.line.indexOf(i) >= 0);
      if (isWin) cls += " win";
      cells[i].className = cls;
      try {
        if (isWin) { cells[i].style.setProperty("background", "#7c3aed", "important"); cells[i].style.setProperty("color", "#fff", "important"); }
        else { cells[i].style.removeProperty("background"); cells[i].style.removeProperty("color"); }
      } catch (e) {}
    }
    var opp = pl.filter(function (p) { return p.uid !== uid; })[0];
    if (d.status === "waiting") {
      stt.textContent = "مستني الخصم يقبل التحدي… (" + pl.length + "/2)";
      stt.style.color = "#8b8b9a";
    } else if (d.status === "playing") {
      stt.style.color = "";
      if (!st) stt.textContent = "بنجهز اللوحة…";
      else if (st.turn === uid) stt.textContent = "دورك — انت " + (st.x === uid ? "✕" : "◯");
      else stt.textContent = "دور " + ((opp && opp.name) || "الخصم") + "…";
    } else if (d.status === "done") {
      stt.style.color = "";
      if (d.canceled) stt.textContent = "الخصم خرج — اللعبة اتلغت";
      else if (d.winner === "draw") stt.textContent = "تعادل";
      else if (d.winner === uid) stt.textContent = "كسبت! 🎉";
      else stt.textContent = "خسرت — جرّب تاني";
    }
    if (d.status === "done" && !XO.rec) {
      XO.rec = true;
      if (!d.canceled) record(d.winner === "draw" ? "d" : d.winner === uid ? "w" : "l");
    }
    /* الخصم خرج؟ */
    if (d.status === "playing" || d.status === "waiting") {
      if (opp && present(opp.uid)) { XO.sawOpp = true; XO.leftAt = 0; }
      else if (opp && XO.sawOpp) {
        if (!XO.leftAt) XO.leftAt = Date.now();
        else if (Date.now() - XO.leftAt > 90000) cancel();
      } else if (!opp && d.status === "waiting" && d.host === uid) {
        if (!XO.leftAt) XO.leftAt = Date.now();
        else if (Date.now() - XO.leftAt > 90000) cancel();
      }
    }
  }

  async function cancel() {
    if (!XO.gid || XO.busy) return;
    XO.busy = true;
    try { await A().dbUpdate("games/" + XO.gid, { status: "done", winner: "", canceled: 1 }); } catch (e) {}
    XO.busy = false;
  }

  async function join() {
    var d = XO.d, uid = me().uid; if (!d || !uid || XO.joined) return;
    XO.joined = true;
    try {
      await A().dbSet("games/" + XO.gid + "/players/" + uid, { name: String(me().name || "").slice(0, 20), seat: "1" });
      await A().dbSet("games/" + XO.gid + "/seats/1", uid);
    } catch (e) { XO.joined = false; }
  }

  async function start(pl) {
    if (!XO.gid || XO.started) return;
    XO.started = true;
    var st = { b: ["", "", "", "", "", "", "", "", ""], turn: pl[0].uid, x: pl[0].uid, o: pl[1].uid };
    try { await A().dbUpdate("games/" + XO.gid, { st: JSON.stringify(st), status: "playing" }); }
    catch (e) { XO.started = false; }
  }

  async function play(i) {
    var d = XO.d; if (!d || d.status !== "playing" || XO.busy) return;
    var uid = me().uid, st = parseSt(d);
    if (!st || st.turn !== uid || st.b[i]) { if (st && st.turn !== uid) say("مش دورك"); return; }
    XO.busy = true;
    try {
      var b = st.b.slice(); b[i] = (st.x === uid ? "X" : "O");
      var r = win(b);
      if (r) {
        await A().dbUpdate("games/" + XO.gid, {
          st: JSON.stringify({ b: b, turn: st.turn, x: st.x, o: st.o }),
          status: "done",
          winner: r.p === "draw" ? "draw" : uid
        });
      } else {
        var ns = { b: b, turn: (st.x === uid ? st.o : st.x), x: st.x, o: st.o };
        await A().dbUpdate("games/" + XO.gid, { st: JSON.stringify(ns) });
      }
    } catch (e) { say("مش قادر ألعب الحركة — جرّب تاني"); }
    XO.busy = false;
  }

  window.xoOpen = function (gid) {
    if (!gid) return;
    if (!me().uid) return say("سجّل حساب عشان تلعب");
    XO.gid = gid; XO.rec = false; XO.busy = false; XO.joined = false; XO.started = false; XO.leftAt = 0; XO.sawOpp = false;
    build();
    var A2 = A();
    try {
      XO.unsub = A2.onValue(A2.dbRef("games/" + gid), function (snap) {
        var d = snap.val(); XO.d = d;
        if (!d) { closeSheet(); return say("اللعبة اتمسحت"); }
        if (d.k !== "xo" && d.type !== "xo") { closeSheet(); return say("دي مش لعبة إكس أو"); }
        var uid = me().uid, pl = players(d);
        if (d.status === "waiting") {
          if (!pl.some(function (p) { return p.uid === uid; }) && pl.length < 2) join();
          else if (d.host === uid && pl.length >= 2) start(pl);
        }
        render();
      }, function () {});
    } catch (e) { say("مش قادر أفتح اللعبة"); }
    if (!XO.tick) XO.tick = setInterval(function () { try { render(); } catch (e) {} }, 5000);
  };

  window.xoChallenge = async function () {
    try {
      var S = ST();
      if (!S.room || !me().uid) return say("ادخل غرفة الأول");
      var list = (window.presOf ? window.presOf(S.room) : []).filter(function (p) { return p && p.uid && p.uid !== me().uid; });
      if (!list.length) return say("مفيش حد تاني في الغرفة — العب مع البوت");
      var idx = await window.uiPick("حدّي مين في إكس أو؟", list.map(function (p) { return { label: p.name || "عضو", sub: "موجود في الغرفة" }; }));
      if (idx === null || idx === undefined) return;
      var opp = list[idx], A2 = A();
      var gid = A2.push(A2.dbRef("games")).key;
      var g = { type: "xo", room: S.room, host: me().uid, ts: A2.nowTs(), status: "waiting", max: 2, players: {}, seats: {} };
      g.players[me().uid] = { name: String(me().name || "").slice(0, 20), seat: "0" };
      g.seats["0"] = me().uid;
      /* قواعد قاعدة البيانات بتسمح بأنواع معينة بس (chess/sudoku/domino/ludo)،
         فبنكتب نوع مسموح وبنعلّم اللعبة k:"xo" — الشكل اللي بيوصل للخصم هو إكس أو */
      g.type = "domino"; g.k = "xo";
      var ok = await A2.dbSet("games/" + gid, g);
      if (!ok) return say("مش قادر أفتح اللعبة — جرّب تاني");
      var sent = await A2.sendMessage("game", "تحداك في إكس أو — " + (opp.name || "الخصم"), { gid: gid, to: opp.uid, toName: String(opp.name || "").slice(0, 20), inv: 1, gt: "xo" });
      if (!sent) return say("الدعوة مبعتتش (" + (window.__lastDbErr || "خطأ") + ")");
      say("الدعوة اتبعتت لـ" + (opp.name || "الخصم"));
      window.xoOpen(gid);
    } catch (e) { say("مش قادر أفتح التحدي"); }
  };

  /* زرار «العب مع عضو» جوه شيت إكس أو الحالي (البوت) */
  function injectBtn() {
    try {
      var sh = document.getElementById("ttoSheet"); if (!sh) return;
      var panel = sh.querySelector(".panel"); if (!panel) return;
      if (document.getElementById("xoChallengeBtn")) return;
      var row = el("div", "gs-bar"); row.id = "xoChallengeBtn";
      var b = el("button", "btn small", "🌐 العب مع عضو"); b.type = "button";
      b.onclick = function () { try { sh.remove(); } catch (e) {} challenge().catch(function () {}); };
      row.appendChild(b);
      var again = panel.querySelector(".gs-start");
      if (again && again.parentNode === panel) panel.insertBefore(row, again);
      else panel.appendChild(row);
    } catch (e) {}
  }
  function challenge() { return window.xoChallenge(); }
  (function wrap() {
    if (window.__ttoOpenOrig) return;
    if (typeof window.ttoOpen !== "function") return;
    window.__ttoOpenOrig = window.ttoOpen;
    window.ttoOpen = function () {
      var r = window.__ttoOpenOrig.apply(this, arguments);
      try { injectBtn(); setTimeout(injectBtn, 60); } catch (e) {}
      return r;
    };
  })();
  document.addEventListener("DOMContentLoaded", wrap);
})();
