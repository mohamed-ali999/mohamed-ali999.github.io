/* الملف الشخصي: يرسم الصورة والغلاف وصورة المحتوى لكل الأعضاء مهما كانت الرتبة */
(function () {
  "use strict";
  var lastKey = "", busy = false, cached = {};

  function S() { return window.__app || {}; }
  function F() { return window.__fn || null; }

  function openUid() {
    var s = S();
    var uid = s.profUid || (s.prof && s.prof.uid) || "";
    return String(uid || "");
  }

  function fromState(uid) {
    var s = S(), u = null;
    if (s.prof && s.prof.uid === uid) u = s.prof;
    else if (s.usersCache && s.usersCache[uid]) u = s.usersCache[uid];
    if (!u) return null;
    return { photo: u.photo || "", cover: u.cover || "", cover2: u.cover2 || "" };
  }

  function paint(uid, data) {
    var pa = document.getElementById("profAvatar");
    if (pa && data.photo) {
      try {
        pa.textContent = "";
        pa.style.setProperty("background-image", 'url("' + data.photo + '")', "important");
        pa.style.setProperty("background-size", "cover", "important");
        pa.style.setProperty("background-position", "center", "important");
        pa.style.setProperty("background-repeat", "no-repeat", "important");
      } catch (e) {}
    }
    var cov = document.getElementById("profTop");
    if (cov && data.cover) {
      try {
        cov.classList.remove("nophoto");
        cov.style.setProperty("background-image", 'url("' + data.cover + '")', "important");
        cov.style.setProperty("background-size", "cover", "important");
        cov.style.setProperty("background-position", "center", "important");
      } catch (e) {}
    }
    var panel = document.querySelector("#sheetProfile .panel");
    if (panel && data.cover2) {
      try { panel.style.setProperty("--pbg2", 'url("' + data.cover2 + '")'); } catch (e) {}
    }
  }

  async function tick() {
    if (busy) return;
    var sheet = document.getElementById("sheetProfile");
    if (!sheet || !sheet.classList.contains("open")) return;
    var uid = openUid();
    if (!uid) return;
    var st = fromState(uid);
    var key = uid + "|" + (st ? (st.photo.length + "-" + st.cover.length + "-" + st.cover2.length) : "none");
    if (st && (st.photo || st.cover || st.cover2)) {
      paint(uid, st);
      if (key === lastKey) return;
      lastKey = key;
      return;
    }
    var f = F();
    if (!f || !f.dbGet) return;
    busy = true;
    try {
      var v = await f.dbGet("users/" + uid);
      if (v) {
        cached = { photo: v.photo || "", cover: v.cover || "", cover2: v.cover2 || "" };
        paint(uid, cached);
      }
    } catch (e) {} finally { busy = false; }
  }

  setInterval(function () { try { tick(); } catch (e) {} }, 1200);
  document.addEventListener("click", function () { setTimeout(function () { try { tick(); } catch (e) {} }, 400); }, true);
})();
