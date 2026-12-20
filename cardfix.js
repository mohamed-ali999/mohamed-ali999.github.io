/* بطاقة العضو: الأزرار بتختفي لما العضو يفتح بطاقته هو، والصورة دايرة */
(function () {
  "use strict";
  var HIDE = ["mcActions", "mcSarih", "mcReport", "mcFriendReq", "mcDm"];
  function staff(role) { return role === "owner" || role === "owneress" || role === "admin"; }
  function txt(id) { var e = document.getElementById(id); return e ? String(e.textContent || "").trim() : ""; }
  function isSelf() {
    var S = window.__app || {}, me = S.prof || {};
    var u = txt("mcUser").replace(/^@/, ""), n = txt("mcName");
    if (me.username && u && u === String(me.username)) return true;
    if (me.name && n && n === String(me.name) && !u) return true;
    return false;
  }
  function roundAvatar() {
    var a = document.getElementById("mcAvatar");
    if (!a) return;
    var set = function (k, v) { try { a.style.setProperty(k, v, "important"); } catch (e) {} };
    set("width", "64px"); set("height", "64px");
    set("min-width", "64px"); set("max-width", "64px");
    set("min-height", "64px"); set("max-height", "64px");
    set("flex", "0 0 64px"); set("aspect-ratio", "1 / 1");
    set("border-radius", "50%"); set("overflow", "hidden");
    var kids = a.querySelectorAll("img,canvas,svg");
    for (var i = 0; i < kids.length; i++) {
      try {
        kids[i].style.setProperty("width", "100%", "important");
        kids[i].style.setProperty("height", "100%", "important");
        kids[i].style.setProperty("object-fit", "cover", "important");
        kids[i].style.setProperty("border-radius", "50%", "important");
        kids[i].style.setProperty("display", "block", "important");
      } catch (e) {}
    }
  }
  function apply() {
    roundAvatar();
    var sh = document.getElementById("sheetMemberCard");
    if (!sh || !sh.classList.contains("open")) return;
    var self = isSelf(), S = window.__app || {}, role = (S.prof || {}).role;
    for (var i = 0; i < HIDE.length; i++) {
      var id = HIDE[i], b = document.getElementById(id);
      if (!b) continue;
      if (self) b.classList.add("hidden");
      else if (id === "mcActions") b.classList.toggle("hidden", !staff(role));
      else b.classList.remove("hidden");
    }
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 700);
  document.addEventListener("click", function () { setTimeout(function () { try { apply(); } catch (e) {} }, 250); }, true);
})();
