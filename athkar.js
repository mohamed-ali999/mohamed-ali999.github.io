/* ===== بوت الأذكار: نسخة مستقلة بمهلة وأخطاء ظاهرة ===== */
(function () {
  var TICK_MS = 45000;
  var IDLE_MS = 600000;      /* زي BOT_IDLE_MS في الكور: 10 دقايق */
  var TIMEOUT_MS = 9000;
  var lastPick = {};

  function app() { return window.__app || null; }
  function fn() { return window.__fn || null; }

  function cfg() {
    var S = app() || {};
    var a = (S.settings || {}).athkar || {};
    var msgs = Array.isArray(a.messages) ? a.messages.filter(function (m) { return String(m || "").trim(); }) : [];
    return {
      enabled: a.enabled !== false,
      intervalMin: Math.max(1, Number(a.intervalMin || 20)),
      roomId: a.roomId || "",
      messages: msgs,
      botName: "الذكر"
    };
  }

  function withTimeout(p) {
    return Promise.race([p, new Promise(function (_, rej) {
      setTimeout(function () { rej(new Error("timeout")); }, TIMEOUT_MS);
    })]);
  }

  function humansPresent(room) {
    var S = app() || {};
    var cur = ((S.pres || {})[room]) || {};
    return Object.keys(cur).some(function (k) {
      var u = cur[k] || {};
      return u.uid && String(u.uid).indexOf("bot") !== 0 && String(u.role || "") !== "bot";
    });
  }

  function lastHumanTs(room) {
    var S = app() || {};
    var all = S.msgs || {};
    var box = all[room];
    if (!box) {
      /* في النسخة الحالية S.msgs خريطة مسطّحة لرسايل الغرفة الحالية */
      var flat = {};
      Object.keys(all).forEach(function (k) { var m = all[k]; if (m && typeof m === "object" && m.ts) flat[k] = m; });
      box = flat;
    }
    var best = 0;
    Object.keys(box).forEach(function (k) {
      var m = box[k] || {};
      if (m.bot || String(m.uid || "").indexOf("bot") === 0 || m.type === "sys") return;
      var t = Number(m.ts || 0);
      if (t > best) best = t;
    });
    return best;
  }

  function pick(c) {
    var prev = lastPick[c.roomIdKey] || "";
    var pool = c.messages.filter(function (m) { return m !== prev; });
    var arr = pool.length ? pool : c.messages;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function toast(t) {
    try { if (fn() && fn().toast) fn().toast(t); } catch (e) {}
  }

  var busy = false;
  async function tick(force) {
    if (busy) return;
    var S = app(), F = fn();
    if (!S || !F || !S.room) return;
    var c = cfg();
    if (!c.enabled || !c.messages.length) return;
    if (c.roomId && c.roomId !== S.room) return;
    if (!force) {
      if (!humansPresent(S.room)) return;
      var lh = lastHumanTs(S.room);
      if (!lh || Date.now() - lh > IDLE_MS) return;
    }
    busy = true;
    try {
      var room = S.room;
      c.roomIdKey = room;
      var last = 0;
      try { last = Number((await withTimeout(F.dbGet("athkarLast/" + room))) || 0); } catch (e) { last = 0; }
      if (!force && Date.now() - last < c.intervalMin * 60000) return;
      var text = pick(c);
      var ts = F.nowTs ? F.nowTs() : Date.now();
      try {
        await withTimeout(F.push(F.dbRef("rooms/" + room + "/messages"), {
          uid: "bot_athkar", name: c.botName, role: "bot", color: "#22d3ee",
          type: "sys", bot: 1, text: text, ts: ts
        }));
      } catch (e) {
        toast("بوت الأذكار مش قادر يبعت: " + String((e && e.message) || e));
        return;
      }
      lastPick[room] = text;
      try { await withTimeout(F.dbSet("athkarLast/" + room, ts)); } catch (e) {}
    } finally {
      busy = false;
    }
  }

  window.__athkar = { tick: tick };

  setInterval(function () { tick(false); }, TICK_MS);
  setTimeout(function () { tick(false); }, 4000);
})();
