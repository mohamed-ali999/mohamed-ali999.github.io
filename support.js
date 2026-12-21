/* ===== الدعم والاقتراحات: زر للعضو + صندوق للأدمن على مسار support ===== */
(function () {
  "use strict";
  var TYPES = [
    { id: "suggest", label: "اقتراح", ico: "💡" },
    { id: "problem", label: "مشكلة", ico: "🛠️" },
    { id: "complaint", label: "شكوى", ico: "⚠️" }
  ];
  function fn() { return window.__fn || {}; }
  function app() { return window.__app || {}; }
  function me() { var p = app().prof || {}; return p; }
  function myUid() { return String(me().uid || me().id || ""); }
  function isStaff() {
    var r = String(me().role || "").toLowerCase();
    return r === "owner" || r === "admin" || r === "mod" || r === "founder";
  }
  function toast(msg) { try { if (fn().toast) fn().toast(msg); else console.log(msg); } catch (e) {} }

  var CSS = [
    "#mdSupBtn{margin:10px 12px 14px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;",
    "width:calc(100% - 24px)!important;padding:11px 14px!important;border-radius:14px!important;font-weight:800!important;font-size:13px!important;",
    "background:linear-gradient(135deg,#6c3ce0,#8b5cf6)!important;color:#fff!important;border:1px solid rgba(255,255,255,.22)!important;",
    "box-shadow:0 8px 20px rgba(108,60,224,.28)!important;cursor:pointer!important}",
    "#mdSupBox{position:fixed!important;inset:0!important;z-index:99999!important;display:none;align-items:flex-end!important;justify-content:center!important;",
    "background:rgba(6,4,14,.62)!important;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}",
    "#mdSupBox.on{display:flex!important}",
    "#mdSupCard{width:100%!important;max-width:520px!important;background:#171423!important;color:#fff!important;border-radius:18px 18px 0 0!important;",
    "padding:16px 16px 22px!important;box-shadow:0 -12px 40px rgba(0,0,0,.5)!important;max-height:88vh!important;overflow:auto!important;",
    "font-family:inherit!important;direction:rtl!important}",
    "#mdSupCard h3{margin:0 0 10px!important;font-size:15px!important;font-weight:900!important;color:#fff!important}",
    ".mdSupTypes{display:flex!important;gap:8px!important;margin:0 0 10px!important}",
    ".mdSupTypes button{flex:1!important;padding:9px 6px!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.2)!important;",
    "background:rgba(255,255,255,.06)!important;color:#e9e5f7!important;font-weight:700!important;font-size:12px!important;cursor:pointer!important}",
    ".mdSupTypes button.on{background:#6c3ce0!important;color:#fff!important;border-color:#8b5cf6!important}",
    "#mdSupText{width:100%!important;min-height:96px!important;border-radius:12px!important;padding:10px 12px!important;font-family:inherit!important;",
    "font-size:13px!important;background:rgba(255,255,255,.07)!important;color:#fff!important;border:1px solid rgba(255,255,255,.18)!important;resize:vertical!important}",
    "#mdSupText::placeholder{color:rgba(233,229,247,.55)!important}",
    ".mdSupRow{display:flex!important;gap:8px!important;margin-top:12px!important}",
    ".mdSupRow button{flex:1!important;padding:11px!important;border-radius:12px!important;font-weight:800!important;font-size:13px!important;cursor:pointer!important;border:0!important}",
    "#mdSupSend{background:linear-gradient(135deg,#6c3ce0,#8b5cf6)!important;color:#fff!important}",
    "#mdSupClose{background:rgba(255,255,255,.1)!important;color:#e9e5f7!important}",
    ".mdSupTicket{background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:12px!important;padding:10px!important;margin:0 0 8px!important}",
    ".mdSupTicket .t1{font-weight:800!important;font-size:12px!important;color:#c9b8ff!important}",
    ".mdSupTicket .t2{font-size:12px!important;color:#f4f1ff!important;margin:4px 0 8px!important;white-space:pre-wrap!important;word-break:break-word!important}",
    ".mdSupTicket .t3{font-size:10px!important;color:rgba(233,229,247,.55)!important}",
    ".mdSupTicket button{font-size:11px!important;font-weight:800!important;padding:6px 10px!important;border-radius:9px!important;border:1px solid rgba(255,255,255,.2)!important;",
    "background:rgba(255,255,255,.08)!important;color:#fff!important;cursor:pointer!important;margin-inline-start:6px!important}"
  ].join("");

  function inject() {
    if (document.getElementById("mdSupStyle")) return;
    var st = document.createElement("style");
    st.id = "mdSupStyle";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function typeLabel(id) {
    for (var i = 0; i < TYPES.length; i++) if (TYPES[i].id === id) return TYPES[i].ico + " " + TYPES[i].label;
    return id || "—";
  }

  var picked = "suggest";

  function build() {
    if (document.getElementById("mdSupBox")) return;
    var box = document.createElement("div");
    box.id = "mdSupBox";
    box.innerHTML =
      '<div id="mdSupCard">' +
        '<h3 id="mdSupTitle">الدعم والاقتراحات</h3>' +
        '<div id="mdSupForm">' +
          '<div class="mdSupTypes">' +
            TYPES.map(function (t) { return '<button type="button" data-t="' + t.id + '">' + t.ico + " " + t.label + "</button>"; }).join("") +
          "</div>" +
          '<textarea id="mdSupText" maxlength="600" placeholder="اكتب اقتراحك أو المشكلة بالتفصيل…"></textarea>' +
          '<div class="mdSupRow"><button type="button" id="mdSupClose">إلغاء</button><button type="button" id="mdSupSend">إرسال</button></div>' +
        "</div>" +
        '<div id="mdSupList" style="display:none"></div>' +
      "</div>";
    document.body.appendChild(box);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    box.querySelectorAll(".mdSupTypes button").forEach(function (b) {
      b.onclick = function () {
        picked = b.getAttribute("data-t");
        box.querySelectorAll(".mdSupTypes button").forEach(function (x) { x.classList.toggle("on", x === b); });
      };
    });
    box.querySelector(".mdSupTypes button").classList.add("on");
    box.querySelector("#mdSupClose").onclick = close;
    box.querySelector("#mdSupSend").onclick = send;
  }

  function close() { var b = document.getElementById("mdSupBox"); if (b) b.classList.remove("on"); }

  function openForm() {
    build();
    var box = document.getElementById("mdSupBox");
    document.getElementById("mdSupTitle").textContent = "الدعم والاقتراحات";
    document.getElementById("mdSupForm").style.display = "block";
    document.getElementById("mdSupList").style.display = "none";
    document.getElementById("mdSupText").value = "";
    box.classList.add("on");
  }

  function send() {
    var el = document.getElementById("mdSupText");
    var txt = String(el.value || "").trim();
    if (txt.length < 4) return toast("اكتب رسالة أطول شوية");
    var f = fn(), uid = myUid(), p = me();
    var key = (f.push ? f.push(f.dbRef("support")).key : String(Date.now()));
    var row = {
      uid: uid,
      name: String(p.name || "").slice(0, 24),
      type: picked,
      text: txt.slice(0, 600),
      ts: (f.nowTs ? f.nowTs() : Date.now()),
      status: "new"
    };
    Promise.resolve(f.dbSet("support/" + key, row)).then(function (ok) {
      if (ok === false) { toast("الخدمة لسه مش متاحة — جرّب بعدين"); return; }
      toast("وصلت — شكرًا لك ❤️");
      close();
    }, function (e) {
      toast("مبعتتش: " + String((e && e.code) || window.__lastDbErr || "خطأ"));
    });
  }

  function openInbox() {
    build();
    var box = document.getElementById("mdSupBox");
    document.getElementById("mdSupTitle").textContent = "صندوق الدعم";
    document.getElementById("mdSupForm").style.display = "none";
    var list = document.getElementById("mdSupList");
    list.style.display = "block";
    list.innerHTML = '<div class="t3">بيتحمّل…</div>';
    box.classList.add("on");
    var f = fn();
    Promise.resolve(f.dbGet("support")).then(function (data) {
      if (!data) { list.innerHTML = '<div class="t3">مفيش رسائل.</div>'; return; }
      var rows = Object.keys(data).map(function (k) { var v = data[k] || {}; v.__k = k; return v; });
      rows.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
      if (!rows.length) { list.innerHTML = '<div class="t3">مفيش رسائل.</div>'; return; }
      list.innerHTML = rows.map(function (r) {
        var when = "";
        try { when = new Date(r.ts || 0).toLocaleString("ar-EG", { hour12: true }); } catch (e) { when = ""; }
        return '<div class="mdSupTicket" data-k="' + r.__k + '">' +
          '<div class="t1">' + typeLabel(r.type) + " · " + String(r.name || r.uid || "").slice(0, 24) + (r.status === "done" ? " · ✅ تم" : "") + "</div>" +
          '<div class="t2">' + String(r.text || "").replace(/[<>&]/g, function (c) { return { "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]; }) + "</div>" +
          '<div class="t3">' + when + "</div>" +
          '<div style="margin-top:8px"><button data-a="done">تم</button><button data-a="del">حذف</button></div>' +
        "</div>";
      }).join("");
      list.querySelectorAll("button[data-a]").forEach(function (b) {
        b.onclick = function () {
          var card = b.closest(".mdSupTicket");
          var k = card.getAttribute("data-k");
          var act = b.getAttribute("data-a");
          var pr = act === "del" ? f.dbSet("support/" + k, null) : f.dbUpdate("support/" + k, { status: "done" });
          Promise.resolve(pr).then(function (ok) { if (ok === false) { toast("مش قادر — صلاحيات القواعد"); return; } card.remove(); toast(act === "del" ? "اتحذفت" : "اتعلّمت تم"); },
            function () { toast("مش قادر — صلاحيات القواعد"); });
        };
      });
    }, function () { list.innerHTML = '<div class="t3">مش قادر أقرأ الرسائل (صلاحيات).</div>'; });
  }

  function place() {
    inject();
    var sec = document.querySelector('#sheetProfile [data-psec="info"]');
    if (!sec) return;
    var old = document.getElementById("mdSupBtn");
    if (old) old.remove();
    var b = document.createElement("button");
    b.id = "mdSupBtn";
    b.type = "button";
    b.textContent = "💬 الدعم والاقتراحات";
    b.onclick = openForm;
    var anchor = document.getElementById("profDetails") || document.getElementById("profStats");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(b, anchor.nextSibling);
    else sec.appendChild(b);
    if (isStaff() && !document.getElementById("mdSupInbox")) {
      var b2 = document.createElement("button");
      b2.id = "mdSupInbox";
      b2.type = "button";
      b2.textContent = "📥 صندوق الدعم";
      b2.onclick = openInbox;
      b.parentNode.insertBefore(b2, b.nextSibling);
      b2.style.cssText = b.style.cssText;
      b2.style.background = "linear-gradient(135deg,#1f7a4d,#2ea36a)";
    }
  }

  function boot() {
    inject();
    place();
    setInterval(place, 700);
    document.addEventListener("click", function () { setTimeout(place, 120); }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.__support = { open: openForm, inbox: openInbox };
})();
