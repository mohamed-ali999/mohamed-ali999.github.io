/* roomgear.js v5 — ترس إعدادات الغرفة + قفل الغرف للأدمن/المالك بس.
   بيدور على كل صف غرفة (#roomsList .roomitem[data-rid]) ويضيف الترس لو ناقص،
   والقفل لو الغرفة عليها باسورد. مفيش حذف عناصر ولا observers. */
(function () {
  "use strict";
  if (window.__roomGear) return;
  window.__roomGear = 1;
  var GEAR = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.2M12 18.3v2.2M4.6 12H6.8M17.2 12h2.2M6.8 6.8l1.6 1.6M15.6 15.6l1.6 1.6M17.2 6.8l-1.6 1.6M8.4 15.6l-1.6 1.6"/></svg>';
  var LOCK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10" width="15" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/></svg>';


  /* الرسالة المميزة: قواعد themes.css بتلغي خلفية/بوردر كل فقاعات الغرف بـ!important،
     فبنسنّد ستايل لكل تصميم من قايمة التطبيق نفسها (__FEAT_DESIGNS) بقوة أعلى. */
  function featCss() {
    try {
      var list = window.__FEAT_DESIGNS || [];
      if (!list.length) return;
      var out = [];
      for (var i = 0; i < list.length; i++) {
        var d = list[i];
        if (!d || !d.id) continue;
        var sel = "html body #msgList .m .bub.bub.feat-" + d.id + ",html body #msgList .m.mine .bub.bub.feat-" + d.id + ",html body #msgList .m .bub.feat-" + d.id;
        out.push(sel + "{background:" + (d.bg || "transparent") + "!important;background-color:transparent!important;border:2px solid " + (d.bd || "#f6c453") + "!important;box-shadow:0 6px 18px rgba(0,0,0,.28)!important}");
        out.push("#msgList .m .bub.feat-" + d.id + " .txt,#msgList .m .bub.feat-" + d.id + " .t{color:#fff!important}");
      }
      var st = document.getElementById("__featCss");
      if (!st) { st = document.createElement("style"); st.id = "__featCss"; document.head.appendChild(st); }
      if (st.textContent !== out.join("")) st.textContent = out.join("");
    } catch (e) {}
  }

  function roleNow() {
    try {
      if (window.S && window.S.prof && window.S.prof.role) return String(window.S.prof.role);
    } catch (e) {}
    return "";
  }
  /* نفس بريديكيت التطبيق بالظبط (isStaff) — مش قايمة رتب من عندنا */
  function isStaffNow() {
    try { if (typeof window.__isStaff === "function") return !!window.__isStaff(roleNow()); } catch (e) {}
    return !!window.__isStaffMe;
  }
  function pass() {
    try {
      featCss();
      var role = roleNow(), staff = isStaffNow();
      window.__gearDebug = { role: role || "(none)", staff: staff, gears: document.querySelectorAll(".rset-gear").length };
      if (!staff) return;
      var rows = document.querySelectorAll("#roomsList .roomitem[data-rid]");
      for (var i = 0; i < rows.length; i++) {
        var row = rows[i], rid = row.getAttribute("data-rid");
        if (!rid) continue;
        if (!row.querySelector(".rset-gear")) {
          var g = document.createElement("span");
          g.className = "rset-gear";
          g.setAttribute("role", "button");
          g.setAttribute("tabindex", "0");
          g.setAttribute("aria-label", "إعدادات الغرفة");
          g.innerHTML = GEAR;
          g.addEventListener("click", function (ev) {
            ev.preventDefault(); ev.stopPropagation();
            try { window.__rsetOpen(this.parentNode.getAttribute("data-rid")); } catch (e) {}
          }, true);
          row.appendChild(g);
        }
        var lockMap = window.__roomsLock || {};
        var nm = row.querySelector(".rname");
        if (nm && lockMap[rid] && !nm.querySelector(".locktag")) {
          var lk = document.createElement("span");
          lk.className = "locktag";
          lk.title = "الغرفة عليها باسورد";
          lk.innerHTML = LOCK;
          nm.appendChild(lk);
        }
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pass); else pass();
  [400, 1200, 2600].forEach(function (t) { setTimeout(pass, t); });
  document.addEventListener("click", function () { setTimeout(pass, 500); }, true);
  setInterval(pass, 1500);
})();
